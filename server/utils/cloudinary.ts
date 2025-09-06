import { v2 as cloudinary } from "cloudinary";
import type { UploadApiResponse, UploadApiErrorResponse } from "cloudinary";

const { cloudinaryCloudName, cloudinaryApiKey, cloudinaryApiSecret } = useRuntimeConfig();
export const connectCloudinary = async () => {
	cloudinary.config({
		cloud_name: cloudinaryCloudName,
		api_key: cloudinaryApiKey,
		api_secret: cloudinaryApiSecret,
	});
};

export const uploadImagesToCloudinary = async (imagesToUpload: File[]) => {
	await connectCloudinary();

	const uploadFromBlob = (blob: Blob) =>
		new Promise<UploadApiResponse>((resolve, reject) => {
			const uploadStream = cloudinary.uploader.upload_stream(
				{
					folder: "products",
					resource_type: "image",
					use_filename: true,
					unique_filename: true,
					overwrite: false,
				},
				(error: UploadApiErrorResponse | undefined, result: UploadApiResponse | undefined) => {
					if (error || !result) return reject(error || new Error("Upload failed."));
					resolve(result);
				},
			);
			blob.arrayBuffer().then((ab) => {
				uploadStream.end(Buffer.from(ab));
			}).catch(reject);
		});

	const CONCURRENCY = 3;
	const queue = imagesToUpload ? [...imagesToUpload] : [];
	const cloudinaryImages: UploadApiResponse[] = [];
	const workers: Promise<void>[] = [];

	for (let i = 0; i < Math.min(CONCURRENCY, queue.length); i++) {
		workers.push((async function worker() {
			while (queue.length) {
				const file = queue.shift()!;
				const res = await uploadFromBlob(file);
				cloudinaryImages.push(res);
			}
		})());
	}

	await Promise.all(workers);

	return cloudinaryImages;
};

export const getResourceName = (resourceUrl: string) => {
	return resourceUrl.split(".")[resourceUrl.split(".").length - 2].split("/").pop();
};

export const deleteResourceFromCloudinary = async (resourceName: string, resource_type: string | undefined = "image") => {
	await connectCloudinary();
	await cloudinary.uploader.destroy(resourceName, {
		resource_type,
	});
};

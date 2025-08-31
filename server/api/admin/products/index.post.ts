import type { ZodError } from "zod";
import { productFormSchema } from "~~/shared/utils/product-schema";
import type { UploadApiResponse, UploadApiErrorResponse } from "cloudinary";
import { v2 as cloudinary } from "cloudinary";

export default defineAuthenticatedEventHandler(async (event) => {
	const formData = await readFormData(event);

	console.log(formData);

	const { success, data, error } = productFormSchema.safeParse(formData);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}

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
	const queue = [...data.images];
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

	return await db.product.create({
		data: {
			name: data.name,
			colorId: data.colorId,
			sizeId: data.sizeId,
			categoryId: data.categoryId,
			isFeatured: data.isFeatured,
			isArchived: data.isArchived,
			images: {
				createMany: {
					data: [
						...cloudinaryImages.map((img) => {
							return {
								url: img.secure_url,
							};
						}),
					],
				},
			},
			price: data.price,
		},
	});

	// return results.map(r => ({
	// 	url: r.secure_url,
	// 	public_id: r.public_id,
	// 	width: r.width,
	// 	height: r.height,
	// 	bytes: r.bytes,
	// 	format: r.format,
	// 	etag: r.etag,
	// 	version: r.version,
	// }));
});

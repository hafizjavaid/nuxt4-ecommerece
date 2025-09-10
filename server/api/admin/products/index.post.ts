import type { ZodError } from "zod";
import type { UploadApiResponse } from "cloudinary";
import { uploadImagesToCloudinary } from "~~/server/utils/cloudinary";

export default defineAuthenticatedEventHandler(async (event) => {
	const formData = await readFormData(event);

	const { success, data, error } = productFormSchema("create").safeParse(formData);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}

	let cloudinaryImages: UploadApiResponse[] = [];

	if (data.images) {
		cloudinaryImages =	await uploadImagesToCloudinary(data.images);
	}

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
			stockCount: data.stockCount,
		},
	});
});

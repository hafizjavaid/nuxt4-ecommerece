import type { ZodError } from "zod";
import { z } from "zod";
import type { UploadApiResponse } from "cloudinary";
import { uploadImagesToCloudinary } from "~~/server/utils/cloudinary";

const productParams = z.object({
	productId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	const formData = await readFormData(event);
	const { success, data, error } = await getValidatedRouterParams(event, productParams.safeParse);
	const { success: productSuccess, data: productData, error: productError } = productFormSchema("update").safeParse(formData);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	if (!productSuccess) {
		return sendZodError(event, productError as unknown as ZodError);
	}
	const product = await db.product.findUnique({
		where: {
			id: data.productId,
		},
		select: {
			id: true,
		},
	});

	if (!product) {
		throw createError({
			statusCode: 404,
			statusMessage: "Product Not Found",
		});
	}

	let cloudinaryImages: UploadApiResponse[] = [];

	if (productData.images) {
		cloudinaryImages =	await uploadImagesToCloudinary(productData.images);
	}

	const updatedProduct = await db.product.update({
		where: {
			id: data.productId,
		},
		data: {
			name: productData.name,
			price: productData.price,
			categoryId: productData.categoryId,
			colorId: productData.colorId,
			sizeId: productData.sizeId,
			isFeatured: productData.isFeatured,
			isArchived: productData.isArchived,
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
			stockCount: productData.stockCount,

		},
	});
	return updatedProduct;
});

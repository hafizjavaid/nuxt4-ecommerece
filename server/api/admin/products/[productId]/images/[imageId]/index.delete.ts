import type { ZodError } from "zod";
import { z } from "zod";
import { deleteResourceFromCloudinary, getResourceName } from "~~/server/utils/cloudinary";

const productImageParams = z.object({
	productId: z.string(),
	imageId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await getValidatedRouterParams(event, productImageParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}

	const product = await db.product.findUnique({
		where: {
			id: data.productId,
		},
		select: {
			images: true,
			id: true,
		},
	});

	if (!product) {
		throw createError({
			statusCode: 404,
			statusMessage: "Product Not Found",
		});
	}

	for (const image of product.images) {
		const name = getResourceName(image.url);
		if (name) {
			await deleteResourceFromCloudinary(name);
		}
	}

	const productImage = await db.image.delete({
		where: {
			id: data.imageId,
			productId: data.productId,
		},
	});

	if (!productImage) {
		throw createError({
			statusCode: 404,
			statusMessage: "Product Image Not Found",
		});
	}

	return productImage;
});

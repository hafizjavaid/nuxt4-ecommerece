import type { ZodError } from "zod";
import { z } from "zod";
import { deleteResourceFromCloudinary, getResourceName } from "~~/server/utils/cloudinary";

const productParams = z.object({
	productId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	// parse: throws an exception if invalid
	// safeParse: returns an object with { success, data, error }
	const { success, data, error } = await getValidatedRouterParams(event, productParams.safeParse);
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

	// Delete Cloudinary Resources
	return await db.product.delete({
		where: {
			id: data.productId,
		},
	});
});

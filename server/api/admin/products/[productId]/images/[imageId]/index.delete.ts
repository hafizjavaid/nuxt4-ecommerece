import type { ZodError } from "zod";
import { z } from "zod";

const productImageParams = z.object({
	productId: z.string(),
	imageId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await getValidatedRouterParams(event, productImageParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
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

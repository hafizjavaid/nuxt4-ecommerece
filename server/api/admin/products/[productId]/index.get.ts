import type { ZodError } from "zod";
import { z } from "zod";

const productParams = z.object({
	productId: z.string(),
});

export default defineEventHandler(async (event) => {
	// parse: throws an exception if invalid
	// safeParse: returns an object with { success, data, error }
	const { success, data, error } = await getValidatedRouterParams(event, productParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	return await db.product.findUnique({
		where: {
			id: data.productId,
		},
	});
});

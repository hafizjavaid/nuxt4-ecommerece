import type { ZodError } from "zod";
import { z } from "zod";

const productParams = z.object({
	productId: z.string(),
});

export default defineEventHandler(async (event) => {
	const { success, data, error } = await getValidatedRouterParams(event, productParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	return await db.product.findUnique({
		where: {
			id: data.productId,
		},
		include: {
			images: true,
			category: true,
			color: true,
			size: true,
		},
	});
});

import type { ZodError } from "zod";
import { z } from "zod";

const sizeParams = z.object({
	sizeId: z.string(),
});

export default defineEventHandler(async (event) => {
	const { success, data, error } = await getValidatedRouterParams(event, sizeParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	return await db.size.findUnique({
		where: {
			id: data.sizeId,
		},
	});
});

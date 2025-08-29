import type { ZodError } from "zod";
import { z } from "zod";

const colorParams = z.object({
	colorId: z.string(),
});

export default defineEventHandler(async (event) => {
	const { success, data, error } = await getValidatedRouterParams(event, colorParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	return await db.color.findUnique({
		where: {
			id: data.colorId,
		},
	});
});

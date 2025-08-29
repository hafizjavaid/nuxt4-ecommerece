import type { ZodError } from "zod";
import { z } from "zod";

const sizeParams = z.object({
	sizeId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await getValidatedRouterParams(event, sizeParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	const size = await db.size.findUnique({
		where: {
			id: data.sizeId,
		},
	});

	if (!size) {
		throw createError({
			statusCode: 404,
			statusMessage: "Size Not Found",
		});
	}
	return await db.size.delete({
		where: {
			id: data.sizeId,
		},
	});
});

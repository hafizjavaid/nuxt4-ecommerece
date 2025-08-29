import type { ZodError } from "zod";
import { z } from "zod";

const colorParams = z.object({
	colorId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await getValidatedRouterParams(event, colorParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	const color = await db.color.findUnique({
		where: {
			id: data.colorId,
		},
	});

	if (!color) {
		throw createError({
			statusCode: 404,
			statusMessage: "color Not Found",
		});
	}
	return await db.color.delete({
		where: {
			id: data.colorId,
		},
	});
});

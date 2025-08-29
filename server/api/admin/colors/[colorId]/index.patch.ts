import type { ZodError } from "zod";
import { z } from "zod";

const colorParams = z.object({
	colorId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await getValidatedRouterParams(event, colorParams.safeParse);
	const { success: colorSuccess, data: colorData, error: colorError } = await readValidatedBody(event, colorSchema.safeParse);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	if (!colorSuccess) {
		return sendZodError(event, colorError as unknown as ZodError);
	}
	const color = await db.color.findUnique({
		where: {
			id: data.colorId,
		},
	});

	if (!color) {
		throw createError({
			statusCode: 404,
			statusMessage: "Color Not Found",
		});
	}
	return await db.color.update({
		where: {
			id: data.colorId,
		},
		data: {
			name: colorData.name,
			value: colorData.value,
		},
	});
});

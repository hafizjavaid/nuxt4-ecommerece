import type { ZodError } from "zod";
import { z } from "zod";

const sizeParams = z.object({
	sizeId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	// parse: throws an exception if invalid
	// safeParse: returns an object with { success, data, error }
	const { success, data, error } = await getValidatedRouterParams(event, sizeParams.safeParse);
	const { success: sizeSuccess, data: sizeData, error: sizeError } = await readValidatedBody(event, sizeSchema.safeParse);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	if (!sizeSuccess) {
		return sendZodError(event, sizeError as unknown as ZodError);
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
	return await db.size.update({
		where: {
			id: data.sizeId,
		},
		data: {
			name: sizeData.name,
			value: sizeData.value,
		},
	});
});

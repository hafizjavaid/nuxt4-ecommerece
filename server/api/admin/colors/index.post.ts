import type { ZodError } from "zod";

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await readValidatedBody(event, colorSchema.safeParse);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}

	return await db.color.create({
		data: {
			name: data.name,
			value: data.value,
		},
	});
});

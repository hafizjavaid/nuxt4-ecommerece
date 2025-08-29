import type { ZodError } from "zod";

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await readValidatedBody(event, sizeSchema.safeParse);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}

	return await db.size.create({
		data: {
			name: data.name,
			value: data.value,
		},
	});
});

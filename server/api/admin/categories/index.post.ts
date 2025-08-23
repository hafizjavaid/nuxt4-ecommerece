import type { ZodError } from "zod";

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await readValidatedBody(event, categorySchema.safeParse);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}

	return await db.category.create({
		data: {
			name: data.name,
		},
	});
});

import type { ZodError } from "zod";
import { z } from "zod";

const categoryParams = z.object({
	categoryId: z.string(),
});

export default defineEventHandler(async (event) => {
	// parse: throws an exception if invalid
	// safeParse: returns an object with { success, data, error }
	const { success, data, error } = await getValidatedRouterParams(event, categoryParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	return await db.category.findUnique({
		where: {
			id: data.categoryId,
		},
	});
});

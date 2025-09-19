import type { ZodError } from "zod";
import { z } from "zod";

const categoryParams = z.object({
	categoryId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	// parse: throws an exception if invalid
	// safeParse: returns an object with { success, data, error }
	const { success, data, error } = await getValidatedRouterParams(event, categoryParams.safeParse);
	const { success: categorySuccess, data: categoryData, error: categoryError } = await readValidatedBody(event, categorySchema.safeParse);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}
	if (!categorySuccess) {
		return sendZodError(event, categoryError as unknown as ZodError);
	}
	const category = await db.category.findUnique({
		where: {
			id: data.categoryId,
		},
	});

	if (!category) {
		throw createError({
			statusCode: 404,
			statusMessage: "Category Not Found",
		});
	}

	const updatedCategory = await db.category.update({
		where: {
			id: data.categoryId,
		},
		data: {
			name: categoryData.name,
		},
	});

	// invalidate cache for categories list
	await useStorage("cache").removeItem("categories");

	return updatedCategory;
});

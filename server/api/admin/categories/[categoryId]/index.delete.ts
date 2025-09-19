import type { ZodError } from "zod";
import { z } from "zod";

const categoryParams = z.object({
	categoryId: z.string(),
});

export default defineAuthenticatedEventHandler(async (event) => {
	const cacheStorage = useStorage("cache");
	// parse: throws an exception if invalid
	// safeParse: returns an object with { success, data, error }
	const { success, data, error } = await getValidatedRouterParams(event, categoryParams.safeParse);
	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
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

	const deletedCategory = await db.category.delete({
		where: {
			id: data.categoryId,
		},
	});

	// invalidate cache for categories list
	const key = "nitro:handlers:_:categories.json";
	await cacheStorage.removeItem(key);

	return deletedCategory;
});

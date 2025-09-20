import type { ZodError } from "zod";

export default defineAuthenticatedEventHandler(async (event) => {
	const { success, data, error } = await readValidatedBody(event, categorySchema.safeParse);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}

	const newCategory = await db.category.create({
		data: {
			name: data.name,
		},
	});

	const cacheStorage = useStorage("cache");
	const key = "nitro:handlers:_:categories.json";
	const hasItem = await cacheStorage.hasItem(key);
	console.log("hasItem_post", hasItem);
	if (hasItem) {
		await cacheStorage.removeItem(key);
	}

	return newCategory;
});

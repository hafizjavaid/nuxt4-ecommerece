export default defineEventHandler(async () => {
	return await db.category.findMany({
		orderBy: {
			createdAt: "desc",
		},
	});
});

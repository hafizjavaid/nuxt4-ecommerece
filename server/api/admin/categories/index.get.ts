export default defineAuthenticatedEventHandler(async () => {
	return await db.category.findMany({
		orderBy: {
			createdAt: "desc",
		},
		cacheStrategy: {
			ttl: 60,
			swr: 60,
		},
	});
});

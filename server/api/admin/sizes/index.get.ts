export default defineEventHandler(async () => {
	return await db.size.findMany({
		orderBy: {
			createdAt: "desc",
		},
		cacheStrategy: {
			ttl: 60,
		},
	});
});

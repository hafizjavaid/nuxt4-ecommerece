export default defineEventHandler(async () => {
	return await db.color.findMany({
		orderBy: {
			createdAt: "desc",
		},
		cacheStrategy: {
			ttl: 60,
		},
	});
});

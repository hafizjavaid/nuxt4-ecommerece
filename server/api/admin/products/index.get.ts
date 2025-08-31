export default defineEventHandler(async () => {
	return await db.product.findMany({
		orderBy: {
			createdAt: "desc",
		},
	});
});

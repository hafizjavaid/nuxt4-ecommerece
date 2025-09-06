export default defineEventHandler(async () => {
	return await db.product.findMany({
		orderBy: {
			createdAt: "desc",
		},
		include: {
			images: true,
			category: true,
			color: true,
			size: true,
		},
	});
});

export default defineAuthenticatedEventHandler(async () => {
	return await db.order.findMany({
		orderBy: {
			createdAt: "desc",
		},
		include: {
			orderItems: {
				include: {
					product: true,
				},
			},
		},
		cacheStrategy: {
			ttl: 60,
		},
	});
});

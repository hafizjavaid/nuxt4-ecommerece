export default defineCachedAuthenticatedEventHandler(async () => {
	return await db.category.findMany({
		orderBy: {
			createdAt: "desc",
		},
	});
}, {
	maxAge: 60 * 5,
	getKey: () => "categories",
});

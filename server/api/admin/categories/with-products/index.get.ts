export default defineEventHandler(async () => {
	const categories = await db.category.findMany({
		orderBy: {
			createdAt: "desc",
		},
		include: {
			_count: {
				select: {
					products: true,
				},
			},
			products: {
				where: {
					isArchived: false,
				},
				select: {
					images: {
						select: {
							id: true,
							url: true,
						},
						take: 1,
					},
				},
				take: 1,
			},
		},
	});

	const categoriesWithThumbnails = categories.map(c => ({
		id: c.id,
		name: c.name,
		productCount: c._count.products,
		thumbnailUrl: c.products[0]?.images[0]?.url ?? null,
	}));

	return categoriesWithThumbnails;
});

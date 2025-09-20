import type { Prisma } from "@prisma/client";

export default defineEventHandler(async (event) => {
	const query = getQuery(event);

	const categoryId = query.categoryId;
	const colorId = query.colorId;
	const sizeId = query.sizeId;
	const isFeatured = query.isFeatured;
	const isArchived = query.isArchived;
	const name = query.name;

	const queryParam: Prisma.ProductWhereInput = {};

	if (categoryId) {
		queryParam.categoryId = String(categoryId);
	}
	if (colorId) {
		queryParam.colorId = String(colorId);
	}
	if (sizeId) {
		queryParam.sizeId = String(sizeId);
	}
	if (isFeatured) {
		queryParam.isFeatured = !!isFeatured;
	}
	if (isArchived) {
		queryParam.isArchived = !!isArchived;
	}

	if (name) {
		queryParam.name = { contains: String(name).trim(), mode: "insensitive" };
	}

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
		where: queryParam,
		cacheStrategy: {
			ttl: 60,
		},
	});
});

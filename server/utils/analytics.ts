export const getTotalRevenue = async () => {
	const paidOrders = await db.order.findMany({
		where: {
			isPaid: true,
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
			swr: 60,
		},
	});

	const totalRevenue = paidOrders.reduce((total, order) => {
		const orderTotal = order.orderItems.reduce((orderSum, item) => {
			return orderSum + item.product.price;
		}, 0);

		return total + orderTotal;
	}, 0);

	return totalRevenue;
};

export const getStockCount = async () => {
	// const stockCount = await db.product.count({
	// 	where: {
	// 		isArchived: false,
	// 		stockCount: {
	// 			not: 0,
	// 		},
	// 	},
	// });
	const stockCount = await db.product.aggregate({
		_sum: {
			stockCount: true,
		},
		where: {
			isArchived: false,
			stockCount: {
				not: 0,
			},
		},
		cacheStrategy: {
			ttl: 60,
			swr: 60,
		},
	});
	return stockCount._sum.stockCount;
};

export const getSalesCount = async () => {
	const salesCount = await db.order.count({
		where: {
			isPaid: true,
		},
		cacheStrategy: {
			ttl: 60,
			swr: 60,
		},
	});

	return salesCount;
};

export const getGraphData = async (): Promise<GraphData[]> => {
	const paidOrders = await db.order.findMany({
		where: {
			isPaid: true,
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
			swr: 60,
		},
	});

	const monthlyRevenu: { [key: number]: number } = {};

	for (const order of paidOrders) {
		const month = order.createdAt.getMonth();

		let revenueForOrder = 0;

		for (const item of order.orderItems) {
			revenueForOrder += item.product.price;
		}

		monthlyRevenu[month] = (monthlyRevenu[month] || 0) + revenueForOrder;
	}

	// Converting the grouped data into the format expected by the graph
	const graphData: GraphData[] = [
		{ month: "Jan", total: 0 },
		{ month: "Feb", total: 0 },
		{ month: "Mar", total: 0 },
		{ month: "Apr", total: 0 },
		{ month: "May", total: 0 },
		{ month: "Jun", total: 0 },
		{ month: "Jul", total: 0 },
		{ month: "Aug", total: 0 },
		{ month: "Sep", total: 0 },
		{ month: "Oct", total: 0 },
		{ month: "Nov", total: 0 },
		{ month: "Dec", total: 0 },
	];

	// Filling in the revenue data
	for (const month in monthlyRevenu) {
		graphData[parseInt(month)].total = monthlyRevenu[parseInt(month)];
	}

	return graphData;
};

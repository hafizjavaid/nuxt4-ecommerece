export default defineCachedAuthenticatedEventHandler(async () => {
	const totalRevenue = await getTotalRevenue();
	const salesCount = await getSalesCount();
	const stockCount = await getStockCount();
	const graphData = await getGraphData();

	return {
		totalRevenue,
		salesCount,
		stockCount,
		graphData,
	};
},
{
	maxAge: 60 * 5,
});

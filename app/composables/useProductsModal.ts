export default createSharedComposable(() => {
	const productIdQuery = useRouteQuery<string | null>("productId", null);

	const isOpen = ref(false);
	const toggleModalState = (v: boolean) => {
		isOpen.value = v;
		if (!v) {
			productIdQuery.value = null;
		}
	};

	return {
		isOpen,
		toggleModalState,
		productIdQuery,
	};
});

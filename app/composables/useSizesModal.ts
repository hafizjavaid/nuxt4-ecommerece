export default createSharedComposable(() => {
	const sizeIdQuery = useRouteQuery<string | null>("sizeId", null);

	const isOpen = ref(false);
	const toggleModalState = (v: boolean) => {
		isOpen.value = v;
		if (!v) {
			sizeIdQuery.value = null;
		}
	};

	return {
		isOpen,
		toggleModalState,
		sizeIdQuery,
	};
});

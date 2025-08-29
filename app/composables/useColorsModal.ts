export default createSharedComposable(() => {
	const colorIdQuery = useRouteQuery<string | null>("colorId", null);

	const isOpen = ref(false);
	const toggleModalState = (v: boolean) => {
		isOpen.value = v;
		if (!v) {
			colorIdQuery.value = null;
		}
	};

	return {
		isOpen,
		toggleModalState,
		colorIdQuery,
	};
});

export default createSharedComposable(() => {
	const categoryIdQuery = useRouteQuery<string | null>("categoryId", null);

	const isOpen = ref(false);
	const toggleModalState = (v: boolean) => {
		isOpen.value = v;
		if (!v) {
			categoryIdQuery.value = null;
		}
	};

	return {
		isOpen,
		toggleModalState,
		categoryIdQuery,
	};
});

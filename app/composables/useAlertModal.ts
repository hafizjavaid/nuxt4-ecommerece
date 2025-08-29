export default createSharedComposable(() => {
	const idToDelete = useRouteQuery<string | null>("id", null);

	const isOpen = ref(false);
	const toggleModalState = (v: boolean) => {
		isOpen.value = v;
		if (!v) {
			idToDelete.value = null;
		}
	};

	return {
		isOpen,
		toggleModalState,
		idToDelete,
	};
});

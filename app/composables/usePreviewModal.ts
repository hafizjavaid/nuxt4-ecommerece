export default createSharedComposable(() => {
	const isOpen = ref(false);
	const selectedProduct = ref<CompleteProdcut | null>(null);

	const onOpen = (payload: CompleteProdcut) => {
		isOpen.value = true;
		selectedProduct.value = payload;
	};
	const onClose = () => {
		isOpen.value = false;
		selectedProduct.value = null;
	};

	return {
		onOpen,
		onClose,
		selectedProduct,
		isOpen,
	};
});

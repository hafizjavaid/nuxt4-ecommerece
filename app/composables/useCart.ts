import { useStorage } from "@vueuse/core";

export default createSharedComposable(() => {
	const items = useStorage<CompleteProdcut[]>("nuxt4-ecommerece-dev", []);

	const { showToast } = useMessage();

	const addItem = (data: CompleteProdcut) => {
		const currentItems = items.value;
		const existingItem = currentItems.find(item => item.id === data.id);

		if (existingItem) {
			return showToast({
				title: "Item alreay exist",
				color: "error",
			});
		}
		items.value = [...items.value, data];
		showToast({
			title: "Item added to cart",
		});
	};

	const removeItem = (id: string) => {
		items.value = [...items.value.filter(item => item.id !== id)];
		showToast({
			title: "Item Removed from the cart",
		});
	};
	const removeAll = () => {
		items.value = [];
		showToast({
			title: "Cart is empty now",
		});
	};

	return {
		addItem,
		removeAll,
		removeItem,
		cartItems: items,
	};
});

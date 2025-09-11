<template>
	<div class="mt-16 rounded-lg px-4 sm:px-6 lg:col-span-5 lg:mt-0 lg:px-8">
		<h2 class="text-lg font-medium ">
			Order summary for this
		</h2>
		<div class="mt-6 space-y-4">
			<div class="flex items-center justify-between border-t border-accented pt-4">
				<div class="text-base font-medium ">
					Order total
				</div>
				<div class="font-semibold">
					{{ formatter.format(Number(totalPrice)) }}
				</div>
			</div>
		</div>
		<UButton
			type="button"
			:disabled="!cartItems.length"
			class="mt-6 text-center"
			block
			@click="onCheckout"
		>
			Checkout
		</UButton>
	</div>
</template>

<script setup lang="ts">
import type { FetchError } from "ofetch";

const { cartItems, removeAll } = useCart();

const totalPrice = computed(() => {
	return cartItems.value.reduce((total, item) => {
		return total + Number(item.price);
	}, 0);
});

const route = useRoute();

const { showToast } = useMessage();
const checkoutError = ref<null | AppError>(null);
const isLoading = ref(false);

const onCheckout = async () => {
	try {
		isLoading.value = true;
		checkoutError.value = null;
		const data = await $fetch("/api/checkout", {
			method: "POST",
			body: {
				productIds: cartItems.value.map(item => item.id),
			},
		});

		if (data) {
			window.location.href = data;
			removeAll();
		}
	}
	catch (e) {
		const err = e as FetchError;
		checkoutError.value = getError(err);
	}
	finally {
		isLoading.value = false;
	}
};

onMounted(() => {
	if (route.query.success) {
		showToast({
			title: "Payment Completed",
		});
	}
	if (route.query.canceled) {
		showToast({
			title: "Something went wrong",
			color: "error",
		});
	}
});
</script>

<style scoped></style>

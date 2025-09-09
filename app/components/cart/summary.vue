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
			:disabled="!cartItem.length"
			class="mt-6 text-center"
			block
			@click="onCheckout"
		>
			Checkout
		</UButton>
	</div>
</template>

<script setup lang="ts">
const { cartItem } = useCart();

const totalPrice = computed(() => {
	return cartItem.value.reduce((total, item) => {
		return total + Number(item.price);
	}, 0);
});

const route = useRoute();

const { showToast } = useMessage();

const onCheckout = async () => {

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

<template>
	<div class="w-full">
		<div class="w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8 flex flex-col py-16 sm:py-24 lg:py-32 gap-8 sm:gap-16">
			<div class="">
				<section-heading title="Shopping Cart" />
				<div class="mt-12 lg:grid lg:grid-cols-12 lg:items-start gap-x-12">
					<div class="lg:col-span-7">
						<ul>
							<CartItem
								v-for="item in cartItems"
								:key="item.id"
								:product="item"
								class="mb-2 relative"
							/>
						</ul>
						<p v-if="!cartItems.length">
							No Items added to the cart
						</p>
					</div>
					<CartSummary />
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
const { cartItems } = useCart();
</script>

<style scoped></style>

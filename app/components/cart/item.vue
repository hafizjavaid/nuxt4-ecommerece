<template>
	<UCard :ui="{ body: 'p-2 sm:p-2' }">
		<div class="flex gap-3">
			<img :src="product.images[0]?.url" alt="" class="size-[100px] object-cover object-center rounded-md">
			<div class="flex-1 flex justify-between">
				<div class="flex flex-col">
					<div>
						<p class="text-lg font-semibold">
							{{ product.name }}
						</p>
						<p class="text-sm text-muted">
							{{ product.category.name }}
						</p>
					</div>
					<div class="mt-auto font-bold">
						{{ formatter.format(Number(product?.price)) }}
					</div>
				</div>
				<div />
			</div>
		</div>
		<div class="absolute z-10 right-2 top-2 cursor-pointer">
			<Icon name="lucide:x" @click="onRemove()" />
		</div>
	</UCard>
</template>

<script setup lang="ts">
interface CartItemProps {
	product: CompleteProdcut;
}
const props = defineProps<CartItemProps>();

const { removeItem } = useCart();

const onRemove = () => {
	removeItem(props.product.id);
};
</script>

<style scoped></style>

<template>
	<div>
		<h1 class="text-2xl font-bold ">
			{{ product.name }}
		</h1>
		<div class="mt-3 flex items-end justify-between">
			<div class="text-lg ">
				<div class="flex items-center justify-between">
					<div class="font-semibold">
						{{ formatter.format(Number(product?.price)) }}
					</div>
				</div>
			</div>
		</div>
		<div class="my-4 h-px bg-accented" />
		<div class="flex flex-col gap-y-6">
			<div class="flex items-center gap-x-4">
				<p class="font-semibold ">
					Size:
				</p>
				<div>{{ product?.size?.value }}</div>
			</div>
			<div class="flex items-center gap-x-4">
				<p class="font-semibold ">
					Color:
				</p>
				<div
					class="h-6 w-6 rounded-full"
					:style="`background-color: ${product.color.value};`"
				/>
			</div>
		</div>
		<div class="mt-10 flex items-center gap-x-3">
			<UButton
				icon="i-lucide-shopping-cart"
				block
				class="text-center"
				variant="soft"
				color="primary"
				size="xl"
				@click="addItem(product)"
			>
				Add to Cart
			</UButton>
		</div>
	</div>
</template>

<script setup lang="ts">
interface InfoProps {
	product: CompleteProdcut;
}

defineProps<InfoProps>();

const { addItem } = useCart();
</script>

<style scoped></style>

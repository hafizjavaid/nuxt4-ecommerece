<template>
	<UCard
		class="w-full"
		:ui="{ body: 'p-0 sm:p-0', footer: 'p-3 sm:p-3' }"
	>
		<div class="relative">
			<NuxtImg
				v-if="product.images.length"
				fit="cover"
				:src="product.images[0]?.url"
				height="200"
				:alt="product.name"
			/>
			<UBadge size="sm" color="error" class="rounded-full absolute top-2.5 left-2.5">
				{{ product.category.name }}
			</UBadge>
			<div class="absolute top-2.5 right-2.5">
				<UTooltip text="Preview Product">
					<UButton
						icon="ph:arrows-out-duotone"
						variant="outline"
						color="neutral"
						@click.stop="() => {
							onOpen(product);
						}"
					/>
				</UTooltip>
			</div>
		</div>
		<template #footer>
			<div class="grid my-4">
				<h3 class="text-lg font-bold">
					{{ product.name }}
				</h3>
				<p class="text-muted text-sm">
					${{ product.price }}
				</p>
			</div>
			<UButton
				block
				icon="i-lucide-shopping-cart"
				class="text-center"
				variant="soft"
				color="primary"
				@click="addItem(product)"
			>
				Add to Cart
			</UButton>
		</template>
	</UCard>
	<!-- <ProductModal></ProductModal> -->
</template>

<script setup lang="ts">
defineProps<{
	product: CompleteProdcut;
}>();

const { onOpen } = usePreviewModal();
const { addItem } = useCart();
</script>

<style scoped></style>

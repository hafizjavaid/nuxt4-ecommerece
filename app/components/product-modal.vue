<script setup lang="ts">
const { isOpen, onClose, selectedProduct } = usePreviewModal();
</script>

<template>
	<UModal
		v-model:open="isOpen"
		:title="selectedProduct?.name"
		@update:open="v => { if (!v) onClose() }"
	>
		<template #body>
			<div
				v-if="selectedProduct"
				class="grid w-full grid-cols-1 items-start gap-x-6 gap-y-8 sm:grid-cols-12 lg:gap-x-8"
			>
				<div class="sm:col-span-4 lg:col-span-6">
					<UCarousel
						v-slot="{ item }"
						:dots="selectedProduct.images.length > 1"
						:items="selectedProduct.images"
						class="w-full max-w-xs mx-auto"
					>
						<img
							:src="item.url"
							class="w-full object-cover object-center"
							:alt="item.id"
						>
					</UCarousel>
				</div>
				<div class="sm:col-span-8 lg:col-span-6">
					<ProductInfo :product="selectedProduct" />
				</div>
			</div>
		</template>
	</UModal>
</template>

<template>
	<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
		<template v-if="!isLoading">
			<UCard
				v-for="product in items"
				:key="product.id"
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
					<UBadge size="sm" color="error" class="rounded-full absolute top-[10px] left-[10px]">
						{{ product.category.name }}
					</UBadge>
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
					>
						Add to Cart
					</UButton>
				</template>
			</UCard>
		</template>
		<template v-else>
			<ProductCardLoader v-for="i in 3" :key="i" />
		</template>
	</div>
</template>

<script setup lang="ts">
defineProps<{
	items: CompleteProdcut[];
	isLoading: boolean;
}>();
</script>

<style scoped>

</style>

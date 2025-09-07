<template>
	<section class="relative isolate">
		<div class="w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8 flex flex-col py-16 sm:py-24 lg:py-32 gap-8 sm:gap-16">
			<div class="flex gap-3">
				<div class="w-full flex gap-2 items-end">
					<UFormField
						class="w-full flex-1"
						label="Name"
						name="name"
						icon="i-lucide-search"
					>
						<UInput
							v-model="productName"
							class="w-full"
							placeholder="e.g. Product 1"
						/>
					</UFormField>
					<UButton
						icon="heroicons:x-mark"
						variant="soft"
						size="md"
						@click="productName = ''"
					/>
				</div>
				<div class="w-full flex gap-2 items-end">
					<UFormField
						class="w-full"
						label="Product Category"
						name="categoryId"
					>
						<USelectMenu
							v-model="categoryIdQuery"
							:items="categories"
							:loading="categoyStatus == 'pending'"
							value-key="id"
							class="w-full"

							label-key="name"
							:search-input="{
								placeholder: 'Filter...',
								icon: 'i-lucide-search',
							}"
							icon="i-lucide-user"
							placeholder="Select category"
							:ui="{ base: ['min-h-8'] }"
						/>
					</UFormField>
					<UButton
						icon="heroicons:x-mark"
						variant="soft"
						size="md"
						@click="categoryIdQuery = ''"
					/>
				</div>
				<UFormField
					class="w-full"
					label="Product Color"
					name="colorId"
				>
					<USelectMenu
						v-model="colorIdQuery"
						:items="colors"
						:loading="colorStatus == 'pending'"
						value-key="id"
						class="w-full"

						label-key="name"
						:search-input="{
							placeholder: 'Filter...',
							icon: 'i-lucide-search',
						}"
						:ui="{ value: 'ml-1', base: ['min-h-8'] }"
					>
						<template v-if="selectedColorCode" #leading>
							<div class="h-4 w-4 rounded-full border border-transparent" :style="`background-color: ${selectedColorCode}`" />
						</template>
					</USelectMenu>
				</UFormField>
				<UFormField
					class="w-full"
					label="Product Size"
					name="sizeId"
				>
					<USelectMenu
						v-model="sizeIdQuery"
						:items="sizes"
						:loading="sizeStatus == 'pending'"
						value-key="id"
						class="w-full"

						label-key="name"
						:search-input="{
							placeholder: 'Filter...',
							icon: 'i-lucide-search',
						}"
						:ui="{ base: ['min-h-8'] }"
					/>
				</UFormField>
			</div>

			<NoResults v-if="status !== 'pending' && (!products || !products.length)" />

			<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
				<template v-if="status != 'pending'">
					<ProductCard
						v-for="product in products"
						:key="product.id"
						:product="product"
					/>
				</template>
				<template v-else>
					<product-card-loader
						v-for="n in 4"
						:key="n"
					/>
				</template>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
const sizeIdQuery = useRouteQuery<string>("sizeId", "");
const categoryIdQuery = useRouteQuery<string>("categoryId", "");
const colorIdQuery = useRouteQuery<string>("colorId", "");
const productName = useRouteQuery<string>("name", "");
const debouncedProductName = refDebounced(productName, 1000);

const { data: products, status } = await useFetch<CompleteProdcut[]>("/api/admin/products", {
	lazy: true,
	query: {
		categoryId: categoryIdQuery,
		sizeId: sizeIdQuery,
		colorId: colorIdQuery,
		name: debouncedProductName,
	},
});

const { data: sizes, status: sizeStatus } = await useFetch("/api/admin/sizes", {
	key: "sizes",
});

const { data: colors, status: colorStatus } = await useFetch("/api/admin/colors", {
	key: "colors",

});

const { data: categories, status: categoyStatus } = await useFetch("/api/admin/categories/categories-with-details", {
	key: "categories",
});

const selectedColorCode = computed(() => colors.value?.find(color => color.id === colorIdQuery.value)?.value);
</script>

<style scoped>

</style>

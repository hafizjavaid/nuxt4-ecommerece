<template>
	<main>
		<div class="relative isolate">
			<div class="absolute rounded-full dark:bg-(--ui-primary) bg-(--ui-primary) blur-[300px] size-60 sm:size-80 transform -translate-x-1/2 left-1/2 -translate-y-80" />
			<div class="w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:grid py-24 sm:py-32 lg:py-40 gap-16 sm:gap-y-24">
				<div class="text-center">
					<div class="">
						<div class="mb-4 justify-center">
							<UBadge class="rounded-full" color="primary" variant="outline">
								Announcing our next summer products
							</UBadge>
						</div>

						<h1 class="text-2xl text-pretty tracking-tight font-bold text-highlighted sm:text-4xl">
							NuxtCommerece - Your One-Stop Shop for Everything
						</h1>

						<div class="text-lg sm:text-xl/8 text-muted text-balance mt-6">
							Discover premium products at competitive prices, with fast shipping and exceptional customer service.
						</div>
					</div>

					<div class="mt-10">
						<div class="flex flex-wrap gap-x-6 gap-y-3 justify-center">
							<UButton
								variant="subtle"
								color="neutral"
								to="/admin/products"
								trailing-icon="i-lucide-arrow-right"
								size="md"
							>
								Shop Now
							</UButton>
							<UButton

								to="#test"
								size="md"
							>
								Explore Categories
							</UButton>
						</div>
					</div>
				</div>
			</div>
		</div>
		<section class="relative isolate">
			<div class="w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8 flex flex-col py-16 sm:py-24 lg:py-32 gap-8 sm:gap-16">
				<section-heading title="Shop by Category" description="Find the perfect product for your needs from our curated collections" />
				<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
					<template v-if="status != 'pending'">
						<UCard
							v-for="category in categories"
							:key="category.id"
							class="w-full"
							:ui="{ body: 'p-1 sm:p-2', footer: 'p-3 sm:p-3' }"
						>
							<NuxtImg
								v-if="category.thumbnailUrl"
								fit="cover"
								:src="category.thumbnailUrl"
								height="200"
								:alt="category.name"
							/>
							<template #footer>
								<div class="grid">
									<h3 class="text-lg font-bold">
										{{ category.name }}
									</h3>
									<p class="text-muted text-sm">
										{{ category.productCount }} Products
									</p>
								</div>
							</template>
						</UCard>
					</template>
					<template v-else>
						<UCard
							v-for="n in 4"
							:key="n"
							class="w-full"
							:ui="{ body: 'p-1 sm:p-2' }"
						>
							<USkeleton class="h-[200px] w-full" />
							<template #footer>
								<div class="grid gap-2">
									<USkeleton class="h-4 w-[100px]" />
									<USkeleton class="h-4 w-[50px]" />
								</div>
							</template>
						</UCard>
					</template>
				</div>
			</div>
		</section>
		<section class="relative isolate">
			<div class="w-full max-w-(--ui-container) mx-auto px-4 sm:px-6 lg:px-8 flex flex-col py-16 sm:py-24 lg:py-32 gap-8 sm:gap-16">
				<section-heading title="Featured Products" description="Check out our latest and most popular products" />
				<div class="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
					<template v-if="productStatus != 'pending'">
						<UCard
							v-for="product in products"
							:key="product.id"
							class="w-full"
							:ui="{ body: 'p-0 sm:p-0', footer: 'p-3 sm:p-3' }"
						>
							<NuxtImg
								v-if="product.images.length"
								fit="cover"
								:src="product.images[0]?.url"
								height="200"
								:alt="product.name"
							/>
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
						<UCard
							v-for="n in 4"
							:key="n"
							class="w-full"
							:ui="{ body: 'p-1 sm:p-2' }"
						>
							<USkeleton class="h-[200px] w-full" />
							<template #footer>
								<div class="grid gap-2">
									<USkeleton class="h-4 w-[100px]" />
									<USkeleton class="h-4 w-[50px]" />
								</div>
							</template>
						</UCard>
					</template>
				</div>
			</div>
		</section>
	</main>
</template>

<script setup lang="ts">
// const { loggedIn, user, session, clear } = useUserSession();

const { data: categories, status } = await useFetch("/api/admin/categories/categories-with-details");
const { data: products, status: productStatus } = await useFetch("/api/admin/products?isFeatured=true");
</script>

<style scoped>

</style>

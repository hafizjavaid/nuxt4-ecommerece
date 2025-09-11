<template>
	<div class="min-h-screen relative">
		<AppNavbar>
			<template #center>
				<div v-if="status != 'pending' && categories" class="flex items-center gap-x-4">
					<UButton
						v-for="category in categories"
						:key="category.id"
						variant="ghost"
						:to="`/products?categoryId=${category.id}`"
					>
						{{ category.name }}
					</UButton>
				</div>
			</template>
			<template #right>
				<div class="flex items-center gap-2">
					<ThemeToggler />
					<UButton
						icon="i-lucide-shopping-cart"
						variant="soft"
						to="/cart"
					>
						{{ cartItems ? cartItems.length : 0 }}
					</UButton>
				</div>
			</template>
		</AppNavbar>
		<div class="flex flex-1 pt-16 w-full sm:w-auto">
			<slot />
		</div>
	</div>
</template>

<script setup lang="ts">
import type { Category } from "@prisma/client";

const { data: categories, status } = await useFetch<Category[]>("/api/admin/categories", {
	key: "categories",
	transform: (data) => {
		return data ? data : [];
	},
	lazy: true,
	server: false,
});

const { cartItems } = useCart();
</script>

<style scoped>

</style>

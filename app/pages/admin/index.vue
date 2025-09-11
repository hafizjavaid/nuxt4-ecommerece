<template>
	<div>
		<div class="flex items-center justify-between">
			<Heading title="Dashboard" description="Overview of our ecommerece shop" />
		</div>
		<div class="grid gap-4 grid-cols-3 mt-8">
			<UCard :ui="{ body: 'p-3 sm:p-3' }" variant="subtle">
				<div class="flex flex-row items-center justify-between">
					<div class="text-sm font-medium">
						Total Revenue
					</div>
					<Icon name="lucide:dollar-sign" />
				</div>
				<div class="mt-4">
					<div v-if="data?.totalRevenue" class="text-2xl font-bold">
						{{ formatter.format(data.totalRevenue) }}
					</div>
				</div>
			</UCard>
			<UCard :ui="{ body: 'p-3 sm:p-3' }" variant="subtle">
				<div class="flex flex-row items-center justify-between">
					<div class="text-sm font-medium">
						Sales
					</div>
					<Icon name="lucide:credit-card" />
				</div>
				<div class="mt-4">
					<div v-if="data?.salesCount" class="text-2xl font-bold">
						+{{ data.salesCount }}
					</div>
				</div>
			</UCard>
			<UCard :ui="{ body: 'p-3 sm:p-3' }" variant="subtle">
				<div class="flex flex-row items-center justify-between">
					<div class="text-sm font-medium">
						Products in Stock
					</div>
					<Icon name="lucide:package" />
				</div>
				<div class="mt-4">
					<div v-if="data?.stockCount" class="text-2xl font-bold">
						{{ data.stockCount }}
					</div>
				</div>
			</UCard>
		</div>
	</div>
</template>

<script setup lang="ts">
definePageMeta({
	layout: "admin",
	middleware: "admin",
});

const { data, status } = await useFetch("/api/admin/analytics", {
	key: "analytics",
	lazy: true,
});

const isLoading = computed(() => status.value === "pending");
</script>

<style scoped>

</style>

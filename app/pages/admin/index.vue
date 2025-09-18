<template>
	<div>
		<div class="flex items-center justify-between">
			<Heading title="Dashboard" description="Overview of our ecommerece shop" />
		</div>
		<div class="flex flex-col space-y-4">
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
			<ClientOnly>
				<div class="flex justify-center border border-muted relative rounded-md p-4">
					<div class="w-full p-4 bg-elevated/50" style="display: flex; flex-direction: column-reverse; gap: 1rem;">
						<BarChart
							v-if="!isLoading"
							:data="salesData"
							:height="300"
							:categories="RevenueCategories"
							:y-axis="['total']"
							:x-num-ticks="salesData.length"
							:radius="4"
							:y-grid-line="true"
							:x-formatter="xFormatter"
							:y-formatter="yFormatter"
							:legend-position="LegendPosition.Top"
							:hide-legend="false"
						/>
						<USkeleton v-else class="h-[300px] rounded-md" />
					</div>
				</div>
			</ClientOnly>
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
	server: false,
});

const isLoading = computed(() => status.value === "pending");

const salesData = computed(() => data.value ? data.value.graphData : []);
const xFormatter = (i: number): string => `${salesData.value[i]?.month}`;
const yFormatter = (tick: number) => {
	return tick.toString();
};
const RevenueCategories = computed(() => ({
	total: {
		name: "Monthly Sales",
		color: "#22c55e",
	},
}));
</script>

<style scoped>

</style>

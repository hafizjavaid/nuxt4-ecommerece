<script lang="ts" setup>
const { data, status } = await useFetch("/api/admin/analytics", {
	key: "analytics",
	lazy: true,
	server: false,
});

const isLoading = computed(() => status.value === "pending");

const salesData = computed(() => data.value ? data.value.graphData : []);
const xFormatter = (i: number): string => `${salesData.value[i]?.month}`;
const yFormatter = (tick: number) => {
	console.log(tick);

	return tick.toString();
};
const RevenueCategories = computed(() => ({
	total: {
		name: "Monthly Sales",
		color: "#22c55e",
	},
}));
</script>

<template>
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
</template>

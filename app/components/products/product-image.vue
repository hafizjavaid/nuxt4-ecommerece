<template>
	<div class="flex items-center gap-x-2">
		<UCard
			:ui="{
				body: 'p-1 sm:p-1',
				root: 'rounded-none',
			}"
			variant="subtle"
		>
			<NuxtImg
				fit="cover"
				:src="product.images[0]?.url"
				width="50"
				height="50"
				:alt="product.id"
			/>
		</UCard>
		{{ product.name }}
	</div>
</template>

<script setup lang="ts">
defineProps<{
	product: CompleteProdcut;
}>();
</script>

<style scoped></style>

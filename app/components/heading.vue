<template>
	<div class="flex items-center justify-between">
		<div>
			<h2 class="text-2xl font-bold tracking-tight">
				{{ title }}
			</h2>
			<p v-if="description" class="text-sm text-muted">
				{{ description }}
			</p>
		</div>
		<slot name="action" />
	</div>
</template>

<script setup lang="ts">
interface HeadingProps {
	title: string;
	description?: string;
}

defineProps<HeadingProps>();
</script>

<style scoped></style>

<template>
	<div class="flex items-center gap-x-2">
		<div class="h-6 w-6 rounded-full border border-transparent" :style="`background-color: ${colorCode}`" />
		{{ colorCode }}
	</div>
</template>

<script setup lang="ts">
defineProps<{
	colorCode: string;
}>();
</script>

<style scoped></style>

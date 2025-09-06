<template>
	<div class="mb-8 flex flex-col items-center text-center">
		<h2
			class="font-display text-3xl leading-tight font-bold tracking-tight md:text-4xl"
		>
			{{ title }}
		</h2>
		<div class="mt-2 h-1 w-12 rounded-full bg-primary" />

		<p v-if="description" class="mt-4 max-w-2xl text-center text-muted-foreground">
			{{ description }}
		</p>
	</div>
</template>

<script setup lang="ts">
interface HeadingProps {
	title: string;
	description?: string;
}

defineProps<HeadingProps>();
</script>

<style scoped>

</style>

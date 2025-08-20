<template>
	<UButton
		:icon="mode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
		color="neutral"
		variant="ghost"
		@click="toggleTheme"
	/>
</template>

<script setup lang="ts">
const mode = useColorMode();

const toggleTheme = () => {
	mode.preference = mode.value === "light" ? "dark" : "light";
};
</script>

<style scoped>

</style>

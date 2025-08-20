<template>
	<div class="min-h-screen flex flex-col items-center relative">
		<AppNavbar>
			<template #center>
				<slot name="nav-center" />
			</template>
			<template #right>
				<ThemeToggler />
			</template>
		</AppNavbar>
		<div class="flex flex-1 pt-16 w-full sm:w-auto">
			<slot />
		</div>
	</div>
</template>

<script setup lang="ts">

</script>

<style scoped>

</style>

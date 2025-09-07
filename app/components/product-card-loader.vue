<template>
	<UCard
		class="w-[300px] max-w-full"
		:ui="{ body: 'p-1 sm:p-2' }"
	>
		<USkeleton class="h-[200px] w-full" />
		<template #footer>
			<div class="grid gap-2">
				<USkeleton class="h-4 w-[100px]" />
				<USkeleton class="h-4 w-[50px]" />
			</div>
		</template>
	</UCard>
</template>

<script setup lang="ts">

</script>

<style scoped>

</style>

<script setup lang="ts">
const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
	<UModal
		title="Are you sure?"
		description="This action cannot be undone"
		:ui="{ footer: 'justify-end' }"
		:close="{ onClick: () => emit('close', false) }"
	>
		<template #footer>
			<UButton
				label="Cancel"
				color="neutral"
				variant="outline"
				@click="emit('close', false)"
			/>
			<UButton label="Continue" color="error" @click="emit('close', true)" />
		</template>
	</UModal>
</template>

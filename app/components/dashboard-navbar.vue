<template>
	<nav
		class="fixed h-16 top-0 right-0 z-50 left-0 sm:left-72 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-b border-gray-200 dark:border-gray-800"
	>
		<UContainer class="flex h-full items-center justify-between sm:justify-end gap-4">
			<UDrawer
				v-model:open="open"
				direction="left"
				:handle="false"
				:ui="{ header: 'flex items-center justify-between h-16 px-5', container: 'p-0 w-72 gap-0' }"
			>
				<UButton
					color="neutral"
					variant="subtle"
					icon="i-lucide-menu"
					class="sm:hidden"
				/>

				<template #header>
					<Logo />
					<UButton
						color="neutral"
						variant="ghost"
						icon="i-lucide-x"
						@click="open = false"
					/>
				</template>

				<template #body>
					<div class="flex flex-col h-full">
						<div class="flex-1 overflow-y-auto">
							<u-separator />
							<div class="px-3 py-4">
								<UNavigationMenu
									:items="sidebarItems"
									orientation="vertical"
									class="data-[orientation=vertical]:w-full"
									:ui="{ label: 'py-2.5', link: 'py-3' }"
								/>
							</div>
						</div>
					</div>
				</template>
			</UDrawer>
			<div class="flex items-center gap-4">
				<ClientOnly>
					<ThemeToggler />
				</ClientOnly>
			</div>
		</UContainer>
	</nav>
</template>

<script setup lang="ts">
const open = ref(false);
</script>

<style scoped>

</style>

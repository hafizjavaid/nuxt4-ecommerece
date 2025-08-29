<template>
	<div>
		<dashboard-sidebar />
		<div
			class="h-screen transition-all duration-300 overflow-hidden flex flex-col ml-0 sm:ml-72"
		>
			<dashboard-navbar />
			<div class="pt-16 flex-1 overflow-auto">
				<u-container class="py-4 sm:py-6 lg:py-8">
					<slot />
				</u-container>
			</div>
		</div>
	</div>
</template>

<style scoped>

</style>

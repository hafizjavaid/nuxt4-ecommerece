<template>
	<div v-if="loggedIn && user">
		<h1>Welcome {{ user }}!</h1>
		<p>Logged in since {{ session?.loggedInAt }}</p>
		<button @click="clear">
			Logout
		</button>
	</div>
	<div v-else>
		<h1>Not logged in</h1>
		<nuxt-link to="/admin/auth/login">Login as Admin</nuxt-link>
	</div>
</template>

<script setup lang="ts">
const { loggedIn, user, session, clear } = useUserSession();
</script>

<style scoped>

</style>

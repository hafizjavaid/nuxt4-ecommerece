<template>
	<UContainer class="flex items-center justify-center sm:p-4 sm:min-w-160">
		<UCard class="w-full max-w-md">
			<template #header>
				<div class="text-center p-4">
					<h1 class="text-xl font-semibold">
						Welcome to NuxtCommerece
					</h1>
				</div>
			</template>
			<div class="space-y-4">
				<UForm
					:schema="loginSchema"
					:state="state"
					class="space-y-4"
					@submit="onSubmit"
				>
					<UAlert
						v-if="authError"
						color="error"
						variant="subtle"
						:title="authError.statusCode + ''"
						:description="authError.statusMessage"
						icon="i-lucide-triangle-alert"
					/>
					<UFormField
						label="Email"
						name="email"
						autocomplete="email"
						required
					>
						<UInput
							v-model="state.email"
							type="email"
							placeholder="Email Address"
							class="w-full"
						/>
					</UFormField>
					<UFormField
						label="Password"
						name="password"
						required
					>
						<UInput
							v-model="state.password"
							type="password"
							placeholder="Password"
							class="w-full"
						/>
					</UFormField>
					<UButton
						type="submit"
						color="primary"
						block
					>
						Sign in
					</UButton>
				</UForm>
			</div>
		</UCard>
	</UContainer>
</template>

<script setup lang="ts">
import type { FormSubmitEvent } from "@nuxt/ui";
import type { FetchError } from "ofetch";

const { fetch: refreshSession } = useUserSession();

const state = reactive<Partial<LoginSchema>>({
	email: "",
	password: "",
});

const authError = ref<null | AppError>(null);
const isLoading = ref(false);

async function onSubmit(event: FormSubmitEvent<LoginSchema>) {
	try {
		isLoading.value = true;
		authError.value = null;
		const data = await $fetch("/api/admin/login", {
			method: "POST",
			body: {
				email: event.data.email,
				password: event.data.password,
			},
		});

		if (data) {
			await refreshSession();
			await navigateTo("/");
		}
	}
	catch (e) {
		const err = e as FetchError;
		authError.value = getError(err);
	}
	finally {
		isLoading.value = false;
		state.email = "";
		state.password = "";
	}
}
</script>

<style scoped>

</style>

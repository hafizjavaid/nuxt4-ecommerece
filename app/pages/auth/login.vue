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
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
					<UButton
						color="neutral"
						variant="outline"
						icon="i-simple-icons-google"
						class="justify-center"
						:loading="false"
						:disabled="false"
					>
						Google
					</UButton>
					<UButton
						color="neutral"
						variant="outline"
						icon="i-simple-icons-github"
						class="justify-center"
						:loading="false"
						:disabled="false"
					>
						Github
					</UButton>
				</div>
				<USeparator label="Or" />
				<UForm
					:schema="schema"
					:state="state"
					class="space-y-4"
					@submit="onSubmit"
				>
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
				<div class="text-center text-sm">
					Don't have an account?
					<UButton
						variant="link"
						color="primary"
						:disabled="false"
						to="/auth/register"
						class="-ml-2"
					>
						Create Now
					</UButton>
				</div>
			</div>
		</UCard>
	</UContainer>
</template>

<script setup lang="ts">
import * as z from "zod";
import type { FormSubmitEvent } from "@nuxt/ui";

const schema = z.object({
	email: z.email("Invalid email address"),
	password: z.string().min(8, "Password must be at least 8 characters"),
});

type Schema = z.output<typeof schema>;

const state = reactive<Partial<Schema>>({
	email: "",
	password: "",
});

async function onSubmit(event: FormSubmitEvent<Schema>) {
	console.log(event.data);
}
</script>

<style scoped>

</style>

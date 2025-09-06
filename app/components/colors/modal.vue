<script lang="ts" setup>
import { createReusableTemplate, useMediaQuery } from "@vueuse/core";
import type { Color } from "@prisma/client";
import type { FormSubmitEvent } from "@nuxt/ui";
import type { FetchError } from "ofetch";

const [DefineFormTemplate, ReuseFormTemplate] = createReusableTemplate();
const isDesktop = useMediaQuery("(min-width: 768px)");
const { isOpen, toggleModalState, colorIdQuery } = useColorsModal();
const { showToast } = useMessage();

const isEditing = computed(() => !!colorIdQuery.value);
const title = computed(() => (isEditing.value ? "Edit Color" : "Create Color"));
const description = computed(() =>
	isEditing.value
		? "Make changes to color details. Click save when you're done."
		: "Enter color details. Click save when you're done.",
);
const actionLabel = computed(() => (isEditing.value ? "Save Changes" : "Create Color"));
const toastMessage = computed(() => (isEditing.value ? "Color Updated" : "Color Added"));

const state = reactive<Partial<SizeSchema>>({ name: "", value: "" });
const nuxtApp = useNuxtApp();

const currentColor = computed(() => {
	const allColors: Color[] | undefined = nuxtApp.payload.data["colors"] || nuxtApp.static.data["colors"];
	return allColors ? allColors.find(color => color.id === colorIdQuery.value) : undefined;
});

watch(currentColor, (newColor) => {
	if (newColor) {
		state.name = newColor.name;
		state.value = newColor.value;
	}
	else {
		state.name = "";
		state.value = "";
	}
});

const submitError = ref<null | AppError>(null);
const isLoading = ref(false);

async function onSubmit(event: FormSubmitEvent<SizeSchema>) {
	try {
		isLoading.value = true;
		if (isEditing.value && colorIdQuery.value) {
			await $fetch(`/api/admin/colors/${colorIdQuery.value}`, {
				method: "PATCH",
				body: {
					name: event.data.name,
					value: event.data.value,
				},
			});
		}
		else {
			await $fetch(`/api/admin/colors`, {
				method: "POST",
				body: {
					name: event.data.name,
					value: event.data.value,
				},
			});
		}
		await refreshNuxtData("colors");
		showToast({
			title: toastMessage.value,
		});
		toggleModalState(false);
	}
	catch (e) {
		const err = e as FetchError;
		submitError.value = getError(err);
	}
	finally {
		isLoading.value = false;
	}
}
</script>

<template>
	<DefineFormTemplate>
		<UForm
			:schema="colorSchema"
			:state="state"
			class="space-y-4"
			@submit.prevent="onSubmit"
		>
			<UAlert
				v-if="submitError"
				color="error"
				variant="subtle"
				:title="submitError.statusCode + ''"
				:description="submitError.statusMessage"
				icon="i-lucide-triangle-alert"
			/>
			<UFormField
				class="w-full"
				label="Name"
				name="name"
				required
			>
				<UInput
					v-model="state.name"
					class="w-full"
					placeholder="e.g. Red"
					required
				/>
			</UFormField>
			<UFormField
				class="w-full"
				label="Value"
				name="value"
				required
			>
				<UInput
					v-model="state.value"
					class="w-full"
					placeholder="e.g. #000000"
					required
					type="color"
				/>
			</UFormField>
			<UButton
				:label="actionLabel"
				type="submit"
				:loading="isLoading"
				:disabled="isLoading"
			/>
		</UForm>
	</DefineFormTemplate>

	<UModal
		v-if="isDesktop"
		v-model:open="isOpen"
		:title="title"
		:description="description"
		@update:open="v => { if (!v) toggleModalState(false) }"
	>
		<template #body>
			<ReuseFormTemplate />
		</template>
	</UModal>

	<UDrawer
		v-else
		v-model:open="isOpen"
		:title="title"
		:description="description"
		direction="right"
		@update:open="v => { if (!v) toggleModalState(false) }"
	>
		<template #body>
			<ReuseFormTemplate />
		</template>
	</UDrawer>
</template>

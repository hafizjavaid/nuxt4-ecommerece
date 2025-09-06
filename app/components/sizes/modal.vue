<script lang="ts" setup>
import { createReusableTemplate, useMediaQuery } from "@vueuse/core";
import type { Size } from "@prisma/client";
import type { FormSubmitEvent } from "@nuxt/ui";
import type { FetchError } from "ofetch";

const [DefineFormTemplate, ReuseFormTemplate] = createReusableTemplate();
const isDesktop = useMediaQuery("(min-width: 768px)");
const { isOpen, toggleModalState, sizeIdQuery } = useSizesModal();
const { showToast } = useMessage();

const isEditing = computed(() => !!sizeIdQuery.value);
const title = computed(() => (isEditing.value ? "Edit Size" : "Create Size"));
const description = computed(() =>
	isEditing.value
		? "Make changes to size details. Click save when you're done."
		: "Enter size details. Click save when you're done.",
);
const actionLabel = computed(() => (isEditing.value ? "Save Changes" : "Create Size"));
const toastMessage = computed(() => (isEditing.value ? "Size Updated" : "Size Added"));

const state = reactive<Partial<SizeSchema>>({ name: "", value: "" });
const nuxtApp = useNuxtApp();

const currentSize = computed(() => {
	const allSizes: Size[] | undefined = nuxtApp.payload.data["sizes"] || nuxtApp.static.data["sizes"];
	return allSizes ? allSizes.find(size => size.id === sizeIdQuery.value) : undefined;
});

watch(currentSize, (newSize) => {
	if (newSize) {
		state.name = newSize.name;
		state.value = newSize.value;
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
		if (isEditing.value && sizeIdQuery.value) {
			await $fetch(`/api/admin/sizes/${sizeIdQuery.value}`, {
				method: "PATCH",
				body: {
					name: event.data.name,
					value: event.data.value,
				},
			});
		}
		else {
			await $fetch(`/api/admin/sizes`, {
				method: "POST",
				body: {
					name: event.data.name,
					value: event.data.value,
				},
			});
		}
		await refreshNuxtData("sizes");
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
			:schema="sizeSchema"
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
					placeholder="e.g. Large"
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
					placeholder="e.g. lg"
					required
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

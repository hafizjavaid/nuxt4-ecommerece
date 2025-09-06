<script lang="ts" setup>
import { createReusableTemplate, useMediaQuery } from "@vueuse/core";
import type { Category } from "@prisma/client";
import type { FormSubmitEvent } from "@nuxt/ui";
import type { FetchError } from "ofetch";

const [DefineFormTemplate, ReuseFormTemplate] = createReusableTemplate();
const isDesktop = useMediaQuery("(min-width: 768px)");
const { isOpen, toggleModalState, categoryIdQuery } = useCategoriesModal();
const { showToast } = useMessage();

const isEditing = computed(() => !!categoryIdQuery.value);
const title = computed(() => (isEditing.value ? "Edit Category" : "Create Category"));
const description = computed(() =>
	isEditing.value
		? "Make changes to category details. Click save when you're done."
		: "Enter category details. Click save when you're done.",
);
const actionLabel = computed(() => (isEditing.value ? "Save Changes" : "Create Category"));
const toastMessage = computed(() => (isEditing.value ? "Category Updated" : "Category Added"));

const state = reactive<Partial<CategorySchema>>({ name: "" });
const nuxtApp = useNuxtApp();

const currentCategory = computed(() => {
	const allCategories: Category[] | undefined = nuxtApp.payload.data["categories"] || nuxtApp.static.data["categories"];
	return allCategories ? allCategories.find(category => category.id === categoryIdQuery.value) : undefined;
});

watch(currentCategory, (newCategory) => {
	if (newCategory) {
		state.name = newCategory.name;
	}
	else {
		state.name = "";
	}
});

const submitError = ref<null | AppError>(null);
const isLoading = ref(false);

async function onSubmit(event: FormSubmitEvent<CategorySchema>) {
	try {
		isLoading.value = true;
		if (isEditing.value && categoryIdQuery.value) {
			await $fetch(`/api/admin/categories/${categoryIdQuery.value}`, {
				method: "PATCH",
				body: {
					name: event.data.name,
				},
			});
		}
		else {
			await $fetch(`/api/admin/categories`, {
				method: "POST",
				body: {
					name: event.data.name,
				},
			});
		}
		await refreshNuxtData("categories");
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
			:schema="categorySchema"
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
					placeholder="e.g. Bags"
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

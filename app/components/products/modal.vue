<script lang="ts" setup>
import { createReusableTemplate, useMediaQuery } from "@vueuse/core";
import type { Product } from "@prisma/client";
import type { FormSubmitEvent } from "@nuxt/ui";
import type { FetchError } from "ofetch";
import type { ProductSchema } from "~~/shared/utils/product-schema";

const [DefineFormTemplate, ReuseFormTemplate] = createReusableTemplate();
const isDesktop = useMediaQuery("(min-width: 768px)");
const { isOpen, toggleModalState, productIdQuery } = useProductsModal();
const { showToast } = useMessage();

const isEditing = computed(() => !!productIdQuery.value);
const title = computed(() => (isEditing.value ? "Edit Product" : "Create Product"));
const description = computed(() =>
	isEditing.value
		? "Make changes to product details. Click save when you're done."
		: "Enter product details. Click save when you're done.",
);
const actionLabel = computed(() => (isEditing.value ? "Save Changes" : "Create Product"));
const toastMessage = computed(() => (isEditing.value ? "Product Updated" : "Product Added"));

const state = reactive<Partial<ProductSchema>>({
	name: "",
	price: 0,
	categoryId: "",
	sizeId: "",
	colorId: "",
	images: [],
	isFeatured: false,
	isArchived: false,

});
const nuxtApp = useNuxtApp();

const currentProduct = computed(() => {
	const allProducts: Product[] | undefined = nuxtApp.payload.data["products"] || nuxtApp.static.data["products"];
	return allProducts ? allProducts.find(product => product.id === productIdQuery.value) : undefined;
});

watch(currentProduct, (newProduct) => {
	if (newProduct) {
		state.name = newProduct.name;
		// state.value = newProduct.value;
	}
	else {
		state.name = "";
		// state.value = "";
	}
});

const submitError = ref<null | AppError>(null);
const isSubmitting = ref(false);

async function onSubmit(event: FormSubmitEvent<ProductSchema>) {
	try {
		isSubmitting.value = true;
		console.log(event.data);
		// if (isEditing.value && productIdQuery.value) {
		// 	await $fetch(`/api/admin/products/${productIdQuery.value}`, {
		// 		method: "PATCH",
		// 		body: {
		// 			name: event.data.name,
		// 			value: event.data.value,
		// 		},
		// 	});
		// }
		// else {
		// 	await $fetch(`/api/admin/products`, {
		// 		method: "POST",
		// 		body: {
		// 			name: event.data.name,
		// 			value: event.data.value,
		// 		},
		// 	});
		// }
		await refreshNuxtData("products");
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
		isSubmitting.value = false;
	}
}

const isLoading = computed(() => sizeStatus.value === "pending" || categoriesStatus.value === "pending" || colorsStatus.value === "pending" || isSubmitting.value ? true : false);

const { data: products, status: sizeStatus } = await useFetch<Product[]>("/api/admin/products", {
	key: "products",
	transform: (data) => {
		return data ? data : [];
	},
	lazy: true,
});
const { data: categories, status: categoriesStatus } = await useFetch<Product[]>("/api/admin/categories", {
	key: "categories",
	transform: (data) => {
		return data ? data : [];
	},
	lazy: true,
});
const { data: colors, status: colorsStatus } = await useFetch<Product[]>("/api/admin/colors", {
	key: "colors",
	transform: (data) => {
		return data ? data : [];
	},
	lazy: true,
});
</script>

<template>
	<DefineFormTemplate>
		<UForm :state="state" class="space-y-4" @submit.prevent="onSubmit">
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
				label="Price"
				name="price"
				required
			>
				<UInputNumber
					v-model="state.price"
					class="w-full"
					required
				/>
			</UFormField>
			<UFormField
				class="w-full"
				label="Product Category"
				name="categoryId"
				required
			>
				<USelectMenu
					v-model="state.categoryId"
					:items="categories"
					:loading="categoriesStatus == 'pending'"
					value-key="id"
					class="w-full"
					required
					label-key="name"
					:search-input="{
						placeholder: 'Filter...',
						icon: 'i-lucide-search',
					}"
				/>
			</UFormField>
			<UFormField
				class="w-full"
				label="Product Colors"
				name="colorId"
				required
			>
				<USelectMenu
					v-model="state.colorId"
					:items="colors"
					:loading="colorsStatus == 'pending'"
					value-key="id"
					class="w-full"
					required
					label-key="name"
					:search-input="{
						placeholder: 'Filter...',
						icon: 'i-lucide-search',
					}"
				>
					<template #leading="{ modelValue }">
						<div>{{ modelValue }}</div>
					</template>
				</USelectMenu>
			</UFormField>
			<UFormField
				class="w-full"
				label="Product Product"
				name="sizeId"
				required
			>
				<USelectMenu
					v-model="state.sizeId"
					:items="products"
					:loading="sizeStatus == 'pending'"
					value-key="id"
					class="w-full"
					required
					label-key="name"
					:search-input="{
						placeholder: 'Filter...',
						icon: 'i-lucide-search',
					}"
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

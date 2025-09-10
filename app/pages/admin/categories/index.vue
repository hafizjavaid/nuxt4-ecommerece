<template>
	<div class="flex items-center justify-between">
		<Heading title="Categories" description="Manage Categories" />
		<u-button icon="lucide:plus" label="Add New" @click="toggleModalState(true)" />
	</div>
	<div class="flex-1 border border-accented w-full mt-4">
		<div class="flex px-4 py-3.5 border-b border-accented">
			<UInput v-model="globalFilter" class="max-w-sm" placeholder="Filter..." />
		</div>
		<UTable
			v-model:global-filter="globalFilter"
			:data="data"
			:columns="columns"
			:loading="isLoading"
			class="flex-1"
		/>
	</div>
	<CategoriesModal />
</template>

<script setup lang="ts">
import { resolveComponent } from "vue";
import type { Category } from "@prisma/client";
import type { TableColumn } from "@nuxt/ui";
import type { Row } from "@tanstack/vue-table";
import AlertModal from "~/components/alert-modal.vue";

definePageMeta({
	layout: "admin",
	middleware: "admin",
});

const { toggleModalState, categoryIdQuery } = useCategoriesModal();

const UButton = resolveComponent("UButton");
const UDropdownMenu = resolveComponent("UDropdownMenu");

const { data, status } = await useFetch<Category[]>("/api/admin/categories", {
	key: "categories",
	transform: (data) => {
		return data ? data : [];
	},
	lazy: true,
});

const globalFilter = ref("");

const columns: TableColumn<Category>[] = [
	{
		accessorKey: "name",
		header: "Name",
	},
	{
		accessorKey: "createdAt",
		header: "Created At",
		cell: ({ row }) => useDateFormat(new Date(row.original.createdAt), "MMMM D, YYYY").value,
	},
	{
		id: "actions",
		cell: ({ row }) => {
			return h(
				"div",
				{ class: "text-right" },
				h(
					UDropdownMenu,
					{
						"content": {
							align: "end",
							class: "w-48",
						},
						"items": getRowItems(row),
						"aria-label": "Actions dropdown",
					},
					() =>
						h(UButton, {
							"icon": "i-lucide-ellipsis-vertical",
							"color": "neutral",
							"variant": "ghost",
							"class": "ml-auto",
							"aria-label": "Actions dropdown",
						}),
				),
			);
		},
	},
];

const overlay = useOverlay();
const modal = overlay.create(AlertModal);
const isDeleting = ref(false);
const isLoading = computed(() => status.value === "pending" || isDeleting.value ? true : false);
const { showToast, handleErrorToast } = useMessage();

function getRowItems(row: Row<Category>) {
	return [
		{
			label: "Edit",
			onSelect() {
				categoryIdQuery.value = row.original.id + "";
				toggleModalState(true);
			},
			icon: "i-lucide-pencil",
		},
		{
			type: "separator",
		},
		{
			label: "Delete",
			color: "error",
			icon: "i-lucide-trash",
			async onSelect() {
				const instance = modal.open();
				const shouldDelete = await instance.result;
				if (shouldDelete) {
					try {
						isDeleting.value = true;
						await $fetch(`/api/admin/categories/${row.original.id}`, {
							method: "DELETE",
						});
						refreshNuxtData("categories");
						showToast({
							title: "Category Deleted",
						});
					}
					catch (e) {
						handleErrorToast(e);
					}
					finally {
						isDeleting.value = false;
					}
				}
			},
		},
	];
}
</script>

<style scoped>

</style>

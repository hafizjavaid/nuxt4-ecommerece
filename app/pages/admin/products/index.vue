<template>
	<div>
		<div class="flex items-center justify-between">
			<Heading title="Products" />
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
	</div>
	<ProductsModal />
</template>

<script setup lang="ts">
import { resolveComponent } from "vue";
import type { TableColumn } from "@nuxt/ui";
import type { Row } from "@tanstack/vue-table";
import AlertModal from "~/components/alert-modal.vue";
import ProductImage from "~/components/products/product-image.vue";
import ColorCell from "~/components/colors/color-cell.vue";

definePageMeta({
	layout: "admin",
});

const { toggleModalState, productIdQuery } = useProductsModal();

const UButton = resolveComponent("UButton");
const UDropdownMenu = resolveComponent("UDropdownMenu");

const { data, status } = await useFetch<CompleteProdcut[]>("/api/admin/products", {
	key: "products",
	transform: (data) => {
		return data ? data : [];
	},
	lazy: true,
});

const globalFilter = ref("");

const columns: TableColumn<CompleteProdcut>[] = [
	{
		accessorKey: "name",
		header: ({ column }) => {
			const isSorted = column.getIsSorted();

			return h(UButton, {
				color: "neutral",
				variant: "ghost",
				label: "Email",
				icon: isSorted
					? isSorted === "asc"
						? "i-lucide-arrow-up-narrow-wide"
						: "i-lucide-arrow-down-wide-narrow"
					: "i-lucide-arrow-up-down",
				class: "-mx-2.5",
				onClick: () => column.toggleSorting(column.getIsSorted() === "asc"),
			});
		},
		cell: ({ row }) => {
			return h(ProductImage, {
				product: row.original,
			});
		},
	},
	{
		accessorKey: "category",
		header: "Category",
		cell: ({ row }) => row.original.category.name,
	},
	{
		accessorKey: "color",
		header: "Color",
		cell: ({ row }) => {
			return h(ColorCell, {
				colorCode: row.original.color.value,
			});
		},
	},
	{
		accessorKey: "size",
		header: "Size",
		cell: ({ row }) => row.original.size.name,
	},
	{
		accessorKey: "price",
		header: "Price",
		cell: ({ row }) => `$${row.original.price}.00`,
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
function getRowItems(row: Row<CompleteProdcut>) {
	return [
		{
			label: "Edit",
			onSelect() {
				productIdQuery.value = row.original.id + "";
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
						await $fetch(`/api/admin/products/${row.original.id}`, {
							method: "DELETE",
						});
						refreshNuxtData("products");
						showToast({
							title: "Product Deleted",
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

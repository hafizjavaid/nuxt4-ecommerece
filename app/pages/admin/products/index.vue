<template>
	<div>
		<div class="flex items-center justify-between">
			<Heading title="Products" />
			<u-button
				color=""
				icon="lucide:plus"
				label="Add New"
				@click="toggleModalState(true)"
			/>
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
	middleware: "admin",
});

const { toggleModalState, productIdQuery } = useProductsModal();

const UButton = resolveComponent("UButton");
const UDropdownMenu = resolveComponent("UDropdownMenu");
const UBadge = resolveComponent("UBadge");

const { data, status } = await useFetch<CompleteProdcut[]>("/api/admin/products", {
	key: "products",
	transform: (data) => {
		return data ? data : [];
	},
	lazy: true,
});

const globalFilter = ref("");

type StatusKey = "inStock" | "warning" | "outOfStock";

function stockStatus(stockCount: number): { key: StatusKey; label: string; color: "success" | "warning" | "error" } {
	if (stockCount <= 0) return { key: "outOfStock", label: "Out of Stock", color: "error" };
	if (stockCount < 5) return { key: "warning", label: "Warning", color: "warning" };
	return { key: "inStock", label: "In Stock", color: "success" };
}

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
		accessorKey: "stockCount",
		header: "Stock",
		cell: ({ row }) => row.original.stockCount,
	},
	{
		accessorKey: "status",
		header: "Status",
		accessorFn: row => stockStatus(row.stockCount).key,
		cell: ({ row }) => {
			const count = row.original.stockCount ?? 0;
			const { label, color } = stockStatus(count);
			return h(UBadge, { class: "capitalize", variant: "subtle", color }, () => label);
		},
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

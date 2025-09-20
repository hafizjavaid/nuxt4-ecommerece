<template>
	<div>
		<div class="flex items-center justify-between">
			<Heading title="Orders" description="Manage your orders" />
		</div>
		<div class="flex-1 border border-accented w-full mt-4 pb-4">
			<div class="flex px-4 py-3.5 border-b border-accented">
				<UInput v-model="globalFilter" class="max-w-sm" placeholder="Filter..." />
			</div>
			<UTable
				ref="table"
				v-model:global-filter="globalFilter"
				v-model:pagination="pagination"
				:data="data"
				:columns="columns"
				:loading="isLoading"
				class="flex-1"
				:pagination-options="{
					getPaginationRowModel: getPaginationRowModel(),
				}"
			/>
			<div class="flex justify-center border-t border-default pt-4">
				<UPagination
					:default-page="(table?.tableApi?.getState().pagination.pageIndex || 0) + 1"
					:items-per-page="table?.tableApi?.getState().pagination.pageSize"
					:total="table?.tableApi?.getFilteredRowModel().rows.length"
					@update:page="(p) => table?.tableApi?.setPageIndex(p - 1)"
				/>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { getPaginationRowModel } from "@tanstack/vue-table";
import { resolveComponent } from "vue";
import type { TableColumn } from "@nuxt/ui";
import type { CompleteOrder } from "~~/shared/types/order";

definePageMeta({
	layout: "admin",
	middleware: "admin",
});

const UBadge = resolveComponent("UBadge");
const table = useTemplateRef("table");

const { data, status } = await useFetch<CompleteOrder[]>("/api/admin/orders", {
	key: "orders",
	transform: (orders: CompleteOrder[]) => {
		return orders
			? orders
			: [];
	},
	lazy: true,
});

const globalFilter = ref("");

type StatusKey = "paid" | "unpaid";

function paidStatus(isPaid: boolean): { key: StatusKey; label: string; color: "success" | "error" } {
	if (isPaid) return { key: "paid", label: "Paid", color: "success" };
	return { key: "unpaid", label: "Un Paid", color: "error" };
}

const columns: TableColumn<CompleteOrder>[] = [
	{
		accessorKey: "products",
		header: "Products",
		cell: ({ row }) => row.original.orderItems.map(orderItem => orderItem.product.name).join(", "),
	},
	{
		accessorKey: "address",
		header: "Address",
	},
	{
		accessorKey: "phone",
		header: "Phone",
	},
	{
		accessorKey: "totalPrice",
		header: "Total price",
		cell: ({ row }) => formatter.format(row.original.orderItems.reduce((total, item) => {
			return total + Number(item.product.price);
		}, 0)),
	},
	{
		accessorKey: "isPaid",
		header: "Paid",
		accessorFn: row => paidStatus(row.isPaid).key,
		cell: ({ row }) => {
			const isPaid = row.original.isPaid;
			const { label, color } = paidStatus(isPaid);
			return h(UBadge, { class: "capitalize", variant: "subtle", color }, () => label);
		},
	},
	{
		accessorKey: "createdAt",
		header: "Created At",
		cell: ({ row }) => useDateFormat(new Date(row.original.createdAt), "MMMM D, YYYY").value,
	},
];

const isLoading = computed(() => status.value === "pending");

const pagination = ref({
	pageIndex: 0,
	pageSize: 5,
});
</script>

<style scoped>

</style>

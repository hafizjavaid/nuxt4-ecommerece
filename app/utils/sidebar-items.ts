import type { NavigationMenuItem } from "@nuxt/ui";

export const sidebarItems: NavigationMenuItem[][] = [[
	{
		label: "Dashboard",
		icon: "lucide:layout-dashboard",
		to: "/admin",
	},
	{
		label: "Categories",
		icon: "lucide:inspection-panel",
		to: "/admin/categories",
	},
	{
		label: "Sizes",
		icon: "lucide:ruler",
		to: "/admin/sizes",
	},
	{
		label: "Colors",
		icon: "lucide:paw-print",
		to: "/admin/colors",
	},
	{
		label: "Products",
		icon: "lucide:cuboid",
		to: "/admin/products",
	},
	{
		label: "Orders",
		icon: "lucide:circle-dollar-sign",
		to: "/admin/orders",
	},
]];

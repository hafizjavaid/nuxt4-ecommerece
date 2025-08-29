import type { ToastProps } from "@nuxt/ui";

export default () => {
	const toast = useToast();

	function showToast(option: ToastProps) {
		toast.add({
			title: option.title,
			description: option.description,
			icon: option.icon,
			color: option.color,
		});
	}

	return {

		showToast,

	};
};

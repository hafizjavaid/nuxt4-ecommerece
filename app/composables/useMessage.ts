import type { ToastProps } from "@nuxt/ui";
import type { FetchError } from "ofetch";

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

	function handleErrorToast(e: any) {
		const err = e as FetchError;
		const error = getError(err);

		showToast({
			title: error.statusCode + "",
			description: error.statusMessage,
			icon: "lucide:circle-alert",
			color: "error",
		});
	}

	function handleSuccessMessage(option: ToastProps) {
		showToast(option);
	}

	return {
		showToast,
		handleErrorToast,
		handleSuccessMessage,
	};
};

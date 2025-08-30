<!-- <template>
	<div class="mb-4 flex items-center gap-4">
		<div v-for="(url, i) in value" :key="i" class="relative w-[200px] h-[200px] rounded-md overflow-hidden">
			<div class="z-10 absolute top-2 right-2">
				<UButton
					:disabled="isLoading"
					type="button"
					variant="solid"
					color="error"
					size="sm"
					icon="lucide:trash"
					@click="deleteImage(url)"
				/>
			</div>
			<img :src="url" class="object-cover w-full h-full" alt="Image">
		</div>
	</div>

	<CldUploadWidget
		v-slot="{ open }"
		:upload-preset="cloudinaryUploadPreset"
		:on-upload="onUpload"
		:options="{
			clientAllowedFormats: allowedFormats,
			multiple: false,
			maxFiles: 3,
		}"
	>
		<UButton
			type="button"
			:disabled="isLoading"
			variant="subtle"
			icon="lucide:image-plus"
			@click="open"
		>
			Upload an Image
		</UButton>
	</CldUploadWidget>
</template>

<script setup lang="ts">
interface Result {
	info: {
		secure_url: string;
	};
}

interface UploadImageProps {
	value: string[];
	allowedFormats?: string[];
}

defineProps<UploadImageProps>();

const { public: { cloudinaryUploadPreset } } = useRuntimeConfig();

const isLoading = ref(false);

const { handleErrorToast, handleSuccessMessage } = useMessage();

const emits = defineEmits(["onChange", "onRemove"]);

const onUpload = (result: Ref<Result>) => {
	console.log(result.value);
	emits("onChange", result.value.info.secure_url);
};

const deleteImage = async (url: string) => {
	try {
		isLoading.value = true;
		const resourceName = getResourceName(url);
		console.log(url);
		console.log(resourceName);
		await $fetch(`/api/admin/cloudinary/${resourceName}`, {
			method: "DELETE",
		});

		handleSuccessMessage({
			title: "Image Deleted",
		});

		emits("onRemove", url);
	}
	catch (err: any) {
		handleErrorToast(err);
	}
	finally {
		isLoading.value = false;
	}
};
</script>

<style scoped></style> -->

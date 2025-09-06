import { z } from "zod";
import { zfd } from "zod-form-data";

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const formatBytes = (bytes: number, decimals = 2) => {
	if (bytes === 0) return "0 Bytes";
	const k = 1024;
	const dm = decimals < 0 ? 0 : decimals;
	const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

const imageFileSchema = z
	.instanceof(File, {
		message: "Please select an image file.",
	})
	.refine(file => file.size <= MAX_FILE_SIZE, {
		message: `The image is too large. Please choose an image smaller than ${formatBytes(MAX_FILE_SIZE)}.`,
	})
	.refine(file => ACCEPTED_IMAGE_TYPES.includes(file.type), {
		message: "Please upload a valid image file (JPEG, PNG, or WebP).",
	});

const baseFieldsForProductSchema = {
	name: z.string().min(1, { message: "Product name is required" }),
	price: z.coerce.number().min(1, { message: "Product price is required" }),
	categoryId: z.string().min(1, { message: "Product Category is required" }),
	colorId: z.string().min(1, { message: "Product Color is required" }),
	sizeId: z.string().min(1, { message: "Product Size is required" }),
	isFeatured: z.boolean().default(false).optional(),
	isArchived: z.boolean().default(false).optional(),
};

export const productSchema = (mode: "create" | "update" = "create") => {
	const images = mode === "create"
		? z.array(imageFileSchema).min(1, { message: "Please upload at least one image" })
		: z.array(imageFileSchema).optional();

	return z.object({
		...baseFieldsForProductSchema,
		images,
	});
};

const serverImageFileSchema = z
	.instanceof(File, { message: "Please select an image file." })
	.refine(f => f.size <= MAX_FILE_SIZE, {
		message: `The image is too large. Please choose an image smaller than ${Math.round(MAX_FILE_SIZE / 1024 / 1024)} MB.`,
	})
	.refine(f => ACCEPTED_IMAGE_TYPES.includes((f as any).type as any), {
		message: "Please upload a valid image file (JPEG, PNG, or WebP).",
	});

export const baseFieldsForProductFormSchema = {
	name: zfd.text(z.string().min(1, { message: "Product name is required" })),
	price: zfd.numeric(z.number().min(13, { message: "Product price is required" })),
	categoryId: zfd.text(z.string().min(1, { message: "Product Category is required" })),
	colorId: zfd.text(z.string().min(1, { message: "Product Color is required" })),
	sizeId: zfd.text(z.string().min(1, { message: "Product Size is required" })),
	isFeatured: zfd.checkbox({ trueValue: "true" }).default(false).optional(),
	isArchived: zfd.checkbox({ trueValue: "true" }).default(false).optional(),
};

export const productFormSchema = (mode: "create" | "update" = "create") => {
	const imagesControl = zfd.repeatableOfType(zfd.file(serverImageFileSchema));

	return zfd.formData({
		name: zfd.text(baseFieldsForProductSchema.name),
		price: zfd.numeric(z.number().min(13, { message: "Product price is required" })),
		categoryId: zfd.text(baseFieldsForProductSchema.categoryId),
		colorId: zfd.text(baseFieldsForProductSchema.colorId),
		sizeId: zfd.text(baseFieldsForProductSchema.sizeId),
		isFeatured: zfd.checkbox({ trueValue: "true" }).optional(),
		isArchived: zfd.checkbox({ trueValue: "true" }).optional(),
		images: mode === "create"
			? imagesControl.refine(a => a.length >= 1, {
					message: "Please upload at least one image",
				})
			: imagesControl.optional(),
	});
};

export type ProductSchema = z.infer<ReturnType<typeof productSchema>>; ;

import { z } from "zod";

export const colorSchema = z.object({
	name: z.string().min(1, { message: "Color name is required" }),
	value: z.string().min(1, { message: "Color code is required" }),
});

export type ColorSchema = z.output<typeof colorSchema>;

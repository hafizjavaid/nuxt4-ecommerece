import { z } from "zod";

export const sizeSchema = z.object({
	name: z.string().min(1, { message: "Size name is required" }),
	value: z.string().min(1, { message: "Size code is required" }),
});

export type SizeSchema = z.output<typeof sizeSchema>;

import * as z from "zod";

export const checkoutSchema = z.object({
	productIds: z.array(z.string().min(1, "Products ids are required")),
});

export type CheckoutSchema = z.output<typeof checkoutSchema>;

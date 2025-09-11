import type { ZodError } from "zod";

export default defineEventHandler(async (event) => {
	const { success, data, error } = await readValidatedBody(event, checkoutSchema.safeParse);

	if (!success) {
		return sendZodError(event, error as unknown as ZodError);
	}

	const products = await db.product.findMany({
		where: {
			id: {
				in: data.productIds,
			},
		},
	});

	const order = await db.order.create({
		data: {
			isPaid: false,
			orderItems: {
				create: data.productIds.map((productId: string) => ({
					product: {
						connect: {
							id: productId,
						},
					},
				})),
			},
		},
	});

	const session = await stripe.checkout.sessions.create({
		line_items: products.map((product) => {
			return {
				quantity: 1,
				price_data: {
					currency: "USD",
					product_data: {
						name: product.name,
					},
					unit_amount: product.price * 100,
				},
			};
		}),
		mode: "payment",
		billing_address_collection: "required",
		phone_number_collection: {
			enabled: true,
		},
		success_url: `http://localhost:3000/cart?success=1`,
		cancel_url: `http://localhost:3000/cart?canceled=1`,
		metadata: {
			orderId: order.id,
		},
	});

	return session.url;
});

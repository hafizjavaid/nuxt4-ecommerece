import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
	const months = [
		"January", "February", "March", "April", "May", "June",
		"July", "August", "September", "October", "November", "December",
	];

	// Fetch existing products
	const products = await prisma.product.findMany();
	if (!products.length) throw new Error("No products found! Please seed products first.");

	for (let monthIndex = 0; monthIndex < months.length; monthIndex++) {
		const numOrders = Math.floor(Math.random() * 10) + 1; // 1–10 orders per month

		for (let i = 0; i < numOrders; i++) {
			// Random product selection
			const randomProduct = products[Math.floor(Math.random() * products.length)];

			// Random day in the month
			const day = Math.floor(Math.random() * 28) + 1;
			const orderDate = new Date(new Date().getFullYear(), monthIndex, day);

			await prisma.order.create({
				data: {
					phone: `+49123${Math.floor(Math.random() * 90000 + 10000)}`,
					address: `Sample Street ${Math.floor(Math.random() * 100 + 1)}`,
					isPaid: Math.random() > 0.2, // 80% chance of being paid
					createdAt: orderDate,
					updatedAt: orderDate,
					orderItems: {
						create: [
							{
								productId: randomProduct.id,
							},
						],
					},
				},
			});
		}

		console.log(`Seeded ${numOrders} orders for ${months[monthIndex]}`);
	}

	console.log("Seeded orders for 12 months successfully!");
}

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});

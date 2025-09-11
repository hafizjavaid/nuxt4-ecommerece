import type {
	Prisma,
} from "@prisma/client";

export type CompleteOrder = Prisma.OrderGetPayload<{
	include: {
		orderItems: {
			include: {
				product: true;
			};
		};
	};
}>;

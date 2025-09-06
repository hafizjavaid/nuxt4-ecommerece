import type {
	Prisma,
} from "@prisma/client";

export type CompleteProdcut = Prisma.ProductGetPayload<{
	include: {
		category: true;
		color: true;
		size: true;
		images: true;
	};
}>;

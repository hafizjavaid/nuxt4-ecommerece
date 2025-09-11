import Stripe from "stripe";

export const stripe = new Stripe(useRuntimeConfig().stripeSecret, {
	apiVersion: "2025-08-27.basil",
	typescript: true,
});

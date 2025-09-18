// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

	modules: [
		"@nuxt/eslint",
		"@nuxt/ui",
		"nuxt-auth-utils",
		"@nuxt/image",
		"@vueuse/nuxt",
		"nuxt-charts",
	],
	devtools: { enabled: true },
	css: ["~/assets/css/main.css"],
	runtimeConfig: {
		adminEmail: "",
		adminPassword: "",
		cloudinaryCloudName: "",
		cloudinaryApiKey: "",
		cloudinaryApiSecret: "",
		stripeKey: "",
		stripeSecret: "",
		stripeWebhookSecret: "",
		public: {
			cloudinaryUploadPreset: "",
		},
	},
	experimental: {
		typedPages: true,
	},
	compatibilityDate: "2025-07-15",
	eslint: {
		config: {
			stylistic: {
				semi: true,
				quotes: "double",
				indent: "tab",
			},
		},
	},
});

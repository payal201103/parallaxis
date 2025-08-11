import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import icon from "astro-icon";
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
	vite: {
		server: {
			watch: {
				usePolling: true,
			},
		},
	},

	site: "https://parallaxis.in",

	i18n: {
		defaultLocale: "en",
		locales: ["en"],
	},

	markdown: {
		drafts: true,
		shikiConfig: {
			theme: "css-variables",
		},
	},

	shikiConfig: {
		wrap: true,
		skipInline: false,
		drafts: true,
	},

    integrations: [tailwind({
        applyBaseStyles: false,
		}), sitemap(), mdx(), icon(), react()],

	// experimental: {
	// 	session: true,
	// },
	output: "static",
	adapter: vercel({
		isr: {
			expiration: 3600,
		},
	}),
});

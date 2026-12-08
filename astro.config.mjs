// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap'

// https://astro.build/config
export default defineConfig({
	integrations: [sitemap()],
	site: "https://benno.computer",
	fonts: [
		{
			provider: fontProviders.local(),
			name: "Satoshi",
			cssVariable: "--font-satoshi",
			fallbacks: ["sans-serif", "Inter"],
			options: {
				variants: [
					{
						weight: "100 900",
						style: "normal",
						src: ["./src/assets/Satoshi-Variable.woff2"]
					}
				]
			}
		}
	]
});

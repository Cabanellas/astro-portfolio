// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeMermaid from 'rehype-mermaid';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// TODO: set this to your Cloudflare custom domain before deploy (drives canonical URLs, sitemap, OG).
	site: 'https://example.com',
	integrations: [mdx(), sitemap()],
	markdown: {
		// Keep Shiki for code, but exclude `mermaid` so rehype-mermaid receives the
		// raw diagram source (otherwise Shiki would tokenise it into spans first).
		syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
		// Render ```mermaid fences to static inline SVG at build time via headless
		// Chromium — zero client-side JavaScript ships to the visitor.
		rehypePlugins: [[rehypeMermaid, { strategy: 'inline-svg' }]],
	},
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
		{
			// Remote provider: Astro downloads JetBrains Mono at build time and
			// self-hosts the files, so there are no runtime third-party requests
			// (keeps the CSP simple) and no new npm dependency.
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-jetbrains-mono',
			fallbacks: ['ui-monospace', 'SFMono-Regular', 'monospace'],
			weights: [400, 500, 700],
			styles: ['normal'],
			subsets: ['latin'],
			display: 'swap',
		},
	],
});

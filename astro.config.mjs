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
		rehypePlugins: [
			[
				rehypeMermaid,
				{
					strategy: 'inline-svg',
					// htmlLabels:false makes labels real SVG <text>, which the build
					// browser sizes from the actual glyph box — so node boxes fit their
					// text and labels stop getting clipped. `theme: 'base'` keeps the
					// markup neutral; the live colours come from global.css (which
					// recolours the baked SVG per active light/dark theme).
					mermaidConfig: {
						theme: 'base',
						// A metric-stable font so the box widths measured by the build
						// browser match the visitor's browser (the default includes
						// "trebuchet ms", which is absent on the Linux build → the old
						// clipping). htmlLabels:false renders labels as SVG <text>.
						fontFamily: 'arial, helvetica, sans-serif',
						htmlLabels: false,
						flowchart: {
							htmlLabels: false,
							useMaxWidth: true,
							padding: 16,
							nodeSpacing: 60,
							rankSpacing: 60,
							diagramPadding: 12,
						},
						themeVariables: { fontSize: '15px' },
					},
				},
			],
		],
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
		{
			// Fraunces — the serif display face used for headings. Same self-hosted
			// pipeline as JetBrains Mono (downloaded at build, no third-party request,
			// no npm dependency). Optical-size axis tuned for display via `opsz`.
			provider: fontProviders.google(),
			name: 'Fraunces',
			cssVariable: '--font-fraunces',
			fallbacks: ['Georgia', 'Times New Roman', 'serif'],
			weights: [400, 600, 700],
			styles: ['normal'],
			subsets: ['latin'],
			display: 'swap',
		},
	],
});

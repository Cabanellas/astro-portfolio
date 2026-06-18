// src/pages/robots.txt.ts
// Generates /robots.txt at build time. Building the Sitemap URL from the
// configured `site` means it always matches astro.config.mjs — no hardcoded
// domain to forget when you set the real Cloudflare domain.
import type { APIRoute } from 'astro';

const body = (sitemap: string) => `User-agent: *
Allow: /

Sitemap: ${sitemap}
`;

export const GET: APIRoute = ({ site }) => {
	const sitemap = new URL('sitemap-index.xml', site).href;
	return new Response(body(sitemap), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};

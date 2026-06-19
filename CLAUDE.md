<!--
  MAINTAINER NOTE (this comment is stripped before Claude reads the file, so it
  costs no context): Keep this file durable and under ~200 lines. Put the build
  plan / task list in the kickoff prompt or Plan Mode, NOT here — plans drift.
  Replace every [bracketed] placeholder with your real details.
-->

# Portfolio — Project Memory

## What this is
- A personal portfolio for **[Your Name]**, a **Cybersecurity / IAM engineer**.
- Audience: hiring managers, security leads, recruiters who skim.
- Goal: fast, accessible, enterprise-grade, easy to maintain via Markdown.

## Stack & hosting
- **Astro** (static output). **Near-zero client-side JS** — the only first-party scripts are three same-origin files: `public/theme-init.js` (pre-paint, no-flash), `public/theme-toggle.js` (light/dark button), and `public/nav-toggle.js` (mobile burger). They're served from `public/` so the strict `script-src 'self'` CSP holds without `'unsafe-inline'`. Don't add more client JS unless a feature genuinely needs it.
- TypeScript, relaxed.
- Hosted on **Cloudflare Pages**, auto-deploys from GitHub `main`. Custom domain on Cloudflare.

## Commands
- `npm run dev` — local dev server (http://localhost:4321)
- `npm run build` — production build to `dist/` (run this to verify before declaring done)
- `npm run preview` — preview the production build locally
- `npx astro sync` — regenerate content types after editing `src/content.config.ts`

## Architecture at a glance
- `src/pages/` — file-based routing; each file = a URL. `[...id].astro` = dynamic route.
- `src/layouts/` — shared page shells (`BaseLayout.astro`).
- `src/components/` — reusable UI (cards, nav, footer).
- `src/content/` — content as Markdown: `projects/`, `blog/`, and `case-studies/`.
- `src/content.config.ts` — the schemas for those collections (Astro 5 Content Layer: glob loader, `getCollection`, `render`, entries keyed by `id`).
- `src/styles/global.css` — all design tokens (colors, fonts, spacing) as CSS custom properties.
- `public/` — served as-is at root, incl. `resume.pdf` and `_headers`.

## Content model (do not break this)
- Three collections: `projects`, `blog`, and `case-studies`, defined in `src/content.config.ts`. Case studies use `engagement` / `duration` / `tags` / `order`; blog posts take an optional `readTime` string (e.g. `"8 min read"`) shown on the listing and post header.
- **Adding content = adding ONE Markdown file** with valid frontmatter. Never require editing layout code to publish a project or post.
- Project body structure: **Context → Problem → Approach → Architecture → Outcome → Stack**, with Mermaid diagrams in the body.
- `draft: true` hides an entry from the live site.

## Design tokens & style
- Restrained and technical, not flashy. **Two themes, ONE accent (cyan)**: light = near-black ink on off-white "paper"; dark = near-white ink on deep navy. Generous whitespace, strong type hierarchy.
- **Theme selection:** chosen by `data-theme` on `<html>`, set before first paint by `public/theme-init.js` (default = the visitor's OS preference). The sidebar toggle flips it and persists to `localStorage`. `@media (prefers-color-scheme)` is the no-JS fallback.
- **Layout:** a fixed **left sidebar** (`Sidebar.astro`: brand + nav + contact + résumé + theme toggle) and a content column; the `.layout` / `.content-col` shell lives in `global.css` and stacks on narrow screens (CSS only).
- **Type:** a **serif display** face (Fraunces) for h1–h3, a clean **sans** (Atkinson) for UI text, a **monospace** (JetBrains Mono) for labels/metadata/code. All fonts are self-hosted via Astro's font pipeline (no third-party request, no npm dep).
- Define every color/font/space as a CSS custom property in `src/styles/global.css`. Reference tokens — never hardcode hex values in components. Set both the light (`:root`) and dark (`:root[data-theme="dark"]`) values for any new color token.

## Deployment
- Build command `npm run build`, output dir `dist`, env `NODE_VERSION=22`.
- `public/_headers` sets CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and frame protections. Target an A+ on securityheaders.com. If a new third-party script is added, extend CSP `script-src` and re-test.

## Non-negotiables
- **Accessibility:** semantic landmarks (`<nav>`, `<main>`, `<article>`), real `alt` text, keyboard navigation, AA contrast.
- **SEO:** `@astrojs/sitemap`, `robots.txt`, per-page `<title>`/meta + Open Graph, canonical URLs.
- **Images:** optimize via `astro:assets` (`<Image />`).

## Working rules
- Make **minimal changes**; do not refactor unrelated code.
- When two reasonable approaches exist, **explain both briefly and let me choose** — don't pick architecture for me.
- **One logical change per commit**, using Conventional Commit prefixes (`feat:`, `fix:`, `content:`, `style:`, `chore:`).
- **Run `npm run build`** and confirm it passes before saying a task is done.
- **Briefly explain** any non-obvious file or decision so I keep learning the codebase.
- **Do not add new dependencies** without asking first.

# Portfolio — Cybersecurity / IAM Engineer

A fast, accessible, static portfolio built with **Astro**, deployed to **Cloudflare Pages**.
Restrained, technical design; zero client-side JavaScript; content authored in Markdown.

See [CLAUDE.md](./CLAUDE.md) for the project's durable conventions.

## Adding content

Adding a project or a blog post means adding **one Markdown file** — never editing layout code.

- **Project:** create `src/content/projects/<slug>.md` with the frontmatter defined in
  [`src/content.config.ts`](./src/content.config.ts) and a body of
  `Context → Problem → Approach → Architecture → Outcome → Stack`. Diagrams go in a
  ` ```mermaid ` fence and render to static SVG at build time.
- **Blog post:** create `src/content/blog/<slug>.md` with the blog frontmatter.
- Set `draft: true` to keep an entry out of the live site while you write it.

Design tokens (colours, fonts, spacing) live in one place:
[`src/styles/global.css`](./src/styles/global.css). Retune the site from there.

## Commands

Run from the project root:

| Command           | Action                                            |
| :---------------- | :------------------------------------------------ |
| `npm install`     | Install dependencies                              |
| `npm run dev`     | Local dev server at `localhost:4321`              |
| `npm run build`   | Production build to `./dist/`                     |
| `npm run preview` | Preview the production build locally              |
| `npx astro sync`  | Regenerate content types after editing the schema |

> **First-time setup:** build-time Mermaid rendering needs a headless browser.
> Run `npx playwright install chromium` once after `npm install`.

## Deployment (Cloudflare Pages)

Connect the GitHub repo to Cloudflare Pages and use:

- **Build command:** `npx playwright install --with-deps chromium && npm run build`
- **Build output directory:** `dist`
- **Environment variable:** `NODE_VERSION = 22` (also pinned in [`.nvmrc`](./.nvmrc))

**Why the Playwright step?** Project/blog diagrams are rendered from Mermaid to static
SVG *at build time* using headless Chromium, so visitors download zero diagramming
JavaScript. The build container must therefore provision Chromium. If the build image
rejects `--with-deps` (no apt access), try plain `npx playwright install chromium`; if
Chromium's system libraries are still missing, switch rehype-mermaid to the `img-svg`
strategy in [`astro.config.mjs`](./astro.config.mjs) as a fallback.

### Before the first deploy — replace the placeholders

- [`astro.config.mjs`](./astro.config.mjs) → set `site` to your custom domain
  (drives canonical URLs, Open Graph, sitemap, and robots).
- [`src/consts.ts`](./src/consts.ts) → set `CONTACT_EMAIL` and `LINKEDIN_URL`.
- `public/resume.pdf` → replace the placeholder with your real CV.
- Replace the sample projects, posts, About bio, and certifications with your own.

### After deploy — verify

- `https://<domain>/robots.txt` and `/sitemap-index.xml` resolve.
- [securityheaders.com](https://securityheaders.com) reports **A+** (see
  [`public/_headers`](./public/_headers)).
- A project page's diagram is inline `<svg>` (View Source) — no client-side script.

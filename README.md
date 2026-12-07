# Prince

Personal portfolio of **Prince**, a software engineer in Pune building backend services, AI retrieval pipelines and full-stack web products.

- GitHub: [prince-2003](https://github.com/prince-2003)
- LinkedIn: [prince-709a62258](https://www.linkedin.com/in/prince-709a62258/)

---

## Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS v4, procedural HTML5 canvas plates
- **Hosting:** Cloudflare Workers via OpenNext

---

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run preview    # production build on the local Workers runtime
npm run deploy     # build and deploy to Cloudflare
```

Copy `.env.example` to `.env` and set `NEXT_PUBLIC_SITE_URL` to the live URL before deploying. Analytics keys are optional; a tracker only loads when its key is set.

---

## Configuration

Content lives in `config/`. Components don't hard-code copy.

| File | What it controls |
| --- | --- |
| `config/profile.ts` | Name, email and social handles. Everything else reads identity from here. |
| `config/site.ts` | Site URL, SEO description, OG image, analytics env vars. |
| `config/theme.ts` | Brand palette. Written to CSS variables and used by the canvas plates. |
| `config/techStack.ts` | Tech stack; the first six entries make up the dossier's stack row. |
| `config/userData.ts` | Home page: section order, on/off switches, labels and headings, hero, dossier, experience, projects, FAQs, footer, and nav/footer page links. |

Reorder `sections.order` or set a section's `enabled: false`; section numbers and the nav update to match. Blog posts go in `content/blogs/<slug>/index.mdx`.

## SEO

Set `NEXT_PUBLIC_SITE_URL` to the live URL before building; metadata, `robots.txt`, `sitemap.xml` and the home page JSON-LD all derive from it. Optional: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (Search Console), `NEXT_PUBLIC_BING_SITE_VERIFICATION` (Bing Webmaster) and `NEXT_PUBLIC_LAST_UPDATED` (sitemap date). Copy and keywords live in `config/site.ts`.

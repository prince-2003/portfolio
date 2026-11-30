# Agent Execution Specification: Warm-Print Editorial Portfolio Transformation (v2)

**Target Repository:** Forked Next.js 16 App Router + OpenNext / Cloudflare Workers portfolio (`config/site.ts` & `config/userData.ts` as single source of truth)  
**Objective:** Transform the presentation layer into a **100% config-driven**, scroll-choreographed, warm-print editorial experience built around **five `:root`-driven pinned stages** (featuring a **Developer Dossier** in Stage 4) and **three normal editorial bands**, while preserving the repository's Next.js 16 / Tailwind v4 architecture, MDX blog pipeline, live `UI CRAFTS`, PostHog telemetry, and Cloudflare Workers deployment workflow.

---

## 1. Executive Design Statement

This portfolio rejects generic dark-glass SaaS tropes, blurred backdrops, rounded cards, and decorative photography in favor of a **warm-print editorial register**: tactile off-white paper stock (`#fffdf8`), warm cream grounds (`#e7e2d8`), crisp ink rules (`#171717`), dark loam contrast stages (`#241a12`), and strictly rationed hot red (`#ef493c`) reserved exclusively for editorial marks and live state indicators.

All projects, experience roles, dossier fields, FAQs, and owner metadata are **dynamically driven from `config/`** (never hardcoded inside stage components). The narrative follows a strict **zero-overlap funnel**:

1. **Stage 1 — Poster Hero (`280svh`, Dark Loam):** Dynamic typographic identity lockup from config over a drifting procedural tilled-soil field.
2. **Stage 2 — Clip-Wipe Manifesto (`260svh`, Cream):** Single engineering thesis statement from config filled bottom-to-top from muted ink to solid ink.
3. **Stage 3 — Horizontal Work Rail (`340svh`, Cream):** Featured builds (`projects.filter(p => p.featured)`) presented dynamically as `3:4` paper specimen cards with deterministic procedural vector plates—pure product showcase.
4. **Stage 4 — Developer Dossier (`420svh`, Dark Loam):** Replaces traditional "About Me," tech-stack grids, and resume links with a live-printing `3:4` personal spec sheet that stamps core stack, verified credibility proof, and hiring window before opening a dashed perforation stub for `RESUME.PDF` (configurable, with safe pending fallback if no PDF is present yet) and `COPY EMAIL`.
5. **Stage 5 — Experience Topography (Dynamic height, Cream):** Career history dynamically rendered from `userData.experience` (`N` chapters) swapped cleanly across chapters over 22 parallaxed contour lines.
6. **Band 6 — Ruled Archive & Crafts Ledger (Cream):** Filterable mono ledger indexing all remaining projects, studies, and live interactive UI crafts (`components/crafts/*`) inside a paper inspection drawer.
7. **Band 7 — Writing & FAQ (Cream):** MDX blog entries from `content/blogs/` paired with native `<details>` FAQ rows driven from config.
8. **Band 8 — Dark Loam Footer (`#241a12`):** Direct contact CTA, links from config, restyled 52-week flat GitHub commit punchcard, and colophon.

---

## 2. Non-Negotiable Visual & Motion Design System

An agent implementing this spec **MUST NOT** deviate from these tokens or introduce unapproved decorative styles.

### 2.1 Color Palette & Rationing Rules

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--cream` | `#e7e2d8` | Primary page ground (Topbar, Stages 2, 3, 5, Bands 6–7, MDX & archive subpages) |
| `--ink` | `#171717` | Primary typography, `1.5px` paper borders, drafting lines |
| `--red` | `#ef493c` | **Rationed marks only:** progress meters, active cue border, printed dossier values, status tags, card index marks, every 5th contour line, single word/numeral of brand mark |
| `--deep-red` | `#b92725` | Hover/pressed state for red interactive marks |
| `--paper` | `#fffdf8` | Tactile paper surfaces (Rail cards, Developer Dossier card, Inspection Drawer) |
| `--loam` | `#241a12` | Contrast dark grounds (Stage 1 Hero, Stage 4 Dossier, Band 8 Footer) |
| `--hairline` | `rgba(23, 23, 23, 0.16)` | Primary structural hairlines on cream/paper |
| `--hairline-soft` | `rgba(23, 23, 23, 0.08)` | Secondary grid lines and subtle table dividers |
| `--hairline-dark` | `rgba(231, 226, 216, 0.18)` | Structural hairlines on `#241a12` dark loam stages |
| `--muted` | `rgba(23, 23, 23, 0.56)` | Secondary body copy and metadata labels on cream/paper |
| `--muted-dark` | `rgba(231, 226, 216, 0.62)` | Secondary body copy and metadata labels on dark loam |

> **Strict Red Rationing:** NEVER use `#ef493c` as a section background, card background, button fill, or paragraph body text color.

### 2.2 Typography (`next/font/google`)

| Role | Font Family | Weights | Styling Rules |
| :--- | :--- | :--- | :--- |
| **Display** | `Anton` | `400` | `text-transform: uppercase`, `letter-spacing: -0.02em` to `-0.045em`, `line-height: 0.86` |
| **Body** | `Inter` | `400`, `500`, `600`, `700` | Sentence case, clean editorial measure (`40ch–68ch`), `line-height: 1.5–1.65` |
| **Mono Furniture** | `Martian Mono` | `400` | `font-size: 10.5px`, `letter-spacing: 0.18em`, `text-transform: uppercase` for every label, nav link, caption, metric, lot number, table header, and status readout |

### 2.3 Surface, Geometry & Media Discipline

- **Border Radius:** `0px` everywhere across the entire application (`--radius: 0px`; `border-radius: 0`).
- **Borders:** `1.5px solid #171717` on all paper surfaces (`#fffdf8`), `1px` hairlines elsewhere.
- **Forbidden Styles:** Zero `box-shadow`, zero decorative CSS gradients, zero backdrop-blur glassmorphism, zero icon font libraries (use pure CSS geometric indicators or minimal crisp inline rules), and **zero photography or raster screenshots on the 5 pinned landing stages**.

### 2.4 Motion Easing Curves

- **Reveals & UI Interactions:** `cubic-bezier(0.22, 1, 0.36, 1)`
- **Cinematic Stage & Phase Transitions:** `cubic-bezier(0.65, 0, 0.35, 1)`

---

## 3. Repository Audit, Next.js 16 & Tailwind v4 Contract

The agent must inspect existing files before modifying them. Note that `config/site.ts` and `config/userData.ts` currently hold the upstream fork's seed data—preserve their structure as the single source of truth so the repository owner can swap values in one place without touching UI components.

### 3.1 File-by-File Triage Table

| Existing Path | Action | Instructions for Agent |
| :--- | :--- | :--- |
| `wrangler.jsonc`, `open-next.config.ts`, `next.config.ts`, `postcss.config.mjs`, `posthog.ts`, `components/PostHogProvider.tsx` | **KEEP UNTOUCHED** | Preserve Cloudflare OpenNext deployment, `NEXT_PUBLIC_LAST_UPDATED` build-time git date, PostHog rewrites, and `@tailwindcss/postcss` config. |
| `lib/blogs.ts`, `lib/repo-utils.ts`, `content/blogs/*`, `content/work.mdx` | **KEEP UNTOUCHED** | Preserve existing MDX content and build/commit utilities. Never add runtime server-side GitHub API calls (Cloudflare Workers shared egress rate limits). |
| `config/site.ts`, `config/userData.ts`, `config/techStack.ts`, `types/index.ts` | **KEEP & EXTEND** | Single source of truth. Extend TypeScript types and exports so Hero, Manifesto, Rail (`featured` projects), Dossier, Experience chapters, Archive ledger, and FAQs load dynamically from config. |
| `lib/fonts.ts` | **REWRITE** | Load `Anton` (`400`), `Inter` (`400`, `500`, `600`, `700`), and `Martian_Mono` (`400`) via `next/font/google` with `display: "swap"`, exporting `--font-anton`, `--font-inter`, `--font-martian-mono`. |
| `app/globals.css` | **REFACTOR (PRESERVE TAILWIND v4)** | **DO NOT wipe Tailwind or shadcn tokens.** Keep `@import "tailwindcss";`, `@import "tw-animate-css";`, and `@plugin "@tailwindcss/typography";`. Declare `--page-progress: 0;` in `:root`. Register warm-print colors & `--font-display`/`--font-sans`/`--font-mono` inside `@theme inline`. Remap shadcn variables (`--background`, `--foreground`, `--card`, `--popover`, `--border`, `--muted`, `--muted-foreground`, `--surface`, `--site-background`) to warm-print tokens and set `--radius: 0px`. Wrap global resets (`html, body { overflow-x: clip; }`) in `@layer base` and choreography/atom classes in `@layer components`. Add `.drawer-craft-bay * { border-radius: 0 !important; box-shadow: none !important; }`. |
| `app/layout.tsx` | **REFACTOR** | Attach the three font `.variable` classes to `<html>`. Remove `ThemeProvider`. **Keep `<PostHogProvider>` AND `<ToastProvider>`** (required by `toast-example.tsx`). **Mount `<Topbar />`, `<RevealObserver />` (re-running on `usePathname()`), and `<EditorialFooter />` once here** so all routes—including `/work`, `/art`, and `/[...slug]` outside `(site)`—inherit them without double footers or stuck `opacity: 0` nav/footer atoms. |
| `app/(site)/layout.tsx` | **REFACTOR** | Remove `<ClientDither />`, `<ProgressiveBlur />`, legacy `<Header />`, and legacy `<Footer />`. Render `{children}` inside a clean wrapper (no `overflow: hidden` or `overflow-x: hidden`, and do NOT mount `EditorialFooter` here). |
| `app/(site)/page.tsx` | **REWRITE (SERVER COMPONENT)** | Keep as a Server Component. Read `siteConfig`, `userData`, `techStack`, and `getAllBlogs()` (server `fs`); pass serializable props into `<EditorialPortfolio />`. |
| `components/sections/*` | **REPLACE ON LANDING** | Retire legacy `header.tsx`, `about.tsx`, `projects.tsx`, `experience.tsx`, `blogs.tsx`, `footer.tsx` from the landing route and replace with `components/editorial/*`. |
| `components/crafts/*` | **REPURPOSE** | Retain `menu-example.tsx`, `tabs-example.tsx`, and `toast-example.tsx`. Register them as `UI CRAFTS` entries in the Archive Ledger and mount them live inside `InspectionDrawer`'s `.drawer-craft-bay`. |
| `components/ui/github-graph.tsx`, `copy-button.tsx`, `last-updated.tsx` | **REFACTOR** | Strip rounded corners/shadows. In `github-graph.tsx`, remove `useTheme()` (`next-themes`), keep `dynamic(..., { ssr: false })` on `react-github-calendar`, read `siteConfig.author.github`, and style cells as flat zero-radius cream/red punchcard blocks. Reuse `copy-button` logic in Dossier stub & Footer. |
| `providers/theme-provider.tsx`, `components/theme-toggle.tsx` | **RETIRE** | Remove from all layouts and pages; dark/light contrast is strictly choreographed by stage grounds. |
| `components/Dither/*`, `components/ui/progressive-blur.tsx`, `components/ui/lines-bg.tsx` | **RETIRE** | Remove WebGL dither backdrop and blurs from landing and subpages; replace landing backdrops with lightweight 2D procedural HTML5 Canvas plates. |
| `app/[...slug]/page.tsx`, `app/work/page.tsx`, `app/art/page.tsx`, `app/(site)/(work)/*` | **RESTYLE / ALIGN** | Explicitly remove `<ClientDither />`, `<ThemeToggle />`, and legacy `<Footer />` from these routes (they inherit `<Topbar />` and `<EditorialFooter />` from `app/layout.tsx`). Keep Next.js 16 `async params` (`Promise<{ slug: string[] }>`) and `generateStaticParams()`. Apply warm-print tokens (`#e7e2d8`, `#171717`, `1.5px` rules, zero radii, `Anton`/`Inter`/`Martian Mono`). |

### 3.2 Target Component Architecture

Create the following modular structure under `components/editorial/`:

```text
components/editorial/
├── EditorialPortfolio.tsx        # Client root for /: mounts ScrollChoreographer, Drawer state, Stages 1–5, and Bands 6–7 (Footer is in app/layout.tsx)
├── Topbar.tsx                    # Fixed 48px editorial nav (mounted in app/layout.tsx) + red --page-progress meter (with fallback scroll listener on non-home routes)
├── RevealObserver.tsx            # Client wrapper mounted in app/layout.tsx; runs useRevealObserver on mount and usePathname() changes
├── ScrollChoreographer.tsx       # Single passive scroll listener + rAF loop writing :root CSS vars + discrete phase emitters (sets packetPhase=3 on reduced motion)
├── SplitText.tsx                 # Splits display/lede text into per-word .w-wrap > .w spans (38ms incremental delay)
├── useRevealObserver.ts          # Single IntersectionObserver (threshold: 0.12, unobserve on entry) for ~200+ atoms
├── InspectionDrawer.tsx          # Zero-radius #fffdf8 slide-over sheet for project specs AND live craft component demos
├── stages/
│   ├── HeroStage.tsx             # Stage 1 (280svh, #241a12) — 3-variable poster lockup + TilledSoilCanvas
│   ├── ManifestoStage.tsx        # Stage 2 (260svh, #e7e2d8) — Exact-duplicate bottom-up clip-path wipe
│   ├── WorkRailStage.tsx         # Stage 3 (340svh, #e7e2d8) — Dynamic featured card horizontal rail + ResizeObserver overflow math
│   ├── DossierStage.tsx          # Stage 4 (420svh, #241a12) — 6-variable Developer Dossier + 4 discrete phases + gated perforation tear
│   └── ExperienceStage.tsx       # Stage 5 (Dynamic svh, #e7e2d8) — 22-contour parallax band + N exclusive chapters from config
├── bands/
│   ├── ArchiveLedgerBand.tsx     # Band 6 — Filterable ruled table (ALL / PRODUCT / SYSTEMS / DESIGN / UI CRAFTS)
│   ├── WritingFaqBand.tsx        # Band 7 — MDX blog index + native <details> FAQ rows from config
│   └── EditorialFooter.tsx       # Band 8 — Dark loam CTA, copy-email feedback, links, flat GitHub punchcard
└── plates/
    ├── canvasUtils.ts            # Shared DPR setup (min(dpr, 2)), palette constants, registration crop-mark frame helper
    ├── TilledSoilCanvas.tsx      # Stage 1 drifting hot-red hatch strokes (5%–19% alpha)
    ├── ProjectPlateCanvas.tsx    # Stage 3 deterministic 3:4 vector print plates hashed from project id/slug
    ├── DossierBlueprintCanvas.tsx# Stage 4 orthogonal calibration grid + drifting sine harmonics + red crosshair nodes
    └── ContourBandCanvas.tsx     # Stage 5 22 stacked harmonic contour lines (every 5th line #ef493c)
```

---

## 4. Dynamic Data Schema (`types/index.ts` & `config/`)

Every stage and band reads from typed config exports in `config/userData.ts`, `config/site.ts`, and `config/techStack.ts`—never hardcoded arrays or strings inside components:

```ts
export type ArchiveCategory = "PRODUCT" | "SYSTEMS" | "DESIGN" | "UI CRAFTS";

export interface HeroConfig {
  roleLine: string;           // e.g., personalInfo.profession
  brandLine: string;          // e.g., personalInfo.name
  edition: string;            // e.g., "ED. 2026"
  location: string;           // e.g., "PUNE, IN"
}

export interface DossierConfig {
  specimenId: string;         // e.g., "SPECIMEN NO. 01"
  locationTag: string;        // e.g., "PUNE, IN"
  fullName: string;           // Mapped from personalInfo.name
  disciplineLine: string;     // Mapped from personalInfo.profession
  bioLede: string;            // Mapped from userData.about
  stackRowValue: string;      // Printed in Phase 0 (derived from config/techStack.ts)
  verifiedRowValue: string;   // Flips from "PENDING" to this red value in Phase 1
  windowRowValue: string;     // Printed in Phase 2 (e.g., "OPEN FOR ROLES")
  resumeUrl?: string;         // Optional (e.g., "/resume.pdf"); shows pending state if unset
  email: string;              // Exposed on Phase 3 tear-off stub + Footer copy button
}

export interface FaqItem {
  question: string;
  answer: string;
}

// Extend existing Project in types/index.ts:
// Add optional fields so existing entries work seamlessly and new ones can opt into the rail/archive:
export interface Project {
  id?: string;                // Slug used for deterministic ProjectPlateCanvas hashing
  title: string;
  description: string;
  tags: string[];
  Livelink?: string;
  gitHubLink: string | null;
  imageSrc?: string;
  date: string;
  working?: boolean;
  featured?: boolean;         // true => rendered in Stage 3 Work Rail; otherwise Archive Ledger
  category?: ArchiveCategory; // Defaults to "PRODUCT"
  highlights?: string[];      // Optional engineering bullets for InspectionDrawer
}

export interface ArchiveLedgerItem {
  id: string;
  index: string;              // "01", "02", ...
  title: string;
  category: ArchiveCategory;
  discipline: string;
  stack: string;
  statusMark: string;         // Red mono tag (e.g., "2026 / LIVE", "CRAFT / 01")
  summary: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  craftComponentKey?: "menu" | "tabs" | "toast"; // Mounts live craft inside InspectionDrawer
}
```

> **Fallback Rule for Existing Seed Data:** If `projects` has no items explicitly marked `featured: true`, Stage 3 defaults to rendering all `userData.projects` (up to 6) so the forked template works out-of-the-box before customization.

---

## 5. Single-Handler Scroll Choreography Contract

### 5.1 Core Architectural Invariants

1. **One Scroll Handler:** Register exactly **one** `window.addEventListener("scroll", onScroll, { passive: true })` throttled via `requestAnimationFrame` inside `ScrollChoreographer.tsx`.
2. **CSS Custom Properties Only:** All continuous scroll motion is expressed strictly by writing CSS custom properties onto `document.documentElement.style` (`:root`). CSS transforms, opacities, and clip-paths read those variables; CSS never depends on JS class toggling for smooth frame-by-frame motion.
3. **Zero Per-Frame DOM Text Writes or React Re-Renders:** Never mutate `textContent` or call `setState` inside the continuous scroll loop. Derive integer indices (`packetPhase ∈ {-1, 0, 1, 2, 3}` and `seasonChapter ∈ {0 .. experience.length - 1}`) and emit updates **only when the integer changes**.
4. **Sticky Safety:** Every pinned stage uses `position: relative; height: <260svh..420svh>;` containing a direct `.stage__sticky` child with `position: sticky; top: 0; height: 100svh; overflow: hidden;`. No ancestor element may use `overflow: hidden` or `overflow-x: hidden`; set `overflow-x: clip` on `html, body` inside `@layer base`.
5. **Zero Hydration Mismatch & Reduced Motion State:** `ScrollChoreographer` and `useRevealObserver` only apply `:root` styles and `.is-in` classes inside `useEffect` (never branching initial SSR/JSX on `window.matchMedia`). Inside `ScrollChoreographer`'s `useEffect`, check `window.matchMedia("(prefers-reduced-motion: reduce)").matches`: when `true`, immediately emit `packetPhase = 3` (printing all Dossier rows and removing `inert` on the tear-off stub) and skip registering the scroll listener. All layout/transform fallbacks are handled in CSS via `@media (prefers-reduced-motion: reduce)`.

### 5.2 Complete `:root` Variable Registry

| CSS Custom Property | Stage | Range | Motion Formula / Notes |
| :--- | :--- | :--- | :--- |
| `--page-progress` | Global | `0` → `1` | `clamp01(scrollY / (scrollHeight - innerHeight))`; drives Topbar red hairline `scaleX` |
| `--hero-type-y` | Stage 1 | `0px` → `-90px` | `-90 * easeOutCubic(p1)` — lifts lockup |
| `--hero-type-scale` | Stage 1 | `1` → `0.74` | `1 - 0.26 * easeInOutSine(p1)` — shrinks lockup on independent curve |
| `--hero-type-alpha` | Stage 1 | `1` → `0` | `clamp01(1 - Math.pow(clamp01((p1 - 0.14) / 0.72), 1.35))` — fades lockup on third independent curve |
| `--hero-meta-alpha` | Stage 1 | `1` → `0` | `clamp01(1 - p1 * 2.3)` — fades pinned bottom mono bar early |
| `--manifesto-wipe` | Stage 2 | `0%` → `100%` | `clamp01((p2 - 0.06) / 0.84) * 100%` — bottom-up `clip-path` wipe |
| `--manifesto-scale` | Stage 2 | `1` → `1.05` | `1 + p2 * 0.05` — gentle scale of the manifesto lockup |
| `--rail-progress` | Stage 3 | `0` → `1` | `clamp01((p3 - 0.04) / 0.92)` — drives card rail horizontal translation & meter |
| `--rail-overflow` | Stage 3 | `0px` → `Npx` | Measured via `ResizeObserver`: `Math.max(0, track.scrollWidth - railViewport.clientWidth)` |
| `--packet-alpha` | Stage 4 | `0.18` → `1` | `0.18 + 0.82 * easeOutCubic(clamp01(p4 / 0.18))` |
| `--packet-enter` | Stage 4 | `38px` → `0px` | `38 * (1 - easeOutCubic(clamp01(p4 / 0.22)))` |
| `--packet-scale` | Stage 4 | `0.78` → `1` | `0.78 + 0.22 * easeOutCubic(clamp01(p4 / 0.26))` |
| `--packet-cut` | Stage 4 | `0` → `1` | `easeInOutSine(clamp01((p4 - 0.76) / 0.20))` — opens `2px` dashed perforation |
| `--packet-meter` | Stage 4 | `0%` → `100%` | `clamp01(p4) * 100%` — red progress bar width |
| `--packet-copy-x` | Stage 4 | `24px` → `-18px` | `24 - 42 * p4` — slides left copy column subtly opposite the artifact |
| `--season-y` | Stage 5 | `-4%` → `4%` | `-4 + p5 * 8` — vertical parallax on contour canvas |
| `--season-scale` | Stage 5 | `1.10` → `1.055` | `1.10 - p5 * 0.045` — subtle zoom-out parallax on contour canvas |

---

## 6. Stage-by-Stage Engineering Specifications

### Stage 1 — Poster Hero on Three Variables (`280svh`, `#241a12`)
- **Canvas Layer (`TilledSoilCanvas`):** Full-bleed `100%` canvas drawing a uniform grid of short `#ef493c` hatch strokes drifting on sines of time and cell index, with alpha oscillating strictly between `0.05` and `0.19`.
- **Two-Line Poster Lockup:** Centered vertically inside `.stage__sticky`, driven by `HeroConfig`:
  - Line 1 (smaller uppercase role line, `--cream`): `hero.roleLine`.
  - Line 2 (poster-scale brand/name, `--red`): `hero.brandLine`.
- **Mandatory Character-Count Sizing Formula:**
  ```css
  .hero-line {
    white-space: nowrap;
    font-size: min(var(--vw-clamp), calc(92vw / (var(--chars) * 0.44)));
  }
  ```
  - Pass `--chars` dynamically from `text.length` so changing the copy never silently clips inside `overflow: hidden`.
  - On mount, font load (`document.fonts.ready`), and resize, verify `line.scrollWidth <= line.clientWidth` (applying a fallback scale ratio if ever exceeded).
- **Transform Binding:**
  ```css
  .hero-lockup {
    transform: translate3d(0, var(--hero-type-y), 0) scale(var(--hero-type-scale));
    opacity: var(--hero-type-alpha);
  }
  ```
- **Bottom Metadata Bar:** 4-column mono bar pinned at bottom (`EDITION`, `DISCIPLINE`, `LOCATION`, `SCROLL TO INSPECT ↓`), faded by `--hero-meta-alpha`.

### Stage 2 — Clip-Wipe Manifesto (`260svh`, `#e7e2d8`)
- **Geometry:** One large `Anton` sentence from config constrained to `max-width: 16ch` at `font-size: clamp(34px, 5.6vw, 78px)`, `line-height: 0.92`.
- **Exact Duplicate Registration:**
  - Base element: `color: rgba(23, 23, 23, 0.34)`.
  - Overlay element (`aria-hidden="true"`): identical text, identical font/line-height/padding, `position: absolute; inset: 0; color: #171717; clip-path: inset(calc(100% - var(--manifesto-wipe)) 0 0);`.
  - Wrap both in `.manifesto-lockup` transformed by `scale(var(--manifesto-scale))`.
  - **Single Observer Target:** `useRevealObserver` MUST observe `.manifesto-lockup` (not the two text spans separately) and reveal `.manifesto-lockup.is-in .w` in CSS so both duplicate layers animate on the exact same frame and hold `0px` bounding-rect deltas on all four edges.

### Stage 3 — Horizontal Card Rail (`340svh`, `#e7e2d8`)
- **Header:** Absolutely positioned top heading (`Anton`) + right-aligned mono scroll hint (`SCROLL DOWN TO WALK THE RAIL →`).
- **Dynamic Flex Track:** Non-wrapping horizontal flex row (`gap: clamp(14px, 2vw, 26px)`) rendering all featured projects (`N` cards) dynamically from config.
  - Card sizing: `flex: 0 0 clamp(230px, 26vw, 330px); border: 1.5px solid #171717; background: #fffdf8;`.
  - Inside each card: `aspect-ratio: 3 / 4` procedural `<ProjectPlateCanvas />` (`border-bottom: 1.5px solid #171717`), `Anton` title, mono discipline/tag label, and `#ef493c` status/index mark.
- **Exact Flush Translation:**
  ```css
  .rail-track {
    transform: translate3d(calc(-1 * var(--rail-progress) * var(--rail-overflow)), 0, 0);
  }
  ```
  where `--rail-overflow` is recomputed via `ResizeObserver` (`Math.max(0, track.scrollWidth - railViewport.clientWidth)`) so the final card lands flush at the right gutter at `p3 = 1` regardless of `N`.
- **Progress Meter:** `2px` hairline bar beneath the track with a `#ef493c` inner bar scaled on `scaleX(var(--rail-progress))` and a discrete card counter (`01 — NN`).
- **Interactivity:** Clicking or pressing `Enter`/`Space` on any card opens `InspectionDrawer` with that project's full engineering spec and links.
- **Reduced Motion Fallback:** Under `@media (prefers-reduced-motion: reduce)`, `.stage-rail` relaxes to `height: auto`, `.rail-track` becomes `flex-wrap: wrap; justify-content: center; transform: none;`, and all cards remain immediately reachable.

### Stage 4 — The Printed Artifact: Developer Dossier (`420svh`, `#241a12`)
- **Layout:** Two-column split (`minmax(0, 1.05fr) minmax(0, 0.95fr)` on desktop; stacked on `< 960px`).
  - **Left Column (`artifact-copy`):** Translates subtly opposite the card via `translate3d(var(--packet-copy-x), 0, 0)`. Contains section kicker (`04 / DEVELOPER DOSSIER`), `Anton` headline, `dossier.bioLede`, live mono status readout + `#ef493c` meter (`width: var(--packet-meter)`), and 4 stacked mono phase cues (`border-left: 2px solid`; transitions to `#ef493c` and `opacity: 1` cumulatively as phases light).
  - **Right Column (Paper Dossier):** Off-white `#fffdf8` card (`aspect-ratio: 3 / 4; border: 1.5px solid #171717; max-height: calc(100svh - 96px);`, relaxing `aspect-ratio` below `720px` viewport height so the bottom tear-off stub is never clipped inside `.stage__sticky`), driven by:
    ```css
    .packet {
      opacity: var(--packet-alpha);
      transform: translate3d(0, var(--packet-enter), 0) scale(var(--packet-scale));
    }
    ```
- **Card Anatomy (Top to Bottom):**
  1. **Header Block (`border-bottom: 1.5px solid #171717`):** Mono specimen ID & location + large `Anton` developer name + mono discipline subtitle.
  2. **Middle Plate (`DossierBlueprintCanvas`, `border-bottom: 1.5px solid #171717`):** Procedural flat Signal & Vector Blueprint (calibration grid, subtle drifting sine harmonics, `#ef493c` crosshair nodes lighting progressively with phase index). Zero photography.
  3. **Three Mono Foot Rows (`1px` ink dividers):**
     - Row 1 (`STACK`): `———` → prints `dossier.stackRowValue` in `#ef493c` at `phase >= 0`.
     - Row 2 (`VERIFIED`): `PENDING` (muted ink) → flips to `dossier.verifiedRowValue` in `#ef493c` at `phase >= 1`.
     - Row 3 (`WINDOW`): `———` → prints `dossier.windowRowValue` in `#ef493c` at `phase >= 2`.
  4. **Dashed `2px` Ink Perforation & Gated Tear-Off Stub:** Positioned across the bottom stub, driven solely by `--packet-cut` (`0` → `1` across `p4 ∈ [0.76, 0.96]`).
     - **Interaction Guard:** Apply `pointer-events: none` and `inert` (or `tabIndex={-1}` + `aria-hidden="true"`) on the stub container while `phase < 3` so users cannot accidentally click or `Tab` into sealed actions mid-scroll.
     - At `phase === 3` (`pointer-events: auto`), unlock **`RESUME.PDF ↗`** (renders active link when `dossier.resumeUrl` is defined, or non-interactive `RESUME // PENDING` mono tag if unset) and **`COPY EMAIL`** (with inline copied confirmation, zero `alert()`).
- **Discrete Phase Thresholds (Mutate DOM only on index change):**
  - `phase = 0` (`p4 >= 0.02`): Light cue 0, status `LOADING DOSSIER // 01`, print `STACK`.
  - `phase = 1` (`p4 >= 0.26`): Light cues 0–1, status `BENCHMARK CONFIRMED // 02`, flip `VERIFIED` from `PENDING` to `#ef493c`.
  - `phase = 2` (`p4 >= 0.52`): Light cues 0–2, status `STAMPING WINDOW // 03`, print `WINDOW`.
  - `phase = 3` (`p4 >= 0.76`): Light cues 0–3, status `PERFORATION OPEN // READY`, enable tear-off stub interactions.

### Stage 5 — Parallax Experience Topography (`Dynamic svh`, `#e7e2d8`)
- **Canvas Layer (`ContourBandCanvas`):** 22 stacked horizontal contour curves across the stage (`Math.sin(nx * f1 + t) + harmonic`), with **every 5th line (`(i + 1) % 5 === 0`) stroked in `#ef493c`** and all others in subtle ink (`rgba(23, 23, 23, 0.22)`).
- **Parallax Transform:**
  ```css
  .season-canvas {
    transform: translate3d(0, var(--season-y), 0) scale(var(--season-scale));
  }
  ```
- **Dynamic Chapter Row:** Renders all entries from `userData.experience` (`N = experience.length`) using `grid-template-columns: repeat(var(--chapters), minmax(0, 1fr))` on desktop (stacking on `< 960px`) and stage height `calc(140svh + var(--chapters) * 55svh)`.
- **Exclusive Chapter Selection:** All chapters default to `opacity: 0.3` and `border-top: 2px solid var(--hairline)`. Compute `activeIdx = Math.min(experience.length - 1, Math.floor(p5 * experience.length))`; **strictly ONE** chapter receives `.is-active` (`opacity: 1; border-top-color: #ef493c;`) so chapters swap cleanly rather than accumulate.

### Band 6 — Ruled Archive & Crafts Ledger (`#e7e2d8`)
- **Filter Bar:** Zero-radius inline filter buttons (`ALL`, `PRODUCT`, `SYSTEMS`, `DESIGN`, `UI CRAFTS`) with `1.5px solid #171717` active underline or `#ef493c` active text mark.
- **Ruled Table:** CSS Grid rows separated by `1px` hairlines (`INDEX | TITLE | DISCIPLINE | STACK | STATUS`).
- **Craft Integration:** Clicking any standard archive row opens `InspectionDrawer` showing specs + links. Clicking a `UI CRAFTS` row (`Menu Craft`, `Interactive Tabs`, `Toast System`) mounts the actual interactive component from `components/crafts/` inside `.drawer-craft-bay` (`#fffdf8` bordered bay with zero-radius/zero-shadow overrides and live `<ToastProvider>` support).

### Band 7 — Writing & Native `<details>` FAQ (`#e7e2d8`)
- **MDX Writing Rows:** Pull posts dynamically via `lib/blogs.ts` and render ruled editorial rows linking directly to their `/[...slug]` route.
- **Native `<details>` FAQ Rows:** Render `faqs` from config using semantic `<details>` + `<summary>` elements (zero JS accordion state required; hide the FAQ block cleanly if `faqs` is empty). Style the toggle indicator as a pure CSS `24x24` `1px` ink box containing a geometric `+` that transitions to a `#ef493c` `-` when `[open]`.

### Band 8 — Dark Loam Footer (`#241a12`)
- **Top Grid:** Poster-scale `Anton` closing headline + concise availability note + `1.5px` bordered `COPY EMAIL` button with inline `aria-live="polite"` feedback.
- **Middle Grid:** Social/route links (`GITHUB`, `X`, `LINKEDIN`, section anchors) driven by `siteConfig` / `userData`, paired with a restyled, flat zero-radius 52-week GitHub commit punchcard (`GitHubGraph` wrapping `react-github-calendar` with `username` from `siteConfig.author.github`, styled in `rgba(231,226,216,0.14)` empty, `0.58` active, `#ef493c` peak days).
- **Bottom Colophon:** Copyright, typeface credit (`ANTON · INTER · MARTIAN MONO`), `LastUpdated` build timestamp (`NEXT_PUBLIC_LAST_UPDATED`), and live motion-atom count.

---

## 7. Procedural Canvas Plate Engineering Rules

All four canvas components (`TilledSoilCanvas`, `ProjectPlateCanvas`, `DossierBlueprintCanvas`, `ContourBandCanvas`) must obey these performance and visual rules:

1. **Retina DPR Scaling:** Always scale canvas backing store by `dpr = Math.min(window.devicePixelRatio || 1, 2)` and call `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`.
2. **Visibility Gating:** Track whether each animated stage is within `±80px` of the viewport; skip `requestAnimationFrame` draws when offscreen to keep idle CPU near 0%.
3. **Reduced Motion:** When `prefers-reduced-motion: reduce` is active, draw a crisp single static frame at `t = 0` and do not start an animation loop.
4. **Deterministic Project Plates:** `ProjectPlateCanvas` must deterministically hash `project.id` / `slug` into a motif family (isometric strata, concentric acoustic reticles, ordered 4x4 Bayer dither matrix, edge index bars, multi-channel telemetry spikes, cubic-bezier spring tangents) + seed parameters—strictly in `#fffdf8`, `#171717`, and rationed `#ef493c` crop/registration marks—so any project added to config automatically gets a distinct plate.

---

## 8. Per-Atom Motion Budget (~200+ Independently Moving Elements)

Stage choreography alone feels flat without fine-grained typographic and row motion. Enforce a target budget of **~200 independently animated atoms**:

1. **Per-Word Splitting (`SplitText.tsx`):**
   - Apply to every display headline, lede, manifesto sentence, chapter description, and section statement.
   - Wrap each word in `<span className="w-wrap"><span className="w" style={{ "--wd": `${index * 38}ms` }}>{word}</span></span>`.
   - Initial state: `transform: translate3d(0, 0.42em, 0); opacity: 0;`.
   - Revealed state (`.is-in`): `transform: translate3d(0, 0, 0); opacity: 1;` with `0.68s cubic-bezier(0.22, 1, 0.36, 1) var(--wd)`.
2. **Element-Level `[data-rev]` Stagger:**
   - Apply `data-rev` with inline `--d` (`40ms` to `100ms` × local index) to every: nav link, hero metadata cell, project card, card title, card meta, card red mark, dossier cue, dossier foot row, experience chapter, chapter label, archive table row, archive table cell, FAQ `<summary>`, CTA button, footer link, and colophon item.
   - Initial state: `opacity: 0; transform: translate3d(0, 14px, 0);`.
3. **Single `IntersectionObserver`:**
   - Observe all `[data-split-words]` containers (for Stage 2, observe `.manifesto-lockup` once) and `[data-rev]` elements in one observer with `{ threshold: 0.12 }`.
   - Add `.is-in` on intersection and immediately call `observer.unobserve(entry.target)`.

---

## 9. Subpage Alignment & Accessibility

- **MDX & Secondary Routes (`app/[...slug]/page.tsx`, `/work`, `/art`, `/design`, `/humanbehavior-work`):** Inherit `<Topbar />`, `<RevealObserver />`, and `<EditorialFooter />` from `app/layout.tsx`; use the cream `#e7e2d8` ground, `1.5px` ink dividers, zero radii, `Anton`/`Inter`/`Martian Mono` type scale, and `@tailwindcss/typography` prose styling—with `<ClientDither />` and `<ThemeToggle />` removed. Declare `--page-progress: 0;` in `:root` and have `Topbar` update `--page-progress` on non-home routes where `ScrollChoreographer` is not mounted.
- **Keyboard & Focus:** Every clickable project card, archive row, filter tab, drawer close button, and unlocked Dossier stub action must support `Tab`, `Enter`/`Space`, visible focus indicators (`#ef493c` border/outline), and `Escape` dismissal for `InspectionDrawer`.
- **`prefers-reduced-motion: reduce`:**
  - Collapse tall stage heights (`260svh–420svh`) to `height: auto` and `position: relative`.
  - Disable scroll transforms and show full manifesto ink (`clip-path: inset(0)`), wrapped/centered horizontal card rail, fully printed Developer Dossier with unlocked tear-off stub, and all experience chapters at `opacity: 1`.
  - Immediately reveal all `.w` and `[data-rev]` atoms without transition delay.

---

## 10. Agent Execution Order & Mandatory Verification Checklist

### 10.1 Recommended Implementation Sequence
1. Read `config/site.ts`, `config/userData.ts`, `config/techStack.ts`, `types/index.ts`, and `lib/blogs.ts` to inventory config structure and seed data.
2. Update `lib/fonts.ts`, `app/globals.css` (preserving Tailwind v4 + typography + remapped shadcn tokens + `--page-progress: 0` in `:root`), and `app/layout.tsx` (attaching fonts to `<html>`, keeping `<PostHogProvider>` + `<ToastProvider>`, mounting `<Topbar />`, `<RevealObserver />`, and `<EditorialFooter />`).
3. Extend `types/index.ts` and `config/` exports with dynamic `HeroConfig`, `DossierConfig`, `FaqItem`, and optional `Project` fields.
4. Build `plates/canvasUtils.ts` and all four procedural canvas components.
5. Build `Topbar.tsx`, `RevealObserver.tsx`, `ScrollChoreographer.tsx`, `SplitText.tsx`, `useRevealObserver.ts`, and `InspectionDrawer.tsx`.
6. Build Stages 1–5 (`HeroStage`, `ManifestoStage`, `WorkRailStage`, `DossierStage`, `ExperienceStage`) and Bands 6–8 (`ArchiveLedgerBand`, `WritingFaqBand`, `EditorialFooter` + refactored `GitHubGraph`).
7. Wire `app/(site)/page.tsx` and `app/(site)/layout.tsx`; restyle `app/[...slug]/page.tsx`, `app/work/page.tsx`, `app/art/page.tsx`, and `app/(site)/(work)/*`.
8. Run lint, TypeScript typecheck, production build, and visual/DOM verification.

### 10.2 Acceptance Verification Gates (Must Pass Before Publishing)

Run these checks locally in browser DevTools (`375px`, `768px`, `1280px`, `1440px`) and via CLI before deploying:

- [ ] **Build & Types:** `npm run lint`, `npx tsc --noEmit`, and `npm run build` (plus OpenNext Cloudflare build if configured) complete with zero errors.
- [ ] **Hero Poster Fit Guard:** On all viewports, verify `heroLineTop.scrollWidth <= heroLineTop.clientWidth` and `heroLineBrand.scrollWidth <= heroLineBrand.clientWidth` (zero silent clipping inside `overflow: hidden`).
- [ ] **Manifesto 0px Registration:** Compare `manifestoBase.getBoundingClientRect()` vs `manifestoFill.getBoundingClientRect()`—`top`, `right`, `bottom`, and `left` deltas must all equal `0px`.
- [ ] **Horizontal Rail Flush Stop:** Scroll Stage 3 to `100%`; confirm the last featured card's right edge lands flush with the right page gutter (no premature cut-off, no trailing blank void) and recomputes accurately after window resize.
- [ ] **Dossier Phase & Guard Discipline:** Confirm Stage 4 prints `STACK` (Phase 0), flips `VERIFIED` from `PENDING` to `#ef493c` (Phase 1), prints `WINDOW` (Phase 2), keeps the tear-off stub `inert` / `pointer-events: none` until `phase === 3`, and unlocks `RESUME.PDF` (or pending tag if unset) and `COPY EMAIL` (Phase 3) without clipping on `1280×720` or `375×667`.
- [ ] **Exclusive Experience Chapters:** Confirm Stage 5 renders all `userData.experience` entries dynamically and highlights exactly one chapter (`opacity: 1`) at any scroll point while all others sit at `opacity: 0.3`.
- [ ] **Strict Palette & Zero-Radius Audit:** Verify zero `border-radius > 0`, zero `box-shadow`, zero photography on landing stages, and zero red backgrounds/body copy.
- [ ] **Motion Atom Budget:** Verify `document.querySelectorAll('.w, [data-rev]').length >= 180` (target ~200+).
- [ ] **Reduced Motion Audit:** Toggle `prefers-reduced-motion: reduce` in DevTools Rendering panel; verify horizontal rail wraps and centers cleanly, Dossier tear-off is immediately usable, and no content is stuck at `opacity: 0`.
- [ ] **Craft & Subpage Integration:** Click `UI CRAFTS` rows in the Archive Ledger and verify `menu`, `tabs`, and `toast` demos render and function (including live toasts via `<ToastProvider>`) with zero rounded corners inside `.drawer-craft-bay`. Verify `/`, `/work`, `/art`, and `/[...slug]` each render exactly one `<Topbar />`, one `<EditorialFooter />` (no double footer on `/`), working `--page-progress`, visible nav/footer `[data-rev]` items (`opacity: 1`), and zero `<ClientDither />` or `<ThemeToggle />`.

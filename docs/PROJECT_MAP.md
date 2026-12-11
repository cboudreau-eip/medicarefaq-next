# MedicareFAQ Next — project map

Orientation for coding assistants and new contributors. Read this before exploring the tree.
Workflow and gating rules live in `CLAUDE.md` / `AGENTS.md`; this file covers *where things are*.

## What this is

Next.js 15 (App Router, React 19, Tailwind 4, TypeScript) rebuild of www.medicarefaq.com, a
Medicare education / lead-gen site for Elite Insurance Partners. Deployed on Vercel from `main`
(project `elite-insurance-partners/medicarefaq-next`). Repo: `github.com/cboudreau-eip/medicarefaq-next`.

- Package manager: **pnpm** (`pnpm-lock.yaml`). Scripts: `dev`, `build`, `start`, `lint`.
- `next.config.ts`: `trailingSlash: true`, `images.unoptimized`, strict CSP (add new third-party
  domains there), redirects built from `src/lib/broken-link-repairs.ts` and `src/lib/faq-categories.ts`,
  and it runs `scripts/generate-sitemap-dates.mjs` at build/dev start (rewrites
  `src/lib/sitemap-page-dates.json` locally — restore that file rather than commit incidental changes).
- Preview deployments are `noindex` via `VERCEL_ENV === "preview"` in page metadata.

## Where content lives (content is code)

Most content is TypeScript/JSON in the repo, not a database.

| Content | Location | Route |
|---|---|---|
| Blog articles | `src/lib/blog-articles-data.ts` (~18k lines, `blogArticles: BlogArticleData[]`) plus standalone `src/lib/blog-article-*.ts` files imported into it | `src/app/blog/[slug]` |
| Blog listing/pagination | `src/lib/blog-data.ts`, `blog-listing.ts`, `blog-pagination.ts` | `/blog/` |
| Article types | `src/lib/article-types.ts` (`BlogArticleData`, `BlogSectionContent`) | — |
| House style / validator | `src/lib/writing-config.ts`, `src/lib/content-validator.ts` | — |
| FAQ articles | `src/lib/simple-faq-data*.ts` (batches 1–11), `src/lib/faq-*.ts` | `src/app/faqs/[slug]` |
| FAQ categories | `src/lib/faq-categories.ts` | `/faqs/categories/` |
| State Medigap pages | `src/lib/<state>-medigap-data.ts`, `medigap-state-data.ts` | `src/app/medicare-by-state/<state>/` |
| State hubs | `src/data/state-hubs/<state>.json` | `/medicare-by-state/<state>/` |
| State supporting guides | `src/data/state-supports/<state>-<topic>.json` (topics: `under-65`, `cost-help`, `part-d`, `changing-coverage`, …) | `src/app/medicare-by-state/<state>/<topic-slug>/page.tsx` (one small page per guide, renders the JSON sections) |
| Illinois (pilot state) | `src/data/illinois-*.json` | `/medicare-by-state/illinois/…` |
| Article add-ons / CTAs | `src/lib/article-content-additions.ts`, `docs/guide-cta-pages.json`, `ArticleGuideCta`, `GuideCta` | — |
| Internal link repairs | `src/lib/broken-link-repairs.ts` (`repairInternalHref`) | redirects + render-time fixes |
| Sitemaps | `src/lib/sitemap.ts`, `src/app/sitemaps/*`, `src/app/sitemap.xml` | — |
| Navigation | `src/lib/navigation-data.ts`, `MegaMenu`, `SiteHeader`, `MobileNav` | — |

Prismic / Slice Machine is wired (`src/slices`, `customtypes`, `src/app/prismic/[uid]`) but is a
minor path; the main CMS is the in-repo GitHub editor below.

## CMS (in-repo, commits to GitHub)

- Admin UI: `src/app/admin/github-editor` (+ `heatmap`, `chat-logs`, `video-scripts`).
- APIs: `src/app/api/cms/*` (create, publish, drafts, generate-from-outline, generate-image,
  link-scanner, seo-fix, …). `generate-from-outline/route.ts` holds `ARTICLE_SYSTEM_PROMPT`, the
  canonical article JSON shape.
- `src/lib/cms-github.ts` commits directly to `cboudreau-eip/medicarefaq-next@main` via the
  GitHub API. Commits prefixed `cms:` or `Save draft:` come from the CMS — never overwrite them.
- Drafts: `drafts/`.
- Gate: `ENABLE_CMS` (see `CLAUDE.md`), matcher in `src/middleware.ts`; auth in `src/lib/cms-auth.ts`
  (password + optional TOTP).

## Other subsystems

- Lead capture: `src/app/api/lead-gen`, `contact`, `validate-zip`, `ZipForm*` components,
  `src/lib/demographics-redirect.ts` (posts to demographics.medicarecompared.com). Regulated PII.
- Decision kit: `src/lib/decision-kit*`, `src/app/api/decision-kit` (n8n webhook, Vercel Blob, consent).
- Analytics: PostHog (`PostHogProvider`, `src/lib/analytics.ts`, `posthog-params.ts`), GTM, VWO,
  Invoca (`InvocaRefresh`). CTAs carry stable button IDs for tracking — preserve them.
- Heatmap (first-party): `src/lib/heatmap`, `/api/heatmap/*`, `HeatmapTracker`.
- Chat widget: `ChatWidget.tsx`, gated by `ENABLE_CHAT`.
- DB: Neon Postgres (`DATABASE_URL`) via `contact-db.ts`, `pipeline-db.ts`, `calendar-db.ts`, `video-jobs-db.ts`.
- Video: HeyGen (`heygen-client.ts`, `/api/video-jobs`).
- Course: `src/app/medicare-101-course`, `Course*` components.
- Design system page: `/design-system`, tokens in `src/design-system/tokens`.

## Tests and checks

- `tests/*.test.mjs` — `node:test` suites that transpile TS sources with the `typescript` package
  (needs `pnpm install`). Run: `node --test tests/`.
- `scripts/verify-*.cjs` / `check-*.cjs` — per-batch verification for state hubs and supporting guides.
- `scripts/*.test.ts(x)` — sitemap / CTA / content-addition checks.
- Always run `pnpm build` for route or data-shape changes.

## Recurring work patterns

- **State supporting-guide batches** ("batch N", five states each): research brief + draft per
  page in `docs/state-support-<ordinal>-five/<state>-<topic>/`, JSON in `src/data/state-supports/`,
  a page under `src/app/medicare-by-state/<state>/<topic-slug>/`, reciprocal links from the hub and
  sibling guides, then evidence files (`local-checks.json`, `browser-checks.json`,
  `source-link-checks.json`, `preview-deployment.json`, `production-checks.json`, `completion.md`,
  `updated-support-gap-matrix.json`). Latest completed batch summary is in the newest
  `docs/state-support-*-five/completion.md`.
- **Blog articles**: use the `new-blog-article` skill (`.claude/skills/new-blog-article`).
- **Broken links**: add mappings in `src/lib/broken-link-repairs.ts` + extend `tests/broken-internal-links.test.mjs`.

## Editorial rules worth knowing

- No fabricated rates, statistics, carrier rankings or citations. Record source access failures
  (e.g. 403s) honestly in check files.
- Internal links are relative with trailing slash (`/blog/slug/`).
- House style (no em dashes, FAQ answers 40–80 words, etc.) is enforced by `content-validator.ts`.

## Root-level clutter

`fix-orphans-batch*.mjs`, `audit-*.mjs`, `fix-widths.mjs`, `*-findings.md`, `todo.md` are
one-off historical scripts/notes, not part of the build.

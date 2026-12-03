# Sixth state hub batch

Selected December 3, 2026: Alabama, Mississippi, Nebraska, New Mexico and Wyoming. Each has two supporting candidates in the saved state inventory. Preflight: ten candidates returned 200 and five target hubs returned 404. Selection uses existing support and distinctive state needs, not unmeasured traffic or search volume.

| State | New URL | Research/draft | Preview | Live |
| --- | --- | --- | --- | --- |
| Alabama | /medicare-by-state/alabama/ | Saved | Passed | Verified live |
| Mississippi | /medicare-by-state/mississippi/ | Saved | Passed | Verified live |
| Nebraska | /medicare-by-state/nebraska/ | Saved | Passed | Verified live |
| New Mexico | /medicare-by-state/new-mexico/ | Saved | Passed | Verified live |
| Wyoming | /medicare-by-state/wyoming/ | Saved | Passed | Verified live |

## Self-checking loop

Research → author → factual review → draft/metadata/schema/link/CTA checks → preview build → desktop/mobile and CTA interactions → repair failures → refetch main/preserve CMS changes → release → live verification. Failed gates remain unpublished.

## Implementation tasks

- NEW: the five URLs above. Purpose: educational state starting pages. Scope: Illinois layout, coverage pathways, national/state/local distinctions, Medigap plan and carrier comparisons, county care scenarios, enrollment, financial help and FAQs. Sources: Medicare/SSA, statutes and regulators, SHIP/benefits agencies and carrier disclosures. Acceptance: dated supported facts, no invented quotes/rankings, existing internal destinations, upper tracked CTA after full coverage introduction and within 30%, valid metadata/canonical/schema, passing build and desktop/mobile/live checks.
- EXISTING: /medicare-supplement-plans/alabama/, /mississippi/, /nebraska/, /new-mexico/, /wyoming/. Purpose: reciprocal navigation and consistent enrollment guidance. Scope: backlinks; narrow underwriting qualifiers; Mississippi and Nebraska under-65 corrections; New Mexico enacted-but-future birthday protection; Wyoming active birthday protection. Sources: state material recorded in each research brief. Acceptance: original URLs and CTA attributes retained, visible FAQ/schema share corrected data, no stale contradictory birthday/under-65 claims in affected pages.
- EXISTING: sitemap and Guide CTA registry. Scope: add five canonical hub URLs. Acceptance: production sitemap entries and tracked controls verified; shared template, CMS gates and navigation unchanged.

## Evidence gaps and follow-up

- Preserve overlapping legacy Medigap routes pending traffic/ranking evidence. No redirects or consolidation.
- Older supporting-page premium/ranking claims are not research evidence; a full pricing audit remains separate.
- No local Plan G/N page is assumed. Related cards link existing state Supplements and national Advantage, Part D and enrollment guides.
- Carrier rows document offerings and legal issuer examples, not complete market coverage or recommendations. Humana disclosure is dated October 15, 2025; confirm current quotes and acceptance.
- County examples are care scenarios, not verified county plan inventories. Exact MA/PDP premiums, formularies and networks require current plan-year and applicant details.
- New Mexico birthday rule begins January 1, 2027: schedule editorial review at that change. Under-65 wording resolves conflicting older OSI prose using the current regulation and dated NAIC chart.
- Nebraska expansion started January 1, 2025 and excludes ESRD-only eligibility from the stated under-65 protection. Mississippi no-resource-test statement is limited to QMB/SLMB/QI.
- Automated source-fetch failures are recorded separately from manual primary-source review. Do not label blocked requests as verified HTTP success.

## Artifacts

Each state folder contains a research brief, complete draft and sources.json. This folder stores inventory, QA and release evidence.

## Release and verification

Published commit 6d3dd16627f710c3cbf62573982782e3ba2ee3e1; production deployment dpl_DGWYk3XhY96ihbZZCfdeEnLPDV2d reached READY. Preview tested application commit 36dcc7d; the release added QA documentation and a check script only.

All five production hubs passed HTTP, unique H1, exact title/description, self-canonical, WebPage/Breadcrumb/FAQ schema and visible FAQ parity, IDs/anchors, two tracked Guide CTAs, upper placement after introduction and within 30%, indexability, nine internal destinations, five reciprocal Supplement backlinks and sitemap inclusion. All four targeted state-rights regression checks passed. See production-checks.json and supporting-page-live-checks.json.

- [alabama live hub](https://www.medicarefaq.com/medicare-by-state/alabama/) — upper CTA at 15.9% of rendered article words.
- [mississippi live hub](https://www.medicarefaq.com/medicare-by-state/mississippi/) — upper CTA at 15.8% of rendered article words.
- [nebraska live hub](https://www.medicarefaq.com/medicare-by-state/nebraska/) — upper CTA at 15.9% of rendered article words.
- [new-mexico live hub](https://www.medicarefaq.com/medicare-by-state/new-mexico/) — upper CTA at 15.7% of rendered article words.
- [wyoming live hub](https://www.medicarefaq.com/medicare-by-state/wyoming/) — upper CTA at 15.7% of rendered article words.

All five live upper CTAs independently opened and closed the expected ZIP-code comparison dialog. No leads submitted; analytics ingestion not tested. Preview mobile/desktop scope and the existing automatic workbook-overlay interaction are documented in preview-review.md.

Rollout total after this batch: 31 states published including Illinois; 19 states remain.

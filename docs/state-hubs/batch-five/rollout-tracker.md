# Fifth state hub batch

Selected December 3, 2026: Arizona, New Jersey, Tennessee, Missouri and Nevada. Each has two candidates in the saved 122-page state inventory drawn from 725 sitemap URLs. All ten supporting candidates returned 200; all five target hubs returned 404. Selection balances existing support with distinct state rules, not unmeasured keyword demand or traffic.

| State | New target | Research/draft | Preview | Live |
| --- | --- | --- | --- | --- |
| Arizona | /medicare-by-state/arizona/ | Saved | Passed | Verified live |
| New Jersey | /medicare-by-state/new-jersey/ | Saved | Passed | Verified live |
| Tennessee | /medicare-by-state/tennessee/ | Saved | Passed | Verified live |
| Missouri | /medicare-by-state/missouri/ | Saved | Passed | Verified live |
| Nevada | /medicare-by-state/nevada/ | Saved | Passed | Verified live |

## Self-checking loop

Research → author → factual/editorial review → draft/metadata/schema/link/CTA checks → preview build → desktop/mobile and CTA interaction → repair failures → refetch main and preserve CMS changes → release → verify live. Failed gates remain unpublished.

## Implementation tasks and acceptance

- NEW: the five targets above. Purpose: educational state starting pages. Scope: Illinois template, coverage pathways, state rights, plan and carrier comparisons, local care scenarios, assistance, enrollment, FAQs. Sources: Medicare/SSA, statutes/regulators, SHIP/benefits agencies, carrier documentation. Acceptance: no invented quotes/rankings; current dated evidence; separate federal/state/local distinctions; two tracked CTAs with upper after full coverage intro and within 30%; valid title/description/canonical/schema; passing build, links, desktop/mobile and live checks.
- EXISTING: /medicare-supplement-plans/arizona/, /new-jersey/, /tennessee/, /missouri/, /nevada/. Purpose: reciprocal hub navigation. Scope: backlink only except Nevada factual repair below. Acceptance: original URLs and CTA hooks retained, working reciprocal links.
- EXISTING: /medicare-supplement-plans/nevada/ and /blog/nevada-birthday-rule/. Purpose: prevent conflicting state-rights advice. Scope: replace false no-birthday-rule claims, correct first-day-of-birthday-month timing, remove automatic effective-date/cancellation promises, correct under-65 availability, add statute source and blog-to-hub link. Update only Nevada entry of shared birthday summary. Acceptance: rule and FAQ parity, original URLs/layout/CTAs retained, source NRS 687B.351–352 and DOI guidance.
- Register five URLs in sitemap and Guide CTA registry. Keep shared template, CMS gates, navigation and unrelated content unchanged.

## Evidence gaps and follow-up

- Arizona, New Jersey, Tennessee and Missouri have overlapping legacy Medigap routes. Preserve pending traffic/ranking evidence; no consolidation.
- No new local Plan G/N pages assumed. Related cards link existing state Supplements and national Advantage, Part D and enrollment guidance.
- Old supporting-page rankings and premium examples were not used as evidence. Broad pricing/editorial refresh remains separate.
- Proposed Arizona HB2433 and Tennessee HB1848/SB2575 are not treated as enacted protections.
- NJ age groups and first-eligibility dates are distinct. Missouri anniversary is same-letter, not a birthday or automatic G-to-N rule. Nevada's expired under-65 transition window is not presented as current.
- Named Medigap examples are documented offerings/issuer evidence, not recommendations or complete carrier lists. Humana disclosure is dated October 15, 2025. Current quotes and precise county MA/PDP inventories require applicant details and plan-year documents.
- Some official sites block automated fetching. Record fetch status separately from manual source review; do not mislabel a block as a factual failure or a successful page check.

## Artifacts

Each state folder has a research brief, complete draft and sources.json. This folder stores inventory, checks and release evidence.

## Release and verification

Published commit 745d2b4c4a885c274ac58395c1a07fe01da1f9df; production deployment dpl_2umc4yDtHVMfqqwQcu7pxdkvSgN8 reached READY. Preview tested application commit e6b5a63; the release added check documentation only.

All five production pages passed HTTP, unique H1, exact title/description, self-canonical, WebPage/Breadcrumb/FAQ schema and visible FAQ parity, IDs/anchors, two tracked Guide CTAs, upper placement after intro and within 30%, indexability, internal destinations, five reciprocal Supplement backlinks and sitemap inclusion. See production-checks.json.

- [arizona live hub](https://www.medicarefaq.com/medicare-by-state/arizona/) — upper CTA at 16.6% of rendered article words.
- [new-jersey live hub](https://www.medicarefaq.com/medicare-by-state/new-jersey/) — upper CTA at 15.5% of rendered article words.
- [tennessee live hub](https://www.medicarefaq.com/medicare-by-state/tennessee/) — upper CTA at 16.7% of rendered article words.
- [missouri live hub](https://www.medicarefaq.com/medicare-by-state/missouri/) — upper CTA at 16.7% of rendered article words.
- [nevada live hub](https://www.medicarefaq.com/medicare-by-state/nevada/) — upper CTA at 16.1% of rendered article words.

Browser review scope and the existing automatic workbook-overlay interaction are recorded in preview-review.md. Live modal interactions are recorded separately in live-review.md. No lead form was submitted and analytics delivery was not tested.

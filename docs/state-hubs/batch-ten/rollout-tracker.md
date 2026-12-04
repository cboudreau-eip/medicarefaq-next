# Final state hub batch

Selected from remaining inventory: Alaska, Montana, North Dakota and South Dakota. Baseline 1e2a4f6. Each has one existing Supplement guide; new hub targets returned 404.

Status: Verified live. All 50 main state hubs are published.

## Implementation tasks

- NEW /medicare-by-state/{alaska,montana,north-dakota,south-dakota}/: educational hubs using Illinois shared template. Scope: coverage pathways, named carrier/plan comparisons, state rights, local care, enrollment, assistance and FAQs. Source requirements: regulator, CMS/Medicare/SSA, SHIP and issuer disclosures. Acceptance: factual review, state/county/national distinctions, no invented rates/rankings, correct metadata/canonical/schema, two tracked CTAs with upper after introduction within 30%, working links, build and desktop/mobile/live checks.
- EXISTING /medicare-supplement-plans/{same states}/: reciprocal hub links and narrow conflicting enrollment/counseling corrections. Preserve URLs and tracked CTA hooks. Acceptance: no stale under-65 denial claims in Montana/South Dakota, qualified underwriting guidance, source links and live backlinks. Older price/ranking claims remain a separate audit.
- EXISTING sitemap and CTA registry: add four hubs. Preserve shared branding, template and CMS gates.

## Self-checking loop

Research → draft → review → repair → static/source/link/preservation checks → preview build → desktop/mobile CTA checks → refresh main → publish → verify public output → save results.

## Evidence gaps

No personalized quotes or exhaustive county MA/PDP inventory. Carrier examples are not rankings. No traffic/ranking metrics or redirects. Assistance limits should be checked at application. Alaska CMS fact sheet does not list individual Advantage offerings; do not extrapolate to employer-sponsored coverage.

## Verified release

Initial release 51d525b5d4e998d1d33866d86769b3f6f8efe5a4 deployed as dpl_HUQEBVwwThmkKYjbjVgJDDpMN9Am. The live support check caught two old South Dakota FAQ deductible references; correction 148a27ac23ab1cc9614410e812bd71778fc01854 deployed as dpl_ELHUkQPjPkKm8NghSUVb437CDqSv. Both reached READY before sign-off.

All four hubs passed HTTP, exact metadata, self-canonical, WebPage/Breadcrumb/FAQ schema, visible FAQ parity, unique IDs and anchors, two tracked CTAs, introduction/30% placement, indexability, eight internal destinations, four reciprocal backlinks and sitemap checks. All four desktop upper and mobile closing CTA flows passed in preview; all four public upper CTAs opened and closed correctly. No leads submitted; analytics ingestion not tested. Targeted supporting-page regressions passed after repair.

- [alaska](https://www.medicarefaq.com/medicare-by-state/alaska/) — upper CTA at 15.4% of article words.
- [montana](https://www.medicarefaq.com/medicare-by-state/montana/) — upper CTA at 15.8% of article words.
- [north-dakota](https://www.medicarefaq.com/medicare-by-state/north-dakota/) — upper CTA at 15.7% of article words.
- [south-dakota](https://www.medicarefaq.com/medicare-by-state/south-dakota/) — upper CTA at 15.1% of article words.

## All-state completion check

All 50 state hub URLs returned HTTP 200 with self-canonical URLs and sitemap inclusion. Evidence: all-50-hubs-check.json. This completes the main-hub rollout; it does not mean every state has every possible supporting article or that historical supporting-page premium/ranking claims have been audited.

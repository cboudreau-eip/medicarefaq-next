# Eighth state hub batch

Selected December 4, 2026: Colorado, Indiana, Iowa, Kansas and South Carolina. Each has one existing Supplement guide in the saved inventory. Preflight confirmed five supporting URLs return 200 and five target hubs return 404. Selection uses available support and distinct state needs, not invented traffic or demand. Latest production baseline: 3f112a5.

| State | New target | Status |
| --- | --- | --- |
| Colorado | /medicare-by-state/colorado/ | Verified live |
| Indiana | /medicare-by-state/indiana/ | Verified live |
| Iowa | /medicare-by-state/iowa/ | Verified live |
| Kansas | /medicare-by-state/kansas/ | Verified live |
| South Carolina | /medicare-by-state/south-carolina/ | Verified live |

## Self-checking loop

Research → draft → factual and editorial review → link/CTA/metadata/schema checks → preview build → desktop/mobile/CTA review → repair failures → refetch main and preserve CMS changes → publish → public verification.

## Implementation tasks

- NEW: five hubs above. Educational starting pages using the Illinois SiteLayout and styling. Scope: coverage pathways, national/state/county distinctions, plan and carrier comparisons, local care scenarios, enrollment, financial help and FAQs. Sources: Medicare/SSA, state regulators and SHIP, statutes, public benefit agencies and carrier disclosures. Acceptance: sourced current state facts, no invented quotes/rankings, existing internal links, upper tracked CTA after coverage introduction within 30%, metadata/canonical/schema correctness, passing build and desktop/mobile/live checks.
- EXISTING: /medicare-supplement-plans/{colorado,indiana,iowa,kansas,south-carolina}/. Scope: reciprocal hub links and narrow corrections to state-rights guidance. Indiana birthday and under-65 rules; Colorado and Kansas protected enrollment; Iowa stale bill discussion; South Carolina pool route. Preserve URLs and tracked CTAs. Acceptance: no contradictory claims in corrected areas; visible FAQ/schema use the same data.
- EXISTING: sitemap and Guide CTA registry. Add five hubs preserving shared styling, CMS gates and unrelated CMS content; the template review date now uses each hub's saved date. Acceptance: production sitemap and tracked controls verified.

## Evidence gaps and follow-up

- No new supporting pages, redirects or consolidation. No local Plan G/N destination is assumed. Existing historical premiums/rankings remain a separate audit and are not reused as research evidence.
- Carrier examples are not a complete inventory or personalized recommendations. Humana disclosure names issuers but does not establish applicant-specific availability or pricing. Iowa guide premiums are effective December 1, 2026; recheck after rate updates.
- County scenarios are care-check examples, not verified plan availability tables. Current MA/PDP plan IDs, networks, drugs and prices require applicant and effective-year details.
- Indiana general SHIP page has conflicting older under-65 prose; use dedicated SEA 215 and July 2026 AskSHIP guidance. Iowa’s older disability page includes obsolete Advantage statements; the current PDF is preferred.
- Recheck state law, assistance criteria and carrier material before annual enrollment and after announced changes. Automated source fetch failures are recorded independently of reviewed primary-source text.

## Saved artifacts

Each state has a research brief, complete draft and source register. This folder stores inventory, preservation, source, preview and production checks.

## Verified release

Published commit 99dd178dc76a6e1906a25c6782525af33c380b57; production deployment dpl_51FVeRUzdspm8StbDpRUfGs5pDVN reached READY. Application commit 2555bad passed preview; the release added verification documentation only.

All five public pages passed HTTP, H1, exact title/description, self-canonical, WebPage/Breadcrumb/FAQ schema and visible FAQ parity, anchor/ID checks, two tracked Guide CTAs with the upper after the coverage introduction and within 30%, indexability, internal destinations, reciprocal Supplement backlinks and sitemap inclusion. Targeted supporting-page state-rule regressions passed.

- [colorado](https://www.medicarefaq.com/medicare-by-state/colorado/) — upper CTA at 15.9% of article words.
- [indiana](https://www.medicarefaq.com/medicare-by-state/indiana/) — upper CTA at 15.6% of article words.
- [iowa](https://www.medicarefaq.com/medicare-by-state/iowa/) — upper CTA at 15.7% of article words.
- [kansas](https://www.medicarefaq.com/medicare-by-state/kansas/) — upper CTA at 15.8% of article words.
- [south-carolina](https://www.medicarefaq.com/medicare-by-state/south-carolina/) — upper CTA at 16.0% of article words.

All five public upper Guide CTAs opened and closed the expected ZIP comparison dialog. No leads submitted; analytics ingestion not tested. Desktop/mobile preview scope and transient browser targeting retries are recorded in preview-review.md.

Rollout total: 41 states published including Illinois; 9 remain: Alaska, Arkansas, Maine, Montana, New Hampshire, North Dakota, Rhode Island, South Dakota and West Virginia.

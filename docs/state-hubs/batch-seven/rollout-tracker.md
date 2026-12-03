# Seventh state hub batch

Selected December 3, 2026: Hawaii, Massachusetts, Vermont, Wisconsin and Washington. Selection uses existing supporting content and distinctive state needs, not unmeasured search volume. Nine existing candidates returned HTTP 200; five new hub targets returned 404.

| State | Target | Status |
| --- | --- | --- |
| hawaii | /medicare-by-state/hawaii/ | Verified live |
| massachusetts | /medicare-by-state/massachusetts/ | Verified live |
| vermont | /medicare-by-state/vermont/ | Verified live |
| wisconsin | /medicare-by-state/wisconsin/ | Verified live |
| washington | /medicare-by-state/washington/ | Verified live |

## Self-checking loop

Research → author → factual review → draft, metadata, schema, link and CTA checks → preview build → desktop/mobile and CTA interactions → repair failures → refetch main and preserve CMS changes → publish → verify public pages. Failed gates remain unpublished.

## Implementation tasks and acceptance

- NEW: five hub URLs above. Educational state starting pages using the approved Illinois layout. Include coverage pathways, state/county/national distinctions, appropriate plan and carrier comparisons, care scenarios, enrollment, help paying and FAQs. Require Medicare, state regulators, SHIP and benefits agencies, plus dated carrier disclosures. Acceptance: sourced state facts, no invented quotes or rankings, working existing links, two tracked Guide CTAs with the upper one after coverage introduction and within 30%, correct metadata/canonical/schema, passing build and browser/live checks.
- EXISTING: five /medicare-supplement-plans/{state}/ guides. Add reciprocal hub links; correct narrow contradictory state-rule claims in Hawaii, Massachusetts, Vermont and Wisconsin. Preserve URLs and tracked controls. Verify FAQ content and schema share corrected data. Full historical premium/ranking audit is separate.
- EXISTING: /blog/hmsa-plan-termination-may-raise-costs-for-hawaii-seniors/. Add a hub backlink only; preserve other article text and all other blog records.
- EXISTING: sitemap and Guide CTA registry. Add five hubs; verify production entries and CTA controls. Preserve shared site template, CMS gates and unrelated changes.

## Evidence gaps and editorial follow-up

- Massachusetts and Wisconsin use their own Medigap benefits; no false Plan G equivalence. Massachusetts Prescription Advantage stopped accepting new applications after September 11, 2026; existing members may continue. Recheck program notices before future updates.
- Vermont application availability does not mean guaranteed acceptance. DFR distinguishes guaranteed-issue from medically underwritten applications. QMB/QI resource-test wording is program-specific.
- Hawaii Part B Medigap window applies regardless of age under HAR 16-12-6.2. Carrier filings are not proof of current sales. Hawaii SHIP’s HMSA notice requires plan-specific follow-up; no blanket recommendation.
- Washington B-through-N and A-to-A switching protections are distinct from switching from other coverage. Premera individual availability excludes Clark County.
- Legacy Massachusetts, Vermont and Wisconsin Medigap routes remain in place pending traffic/ranking evidence; no redirects. Hawaii and Washington have no legacy route in this inventory.
- Carrier examples are not complete market inventories or recommendations. County sections are care scenarios, not verified plan availability tables. Current plan-year networks, formularies and exact quotes require individual checks.
- Some state PDFs block automated retrieval. Primary-source indexed text was reviewed; fetch failures must not be reported as HTTP successes.

## Artifacts

Each state folder contains complete-draft.md, research-brief.md and sources.json. This batch folder stores inventory, checks and release evidence.

## Verified release

Published commit 630c83a454925ac8c8697d7215937762f8db6033; deployment dpl_6CPvq9xBomw2DasucUPkPf72BE6y reached READY. Application commit d20df18 passed preview; the release added verification documentation only.

All five public pages passed HTTP, H1, exact title/description, self-canonical, WebPage/Breadcrumb/FAQ schema and visible FAQ parity, anchor/ID checks, two tracked Guide CTAs with the upper after the coverage introduction and within 30%, indexability, internal destinations, reciprocal Supplement backlinks and sitemap inclusion. Targeted supporting-page state-rule regressions and the Hawaii article backlink passed.

- [hawaii](https://www.medicarefaq.com/medicare-by-state/hawaii/) — upper CTA at 16.2% of article words.
- [massachusetts](https://www.medicarefaq.com/medicare-by-state/massachusetts/) — upper CTA at 15.5% of article words.
- [vermont](https://www.medicarefaq.com/medicare-by-state/vermont/) — upper CTA at 15.7% of article words.
- [wisconsin](https://www.medicarefaq.com/medicare-by-state/wisconsin/) — upper CTA at 15.6% of article words.
- [washington](https://www.medicarefaq.com/medicare-by-state/washington/) — upper CTA at 16.2% of article words.

All five public upper Guide CTAs opened and closed the expected ZIP comparison dialog. No leads submitted; analytics ingestion not tested. Desktop/mobile preview scope and the transient first mobile dialog attempt are recorded in preview-review.md.

Rollout total: 36 states published including Illinois; 14 remain: Alaska, Arkansas, Colorado, Indiana, Iowa, Kansas, Maine, Montana, New Hampshire, North Dakota, Rhode Island, South Carolina, South Dakota and West Virginia.

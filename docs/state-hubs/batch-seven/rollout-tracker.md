# Seventh state hub batch

Selected December 3, 2026: Hawaii, Massachusetts, Vermont, Wisconsin and Washington. Selection uses existing supporting content and distinctive state needs, not unmeasured search volume. Nine existing candidates returned HTTP 200; five new hub targets returned 404.

| State | Target | Status |
| --- | --- | --- |
| hawaii | /medicare-by-state/hawaii/ | Draft; QA pending |
| massachusetts | /medicare-by-state/massachusetts/ | Draft; QA pending |
| vermont | /medicare-by-state/vermont/ | Draft; QA pending |
| wisconsin | /medicare-by-state/wisconsin/ | Draft; QA pending |
| washington | /medicare-by-state/washington/ | Draft; QA pending |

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

# Fourth state hub batch

Selected December 3, 2026: Minnesota, Utah, Connecticut, Delaware and Idaho. The saved inventory contains 725 sitemap URLs and 122 state-content candidates. Minnesota and Utah have three candidates each; Connecticut, Delaware and Idaho have two each. Selection prioritizes existing content depth and distinct state protections, not unmeasured traffic or keyword demand. All 12 candidates returned 200 and the five new hub targets returned 404; see inventory.json.

| State | New target | Research/draft | Preview | Live |
| --- | --- | --- | --- | --- |
| Minnesota | /medicare-by-state/minnesota/ | Saved | Passed | Published and verified |
| Utah | /medicare-by-state/utah/ | Saved | Passed | Published and verified |
| Connecticut | /medicare-by-state/connecticut/ | Saved | Passed | Published and verified |
| Delaware | /medicare-by-state/delaware/ | Saved | Passed | Published and verified |
| Idaho | /medicare-by-state/idaho/ | Saved | Passed | Published and verified |

## Self-checking loop

Research → draft → factual/editorial review → metadata/schema/link/CTA checks → preview build → desktop/mobile and CTA review → repair and recheck → fetch main and preserve CMS work → publish → verify live. Failed gates remain unpublished.

## Implementation tasks and acceptance

- Each target above: NEW non-blog educational hub. Purpose: coverage navigation with state rights, plan/carrier comparisons, local access, assistance, enrollment and FAQs. Scope: Illinois layout and shared site elements; state-specific authored content. Sources: statutes/regulators, Medicare, SSA, SHIP and benefits agencies; regulator/carrier evidence for named examples. Acceptance: dated citations, clear federal/state/local distinctions, no invented quotes or rankings, two tracked CTAs with upper after coverage introduction and within 30%, valid metadata/canonical/schema/links, passing build and desktop/mobile/live checks.
- EXISTING /medicare-supplement-plans/{state}/ for these five plus /medicare-supplement-plans/minnesota/plan-n/: reciprocal hub link only. Purpose: connect six supporting pages to their hubs. Source: current repository and live inventory. Acceptance: original content, URLs and tracked CTAs preserved; six working backlinks.
- EXISTING pages sitemap and Guide CTA registry: add five targets. Acceptance: each URL once; shared CSS/layout and CMS/admin gates unchanged.
- Each new hub links to national Advantage, Part D, enrollment and moving guides plus the state Supplement guide. Minnesota also links its existing Plan N comparison. Do not invent missing local G/N destinations.

## Factual review and corrections

- Minnesota uses Basic/Extended Basic and other state designs; replaced the national G/N table. New first-time rights apply at ages 65–70, with dated 2026/2027 surcharge conditions. Existing policy replacements are not automatically protected. Minnesota Aging Pathways is the current counseling name.
- Utah birthday protection stays with the same issuer. Existing Utah birthday and Virginia/Utah joint articles contain conflicting issuer/timing claims; excluded pending separate cleanup.
- Connecticut ongoing guaranteed access is policy-specific; do not promise Plan N year-round acceptance based on a general statement. Community rating does not freeze premiums. Federal Advantage/Part D enrollment timing remains separate. Directory rates mix 2026 and 2027 effective dates; no premiums copied.
- Delaware birthday and Advantage-transition rights differ. The state fact sheet has internally inconsistent pricing wording; legislative text confirms individual rating and pre-existing-condition limitations for the Advantage transition. Draft cites that text. Existing birthday article has conflicting window wording; excluded pending cleanup.
- Idaho birthday window begins on the birthday; community rating does not freeze rates. Existing birthday article needs precise timing/effective-date review before linking. Use regulator guidance directly.
- Minnesota/Connecticut legacy Medigap routes overlap. Preserve URLs; no consolidation without traffic/ranking evidence. Supporting guides are topical destinations, not sources for new factual claims. Existing duplicate brand titles and dated/ranking claims remain separate cleanup work.

## Evidence gaps and review triggers

No traffic/ranking data or complete county-level carrier inventory obtained. MA/PDP sections provide a comparison method, not fabricated local plan listings or price recommendations. Named Medigap examples are documented listings/products; quotes and acceptance require current verification. Recheck before annual enrollment, after state law changes and when agencies release new assistance limits. Each state directory contains the research brief, complete draft and source list. Batch reports retain preflight and release checks.

## Verified release

Published December 3, 2026. Production deployment dpl_BSBKUWc1gNfCZJJinNvJRZeJGpcL reached READY for release commit 63c6cf9. Live public checks passed for all five hubs: HTTP, titles, descriptions, self-canonicals, schema/visible FAQ parity, anchors, unique IDs, indexability, two tracked CTAs, upper CTA after introduction and within 30%, internal destinations, six reciprocal links and sitemap inclusion.

Guide dialogs opened and closed on all five live pages with the expected ZIP prompt; no lead data submitted. See production-checks.json and live-browser-checks.json. Shared Illinois template/CSS and global site elements unchanged. Six existing supporting routes received hub backlinks only; original content and CTAs preserved.

Minnesota Aging Pathways returned a bot-validation redirect to the standalone source checker but loaded correctly in the browser, confirming its name, free counseling and 800-333-2433 phone. Other source statuses and prepublication checks are saved. Preview HTTP access failure was resolved through authenticated rendered-browser checks; public production checks passed. Existing supporting-page editorial issues remain in the separate backlog above.

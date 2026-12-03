# Second state hub batch

Selected from the 725-URL sitemap inventory and 122 state-content candidates: Georgia (5), Michigan (4), Pennsylvania (4), Virginia (4), Maryland (3). Prioritize established supporting content and meaningful state differences; this is not a traffic or search-volume ranking. Target hubs returned 404; 20 supporting candidates were refreshed on December 3, 2026.

| State | Hub | Research/draft | Preview gates | Production |
| --- | --- | --- | --- | --- |
| Georgia | /medicare-by-state/georgia/ | Saved | Passed | Live and verified 19563c7 |
| Michigan | /medicare-by-state/michigan/ | Saved | Passed | Live and verified 19563c7 |
| Pennsylvania | /medicare-by-state/pennsylvania/ | Saved | Passed | Live and verified 19563c7 |
| Virginia | /medicare-by-state/virginia/ | Saved | Passed | Live and verified 19563c7 |
| Maryland | /medicare-by-state/maryland/ | Saved | Passed | Live and verified 19563c7 |

## Self-checking loop

Research → draft → factual and editorial review → metadata/schema/link/CTA checks → preview build → desktop/mobile and CTA interaction → repair/recheck failed gates → re-fetch main and review scoped diff → publish → verify live.

## Link plan

Each hub links to its existing state Supplement page and national Advantage, Part D, enrollment and moving guides. Georgia, Michigan and Pennsylvania also link to their G/N pages. Eleven existing Supplement/G/N pages receive reciprocal hub links without URL or CTA changes. Virginia and Maryland related cards use existing national guides instead of nonexistent G/N destinations. Legacy Medigap routes remain untouched pending traffic/ranking evidence.

## Review findings and backlog

- Existing Virginia birthday blog incorrectly permits equal-or-lesser benefits in its introduction and starts the window after the birthday; regulator specifies same benefits and start on birthday. Excluded from recommended hub links until corrected.
- Existing Maryland birthday blog conflicts on 30 versus 63 days, adds unsupported tenure/participation claims and refers to Oklahoma. Excluded pending full factual repair.
- Georgia options blog substantially overlaps broad state intent and incorrectly associates missing annual enrollment with automatic penalties. Preserve URL; assess traffic/rankings and revise scope before any consolidation.
- Existing Supplement/G/N titles repeat the brand suffix and some content contains dated rates, deductibles or unsubstantiated best/cheapest claims. Not reused as factual evidence; editorial cleanup remains separate.
- Carrier examples are sourced product/directory comparisons, not exhaustive county inventories or personalized quotes. Michigan directory dates are mixed, explicitly disclosed.
- No traffic/ranking evidence obtained; no redirects. No fabricated plan prices, ratings, volumes or availability claims.

## Implementation acceptance

New five hub routes: unique state research and comparative guidance; primary sources; approved Illinois styling; tracked upper CTA after coverage introduction and within first 30%; valid canonical/title/description and visible FAQ schema; correct internal destinations and reciprocal links; build, desktop/mobile, CTA and live checks. Existing eleven support routes: only backlink addition, preserve content/CTAs/URL. Shared component: optional related cards and phone notes, defaults unchanged for earlier hubs. Sitemap and CTA registry: register all five.

## Completion evidence

Production deployment dpl_HrP1xLnSbxFe5nm6hYbegqW97t4J reached READY at commit 19563c7, preserving CMS edit 82c192d. All five public URLs returned HTTP 200 and passed metadata, canonical, schema/visible FAQ parity, unique IDs, anchors, CTA position/count and indexability checks. Fifteen linked destinations returned HTTP 200; all eleven reciprocal links and all five sitemap entries passed. See production-checks.json. Live browser checks opened and closed the upper CTA ZIP dialog on each hub; no lead was submitted. Desktop/mobile preview evidence is recorded in prepublication-review.md.

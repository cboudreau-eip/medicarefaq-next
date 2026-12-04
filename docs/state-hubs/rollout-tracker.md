# Five-state hub rollout

Authorized: create and publish Florida, Texas, California, New York and Ohio without routine approvals. Checked December 3, 2026.

| State | Research/draft | Automated checks | Visual/CTA | Build | Production |
| --- | --- | --- | --- | --- | --- |
| Florida | Saved | Passed | Passed | READY | [Live and verified](https://www.medicarefaq.com/medicare-by-state/florida/) |
| Texas | Saved | Passed | Passed | READY | [Live and verified](https://www.medicarefaq.com/medicare-by-state/texas/) |
| California | Saved | Passed | Passed | READY | [Live and verified](https://www.medicarefaq.com/medicare-by-state/california/) |
| New York | Saved | Passed | Passed | READY | [Live and verified](https://www.medicarefaq.com/medicare-by-state/new-york/) |
| Ohio | Saved | Passed | Passed | READY | [Live and verified](https://www.medicarefaq.com/medicare-by-state/ohio/) |

Production release: 9a474afffc2e2a8550f1644be4914c178b93f5bf, Vercel dpl_5UnUVPtT152QoUFN1XJR71fzxXL3 (READY). Public verification: production-checks.json — all five page checks passed, 19 internal destinations HTTP 200, 15 reciprocal links present, sitemap contains all five hubs. Live browser independently opened every hub and successfully opened/closed its upper Guide CTA. No leads submitted. Research, complete drafts and source registers are in each state folder; detailed prepublication review is saved alongside this tracker.

## Loop

Research → draft → factual/editorial checks → technical/link checks → desktop/mobile/CTA review → repair failures → recheck → production release → verify live. Failed gates remain unpublished. Re-fetch main before release and preserve CMS changes.

## Inventory and evidence gaps

All site sitemaps audited: 725 URLs, 122 state candidates. Full raw inventory is saved in output/state-hub-rollout outside this repo. Five selected state targets returned 404. Each has existing Supplement, G and N guides plus overlapping legacy Medigap content. No traffic/ranking data obtained; no consolidation recommended. Some legacy guides contain dated deductibles and unsupported best/cheapest claims; do not copy these into hubs. Existing links are topical references, not validation of all legacy claims. Plan-specific MA/PDP prices require current plan-year/county evidence; hubs provide structured comparison instructions rather than inventing prices.

## Sixth batch completed — December 3, 2026

Alabama, Mississippi, Nebraska, New Mexico and Wyoming are live and verified. See [sixth-batch tracker](batch-six/rollout-tracker.md) for research, checks and release evidence. Total: 31 state hubs including Illinois; 19 states remain.

## Seventh batch completed — December 3, 2026

Hawaii, Massachusetts, Vermont, Wisconsin and Washington are live and verified. See [seventh-batch tracker](batch-seven/rollout-tracker.md) for research, QA and release evidence. Total: 36 state hubs including Illinois; 14 remain.

## Eighth batch completed — December 4, 2026

Colorado, Indiana, Iowa, Kansas and South Carolina are live and verified. See [eighth-batch tracker](batch-eight/rollout-tracker.md) for research, QA and release evidence. Total: 41 state hubs including Illinois; 9 remain.

## Ninth batch completed — December 4, 2026

Arkansas, Maine, New Hampshire, Rhode Island and West Virginia are live and verified. See [ninth-batch tracker](batch-nine/rollout-tracker.md) for research, QA and release evidence. Total: 46 state hubs including Illinois; 4 remain: Alaska, Montana, North Dakota and South Dakota.

## Final batch completed — December 4, 2026

Alaska, Montana, North Dakota and South Dakota are live and verified. All 50 main state hubs are published; none remain. All 50 public URLs returned HTTP 200 with self-canonicals and sitemap entries. See [final-batch tracker](batch-ten/rollout-tracker.md). Supporting-page expansion and legacy price/ranking review are separate work.

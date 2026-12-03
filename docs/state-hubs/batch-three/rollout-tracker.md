# Third state hub batch

Selected December 3, 2026 from the 725-URL sitemap inventory and 122 state-content candidates. North Carolina, Kentucky, Louisiana, Oregon and Oklahoma each have three existing supporting candidates. Selection prioritizes supporting-content depth and useful contrasts in Medigap protections, not unmeasured traffic or keyword demand. Minnesota also has three candidates but its distinct Medigap standardization merits a separate research pass. Utah remains another three-candidate option.

All 15 selected supporting candidates returned 200; all five proposed hubs returned 404. See inventory.json for titles, headings and existing CTA counts.

| State | New target | Research/draft | Preview | Live |
| --- | --- | --- | --- | --- |
| North Carolina | /medicare-by-state/north-carolina/ | Saved | Passed | Published and verified |
| Kentucky | /medicare-by-state/kentucky/ | Saved | Passed | Published and verified |
| Louisiana | /medicare-by-state/louisiana/ | Saved | Passed | Published and verified |
| Oregon | /medicare-by-state/oregon/ | Saved | Passed | Published and verified |
| Oklahoma | /medicare-by-state/oklahoma/ | Saved | Passed | Published and verified |

## Self-checking loop

Research → draft → factual/editorial review → metadata/schema/internal-link/CTA checks → preview build → desktop/mobile and CTA interaction → repair failed checks → refetch main and preserve CMS changes → publish → verify live.

## Link plan and implementation tasks

- Each new target above is a non-blog educational hub using the Illinois template. Scope: coverage pathways, state rights, plan/carrier comparisons, local care checks, assistance, enrollment and FAQs. Source requirements: regulator/statute for state rights, official SHIP/benefits agency, Medicare/SSA, and regulator/carrier evidence for named examples. Acceptance: checked sources; clear federal/state/local distinctions; no invented rates/rankings; correct layout; upper tracked CTA after coverage introduction and within 30%; valid metadata/canonical/visible FAQ schema; working links, build, desktop/mobile and live checks.
- Existing /medicare-supplement-plans/{state}/ for these five: add reciprocal hub link only. North Carolina /plan-g/ and /plan-n/ also receive hub backlinks. Acceptance: seven links present, original URLs/content/tracked CTAs preserved.
- New hubs link to those state guides and national Advantage, Part D, enrollment and moving guidance. Kentucky/Louisiana/Oregon/Oklahoma use national related cards because local G/N pages are absent.
- Register five new URLs in the pages sitemap and Guide CTA registry. Preserve shared template, existing hub pages, CMS/admin and global navigation.

## Review findings and evidence gaps

- Kentucky birthday blog conflicts on 60 days versus three months and incorrectly permits any equal-or-lesser letter. Exclude until corrected to the state same-plan rule.
- Louisiana birthday blog incorrectly permits any carrier and conflicts on window length; current statute is 63 days beginning birthday with the same issuer or an authorized affiliate. Exclude pending correction.
- Oklahoma birthday blog conflicts on 60 versus 31 days and omits important coverage-history conditions. Exclude pending correction.
- Oregon birthday blog's main timing matches the regulator, but detailed policy conditions need a separate full review before recommending it from this hub. Use regulator guidance directly for now.
- Existing state Supplement titles repeat the brand suffix; some supporting content contains dated figures and unsupported ranking claims. These are topical destinations, not factual sources for new hubs. Backlog factual/SEO cleanup; do not copy figures.
- Legacy /medigap-by-state/{state}-medigap-plans/ routes overlap. Preserve all URLs pending traffic/ranking evidence; no redirects or consolidation.
- No traffic/ranking or complete county/carrier inventory acquired. Named Medigap examples are verified product/directory comparisons, not recommendations. MA/PDP sections teach exact-plan comparisons without invented local prices or availability.
- Humana issuer disclosure is dated October 15, 2025, checked December 3, 2026; ask for current issuer confirmation. Oregon directory has mixed effective dates; sample premiums are not reproduced.

## Saved artifacts

Each state directory contains research-brief.md, complete-draft.md and sources.json. This batch directory stores inventory and check reports. Failed gates must be repaired and rechecked before publication.

## Verified release

Published December 3, 2026. Production deployment dpl_CQRPqZQUVmq69vuj39pR2agry6te reached READY for commit 014a342; Next.js build approximately 117 seconds. Live HTTP checks passed for all five hubs, titles, descriptions, self-canonicals, schema/visible FAQ parity, anchors, unique IDs, indexability, two tracked CTAs, upper CTA after introduction and within 30%, 11 internal destinations, seven reciprocal links and sitemap inclusion.

Guide dialogs opened and closed on all five live pages; no lead data submitted. See production-checks.json and live-browser-checks.json. Approved shared template/CSS unchanged. Only two added lines (backlink import/component) in each of the seven supporting routes; existing content and tracked CTAs preserved.

Both Louisiana agency URLs loaded in Chrome despite automated-client 403 responses. No unresolved release gate. Legacy supporting-page factual/SEO issues remain in the separate backlog above.

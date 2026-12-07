# Twentieth supporting batch — editorial self-review

Reviewed December 7, 2026. Selected Arizona, Colorado, Maryland, Delaware and Vermont Help Paying Medicare Costs pages from the current gap matrix. Each has existing Part D coverage and no dedicated H page. Selection is based on reader needs and missing coverage, not invented demand metrics.

## Checks and corrections before publication

- Duplicate review: all seven sitemap endpoints (index plus six children), 871 URLs and 23 relevant state pages, plus repository content search. Existing URLs and overlapping national/Medigap scope retained.
- Arizona: distinguish MSP-only from full AHCCCS eligibility and plan enrollment. Avoid unsupported claims about an asset test. State DES counseling page was readable through web research but returned an automated/browser challenge during link QA; the new page uses the accessible CMS SHIP directory instead. Existing hub content is preserved.
- Colorado: county guidance describes statewide benefits. Do not give Douglas County's address to all residents or imply county-specific eligibility. HCPF FAQ returned 403; use live government county guidance and the state application-assistance map. Premium deduction timing is an administrative caution, not an exact promise.
- Maryland: separate MSP and SPDAP applications. The SPDAP packet has an awkwardly worded eligibility bullet, but repeated exclusion instructions clearly reject full Extra Help recipients and Medicaid-eligible applicants. Use that clear instruction. The subsidy web page explicitly labels $100 as 2027; do not treat its legacy coverage-gap wording as a current Part D benefit. No plan counts or premiums extrapolated across counties.
- Delaware: the old linked /services/qmb/ destination failed; use the current /home/qmb/ page. Asset statement limited to QMB where explicitly documented. Preserve DPAP's alternative high-drug-cost pathway, insurance restriction and Medicare coordination deadlines.
- Vermont: national overview is explicitly labeled national; state section explains SLMB termination, expanded income standards and household rule. The official 2026 dollar table has an apparent inconsistency at the couple QMB/QI boundary. Omit dollar thresholds rather than silently correcting the source; use stated percentages and direct readers to agency determination. No-resource rule applies to QMB/QI, not QDWI. VPharm does not replace Part D.
- All five: guidance distinguishes national benefits, state eligibility, local case assistance and plan service areas. Carrier comparisons use the same medicines, providers and confirmed assistance; no unsupported carrier rankings. CTA follows the complete opening section and is explicitly an optional insurance comparison, not an assistance application.

## Preservation and acceptance

Automated comparison checks ensure original hub sections, related cards, Supplement text and Part D content are unchanged except for reciprocal links. Shared branding, layout and CTA tracking are reused. No redirects, CMS gates or shared UI changes.

Publication requires successful source-link checks, static/preservation checks, exact-commit preview build, rendered-page metadata/canonical/schema/FAQ/link/sitemap checks and desktop/mobile CTA checks. Public verification and inventory updates follow the production deployment. Evidence is saved in this folder; no failed check is represented as passed.

## Ongoing evidence gaps

2027 assistance income thresholds must be checked when issued. Vermont's couple-dollar chart requires agency clarification before numerical reproduction. Neither keyword demand nor traffic data was used. Review assistance and carrier coordination at annual program updates.

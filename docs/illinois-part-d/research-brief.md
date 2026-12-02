# Illinois Part D research brief

Research date: December 2, 2026. Target: /medicare-part-d/illinois/. New evergreen non-blog supporting guide. User authorized publishing.

## Purpose and intent

Help Illinois residents with Original Medicare compare stand-alone prescription plans using plan documents, total cost, formulary restrictions and practical pharmacy access. Connect to the Illinois hub; do not duplicate its broad coverage overview or build a transactional comparison engine. No search-volume or ranking claims.

## Evidence

CMS CY2027_Landscape_202609.csv, downloaded from https://www.cms.gov/files/zip/cy2027-landscape-202609.zip, filtered to State Territory Abbreviation=IL and Contract Category Type=PDP. Ten rows, all counties, ten unique contract-plan IDs, no sanctioned plans. Use Part D Total Premium (not Basic Premium), Annual Part D Deductible Amount and marketing organization. Original extract retained locally in output/illinois-part-d-research/illinois-plans.json.

Wellcare Summary of Benefits: https://www.wellcare.com/-/media/pdfs/pdp-2027/sb/s4802_2027_na_sb_pdp_7017529eng_m.ashx (page 14, Illinois rows; visually checked). Humana Basic Rx: https://assets.humana.com/is/content/humana/S5884107000SB27pdf (page 4, visually checked; page 1 confirms Illinois and S5884-107). These independently agree with the CMS premiums and deductibles for the highlighted plans. The Wellcare introductory text contains an imprecise threshold description; use Medicare.gov for national out-of-pocket counting rules.

- landscape: https://www.cms.gov/files/zip/cy2027-landscape-202609.zip
- wellcare: https://www.wellcare.com/-/media/pdfs/pdp-2027/sb/s4802_2027_na_sb_pdp_7017529eng_m.ashx
- humana: https://assets.humana.com/is/content/humana/S5884107000SB27pdf
- costs: https://www.medicare.gov/health-drug-plans/part-d/basics/costs
- basics: https://www.medicare.gov/health-drug-plans/part-d/basics
- rules: https://www.medicare.gov/health-drug-plans/part-d/what-drug-plans-cover/plan-rules
- help: https://www.medicare.gov/basics/costs/help/drug-costs
- ship: https://ilaging.illinois.gov/ship/shipmedicaredrug.html
- enroll: https://www.medicare.gov/health-drug-plans/open-enrollment
- payment: https://www.medicare.gov/prescription-payment-plan

## Comparisons and limits

The full dated inventory is descriptive, sorted by premium, not ranked by suitability. Highlighted carriers were selected to demonstrate deductible exemptions and tier-label differences, not superiority. No current formulary assignment, named pharmacy status or named-medication quote was verified. The generic example explicitly assumes three Tier 1 drugs, 12 monthly fills and a $10 negotiated price per drug under Humana: 3*12*10=360; 12*6.30+360=435.60; Wellcare premium 12*5.30=63.60 with assumed Tier 1 preferred retail copays of zero. High-spending illustration: 2400+63.60=2463.60; 2400+75.60=2475.60. These are budgeting illustrations, never Plan Finder observations.

## Internal links

Outbound: Illinois hub, Medigap/G/N, Advantage, birthday rule; national Part D cost, formulary, appeals and enrollment pages. Inbound: one contextual link in hub Part D section and one related-guide card using existing styling; one related link in shared Illinois Medigap references and one contextual link from Advantage. All existing URLs and CTAs remain unchanged.

## Implementation and acceptance

New page at /medicare-part-d/illinois/: reuse SiteLayout and approved Illinois CSS; one H1, canonical, readable mobile tables, dated sources, coherent FAQs and matching schema. Insert registered ArticleGuideCta after the full How Part D fits your Illinois Medicare coverage section with part-d variant and unchanged shared tracking implementation. Add sitemap entry. Existing hub and supporting changes limited to relevant internal links. Verify content arithmetic, 10 source rows, no duplicate route, working internal links and anchors, CTA within first 30%, correct modal, successful preview/production builds, HTTP 200 and indexable canonical on live site.

## Refresh requirements

Recheck carrier documents and CMS landscape before each plan year; recheck links and any corrections promptly. New named-drug/pharmacy examples require dated reproducible Plan Finder research including ZIP, drug form/strength/quantity, supply, pharmacy branch and assistance status. No analytics demand evidence was used.

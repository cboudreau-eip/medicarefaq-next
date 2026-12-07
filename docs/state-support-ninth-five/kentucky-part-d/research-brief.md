# Medicare Part D Plans in Kentucky: Compare 2027 Coverage — research brief

Target: /medicare-part-d/kentucky/ (new). Selected from the updated inventory's D recommendations.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. Kentucky has eight stand-alone options in this snapshot. Wellcare Classic is $8.30 per month, versus $5.30 for Value Script, while both list a $700 annual deductible. The full-year premium difference is only $36, so even modest differences in drug-tier costs or pharmacy pricing can matter more than that premium gap.

Distinct local scenario: Illustrative Kentucky check: a Louisville resident who also uses a pharmacy across the river in southern Indiana should compare both locations under the same exact plan. Kentucky and Indiana share a PDP region, but that does not make all pharmacies preferred or eliminate differences in refill prices. Someone in eastern Kentucky should separately check the distance to each available preferred pharmacy.

Duplicate audit: all seven sitemap endpoints, 816 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, state hub and birthday-rule pages retain their broader purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

Data method: filter November 2026 CMS landscape to Contract Year 2027, Contract Category Type PDP and exact state. Verify unique Contract Plan Segment ID, All Counties and no sanctions. 8 entries; preserve leading zeros. Read Part D Total Premium and Annual Part D Deductible Amount, not LIS-adjusted premium. Premium arithmetic is 12 months; never double-count deductible in annual drug estimate. Raw filtered rows saved here; source version and SHA-256 in ../data-validation.json. Humana summary checked for exact ID/year/state and tier deductible.

Implementation: approved Part D template and Illinois shared styling, existing global header/footer. Tracked Part D CTA after complete introductory coverage section; reciprocal hub and Supplement links; preserve existing CTA hooks and URLs.

Acceptance: verified state data and sources; no Florida residue or invented pharmacy availability; canonical, title, description, WebPage/Breadcrumb/FAQ schema and FAQ parity; HTTP/internal links/sitemap; CTA first 30% and opens/closes; desktop/mobile/table checks. No rankings or personalized recommendation.

Sources:
- [CMS plan landscape](https://www.cms.gov/medicare/coverage/prescription-drug-coverage)
- [November 2026 source ZIP](https://www.cms.gov/files/zip/cy2027-landscape-202611.zip)
- [2027 benefit parameters](https://www.cms.gov/files/document/2027-announcement.pdf)
- [Drug coverage choices](https://www.medicare.gov/health-drug-plans/part-d/basics/choose-coverage)
- [Enrollment](https://www.medicare.gov/sign-up-change-plans/joining-a-health-or-drug-plan)
- [Special Enrollment Periods](https://www.medicare.gov/sign-up-change-plans/joining-a-health-or-drug-plan/special-circumstances-special-enrollment-periods)
- [Extra Help](https://www.ssa.gov/medicare/part-d-extra-help)
- [Payment Plan](https://www.medicare.gov/prescription-payment-plan)
- [Humana Value Rx Kentucky 2027 benefits](https://assets.humana.com/is/content/humana/S5884194000SB27pdf)
- [Kentucky SHIP](https://www.chfs.ky.gov/agencies/dail/dql/Pages/ship.aspx)

# Medicare Part D Plans in Minnesota: Compare 2027 Coverage — research brief

Target: /medicare-part-d/minnesota/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. Minnesota includes MedicareBlue Rx Standard alongside Wellcare, HealthSpring, Humana and UnitedHealthcare options. MedicareBlue Rx Standard lists a $179.10 monthly premium and $700 deductible; Humana Premier lists $123.00 and $350. Compare formulary and pharmacy costs before drawing a conclusion from either figure.

Distinct local scenario: A Duluth resident who fills prescriptions near home and during visits to the Twin Cities should compare both pharmacy addresses. Someone spending time across the Wisconsin border should also check the out-of-state pharmacy in the same plan directory.

Duplicate audit: all seven sitemap endpoints, 846 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, changing-coverage and state hub pages retain their broader purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

Data method: filter November 2026 CMS landscape to Contract Year 2027, Contract Category Type PDP and exact state. Verify unique Contract Plan Segment ID, All Counties and no sanctions. 9 entries; preserve leading zeros. Read Part D Total Premium and Annual Part D Deductible Amount, not LIS-adjusted premium. Premium arithmetic is 12 months; never double-count deductible in annual drug estimate. Raw filtered rows saved here; source version and SHA-256 in ../data-validation.json. Humana summary checked for exact ID/year/state and tier deductible.

Implementation: approved Part D template and Illinois shared styling, existing global header/footer. Tracked Part D CTA after complete introductory coverage section; reciprocal hub and Supplement links; preserve existing CTA hooks and URLs.

Acceptance: verified state data and sources; no incorrect template state references or invented pharmacy availability; canonical, title, description, WebPage/Breadcrumb/FAQ schema and FAQ parity; HTTP/internal links/sitemap; CTA first 30% and opens/closes; desktop/mobile/table checks. No rankings or personalized recommendation.

Sources:
- [CMS plan landscape](https://www.cms.gov/medicare/coverage/prescription-drug-coverage)
- [November 2026 source ZIP](https://www.cms.gov/files/zip/cy2027-landscape-202611.zip)
- [2027 benefit parameters](https://www.cms.gov/files/document/2027-announcement.pdf)
- [Drug coverage choices](https://www.medicare.gov/health-drug-plans/part-d/basics/choose-coverage)
- [Enrollment](https://www.medicare.gov/sign-up-change-plans/joining-a-health-or-drug-plan)
- [Special Enrollment Periods](https://www.medicare.gov/sign-up-change-plans/joining-a-health-or-drug-plan/special-circumstances-special-enrollment-periods)
- [Extra Help](https://www.ssa.gov/medicare/part-d-extra-help)
- [Payment Plan](https://www.medicare.gov/prescription-payment-plan)
- [Humana Value Rx Minnesota 2027 benefits](https://assets.humana.com/is/content/humana/S5884204000SB27pdf)
- [Minnesota Aging Pathways](https://mn.gov/board-on-aging/direct-services/aging-pathways/)

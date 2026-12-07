# Medicare Part D Plans in South Dakota: Compare 2027 Coverage — research brief

Target: /medicare-part-d/south-dakota/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. South Dakota shares the Upper Midwest and Northern Plains PDP region. UHC Saver lists $10.30 per month with a $700 deductible, while UHC Preferred lists $222.90 and $300. Wellcare, HealthSpring, Humana and MedicareBlue Rx add alternatives. Products from the same carrier still need separate formulary and pharmacy comparisons.

Distinct local scenario: A Sioux Falls resident may fill prescriptions during care in Minnesota or Iowa, while a western South Dakota resident may travel to Rapid City or Wyoming. Compare the pharmacies that are realistically reachable and check a backup refill option. Mail order and retail pharmacies may have different prices and supply rules.

Duplicate audit: all seven sitemap endpoints, 856 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, under-65, state hub pages retain their broader purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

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
- [Humana Value Rx South Dakota 2027 benefits](https://assets.humana.com/is/content/humana/S5884204000SB27pdf)
- [South Dakota SHIINE](https://www.shiphelp.org/ships/south-dakota/)

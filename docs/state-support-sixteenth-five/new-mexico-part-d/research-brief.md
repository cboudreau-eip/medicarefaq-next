# Medicare Part D Plans in New Mexico: Compare 2027 Coverage — research brief

Target: /medicare-part-d/new-mexico/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. New Mexico includes both HealthSpring Assurance Rx at $9.30 per month and Extra Rx at $103.80, each with a $700 deductible. SilverScript Choice, Wellcare, Humana and UnitedHealthcare add other choices. Two products from the same carrier can differ substantially in formulary and pharmacy costs.

Distinct local scenario: A Las Cruces resident who fills prescriptions near home and while visiting an El Paso specialist should compare both pharmacy addresses. A resident of a smaller community should include the pharmacy they can reliably reach, not just an advertised chain in Albuquerque.

Duplicate audit: all seven sitemap endpoints, 851 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, under-65, changing-coverage and state hub pages retain their broader purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

Data method: filter November 2026 CMS landscape to Contract Year 2027, Contract Category Type PDP and exact state. Verify unique Contract Plan Segment ID, All Counties and no sanctions. 10 entries; preserve leading zeros. Read Part D Total Premium and Annual Part D Deductible Amount, not LIS-adjusted premium. Premium arithmetic is 12 months; never double-count deductible in annual drug estimate. Raw filtered rows saved here; source version and SHA-256 in ../data-validation.json. Humana summary checked for exact ID/year/state and tier deductible.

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
- [Humana Value Rx New Mexico 2027 benefits](https://assets.humana.com/is/content/humana/S5884205000SB27pdf)
- [New Mexico SHIP](https://www.aging.nm.gov/consumer-and-elder-rights/medicare/)
- [New Mexico ALTSD: prescription drug assistance](https://www.aging.nm.gov/consumer-and-elder-rights/prescription-drug-assistance/)

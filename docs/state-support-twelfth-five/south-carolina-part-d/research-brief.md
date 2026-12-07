# Medicare Part D Plans in South Carolina: Compare 2027 Coverage — research brief

Target: /medicare-part-d/south-carolina/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. South Carolina has eight stand-alone choices in this snapshot. AARP Medicare Rx Preferred from UHC lists a $234.20 monthly premium and $300 deductible; its Saver counterpart lists $235.30 and $700. Preferred is slightly lower in premium here, but that does not establish better coverage for your medicines. Product names such as Saver and Preferred are not substitutes for a prescription-specific annual comparison.

Distinct local scenario: Illustrative South Carolina check: a Rock Hill resident who uses a pharmacy near a Charlotte specialist should enter the South Carolina home address and the exact North Carolina pharmacy. The two states have different PDP regions. A coastal resident who spends part of the year inland should also compare refill locations and confirm an accessible backup pharmacy before a disruption.

Duplicate audit: all seven sitemap endpoints, 831 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, state hub and cost-help pages retain their distinct purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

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
- [Humana Value Rx South Carolina 2027 benefits](https://assets.humana.com/is/content/humana/S5884188000SB27pdf)
- [South Carolina SHIP / I-CARE](https://aging.sc.gov/programs-initiatives/medicare-and-medicare-fraud)

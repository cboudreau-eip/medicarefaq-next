# Medicare Part D Plans in Vermont: Compare 2027 Coverage — research brief

Target: /medicare-part-d/vermont/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. Vermont has ten stand-alone choices in this snapshot. Blue MedicareRx Premier lists no annual drug deductible but a $284.70 monthly premium; Value Plus lists $25.50 and a $700 deductible. Premier adds $3,110.40 in annual premiums before considering prescription costs. If you qualify for VPharm or Extra Help, ask for the comparison after assistance rather than treating these published premiums as your personal bill. Sharing plan IDs with other New England states does not make their assistance programs available to Vermont residents.

Distinct local scenario: Illustrative Vermont check: a White River Junction resident who uses a New Hampshire pharmacy should enter the Vermont home address and add that exact pharmacy. Vermont shares its PDP region with Connecticut, Massachusetts and Rhode Island, not New Hampshire. A Bennington resident using a New York pharmacy should make the same location-specific check. Regional plan eligibility and out-of-state pharmacy pricing are separate questions.

Duplicate audit: all seven sitemap endpoints, 836 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, state hub, cost-help and changing-coverage pages retain their broader purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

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
- [Humana Value Rx Vermont 2027 benefits](https://assets.humana.com/is/content/humana/S5884182000SB27pdf)
- [Vermont SHIP](https://ddsd.vermont.gov/get-help/information-referral-assistance)
- [Vermont prescription assistance and VPharm](https://dvha.vermont.gov/members/prescription-assistance)

Scope of reciprocal links: existing state hub and Supplement guide, plus changing-coverage guide. Preserve all existing text and CTA hooks.

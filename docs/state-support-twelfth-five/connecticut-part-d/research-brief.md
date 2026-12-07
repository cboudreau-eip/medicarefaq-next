# Medicare Part D Plans in Connecticut: Compare 2027 Coverage — research brief

Target: /medicare-part-d/connecticut/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. Connecticut has ten stand-alone choices in this snapshot. Wellcare Value Script lists a $13.30 monthly premium and Wellcare Classic $21.30, both with $700 deductibles. Their premium difference is $96 over twelve months; different formularies or pharmacy pricing could outweigh it. The four-state PDP region does not mean Connecticut CHOICES counseling or state assistance eligibility is interchangeable with another state’s programs.

Distinct local scenario: Illustrative Connecticut check: a Stamford resident who fills prescriptions near a New York specialist should search using the Connecticut home address and add the New York pharmacy. Connecticut shares its PDP region with Massachusetts, Rhode Island and Vermont, not New York. A resident near the Rhode Island border still needs to verify the exact pharmacy’s pricing even when the plan ID is shared.

Duplicate audit: all seven sitemap endpoints, 831 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, state hub and cost-help pages retain their distinct purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

Data method: filter November 2026 CMS landscape to Contract Year 2027, Contract Category Type PDP and exact state. Verify unique Contract Plan Segment ID, All Counties and no sanctions. 10 entries; preserve leading zeros. Read Part D Total Premium and Annual Part D Deductible Amount, not LIS-adjusted premium. Premium arithmetic is 12 months; never double-count deductible in annual drug estimate. Raw filtered rows saved here; source version and SHA-256 in ../data-validation.json. Humana summary checked for exact ID/year/state and tier deductible.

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
- [Humana Value Rx Connecticut 2027 benefits](https://assets.humana.com/is/content/humana/S5884182000SB27pdf)
- [Connecticut CHOICES](https://portal.ct.gov/ads/programs-and-services/choices)

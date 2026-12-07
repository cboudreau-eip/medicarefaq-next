# Medicare Part D Plans in Maine: Compare 2027 Coverage — research brief

Target: /medicare-part-d/maine/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. Maine has eight stand-alone choices in this snapshot. Humana Basic Rx lists a $6.30 monthly premium, compared with $60.70 for Humana Value Rx and $169.20 for Humana Premier Rx. Their listed deductibles are $700, $687 and $350, respectively. Value costs $652.80 more in annual premiums than Basic; its tier-specific deductible treatment may matter for some medicines, so compare the same prescriptions before assuming that the product name or lower deductible means lower total spending.

Distinct local scenario: Illustrative Maine check: a Kittery resident using a Portsmouth pharmacy should compare both locations with the Maine home address. Maine and New Hampshire share this PDP region. For an Aroostook County or island address, ask the plan about reachable network pharmacies, mail-delivery timing and a backup supply arrangement. This is a practical access check, not an assumption that a particular pharmacy is preferred or delivery is available.

Duplicate audit: all seven sitemap endpoints, 836 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, state hub, cost-help and changing-coverage pages retain their broader purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

Data method: filter November 2026 CMS landscape to Contract Year 2027, Contract Category Type PDP and exact state. Verify unique Contract Plan Segment ID, All Counties and no sanctions. 8 entries; preserve leading zeros. Read Part D Total Premium and Annual Part D Deductible Amount, not LIS-adjusted premium. Premium arithmetic is 12 months; never double-count deductible in annual drug estimate. Raw filtered rows saved here; source version and SHA-256 in ../data-validation.json. Humana summary checked for exact ID/year/state and tier deductible.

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
- [Humana Value Rx Maine 2027 benefits](https://assets.humana.com/is/content/humana/S5884181000SB27pdf)
- [Maine SHIP](https://www3.maine.gov/dhhs/oads/get-support/older-adults-disabilities/older-adult-services/ship-medicare-assistance)
- [Maine DHHS: covered services and DEL](https://www3.maine.gov/dhhs/oms/mainecare-options/covered-services-benefits)

Scope of reciprocal links: existing state hub and Supplement guide, plus changing-coverage guide. Preserve all existing text and CTA hooks.

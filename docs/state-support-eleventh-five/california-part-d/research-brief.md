# Medicare Part D Plans in California: Compare 2027 Coverage — research brief

Target: /medicare-part-d/california/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. California has ten stand-alone choices in this snapshot, including Blue Shield Rx Plus and Blue Shield Rx Enhanced. Enhanced lists a $200 deductible instead of Plus’s $700, while its premium is $42.60 more per month, or $511.20 over a full year. That premium difference alone exceeds the $500 deductible difference, but neither number settles the comparison: covered drugs, tiers and pharmacy prices can still change total spending.

Distinct local scenario: Illustrative California check: a Sacramento resident who spends part of the year in Palm Springs should compare the exact pharmacies used in both locations. The statewide PDP list stays the same, but preferred pricing, delivery and access to a needed specialty drug may differ. A rural Northern California resident should include a reachable backup pharmacy when comparing mail delivery with retail pickup.

Duplicate audit: all seven sitemap endpoints, 826 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, state hub and supporting pages retain their distinct purposes; California’s birthday-rule article remains separate. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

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
- [Humana Value Rx California 2027 benefits](https://assets.humana.com/is/content/humana/S5884211000SB27pdf)
- [California HICAP](https://www.aging.ca.gov/programs_and_services/Medicare_Counseling/)

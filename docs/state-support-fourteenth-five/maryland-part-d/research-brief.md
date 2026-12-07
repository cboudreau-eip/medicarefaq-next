# Medicare Part D Plans in Maryland: Compare 2027 Coverage — research brief

Target: /medicare-part-d/maryland/ (new). Selected from the updated inventory's remaining D gaps after the original first-priority wave.

Reader need: compare stand-alone prescription plans alongside Original Medicare and Medigap, with actual state/region plan IDs, premiums and local pharmacy decisions. Maryland has nine stand-alone choices in this snapshot. Humana Basic Rx lists a $6.30 monthly premium and $700 deductible, compared with $36.60 and $687 for Humana Value Rx. Value adds $363.60 in annual premiums; its tier-specific deductible treatment may matter for particular medicines. HealthSpring Assurance Rx is also listed at $14.90 per month with a $700 deductible. Compare these published figures with the amount you would owe after any SPDAP, Extra Help or eligible retiree assistance.

Distinct local scenario: Illustrative Maryland check: a Montgomery County resident using a pharmacy in Washington, DC should enter the Maryland home address and both pharmacy locations. Maryland shares its PDP region with Delaware and DC, but not Virginia. An Eastern Shore resident using a Delaware pharmacy still needs to confirm preferred pricing for that exact location. A shared regional plan ID does not guarantee identical pharmacy costs or assistance eligibility.

Duplicate audit: all seven sitemap endpoints, 841 URLs, and relevant state pages checked December 7, 2026. No existing dedicated route. Existing Medigap, under-65, state hub and birthday-rule pages retain their broader purposes. No redirects or traffic/ranking assumptions. See ../duplicate-check.json.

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
- [Humana Value Rx Maryland 2027 benefits](https://assets.humana.com/is/content/humana/S5884184000SB27pdf)
- [Maryland SHIP](https://aging.maryland.gov/programs-and-services/medicare-support/state-health-insurance-assistance-program)
- [Maryland SPDAP application and coordination](https://marylandspdap.com/how-to-apply-2/)
- [Maryland state-retiree 2027 enrollment update](https://dbm.maryland.gov/benefits/Pages/Retirees.aspx)

Reciprocal links: existing state hub, Supplement guide and under-65 guide. Existing URLs, article content and CTA hooks preserved. Assistance eligibility is separate from plan availability.

# Batch 34 editorial review — December 11, 2026

## Selection and intent

Selected the remaining changing-coverage gaps for Maryland, Louisiana, Oklahoma, Virginia and Wisconsin. These have meaningful local transition differences. The pages coordinate Medigap applications with Advantage and Part D elections, compare benefits and carriers, and provide a practical change checklist. Existing state hubs orient readers; Supplement guides compare products; birthday articles cover a narrower replacement rule. No redirects or consolidation are proposed without traffic/ranking evidence.

The refreshed sitemap index and six children contain 943 unique URLs. The broad state-name audit also captured West Virginia matches for the substring Virginia; these are retained transparently in duplicate-check.json and are not treated as Virginia pages. Proposed routes were absent. Existing state pages and birthday articles were inspected. The new pages preserve Illinois's shared styling, SiteLayout, navigation/footer, and tracked Guide CTA after the complete introduction and before timing.

## State claim checks

- Maryland: regulator guidance includes the actual birthday and the following 30 days. Cross-carrier replacements must follow the benefit matrix, not premium order. Plan N cannot use this matrix to upgrade to G. Current §15-909 separately includes Medical Assistance loss conditions and the pre-2020 federal guaranteed-issue pathway. The draft preserves the Part B/assistance duration, later-of notice/termination date, evidence and 63-day requirements. It does not equate every Advantage SEP with Medigap guaranteed issue.
- Louisiana: current R.S. 22:1112 and Act 71 of 2023 checked. Birthday window is 63 calendar days, same issuer or authorized affiliate. Health-based protection requires equal/lower standardized benefits. Employer-coverage transition is separate; the draft distinguishes access to offers from protection for the federally specified plan letters. No unsupported universal-carrier or benefit-upgrade promise.
- Oklahoma: official FAQ and linked rule text checked. At least 60 days starting on birthday, day one included; no gap longer than 90 days condition does not extend that window. Employer-sponsored group exclusion and under-65 Plan A example retained. Historical 2023 launch example and outdated count of other states omitted. Application and effective dates distinguished. The FAQ's Advantage-trial wording is not used to narrow federal trial rights.
- Virginia: current §38.2-3611 and Bureau consumer PDF checked. Statute says birthday and at least 60 days thereafter, while consumer guidance calls it a 60-day period. Draft accurately identifies both, directs readers to the required notice and early submission, and avoids inventing an end date. Protection is same benefits, not equal/lower; innovative extras are excluded. Residency and notice requirements included.
- Wisconsin: 2026 OCI guide (revised April 2026), BOALTC eligibility page, Medicare.gov Wisconsin chart and OCI policy search checked. Basic policy/riders, SELECT, cost-sharing and high-deductible options compared without importing national plan-letter designs. Employer-cost trigger includes both more than 25% increase and payment exceeding the requested policy premium; example is explicitly invented arithmetic, not a quote. Trial-return and Medical Assistance loss conditions remain conditional. Part B deductible rider pre-2020 eligibility restriction retained.

## Federal and contact checks

Medicare.gov joining-plan, fall enrollment, SEP, changing-Medigap and benefit-chart pages read. State Medigap access does not create a federal Advantage/Part D election. Medicare dates and transition steps are separate from policy underwriting and approval. No carrier rankings, plan inventory or real price claims invented.

Maryland SHIP phone verified against CMS SHIP directory; Louisiana phone against LaSHIP; Oklahoma against OID MAP; Virginia phone against the current DARS page retrieved directly and Virginia.gov agency listing; Wisconsin against OCI/BOALTC. Virginia DARS page was not retrievable through the web tool but direct HTTP retrieval succeeded and its relevant text was inspected.

## Existing birthday articles: separate maintenance backlog

New pages do not link to the following articles pending correction. URLs and tracked CTAs remain unchanged in this batch:

- `/blog/maryland-medicare-supplement-birthday-rule/`: conflicts between birthday-month, 30-day and 63-day claims; unsupported 12-month tenure and optional-carrier assertions; Oklahoma reference in Maryland FAQ.
- `/blog/louisiana-birthday-rule/`: wrong 60-day/birthday-month and any-carrier claims, missing affiliate limitation, inaccurate standardized-benefit table.
- `/blog/oklahoma-birthday-rule/`: 31-day/birthday-month wording, optional-carrier and upgrade claims, January–March presented as general Medigap enrollment.
- `/blog/virginia-birthday-rule/`: start date shifted to day after birthday, same-benefit/equal-or-lesser inconsistency, inaccurate Plan A deductible row and stale future-effective wording.
- `/blog/virginia-utah-adopt-medigap-birthday-rules-expanding-consumer-choice/`: reviewed as another narrow announcement; recheck against current Virginia same-benefit guidance before adding links.

## Self-review improvements

Added distinct comparison tables, current-issuer versus affiliate distinctions, coverage-gap versus application-deadline distinctions, Wisconsin rider comparisons and concrete conditional examples. Removed research-process details from Oklahoma's public copy. Added reciprocal links from hub, Supplement and under-65 pages, with outgoing Part D and cost-help links. Static preservation checks confirm earlier content remains intact apart from these additions.

## Source retrieval and release gate

The source-link check tested 50 unique cited-source/article-destination URLs: 49 returned HTTP 200; LaSHIP returned HTTP 403 to direct Node fetching. Its official page and phone were read successfully via web retrieval. This is documented as a retrieval limitation, not a dead link or successful direct fetch. The JSON report retains the failure honestly.

Publish only after local rendered/visual checks and preview build pass. Verify all five production URLs, metadata, canonical, schema/FAQ parity, sitemap, reciprocal links, mobile layout, dialog behavior and tracking responses before closing inventory gaps. No lead forms submitted.

The first full local rendered-check run was interrupted by a host memory shortage while rendering the existing Wisconsin Supplement route. The preview build succeeded independently. Restarted the local server with a 2 GB Node heap and reran the complete rendered check; results are recorded in local-checks.json. This is a local resource issue, not a skipped gate. Local screenshots can include Next.js development badges and missing local service-configuration warnings; production branding and tracking are checked separately.

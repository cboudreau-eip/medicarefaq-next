# Five-state prepublication review — December 3, 2026

Content commit: 775a0f2b3b79963ff491db5eecf7d6096557d94d.
Vercel preview: dpl_9G8vqYYVFZzmxJiix8FGJmRhudoh — READY. Build log confirms successful compilation and type validation, followed by completed deployment.

## Factual and editorial check

Reviewed the five complete drafts against the linked primary sources. Florida disability/ESRD timing, Texas disability versus ALS/ESRD distinctions, California existing-policy birthday rule, New York year-round applications and waiting periods, and Ohio's dated under-65 market observation are explicitly distinguished. State directories are dated rather than presented as guaranteed 2027 offers. County rows are comparison scenarios; no unsupported plan premiums, availability, rankings, enrollment counts or traffic claims. All five distinguish federal, state and local differences and MA, Medigap and Part D. Named Medigap issuer comparisons and G/N benefit comparisons are included. No unverified MA/PDP price tables were invented.

## Rendered page checks

The local HTML checker returned true for every hub's HTTP status, unique H1, expected title and description, self canonical, WebPage/Breadcrumb/FAQ schema, visible FAQ/schema parity, unique IDs, anchors, two tracked CTAs, introductory CTA placement, no placeholders and no noindex. The local full link run later timed out compiling unrelated destination routes, so it was not recorded as a complete pass.

Repeated the relevant checks against the successful built preview through the browser: all five have unique titles/descriptions, production self canonicals, one H1, Organization/WebSite/WebPage/BreadcrumbList/FAQPage graph, two visible FAQ entries, unique IDs, valid anchors, two guide-cta buttons and the shared footer. All 15 existing Supplement/G/N destinations rendered with one reciprocal hub link each. All four national guide destinations rendered with their expected H1. Existing supporting-page titles still contain duplicate brand suffixes; broad legacy SEO/content cleanup is outside this main-hub batch.

## Desktop, mobile and CTA interaction

Inspected desktop hero/header/navigation and mobile comparison sections on every hub. Approved Illinois CSS is imported directly, and SiteLayout supplies the real brand/header/footer. No body overflow on any hub. Tables scroll inside their own regions. Desktop viewport approximately 1265×720; mobile override 390×844 (375px document area after scrollbar).

| State | Desktop CTA position | Mobile CTA position | Desktop/mobile upper modal | Layout |
| --- | --- | --- | --- | --- |
| Florida | 19.36% | 21.03% | Opens and closes | Pass |
| Texas | 19.18% | 21.44% | Opens and closes | Pass |
| California | 19.37% | 21.61% | Opens and closes | Pass |
| New York | 19.07% | 21.41% | Opens and closes | Pass |
| Ohio | 19.82% | 21.22% | Opens and closes | Pass |

Positions are button top divided by document height. All are below the complete coverage introduction and within the first 30%. ZIP field and disabled-until-input comparison button observed; no personal information entered or leads submitted. Ohio closing CTA also opened the shared dialog; subsequent observation confirmed it closed. Footer and lower CTA visually inspected. Viewport override reset after review.

## Failures and repairs in this loop

- Local preview startup initially failed under sandbox process restrictions; authorized escalated local start succeeded.
- Local development compilation and full-repository standalone TypeScript check stalled; stopped these task-owned processes. Successful Vercel build includes type validation.
- Browser/native helpers timed out. Retried and reset the sessions; browser access recovered. No visual check was waived.
- Unauthenticated command-line preview requests were redirected to Vercel's access page. The resulting preview-checks.json is an access-path diagnostic, not evidence of defects in hub content. Authenticated browser checks above supersede it for preview verification. Production verification will use the public canonical URLs.
- One browser locator used an unsupported heading-level filter; corrected to the actual h1 selector.

## Release gates

Research, editorial, layout, CTA, metadata/schema, internal destinations, reciprocal links and build passed. Re-fetch current main and review scoped diff before release. Verify production HTTP/metadata/schema/links/sitemap and live rendering after deployment. Do not claim published until that verification is saved.

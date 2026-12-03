# Preview review — December 3, 2026

Deployment dpl_CEqCotsqe9evAs2tmTNd6TestKR7, commit abbcc6e1522347fa7f4c904accafb22ce7278346, reached READY. Vercel Next.js build completed in approximately 125 seconds.

## Rendered checks

All five hubs were opened in the in-app browser. Each has one H1, the expected unique title and description, a production self-canonical, Organization/WebSite/WebPage/BreadcrumbList/FAQPage schema, matching visible FAQ answers, unique IDs, and two tracked Guide CTAs. Desktop document width and scroll width both 1265 pixels on all five.

The standalone HTTP preview report (preview-checks.json) is a failed access-path check: unauthenticated requests received Vercel's access page rather than hub HTML. Browser-rendered checks above replace that preview path; do not treat the raw report as a successful content test. No deployment-protection settings changed. Production must pass the public HTTP checker.

## Visual and interaction checks

- Inspected desktop Minnesota and Connecticut heroes and the shared header/logo/navigation; Delaware closing CTA and footer area.
- Inspected Minnesota mobile comparison table, Utah and Idaho mobile heroes, and desktop/mobile Guide dialogs. At a 390-pixel viewport, document width/scroll width were 375/375 for Minnesota, Connecticut, Delaware and Idaho. Minnesota's 580-pixel table scrolls within its region; keyboard ArrowRight produced scrollLeft 40.
- Upper Guide buttons opened the expected coverage dialog with ZIP prompt on all five hubs; dialogs closed. No lead submitted.
- Delaware closing Guide button opened the expected ZIP dialog after a site workbook overlay/transition initially interfered; settled-page recheck passed and dialog closed.
- Verified all six supporting-page backlinks in the preview browser: five state Supplement guides plus Minnesota Plan N.
- Reset temporary viewport override. Existing shared CSS and template unchanged.

## Scope and factual checks

Draft checks passed for all five; all source-link HTTP checks returned 200. Final diff contains only the five hubs, research/drafts/check reports, six reciprocal links, sitemap/CTA registration and checks adapted for Minnesota's policy structure. No newer main commits were present at the pre-release fetch. State-specific review findings and separate supporting-content backlog are recorded in rollout-tracker.md.

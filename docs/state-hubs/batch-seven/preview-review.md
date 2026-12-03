# Preview review — December 3, 2026

Application commit d20df18ac95273d7ee117f72d6d550206730d7e9. Deployment dpl_8VsbfBXzH64nxinzn1WqGmzUHd4B reached READY. Local TypeScript check also exited successfully. The first preview caught an obsolete table-note renderer with an unknown ReactNode type; it was removed and the build rerun successfully.

All five hubs were opened in the browser. Desktop width/scrollWidth were 1265/1265; mobile viewport override 390×844 produced 375/375 content widths on all five. No page-wide overflow. Massachusetts desktop and mobile benefit tables and Wisconsin mobile table were visually inspected. Both custom mobile tables were keyboard-scrollable: width 341, scrollWidth 580, scrollLeft changed to 40 after ArrowRight. The shared header, logo, navigation and footer use the existing SiteLayout.

All five desktop upper Guide CTAs and all five mobile closing CTAs opened the expected Explore Medicare Coverage Options ZIP dialog; closing left zero dialogs. The first Hawaii mobile attempt briefly returned a dialog that disappeared before closing; the settled retry passed. No forms submitted, and analytics ingestion was not tested. No global popup behavior was changed.

Browser DOM inspection confirmed all five unique titles and descriptions, one H1 each, production self-canonicals, WebPage/BreadcrumbList/FAQPage schema, visible FAQ parity and two tracked Guide CTAs each. Authenticated browser preview succeeded; the unauthenticated HTTP preview report is not an application QA result because it receives the deployment access page. Public HTTP checks will be run after release.

Source-link and preservation evidence is saved separately. All draft gates passed. Existing CMS change at 530296b was retained; origin/main was refetched before release with no new commits.

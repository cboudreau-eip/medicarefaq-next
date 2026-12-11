# Batch 34 completion — December 11, 2026

Published and live verified:

- [Changing Medicare Coverage in Maryland](https://www.medicarefaq.com/medicare-by-state/maryland/changing-medicare-coverage/)
- [Changing Medicare Coverage in Louisiana](https://www.medicarefaq.com/medicare-by-state/louisiana/changing-medicare-coverage/)
- [Changing Medicare Coverage in Oklahoma](https://www.medicarefaq.com/medicare-by-state/oklahoma/changing-medicare-coverage/)
- [Changing Medicare Coverage in Virginia](https://www.medicarefaq.com/medicare-by-state/virginia/changing-medicare-coverage/)
- [Changing Medicare Coverage in Wisconsin](https://www.medicarefaq.com/medicare-by-state/wisconsin/changing-medicare-coverage/)

Production deployment `dpl_67VjQ8kWmkqTPyVNRToTneeahJPH` reached READY at commit `6547b9ee76fb47ed01024122239a80587373a295`. Preview application commit `fca374252fe4ed6005eeb2aeab90f3b7e6ab8d13` passed its build; only QA documentation differs between those commits. Production was refreshed before publishing, with no intervening CMS commits.

All five pages passed live HTTP, one-H1, title, description, canonical, indexability, WebPage/BreadcrumbList/FAQPage schema, visible FAQ parity, sitemap, anchor and CTA-placement checks. All 28 internal article destinations returned HTTP 200. Reciprocal links from each hub, Supplement guide and under-65 guide passed. CTA is after the complete introduction and 12.0–12.7% into article text.

Desktop/mobile browser checks passed for the five pages: official logo/footer, no page overflow at 390px, accessible tables and dialog opening/closing. Two successful HTTP 200 CTA tracking responses were recorded per page. No lead forms were submitted. Live Louisiana mobile and Wisconsin desktop screenshots were visually inspected; local screenshots across all five states had already been inspected.

Research briefs, complete drafts, sources, editorial findings and QA JSON reports are saved in this folder. Source fetching returned HTTP 200 for 49 of 50 unique source/article-destination URLs. LaSHIP blocked direct retrieval with HTTP 403 but its official content and phone were verified through web retrieval. The raw report preserves that limitation. A local memory shortage was resolved by restarting with a bounded heap and completing the full check run before production publication.

Working inventory and saved snapshots now record 170 supporting pages across 34 batches. There are 75 remaining candidate topics: 49 Advantage, 23 changing coverage, one under-65 (Alabama), one Part D and one cost-help (both Alaska). Candidates require a distinct reader need and duplicate review before creation.

Separate maintenance: older Maryland, Louisiana, Oklahoma and Virginia birthday articles contain conflicts documented in editorial-review.md. They were not changed or linked from the new guides. No URL changes, redirects or consolidations were made.

# Batch 25 — published and verified

Completed December 8, 2026. Five Medicare Under 65 supporting guides selected from the updated inventory.

- [Medicare Under 65 in California: Eligibility and Coverage](https://www.medicarefaq.com/medicare-by-state/california/medicare-under-65/)
- [Medicare Under 65 in New York: Eligibility and Coverage](https://www.medicarefaq.com/medicare-by-state/new-york/medicare-under-65/)
- [Medicare Under 65 in Florida: Eligibility and Coverage](https://www.medicarefaq.com/medicare-by-state/florida/medicare-under-65/)
- [Medicare Under 65 in Pennsylvania: Eligibility and Coverage](https://www.medicarefaq.com/medicare-by-state/pennsylvania/medicare-under-65/)
- [Medicare Under 65 in Ohio: Eligibility and Coverage](https://www.medicarefaq.com/medicare-by-state/ohio/medicare-under-65/)

Production deployment: dpl_EZStF9NP5LLTpuepNPLkw9cZD2ah, commit d04eff85efce99be45e78c053e2afd699ce42431. Preserved the concurrent homepage tracking update 2c90f77 through a clean merge, then verified the combined preview build and tracking regression tests.

All five return HTTP 200 with one H1, correct titles/descriptions, self-canonicals, production indexability, WebPage/BreadcrumbList/FAQPage schema, FAQ parity, valid anchors and sitemap entries. Hub, Supplement, Part D and cost-help backlinks all passed. Existing content and tracked CTAs were preserved.

Desktop/mobile browser checks passed with MedicareFAQ logos/footer, accessible tables, no page overflow, and working CTA dialogs. Each page produced two successful HTTP 200 tracking responses. CTA placement is after the complete introductory section and within the first 30% of article text. No form submissions or lead records were created.

Source-access limitations are recorded in editorial-and-source-review.md and the raw source checks; five protected URLs were readable through research but returned browser/direct 403 challenges. Ohio unavailable source links were replaced with an accessible CMS counseling directory in the new guide.

The inventory now records 125 supporting pages across 25 batches. Each selected state’s U gap is closed. The updated inventory and roadmap are saved here and in output/state-support-audit/.

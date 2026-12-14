// Inspect final HTML, not component source. A route can silently switch templates
// while leaving the old CTA component and its analytics props in the repository.
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const assert = require("node:assert/strict");

const pages = [
  { path: "faqs/medicare-hmo-vs-ppo", guide: true },
  { path: "faqs/switch-medicare-advantage-to-medicare-supplement", guide: true,
    link: "inline-cta-faq_simple_switch-medicare-advantage-to-medicare-supplement" },
  { path: "blog/doctors-dropping-medicare", link: "inline-cta-blog_doctors-dropping-medicare" },
  { path: "blog/switching-from-medicare-advantage-to-original-medicare-what-you-need-to-know" },
  { path: "medicare-plans/costs", guide: true },
];

for (const { path, guide, link } of pages) {
  const html = readFileSync(join(".next/server/app", path + ".html"), "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, path + " missing main content");
  const buttons = main.match(/<button\b[^>]*>/g) ?? [];
  const anchors = main.match(/<a\b[^>]*>/g) ?? [];
  const costs = path === "medicare-plans/costs";
  const id = costs ? "compare-all-plans-costs" :
    path.startsWith("blog/") ? "compare-plans-blog-post" : "compare-plans-faq-simple";
  const event = costs ? "compare_all_plans_footer" : "compare_plans_footer";
  const closing = buttons.filter(tag => tag.includes(' id="' + id + '"'));
  assert.equal(closing.length, 1, path + " requires one #" + id);
  assert.ok(closing[0].includes(' data-cta-name="' + event + '"'), path + " missing " + event);

  if (guide) {
    const inline = buttons.filter(tag => tag.includes(' id="guide-inline-cta"'));
    assert.equal(inline.length, 1, path + " requires one inline guide");
    assert.ok(inline[0].includes(' data-track-button="guide-cta"'), path + " missing guide tracking");
  }
  const phones = anchors.filter(tag => tag.includes(' href="tel:+18883358996"') &&
    tag.includes(' data-invoca-phone-number="18883358996"'));
  assert.equal(phones.length, costs ? 1 : 2, path + " check article phone links");
  if (link) {
    const cards = anchors.filter(tag => tag.includes(' id="' + link + '"') &&
      tag.includes(' href="https://demographics.medicarecompared.com/ms/"'));
    assert.equal(cards.length, 1, path + " check plan finder link");
  }
}
console.log("OEP CTA check passed for all five rendered guides.");

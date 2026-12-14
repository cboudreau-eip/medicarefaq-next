const test = require("node:test");
const assert = require("node:assert/strict");
const { markers } = require("../scripts/tracking-inventory.cjs");
const { compare, snapshot } = require("../scripts/check-site-tracking.cjs");

const path = "/blog/example/";
const html = '<button data-track-button="guide-cta" id="guide-inline-cta">Compare</button>' +
  '<button id="compare-plans-blog-post" data-cta-name="compare_plans_footer">Rates</button>' +
  '<a href="tel:+18883358996" data-invoca-phone-number="18883358996">Call</a>'.repeat(2) +
  '<a href="https://demographics.medicarecompared.com/ms/" id="inline-cta-blog_example">Start</a>' +
  '<span data-track-button="home-find-plans"><button id="find-plans">Go</button></span>';
const saved = JSON.parse(snapshot({ [path]: markers(html) }));
const changes = next => compare(saved, { [path]: markers(next) }, {}, {});

test("copy and style changes pass; missing or reassigned tracking fails", () => {
  assert.deepEqual(changes(html.replace("Rates", "Quotes").replace("<button", '<button class="new"')), []);
  for (const marker of ["guide-cta", "compare-plans-blog-post", "compare_plans_footer",
    "data-invoca-phone-number", "tel:+18883358996", "/ms/", "inline-cta-blog_example", 'id="find-plans"']) {
    assert.ok(changes(html.replace(marker, "changed")).length, marker);
  }
  assert.ok(changes(html + html).some(message => message.includes("duplicate")));
  assert.ok(changes("<script>" + html + "</script>").length);
  assert.ok(compare(saved, {}, {}, {}).length);
});

test("new CMS articles inherit shared tracking requirements", () => {
  const routes = { "/blog/example": { srcRoute: "/blog/[slug]" } };
  const automatic = { [path]: {} };
  const shared = '<a data-track-button="home-header-call" id="callInNum"></a>' +
    '<a data-track-button="home-footer-call"></a>' +
    '<button data-track-button="header-get-started" id="get-started-menu-test-1"></button>' +
    '<button data-track-button="header-get-started" id="get-started-mobile-nav"></button>';
  const missing = compare({}, { [path]: [] }, routes, automatic);
  for (const tag of ["guide CTA", "comparison tracking", "home-header-call", "home-footer-call"]) {
    assert.ok(missing.some(message => message.includes(tag)));
  }
  const pages = { [path]: markers(html + shared) };
  assert.deepEqual(compare({}, pages, routes, automatic), []);
  const registered = JSON.parse(snapshot(pages));
  assert.ok(registered[path].includes("@site"));
  assert.deepEqual(compare(registered, pages, routes, automatic), []);
});

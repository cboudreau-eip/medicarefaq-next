const { readFileSync, writeFileSync } = require("node:fs");
const { inventory } = require("./tracking-inventory.cjs");

const { checkContentVisibility } = require("./check-content-visibility.cjs");
const { formattingIssues } = require("./check-rendered-formatting.cjs");

const baseline = "docs/tracking-baseline.json";
const phone = "phone:18883358996:+18883358996";
const standard = [
  "track:home-header-call#callInNum",
  "track:header-get-started#get-started-menu-test-1",
  "track:header-get-started#get-started-mobile-nav",
  "track:home-footer-call",
  phone, phone,
];

// Keep the baseline readable: one URL per line. Repeated entries mean distinct placements.
function snapshot(pages) {
  const lines = [];
  for (const path of Object.keys(pages).sort()) {
    if (!pages[path].length) continue;
    const rest = pages[path].slice();
    for (const marker of standard) {
      const index = rest.indexOf(marker);
      if (index !== -1) rest.splice(index, 1);
    }
    const markers = pages[path].length - rest.length === standard.length
      ? ["@site", ...rest] : pages[path];
    lines.push("  " + JSON.stringify(path) + ": " + JSON.stringify(markers));
  }
  return "{\n" + lines.join(",\n") + "\n}\n";
}

function compare(expected, pages, routes, automatic) {
  const errors = [];
  for (const [path, saved] of Object.entries(expected)) {
    if (!pages[path]) {
      errors.push(path + " no longer rendered. Check the route or an intentional retirement.");
      continue;
    }
    const required = saved.flatMap(marker => marker === "@site" ? standard : [marker]);
    const remaining = pages[path].slice();
    for (const marker of required) {
      const index = remaining.indexOf(marker);
      if (index < 0) errors.push(path + " missing " + marker);
      else remaining.splice(index, 1);
    }
  }
  for (const [path, markers] of Object.entries(pages)) {
    const ids = new Set();
    for (const marker of markers.filter(m => m.startsWith("cta:"))) {
      const id = marker.split("#")[1];
      if (!id || ids.has(id)) errors.push(path + " empty or duplicate PostHog click ID in " + marker);
      ids.add(id);
    }
    if (automatic[path] && !markers.some(m => m.startsWith("track:guide-cta#"))) {
      errors.push(path + " missing registered guide CTA");
    }
    // New CMS articles get protection before a maintainer refreshes the inventory.
    if (expected[path]) continue;
    const src = routes[path.slice(0, -1)]?.srcRoute;
    if (src !== "/blog/[slug]" && src !== "/faqs/[slug]") continue;
    const allowed = src === "/blog/[slug]" ? ["compare-plans-blog-post"] :
      ["compare-plans-faq-coverage", "compare-plans-faq-simple"];
    if (!allowed.some(id => markers.includes("cta:compare_plans_footer#" + id))) {
      errors.push(path + " missing standard article comparison tracking");
    }
    for (const marker of new Set(standard)) {
      if (!markers.includes(marker)) errors.push(path + " missing " + marker);
    }
  }
  return errors;
}

async function check() {
  const update = process.argv.includes("--write-baseline");
  if (update && (process.env.CI || process.env.VERCEL)) throw Error("Baseline updates are local only");
  if (process.env.VERCEL_ENV === "production" && !process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim()) {
    throw Error("Production PostHog key missing. Check NEXT_PUBLIC_POSTHOG_KEY.");
  }
  const { rewrites } = require("../.next/routes-manifest.json");
  const rules = Array.isArray(rewrites) ? rewrites : rewrites.afterFiles;
  for (const [source, destination] of [
    ["/ingest/static/:path*", "https://us-assets.i.posthog.com/static/:path*"],
    ["/ingest/flags", "https://us.i.posthog.com/flags"],
    ["/ingest/:path*", "https://us.i.posthog.com/:path*"],
  ]) {
    if (!rules.some(rule => rule.source === source && rule.destination === destination)) {
      throw Error("PostHog proxy changed for " + source);
    }
  }
  const formatting = [];
  const pages = await inventory((doc, route) => {
    checkContentVisibility(doc, route);
    formatting.push(...formattingIssues(doc, route));
  });
  if (formatting.length) {
    throw Error("Rendered formatting errors (" + formatting.length + "):\n" + formatting.slice(0, 50).join("\n"));
  }
  console.log("Formatting checks passed:", Object.keys(pages).length, "routes scanned.");
  if (update) {
    writeFileSync(baseline, snapshot(pages));
    console.log("Review the tracking baseline diff before committing.");
  }
  const expected = JSON.parse(readFileSync(baseline, "utf8"));
  const { routes } = require("../.next/prerender-manifest.json");
  const { automatic } = require("../docs/guide-cta-pages.json");
  const errors = compare(expected, pages, routes, automatic);
  if (errors.length) {
    throw Error("Tracking regressions (" + errors.length + "):\n" + errors.slice(0, 25).join("\n"));
  }
  console.log("Tracking and visibility checks passed:", Object.keys(pages).length, "routes scanned,",
    Object.keys(expected).length, "saved page inventories verified.");
}

if (require.main === module) check().catch(error => { console.error(error); process.exitCode = 1; });
module.exports = { snapshot, compare };

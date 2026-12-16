import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("comparison tools guide keeps the 2027 cost table, FAQ and tracked comparison flow", () => {
  const source = readFileSync(new URL("../src/lib/blog-articles-data.ts", import.meta.url), "utf8");
  const slug = "best-medicare-plan-comparison-tools";
  const start = source.indexOf('"slug": "' + slug + '"');
  assert.ok(start > 0);
  const raw = source.slice(start, source.indexOf("\n  },", start)).trimEnd();
  const article = JSON.parse("{" + raw.replace(/,$/, "") + "}");
  const { sections } = article;
  assert.equal(article.keyTakeawaysBeforeSectionId, sections.find(s => s.level === 2).id);
  assert.deepEqual(article.tableOfContents.map(s => s.id), sections.filter(s => s.level === 2).map(s => s.id));
  const tables = sections.filter(s => s.type === "table");
  assert.equal(tables.length, 3);
  assert.deepEqual(tables[1].rows.map(row => row[2]), ["$209.40", "$292", "$700", "$2,400", "$36 (projected)"]);
  assert.equal(sections.find(s => s.type === "faq").faqs.length, 10);
  const cta = sections.find(s => s.type === "zip-cta");
  assert.ok(sections.indexOf(cta) > sections.indexOf(tables[2]));
  assert.equal(cta.guideTrackingSection, "blog_mid_auto_" + slug);
  assert.equal(cta.guideVariant, "medigap");
  assert.ok(raw.split("](/").length > 10);
  assert.ok(!raw.includes("\u2014"));
});

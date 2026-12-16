import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculatePenalty } from "../src/app/tools/part-b-penalty-calculator/penalty.ts";

test("2027 first enrollment penalty counts from the end of the IEP and rounds the total to a dime", () => {
  assert.equal(calculatePenalty(1, 2025, 1, 2025), null);
  assert.equal(calculatePenalty(1, 2025, 12, 2025).monthlyPenalty, 0);
  assert.equal(calculatePenalty(1, 2025, 1, 2026).totalMonthlyPremium, 230.30);
  assert.equal(calculatePenalty(1, 2025, 12, 2026).penaltyPercent, 10);
  const result = calculatePenalty(1, 2025, 1, 2027);
  assert.equal(result.totalMonthlyPremium, 251.30);
  assert.equal(result.monthlyPenalty, 41.90);
  assert.equal(result.annualExtraCost, 502.80);
  assert.equal(result.lifetimeCost10yr, 5028);
});

test("2027 cost guides use the final benefits and preserve the prior-year comparison", () => {
  for (const path of ["original-medicare/medicare-costs", "new-to-medicare/costs", "medicare-enrollment/annual-changes"]) {
    const s = readFileSync("src/app/" + path + "/PageContent.tsx", "utf8");
    for (const amount of ["$209.40", "$292", "$1,776", "$700", "$2,400"]) assert.ok(s.includes(amount));
    assert.equal(s.includes("$202.90"), path.endsWith("annual-changes"));
    assert.ok(!s.includes("$2,000"));
  }
});

test("RxPass article distinguishes the subscription from Part D", () => {
  const source = readFileSync("src/lib/blog-articles-data.ts", "utf8");
  const start = source.indexOf('slug: "amazon-rx-pass"');
  assert.ok(start > 0);
  const article = source.slice(start, source.indexOf("relatedSlugs:", start));
  assert.match(article, /keep Part D/);
  assert.match(article, /\$36 average/);
  assert.doesNotMatch(article, /\$202\.90|\$283|—/);
  assert.ok(article.split('"question":').length >= 9);
  assert.ok(article.split("](/").length >= 6);
});

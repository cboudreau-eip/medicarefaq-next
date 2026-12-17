import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { estimateAnnualCosts, DAILY_HOSPITAL, DAILY_RESERVE, PART_A_DEDUCTIBLE } from '../src/app/medicare-101-course/coverage-gaps/costs.ts';

test('Part B estimate applies only the deductible incurred and separates hospital stays', () => {
  assert.equal(estimateAnnualCosts(100, false).originalMedicare, 100);
  assert.equal(estimateAnnualCosts(100, false).planNCopays, 0);
  assert.equal(estimateAnnualCosts(1292, false).originalMedicare, 492);
  assert.equal(estimateAnnualCosts(40292, false).originalMedicare, 8292);
  assert.equal(estimateAnnualCosts(40292, true).originalMedicare, 10068);
  assert.equal(estimateAnnualCosts(40292, true).planG, 2392);
  assert.equal(PART_A_DEDUCTIBLE + DAILY_HOSPITAL * 30, 15096);
  assert.equal(DAILY_RESERVE, 888);
});

const coverage = readFileSync('src/lib/coverage-data.ts', 'utf8');
for (const slug of ['medicare-coverage-for-cardiovascular-disease', 'medicare-coverage-for-stroke-victims']) {
  test(slug + ' uses 2027 cost sharing', () => {
    const page = coverage.split('\n    slug: "' + slug + '"')[1].split(/\n  \},/)[0];
    for (const cost of ['$292', '$1,776', '$444', '$222']) assert.ok(page.includes(cost), cost);
    assert.doesNotMatch(page, /\$(283|1,736|434|217)\b/);
  });
}
test('2027 coverage gaps FAQ has current annual limits', () => {
  const faq = readFileSync('src/lib/simple-faq-data-batch9.ts', 'utf8').split(/\n  \},/)[0];
  for (const amount of ['$292', '$1,776', '$222', '$2,400', '$700', '$9,850']) assert.ok(faq.includes(amount), amount);
});
test('all six Medigap changes compare 2026 to 2027', () => {
  const guide = readFileSync('src/app/medicare-supplement-plans/medicare-supplement-plans-2026/PageContent.tsx', 'utf8');
  const rows = [...guide.matchAll(/value2026: "\$([\d,]+)", value2027: "\$([\d,]+)", change: "\+\$(\d+)"/g)];
  assert.equal(rows.length, 6);
  for (const [, before, after, change] of rows) {
    assert.equal(Number(after.replace(',', '')) - Number(before.replace(',', '')), Number(change));
  }
});

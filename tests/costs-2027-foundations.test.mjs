import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
const coverage = read('src/lib/coverage-data.ts');
function faq(slug) {
  const start = coverage.search(new RegExp('^ +slug: "' + slug + '",\\s*seo:', 'm'));
  assert.ok(start >= 0, slug);
  return coverage.slice(start, coverage.indexOf('relatedTopics:', start));
}
const simple = read('src/lib/simple-faq-data-batch4.ts').split("slug: 'what-is-medicare',")[1].split("slug: 'medigap-plan-popularity")[0];
const terms = faq('deductible-copay-coinsurance-premium');
test('four guides agree on 2027 Part A and B costs', () => {
  for (const page of [simple, terms, faq('medicare-part-a-vs-part-b'), read('src/app/original-medicare/PageContent.tsx')]) {
    for (const amount of ['$209.40', '$292', '$1,776', '$444', '$888']) assert.ok(page.includes(amount), amount);
    assert.doesNotMatch(page, /\$(185|202\.90|257|283|1,736|434|868)\b/);
  }
  for (const page of [simple, terms]) {
    for (const amount of ['$700', '$2,400', '$9,850', '$222']) assert.ok(page.includes(amount), amount);
    assert.doesNotMatch(page, /\$(615|2,100|2,000|9,250|9,350)\b/);
  }
});

test('IRMAA table pairs 2027 monthly totals with the corresponding drug surcharges', () => {
  const page = faq('irmaa');
  const rows = [...page.matchAll(/"Part B Total Premium": "([^"]+)",\s*"Part D Surcharge": "([^"]+)"/g)];
  assert.deepEqual(rows.map(row => row.slice(1)), [
    ['$209.40', '$0'], ['$293.10', '$15.40'], ['$418.80', '$39.70'],
    ['$544.40', '$64.00'], ['$670.00', '$88.30'], ['$711.80', '$96.40']
  ]);
  for (const v of ['$112,000', '$224,000', '$388,000', '$1,004.40', '2025']) assert.ok(page.includes(v));
  assert.doesNotMatch(page, /\$(109,000|218,000|202\.90)\b/);
});

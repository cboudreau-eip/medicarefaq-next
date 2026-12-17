import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(name, 'utf8');
const dollars = amount => '$' + (Math.round(amount * 10) / 10).toFixed(2);

test('2027 penalties round Part B totals and Part D additions to the nearest dime', () => {
  const page = read('src/app/medicare-enrollment/late-penalties/PageContent.tsx');
  for (const years of [2, 5, 10]) assert.ok(page.includes(dollars(209.40 * (1 + years / 10)) + '/month total'));
  for (const months of [12, 36]) assert.ok(page.includes(dollars(41.33 * months / 100) + '/month extra'));
  for (const amount of ['$597', '$328', '$711.80']) assert.ok(page.includes(amount));
  assert.doesNotMatch(page, /July 1|all are permanent|\$202\.90|\$38\.99/);
});

test('both 2027 drug cost guides include current limits and all income adjustments', () => {
  const data = read('src/lib/part-d-sub-data.ts');
  for (const slug of ['medicare-part-d-cost', 'part-d-costs']) {
    const start = data.indexOf('slug: "' + slug + '"');
    assert.ok(start >= 0);
    const page = data.slice(start, data.indexOf('relatedLinks:', start));
    for (const v of ['$700', '$2,400', '$36', '$112,000', '$224,000', '$15.40', '$39.70', '$64.00', '$88.30', '$96.40']) assert.ok(page.includes(v), v);
    assert.doesNotMatch(page, /2026|\$2,000|\$615|\$46\b/);
  }
});

test('premium demonstration article distinguishes national projection, base and ongoing assistance', () => {
  const data = read('src/lib/blog-articles-data.ts');
  const start = data.indexOf('slug: "medicare-part-d-subsidy-ending-2027"');
  assert.ok(start >= 0);
  const page = data.slice(start, data.indexOf('slug: "', start + 10));
  for (const v of ['$35.09', '$36 (projected)', '$41.33', '$700', '$2,400', 'Extra Help continues', 'showInlineCta: true', 'type: "zip-cta"']) assert.ok(page.includes(v), v);
  assert.doesNotMatch(page, /TBD|~\$700|before open enrollment starts/i);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function article(file, slug) {
  const data = readFileSync('src/lib/' + file + '.ts', 'utf8');
  const index = data.indexOf('    slug: "' + slug + '"');
  assert.ok(index >= 0, slug);
  return data.slice(index).split(/\n  \},/)[0];
}

const savings = article('blog-articles-data', 'medicare-savings-programs-guide');
const changes = article('coverage-data', 'medicare-changes');
for (const [label, page] of [
  ['plan selection', article('blog-articles-data', '5-steps-to-choosing-the-right-medicare-plan')],
  ['savings programs', savings],
  ['heart failure', article('coverage-data', 'does-heart-failure-qualify-for-medicare')],
  ['annual changes', changes],
  ['course', readFileSync('src/app/medicare-101-course/parts-of-medicare/PageContent.tsx', 'utf8')],
]) {
  test('2027 cost examples for ' + label, () => {
    for (const amount of ['$209.40', '$292', '$1,776', '$700', page === savings ? '$2,512.80' : '$2,400']) {
      assert.ok(page.includes(amount), amount);
    }
    if (page !== changes) assert.doesNotMatch(page, /\$(202\.90|283|1,736|615|2,100|9,250|295)\b/);
    if (page === savings) {
      assert.match(page, /2026 reference only/);
      assert.doesNotMatch(page, /All four MSP tiers can help cover/i);
    }
  });
}

test('each year-over-year dollar change equals the difference between both years', () => {
  const rows = changes.match(/\{ "Cost Item": .*?\}/g);
  assert.equal(rows.length, 12);
  const cents = s => Math.round(Number(s.replace(/[$+,]/g, '')) * 100);
  for (const row of rows.map(s => JSON.parse(s))) {
    assert.equal(cents(row['2027']) - cents(row['2026']), cents(row.Change), row['Cost Item']);
  }
});

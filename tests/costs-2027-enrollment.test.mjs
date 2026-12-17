import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function section(file, slug, end) {
  const text = readFileSync('src/lib/' + file + '.ts', 'utf8');
  const start = text.search(new RegExp('^    slug: .'+slug+'.,', 'm'));
  assert.ok(start >= 0 && text.indexOf(end, start) > start);
  return text.slice(start, text.indexOf(end, start));
}

test('2027 penalties use rounded Part B totals and annualized rounded drug penalties', () => {
  const page = section('simple-faq-data-batch9', 'medicare-late-enrollment-penalties', 'relatedSlugs:');
  for (const years of [1,2,3,5]) {
    const total = Math.round(209.40 * (10 + years)) / 10;
    assert.ok(page.includes('$' + total.toFixed(2)));
  }
  for (const months of [12,24,36,60]) {
    const monthly = Math.round(41.33 * months / 10) / 10;
    for (const amount of [monthly, monthly * 12]) assert.ok(page.includes('$' + amount.toFixed(2)));
  }
  assert.doesNotMatch(page, /July 1\.|20% surcharge for 4 years|63-day window|\$38\.99/);
});

test('2027 guides use the same federal amounts', () => {
  const turning = section('simple-faq-data-batch2', 'turning-65-these-are-the-most-common-medicare-questions-answered', 'relatedSlugs:');
  const changes = section('coverage-data', 'new-medicare-changes', 'relatedTopics:');
  const deductible = section('part-d-sub-data', 'medicare-part-d-deductible', 'relatedLinks:');
  const penalty = section('part-d-sub-data', 'medicare-part-d-late-enrollment-penalty', 'relatedLinks:');
  for (const page of [turning, changes, deductible]) {
    assert.ok(page.includes('$700') && page.includes('$2,400'));
    assert.doesNotMatch(page, /\$615|\$2,100|\$202\.90|\$283\b|\$1,736/);
  }
  for (const page of [turning, changes]) {
    for (const value of ['$209.40','$292','$1,776','$9,850','$112,000','$224,000']) assert.ok(page.includes(value), value);
  }
  for (const value of ['$41.33','$9.90','$118.80']) assert.ok(penalty.includes(value));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8');
const blog = read('src/lib/blog-articles-data.ts');
const faq = read('src/lib/simple-faq-data-batch4.ts');
const directory = 'src/app/medicare-part-c/medicare-advantage-plan-types/';
function article(source, slug) {
  const start = source.search(new RegExp(`^    ["']?slug["']?: ["']${slug}["']`, 'm'));
  assert.ok(start >= 0, slug);
  return source.slice(start).split(/\n  \},/)[0];
}
const costs = ['$209.40', '$1,776', '$292', '$700', '$2,400', '$9,850'];
for (const [label, text, values] of [
  ['Georgia', article(blog, 'medicare-options-georgia'), costs],
  ['Plan G', article(blog, 'medicare-plan-g-pros-and-cons'), ['$3,050', '$292', '$222', '$1,776', '$209.40', '$1,376', '$4,068']],
  ['Part D', article(blog, 'strategies-for-choosing-medicare-part-d-plan'), ['$700', '$2,400', '$41.33', '$112,000', '$224,000', '$15.40', '$39.70', '$64.00', '$88.30', '$96.40']],
  ['checklist', article(faq, 'checklist-preparing-for-medicare-enrollment-in-2026'), [...costs, '$41.33', '$222']],
  ['plan types', read(directory + 'PageContent.tsx'), costs],
  ['plan types metadata', read(directory + 'page.tsx'), ['$209.40', '$9,850', '$36']],
]) {
  test('2027 figures in ' + label, () => {
    for (const value of values) assert.ok(text.includes(value), value);
    assert.doesNotMatch(text, /\$(202\.90|283|1,736|615|2,100|9,250|9,350|38\.99|34\.50|2,950|185|257|2,000(?! in coinsurance))\b|coverage starts July 1/);
  });
}

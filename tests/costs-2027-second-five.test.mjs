import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
const part = letter => read('src/app/original-medicare/medicare-parts/medicare-part-' + letter + '/PageContent.tsx');

test('2027 hospital and prescription amounts and penalty example', () => {
  const a = part('a'), d = part('d');
  for (const v of ['$1,776', '$444', '$888', '$222', '$597', '$328']) assert.ok(a.includes(v));
  for (const v of ['$700', '$2,400', '$36', '$41.33', '$9.90']) assert.ok(d.includes(v));
  assert.equal(d.match(/phase: "/g).length, 3);
  assert.doesNotMatch(d, /\$2,000|\$615|\$38\.99|\$8\.33/);
});

test('Part B tiers agree with the premium FAQ annual totals', () => {
  const data = read('src/lib/coverage-data.ts');
  const start = data.search(/slug: "medicare-part-b-premiums",\s*seo:/);
  assert.ok(start >= 0, 'Part B premium FAQ entry');
  const faq = data.slice(start, data.indexOf('relatedTopics:', start));
  const monthly = [209.40,293.10,418.80,544.40,670,711.80];
  for (const price of monthly) {
    for (const page of [part('b'), faq]) assert.ok(page.includes('$' + price.toFixed(2)));
    assert.ok(faq.includes((price * 12).toLocaleString('en-US', {style:'currency',currency:'USD'})));
  }
  for (const page of [part('b'), faq]) {
    for (const v of ['$112,000','$224,000','$251.30']) assert.ok(page.includes(v));
  }
});

test('annual changes keeps comparative figures and reader questions', () => {
  const s = read('src/lib/blog-articles-data.ts');
  const start = s.indexOf('slug: "medicare-changes-2027"');
  const article = s.slice(start, s.indexOf('relatedSlugs:', start));
  assert.match(article, /\$202\.90.*\$209\.40/);
  assert.match(article, /\$2,100.*\$2,400/);
  assert.ok(article.split('"question":').length >= 9);
  assert.ok(article.split('](/').length >= 6);
});

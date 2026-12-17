import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const blogs = readFileSync('src/lib/blog-articles-data.ts', 'utf8');
const coverage = readFileSync('src/lib/coverage-data.ts', 'utf8');
for (const [slug, expected] of [
  ["what-is-medicare-cost-sharing",["$209.40","$292","$1,776","$8,360","$4,180","$2,400"]],
  ["coverage-gap-discount-program",["$700","$2,400"]],
  ["how-to-enroll-in-medigap-and-avoid-common-mistakes",["$209.40","$292","$1,776","$444"]],
  ["medicare-news",["$209.40","$292","$1,776","$700","$2,400"]],
  ["medicare-reverification-rule",["$209.40","$292","$700","$2,400","$9,850"]],
]) {
  test('2027 review of ' + slug, () => {
    const source = slug === 'what-is-medicare-cost-sharing' ? coverage : blogs;
    const start = source.indexOf('\n    slug: "' + slug + '"');
    assert.ok(start >= 0);
    const page = source.slice(start).split(/\n  \},/)[0];
    for (const value of expected) assert.ok(page.includes(value), value);
    if (slug !== 'medicare-news') {
      assert.doesNotMatch(page, /\$(202\.90|283|1,736|615|2,100|9,250|9,350|7,220|3,610|5,735|34\.50)\b/);
    } else {
      assert.match(page, /"2026","2027"/);
    }
    if (source === coverage) {
      const row = page.split('\n').find(s => s.includes('costType: "Annual Part B deductible"'));
      assert.equal(row.match(/\$292/g).length, 5);
    }
    if (slug === 'coverage-gap-discount-program') assert.match(page, /ended December 31, 2024/);
    if (slug === 'medicare-reverification-rule') assert.match(page, /SSA-1026/);
  });
}

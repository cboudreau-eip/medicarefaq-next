import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const blogs = readFileSync('src/lib/blog-articles-data.ts', 'utf8');
const coverage = readFileSync('src/lib/coverage-data.ts', 'utf8');
for (const [path, expected] of [
  ["/blog/medicare-starter-guide-what-to-do-in-your-first-90-days/",["$209.40","$292","$1,776","$700","$2,400"]],
  ["/blog/observation-vs-inpatient-why-it-can-affect-your-medicare-bill/",["$292","$1,776","$444","$209.40"]],
  ["/blog/understanding-medicare-plan-f-pricing-a-detailed-guide/",["$292","$209.40","$112,000","$224,000","$3,050"]],
  ["/faqs/does-medicare-cover-alzheimers-care/",["$292","$1,776","$222","$2,400"]],
  ["/faqs/does-medicare-cover-pre-existing-conditions/",["$209.40","$292","$1,776","$2,400"]],
]) {
  test('2027 figures for ' + path, () => {
    const source = path.startsWith('/blog/') ? blogs : coverage;
    const start = source.indexOf('\n    slug: "' + path.split('/')[2] + '"');
    assert.ok(start >= 0);
    const page = source.slice(start).split(/\n  \},/)[0];
    for (const value of expected) assert.ok(page.includes(value), value);
    assert.doesNotMatch(page, /\$(202\.90|283|1,736|434|217|615|2,100|2,000|34\.50|109,000|218,000)\b|until July 1/);
    if (path.includes('plan-f-pricing')) assert.match(page, /\$68 in savings/);
    if (path.includes('pre-existing')) assert.match(page, /shorten or eliminate the wait/);
  });
}

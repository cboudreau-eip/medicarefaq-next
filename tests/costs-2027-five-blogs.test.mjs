import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync('src/lib/blog-articles-data.ts', 'utf8');
for (const slug of [
  "understanding-medicare-costs-debunking-the-free-myth",
  "medicare-parts-a-b-c-and-d-explained-simply",
  "what-does-medicare-cover",
  "10-medicare-questions-people-are-embarrassed-to-ask",
  "medicare-options-cover-hospital"
]) {
  test('2027 Medicare costs and article structure for ' + slug, () => {
    const start = source.indexOf('slug: "' + slug + '"');
    assert.ok(start >= 0);
    const article = source.slice(start).split(/\n\s*\},\s*\{\s*(?:"?dateUpdated"?:[^\n]+\s*)?"?slug"?:/)[0];
    assert.match(article, /sections: \[/);
    assert.match(article, /faqs: \[/);
    for (const value of ['$209.40', '$292', '$1,776', '$700', '$2,400', '$9,850']) {
      assert.ok(article.includes(value), value);
    }
    assert.doesNotMatch(article, /\$(202\.\s*90|283|1,736|615|2,100|9,250|38\.\s*99|34\.50)\b/);
    assert.doesNotMatch(article, /Part D penalty calculator\]\(\/tools\/part-b/);
  });
}

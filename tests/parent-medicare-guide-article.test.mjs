import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { register } from 'node:module';

register('../.agents/skills/new-blog-article/scripts/ts-resolve-hook.mjs', import.meta.url);
const { blogArticles } = await import('../src/lib/blog-articles-data.ts');
const { parentGuide } = await import('../src/lib/parent-guide-layout.ts');
const path = '/blog/help-parents-choose-medicare-plan/';
const source = (name) => readFileSync(name, 'utf8');
const matching = blogArticles.filter(a => '/blog/' + a.slug + '/' === path);
const [article] = matching;

test('the parent guide is published once with the intended image, related posts and headings', () => {
  assert.equal(matching.length, 1);
  assert.ok(!article.draft);
  assert.equal(article.seo.canonical, 'https://www.medicarefaq.com' + path);
  assert.equal(article.slug, parentGuide.slug);
  assert.ok(existsSync('public' + article.image));
  assert.equal(article.seo.ogImage, article.image);
  assert.match(article.imageAlt, /mother.*daughter/i);
  for (const slug of article.relatedSlugs) assert.ok(blogArticles.some(a => a.slug === slug && !a.draft));
  const ids = article.sections.filter(s => s.level === 2).map(s => s.id);
  assert.deepEqual(article.tableOfContents.map(t => t.id), ids);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(ids[0], parentGuide.keyTakeawaysBeforeSectionId);
  assert.equal(article.sections[0].type, 'callout');
  assert.equal(article.keyTakeaways.length, 3);
});

test('the guide has one FAQ collection, internal links and three narrow worksheets', () => {
  const sections = article.sections;
  const questions = sections.filter(s => s.type === 'faq');
  assert.equal(questions.length, 1);
  assert.ok(questions[0].faqs.length >= 13);
  assert.ok(!article.faqs?.length);
  const text = JSON.stringify(sections);
  assert.doesNotMatch(text, /—/);
  assert.ok(new Set(text.match(/\]\(\/[^)]+\)/g)).size >= 8);
  const cards = sections.filter(s => s.type === 'table' && s.title.startsWith('Comparison card'));
  assert.equal(cards.length, 3);
  for (const card of cards) assert.equal(card.headers.length, 2);
});

test('the family guide keeps the registered CTA and separate cost and closing tracking IDs', () => {
  const inventory = JSON.parse(source('docs/guide-cta-pages.json'));
  assert.equal(inventory.trackingId, 'guide-cta');
  assert.equal(inventory.automatic[path].variant, 'medicare');
  assert.ok(inventory.pages.includes(article.seo.canonical));
  assert.equal(parentGuide.upperCta.buttonLabel, 'Compare Medicare Plans');
  assert.match(source('src/components/ArticleGuideCta.tsx'), /parentGuide\.slug.+parentGuide\.upperCta/);
  assert.deepEqual(article.sections.filter(s => s.type === 'zip-cta')
    .map(s => [s.guideVariant, s.guideTrackingSection, s.buttonLabel]), [
      ['medicare', 'guide_parent_medicare_costs', 'Compare Local Plans'],
      ['medicare', 'guide_parent_medicare_closing', 'Compare Plans Together'],
    ]);
});

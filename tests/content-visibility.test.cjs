const test = require("node:test");
const assert = require("node:assert/strict");
const { parse } = require("next/dist/compiled/node-html-parser");
const { checkContentVisibility } = require("../scripts/check-content-visibility.cjs");
const { formattingIssues } = require("../scripts/check-rendered-formatting.cjs");
const { markers } = require("../scripts/tracking-inventory.cjs");

test("catch visible link syntax in FAQ answers, tables and standalone pages", () => {
  for (const [route, html] of [
    ["/faqs/example/", "<details><summary>When?</summary>[Medicare](https://www.medicare.gov/)</details>"],
    ["/blog/example/", '<table><tr><td>[<a href="/other/">Plan</a> example](#costs)</td></tr></table>'],
    ["/about-us/", "<h2>Mission &amp;Amp; Philosophy</h2>"],
    ["/partners/", "<h1>Partners &Amp; Disclosures</h1>"],
    ["/guide/", "<p>**Monthly premium**</p>"],
    ["/plans/", "<p>&lt;strong&gt;Plans&lt;/strong&gt;</p>"],
    ["/", "<footer>[More](/guide/)</footer>"],
  ]) {
    markers("<body>" + html + "</body>", doc => {
      const issues = formattingIssues(doc, route);
      assert.ok(issues.length, html);
      assert.ok(issues[0].startsWith(route + " "));
    });
  }
});

test("report multiple affected passages on the same page", () => {
  const doc = parse("<main><p>[First](/one/)</p><p>[Second](#two)</p></main>");
  const issues = formattingIssues(doc, "/guide/");
  assert.equal(issues.length, 2);
  assert.match(issues[1], /Second/);
});

test("allow ordinary links, placeholders, code examples and properly encoded text", () => {
  const html = '<body><style>**styles**</style><script>[CMS](/guide/)</script>' +
    '<a href="/plans/">A &amp; B</a><p>[provider] at [address] ________ *</p>' +
    '<code>[example](/url/)</code><pre>**bold**</pre><div hidden>**hidden**</div>' +
    '<td>Premium $______</td><details><summary>Help?</summary>Call us</details></body>';
  assert.deepEqual(formattingIssues(parse(html), "/"), []);
});

function check(content) {
  checkContentVisibility(parse("<main>" + content + "</main>"), "/example/");
}

test("reject invisible headings, intros and below-fold content before hydration", () => {
  for (const html of [
    '<div style="opacity:0;transform:translateY(15px)"><h1>FAQ</h1></div>',
    '<h1 class="opacity-0">Blog</h1>',
    '<h1>Title</h1><p style="opacity: 0.00 !important">Introduction</p>',
    '<section style="visibility: hidden"><p>Guidance</p></section>',
    '<div class="opacity-0"><article><h2>Next step</h2></article></div>',
  ]) assert.throws(() => check(html), /starts hidden at \/example\//);
});

test("allow visible content, icons and interactive panels", () => {
  check('<h1>Title</h1><p class="hover:opacity-0">Copy</p>' +
    '<section style="opacity:0.9">Intro</section><div class="opacity-0"><svg></svg></div>' +
    '<dialog class="opacity-0"><p>Prompt</p></dialog>' +
    '<nav><p class="invisible">Menu</p></nav><form><p class="opacity-0">Feedback</p></form>');
});

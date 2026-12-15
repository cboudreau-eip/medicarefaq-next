const test = require("node:test");
const assert = require("node:assert/strict");
const { parse } = require("next/dist/compiled/node-html-parser");
const { checkContentVisibility } = require("../scripts/check-content-visibility.cjs");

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

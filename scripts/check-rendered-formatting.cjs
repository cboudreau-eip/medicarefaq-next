// Inspect decoded page text, including collapsed FAQ answers. A nested link can
// leave its brackets and destination in separate text nodes around a valid <a>.
const skip = new Set(["SCRIPT", "STYLE", "SVG", "TEMPLATE", "NOSCRIPT", "PRE", "CODE"]);
const rules = [
  ["exposed Markdown link", /\[[^\]\n]{1,300}\]\s*\(\s*(?:https?:\/\/|\/|#|mailto:|tel:|\.{1,2}\/)[^)\s]+\)?/gi],
  ["exposed bold formatting", /\*\*[^*\n]{1,300}\*\*/g],
  ["exposed HTML tag", /<\/?(?:strong|em|br|span|a|p|li|div|table|td|th|tr)\b[^<>]{0,500}>/gi],
  ["unrendered HTML entity", /&(?:amp|nbsp|lt|gt|quot|apos|rsquo|lsquo|ldquo|rdquo|ndash|mdash|#(?:\d{1,7}|x[\da-f]{1,6}));/gi],
];

function formattingIssues(doc, route) {
  const parts = [];
  function visit(node) {
    if (node.nodeType === 3) parts.push(node.text);
    if (node.nodeType !== 1 || skip.has(node.tagName) || node.hasAttribute("hidden")) return;
    for (const child of node.childNodes) visit(child);
    if (/^(P|DIV|LI|H[1-6]|TD|TH|SUMMARY|SECTION|ARTICLE)$/.test(node.tagName)) parts.push("\n");
  }
  visit(doc.querySelector("body") || doc);
  const text = parts.join("");
  const issues = [];
  for (const [reason, pattern] of rules) {
    for (const hit of text.matchAll(pattern)) {
      const start = Math.max(0, hit.index - 24);
      const excerpt = text.slice(start, hit.index + Math.min(100, hit[0].length + 24));
      issues.push(route + " " + reason + ": " + excerpt.replace(/\s+/g, " "));
    }
  }
  return issues;
}

module.exports = { formattingIssues };

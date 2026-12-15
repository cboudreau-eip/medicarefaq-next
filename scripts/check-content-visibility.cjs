// Check the server HTML before hydration. Leave responsive navigation, dialogs,
// slides and other intentionally toggled controls alone.
function hiddenOnLoad(el) {
  const style = el.getAttribute("style") || "";
  const classes = el.getAttribute("class") || "";
  return /(?:^|;)\s*(?:opacity\s*:\s*0(?:\.0+)?%?|visibility\s*:\s*hidden)\s*(?:!important\s*)?(?:;|$)/i.test(style)
    || /(?:^|\s)(?:opacity-0|invisible|animate-fade-in)(?:\s|$)/.test(classes);
}

function checkContentVisibility(doc, route) {
  const skip = "nav,dialog,[role=dialog],[aria-hidden=true],[hidden],details,form,[role=tabpanel]";
  for (const el of doc.querySelectorAll("main [style],main [class],main")) {
    if (!hiddenOnLoad(el)) continue;
    const heading = el.tagName === "H1" || el.querySelector("h1");
    if (!heading && el.closest(skip)) continue;
    if (!heading && !/^(P|H2|H3|ARTICLE|SECTION|BLOCKQUOTE)$/.test(el.tagName)
        && !el.querySelector("h2,h3,p,blockquote,article")) continue;
    if (!el.text.trim()) continue;
    throw Error("Content starts hidden at " + route + " (" + el.tagName +
      "). Render the introduction and body visibly without waiting for JavaScript.");
  }
}

module.exports = { checkContentVisibility };

// Record rendered identifiers, not copy, layout classes or visitor data.
const { parse } = require("next/dist/compiled/node-html-parser");
const { readFileSync, readdirSync } = require("node:fs");
const { join } = require("node:path");

function markers(html, inspect) {
  const doc = parse(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""));
  inspect?.(doc);
  const result = [];
  for (const el of doc.querySelectorAll("[data-track-button],[data-cta-name],[data-invoca-phone-number],button[id],a[href]")) {
    const attr = name => el.getAttribute(name) || "";
    const track = attr("data-track-button");
    const name = attr("data-cta-name");
    const phone = attr("data-invoca-phone-number");
    const href = attr("href");
    const id = attr("id") || (track && el.querySelector("button[id]")?.getAttribute("id")) || "";
    if (track) result.push("track:" + track + (id ? "#" + id : ""));
    if (name) result.push("cta:" + name + "#" + id);
    if (phone) result.push("phone:" + phone + ":" + (href.startsWith("tel:") ? href.slice(4) : "-"));
    if (id && el.tagName === "BUTTON" && !track && !name && !/^[:«_]/.test(id)) result.push("button:" + id);
    if (href.startsWith("https://demographics.medicarecompared.com/")) {
      result.push("finder:" + href.split(/[?#]/)[0].split(".com")[1] + (id ? "#" + id : ""));
    }
  }
  return result.sort();
}

// Render request-time pages from this build, never from a public deployment.
// Only the fixed paths below are served, on a temporary loopback port.
async function requestPages(routes, visit) {
  if (!routes.length) return;
  const app = require("next")({ dev: false, hostname: "127.0.0.1" });
  await app.prepare();
  const handle = app.getRequestHandler();
  const server = require("node:http").createServer((req, res) => {
    if (req.method !== "GET" || !routes.includes(req.url)) {
      res.writeHead(404).end();
      return;
    }
    return handle(req, res);
  });
  try {
    await new Promise((resolve, reject) => server.once("error", reject).listen(0, "127.0.0.1", resolve));
    for (const route of routes) {
      const response = await fetch("http://127.0.0.1:" + server.address().port + route, {
        redirect: "error", signal: AbortSignal.timeout(30000)
      });
      if (!response.ok) throw new Error(route + " returned " + response.status);
      visit(route, await response.text());
    }
  } finally {
    server.close();
    server.closeAllConnections();
    await app.close();
  }
}

async function inventory(inspectPage) {
  const root = ".next/server/app";
  const pages = {};
  function visit(path, html) {
    pages[path] = markers(html, doc => inspectPage?.(doc, path));
  }
  function scan(dir, prefix) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (!prefix && /^(admin|api|_not-found|_global-error)(\.html)?$/.test(entry.name)) continue;
      const file = join(dir, entry.name);
      if (entry.isDirectory()) scan(file, prefix + entry.name + "/");
      else if (entry.name.endsWith(".html")) {
        const slug = prefix + entry.name.slice(0, -5);
        visit(slug === "index" ? "/" : "/" + slug + "/", readFileSync(file, "utf8"));
      }
    }
  }
  scan(root, "");
  const dynamic = ["/", "/search/", "/blog/", "/aep-banner-test/", "/homepage-menu-test-2/"];
  await requestPages(dynamic.filter(route => !pages[route]), visit);
  return pages;
}

module.exports = { inventory, markers };

// Exercise the actual event handlers with synthetic inputs and no network or analytics clients.
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

function fixture() {
  const events = [], effects = [];
  const window = { location: new URL("https://www.medicarefaq.com/example/"), dataLayer: [] };
  const hooks = [];
  let cursor = 0;
  const react = {
    useRef: current => hooks[cursor++] ??= { current },
    useCallback: fn => fn,
    useMemo: fn => fn(),
    useEffect: (fn, deps) => effects.push({ fn, deps }),
    useSyncExternalStore: (_, snapshot) => snapshot(),
    useState(initial) {
      const n = cursor++;
      if (!(n in hooks)) hooks[n] = initial;
      return [hooks[n], value => { hooks[n] = value; }];
    },
  };
  const modules = {
    react, "react-dom": { createPortal: node => node },
    "next/font/google": { Plus_Jakarta_Sans: () => ({ variable: "test-font" }) },
    "./globals.css": {},
    "@/lib/heatmap/zip-client": { beginZip: () => () => {} },
    "next/navigation": { usePathname: () => window.location.pathname },
    "posthog-js/react": { PostHogProvider: "TestProvider" },
    "posthog-js": {
      capture: (name, props) => events.push({ name, ...props }),
      get_distinct_id: () => "test visitor",
      get_session_id: () => "test session",
    },
    "@/lib/navigation-data": { utilityLinks: [] },
    "@/lib/use-search-suggestions": { useSearchSuggestions: () => ({ results: [] }) },
  };
  function load(path, alias) {
    const exports = {};
    const code = ts.transpileModule(readFileSync("src/" + path, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
        jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    }).outputText;
    vm.runInNewContext(code, {
      exports, window, URL, URLSearchParams, navigator: { userAgent: "test" },
      document: { body: {}, cookie: "", referrer: "" },
      process: { env: { NEXT_PUBLIC_POSTHOG_KEY: "test" } },
      require: id => modules[id] ?? (path === "app/layout.tsx" && id.startsWith("@/components/") ? id : require(id)),
      setTimeout: fn => { if (fn) void fn(); return 1; }, clearTimeout() {},
      fetch: async () => ({ ok: true, json: async () => ({ valid: true }) }),
    }, { filename: path });
    modules[alias || "@/" + path.replace(/\.tsx?$/, "")] = exports;
    return exports;
  }
  function render(component, props = {}) {
    cursor = 0;
    return component(props);
  }
  const client = load("lib/posthog/client.ts");
  modules["./posthog/client"] = client;
  modules["./posthog-params"] = load("lib/posthog-params.ts");
  load("lib/analytics.ts");
  load("lib/demographics-redirect.ts");
  const modal = load("components/ZipFormModal.tsx").default;
  return { client, load, render, window, events, effects, modal };
}

function find(node, predicate) {
  if (!node?.props) return;
  if (predicate(node)) return node;
  for (const child of [node.props.children].flat()) {
    const result = find(child, predicate);
    if (result) return result;
  }
}

test("root layout keeps the analytics provider around the page, scripts and listeners", () => {
  const { render, load } = fixture();
  const layout = render(load("app/layout.tsx").default, { children: "page-content" });
  const provider = find(layout, el => el.type === "@/components/PostHogProvider");
  assert.ok(provider.props.children.includes("page-content"));
  for (const name of ["HeatmapTracker", "InvocaRefresh", "oep/OepDownloadTracker"]) {
    assert.ok(find(provider, el => el.type === "@/components/" + name), name);
  }
  const script = id => find(layout, el => el.props.id === id).props;
  assert.ok(script("gtm-script").dangerouslySetInnerHTML.__html.includes("GTM-M64G2VVG"));
  assert.ok(script("invoca-tag-id").dangerouslySetInnerHTML.__html.includes("1925/3559588726"));
  assert.equal(script("invoca-script").src, "https://solutions.invocacdn.com/js/invoca-latest.min.js");
});

test("PostHog initialization, page attribution and navigation", () => {
  const { load, window, events, effects, render, client } = fixture();
  load("lib/posthog/config.ts");
  const Provider = load("components/PostHogProvider.tsx").default;
  const provider = render(Provider);
  assert.equal(provider.type, "TestProvider");
  assert.equal(provider.props.apiKey, "test");
  const { options } = provider.props;
  assert.equal(options.api_host, "/ingest");
  assert.equal(options.capture_pageview, "history_change");
  client.captureEvent("early", {});
  assert.equal(events.length, 0);
  window.location.pathname = "/next/";
  options.loaded();
  assert.equal(events.shift().page_path, "/example/");
  const view = find(provider, el => typeof el.type === "function");
  for (const path of ["/next/", "/last/"]) {
    window.location.pathname = path;
    render(view.type);
    const effect = effects.pop();
    assert.ok(effect.deps.includes(path) && effect.deps.includes(true));
    effect.fn();
    assert.deepEqual(events.splice(0), [{ name: "page_viewed", page_path: path,
      page_hostname: window.location.hostname, page_url: window.location.href }]);
  }
});

test("ZIP click, both submission events and cross-domain visitor handoff", async () => {
  const { render, modal, window, events, client } = fixture();
  client.markPostHogReady();
  const props = { triggerId: "test-placement", triggerLabel: "Compare", ctaName: "compare_plans_footer",
    coverageType: "ms", pageSection: "blog_post" };
  const open = () => render(modal, props);
  const wrapper = find(open(), el => el.type === "span" && el.props.onClick);
  wrapper.props.onClick({ currentTarget: { firstElementChild: wrapper.props.children.props } });
  assert.equal(events[0].cta_name, props.ctaName);
  assert.equal(events[0].click_id, props.triggerId);
  const input = find(open(), el => el.type === "input");
  input.props.onChange({ target: { value: "33602" } });
  await new Promise(resolve => setImmediate(resolve));
  find(open(), el => el.type === "form").props.onSubmit({ preventDefault() {} });
  assert.deepEqual(events.map(e => e.name), ["organic_cta_clicked", "zip_popup_opened", "zip_code_submitted", "form_submitted"]);
  assert.equal(events[1].zip_button_id,props.triggerId);
  assert.equal(events[2].zip_button_id,props.triggerId);
  assert.deepEqual(events.slice(2).map(e => [e.funnel_name, e.form_name, e.funnel_step]), [
    ["organic_site", "zipcode-form", undefined], ["medicare_lead_funnel", "zipcode-form", "step_1_zip"],
  ]);
  assert.deepEqual(window.dataLayer.map(e => [e.event, e.page_section, e.coverage_type]),
    [["zip_modal_open", "blog_post", "ms"], ["zip_submitted", "blog_post", "ms"]]);
  assert.equal(window.location.origin, "https://demographics.medicarecompared.com");
  assert.equal(window.location.pathname, "/ms");
  const hash = new URLSearchParams(window.location.hash.slice(1));
  assert.equal(hash.get("distinct_id"), "test visitor");
  assert.equal(hash.get("session_id"), "test session");
});

test("custom homepage buttons retain their original PostHog names and child IDs", () => {
  for (const [component, name, id] of [
    ["ZipFinderSection", "find_plans_in_your_area", "find-plans"],
    ["CTABanner", "get_started_online", "get-started-online"],
  ]) {
    const { load, render, client, modal, events } = fixture();
    client.markPostHogReady();
    const element = render(load("components/" + component + ".tsx").default);
    const trigger = render(modal, find(element, el => el.type === modal).props);
    const wrapper = find(trigger, el => el.type === "span" && el.props.onClick);
    wrapper.props.onClick({ currentTarget: { firstElementChild: wrapper.props.children.props } });
    assert.deepEqual(events.filter(e=>e.name==="organic_cta_clicked").map(e => [e.name, e.cta_name, e.click_id]), [["organic_cta_clicked", name, id]]);
    assert.equal(events.at(-1).zip_button_id,trigger.props["data-track-button"] || wrapper.props["data-track-button"] || wrapper.props.children.props["data-track-button"]);
  }
});

test("Guide CTA keeps its placement and page when the ZIP is submitted twice",async()=>{
  const {render,modal,events,client}=fixture();
  client.markPostHogReady();
  const open=()=>render(modal,{trackingId:"guide-cta",triggerId:"guide-inline-cta",coverageType:"ms",triggerLabel:"Compare"});
  find(open(),el=>el.type==="span"&&el.props.onClick).props.onClick({currentTarget:{}});
  find(open(),el=>el.type==="input").props.onChange({target:{value:"33579"}});
  await new Promise(resolve=>setImmediate(resolve));
  for(let i=0;i<2;i++)find(open(),el=>el.type==="form").props.onSubmit({preventDefault(){}});
  assert.deepEqual(events.filter(e=>e.zip_button_id).map(e=>[e.name,e.zip_button_id,e.page_path]),[
    ["zip_popup_opened","guide-cta","/example/"],["zip_code_submitted","guide-cta","/example/"]
  ]);
});

test("seasonal and default hero tracking follows the rendered button ID", () => {
  const { load, render } = fixture();
  const Hero = load("components/HeroSection.tsx").default;
  for (const primaryCta of [undefined, { label: "Review", id: "seasonal-review", href: "#checklist" }]) {
    const hero = render(Hero, { aepPreview: true, primaryCta });
    const id = primaryCta?.id ?? "aep-hero-options";
    const link = find(hero, el => el.props.id === id);
    assert.equal(link.props["data-track-button"], id);
  }
});

test("header phone clicks use the displayed number and retain GTM and PostHog events", () => {
  for (const header of ["MenuTestTwoHeader", "MenuTestThreeHeader", "HeaderBar"]) {
    const { load, render, window, client, events } = fixture();
    client.markPostHogReady();
    const component = render(load("components/" + header + ".tsx").default);
    const phone = find(component, el => el.props.id === "callInNum");
    const currentTarget = { textContent: " (800) 555-0100 ", href: "tel:+18005550100" };
    phone.props.onClick({ currentTarget });
    assert.deepEqual(events.map(e => [e.name, e.phone_location, e.phone_number, e.click_url]),
      [["phone_number_clicked", "header", "(800) 555-0100", currentTarget.href]]);
    assert.deepEqual(window.dataLayer.map(e => [e.event, e.page_section]), [["phone_click", "header"]]);
  }
});

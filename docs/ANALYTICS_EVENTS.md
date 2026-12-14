# Analytics events

Two sinks, one call site:

- **PostHog** (native, `src/components/PostHogProvider.tsx`, `src/lib/posthog/*`). Requests go
  through `/ingest` (rewrites in `next.config.ts`). Env: `NEXT_PUBLIC_POSTHOG_KEY`, optional
  `NEXT_PUBLIC_POSTHOG_UI_HOST` (see `.env.copy`). No key = PostHog off.
- **GTM dataLayer** (`src/lib/analytics.ts` `pushEvent`) for GA4 / Ads / Bing / Facebook tags in
  GTM-M64G2VVG. Unchanged.

New PostHog events: add the type to `AnalyticsEventMap` (`src/lib/posthog/events.ts`) and send with
`captureEvent()` (`src/lib/posthog/client.ts`). Do not import `posthog-js` elsewhere.

## PostHog events (replace the PostHog tags formerly in GTM)

Every custom event also carries `page_url`, `page_path`, `page_hostname`.

| Event | When | Properties | Formerly (GTM tag) |
|---|---|---|---|
| `$pageview` | every navigation (`capture_pageview: "history_change"`) | PostHog defaults | PostHog Integration |
| `page_viewed` | every page: full load and each client-side route change | — | PostHog - Pageview Event |
| `zip_code_submitted` | `ZipFormModal` submit | funnel_name `organic_site`, form_name `zipcode-form` | PostHog Organic SEO - ZIP Form Submission |
| `form_submitted` | same submit | funnel_name `medicare_lead_funnel`, funnel_step `step_1_zip`, form_name `zipcode-form` | PostHog - Form Submissions |
| `organic_cta_clicked` | `ZipFormModal` opened by a trigger that has a `ctaName` prop | cta_name (the `ctaName`), click_id (id of the trigger element clicked) | PostHog - Organic CTA Clicks |
| `phone_number_clicked` | header phone link (`callInNum`) onClick | phone_location `header`, phone_number (link text), click_url | PostHog – Phone Number Clicked |

To track another CTA as `organic_cta_clicked`, give its `ZipFormModal` a `ctaName`.

### Sitewide build checks

Run `pnpm build` to include the safeguards. Running `next build` directly skips the
post-build checks. The build compares the rendered pages with
[`tracking-baseline.json`](tracking-baseline.json). It scans generated HTML outside
admin/API paths and renders the homepage, blog listing, search and two dynamic
test pages locally from the new build. It makes no requests to the live site.

Each line lists a route's required markers. `@site` represents the standard mobile
and desktop buttons, header and footer phone markers and two Invoca links.
Repeated entries protect separate placements. Extra markers are allowed, but a
duplicate PostHog click ID fails. New standard CMS posts and FAQs must have the
expected article comparison button and site markers. Registered automatic guide
CTAs are checked independently.

The build also verifies the PostHog proxy, production key presence, provider,
GTM and Invoca setup. Tests simulate navigation, phone clicks, ZIP submissions,
tracking events and the cross-domain identity handoff using local test doubles.
These checks cannot verify third-party delivery or configuration in the vendor dashboards.

**When a check fails**, compare the reported path and ID with the last working
deployment. Restore unintended losses in the active template. For intentional
removals, URL changes or new custom placements, run `node scripts/check-site-tracking.cjs --write-baseline`
locally after a fresh Next build. Review `git diff -- docs/tracking-baseline.json`
and keep only the intended changes. Commit the reviewed inventory with the
change, then rerun the build. CI never refreshes the inventory.

### OEP guide safeguards

The build runs `node scripts/check-oep-ctas.cjs` against the five generated pages.
It checks that the article still renders each expected button ID, PostHog CTA name,
guide tracking marker, Invoca phone link and direct recommendation link. Keep the
IDs and names stable when changing the design or switching templates.

For changes to event handlers, also click each placement in a browser with analytics
requests intercepted. Check for one `zip_modal_open` per ZIP trigger and one
`organic_cta_clicked` per closing button with the original `click_id` and `cta_name`.
The guide buttons use `guide-cta` heatmap tracking. The two recommendation links
go directly to the plan finder. Phone links should emit `phone_click` with the
original page section. Scroll past 40% to verify that the Decision Kit stays hidden.

No `identify` on this site: the distinct_id is handed to the demographics app in the URL hash
(`appendPostHogParams`), which identifies the visitor.

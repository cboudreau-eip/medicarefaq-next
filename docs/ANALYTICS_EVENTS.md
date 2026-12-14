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

No `identify` on this site: the distinct_id is handed to the demographics app in the URL hash
(`appendPostHogParams`), which identifies the visitor.

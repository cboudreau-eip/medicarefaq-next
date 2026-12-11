/**
 * PostHog constants. No imports, so next.config.ts can load this file for the
 * /ingest rewrites.
 */

/** PostHog US ingestion host. The browser never calls it directly: see /ingest in next.config.ts. */
export const POSTHOG_API_HOST = "https://us.i.posthog.com";

/** PostHog US static assets host (array.js, recorder, surveys). */
export const POSTHOG_ASSETS_HOST = "https://us-assets.i.posthog.com";

/** Where "open in PostHog" links (toolbar, replay URLs) point. */
export const POSTHOG_UI_HOST_DEFAULT = "https://us.posthog.com";

/** Pinned so PostHog default changes never arrive silently with a package bump. */
export const POSTHOG_DEFAULTS = "2026-01-30" as const;

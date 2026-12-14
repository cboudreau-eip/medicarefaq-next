"use client";
/**
 * PostHog for MedicareFAQ — modelled on unified-lead-app's AnalyticsProvider.
 *
 * Replaces both the old hand-rolled init and the PostHog tags in GTM
 * container GTM-M64G2VVG. Every event those tags sent is now captured here or
 * in src/lib/analytics.ts; see docs/ANALYTICS_EVENTS.md.
 *
 * - Requests go through /ingest (next.config.ts rewrites) so ad blockers that
 *   block *.posthog.com don't drop them.
 * - `$pageview` is automatic on every navigation (capture_pageview:
 *   "history_change"); `page_viewed` fires on every page too (full load and
 *   client-side route change), so per-page reports work on either event.
 * - No identify: visitors stay anonymous here. Their distinct_id is handed to
 *   the demographics app in the URL hash (appendPostHogParams), which
 *   identifies them.
 */
import type { PostHogConfig } from "posthog-js";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, type ReactNode } from "react";

import { captureEvent, markPostHogReady, usePostHogReady } from "@/lib/posthog/client";
import { POSTHOG_DEFAULTS, POSTHOG_UI_HOST_DEFAULT } from "@/lib/posthog/config";

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_UI_HOST = process.env.NEXT_PUBLIC_POSTHOG_UI_HOST || POSTHOG_UI_HOST_DEFAULT;

/** Identity handed over by the previous app: `#distinct_id=…&session_id=…`. */
function readBootstrapFromHash(): PostHogConfig["bootstrap"] | undefined {
  if (typeof window === "undefined") return undefined;
  const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const distinctID = params.get("distinct_id");
  const sessionID = params.get("session_id");
  return distinctID && sessionID ? { distinctID, sessionID } : undefined;
}

function buildOptions(): Partial<PostHogConfig> {
  const bootstrap = readBootstrapFromHash();
  return {
    api_host: "/ingest",
    ui_host: POSTHOG_UI_HOST,
    defaults: POSTHOG_DEFAULTS,
    capture_pageview: "history_change",
    capture_pageleave: true,
    rageclick: true,
    capture_dead_clicks: true,
    capture_exceptions: true,
    // Anonymous visitors don't create person profiles (cost); identified ones do downstream.
    person_profiles: "identified_only",
    loaded: () => markPostHogReady(),
    ...(bootstrap ? { bootstrap } : {}),
  };
}

/** `page_viewed` on every page: the first load and each client-side route change. */
function PageViewed() {
  const ready = usePostHogReady();
  const pathname = usePathname();
  useEffect(() => {
    if (ready) captureEvent("page_viewed", {});
  }, [ready, pathname]);
  return null;
}

export default function PostHogProvider({ children }: { children: ReactNode }) {
  // Read once: the hash is a one-time hand-off token, and a changed options
  // object would make the provider re-initialise.
  const options = useMemo(buildOptions, []);

  // No key (local dev without .env.local): render without analytics.
  if (!POSTHOG_KEY) return <>{children}</>;

  return (
    <PHProvider apiKey={POSTHOG_KEY} options={options}>
      <PageViewed />
      {children}
    </PHProvider>
  );
}

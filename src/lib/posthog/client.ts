"use client";

import posthog from "posthog-js";
import { useSyncExternalStore } from "react";

import type { AnalyticsEventMap, AnalyticsEventName } from "./events";

// Whether posthog.init() has finished. PostHogProvider initialises inside its
// own effect, and React runs child effects first, so a child that checks
// `posthog.__loaded` on mount sees false. `loaded` (wired in
// PostHogProvider.tsx) is the earliest moment the client is usable.
let isReady = false;
const waiters = new Set<() => void>();

// Events captured before init finished (e.g. a click during hydration).
// Bounded so a missing key can never grow it without limit.
const MAX_QUEUED = 50;
const queue: Array<() => void> = [];

/** Wired to posthog's `loaded` option. Not for application code. */
export function markPostHogReady(): void {
  isReady = true;
  for (const notify of waiters) notify();
  waiters.clear();
  for (const send of queue.splice(0)) send();
}

function subscribe(onChange: () => void): () => void {
  waiters.add(onChange);
  return () => {
    waiters.delete(onChange);
  };
}

/** True once init() has completed. Always false on the server. */
export function usePostHogReady(): boolean {
  return useSyncExternalStore(subscribe, () => isReady, () => false);
}

function pageProps() {
  return {
    page_url: window.location.href,
    page_path: window.location.pathname,
    page_hostname: window.location.hostname,
  };
}

/**
 * The one way to send a custom PostHog event. Typed against
 * AnalyticsEventMap. Queues until PostHog has loaded; does nothing when no
 * key is configured (the provider never initialises, so the queue is dropped
 * at its cap).
 */
export function captureEvent<TName extends AnalyticsEventName>(
  event: TName,
  properties: AnalyticsEventMap[TName],
): void {
  if (typeof window === "undefined") return;
  // Page props are read now, not at flush, so a queued event keeps the page it happened on.
  const payload = { ...pageProps(), ...properties };
  const send = () => {
    posthog.capture(event, payload);
  };
  if (isReady) send();
  else if (queue.length < MAX_QUEUED) queue.push(send);
}

/**
 * Appends this visitor's PostHog identity as `#distinct_id=…&session_id=…` so
 * the next app in the funnel (demographics / unified lead app) continues the
 * same person and session. Returns the URL unchanged when PostHog isn't loaded.
 */
export function appendPostHogParams(url: string): string {
  if (!isReady) return url;
  try {
    const distinctId = posthog.get_distinct_id();
    const sessionId = posthog.get_session_id();
    if (!distinctId || !sessionId) return url;
    // String form keeps relative URLs relative; any existing hash is replaced.
    return `${url.split("#")[0]}#distinct_id=${encodeURIComponent(distinctId)}&session_id=${encodeURIComponent(sessionId)}`;
  } catch {
    return url;
  }
}

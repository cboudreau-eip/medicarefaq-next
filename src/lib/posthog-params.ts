/**
 * Cross-domain identity hand-off: appends `#distinct_id=…&session_id=…` to a
 * redirect URL. Implementation lives with the rest of the PostHog client.
 */
export { appendPostHogParams } from "./posthog/client";

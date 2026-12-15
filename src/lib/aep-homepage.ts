import type { AEPBannerStage } from "@/components/AEPStickyBanner";

// Midnight Eastern on the day after the campaign ends.
export const AEP_END = Date.parse("2026-12-08T00:00:00-05:00");

/** The 2026 AEP runs October 15 through December 7, inclusive, in Eastern time. */
export function getAEPHomepageStage(now = new Date()): AEPBannerStage | null {
  if (now.getTime() >= AEP_END) return null;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const day = `${values.year}-${values.month}-${values.day}`;

  if (day < "2026-10-15" || day > "2026-12-07") return null;
  if (day === "2026-12-07") return "dec7";
  if (day === "2026-12-06") return "dec6";
  if (day >= "2026-12-01") return "dec1";
  return "oct15";
}

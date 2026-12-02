import { NextResponse } from "next/server";
import { parseShopperApproved, shopperApprovedUrl, SHOPPER_APPROVED_UNAVAILABLE } from "@/lib/shopper-approved";

function unavailable(reason: string, upstreamStatus?: number) {
  // Never log URLs, credentials, raw provider responses, or Error objects.
  console.warn("Shopper Approved unavailable", { reason, upstreamStatus });
  return NextResponse.json(SHOPPER_APPROVED_UNAVAILABLE, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60", "X-Review-Data": "unavailable" },
  });
}

export async function GET() {
  const url = shopperApprovedUrl(process.env.SHOPPER_APPROVED_SITE_ID ?? "", process.env.SHOPPER_APPROVED_TOKEN ?? "");
  if (!url) return unavailable("missing_or_invalid_configuration");
  try {
    const res = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) {
      let reason = "upstream_http_error";
      if (res.status === 401 || res.status === 403) {
        reason = "upstream_access_denied";
        // Distinguish the provider's credential rejection from a proxy/WAF block.
        const error = await res.json().catch(() => null);
        if (typeof error?.message === "string" && /correct siteid and token/i.test(error.message)) {
          reason = "provider_rejected_site_id_or_api_token";
        }
      }
      return unavailable(reason, res.status);
    }
    const result = parseShopperApproved(await res.json());
    if (!result) return unavailable("invalid_aggregate_response");
    return NextResponse.json(result, {
      headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200", "X-Review-Data": "live" },
    });
  } catch {
    return unavailable("network_timeout_or_invalid_json");
  }
}

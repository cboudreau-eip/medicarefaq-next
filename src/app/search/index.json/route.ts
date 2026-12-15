import { searchIndex } from "@/lib/search-index";

// Rebuild when the CMS publishes. Queries stay in the browser.
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchIndex, {
    headers: { "X-Robots-Tag": "noindex" },
  });
}

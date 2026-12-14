import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const file = await readFile(path.join(process.cwd(), "src/assets/oep-2027/provider-verification-sheet.pdf"));
  const download = new URL(request.url).searchParams.get("download") === "1";
  return new Response(new Uint8Array(file), { headers: {
    "Content-Type": "application/pdf",
    "Content-Disposition": (download ? "attachment" : "inline") + '; filename="medicarefaq-ma-oep-provider-verification-sheet.pdf"',
    "X-Robots-Tag": "noindex, nofollow",
    "Cache-Control": "private, no-store",
  } });
}

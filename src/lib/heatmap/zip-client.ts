import { getDeviceType, getSessionId } from "./browser-session";

type Step = "open" | "started" | "valid" | "compare" | "phone";

async function deliver(body: string) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch("/api/heatmap/track/", {
        method: "POST", keepalive: true, body,
        headers: { "Content-Type": "application/json",
          "x-heatmap-secret": process.env.NEXT_PUBLIC_HEATMAP_TRACK_SECRET || "" },
      });
      if (response.status < 500) return;
    } catch { /* One retry. The server ignores repeated steps. */ }
  }
}

export function beginZip(source: string) {
  try {
    const page = window.location.pathname;
    if (/^\/(admin|api|homepage-[^/]*)(\/|$)/.test(page)) return;
    const context = { session: getSessionId(), device: getDeviceType(), page,
      source: source.toLowerCase().replace(/[^a-z0-9_.:-]+/g, "-").slice(0,160) || "zip-modal" };
    const seen = new Set<Step>();
    const opened = performance.now();
    let elapsed: number | undefined;
    const record = (step: Step | "invalid") => {
      // Retries reuse the same ID. Two separate failed lookups count as two attempts.
      let invalidId: string | undefined;
      if (step === "invalid") {
        if (!globalThis.crypto?.randomUUID) return;
        invalidId = crypto.randomUUID();
      } else {
        if (seen.has(step)) return;
        seen.add(step);
        if (step === "compare") elapsed = Math.round(performance.now() - opened);
      }
      void deliver(JSON.stringify({zipEvent: {...context, steps: [...seen], version: 2, invalidId, elapsed}}));
    };
    record("open");
    return record;
  } catch { /* Storage may be blocked. Never interrupt the form. */ }
}

import type { getDb } from "./db";

const stages = ["open", "started", "valid", "compare", "phone"];
let ready: Promise<void> | undefined;

async function prepare(sql: ReturnType<typeof getDb>) {
  await sql`CREATE TABLE IF NOT EXISTS heatmap_zip_events (
    session_id text NOT NULL, page_path text NOT NULL, source_id text NOT NULL,
    device_type text NOT NULL, stage text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (session_id, page_path, source_id, stage)
  )`;
  await sql`CREATE INDEX IF NOT EXISTS zip_events_time ON heatmap_zip_events(created_at)`;
}

export async function recordZip(sql: ReturnType<typeof getDb>, input: unknown) {
  if (!input || typeof input !== "object") return false;
  const {session, page, source, device, steps} = input as Record<string, unknown>;
  if (typeof session !== "string" || !/^(?:qa-)?[0-9]{13}-[a-z0-9]{1,12}$/.test(session)
    || typeof page !== "string" || !/^\/(?!\/|(?:admin|api|homepage-[^/]*)(?:\/|$))[^?#\s]{0,499}$/.test(page)
    || typeof source !== "string" || !/^[a-z0-9_.:-]{1,160}$/i.test(source)
    || typeof device !== "string" || !["desktop","mobile","tablet"].includes(device)
    || !Array.isArray(steps) || steps.length > stages.length || !steps.includes("open")
    || steps.some(s => !stages.includes(s))
    || (steps.includes("valid") && !steps.includes("started"))
    || (steps.includes("compare") && !steps.includes("valid"))) return false;

  ready ??= prepare(sql).catch(error => { ready = undefined; throw error; });
  await ready;
  // Every upload includes earlier steps so a lost or out-of-order request is harmless.
  await sql`INSERT INTO heatmap_zip_events (session_id,page_path,source_id,device_type,stage)
    SELECT ${session},${page},${source},${device},step FROM unnest(${steps}::text[]) AS step
    ORDER BY step ON CONFLICT DO NOTHING`;
  return true;
}

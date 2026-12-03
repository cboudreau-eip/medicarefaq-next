// Narrow regression check for state-rights corrections in the sixth hub batch.
const fs = require('fs');
const cases = [
  ['mississippi', ['six-month Medigap enrollment opportunity', 'retroactive Part B'], ['Mississippi does not require carriers to offer Medigap']],
  ['nebraska', ['January 1, 2025', 'ESRD-only eligibility'], ['Nebraska does not require insurers to offer Medigap', 'Nebraska does not require Medigap carriers']],
  ['new-mexico', ['January 1, 2027', 'age 65 or older', 'first day of the birthday month'], ['New Mexico has no birthday rule', 'New Mexico does not have a birthday rule', 'HB 90', 'If New Mexico passes']],
  ['wyoming', ['ends 63 days afterward', 'comparable or lesser benefits'], ['Wyoming has no birthday rule', 'Wyoming does not have a birthday rule', 'Wyoming Has No Birthday Rule']],
];
(async () => {
  const results = await Promise.all(cases.map(async ([slug, required, forbidden]) => {
    const url = `https://www.medicarefaq.com/medicare-supplement-plans/${slug}/`;
    const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
    const html = await r.text();
    const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    const checks = { http: r.status === 200, required: required.every(s => text.includes(s)), staleClaimsAbsent: forbidden.every(s => !text.toLowerCase().includes(s.toLowerCase())), backlink: html.includes(`href="/medicare-by-state/${slug}/"`) };
    return { slug, url, checks };
  }));
  const ok = results.every(r => Object.values(r.checks).every(Boolean));
  fs.writeFileSync('docs/state-hubs/batch-six/supporting-page-live-checks.json', JSON.stringify({ checked: new Date().toISOString(), ok, results }, null, 2) + '\n');
  console.log({ ok, results });
  if (!ok) process.exitCode = 1;
})().catch(e => { console.error(e); process.exitCode = 1; });

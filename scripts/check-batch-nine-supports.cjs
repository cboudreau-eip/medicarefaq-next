const fs=require('fs');
const cases=[
 ['arkansas',['requires Medigap access for qualifying people with disabilities'],['Arkansas does not require Medigap']],
 ['maine',['same or lesser benefits','Under-65 Open Enrollment'],['year-round guaranteed issue','switch plans anytime','Can switch to Plan G anytime','Maine does not require carriers']],
 ['new-hampshire',['without regard to age','guaranteed-issue right'],['you will face medical underwriting','follows standard federal rules']],
 ['rhode-island',['Bulletin 2026-02','Under-65 Plan A Protection'],['Rhode Island does not require','you will face medical underwriting','$257 in 2026']],
 ['west-virginia',['24 continuous months','same insurer or an affiliate'],['West Virginia has no birthday','West Virginia does not have a birthday']]
];
(async()=>{const base=process.argv[2]||'https://www.medicarefaq.com';const results=await Promise.all(cases.map(async([slug,required,forbidden])=>{const url=`${base}/medicare-supplement-plans/${slug}/`,r=await fetch(url,{signal:AbortSignal.timeout(30000)}),html=await r.text(),text=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');return{slug,url,checks:{http:r.status===200,required:required.every(s=>text.includes(s)),staleClaimsAbsent:forbidden.every(s=>!text.toLowerCase().includes(s.toLowerCase())),backlink:html.includes(`href="/medicare-by-state/${slug}/"`)}}}));const ok=results.every(r=>Object.values(r.checks).every(Boolean));fs.writeFileSync('docs/state-hubs/batch-nine/supporting-page-live-checks.json',JSON.stringify({checked:new Date().toISOString(),ok,results},null,2)+'\n');console.log(JSON.stringify({ok,results},null,2));if(!ok)process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});

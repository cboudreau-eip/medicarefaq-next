const fs=require('fs');
const cases=[
 ['colorado',['applicants under 65','guaranteed-issue right'],['Colorado only guarantees','approximately 20 health']],
 ['indiana',['one month before through one month after','Under-65 Enrollment Protection'],['Indiana has no birthday rule','Indiana does not have a birthday rule','Indiana does not require Medigap']],
 ['iowa',['current SHIIP guide','guaranteed-issue rights'],['SF 71','Legislation Pending']],
 ['kansas',['age-65 premium','second open enrollment'],['Kansas insurers are not required']],
 ['south-carolina',['South Carolina Health Insurance Pool','state program administered'],['South Carolina does not require carriers']]
];
(async()=>{const base=process.argv[2]||'https://www.medicarefaq.com';const results=await Promise.all(cases.map(async([slug,required,forbidden])=>{const url=`${base}/medicare-supplement-plans/${slug}/`,r=await fetch(url,{signal:AbortSignal.timeout(30000)}),html=await r.text(),text=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');return{slug,url,checks:{http:r.status===200,required:required.every(s=>text.includes(s)),staleClaimsAbsent:forbidden.every(s=>!text.toLowerCase().includes(s.toLowerCase())),backlink:html.includes(`href="/medicare-by-state/${slug}/"`)}}}));const ok=results.every(r=>Object.values(r.checks).every(Boolean));fs.writeFileSync('docs/state-hubs/batch-eight/supporting-page-live-checks.json',JSON.stringify({checked:new Date().toISOString(),ok,results},null,2)+'\n');console.log(JSON.stringify({ok,results},null,2));if(!ok)process.exitCode=1;})().catch(e=>{console.error(e);process.exitCode=1});

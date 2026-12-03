// Regression checks for the narrow state-rule repairs accompanying batch seven.
const fs=require('fs');
const cases=[
 ['hawaii',['without regard to age'],['Hawaii does not require insurers to offer Medigap']],
 ['massachusetts',['Supplement 1 includes the Part B deductible','current availability'],['the most comprehensive plan, equivalent to Plan G','no underwriting ever']],
 ['vermont',['does not guarantee acceptance','medically underwritten'],['year-round guaranteed issue','permanent flexibility','no risk of being locked']],
 ['wisconsin',['regardless of age','optional rider'],['community rating required','requires community rating','Wisconsin prohibits Part B excess charges']],
 ['washington',[],[]]
];
(async()=>{
 const base=process.argv[2]||'https://www.medicarefaq.com';
 const results=await Promise.all(cases.map(async([slug,required,forbidden])=>{
  const url=`${base}/medicare-supplement-plans/${slug}/`,r=await fetch(url,{signal:AbortSignal.timeout(30000)}),html=await r.text();
  const text=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
  return{slug,url,checks:{http:r.status===200,required:required.every(s=>text.includes(s)),staleClaimsAbsent:forbidden.every(s=>!text.toLowerCase().includes(s.toLowerCase())),backlink:html.includes(`href="/medicare-by-state/${slug}/"`)}};
 }));
 const blog=await fetch(`${base}/blog/hmsa-plan-termination-may-raise-costs-for-hawaii-seniors/`);const blogBacklink=blog.status===200&&(await blog.text()).includes('href="/medicare-by-state/hawaii/"');
 const ok=blogBacklink&&results.every(r=>Object.values(r.checks).every(Boolean));
 fs.writeFileSync('docs/state-hubs/batch-seven/supporting-page-live-checks.json',JSON.stringify({checked:new Date().toISOString(),ok,blogBacklink,results},null,2)+'\n');console.log({ok,blogBacklink,results});if(!ok)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});

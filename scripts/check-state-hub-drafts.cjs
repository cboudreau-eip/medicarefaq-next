// Prepublication checks against authored content and existing repository routes.
const fs=require('fs'),path=require('path'),assert=require('assert');
const states=process.argv.slice(2);const reports=[];
(async()=>{
for(const slug of states){
 const d=JSON.parse(fs.readFileSync(`src/data/state-hubs/${slug}.json`));
 const text=JSON.stringify(d.sections),ids=d.sections.filter(s=>s.id).map(s=>s.id);
 assert.equal(ids.length,new Set(ids).size,slug+' duplicate anchors');
 assert(d.tableOfContents.every(t=>ids.includes(t.id)),slug+' toc');
 assert.equal(d.sections.filter(s=>s.type==='callout').length,1);
 const cta=d.sections.findIndex(s=>s.type==='callout');
 const words=JSON.stringify(d.sections).split(/\s+/).length;
 assert(JSON.stringify(d.sections.slice(0,cta)).split(/\s+/).length/words<.3);
 assert(cta>d.sections.findIndex(s=>s.id==='coverage-options')+2);
 assert(!/TODO|Lorem ipsum|\[INSERT/.test(text));
 const paths=[...text.matchAll(/\]\((\/[^)]+)\)/g)].map(m=>m[1]);
 for(const p of paths)if(!fs.existsSync(path.join('src/app',p,'page.tsx'))){const r=await fetch('https://www.medicarefaq.com'+p);assert.equal(r.status,200,slug+' unavailable dynamic route '+p);}
 if(d.related)for(const c of d.related)assert(fs.existsSync(path.join('src/app',c.href,'page.tsx')),c.href);
 assert(text.includes('Carrier example')&&text.includes('Plan N'));
 if(slug==='minnesota')assert(text.includes('Extended Basic')&&text.includes('optional riders')&&!text.includes('Standard Plan G'));
 else if(slug==='massachusetts')assert(text.includes('Supplement 1A')&&text.includes('Core')&&!text.includes('Standard Plan G'));
 else if(slug==='wisconsin')assert(text.includes('Basic Plan')&&text.includes('rider')&&!text.includes('Standard Plan G'));
 else assert(text.includes('Standard Plan G'));
 assert(text.includes('National')&&text.includes('County, service area and plan'));
 assert(!/\/(maryland|virginia)\/plan-[gn]\//.test(text));
 reports.push({slug,words,internalDestinations:[...new Set(paths)],ok:true});
}
fs.writeFileSync(process.env.HUB_CHECK_REPORT || 'docs/state-hubs/batch-two/draft-checks.json',JSON.stringify({checked:new Date().toISOString(),reports},null,2)+'\n');
console.log(reports);
})().catch(e=>{console.error(e);process.exitCode=1});

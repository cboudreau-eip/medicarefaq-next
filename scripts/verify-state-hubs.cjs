// Checks rendered output, visible FAQ/schema parity, CTA placement and internal destinations.
// Usage: node scripts/verify-state-hubs.cjs <base-url> <report-path> [comma-separated-slugs]
const fs=require('fs'),path=require('path');
const base=process.argv[2]||'http://127.0.0.1:3025';
const report=process.argv[3]||'docs/state-hubs/local-checks.json';
const states=process.argv[4]?.split(',')||['florida','texas','california','new-york','ohio'];
const plain=s=>s.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
async function get(url){for(let attempt=1;attempt<=3;attempt++){try{const r=await fetch(url,{signal:AbortSignal.timeout(240000)});return {status:r.status,url:r.url,html:await r.text()}}catch(e){if(attempt===3)throw e;console.log('Retrying timed-out request',url);}}}
(async()=>{const rows=[];const links=new Set();
for(const slug of states){
 const data=require('../src/data/state-hubs/'+slug+'.json');
 const route='/medicare-by-state/'+slug+'/';
 const r=await get(base+route),html=r.html;
 const article=html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1]||'';
 const canonical=html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
 const title=plain(html.match(/<title>([\s\S]*?)<\/title>/)?.[1]||'');
 const description=html.match(/<meta name="description" content="([^"]*)"/)?.[1];
 const scripts=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]));
 const graph=scripts.flatMap(s=>s['@graph']||[s]);
 const faq=graph.find(s=>s['@type']==='FAQPage');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 const anchors=[...article.matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);
 const toc=data.tableOfContents.map(x=>x.id);
 const ctaIndex=article.indexOf('id="guide-inline-cta"');
 const before=plain(article.slice(0,ctaIndex)).split(/\s+/).length,total=plain(article).split(/\s+/).length;
 const checks={http:r.status===200,h1:(html.match(/<h1\b/g)||[]).length===1,title:title===data.title+' | MedicareFAQ',description:plain(description||'')===data.description,canonical:canonical==='https://www.medicarefaq.com'+route,
  schemaTypes:['WebPage','BreadcrumbList','FAQPage'].every(t=>graph.some(x=>x['@type']===t)),faqParity:faq?.mainEntity.length===2&&faq.mainEntity.every(q=>plain(article).includes(q.name)&&plain(article).includes(q.acceptedAnswer.text)),
  uniqueIds:ids.length===new Set(ids).size,anchors:[...toc,...anchors].every(id=>ids.includes(id)),cta:ctaIndex>0&&(article.match(/data-track-button="guide-cta"/g)||[]).length===2,ctaAfterIntroduction:ctaIndex>article.indexOf('id="coverage-options"'),ctaFirst30Percent:before/total<=.3,noPlaceholders:!/(TODO|\[INSERT|Lorem ipsum|Preview CTA)/i.test(article),indexable:!/<meta name="robots" content="[^"]*noindex/.test(html)};
 for(const m of article.matchAll(/href="(\/[^"#]*)"/g))links.add(m[1].replace(/&amp;/g,'&'));
 rows.push({slug,url:base+route,checks,words:total,ctaFraction:+(before/total).toFixed(3),title});console.log(slug,checks);
 fs.mkdirSync(path.dirname(report),{recursive:true});fs.writeFileSync(report,JSON.stringify({checked:new Date().toISOString(),base,ok:false,status:'in-progress',rows},null,2)+'\n');
}
const linkResults=[];for(const link of links){const r=await get(base+link);linkResults.push({path:link,status:r.status});console.log('Link',r.status,link);}
const backlinks=[];for(const slug of states){const data=require('../src/data/state-hubs/'+slug+'.json');const prefix='/medicare-supplement-plans/'+slug+'/';const paths=data.related?[...new Set([prefix,...data.related.map(c=>c.href).filter(p=>p.startsWith(prefix))])]:['','plan-g/','plan-n/'].map(s=>prefix+s);for(const p of paths){const r=await get(base+p);backlinks.push({path:p,status:r.status,hasHubLink:r.html.includes('href="/medicare-by-state/'+slug+'/"')});}}
const sitemap=await get(base+'/sitemaps/pages/');const sitemapOk=states.every(s=>sitemap.html.includes('/medicare-by-state/'+s+'/'));
const ok=rows.every(r=>Object.values(r.checks).every(Boolean))&&linkResults.every(r=>r.status===200)&&backlinks.every(r=>r.status===200&&r.hasHubLink)&&sitemapOk;
fs.mkdirSync(path.dirname(report),{recursive:true});fs.writeFileSync(report,JSON.stringify({checked:new Date().toISOString(),base,ok,rows,linkResults,backlinks,sitemapOk},null,2)+'\n');console.log('PASS:',ok,'links',linkResults.length,'backlinks',backlinks.length);if(!ok)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});

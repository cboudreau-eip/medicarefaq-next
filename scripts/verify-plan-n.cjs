const fs=require('node:fs'),assert=require('node:assert/strict'),parse=require('next/dist/compiled/node-html-parser').parse;
const batch=process.argv[4]||'1';
const isG=batch.startsWith('g');
assert(['1','2','g1','g2'].includes(batch));
const check=require('./check-state-prose.cjs'),dir=isG?'docs/plan-g-'+batch.slice(1)+'/':'docs/plan-n-'+batch+'/',mode=process.argv[2],live='https://www.medicarefaq.com',base=process.argv[3]||live;
const save=(n,v)=>fs.writeFileSync(dir+n+'.json',JSON.stringify(v,null,2)+'\n');
fs.mkdirSync(dir,{recursive:true});
const targets=(batch.endsWith('2')?["pennsylvania","north-carolina","new-york","california","illinois"]:['michigan','texas','ohio','florida','georgia']).map(s=>s+(isG?'-plan-g':'-plan-n'));
const routes=fs.readdirSync('src/app/medicare-supplement-plans').flatMap(slug=>['plan-g','plan-n'].map(letter=>({slug,key:slug+'-'+letter,path:'/medicare-supplement-plans/'+slug+'/'+letter+'/'}))).filter(r=>fs.existsSync('src/app'+r.path+'page.tsx'));
const manifest=routes.filter(x=>targets.includes(x.key));assert.equal(manifest.length,5);
async function get(url){const r=await fetch(url,{signal:AbortSignal.timeout(180000)});assert.equal(r.status,200,url);assert.equal(r.url,url);return r.text()}
function extract(html,r){
 const body=parse(html).querySelector('main');
 for(let x of body.querySelectorAll('nav,aside,footer,header,form,table,button,script,style,[id*="inline-cta"],[id="sources"],[aria-label="Breadcrumb"]'))x.remove();
 const sections=body.querySelectorAll('p,li').filter(x=>!x.querySelector('p,li')&&x.text.trim().split(/\s+/).length>=6&&!/^(Sources?:|Sources checked|Last updated|Comparing Medicare Supplement plans\?)/i.test(x.text.trim())).map(x=>({type:'paragraph',content:x.text.trim()}));
 assert(sections.length,r.key);return {...r,sections,faqs:[]}
}
async function run(){
 console.log(routes.length,'pages');const docs=[],checks=[],links=new Set();
 for(let r of routes){
 let target=targets.includes(r.key);
 if(mode==='local'&&!target){docs.push(JSON.parse(fs.readFileSync(dir+'peers.json')).find(x=>x.key===r.key));continue}
 let html=await get((target?base:live)+r.path);
 docs.push(extract(html,r));
 if(!target||mode==='before')continue;
 let doc=parse(html),body=doc.querySelector('main'),article=body.querySelector('article'),d=JSON.parse(fs.readFileSync((isG?'src/data/plan-g/':'src/data/plan-n/')+r.slug+'.json'));
 const schemas=doc.querySelectorAll('script[type="application/ld+json"]').map(x=>JSON.parse(x.innerHTML)).flatMap(x=>x['@graph']||x);
 let cta=body.querySelector('#guide-inline-cta');
 assert(article&&cta,r.key+' content or CTA');
 // Ignore JSON-LD in main. Measure the guide within the visible article.
 const fraction=article.text.indexOf(cta.text)/article.text.length;
 const clean=t=>t.replace(/\s+/g,' ').trim();
 const tests={oneTitle:body.querySelectorAll('h1').length===1&&body.querySelector('h1').text===d.title,meta:doc.querySelector('title').text.includes(d.title)&&doc.querySelector('meta[name="description"]').getAttribute('content')===d.description,canonical:doc.querySelector('link[rel="canonical"]').getAttribute('href')===live+r.path,robots:!doc.querySelector('meta[name="robots"]')?.getAttribute('content').includes('noindex'),schema:['Article','BreadcrumbList','FAQPage'].every(t=>schemas.some(s=>s['@type']===t)),faq:schemas.some(s=>s['@type']==='FAQPage'&&s.mainEntity.length===d.faqs.length&&s.mainEntity.every(q=>article.text.includes(q.acceptedAnswer.text))),copy:d.sections.every(s=>s.slice(1).every(p=>clean(article.text).includes(clean(p)))),table:d.rates.every(([name,n,g])=>[name,n,g].every(v=>article.querySelector('table').text.includes(v))),accuracy:['$283','$292','$20','$50','excess charges','Plan G'].every(v=>article.text.includes(v))&&!/\$257\b|Plan N is the most common alternative to Plan N|covers everything except/i.test(body.text),tracking:!!body.querySelector('[data-track-button="guide-cta"]')&&fraction>0&&fraction<.3,hub:!!body.querySelector('a[href="/medicare-by-state/'+r.slug+'/"]')};
 for(let a of body.querySelectorAll('a[href]')){let u=a.getAttribute('href');if(u.startsWith('/')||u.startsWith('https://'))links.add(u.startsWith('/')?live+u:u)}
 if(isG){
   const rows=article.querySelectorAll('table tr').map(row=>row.querySelectorAll('th,td').map(c=>clean(c.text)));
   tests.columns=JSON.stringify(rows)===JSON.stringify([[r.slug==='illinois'?'ZIP prefix':'Insurer','Plan G','Plan N'],...d.rates.map(([c,n,g])=>[c,g,n])]);
   tests.letter=article.querySelector('nav').text.trim().endsWith('Plan G')&&!!article.querySelector('a[href="/medicare-supplement-plans/'+r.slug+'/plan-n/"]');
   tests.thresholds=['$2,950','$3,050'].every(v=>article.text.includes(v));
   tests.buttons=['hero','mid','enroll','bottom'].every(pos=>article.querySelector('#'+d.abbr+'-plan-g-'+pos+'-compare')?.text.includes('Plan G'));
 }
 console.log(r.key,fraction,Object.keys(tests).filter(k=>!tests[k]));checks.push({key:r.key,tests,fraction})
 }
 const profiles=docs.map(check.profile);
 const scores=targets.map(key=>{let a=profiles.find(x=>x.key===key),all=profiles.filter(b=>b!==a).map(b=>({peer:b.key,percent:100*a.grams.filter(g=>b.set.has(g)).length/a.grams.length})).sort((a,b)=>b.percent-a.percent);return {key,closest:all[0],samePlan:all.find(x=>x.peer.endsWith(isG?'-plan-g':'-plan-n'))}});
 if(mode==='before'&&isG){
 const ranking=profiles.filter(a=>a.key.endsWith('-plan-g')).map(a=>({key:a.key,max:Math.max(...profiles.filter(b=>a!==b).map(b=>100*a.grams.filter(g=>b.set.has(g)).length/a.grams.length))})).sort((a,b)=>b.max-a.max);
 save('ranking',ranking);console.log(ranking);
 assert.deepEqual(ranking.slice(0,5).map(r=>r.key).sort(),[...targets].sort());
}
console.log(scores);save(mode+'-scores',scores);
 if(mode==='before'){save('manifest',manifest);save('peers',docs.filter(x=>!targets.includes(x.key)));return}
 if(mode==='local')save('local-pages',docs);
 check(manifest,dir+mode+'-check.json',docs);
 const results=[];let urls=[...links];async function worker(){while(urls.length){let url=urls.pop();try{let x=await fetch(url,{signal:AbortSignal.timeout(25000)});await x.body?.cancel();results.push({url,status:x.status,final:x.url})}catch{results.push({url,status:0})}}}
 await Promise.all(Array.from({length:4},worker));console.log(results.filter(x=>x.status!==200));save(mode+'-tests',{base,checks,results});assert(checks.every(c=>Object.values(c.tests).every(Boolean)));assert(results.filter(x=>x.url.startsWith(live)).every(x=>x.status===200));
}
run().catch(e=>{console.error(e);process.exitCode=1})

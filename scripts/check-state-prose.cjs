// Run from the project root with a batch manifest. Compare every target with
// all available peers in its topic, in both directions, before rounding.
const fs = require('node:fs');
const path = require('node:path');
const folder = 'src/data/state-supports';
const names = fs.readdirSync('src/data/state-hubs').filter(x => x.endsWith('.json'))
  .map(x => x.slice(0,-5).replaceAll('-',' ')).sort((a,b) => b.length-a.length);
const states = new RegExp('\\b(' + names.join('|') + ')\\b','gi');

function profile(d) {
  const end = d.sections.findIndex(x => x.id === 'sources');
  const blocks = d.sections.slice(0,end < 0 ? undefined : end)
    .flatMap(x => x.type === 'paragraph' ? [x.content] : x.type === 'list' ? x.items : [])
    .concat(d.faqs.map(x => x.a)).filter(Boolean);
  const words = blocks.map(x => x.replace(/\]\([^)]+\)/g,']').toLowerCase()
    .replace(states,'STATE').replace(/\$?[\d,.]*\d+/g,'NUM')
    .replace(/[^\p{L}\d ]/gu,' ').replace(/\s+/g,' ').trim()).join(' ').split(' ');
  if (words.length < 8) throw Error('Insufficient prose in ' + d.key);
  const grams = words.slice(7).map((_,i) => words.slice(i,i+8).join(' '));
  return {key:d.key, topic:d.key.slice(d.slug.length+1), grams, set:new Set(grams)};
}

function check(manifest, output, medigapPages) {
  const targets = new Set(manifest.map(x => x.key));
  if (!targets.size || targets.size !== manifest.length) throw Error('Empty or duplicate targets');
  const docs = medigapPages || fs.readdirSync(folder).filter(x => x.endsWith('.json'))
    .map(x => JSON.parse(fs.readFileSync(path.join(folder,x))));
  if ([...targets].some(key => key.endsWith('-part-d'))) {
    docs.push({...JSON.parse(fs.readFileSync('src/data/illinois-part-d.json')),slug:'illinois',key:'illinois-part-d'});
  }
  if (!medigapPages && [...targets].some(k=>k.endsWith('-changing-coverage')) && !docs.some(d=>d.key==='illinois-changing-coverage')) {
    docs.push({...JSON.parse(fs.readFileSync('src/data/illinois-changing-coverage.json')),slug:'illinois',key:'illinois-changing-coverage'});
  }
  if (!medigapPages && [...targets].some(k=>k.endsWith('-under-65')) && !docs.some(d=>d.key==='illinois-under-65')) {
    docs.push({...JSON.parse(fs.readFileSync('src/data/illinois-under-65.json')),slug:'illinois',key:'illinois-under-65'});
  }
  if (!medigapPages && [...targets].some(k=>k.endsWith('-cost-help')) && !docs.some(d=>d.key==='illinois-cost-help')) {
    docs.push({...JSON.parse(fs.readFileSync('src/data/illinois-cost-help.json')),slug:'illinois',key:'illinois-cost-help'});
  }
  const topics = new Set(docs.filter(x => targets.has(x.key)).map(x => x.key.slice(x.slug.length+1)));
  const peers = medigapPages
    ? docs.filter(x => /-plan-[gn]$/.test(x.key)).map(x => ({...profile(x),topic:'medigap-gn'}))
    : docs.filter(x => topics.has(x.key.slice(x.slug.length+1))).map(profile);
  if (medigapPages && (peers.length <= targets.size || !peers.some(p => p.key.endsWith('-plan-g')))) throw Error('Missing Medigap peers');
  const rows = [];
  for (const key of targets) {
    const a = peers.find(x => x.key === key);
    if (!a) throw Error('Missing page ' + key);
    for (const b of peers) {
      if (a.topic !== b.topic || a.key === b.key) continue;
      if (targets.has(b.key) && b.key < key) continue;
      for (const [from,to] of [[a,b],[b,a]]) {
        const matched = from.grams.filter(g => to.set.has(g)).length;
        const total = from.grams.length;
        rows.push({from:from.key,to:to.key,matched,total,percent:100*matched/total,pass:matched*100 < 40*total});
      }
    }
  }
  const report = {limitExclusive:40,pass:rows.every(x => x.pass),rows};
  if (output) fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n');
  for (const row of rows.filter(x => !x.pass)) console.error(row.from,row.to,row.percent.toFixed(2));
  if (!report.pass) throw Error('Shared prose reached 40%. Rewrite and rerun before release.');
  console.log('Prose check passed for',rows.length,'directed comparisons');
}
module.exports = check;
module.exports.profile = profile;
if (require.main === module) check(JSON.parse(fs.readFileSync(process.argv[2])),process.argv[3],
  process.argv[4] ? JSON.parse(fs.readFileSync(process.argv[4])) : undefined);

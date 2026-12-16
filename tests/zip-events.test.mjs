import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import ts from 'typescript';
const require=createRequire(import.meta.url);

test('ZIP popup tracks milestones once, rejects stale validation and guards submission',async()=>{
  const slots=[], uploads=[];
  let cursor, timer, redirects=0;
  const hooks={
    useState(initial){const i=cursor++;return [slots[i]??=initial,v=>slots[i]=v]},
    useRef(initial){return slots[cursor++]??={current:initial}},
    useEffect(){},useCallback:f=>f
  };
  const noop=()=>{};
  const libs={react:hooks,'react-dom':{createPortal:x=>x},
    '@/lib/analytics':{trackZipModalOpen:noop,trackPhoneClick:noop,trackZipSubmitted:noop},
    '@/lib/posthog/client':{captureEvent:noop},
    '@/lib/demographics-redirect':{redirectToDemographics:()=>redirects++},
    './browser-session':{getSessionId:()=> '1700000000000-abc',getDeviceType:()=> 'mobile'}};
  function load(path){
    const exports={};
    const code=ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{
      module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
    vm.runInNewContext(code,{exports,crypto:require('node:crypto'),performance,require:n=>libs[n]??require(n),document:{body:{}},
      window:{location:{pathname:'/test/'}},process:{env:{}},setTimeout:f=>timer=f,clearTimeout:noop,
      fetch:async(url,opts)=>{
        if(opts){uploads.push(JSON.parse(opts.body).zipEvent);return {status:uploads.length===1?503:200}}
        return {ok:!url.endsWith('99999'),json:async()=>({valid:url.endsWith('33579')})};
      }});
    return exports;
  }
  libs['@/lib/heatmap/zip-client']=load('src/lib/heatmap/zip-client.ts');
  const Modal=load('src/components/ZipFormModal.tsx').default;
  function find(type){
    cursor=0;
    function walk(el){
      if(!el?.props)return;
      if(el.type===type)return el.props;
      return [el.props.children].flat().map(walk).find(Boolean);
    }
    return walk(Modal({coverageType:'ms',trackingId:'guide-cta',triggerLabel:'Compare'}));
  }
  find('span').onClick({currentTarget:{}});
  await Promise.resolve();
  const change=value=>find('input').onChange({target:{value}});
  change('3');change('33579');
  const stale=timer();
  change('00000');await stale;await timer();
  find('form').onSubmit({preventDefault:noop});
  assert.equal(redirects,0);
  assert.deepEqual(uploads.map(x=>x.steps.at(-1)).sort(),['open','open','started','started']);
  assert.ok(uploads.at(-1).invalidId);
  change('99999');await timer();
  assert.equal(uploads.length,4);
  change('00000');await timer();
  assert.notEqual(uploads.at(-1).invalidId,uploads.at(-2).invalidId);
  change('33579');await timer();
  const phone=find('a');phone.onClick();phone.onClick();
  const form=find('form');
  form.onSubmit({preventDefault:noop});form.onSubmit({preventDefault:noop});
  assert.equal(redirects,1);
  assert.deepEqual(uploads.at(-1).steps,['open','started','valid','phone','compare']);
  assert.equal(uploads.length,8);
  assert.ok(Number.isInteger(uploads.at(-1).elapsed));
  assert.equal(uploads.at(-1).version,2);
  assert.equal(uploads.at(-1).source,'guide-cta');
  assert.equal(uploads.at(-1).device,'mobile');
  assert.ok(!JSON.stringify(uploads).includes('33579'));
});

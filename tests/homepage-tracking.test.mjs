import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createRequire} from 'node:module';
import ts from 'typescript';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
const require=createRequire(import.meta.url);
const code=ts.transpileModule(fs.readFileSync('src/components/ZipFormModal.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
const exports={};
vm.runInNewContext(code,{exports,require:(name)=>name.startsWith('@/lib/')?{}:require(name)});
const Modal=exports.default;
test('custom and default form triggers each expose one permanent marker without nesting buttons',()=>{
  for(const props of [{trigger:React.createElement('button',null,'Compare plans')},{triggerLabel:'Compare plans'}]){
    const html=renderToStaticMarkup(React.createElement(Modal,{...props,trackingId:'home-find-plans',coverageType:'ms',title:'Compare'}));
    assert.equal((html.match(/data-track-button="home-find-plans"/g)||[]).length,1);
    assert.equal((html.match(/<button/g)||[]).length,1);
    assert.match(html,/Compare plans/);
  }
});
test('untracked custom triggers remain untagged',()=>{
  const html=renderToStaticMarkup(React.createElement(Modal,{trigger:React.createElement('button',null,'Compare'),coverageType:'ms',title:'Compare'}));
  assert.doesNotMatch(html,/data-track-button/);
});

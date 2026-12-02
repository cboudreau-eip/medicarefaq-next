import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function compile(file, globals = {}) {
  const code = ts.transpileModule(fs.readFileSync(new URL(file, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  vm.runInNewContext(code, { exports, URL, AbortSignal, ...globals });
  return exports;
}
const helpers = compile('../src/lib/shopper-approved.ts');
test('credentials are trimmed and encoded without changing token contents', () => {
  const url = helpers.shopperApprovedUrl(' 123\n', ' a+b&c=\n');
  assert.equal(url.pathname, '/aggregates/reviews/123');
  assert.equal(url.searchParams.get('token'), 'a+b&c=');
  assert.equal(url.searchParams.get('xml'), 'false');
  assert.equal(helpers.shopperApprovedUrl('../123', 'token'), null);
  assert.equal(helpers.shopperApprovedUrl('123', '  '), null);
});
test('invalid statistics never turn into fabricated review data', () => {
  for (const data of [{}, {error_code:403}, {total_reviews:-1,average_rating:5}, {total_reviews:null,average_rating:5}, {total_reviews:10,average_rating:6}]) {
    assert.equal(helpers.parseShopperApproved(data), null);
  }
  const result = helpers.parseShopperApproved({total_reviews:'27', average_rating:'4.7'});
  assert.equal(result.totalReviews,27);
  assert.equal(result.averageRating,4.7);
  assert.equal(result.stars,null);
});
function route(fetch) {
  const warnings=[];
  const api=compile('../src/app/api/shopper-approved/route.ts', {
    require:name=>name==='next/server'?{NextResponse:{json:(data,options)=>({data,options})}}:helpers,
    process:{env:{SHOPPER_APPROVED_SITE_ID:'123\n',SHOPPER_APPROVED_TOKEN:'private-token\n'}},
    console:{warn:(...args)=>warnings.push(args)},fetch,
  });
  return {...api,warnings};
}
test('403 remains unavailable and diagnostics never leak credentials', async () => {
  const api=route(async()=>({ok:false,status:403,json:async()=>({message:'You are not authorized to view this response. Please ensure you are using the correct siteId and token.'})}));
  const response=await api.GET();
  assert.equal(response.data.status,'unavailable');
  assert.equal(response.data.totalReviews,null);
  assert.match(JSON.stringify(api.warnings),/provider_rejected_site_id_or_api_token/);
  assert.doesNotMatch(JSON.stringify(api.warnings),/private-token/);
  assert.match(response.options.headers['Cache-Control'],/s-maxage=300/);
});
test('valid upstream aggregates are delivered as live data', async () => {
  const api=route(async(url,opts)=>{
    assert.equal(url.searchParams.get('token'),'private-token');
    assert.equal(opts.next.revalidate,3600);
    return {ok:true,json:async()=>({total_reviews:10,average_rating:4.8,'5_star':8,'4_star':2,'3_star':0,'2_star':0,'1_star':0})};
  });
  const response=await api.GET();
  assert.equal(response.data.status,'live');
  assert.equal(response.data.stars[5],8);
  assert.equal(api.warnings.length,0);
});
test('network errors containing secret URLs are not logged', async () => {
  const api=route(async()=>{throw Error('https://example.invalid/?token=private-token')});
  assert.equal((await api.GET()).data.totalReviews,null);
  assert.doesNotMatch(JSON.stringify(api.warnings),/private-token|example.invalid/);
});
test('HTML access blocks are not misdiagnosed as invalid credentials', async () => {
  const api=route(async()=>({ok:false,status:403,json:async()=>{throw Error('HTML')}}));
  assert.equal((await api.GET()).data.status,'unavailable');
  assert.match(JSON.stringify(api.warnings),/upstream_access_denied/);
  assert.doesNotMatch(JSON.stringify(api.warnings),/provider_rejected/);
});

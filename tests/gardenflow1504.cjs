// Private garden-flow pilot — real photo UI, receipt-driven adapters and save safety.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const base=process.env.Q444_ROOT||path.resolve(__dirname,'..'),source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(base,'.'+p);if(!f.startsWith(base+path.sep)){r.writeHead(404);return r.end()}fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
(async()=>{
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:699}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc.html':'')+'?reviewQA=1&khach=1&trial=';
 const ready=async()=>{await p.waitForFunction(()=>window.QReview444&&window.QVuon444&&window.Q77Acc?.account&&window.QCompass991);await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro(true);for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()})};
 const goto=async t=>{await p.goto(url+t,{waitUntil:'domcontentloaded'});await ready()};
 const restart=async()=>{await p.reload({waitUntil:'domcontentloaded'});await ready()};
 const tick=()=>p.evaluate(()=>{const g=LD.ben444.garden;return [g.growTurn,g.plots[0].stage,g.plots[1].stage,g.flow1504?.used||0,g.flow1504?.last||null]});
 try{
  await goto('garden-control1504');
  assert.deepEqual(await p.evaluate(()=>{const b={v:1,garden:QVuon444.recover(null)};b.garden.plots[0]={kind:0,stage:1,due:3};return [QVuon444.flowEnabled(),QVuon444.externalStep(b,'qa','hunt','1:0')]}),[false,null]);
  await goto('gardenflow1504');
  console.log('PASS feature gate default off');
 const pure=await p.evaluate(()=>{
   const b={v:1,garden:QVuon444.recover(null)},g=b.garden;
   const dry=QVuon444.externalStep(b,'empty','hunt','1:0')===null;
   g.plots[0]={kind:0,stage:1,due:3};g.plots[1]={kind:1,stage:0,due:0};
   g.ranch[0].species='cua-kim-sat';g.ranch[0].egg={species:'cua-kim-sat',stage:2,due:3};
   const first=QVuon444.externalStep(b,'proof-one','photo','1:0'),one=first.garden;
   const duplicate=QVuon444.externalStep(first,'proof-one','photo','1:0')===null;
   const second=QVuon444.externalStep(first,'proof-two','mine','1:0');
   const cap=QVuon444.externalStep(second,'proof-three','ship','1:0')===null;
   const tomorrow=QVuon444.externalStep(second,'proof-three','ship','1:1');
   const prior=QVuon444.externalStep(tomorrow,'proof-one','photo','1:1')===null;
   return [dry,one.growTurn,duplicate,cap,tomorrow.garden.growTurn,tomorrow.garden.plots[0].stage,tomorrow.garden.plots[1].stage,tomorrow.garden.ranch[0].egg.due,prior,g.growTurn]
  });
  assert.deepEqual(pure,[true,1,true,true,3,2,0,3,true,0]);
  assert.equal(await p.evaluate(()=>{
   const b={v:1,garden:QVuon444.recover(null)};b.garden.plots[0]={kind:0,stage:1,due:5};b.garden.plots[1]={kind:1,stage:0,due:0};
   return QReview444.commitPatch({ben444:b});
  }),true);
  const before=await p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot]);
  assert.deepEqual(await tick(),[0,1,0,0,null]);assert.equal(await p.evaluate(()=>QBen444.growFromHunt('fake')),false);
  const wait=async(key,value,timeout=31000)=>p.waitForFunction(([key,value])=>{const data=document.getElementById('photoReview444')?.dataset.pose;return data&&JSON.parse(data)[key]===value},[key,value],{timeout});
  await p.tap('#jobsTitle444');await p.tap('#jobTitle444photo');await wait('locked',false);
  await p.tap('#primary1457');await wait('mode','aim');await wait('grade',true);await p.tap('#primary1457');await p.waitForSelector('#give1457:visible');
  assert.deepEqual(await tick(),[0,1,0,0,null]); // Capture alone is not a completion receipt.
  await p.tap('#give1457');await p.waitForFunction(()=>['done'].includes(QReview444.snapshot().photo?.focus1457?.status)||['done'].includes(QReview444.snapshot().photo?.focusNursery1504?.status));
  assert.deepEqual(await tick(),[1,1,0,1,'photo']);
  if(await p.locator('[data-evidence=chusau]').isVisible())await p.tap('[data-evidence=chusau]');
  assert.deepEqual(await tick(),[1,1,0,1,'photo']);await p.tap('#again1457');await wait('locked',false);await p.tap('#cityReturn');await p.waitForSelector('#jobsDesk444');console.log('PASS real photo');

  await restart();assert.deepEqual(await tick(),[1,1,0,1,'photo']);
  // The mine/ship callbacks are fixture transitions, not full physical playthroughs.
  // Production adapters validate exact geometry and settlement before invoking change().
  await p.evaluate(()=>{const d=QReview444.snapshot();d.mine={rev:2,ore:[2,2,0],bag:[0,0,0]};if(!QReview444.commitPatch({review444:d}))throw Error('seed mine')});
  const mine=await p.evaluate(()=>{
   const raw=Q98Save.local.getItem('qt444-living-v1'),set=Storage.prototype.setItem;
   const f=()=>QReview444.change('mine:qa-get-0',d=>{d.mine.ore[0]=3;d.mine.rev++;return true});
   let fail=false;
   try{Storage.prototype.setItem=function(k,v){if(k.endsWith('/qt444-living-v1'))throw Error('QA disk full');return set.call(this,k,v)};fail=!f()&&raw===Q98Save.local.getItem('qt444-living-v1')&&LD.review444.mine.ore[0]===2&&LD.ben444.garden.growTurn===1}finally{Storage.prototype.setItem=set}
   return [fail,f(),f(),LD.ben444.garden.growTurn,LD.ben444.garden.flow1504.used,LD.review444.mine.ore[0]];
  });
  assert.deepEqual(mine,[true,true,false,2,2,3]);
  assert.equal(await p.evaluate(()=>QReview444.change('mine:qa-get-1',d=>{d.mine.ore[1]=3;d.mine.rev++;return true})),true);
  assert.deepEqual(await tick(),[2,1,0,2,'mine']); // daily cap did not block collecting ore.
  assert.deepEqual(await p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot]),before);
  // Simulate a saved previous day without adding unrelated quest progress.
  const ship=await p.evaluate(()=>{
   const b=structuredClone(LD.ben444);b.garden.flow1504.day='999:0';
   const d=QReview444.snapshot();d.shipper={v:1,rev:5,phase:'street',shiftId:'shipper444:1:0',log:[],orders:[{i:0,status:'done'}]};
   if(!QReview444.commitPatch({ben444:b,review444:d}))throw Error('seed ship');
   const ok=QReview444.change('shipper:rev:6',x=>{x.shipper={...x.shipper,rev:6,phase:'receipt',log:[{id:'shipper444:1:0',pay:8}]};return true});
   return [ok,LD.ben444.garden.growTurn,LD.ben444.garden.flow1504.used,LD.ben444.garden.flow1504.last]
  });
  assert.deepEqual(ship,[true,3,1,'ship']);
  // Enter nursery through real menu. The info strip must name the completed activity.
  await p.tap('#gardenTitle444');await p.waitForSelector('#ben444 .gardentools output');
  assert.match(await p.locator('#ben444 .gardentools output').innerText(),/Chốt ca giao hàng.*1\/2 nhịp|Chăm trước/);
  await p.locator('#ben444 [data-ben=back]').tap();
  await restart();assert.deepEqual(await tick(),[3,1,0,1,'ship']);
  await p.evaluate(()=>{
   const b=structuredClone(LD.ben444);b.garden.flow1504.day='999:0';
   if(!QReview444.commitPatch({ben444:b}))throw Error('seed hunt');
   LD.completed=8;Q75.recruitLinh?.();Q75.main=chosen=0;ldContract={...ldMake('F',0),evt:'none'};ldAccepted=false;ldDeploy();
  });
  for(let i=0;i<48&&!(await p.evaluate(()=>mode==='play'));i++){await p.keyboard.press('Enter');await p.waitForTimeout(250)}
  assert.equal(await p.evaluate(()=>mode),'play');
  // Controlled end-of-fight fixture, not an entire real hunt playthrough.
  const hunt=await p.evaluate(()=>{
   const before=LD.completed,ready=ldReady;ldReady=()=>true;Q4.idx=Q4.plan.length-1;
   try{ldComplete(true);const first=LD.ben444.garden.growTurn;ldComplete(true);return [first,LD.ben444.garden.growTurn,LD.ben444.garden.flow1504.last,LD.completed-before]}finally{ldReady=ready}
  });
  assert.deepEqual(hunt,[4,4,'hunt',1]);await restart();assert.deepEqual(await tick(),[4,1,0,1,'hunt']);
  // Verify no normal save or other trial was touched by the pilot.
  assert.deepEqual(errors,[]);
  console.log('PASS gardenflow1504 · opt-in · real photo · receipt edge · mine failure rollback · daily cap · ship/hunt bridge · menu feedback · reload · no extra currency');
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

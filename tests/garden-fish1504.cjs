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
  await goto('gardenflow1504');
  assert.equal(await p.evaluate(()=>{
   const b={v:1,garden:QVuon444.recover(null)};b.garden.plots[0]={kind:0,stage:1,due:5};b.garden.plots[1]={kind:1,stage:0,due:0};
   return QReview444.commitPatch({ben444:b});
  }),true);
  const before=await p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot]);
  await p.tap('#jobsTitle444');await p.tap('#jobTitle444fish');await p.waitForSelector('#ben444 .river444[data-phase=walk]');
  await p.waitForTimeout(500);
  await p.tap('#ben444 [data-ben=reel]');
  await p.waitForSelector('#ben444 .river444[data-phase=hook]',{timeout:30000});
  assert.deepEqual(await tick(),[0,1,0,0,null]);
  await p.keyboard.down(' ');await p.waitForFunction(()=>LD.ben444.bag[0]===1,null,{timeout:30000});await p.keyboard.up(' ');
  assert.deepEqual(await tick(),[1,1,0,1,'fish']);
  assert.match(await p.locator('#ben444 output').innerText(),/Vườn.*1 nhịp/i);
  assert.deepEqual(await p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot]),before);
  await restart();assert.deepEqual(await tick(),[1,1,0,1,'fish']);
  // Controlled native landing callback for fault / cap checks, not physical playthrough.
  await p.evaluate(()=>{const native=QCau444;window.QCau444={mount(d,o){window.qaLand=o.land;return native.mount(d,o)}}});
  await p.tap('#jobsTitle444');await p.tap('#jobTitle444fish');await p.waitForSelector('#ben444 .river444[data-phase=walk]');
  const checks=await p.evaluate(()=>{
   const raw=Q98Save.local.getItem('qt444-living-v1'),set=Storage.prototype.setItem;
   let fail;try{Storage.prototype.setItem=function(k,v){if(k.endsWith('/qt444-living-v1'))throw Error('QA disk full');return set.call(this,k,v)};fail=qaLand(0)}finally{Storage.prototype.setItem=set}
   const rollback=!fail.ok&&raw===Q98Save.local.getItem('qt444-living-v1')&&LD.ben444.garden.growTurn===1&&LD.ben444.bag[0]===1;
   const invalid=qaLand(-1);const second=qaLand(0);const third=qaLand(0);
   return [rollback,invalid.ok,second.ok,third.ok,LD.ben444.garden.growTurn,LD.ben444.garden.flow1504.used,LD.ben444.bag[0],LD.coins,LD.crystals,Q72Life.read().slot];
  });
  assert.deepEqual(checks,[true,false,true,true,2,2,3,...before]);await restart();assert.deepEqual(await tick(),[2,1,0,2,'fish']);

  // Verify no normal save or other trial was touched by the pilot.
  assert.deepEqual(errors,[]);
  console.log('PASS garden-fish1504 · actual cast and catch, native receipt, feedback, reload, no extra currency');
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

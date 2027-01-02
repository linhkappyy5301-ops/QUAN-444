// User-facing direct entries must never rely on walking through street.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.env.Q444_ROOT||path.join(__dirname,'..'));
const source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const mime={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',json:'application/json',webp:'image/webp',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2',svg:'image/svg+xml',mp3:'audio/mpeg'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(new URL(q.url,'http://local').pathname),f=path.resolve(root,'.'+u+(u.endsWith('/')?'index.html':''));if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':mime[path.extname(f).slice(1)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const p=await browser.newPage({viewport:{width:390,height:700},isMobile:true,hasTouch:true});
 p.setDefaultTimeout(35000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc.html':'index.html')+'?khach=1&reviewQA=1',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.QDo99&&window.QBen444&&window.QArena999&&window.QPumpReview444&&window.Q75Team&&window.Q77Acc?.account&&document.querySelector('#jobsTitle444'));
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();LD.bike99={v:1,id:'quai.motor.01',receipt:'vehicle:buy:'+QBike99.id,paid:QBike99.price(),form:'quai'};LD.roster75.joined=[0,1,2]});
  const saved=await p.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,Q72Life.read().slot]));
  const reset=async()=>{await p.evaluate(()=>{if(QDo99.active)QDo99.close(false);for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});await p.waitForFunction(()=>mode==='menu'&&!document.querySelector('dialog[open]'));};
  // Visible title control, not a synthetic .click() of the previously hidden button.
  for(const [w,h] of [[320,568],[390,700],[844,390],[1280,800]]){
   await p.setViewportSize({width:w,height:h});const button=p.locator('#arena999Open');
   assert(await button.isVisible(),'Arena hidden '+w);const b=await button.boundingBox();assert(b&&b.x>=0&&b.y>=0&&b.x+b.width<=w+1&&b.y+b.height<=h+1,'Arena beyond screen '+w+': '+JSON.stringify(b));
  }
  await p.setViewportSize({width:390,height:700});
  if(process.env.PREVIEW_DIR)await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'menu-vao-thang.png')});
  await p.locator('#arena999Open').click();await p.waitForSelector('#arena999[open]');assert.equal(await p.locator('#do99').count(),0);assert.deepEqual(await p.evaluate(()=>QArena999.state.team),[0,1,2]);await p.locator('#arena999 .a9x').click();
  assert.equal(await p.evaluate(()=>QDo99.enter(false,'activity-photo')),false);
  assert.equal(await p.locator('#photoReview444,#do99').count(),0);
  // Each native island direct entry has its own room and never constructs a street.
  for(const [key,sel] of [['fish','#ben444[open]'],['lab','#ben444[open]'],['pump','#pumpReview444'],['ship','#shipperReview444']]){
   await reset();
   assert(await p.evaluate(key=>QDo99.enter(false,'activity-'+key),key),'entry '+key);
   await p.waitForSelector(sel);assert.equal(await p.locator('#do99').count(),0,key+' entered street');console.log('Direct native',key);
   if(key==='fish'||key==='lab'){await p.evaluate(()=>document.querySelector('#ben444').close());}
   if(key==='pump'){await p.locator('#pumpReview444 #exit').waitFor();await p.locator('#pumpReview444 #exit').click();await p.locator('#pumpReview444 #back').waitFor();const host=p.locator('#pumpReview444');const leave=host.getByRole('button',{name:'Về việc làm',exact:true});if(await leave.count()>0)await leave.last().click();else await p.keyboard.press('Escape');await host.waitFor({state:'detached'});}
   if(key==='ship'){const host=p.locator(sel);await host.locator('#cityReturn').click();await host.waitFor({state:'detached'});}
  }
  // Island origin must reopen that island, never the street, when a job is closed.
  await reset();
  assert(await p.evaluate(()=>QDo99.enter(true,'activity-fish')));
  await p.waitForSelector('#ben444[open]');
  assert.equal(await p.locator('#do99').count(),0);
  await p.evaluate(()=>document.querySelector('#ben444').close());
  await p.waitForSelector('#life72[open]');
  // Existing city map choice opens the activity in one click with no auto-walk.
  await reset();
  await p.evaluate(()=>{Q98Save.local.setItem('qt444-chuyendo99',JSON.stringify({stage:7,area:0,x:-870,z:24,dir:1,started:true,tipsOff:true}));QDo99.enter(false)});
  await p.waitForFunction(()=>QDo99.active&&QDo99.state.view==='walk');
  for(const [id,sel] of [['lab444','#ben444[open]'],['fish444','#ben444[open]']]){
   await p.locator('#doMap').click();assert.equal(await p.locator('#doPaper [data-do=photoReview444]').count(),0);await p.locator('#doPaper [data-do="'+id+'"]').click();
   assert.equal(await p.evaluate(()=>QDo99.position.remaining),0,'walk remaining for '+id);
   await p.waitForSelector(sel);assert.equal(await p.evaluate(()=>QDo99.state.view),'lab');
   await p.evaluate(()=>document.querySelector('#ben444').close());await p.waitForFunction(()=>QDo99.state.view==='walk');console.log('Street atlas direct',id);
  }
  await p.evaluate(()=>QDo99.close(false));const after=await p.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,Q72Life.read().slot]));assert.equal(after,saved,'navigation changed wallet/slot');assert.deepEqual(errors,[]);console.log('✓ 4 direct modes, 2 city atlas, arena at four sizes; wallet and slot preserved');
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1;srv.close()});

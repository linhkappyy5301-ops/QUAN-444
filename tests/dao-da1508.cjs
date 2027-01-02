// Direct menu → active gameplay even when Safari-like optional decode/font/GPU promises never settle.
'use strict';
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const base=path.resolve(__dirname,'..'),source=process.argv.includes('--source'),baseline=process.argv.includes('--baseline');
const type={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{let p=new URL(q.url,'http://localhost').pathname;if(p.endsWith('/'))p+='index.html';const f=path.resolve(base,'.'+p);fs.readFile(f,(e,b)=>r.writeHead(e?404:200,{'Content-Type':type[path.extname(f)]||'application/octet-stream'}).end(e?'':b))});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--disable-dev-shm-usage']});
const origin='http://127.0.0.1:'+srv.address().port;
const url=origin+'/11/'+(source||baseline?'goc.html':'index.html')+'?khach=1';
try{
 const sizes=baseline?[[390,844]]:[[320,568],[390,844],[844,390],[1280,800]];
 for(const [width,height] of sizes){
  const p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000});p.setDefaultTimeout(25000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
  if(baseline)await p.route('**/pump-review444.js*',r=>r.fulfill({status:200,contentType:'text/javascript',body:fs.readFileSync(process.env.Q444_OLD_PUMP)}));
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.Q77Acc?.account&&window.QPumpReview444&&window.QStick1502);
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro(true);menu();window.__oldDecode=HTMLImageElement.prototype.decode;HTMLImageElement.prototype.decode=function(){if(/(pump444|assets\/mining1460)/.test(this.src))return new Promise(()=>{});return window.__oldDecode.call(this)};window.createImageBitmap=()=>new Promise(()=>{});document.fonts.load=()=>new Promise(()=>{});});
  const before=await p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot,QReview444.snapshot().mine?.rev??0]);
  const tap=sel=>width<1000?p.locator(sel).tap():p.locator(sel).click();
  await tap('#jobsTitle444');let at=Date.now();await tap('#jobTitle444mine');
  const pump=p.locator('#pumpReview444');
  if(baseline){await p.waitForTimeout(2500);assert(await pump.locator('#play').isDisabled());assert(await pump.locator('#play').isVisible());console.log('REPRO old Vào xưởng stays disabled');await p.close();break}
  await p.waitForFunction(()=>document.querySelector('#pumpReview444')?.dataset.ready==='playing',null,{timeout:15000});
  assert.equal(await pump.locator('#play').count(),0);assert(!(await pump.locator('#entry').isVisible()));assert(await pump.locator('#act').isVisible());assert(await pump.locator('#exit').isVisible());
  assert.deepEqual(await p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot,QReview444.snapshot().mine?.rev??0]),before);
  const sampled=await pump.locator('canvas').evaluate(c=>{const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<a.length;i+=64)if(a[i]>24||a[i+1]>24||a[i+2]>24)n++;return n});
  assert(sampled>1000,'world blank');
  console.log('DIRECT',width,height,'ms',Date.now()-at,'world pixels',sampled);
  if(width===390){
   if(process.env.Q444_QA)await p.screenshot({path:path.join(process.env.Q444_QA,'dao-da-vao-thang-390.png')});
   const pose=()=>pump.evaluate(el=>el.dataset.pose.split(',').map(Number));
   const move=async(key,axis,threshold,dir)=>{await p.keyboard.down(key);await p.waitForFunction(([axis,threshold,dir])=>{const xy=document.querySelector('#pumpReview444')?.dataset.pose?.split(',').map(Number);return xy&&dir*xy[axis]>=dir*threshold},[axis,threshold,dir]);await p.keyboard.up(key);await p.waitForTimeout(120)};
   const cdp=await p.context().newCDPSession(p),stick=pump.locator('.stick1502'),bb=await stick.boundingBox(),x=bb.x+bb.width/2,y=bb.y+bb.height/2;
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+64,y,id:1}]});
   await p.waitForFunction(()=>Number(document.querySelector('#pumpReview444').dataset.pose.split(',')[0])>865);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(120);
   // Direct spawn next to the first seam. No crossing a workshop.
   assert((await pose())[0]>820,'menu did not spawn at the mining platform');
   const near=await pose();console.log('at ore',near);assert.match(await pump.locator('#act').innerText(),/Đập mạch/i);
   const hits=pump.locator('#act');await hits.tap();await p.waitForFunction(()=>QReview444.snapshot().mine?.ore[0]===1);await hits.tap();await p.waitForFunction(()=>QReview444.snapshot().mine?.ore[0]===2);
   // Approach after striking; the native automatic pickup persists precisely once.
   if((await pose())[0]<894)await move('d',0,894,1);await p.waitForFunction(()=>QReview444.snapshot().mine?.ore[0]===3);
   assert.equal(await p.evaluate(()=>QReview444.snapshot().mine.bag[0]),1);
   if(process.env.Q444_QA)await p.screenshot({path:path.join(process.env.Q444_QA,'dao-da-nhat-khoang-390.png')});
   console.log('PASS actual controls, two strikes, automatic ore pickup');
  }
  await pump.locator('#exit').click();await pump.locator('#ok').click();await p.locator('#jobsDesk444').waitFor({state:'visible'});
  const mine=await p.evaluate(()=>QReview444.snapshot().mine);
  await tap('#jobTitle444mine');await p.waitForFunction(()=>document.querySelector('#pumpReview444')?.dataset.ready==='playing');
  assert.deepEqual(await p.evaluate(()=>QReview444.snapshot().mine),mine);
  await p.locator('#pumpReview444 #exit').click();await p.locator('#pumpReview444 #ok').click();
  if(width===390){
   const seeded=await p.evaluate(()=>{const d=QReview444.snapshot();d.mine={...d.mine,lamp:true,winch:true,cave:true,ore:[3,0,0,0,0,0]};return QReview444.commitPatch({review444:d})});
   assert(seeded,'could not seed disposable saved-cave fixture');
   await p.locator('#jobsDesk444').waitFor();await tap('#jobTitle444mine');
   await p.waitForFunction(()=>document.querySelector('#pumpReview444')?.dataset.ready==='playing');
   assert(await pump.locator('#hud').innerText().then(s=>s.includes('HANG VỌNG')));
   const cave=await pump.locator('canvas').evaluate(c=>{const a=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let lit=0;for(let i=0;i<a.length;i+=64)if(a[i]>24||a[i+1]>24||a[i+2]>24)lit++;return lit});
   assert(cave>1000,'saved cave blank');
   if(process.env.Q444_QA)await p.screenshot({path:path.join(process.env.Q444_QA,'dao-da-hang-vong-390.png')});
   await pump.locator('#exit').click();await pump.locator('#ok').click();console.log('PASS saved cave re-entry');
  }
  assert.deepEqual(errors,[]);await p.close();
 }
 if(!baseline){
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});let fail=true;
  await p.route('**/pump444/baked1508-plate.webp*',r=>fail?r.abort('failed'):r.continue());
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.Q77Acc?.account&&window.QPumpReview444);
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro(true);menu()});
  await p.locator('#jobsTitle444').tap();await p.locator('#jobTitle444mine').tap();await p.waitForFunction(()=>document.querySelector('#pumpReview444')?.dataset.ready==='error');
  const h=p.locator('#pumpReview444');assert(await h.locator('#mineRetry1508').isVisible());assert(await h.locator('#mineBack1508').isVisible());
  fail=false;await h.locator('#mineRetry1508').tap();await p.waitForFunction(()=>document.querySelector('#pumpReview444')?.dataset.ready==='playing');
  await h.locator('#exit').tap();await h.locator('#ok').tap();await p.locator('#jobsDesk444').waitFor();console.log('PASS missing scene image: exit/retry are available; retry auto-enters without extra play button');await p.close();
 }
}finally{await b.close();srv.close()}})().catch(e=>{console.error(e);process.exitCode=1});

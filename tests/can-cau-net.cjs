// Mobile fishing on a disposable profile. Inspect the rendered rod separately from the scenery.
'use strict';
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http'),assert=require('node:assert/strict');
const root=path.resolve(process.env.Q444_ROOT||path.join(__dirname,'..'));
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(file,(err,data)=>res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'}).end(err?'':data));
});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--disable-dev-shm-usage']});
  const p=await browser.newPage({viewport:{width:390,height:698},deviceScaleFactor:2,hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/'+(process.argv.includes('--source')?'goc':'index')+'.html?khach=1',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.Q77Acc?.account&&window.QCau444&&window.QStick1502);
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro(true);menu()});
  const btn=k=>p.locator('#ben444 [data-ben="'+k+'"]'),river=p.locator('#ben444 .river444');
  const phase=v=>p.waitForFunction(v=>document.querySelector('#ben444 .river444')?.dataset.phase===v,v);
  const stable=()=>p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot,LD.xp,Q75.main]);
  const saved=()=>p.evaluate(()=>{const b=LD.ben444;return b&&[b.gear.stock,b.gear.rev,b.gear.skin,b.bag,b.log,b.tide]});
  const before=await stable();
  await p.locator('#jobsTitle444').tap();await p.locator('#jobTitle444fish').tap();await phase('walk');
  // The transparent layer above the pier contains the rod and line, not the hero or the river.
  const pixels=()=>river.evaluate(cv=>{
   const w=cv.width,data=cv.getContext('2d').getImageData(0,0,w,Math.floor(cv.height*.44)).data;
   let n=0,sum=0,green=0;
   for(let i=0;i<data.length;i+=4)if(data[i+3]>180){
    n++;sum+=i/4%w;if(data[i+1]>data[i]+30)green++;
   }
   if(n<80)throw Error('Missing rod');
   return {x:Math.round(sum/n*cv.clientWidth/w),green};
  });
  const right=await pixels();
  await btn('gear').tap();
  const skin=k=>p.waitForFunction(k=>document.querySelector('#ben444 .river444').dataset.skin===k,String(k));
  await btn('item4').tap();await skin(1);const blue=await pixels();
  await btn('item3').tap();await skin(0);const gold=await pixels();
  assert(blue.green>gold.green+10,'rod preview colors must differ');
  await btn('done').tap();assert.deepEqual(await stable(),before);
  // First throw uses the default target at Cọc gỗ. Hold the on-screen reel until exactly one catch.
  await btn('reel').tap();await phase('hook');assert.match(await btn('reel').innerText(),/Kéo/i);
  const input=await p.context().newCDPSession(p),b=await btn('reel').boundingBox();
  await input.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width/2,y:b.y+b.height/2,id:1}]});
  await phase('walk');await input.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const caught=await saved();
  assert.equal(caught[3][0],1);assert.equal(caught[4][0],1);assert.equal(caught[5],1);
  assert.equal(caught[0][0],11);assert.equal(caught[2],0);
  // Cast to the opposite side on the water, check the actual silhouette, then withdraw without a second reward.
  const box=await river.boundingBox();
  await river.tap({position:{x:box.width*.22,y:box.height*.64}});await p.waitForSelector('#ben444 .river444:not([data-phase=walk])');
  const left=await pixels();assert(left.x<right.x-15,'rod must follow a left-facing cast');
  await btn('reset').tap();await phase('walk');
  const final=await saved();assert.deepEqual(final.slice(2),caught.slice(2));assert.equal(final[0][0],10);
  assert.deepEqual(await stable(),before);assert.deepEqual(errors,[]);
  await btn('back').tap();await p.locator('#jobTitle444fish').tap();await phase('walk');
  assert.deepEqual(await saved(),final);assert.deepEqual(errors,[]);
  assert.deepEqual(await p.evaluate(()=>JSON.parse(Q98Save.local.getItem(ldKey11)).ben444.bag),final[3]);
  console.log('PASS 390×698 DPR2 • Tre mật / Đèn bến • cast, bite, reel, opposite cast, reset, re-enter • 1 fish, 2 bait',right,blue,gold,left);
 }finally{await browser?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

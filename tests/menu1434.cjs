// Bìa cận Mắt Xanh → đảo → chạm mắt → kèo F. Chỉ dùng hồ sơ khách tạm.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);
 if(p.endsWith('/'))p+='index.html';
 const f=path.resolve(root,'.'+p);
 if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)});
});
const profile=()=>[LD.coins,LD.crystals,Q72Life.read().slot,Q75.main];
function geometry(){
 const home=document.querySelector('#life72 .isle10'),frame=home.querySelector('.harbour10').getBoundingClientRect();
 const gate=home.querySelector('.gate1402').getBoundingClientRect();
 const dx=gate.left+gate.width/2-frame.left-frame.width*826/1600;
 const dy=gate.top+gate.height/2-frame.top-frame.height*356/900;
 const hit=Array.from(home.querySelectorAll('.map87 button.pier72')).map(t=>{
   const r=t.getBoundingClientRect();
   return t.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
 });
 const sides=['::before','::after'].map(part=>{
   const s=getComputedStyle(home,part);
   return s.content==='none'?'none':s.backgroundSize;
 });
 return {ratio:frame.width/frame.height,dx,dy,hit,size:getComputedStyle(home).backgroundSize,sides,error:V10Island.error};
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const c=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const tap=sel=>p.locator(sel).first().tap();
  const shot=async name=>{
   if(!process.env.PREVIEW_DIR)return;
   fs.mkdirSync(process.env.PREVIEW_DIR,{recursive:true});
   await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'menu-'+name+'.png'),scale:'css'});
  };
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/?khach=1',{timeout:75000,waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.Q30Coach&&window.V10Camera?.ready,null,{timeout:65000});
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro();
   Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();
  });
  await p.waitForFunction(()=>document.querySelector('#cover104 canvas')&&V10Camera.frame);
  const frame=await p.evaluate(()=>V10Camera.frame);
  assert(frame.y>frame.h*.71 && frame.x>frame.w*.60 && frame.scale>.86,'Bìa phải cận Mắt Xanh');
  await shot('bia');await tap('#start');await p.waitForSelector('#life72 .isle10:not(.landing93)');
  const before=await p.evaluate(profile);
  for(const [width,height] of [[390,844],[320,870],[390,700],[430,430],[700,650],[900,640],[1050,700],[1360,810],[1280,720],[844,390],[390,844]]){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))));
   const g=await p.evaluate(geometry),stamp=width+'×'+height;
   assert(Math.abs(g.ratio-16/9)<.005,stamp+' · méo đảo');
   assert(Math.abs(g.dx)<1&&Math.abs(g.dy)<1,stamp+' · lệch mắt');
   assert(g.hit.length===5&&g.hit.every(Boolean),stamp+' · mất vùng chạm');
   assert.equal(g.error,'');assert.equal(g.size,'cover',stamp+' · nền bị kéo');
   assert.deepEqual(g.sides,Array(2).fill(width/height<=32/19?'auto 100%':'none'),stamp+' · bánh răng');
   assert.deepEqual(await p.evaluate(profile),before,'Xoay màn hình làm đổi tiến trình');
   await shot(stamp);
  }
  await tap('#life72 .gate1402');await p.waitForSelector('#eye104[open] #prep104:not([hidden])');
  await tap('#go104');await tap('#sau106 .skip106');
  await tap('button.mission60[data-kind87=hunt]');await p.waitForSelector('#doi75[open]');
  await tap('#doi75Confirm');await p.waitForFunction(()=>mode==='entry69'||mode==='play');
  if(await p.evaluate(()=>mode==='entry69'))await p.keyboard.press('Enter');
  await p.waitForFunction(()=>ldAccepted&&mode==='play');await shot('tran');
  assert.equal((await p.evaluate(profile))[2],before[2]+1,'Vào trận trừ đúng một lượt');
  assert.deepEqual(errors,[]);
  console.log('✓ Bìa cận mắt, 10 cỡ rồi xoay lại, 5 nút, mắt vào trận, 1 lượt');
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

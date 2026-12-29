// Real shortcuts, real injury and real HUD positions. Only the fight outcome
// and starting wallet are set up in the disposable browser profile.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.woff2':'font/woff2','.ttf':'font/ttf'};
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(file,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(e?'':b)});
});
async function check(b,mobile){
 const p=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1280,height:720},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(45000);
 const l=s=>p.locator(s).first();
 const url=process.env.FILE_143?require('node:url').pathToFileURL(process.env.FILE_143).href:'http://127.0.0.1:'+server.address().port+'/index.html';
 await p.goto(url+'?khach=1',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.QUI143&&window.Q38Sang);
 await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});
 if(!mobile){
  await p.evaluate(()=>Q72Life.open(true));
  await l('.quick997 [data-life=more143]').click();
  await l('#menu143:not([hidden])').waitFor();
  await p.keyboard.press('Escape');
  await l('#life72[open] #menu143[hidden]').waitFor({state:'attached'});
  assert(await p.evaluate(()=>Q72Life.showJobs143()));
  await l('#life72 [data-screen=jobs23]').waitFor();
  await p.keyboard.press('Escape');
  await l('#life72[open] .act143').waitFor();
  console.log('PASS Esc from More and Jobs');
  await p.evaluate(()=>{document.getElementById('life72').close();menu();Q30Next.start()});
 }else{
  assert.equal(await p.evaluate(()=>Q38Sang.che),'off');
  await p.evaluate(()=>{
   LD.roster75.joined=[0,1,2];LD.completed=8;LD.coins=0;LD.roster75.bench=[1,2];ldSave();
   if(!Q72Life.contract(0))throw Error('no shift');
   for(let i=0;i<2;i++)document.querySelector('#harder68').click();
   const c=ldOffers.find(o=>o.rank==='F');if(c.injury68!==20)throw Error('missing injury');
   ldBrief(c);Q75.launchReady(c);
  });
 }
 for(let i=0;i<15&&!await p.evaluate(()=>mode==='play');i++){await p.waitForTimeout(380);await p.keyboard.press('Enter')}
 await p.waitForFunction(()=>mode==='play'&&ldAccepted);
 if(mobile){
  for(const [width,height] of [[390,844],[320,568]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(550);
   await l('#u4sup0').waitFor({timeout:15000});
   await l('#u4sup1').waitFor({timeout:15000});
   await p.evaluate(()=>{toast('Viền vàng báo sắp phun lạnh. Nhảy hoặc lướt qua, dụ quái vào vỉ đá.');toastTimer=20});
   await l('#notice.hien38').waitFor();await p.waitForTimeout(180);
   const info=await p.evaluate(()=>{
    const box=k=>document.getElementById(k).getBoundingClientRect();
    const n=box('notice'),support=['u4sup0','u4sup1'].map(box);
    return [n.top,n.bottom,Math.min(...support.map(s=>s.top)),support.every(s=>s.width>0),document.getElementById('mach30').hidden?'hidden':getComputedStyle(document.getElementById('mach30')).visibility];
   });
   assert(info[0]>90&&info[1]<info[2]&&info[3]&&info[4]==='hidden',JSON.stringify(info));
   if(process.env.PREVIEW_DIR)await p.screenshot({path:path.join(process.env.PREVIEW_DIR,width+'-notice.png')});
   console.log('PASS caption',width,info);
  }
  await p.evaluate(()=>ldComplete(false));await l('.receipt143').waitFor();
  assert.deepEqual(await p.evaluate(()=>[LD.coins,LD.wound68]),[0,20]);
  assert.match(await l('.lesson143').innerText(),/−20% máu/);
  console.log('PASS empty wallet, injury shown');
 }else{
  await p.evaluate(()=>{const old=ldReady;ldReady=()=>true;try{ldComplete(true)}finally{ldReady=old}});
  await l('.receipt143').waitFor();await p.waitForTimeout(500);
  assert.equal(await l('.report143').evaluate(e=>e.open),false);
  assert(await p.evaluate(()=>Q30Next.hand.length>1));
  const next=await p.evaluate(()=>Q30Next.hand[1].title);
  await p.keyboard.press('c');
  await l('.report143[open] #swap30').waitFor();
  assert.equal(await l('#next30').getAttribute('title'),next+' · 1 buổi');
  await p.keyboard.press('Escape');await l('.report143:not([open])').waitFor();
  await p.keyboard.press('Escape');await l('#life72[open] .act143').waitFor();
  console.log('PASS C swaps, Esc closes details then returns to island');
 }
 assert.deepEqual(errors,[]);await p.context().close();
}
(async()=>{let b;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 for(const mobile of [true,false])await check(b,mobile);
}finally{await b?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});

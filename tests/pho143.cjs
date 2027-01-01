// 14.3 • Isolated Chromium profiles. Checks source or packaged game, never a player's data.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 const f=path.resolve(root,'.'+pathname+(pathname.endsWith('/')?'index.html':''));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(err,data)=>{res.writeHead(err?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});res.end(err?'':data)});
});
async function screen(p,name){
 if(!process.env.PREVIEW_DIR)return;
 fs.mkdirSync(process.env.PREVIEW_DIR,{recursive:true});
 await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'pho-'+name+'.png'),timeout:30000});
}
const status=()=>({balance:LD.coins,bonus:QPho143.bonus(),placed:LD.pho143?.lots||[],slot:Q72Life.read().slot});
async function verify(p){
 await p.waitForFunction(()=>Array.from(document.querySelectorAll('#pho143 img')).every(i=>i.naturalWidth>0),null,{timeout:12000});
 const issues=await p.evaluate(()=>{
  let bad=[];
  for(const b of document.querySelectorAll('#pho143 button:not([hidden])')){
   if(!b.getClientRects().length)continue; // nút của trang khác (Dịch vụ, Canh phố) đang cất
   const r=b.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
   if(!b.contains(hit)||r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1)bad.push(b.outerHTML.slice(0,90));
  }
  const shell=document.getElementById('pho143');
  for(const e of shell.querySelectorAll('nav small,.stats143,.actions143,.name143'))if(e.scrollWidth>e.clientWidth+1)bad.push(e.outerHTML.slice(0,90));
  if(shell.scrollHeight>shell.clientHeight+1||shell.scrollWidth>shell.clientWidth+1)bad.push('scroll');
  const badHead=[...shell.querySelectorAll('h2,h3')].some(e=>getComputedStyle(e).color==='rgb(255, 255, 255)');
  if(badHead)bad.push('white heading on paper');
  return bad;
 });
 assert.deepEqual(issues,[],JSON.stringify([p.viewportSize(),issues]));
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(process.env.Q444_SOURCE?'goc.html':'')+'?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const shell='#pho143',place=i=>shell+' [data-lot="'+i+'"]',shop=i=>shell+' [data-shop="'+i+'"]',pay='#phoBuild143',move='#phoMove143';
 try{
  const errors=[];
  const create=async mobile=>{
   const c=await b.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:800},isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
   const p=await c.newPage();
   p.on('pageerror',e=>errors.push(e.message));
   p.setDefaultTimeout(20000);await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
   return p;
  };
  async function island(p){
   await p.waitForFunction(()=>window.QPho143&&window.Q14Story&&window.Q999,null,{timeout:45000});
   await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();Q72Life.open(true)});
   await p.waitForSelector('#life72[open] .home86');
   // Phim cập bến lần đầu giữ bàn phím tới khi hết; người chơi cũng chưa mở được gì lúc đó.
   await p.waitForSelector('#life72 .week93',{state:'detached'});
  }
  const p=await create(true);await island(p);
  const tap=s=>p.locator(s).tap();
  // 14.4.1: nút Xây phố dời từ đảo vào phố. Đi đúng đường người chơi đi: Vào phố → Xây phố.
  await tap('#life72 [data-life=street99]');await p.waitForSelector('#do99[open]');
  for(let i=0;i<60&&!await p.locator('#doBuild').isVisible();i++){if(await p.locator('#do99Next').isVisible())await p.locator('#doSkip').tap({timeout:2000}).catch(()=>{});await p.waitForTimeout(400)}
  await tap('#doBuild');await p.waitForSelector('#pho143[open]');
  const initial=await p.evaluate(status);
  assert.deepEqual(initial.bonus,{hp:0,atk:0});assert.equal(initial.balance,120);
  for(const [width,height] of [[390,844],[320,568],[568,320],[844,390]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(180);
   await screen(p,String(width));await verify(p);
  }
  await tap(shop(2));assert(await p.locator(pay).isDisabled());assert.deepEqual(await p.evaluate(status),initial);
  await tap(shop(0));await tap(place(3));await tap(pay);
  const settled=await p.evaluate(status);
  console.log('island → four small layouts → first purchase ✓');
  assert.equal(settled.balance,0);assert.equal(settled.slot,initial.slot);assert.equal(settled.placed[3].id,'food');
  assert.deepEqual(settled.bonus,{hp:.01,atk:0});
  await tap('#phoBack143');await p.waitForSelector('#pho143[open]',{state:'detached'});
  assert(await p.locator('#do99[open]').isVisible(),'đóng bảng thì về lại phố');
  await p.evaluate(()=>QDo99.close());assert(await p.locator('#life72[open]').isVisible());
  await p.reload({waitUntil:'domcontentloaded'});await island(p);assert.deepEqual(await p.evaluate(status),settled);
  // Add enough funds to buy the whole street. Test native taps, adjacency, upgrades and swaps.
  await p.evaluate(()=>{LD.coins=500000;ldSave();QPho143.open('photo')});
  // 14.3.2: tám ô, bốn cột, tối đa cấp 5; đứng cạnh nhau được thêm 2%.
  await tap(place(2));await tap(pay);
  const commit=async()=>{await p.waitForTimeout(580);await tap(pay)};
  await tap(shop(3));await tap(place(1));await commit();
  await tap(shop(1));await tap(place(7));await commit();
  assert.deepEqual((await p.evaluate(status)).bonus,{hp:.04,atk:.04});
  const old=(await p.evaluate(status)).balance;
  await tap(move);await tap(place(5));await commit();
  assert.deepEqual((await p.evaluate(status)).bonus,{hp:.02,atk:.04});
  await tap(move);await tap(place(2));await commit();
  const after=await p.evaluate(status);
  assert.equal(after.balance,old);assert.equal(after.placed[2].id,'bread');assert.equal(after.placed[5].id,'photo');
  assert.deepEqual(after.bonus,{hp:.04,atk:.04});
  for(const i of [0,1,2,3]){await tap(shop(i));for(let lv=1;lv<5;lv++)await commit();assert(await p.locator(pay).isHidden())}
  const max=await p.evaluate(status);
  console.log('upgrade, pairing, swap and cap ✓');
  assert.deepEqual(max.bonus,{hp:.32,atk:.32});
  assert.equal(max.balance,500000-180-900-700-(1+3+7+15)*(1600+2200+4200+6400));
  await p.setViewportSize({width:390,height:844});await screen(p,'complete');await verify(p);
  const applied=await p.evaluate(()=>{const h=Q999.hpAt(0,4),a=Q999.atkAt(0,4),baseH=Q999.hpAt(0,4,false),baseA=Q999.atkAt(0,4,false);
   const saved=LD.pho143;LD.pho143=null;
   const diff=h>Q999.hpAt(0,4)&&a>Q999.atkAt(0,4)&&baseH===Q999.hpAt(0,4,false)&&baseA===Q999.atkAt(0,4,false);
   LD.pho143=saved;return diff});
  assert(applied,'neighborhood buffs did not reach PvE or changed non-PvE');
  await p.reload({waitUntil:'domcontentloaded'});await island(p);assert.deepEqual(await p.evaluate(status),max);
  await p.context().close();
  // This separate, previously unplayed profile must still own no lots.
  const pc=await create(false);await island(pc);assert.deepEqual(await pc.evaluate(status),initial);
  await pc.evaluate(()=>{LD.coins=4000;ldSave();QPho143.open()});
  await screen(pc,'desktop');await verify(pc);
  await pc.keyboard.press('ArrowDown');await pc.keyboard.press('Enter');
  assert.equal(await pc.locator(place(5)).getAttribute('aria-pressed'),'true');
  await pc.evaluate(()=>{const s=ldSave;ldSave=()=>false;document.getElementById('phoBuild143').click();ldSave=s});
  assert.deepEqual(await pc.evaluate(status),{...initial,balance:4000});
  await pc.evaluate(()=>{const b=document.getElementById('phoBuild143');b.click();b.click()});
  const once=await pc.evaluate(status);assert.equal(once.balance,3880);assert.equal(once.placed[5].lv,1);
  await pc.keyboard.press('Escape');await pc.waitForSelector('#pho143[open]',{state:'detached'});
  assert(await pc.locator('#life72').isVisible());
  // A completed photo and delivery grant price cuts only on their first buildings.
  await pc.evaluate(()=>{
   const life=Q72Life.read();life.rice85=1;life.work86[0]=1;life.work86[2]=1;
   Q98Save.local.setItem('qt444-life-v1',JSON.stringify(life));
   LD.pho143={v:1,lots:[]};ldSave();
  });
  await pc.reload({waitUntil:'domcontentloaded'});await island(pc);await pc.evaluate(()=>QPho143.open('food'));
  assert.match(await pc.locator(pay).textContent(),/Miễn phí/);
  await pc.locator(pay).click();assert.equal((await pc.evaluate(status)).balance,once.balance);
  await pc.locator(shop(2)).click();await pc.waitForTimeout(580);await pc.locator(pay).click();
  assert.equal((await pc.evaluate(status)).balance,once.balance-120);
  const sanitized=await pc.evaluate(()=>{
   LD.pho143={v:1,lots:[{id:'food',lv:1},{id:'food',lv:1},{id:'bread',lv:9},false,{},'text']};
   return QPho143.bonus();
  });
  assert.deepEqual(sanitized,{hp:.01,atk:0});assert.deepEqual(errors,[]);
  console.log('Khu phố ✓ 5 viewports, build, reposition, swap, cap, PvE, reload, separate profiles, job discounts, malformed save, rollback and double tap');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1;srv.close()});

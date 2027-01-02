// 14.2.3 · Actual offer → draft → wardrobe → deployment. Browser profiles only.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
const state=()=>({coins:LD.coins,crystals:LD.crystals,slot:Q72Life.read().slot,team:[Q75.main,...Q75.supports(Q75.main)],items:LD.equipment,aid:LD.aid});
const hand=()=>Array.from(document.querySelectorAll('#dialog button.mission60'),b=>[b.id,b.dataset.kind87,b.querySelector('.name60').textContent]);
const ticket='button.mission60[data-kind87=hunt]';
const snap=async(p,key)=>{
 if(!process.env.PREVIEW_DIR)return;
 fs.mkdirSync(process.env.PREVIEW_DIR,{recursive:true});
 await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'keo-'+p.viewportSize().width+'-'+key+'.png')});
};
async function test(p,url,mobile){
 const tap=async selector=>{const b=p.locator(selector).first();if(mobile)await b.tap();else await b.click()};
 const width=p.viewportSize().width;
 await p.goto(url);
 const ready=()=>p.waitForFunction(()=>window.Q75&&window.Q16Skins&&window.Q30Coach&&window.Q18Book,null,{timeout:60000});
 await ready();
 // The first visit correctly marks this browser as a new player. Prepare a
 // pre-guide returning profile only in this test's isolated browser context.
 await p.waitForFunction(()=>window.QNew444&&Q98Save.local.getItem(QNew444.key)==='fresh');
 await p.evaluate(()=>{
  Q98Save.local.removeItem(QNew444.key);
  QCompass991.skip();Q14Story.skipIntro();Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  LD.roster75.joined=[0,1,2];LD.completed=8;LD.equipment=['medkit','armor'];ldSave();
 });
 await p.reload();await ready();
 // Keep the completion signal in the page. CDP can lose an unreferenced
 // evaluation promise under memory pressure on a fourth full reload.
 await p.evaluate(()=>{window.__wardrobeLoaded=false;(window.Q39Tai?.goi?.(),Q16Skins.ready).then(()=>{window.__wardrobeLoaded=true})});
 await p.waitForFunction(()=>window.__wardrobeLoaded===true,null,{timeout:60000});
 await p.evaluate(()=>{
  for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();
  Q72Life.open(true);
 });
 // 14.4.1: hồ sơ cũ gặp bảng giới thiệu một lần, đóng bằng nút thật rồi không hiện lại.
 // Săn quái mở thẳng bảng kèo, không còn màn chuẩn bị và cuộc gọi ở giữa.
 await p.waitForSelector('#new444[open]');await tap('#new444 .new444skip');await p.waitForSelector('#new444',{state:'detached'});
 await tap('#life72 button.mission72');await p.waitForSelector(ticket);
 assert.equal(await p.locator('[data-kit=gear],#new444,#eye104[open],#sau106').count(),0);
 const start=await p.evaluate(state),cards=await p.evaluate(hand);
 assert.equal(cards.length,3);assert.ok(start.items.includes('armor'));
 await tap(ticket);await p.waitForSelector('#doi75[open]');await p.waitForTimeout(200);
 assert.equal(await p.locator('.pack60,#gear104,#ready792').count(),0);
 assert.match(await p.locator('#doi75Guide').innerText(),/Cứu thương/);
 assert.match(await p.locator('#doi75Confirm').innerText(),/Vào trận/);
 for(const id of ['doi75Cancel','doi75Dress','doi75Confirm']){
  const b=await p.locator('#'+id).evaluate(e=>{
   const r=e.getBoundingClientRect();return [r.width,r.height,r.bottom<=innerHeight+1,r.left>=0&&r.right<=innerWidth+1,
    e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),e.scrollWidth<=e.clientWidth+2];
  });
  assert.ok(b[0]>=43&&b[1]>=43&&b.slice(2).every(Boolean),id+JSON.stringify(b));
 }
 await snap(p,'team');
 await tap('#doi75 [data-hero="8"]');assert.ok(await p.locator('#doi75Dress').isDisabled(),'locked recruit');
 await tap('#doi75 [data-hero="1"]');await tap('#doi75Aid');
 await tap('#doi75Brief');await p.waitForSelector('#dossier75[open]');await p.keyboard.press('Escape');await p.waitForSelector('#dossier75',{state:'detached'});
 assert.equal(await p.locator('[data-seat="0"]').getAttribute('data-member'),'1');
 if(mobile)await tap('#doi75Cancel');else await p.keyboard.press('Escape');
 await p.waitForSelector(ticket);assert.deepEqual(await p.evaluate(hand),cards,'back must not re-roll');
 assert.deepEqual(await p.evaluate(state),start,'back discards pending roster, aid and shift');
 await tap(ticket);await p.waitForSelector('#doi75[open]');
 const selected=await p.evaluate(()=>ldContract.id);
 async function wear(i,id){
  await tap('#doi75 [data-seat="'+i+'"]');
  const face=()=>p.locator('#doi75 [data-seat="'+i+'"] canvas').evaluate(cv=>cv.toDataURL());
  const before=await face();
  if(mobile)await tap('#doi75Dress');else await p.keyboard.press('d');
  await p.waitForSelector('#skin444[open]');
  if(i===0){
   await tap('#skin444 [data-skin="hip-hop"]');assert.ok(await p.locator('#skinApply444').isDisabled(),'locked clothing');
   assert.equal(await p.evaluate(()=>Q16Skins.current(0)),'original');
  }
  await tap('#skin444 [data-skin="'+id+'"]');await tap('#skinApply444');
  if(mobile)await tap('#skinExit444');else await p.keyboard.press('Escape');
  await p.waitForSelector('#skin444[open]',{state:'detached'});
  await p.waitForFunction(i=>document.querySelector('#doi75[open] #doi75Figure')?.dataset.lead===String(i),i);
  await p.waitForFunction(([i,old])=>document.querySelector('#doi75 [data-seat="'+i+'"] canvas')?.toDataURL()!==old,[i,before],{timeout:5000});
  assert.notEqual(await face(),before);
  assert.deepEqual(await p.evaluate(i=>[Q16Skins.current(i),Q18Book.id(i)],i),[id,id]);
 }
 await wear(0,'lan-go-cua');await wear(1,'rap-deo-vai');
 await tap('#doi75 [data-seat="0"]');await tap('#doi75 [data-hero="2"]');
 await snap(p,'equipped');
 assert.deepEqual(await p.evaluate(state),start);
 if(mobile)await tap('#doi75Confirm');else await p.keyboard.press('s');
 await p.waitForFunction(()=>mode==='entry69'||mode==='play');
 if(await p.evaluate(()=>mode==='entry69'))await p.keyboard.press('Enter');
 await p.waitForFunction(()=>ldAccepted&&mode==='play',null,{timeout:15000});
 const after=await p.evaluate(state);
 assert.deepEqual(after,{...start,slot:start.slot+1,team:[2,1,0]});
 assert.deepEqual(await p.evaluate(()=>[chosen,ldContract.id,ldGear,ldKitUsed,Q16Skins.current(0),Q16Skins.current(1)]),[2,selected,'medkit',false,'lan-go-cua','rap-deo-vai']);
 assert.deepEqual(await p.evaluate(()=>{const a=party[active];a.hp=a.maxhp-50;const hp=a.hp;u4UseKit();u4UseKit();return [ldKitUsed,a.hp-hp,LD.coins]}),[true,35,start.coins]);
 await p.reload();await ready();
 assert.deepEqual(await p.evaluate(()=>[Q75.main,Q16Skins.current(0),Q16Skins.current(1),Q72Life.read().slot]),[2,'lan-go-cua','rap-deo-vai',start.slot+1]);
 await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();ldInventory()});
 assert.equal(await p.locator('#dialog [id^=buy-]').count(),0);
 assert.match(await p.locator('#dialog').innerText(),/Áo giáp phế liệu/);
 console.log(width+'px · original hand on back, 2 outfits, 1 shift, 1 free kit, reload ✓');
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{for(const [w,h,m] of [[390,690,true],[320,568,true],[844,390,true],[1280,720,false]]){
  const c=await browser.newContext({viewport:{width:w,height:h},isMobile:m,hasTouch:m,reducedMotion:w===844?'no-preference':'reduce'}),p=await c.newPage(),err=[];
  p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(12000);
  try{await test(p,'http://127.0.0.1:'+srv.address().port+'/11/?khach=1',m);assert.deepEqual(err,[])}
  catch(e){await snap(p,'failure');console.error(err);throw e}
  finally{await c.close()}
 }}finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

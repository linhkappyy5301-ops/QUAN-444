// 14.2: inspect the actual entry, keyboard routing and radio/setting controls
// at five phone/desktop sizes. Browser test profiles only, no live saves.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const shape=sel=>{const el=document.querySelector(sel),r=el?.getBoundingClientRect(),c=r&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return r&&{w:r.width,h:r.height,x:r.x,y:r.y,right:r.right,bottom:r.bottom,visible:!!el.getClientRects().length&&el.contains(c)}};
async function visible(p,sel,min=40){
 const r=await p.evaluate(shape,sel);assert.ok(r?.visible&&r.w>=min-.5&&r.h>=min-.5&&r.x>=-.5&&r.y>=-.5&&r.right<=p.viewportSize().width+.5&&r.bottom<=p.viewportSize().height+.5,sel+' '+JSON.stringify(r));return r;
}
const profile=()=>({cash:LD.coins,crystals:LD.crystals,slot:Q72Life.read().slot,team:[Q75.main,...Q75.supports(Q75.main)],save:Q98Save.local.getItem('qt444-living-v1')});
async function start(p,url){
 await p.goto(url);await p.waitForFunction(()=>Q75Team&&Q72Life&&Q77Acc?.account&&Q30Coach,null,{timeout:70000});
 await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}))});
 await p.reload();await p.waitForFunction(()=>Q75Team&&Q72Life&&Q77Acc?.account&&Q30Coach,null,{timeout:70000});
 await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu()});
 await p.waitForTimeout(350);assert.equal(await p.title(),require('./ban-nay.cjs').title);
}
async function shot(p,id){if(process.env.PREVIEW_DIR){fs.mkdirSync(process.env.PREVIEW_DIR,{recursive:true});await p.screenshot({path:path.join(process.env.PREVIEW_DIR,p.viewportSize().width+'x'+p.viewportSize().height+'-'+id+'.png')})}}
async function radio(p){
 await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();chosen=0;ldBoard()});
 await p.waitForSelector('#tune15');await pause(300);
 const target=await visible(p,'#tune15',44);
 const dial=await p.locator('#tune15').evaluate(el=>{
  const r=el.getBoundingClientRect(),label=el.querySelector('span').getBoundingClientRect(),key=el.querySelector('kbd')?.getBoundingClientRect();
  return {h:el.clientHeight,fit:el.scrollWidth<=el.clientWidth+1&&(!key?.width||key.left>=label.right),
   hit:[r.top+3,r.bottom-3].every(y=>el.contains(document.elementFromPoint(r.left+r.width/2,y)))};
 });
 assert.ok(dial.hit&&dial.fit&&dial.h<=34&&target.w<=(p.viewportSize().width<900?110:150),'Đài gọn, chạm được cả mép '+JSON.stringify({target,dial}));
 assert.match(await p.locator('#tune15').innerText(),/Đài rỉ sét/i);await shot(p,'board');
 const before=await p.evaluate(profile);
 await p.locator('#tune15').click();await p.waitForSelector('#radio15[open]');
 for(let j=0;j<3;j++){
  const tab='#radio15 nav [data-s="'+j+'"]';await visible(p,tab,39);await p.locator(tab).click();
  assert.equal(await p.locator('#radio15').getAttribute('data-band'),String(j));await visible(p,'#radio15 [data-s=close]',39);
  const controls=await p.locator('#radio15 section button').count();
  for(let k=0;k<controls;k++){const s=await p.locator('#radio15 section button').nth(k).evaluate(el=>{const r=el.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,hit:el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}});assert.ok(s.hit&&s.w>=39&&s.h>=39,JSON.stringify(s))}
  await shot(p,'radio-'+j);
 }
 await p.locator('#radio15 [data-room="4"]').click();assert.match(await p.locator('#radio15 .mind15').innerText(),/Phường Rỉ Sét/i);
 await p.keyboard.press('ArrowLeft');assert.equal(await p.locator('#radio15').getAttribute('data-band'),'1');
 await p.keyboard.press('Escape');assert.equal(await p.locator('#radio15').count(),0);
 assert.deepEqual(await p.evaluate(profile),before,'Chỉ xem đài không đổi tiến độ');
 // Original three actual tickets remain on board after closing the radio.
 assert.equal(await p.locator('#dialog .ldContractGrid button.mission60').count(),3);
 await p.evaluate(()=>{menu();document.querySelectorAll('dialog[open]').forEach(d=>d.close());Q25Lines.play('sau',()=>{})});
 await p.waitForSelector('#q25lines[open]');await visible(p,'#q25lines .q25radio142',44);
 const beat=await p.locator('#q25lines').getAttribute('data-line');await p.locator('#q25lines .q25radio142').click();await p.waitForSelector('#radio15[open]');
 assert.equal(await p.locator('#radio15 [data-s=deal]').count(),0,'Radio giới thiệu không bốc kèo');
 await p.keyboard.press('ArrowRight');assert.equal(await p.locator('#radio15').getAttribute('data-band'),'1');
 await p.keyboard.press('Escape');assert.equal(await p.locator('#radio15').count(),0);
 assert.equal(await p.locator('#q25lines').getAttribute('data-line'),beat);await p.locator('#q25lines [data-q25=next]').click();
 assert.equal(await p.locator('#q25lines').getAttribute('data-line'),String(+beat+1));
 await p.keyboard.press('Escape');assert.equal(await p.locator('#q25lines').count(),0);
}
async function dispatch(p){
 await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();Q72Life.open(true)});
 await p.waitForSelector('#life72 button.mission72');
 // 14.4.1: Săn quái mở thẳng bảng kèo. Cuộc gọi Chú Sáu và phần chuẩn bị dời sang nút Đài Rỉ Sét.
 await p.locator('#life72 button.mission72').first().click();await p.waitForSelector('#dialog.ldBoard .ldContractGrid');
 assert.equal(await p.locator('#eye104[open],#sau106').count(),0,'Săn quái không qua màn trung gian');
 await p.evaluate(()=>{menu();Q72Life.open(true)});await p.waitForSelector('#life72 [data-life=sau444]');
 await p.locator('#life72 [data-life=sau444]').click();await p.waitForSelector('#eye104[open] #prep104:not([hidden])');
 await p.locator('#go104').click();await p.waitForSelector('#sau106 .radio106');
 await p.waitForFunction(()=>document.querySelector('#sau106')?.dataset.line!=null);
 await visible(p,'#sau106 .radio106',40);
 await p.locator('#sau106 .radio106').click();await p.waitForSelector('#radio15[open]');
 const beat=await p.locator('#sau106').getAttribute('data-line');await pause(1200);
 assert.equal(await p.locator('#sau106').getAttribute('data-line'),beat,'Cảnh tự chạy phải dừng khi mở đài');
 await p.keyboard.press('Escape');await p.waitForSelector('#radio15',{state:'detached'});
 assert.equal(await p.locator('#sau106').getAttribute('data-line'),beat);
 await p.locator('#sau106 .skip106').click();await p.waitForSelector('#dialog.ldBoard .ldContractGrid');
 await shot(p,'dispatch-board');
}
async function prefs(p){
 await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();document.getElementById('prefs57').click()});
 await p.waitForSelector('#settings57[open]');
 for(const tab of ['view','battle','sound','profile']){
  await visible(p,'#settings57 [data-pref142='+tab+']',39);await p.locator('#settings57 [data-pref142='+tab+']').click();
  await visible(p,'#done57',40);await shot(p,'settings-'+tab);
  const page=await p.evaluate(()=>{const f=document.querySelector('#settings57 form'),r=f.getBoundingClientRect();return {h:f.clientHeight,sh:f.scrollHeight,done:document.getElementById('done57')===f.lastElementChild,visible:[...f.querySelectorAll('[data-pref-group142]')].filter(e=>e.offsetWidth).map(e=>e.dataset.prefGroup142)}});
  assert.ok(page.done,'XONG ở cuối');assert.ok(page.sh<=page.h+3,'Cài đặt phải vừa trang '+tab+' '+JSON.stringify(page));
  assert.ok(page.visible.length&&page.visible.every(k=>k===tab));
 }
 await visible(p,'#tk77set [data-a=code]',40);await p.locator('#tk77set [data-a=code]').click();await p.waitForSelector('#tk77code[open]');
 await visible(p,'#saveFile77',40);await shot(p,'save');await p.evaluate(()=>document.querySelector('#tk77code').close());
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{for(const [w,h,m] of [[320,568,true],[390,844,true],[667,375,true],[844,390,true],[1280,720,false]]){
  const c=await browser.newContext({viewport:{width:w,height:h},isMobile:m,hasTouch:m,reducedMotion:'reduce'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
  try{await start(p,'http://127.0.0.1:'+srv.address().port+'/11/?khach=1');if(process.env.DISPATCH_ONLY){await dispatch(p);console.log(w+'×'+h+' Đài trong cuộc gọi Chú Sáu ✓');continue}await radio(p);await prefs(p);if(w===390||w===844)await dispatch(p);
   await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());ldHQ()});await p.waitForSelector('#room57');await pause(250);
   const wallet=await p.evaluate(()=>{const a=document.querySelector('#dialog .ldProfile').getBoundingClientRect(),b=document.querySelector('#dialog .ldWallet').getBoundingClientRect(),xp=document.querySelector('#dialog .ldStats').getBoundingClientRect();return [a.left,b.right,a.right,xp.right,b.left]});
   assert.ok(wallet[1]<=wallet[2]+1&&wallet[3]<=wallet[4]+1,'Ví bị cắt '+JSON.stringify(wallet));await shot(p,'hq');
   assert.deepEqual(err,[]);console.log(w+'×'+h+' Đài / cảnh giới thiệu / bốn nhóm cài đặt / chuyển máy / ví HQ ✓');
  }finally{await c.close()}
 }}finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

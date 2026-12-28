// node tests/anhsang131.cjs · 13.1: lớp ánh sáng GPU phải bật, tắt, hạ nấc, mất ngữ cảnh rồi về mà không bao giờ để hình đứng.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 await new Promise(d=>srv.listen(0,d));const goc='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await(await b.newContext({viewport:{width:900,height:520}})).newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));p.on('console',m=>/Ánh sáng/.test(m.text())&&loi.push(m.text()));
  await p.goto(goc+'/11/index.html?khach=1');await p.waitForFunction(()=>globalThis.Q38Sang&&globalThis.Q30Coach,null,{timeout:60000});await p.waitForTimeout(800);
  const xem=()=>p.evaluate(()=>{const c=document.getElementById('sang38');return [Q38Sang.on,!!c&&c.style.display==='block',Q38Sang.hong]});
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const c={...ldMake('A',0),evt:'none',boss:false,theme:0};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c)});await p.waitForFunction(()=>mode==='play'&&Q4?.spec&&Q4.R&&player,null,{timeout:30000});await p.waitForTimeout(1500);
  assert.deepEqual(await xem(),[false,false,0],'máy vẽ bằng CPU thì giữ hình gốc');
  await p.evaluate(()=>{mode='pause';Q38Sang.chon('on');draw(1);draw(2)});assert.deepEqual(await xem(),[true,true,0],'bật');
  for(const n of [1,2])assert.deepEqual(await p.evaluate(n=>{Q38Sang.nac=n;draw(3);draw(4);return [Q38Sang.on,Q38Sang.hong]},n),[true,0],'nấc '+n);
  await p.evaluate(()=>{Q38Sang.nac=3;draw(5)});assert.deepEqual(await xem(),[false,false,0],'nấc 3 trả hình gốc');
  await p.evaluate(()=>{Q38Sang.nac=0;draw(6);window.x=Q38Sang.canvas.getContext('webgl2').getExtension('WEBGL_lose_context');x.loseContext()});await p.waitForTimeout(400);
  await p.evaluate(()=>draw(7));assert.equal((await xem())[1],false,'mất ngữ cảnh thì ẩn lớp phủ');
  await p.evaluate(()=>x.restoreContext());await p.waitForTimeout(500);await p.evaluate(()=>{draw(8);draw(9)});assert.deepEqual(await xem(),[true,true,0],'ngữ cảnh về thì dựng lại');
  await p.setViewportSize({width:420,height:760});await p.waitForTimeout(400);await p.evaluate(()=>{draw(10);draw(11)});assert.deepEqual(await xem(),[true,true,0],'xoay màn');
  await p.evaluate(()=>{Q38Sang.chon('off');draw(12)});assert.equal((await xem())[1],false,'tắt trong Cài đặt');
  // Cảnh truyện: nấc 3 hoặc tắt giữa cảnh thì lớp phủ phải biến mất ngay, không đứng hình.
  await p.evaluate(()=>{mode='menu';Q38Sang.chon('on');Q36Canh.play('rescue',()=>{})});await p.waitForFunction(()=>Q36Canh.active&&Q38Sang.canvas?.style.display==='block',null,{timeout:10000});assert.equal((await xem())[1],true,'cảnh truyện có ánh sáng');
  // Observe the next painted frame, even when a software GPU takes over 700 ms.
  await p.evaluate(()=>{Q38Sang.nac=3;return new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true))))});
  assert.ok(await p.evaluate(()=>Q36Canh.active&&Q38Sang.nac===3));
  assert.equal((await xem())[1],false,'cảnh truyện nấc 3 không đứng hình');
  assert.deepEqual(loi,[]);
  // Low Poly: máy không dựng được thì trả đủ bóng chân và vật liệu cũ; bật thì không lỗi.
  for(const [g,chet] of [['auto',true],['on',false]]){
   const q=await(await b.newContext({viewport:{width:700,height:400}})).newPage(),e2=[];q.on('pageerror',e=>e2.push(e.message));q.on('console',m=>m.type()==='error'&&/shader|THREE|WebGL/i.test(m.text())&&e2.push(m.text().slice(0,300)));
   await q.goto(goc+'/11/low-poly/index.html?gpu='+g);await q.waitForFunction(()=>globalThis.Q38Low,null,{timeout:60000});await q.waitForTimeout(9000);
   assert.equal(await q.evaluate(()=>Q38Low.dead),chet,'low poly '+g);assert.equal(await q.evaluate(()=>Q38Low.bong),chet?null:.05,'bóng chân '+g);assert.deepEqual(e2,[]);await q.close();
  }
  console.log('ánh sáng 13.1 ✓');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

const fs=require('fs'),http=require('http'),path=require('path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(process.env.Q444_ROOT||path.join(__dirname,'..')),source=!!process.env.Q444_SOURCE,out=process.env.Q444_SHOTS;
const mime={'.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.resolve(root,'.'+new URL(q.url,'http://localhost').pathname);if(!f.startsWith(root+path.sep))return r.writeHead(403).end();
 fs.readFile(f,(e,b)=>r.writeHead(e?404:200,{'content-type':mime[path.extname(f)]||'application/octet-stream','cache-control':'max-age=600'}).end(e?'':b))});
(async()=>{
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:699},deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('error',e.message)});
 p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Săn ảnh'))console.log(m.text())});
 const shot=async name=>{if(out)await p.screenshot({path:path.join(out,name+'.png')})};
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc':'index')+'.html?reviewQA=1&khach=1&trial=chup1502';
 const start=async()=>{await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.QReview444&&window.Q14Story&&window.Q77Acc?.account);
 await p.evaluate(()=>{Q14Story.skipIntro(true);for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()})};
 const tap=s=>p.tap(s,{timeout:8000});
 const pose=()=>p.locator('#photoReview444').evaluate(h=>JSON.parse(h.dataset.pose));
 const wait=async(key,value,timeout=21000)=>p.waitForFunction(([key,value])=>{const data=document.getElementById('photoReview444')?.dataset.pose;return data&&JSON.parse(data)[key]===value},[key,value],{timeout});
 const enter=async()=>{await tap('#jobsTitle444');await tap('#jobTitle444photo');await wait('locked',false)};
 await start();
 const startWallet=await p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot]);
 await enter();await shot('intro');
 const guide=p.locator('#steps1502');
 assert(await guide.isVisible(),'Hướng dẫn phải mở khi vào lần đầu');
 const routes=new Set();
 for(let i=0;i<3;i++){
  const scene=await pose();routes.add(scene.route);console.log('scene',scene.route,scene.mode);
  const initialSize=p.viewportSize();
  for(const size of [{width:844,height:390},{width:320,height:568}]){
   await p.setViewportSize(size);
   await p.waitForFunction(([w,h])=>{
    const shadow=document.querySelector('#photoReview444 > div').shadowRoot;
    const canvas=shadow.querySelector('#photoFocus1457 > canvas').getBoundingClientRect();
    return canvas.width===w&&canvas.height===(w>h?h-54:h-40);
   },[size.width,size.height],{timeout:5000});
   await p.waitForTimeout(150);
   const {x,y,view}=await pose();
   const box=await p.locator('#photoFocus1457 > canvas').boundingBox();
   const x0=(x-view.x)*box.width/view.w,y0=(y-view.y)*box.height/view.h;
   const stick=await p.locator('#photoFocus1457 .stick1502').boundingBox();
   const bar=await p.locator('#photoFocus1457 footer').boundingBox();
   console.log('layout',size.width,x0,y0,bar.y,stick.x+stick.width);
   await shot(scene.route+'-field-'+size.width);
   assert(y0<bar.y&&x0>stick.x+stick.width+5,'Chừa chỗ cho nhân vật đứng trên thanh công cụ, cạnh cần kéo');
  }
  await p.setViewportSize(initialSize);
  if(i===0){
   await tap('#guide1502');assert(!await guide.isVisible());await tap('#guide1502');assert(await guide.isVisible());
   await p.keyboard.down('d');await p.waitForFunction(x=>JSON.parse(document.querySelector('#photoReview444').dataset.pose).x>x+28,scene.x,{timeout:5500});await p.keyboard.up('d');
   await tap('#cover1457');await wait('quiet',true);await shot('nup');
   assert(!await guide.isVisible(),'Hướng dẫn thu gọn sau khi núp');
  }
  if(scene.route==='b3-main')await p.setViewportSize({width:360,height:900});
  if(i===2&&scene.route!=='b3-main')await p.setViewportSize({width:844,height:390});
  await tap('#primary1457');await wait('mode','aim');
  assert((await pose()).quiet,'Phải đưa Dũng về đúng thùng trước khi ngắm');
  await shot(scene.route+'-aim');
  if(i===0){
   await p.mouse.move(160,320);await p.mouse.down();await p.mouse.move(330,380,{steps:3});await p.mouse.up();
   await tap('#center1502');await tap('#cover1457');await wait('mode','street');await tap('#primary1457');
  }
  await wait('grade',true,31000);
  await tap('#primary1457');await p.waitForSelector('#give1457:visible',{timeout:6500});
  await shot(scene.route+'-proof');
  const result=await p.evaluate(()=>{const a=QReview444.snapshot().photo;return [a.shots[0].id,a.shots[0].img.startsWith('data:image/jpeg;base64,'),a.shots.length,a.shots[0].img.length]});
  assert.deepEqual(result.slice(0,3),[scene.subject,true,i+1]);console.log('photo',result);
  if(i===0){
   await tap('#cityReturn');await p.waitForSelector('#jobsDesk444');await tap('#jobTitle444photo');
   await p.waitForSelector('#give1457:visible');assert(!await guide.isVisible());
  }
  await tap('#give1457');
  if(i===0){await p.waitForSelector('[data-evidence=chusau]:visible');await shot('choice');await tap('[data-evidence=chusau]')}
  const state=await p.evaluate(()=>{const a=QReview444.snapshot().photo;return [a.focus1457.status,Object.keys(a.receipts).length,a.livingEvidence.status]});
  assert.deepEqual(state,['done',i+1,'ready']);
  if(i<2){await tap('#again1457');await wait('locked',false);await p.setViewportSize({width:390,height:699});await shot('entry'+i)} 
 }
 assert.equal(routes.size,3);
 await tap('#cityReturn');await p.waitForSelector('#jobsDesk444');await start();await enter();assert(!await guide.isVisible());await tap('#album1457');await p.waitForSelector('#save1457:visible');
 const after=await p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot,QReview444.snapshot().photo.shots.length]);
 assert.deepEqual(after,[...startWallet,3]);assert.deepEqual(errors,[]);
 console.log('PASS Săn ảnh · 3 bản đồ · hướng dẫn, tự núp, căn lại, chụp, nhận ảnh, chứng cứ, quay lại, lưu qua tải lại');
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

// 15.1.0: nhẹ bộ nhớ, đảo chạm hai lần, bỏ Đấu trường, bàn đấu không che người. node tests/nhe1510.cjs
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(err?'':data)});
});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||process.env.CHROMIUM,args:['--no-sandbox','--mute-audio']});
 const errors=[];
 try{for(const [width,height] of [[390,699],[320,568],[844,390]]){
  const c=await b.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1}),p=await c.newPage();
  p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(width+' '+e.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/${entry}?khach=1`,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.Q16Zoom&&window.Q72Life&&window.Q14Story&&window.QCompass991&&window.Q39Tai);await p.waitForTimeout(2500);
  const con=await p.evaluate(()=>Q39Tai.con);assert.ok(con>120,'màn đầu đã mở hết hình: còn chờ '+con);
  assert.equal(await p.evaluate(()=>Q30Light.level),1);
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});
  assert.equal(await p.locator('#arena999Open').count(),0);assert.ok(await p.evaluate(()=>!!QArena999.launch),'trận trùm còn cần bộ máy đấu');
  await p.evaluate(()=>{LD.completed=3;Q72Life.open(true)});
  for(let i=0;i<8;i++){await p.waitForTimeout(400);await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))if(d.id!=='life72')d.close()})}
  // Màn báo tuần có thể còn phủ trên đảo; chỉ chạm khi khu đó thật sự nằm trên cùng.
  const at=await (await p.waitForFunction(()=>{for(const d of document.querySelectorAll('dialog[open]'))if(d.id!=='life72')d.close();const e=document.querySelector('#life72 .pier72[data-life=forge]'),r=e?.getBoundingClientRect();if(!r?.width)return false;const x=r.x+r.width/2,y=r.y+r.height/2;return e.contains(document.elementFromPoint(x,y))&&[x,y]})).jsonValue();
  await p.touchscreen.tap(...at);await p.waitForSelector('#zoom16[open]');await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(()=>document.querySelector('#zoom16').open&&!document.querySelector('#forge16')?.open),true,'phải dừng ở bản đồ, không tự vào');
  assert.equal(await p.locator('#zoom16 button:visible').count(),2);await p.touchscreen.tap(width*.3,height*.55);await p.waitForSelector('#forge16[open]');
  if(width<height){
   await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();document.getElementById('tbcTitle444').click()});
   await p.locator('#arenaStart444').waitFor();await p.locator('#arenaStart444').click();await p.waitForSelector('[data-guide]');await p.waitForTimeout(800);
   const r=await p.evaluate(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),h=Math.max(q('.hud.b0').bottom,q('.hud.b1').bottom),n=[...document.querySelectorAll('.nth')].map(e=>e.getBoundingClientRect().top),l=q('.chu.hocUX'),m=[...document.querySelectorAll('.o.o0 .mieng')].map(e=>e.getBoundingClientRect());return {h,n,l:[l.left,l.top,l.right,l.bottom],che:m.slice(0,2).filter(a=>a.bottom>l.top+2).length,W:innerWidth,tay:q('.tay').top}});
   assert.ok(r.n.every(y=>y>=r.h-4),'bảng máu che nhân vật '+JSON.stringify(r));assert.equal(r.che,0,'thẻ hướng dẫn che bình '+JSON.stringify(r));assert.ok(r.l[0]>=0&&r.l[2]<=r.W+1);
  }
  await c.close()}
  {// Quái đi vòng được nhà, đồ phố văng rồi nằm yên.
   const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true}),p=await c.newPage();p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));
   await p.goto(`http://127.0.0.1:${srv.address().port}/${entry}?khach=1`,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.QDuong1600&&window.QDoPho1600&&window.Q14Story&&window.QCompass991);
   await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();LD.completed=12;ldContract={...ldMake('D',1),evt:'none'};ldAccepted=false;ldDeploy()});
   await p.waitForTimeout(900);await p.evaluate(()=>[...document.querySelectorAll('dialog[open] button')].find(b=>/Vào trận/i.test(b.innerText))?.click());await p.waitForFunction(()=>mode==='play');await p.waitForTimeout(700);
   await p.evaluate(()=>{for(let i=1;i<6;i++){document.querySelector('#hang999[open]')?.close();QHang999.show(i,i+1)}document.querySelector('#hang999[open]')?.close()});
   const r=await p.evaluate(()=>{const keep=enemies,hid=q4Flood().filter(a=>!visible({x:a[0],y:a[1]},player)&&Math.hypot(a[0]-player.x,a[1]-player.y)<520);let toi=0,n=0;const now=performance.now.bind(performance);let k=now();performance.now=()=>k;
    for(let i=0;i<12&&hid.length;i++){const q=hid[Math.floor((i+.5)*hid.length/12)],e={type:'crawler',x:q[0],y:q[1],hp:50,st:'move'};enemies=[e];n++;for(let t=0;t<14;t+=1/60){const dx=player.x-e.x,dy=player.y-e.y,d=Math.hypot(dx,dy);if(d<62){toi++;break}moveO(e,dx/d*75/60,dy/d*75/60,15);k+=16.7}}
    performance.now=now;enemies=keep;
    for(let i=0;i<30&&!QDoPho1600.do.length;i++){enemies.length=0;update(1/60)}const D=QDoPho1600.do;if(D[0]){D[0].x=player.x+20;D[0].y=player.y}QDoPho1600.no(player.x,player.y,190,330);const bay=D.filter(d=>!d.ngu).length;for(let i=0;i<420;i++){enemies.length=0;update(1/60)}return {toi,n,bay,yen:D.every(d=>d.ngu)}});
   assert.equal(r.toi,r.n,'quái kẹt '+JSON.stringify(r));assert.ok(r.bay>=1&&r.yen,JSON.stringify(r));await c.close()}
  assert.deepEqual(errors,[]);console.log('PASS nhe1510');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

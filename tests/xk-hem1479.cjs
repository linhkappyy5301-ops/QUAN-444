// Hẻm sống: chạm có phản ứng, không ghi hồ sơ, không giành chạm của người dân, vẽ nhẹ.
// node tests/xk-hem1479.cjs [--source]  (--source chạy goc.html, chưa cần gom)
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
const MAX_DRAW=70,MAX_PX=2.2e6;
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||process.env.CHROMIUM,args:['--no-sandbox','--mute-audio']});
 const errors=[],seen=new Set();let top=0;
 try{for(const reduce of [false,true]){
  const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:reduce?'reduce':'no-preference'});
  const p=await c.newPage();p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/${entry}?khach=1`,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.QPho143&&window.Q14Story&&window.QCompass991&&window.QHem1479);
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();
   const f=QStreet99.frame;QStreet99.frame=(cv,g,dt)=>{window.__g=g;if(window.__z){const [z,d]=__z;g.zone=z;g.area=[0,1,2,0,0][z];g.day=d}return f(cv,g,dt)};
   Q72Life.open(true);document.querySelector('[data-life=exit]').click();QDo99.enter(true)});
  await p.waitForFunction(()=>window.__g?.view==='walk');
  const tide=await p.evaluate(()=>[Date.UTC(2026,0,18,20),Date.UTC(2026,1,1,22),Date.UTC(2026,0,26)].map(d=>QHem1479.tide(d)));
  assert(tide[0]>.97&&tide[1]>.97&&tide[2]<.7,'Trăng mới và trăng tròn thì nước lớn: '+tide);
  const save=()=>p.evaluate(()=>JSON.stringify(Object.entries(localStorage).sort()));
  const plan=reduce?[[0,true],[0,false]]:[[0,true],[0,false],[1,true],[2,false],[3,false],[4,true]];
  for(const z of plan){
   await p.evaluate(z=>{window.__z=z},z);
   await p.waitForTimeout(700);
   const live=await p.evaluate(()=>QHem1479.stats.live);
   assert(live.length>=1&&live.length<=3,'Mỗi khu 1–3 chuyện');
   const before=await save();
   for(const e of live){
    await p.evaluate(id=>{const e=QHem1479.stats.live.find(q=>q.id===id),h=__g.hero;h.x=Math.max(-1000,Math.min(1000,e.x-120));h.z=e.z<0?10:200;__g.dest=null;__g.cut=true},e.id);
    await p.waitForTimeout(450);
    const r=await p.evaluate(id=>{
     const cv=document.querySelector('#doCanvas'),b=cv.getBoundingClientRect(),q=QHem1479.stats.shown.find(q=>q.id===id);
     if(!q)return {miss:true};
     // Tìm điểm trong vật mà không có người hay biển: phải còn chỗ để chạm.
     for(const fy of [.35,.6,.15,.85])for(const fx of [0,.5,-.5,.8,-.8]){
      const x=b.left+(q.x+fx*q.w)/q.W*b.width,y=b.top+(q.y-fy*q.h)/q.H*b.height;
      if(document.elementFromPoint(x,y)!==cv)continue;
      if(QStreet99.aim(cv,x,y)===null)return {x,y};
     }
     return {blocked:q};
    },e.id);
    assert(r.x!=null,`${z} ${e.id} phải hiện và chạm được: `+JSON.stringify(r));
    const s=await p.evaluate(id=>({busy:QHem1479.stats.shown.find(q=>q.id===id)?.busy,dest:__g.dest,view:__g.view}),e.id);
    assert(s.busy,e.id+' phải có phản ứng');assert.equal(s.dest,null,'Chạm vật không bắt nhân vật đi');assert.equal(s.view,'walk','Không mở bảng');
    for(let i=0;i<5;i++){await p.waitForTimeout(60);const k=await p.evaluate(()=>QHem1479.stats);top=Math.max(top,k.draws);assert(k.draws<=MAX_DRAW,'Số nét vẽ '+k.draws);assert(k.pixels<=MAX_PX,'Bộ nhớ mảnh vẽ '+k.pixels);assert(k.shown.length<=3)}
    seen.add(e.id);
   }
   assert.equal(await save(),before,'Không được ghi gì vào hồ sơ');
  }
  // Người dân luôn được chạm trước.
  await p.evaluate(()=>{window.__z=[0,true];const h=__g.hero;h.x=__g.spots.find(s=>s.id==='rice').x+110;h.z=60;__g.cut=true});await p.waitForTimeout(500);
  const npc=await p.evaluate(()=>{const cv=document.querySelector('#doCanvas'),b=cv.getBoundingClientRect();for(let y=b.height*.4;y<b.height*.8;y+=12)for(let x=0;x<b.width;x+=12){const r=QStreet99.aim(cv,b.left+x,b.top+y);if(r?.spot?.id==='rice')return true}return false});
  assert(npc,'Cô Tư vẫn chạm được');
  await c.close();
 }}finally{await b.close();srv.close()}
 assert.deepEqual(errors,[]);assert.equal(seen.size,6,'Đủ sáu chuyện: '+[...seen]);
 console.log('Hẻm sống đạt:',[...seen].join(', '),'· nhiều nhất',top,'lần vẽ mỗi khung');
})().catch(e=>{console.error(e);process.exit(1)});

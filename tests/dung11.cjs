// node tests/dung11.cjs · 11.0: chiêu mộ Khứa Dũng (đánh quái, nhặt vật chứng, save cũ, hai tab).
// Cần Playwright và Chromium (CHROMIUM_PATH nếu cần).
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>{
 const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
 fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)});
});
(async()=>{
 await new Promise(d=>srv.listen(0,d));
 const url='http://localhost:'+srv.address().port+'/11/index.html?khach';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const c=await b.newContext({viewport:{width:1280,height:720}}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const open=async t=>{await t.goto(url);await t.waitForFunction(()=>globalThis.Q75&&globalThis.Q11Gifts,null,{timeout:60000});await t.waitForTimeout(1500)};
  const seed=(t,o)=>t.evaluate(o=>{Object.assign(LD,{completed:o.completed,discovered:o.found||[]});LD.roster75.joined=[0,2];LD.roster75.scans=0;if(o.legacy)delete LD.roster75.auto1437;
   if(!ldSave())throw Error('save')},o);
  await open(p);await seed(p,{completed:2});
  const win=how=>p.evaluate(how=>{
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   const c={...ldMake('C'),mod:'thuong',evt:'none',risk68:0,boss:false};
   ldContract=c;ldAccepted=true;ldRewarded=false;mode='play';chosen=0;reset(0);mode='play';
   Q4.spawns=[];Q4.waves=[];boss=null;enemies=[];specimens=[];buildings=[];ldLocations=[];ldRival=null;Q444LivingWorld.state.npcs=[];
   Object.assign(player,{x:460,y:400,z:0,inv:9});scanCD=0;
   if(how==='quai')enemies=[Object.assign(q4Enemy('crawler',500,400,0),{lwSpawn:0,hp:99,max:99})];
   if(how==='vat')specimens=[{x:480,y:400,name:'HOA HUYẾT',type:'x',desc:'',got:false}];
   if(how==='quai')hitEnemy(enemies[0],1,true);else collect();
   const g=ldReady;ldReady=()=>true;try{ldComplete(true)}finally{ldReady=g}
   return [LD.roster75.scans,Q75.unlocked(1)];
  },how);
  assert.deepEqual(await win('hut'),[0,false],'không làm gì không tính');
  assert.deepEqual(await win('vat'),[1,false],'vật chứng được tính');
  assert.deepEqual(await win('quai'),[2,true],'quái sống được tính, Dũng vào đội');
  await open(p);assert(await p.evaluate(()=>Q75.unlocked(1)),'còn sau khi tải lại');

  await seed(p,{completed:4,found:['HOA HUYẾT']});await open(p);
  assert(!await p.evaluate(()=>Q75.unlocked(1)),'hồ sơ mới không mở Dũng chỉ vì tải lại');
  // Older saves could lose their earned recruitment count.
  await seed(p,{legacy:true,completed:4,found:['HOA HUYẾT']});await open(p);
  assert(await p.evaluate(()=>Q75.unlocked(1)&&Q75.supports(0).includes(1)),'save cũ được sửa');
  await seed(p,{legacy:true,completed:3,found:['HOA HUYẾT']});await open(p);
  assert(!await p.evaluate(()=>Q75.unlocked(1)),'chưa đủ kèo thì vẫn khóa');

  // Tab thứ hai lưu trước: ví mới giữ nguyên, người vừa tuyển không mất.
  const q=await c.newPage();await open(q);
  await q.evaluate(()=>{LD.coins+=777;if(!ldSave())throw Error('tab')});
  const coins=await q.evaluate(()=>LD.coins);
  await p.evaluate(()=>{LD.roster75.joined.push(1);if(ldSave())throw Error('phải báo xung đột')});
  await q.close();await open(p);
  assert.deepEqual(await p.evaluate(()=>[Q75.unlocked(1),LD.coins]),[true,coins],'gộp đội giữa hai tab');
  assert.deepEqual(errors,[]);
  console.log('dung11: OK');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1;srv.close()});

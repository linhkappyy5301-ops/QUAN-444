// node tests/the1437.cjs [--source] · thẻ triệu hồi và hồi máu, hồ sơ khách tạm.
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
async function start(fn){
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,350))});p.on('console',e=>{if(e.type()==='warning'&&e.text().includes('Q30Coach'))console.log(e.text().slice(0,120))});
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/'+entry+'?khach=1&fresh=1',{timeout:105000,waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.Q14Story&&window.Q30Coach&&window.Q75&&window.Q77Acc?.account&&window.Q16Forge&&window.QUI143,null,{timeout:60000});
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();window.clearAll=()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()};clearAll()});
  await p.evaluate(()=>document.fonts.ready);await fn(p);assert.deepEqual(errors,[]);
 }finally{await b.close();srv.close()}
}
const entry=process.argv.includes('--source')?'goc.html':'index.html';
start(async p=>{
 const cards=await p.evaluate(()=>{
  const results=[];
  function enter(contract){
   clearAll();LD.aid=false;chosen=0;
   ldContract=contract;ldAccepted=true;ldRewarded=false;mode='play';reset(0);mode='play';
   q4Enter(Q4.plan.length-1);mode='play';
   if(!Q4.spec.boss||!boss)throw Error('Thiếu trùm ở ải cuối');
  }
  const count=()=>[Q444Next.scans().filter(id=>id==='mom').length,LD.cards.filter(id=>id==='mom').length];
  function strike(){
   const hp=boss.hp;
   hitBoss(20,true);
   if(!(boss.hp<hp&&boss.marked>0))throw Error('Đòn đánh chưa trúng '+boss.name);
   results.push(count());
  }
  // Song bosses can reuse the sewer boss's combat template. The real boss
  // must remain collectible even if the first contract used that template.
  enter(Q4B.contract(2,6));
  if(boss.song!==2||boss.kind!=='randen')throw Error('Sai hợp đồng Rắn Đen');
  results.push(count());strike();
  enter(ldMake('S',0,S_CONTRACTS.find(row=>row[8]&&row[0].includes('Mồm Cống'))));
  if(boss.song!=null||boss.qKind!=='mom')throw Error('Sai hợp đồng Mồm Cống');
  strike();strike();
  return results;
 });
 assert.deepEqual(cards,[[0,0],[0,0],[1,1],[1,1]],'Sai hồ sơ hoặc thẻ Mồm Cống');
 const health=await p.evaluate(()=>{
  clearAll();ldContract={...ldMake('F',0),evt:'none',mod:'thuong',risk68:0,boss:false};
  ldAccepted=true;ldRewarded=false;mode='play';chosen=0;reset(0);mode='play';
  Q4.spawns=[];Q4.waves=[];Q4.clear=false;boss=null;crystals=[];specimens=[];heals=[];buildings=[];ldLocations=[];ldRival=null;
  Object.assign(Q4.R,{x0:100,y0:100,x1:920,y1:720});
  Object.assign(EXIT,{x:840,y:650});Object.assign(player,{x:410,y:395,z:0});
  const distant=Object.assign(q4Enemy('crawler',690,395,0),{qKind:'hoa',lwSpawn:0,hp:80,max:80});
  // The remaining live enemy rules out any room-clear payout.
  enemies=[distant,q4Enemy('pounce',740,520,1)];
  const kit={x:690,y:405,got:false};heals.push(kit);
  const hero=party[active];hero.hp=hero.maxhp-75;
  const before=hero.hp,random=Math.random;
  try{
   Math.random=()=>.01;
   hitEnemy(distant,10000,true,{type:'arrow',vx:440,vy:0});
  }finally{Math.random=random}
  const drop=heals.find(h=>h.dropped);
  if(!distant.dead||!drop||dist(player,drop)<200)throw Error('Thiếu máu rơi từ quái ở xa');
  const step=()=>{collect();return [hero.hp-before,drop.got,kit.got]};
  const far=step(),repeat=step();
  Object.assign(player,{x:kit.x-12,y:kit.y});
  const near=step();
  return {amount:drop.heal||30,far,repeat,near,last:step()};
 });
 const {amount,far,repeat,near,last}=health;
 assert.deepEqual(far,[amount,true,false],'Máu quái rơi phải tự hồi từ xa');
 assert.deepEqual(repeat,far,'Không được dùng lại máu đã nhận');
 assert.deepEqual(near,[amount+30,true,true],'Chỉ nhận hộp máu tĩnh khi đến gần');
 assert.deepEqual(last,near);
 console.log(entry,'· Rắn Đen, thẻ Mồm Cống, máu rơi và hộp máu tĩnh ✓');
}).catch(e=>{console.error(e);process.exit(1)});

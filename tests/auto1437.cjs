// node tests/auto1437.cjs [--source] · browser-only, disposable guest hunts.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'../11');
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(file,(err,data)=>{
  res.writeHead(err?404:200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
  res.end(err?'':data);
 });
});
function hunt(){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 QCompass991.skip();Q14Story.skipIntro();
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 LD.completed=2;LD.roster75.joined=[0,2];LD.roster75.scans=0;LD.aid=false;
 ldContract={...ldMake('F',0),evt:'none',mod:'thuong',risk68:0,boss:false,quick60:true,c:1,s:1,k:1};
 ldAccepted=true;ldRewarded=false;mode='play';chosen=0;reset(0);play();
 Q4.spawns=[];Q4.waves=[];Q4.clear=false;boss=null;crystals=[];specimens=[];heals=[];buildings=[];ldLocations=[];ldRival=null;
 Q444LivingWorld.state.npcs=[];Q444Next.state.people=[];
 Object.assign(Q4.spec,{needC:1,needS:1,boss:false});
 Object.assign(Q4.R,{x0:110,x1:900,y0:100,y1:710});
 const x=450,y=400;
 Object.assign(EXIT,{x:810,y:650});
 Object.assign(player,{x,y,z:0,inv:9});
 const mob=(dx,id)=>Object.assign(q4Enemy('crawler',x+dx,y,0),{qKind:id,lwSpawn:0,hp:80,max:80,stun:0,marked:0});
 const key=k=>{
  for(const type of ['keydown','keyup'])document.body.dispatchEvent(new KeyboardEvent(type,{key:k,bubbles:true,cancelable:true}));
 };
 const markCount=()=>Q82.weekRows().find(w=>w.k==='mark').have;
 const samples=()=>Q82.outfit('dung-may').have;
 const amount=()=>Q78Album.collected().reduce((n,o)=>n+o.count,0);
 const records=()=>JSON.stringify([LD.coins,LD.crystals,LD.xp,LD.cards,Q444Next.scans(),Q78Album.collected(),Q82.rows(),Q82.weekRows(),Q82.state.hunts,samples(),found,archive.length]);
 const shoot=(e,damage)=>{
  // Force the low end of the drop roll only during this impact.
  const rnd=Math.random;
  try{Math.random=()=>.01;hitEnemy(e,damage,true,{type:'arrow',vx:440,vy:0})}
  finally{Math.random=rnd}
 };
 const near=mob(49,'hoa');
 enemies=[near];u4Frame(0);updateHUD();
 const before=records();
 for(let i=0;i<3;i++){key('e');key('Enter');u4Act()}
 check(!near.marked&&!near.stun&&near.hp===near.max&&!scanCD&&records()===before,'E hoặc Enter vẫn quét hoặc ghi thưởng');
 // An excluded room must never award a live profile, album entry or marked kill.
 for(const flag of ['practice','arena999','gate22']){
  const dummy=mob(200,'cot');enemies.push(dummy);
  ldContract[flag]=Q4.spec[flag]=true;
  shoot(dummy,10000);collect();
  check(dummy.dead&&records()===before&&!Q78Album.pending(),'Ghi thưởng ngoài kèo · '+flag);
  delete Q4.spec[flag];delete ldContract[flag];
 }
 // On the first hit, Giáp ×80 scales both hp and max before applying damage.
 const old=near.hp/near.max;
 shoot(near,3);
 check(near.hp/near.max<old&&!near.dead&&near.marked>0,'Trúng đòn nhưng thiếu dấu');
 check(Q444Next.scans().includes('hoa')&&LD.cards.includes('hoa'),'Thiếu hồ sơ triệu hồi hoặc thẻ Hoa Huyết');
 check(!amount()&&!samples()&&!archive.length&&!found,'Nhầm hồ sơ sống với tiêu bản hoặc vật chứng');
 // Kill a second, distant enemy outright, with a live enemy still in the room.
 const far=mob(275,'hoa');enemies.push(far);
 shoot(far,10000);collect();
 check(far.dead&&!Q4.clear&&dist(player,far)>200,'Cần hạ quái ở xa trước lúc dọn phòng');
 check(Q78Album.profile('hoa').count===1&&amount()===1&&!Q78Album.pending(),'Lọ ở xa chưa tự vào sổ');
 check(samples()===1&&markCount()===1&&Q82.state.hunts.hoa===1,'Thiếu tiến độ mẫu, dấu hoặc Hoa Huyết');
 check(!archive.length&&!found&&!q4StageClear(),'Lọ tự mở cổng');
 const paid=records();
 shoot(far,10000);
 for(let i=0;i<3;i++){key('e');key('Enter');collect()}
 check(records()===paid,'Tính thưởng trùng trên xác quái hoặc khi nhấn E');
 // A room objective must still point at its real target. Static items keep
 // collision, height and proximity checks even when a drop was just granted.
 const proof={x:x+310,y,type:'Máu',name:'HOA HUYẾT',desc:'',got:false};
 const gem={x:x+310,y,type:'iron',got:false};
 specimens=[proof];crystals=[gem];
 U4.pin=u4Objectives().findIndex(o=>u4ObjTarget(o.label)===proof);
 check(U4.pin>=0&&u4NavTarget()?.t===proof,'Không ghim được vật chứng');
 collect();check(!proof.got&&!gem.got,'Nhặt đồ tĩnh từ xa');
 proof.x=gem.x=x+20;
 mode='pause';collect();mode='play';check(!proof.got&&!gem.got,'Nhặt khi tạm dừng');
 player.z=70;collect();player.z=0;check(!proof.got&&!gem.got,'Nhặt khi ở quá cao');
 buildings=[{x:x+15,y:y-15,w:2,d:30}];
 collect();key('e');collect();
 check(!proof.got&&!gem.got&&records()===paid,'Nhặt xuyên tường');
 buildings=[];collect();collect();
 check(proof.got&&gem.got&&archive.length===1&&found===1&&samples()===2&&amount()===1,'Sai số vật chứng, tinh thể hay mẫu sau khi tới gần');
 const taken=records();collect();key('e');collect();check(records()===taken,'Tính vật chứng trùng');
 enemies=[far];
 check(q4StageClear()&&Q61.canTalk(),'Không mở được cổng sau khi thu đủ');
 ldRival={x:x+35,y,state:'pending',face:-1,time:0,split:false};u4Frame(0);
 key('e');check(mode==='rival'&&document.querySelector('#rvAvoid'),'E không mở cuộc gặp Kính Gỉ');
 document.querySelector('#rvAvoid').click();ldRival=null;
 enemies=[near];near.frozen=10;Q4.clear=false;
 charge=100;combatHits=4;
 for(let i=0;i<16;i++)update(1/60);
 check(over===0&&charge===100&&combatHits>=4,'Tự hóa thân khi đầy lực');
 u4Frame(0);updateHUD();
 return {mode,record:Q444Next.scans(),count:amount()};
}
function leaders(){
 // The ten captains share the same damage entry point. Use distinct species so
 // a previous captain's saved entry cannot make the next assertion pass.
 QCompass991.skip();Q14Story.skipIntro();
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 LD.roster75.joined=chars.map((_,i)=>i);LD.aid=false;
 const ids=['cot','bo','meo','gac','loc','bao','song','kim','mai','nhieu'];
 const mob=extra=>Object.assign(q4Enemy('crawler',player.x+55,player.y,0),{lwSpawn:0,hp:80,max:80,marked:0},extra);
 const hit=e=>{enemies=[e];hitEnemy(e,1,true,{type:'arrow',vx:440,vy:0})};
 for(const [i,id] of ids.entries()){
  ldContract={...ldMake('F',0),evt:'none',mod:'thuong',risk68:0,boss:false,quick60:true};
  ldAccepted=true;ldRewarded=false;mode='play';chosen=i;reset(0);mode='play';
  buildings=[];boss=null;
  const e=mob({qKind:id});
  hit(e);
  if(active!==i||!(e.marked>0)||!Q444Next.scans().includes(id))throw Error('Thiếu dấu hoặc hồ sơ · '+chars[i].name);
 }
 // A reskinned street monster must keep its real identity instead of issuing
 // the permanent card for the underlying combat template.
 const street=Q4SG.USABLE[0],alley=Q62Hem.list[0];
 hit(mob({qKind:'vo',sg:street.id}));
 hit(mob({qKind:'vo',hem62:alley.id}));
 mode='pause';
 return [!!Q4SG.state.seen[street.id],Q62Hem.seen.has(alley.id),Q444Next.scans().includes('vo'),LD.cards.includes('vo')];
}
function guides(){
 mode='pause';
 const texts=['#u4act','#keyboard','#scan','#tscan','#prompt','#u4quest'].map(sel=>document.querySelector(sel)?.textContent||'');
 texts.push(Q75.condition(1),Q75.condition(8),Q82.outfit('dung-may').goal,Q82.outfit('dung-long').goal);
 for(const row of [...Q82.weekRows(),...Q82.rows()])texts.push(row.t,row.hint);
 for(const tab of ['keys','tips','loop']){
  Q78HuongDan.openGuide(tab);
  const guide=document.querySelector('#hd78guide[open]');
  texts.push(guide.textContent);
  if(tab!=='loop')continue;
  const field=guide.querySelector('.chon1436 select');
  for(const group of guide.querySelectorAll('[data-group1436]')){
   group.click();
   for(const option of Array.from(field.options)){
    field.value=option.value;field.dispatchEvent(new Event('change'));
    texts.push(option.text,guide.querySelector('.ra1436').textContent,guide.querySelector('.nhac1436').textContent);
   }
  }
  guide.close();
 }
 return texts.flatMap(t=>String(t).match(/.{0,24}(?:quét|bấm e gần).{0,42}/giu)||[]);
}
(async()=>{
 let browser;
 try{
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const entry=process.argv.includes('--source')?'goc.html':'index.html';
  for(const touch of [true,false]){
   const p=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:720},isMobile:touch,hasTouch:touch});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   const ready=()=>p.waitForFunction(()=>window.Q75&&window.Q78Album&&window.Q30Coach&&window.Q77Acc?.account,null,{timeout:60000});
   await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1');
   await ready();
   const result=await p.evaluate(hunt);
   assert.deepEqual(result,{mode:'play',record:['hoa'],count:1});
   if(touch)await p.locator('#u4over').tap({timeout:30000});else await p.keyboard.press('q');
   assert(await p.evaluate(()=>over>0),'Bấm hóa thân không có tác dụng');
   assert.deepEqual(await p.evaluate(guides),[],'Còn hướng dẫn quét tay');
   await p.reload();await ready();
   assert.deepEqual(await p.evaluate(()=>[Q444Next.scans(),Q78Album.profile('hoa').count,Q82.state.hunts.hoa,Q82.outfit('dung-may').have]),[['hoa'],1,1,2]);
   assert.deepEqual(await p.evaluate(leaders),[true,true,false,false]);
   assert.deepEqual(errors,[]);await p.close();
   console.log(entry,touch?'Cảm ứng':'Bàn phím','· 10 đội trưởng, hồ sơ, lọ từ xa, vật chứng, tường, E, hóa thân, nhiệm vụ và tải lại ✓');
  }
 }finally{await browser?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

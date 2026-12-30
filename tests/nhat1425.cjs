// A disposable hunt, with real room, combat, movement and collection handlers.
// CHROMIUM_PATH=/path/to/chrome node tests/nhat1425.cjs [--source]
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'../11');
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 const file=path.resolve(root,'.'+new URL(q.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(file,(err,data)=>{r.writeHead(err?404:200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});r.end(err?'':data)});
});
function hunt(touch){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 QCompass991.skip();Q14Story.skipIntro();
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 LD.roster75.joined=[0,2];LD.roster75.scans=0;LD.aid=false;
 ldContract={...ldMake('F',0),evt:'none',mod:'thuong',risk68:0,boss:false,quick60:true};
 ldAccepted=true;ldRewarded=false;mode='play';chosen=0;reset(0);mode='play';
 Q4.spawns=[];Q4.waves=[];Q4.clear=false;boss=null;crystals=[];heals=[];buildings=[];ldLocations=[];ldRival=null;
 Q444LivingWorld.state.npcs=[];Q444Next.state.people=[];
 Object.assign(Q4.R,{x0:110,x1:900,y0:100,y1:710});
 const x=450,y=400;
 Object.assign(EXIT,{x:810,y:650});
 Object.assign(player,{x,y,z:0,inv:9});
 const mob=(X,type)=>Object.assign(q4Enemy(type,X,y,0),{qKind:null,lwSpawn:0,stun:0,marked:0});
 const evidence=X=>({x:X,y,type:'Máu',name:'HOA HUYẾT',desc:'',got:false});
 const foe=mob(x+45,'crawler');
 enemies=[foe];
 const drop=(X,type)=>{
  const e=mob(X,type);enemies.push(e);
  const rand=Math.random;
  try{Math.random=()=>.01;hitEnemy(e,10000,false)}finally{Math.random=rand}
  check(e.dead,'Đòn hạ quái chưa kết thúc');
 };
 // Only the test's drop roll is forced. No calls to the album's private state.
 drop(x+20,'crawler');drop(x+20,'fly');drop(x+190,'bat');
 check(!Q78Album.pending(),'Còn lọ chưa vào sổ');
 const count=()=>Q78Album.collected().reduce((n,o)=>n+o.count,0);
 const sample=evidence(x+20);
 specimens=[sample];
 crystals=[{x:x+20,y,type:'iron',got:false}];heals=[];
 const balance=LD.crystals;
 check(count()===3,'Lọ chưa nhận tức thì');
 const untouched=()=>count()===3&&!sample.got&&archive.length===0;
 mode='pause';collect();check(untouched()&&found===0,'Nhặt khi tạm dừng');
 mode='play';player.z=70;collect();check(untouched(),'Nhặt khi ở quá cao');player.z=0;
 buildings=[{x:x+15,y:y-15,w:2,d:30}];collect();
 check(untouched()&&found===0,'Nhặt xuyên vật cản');
 buildings=[];player.x=x-70;collect();check(untouched(),'Nhặt từ xa ngoài ý muốn');
 // The ordinary movement tick drives pickup, with no scan input. An enemy
 // within reach must remain unmarked, and the ongoing cooldown must survive.
 player.x=x;crystals[0].x=x+130;Q4.spec.practice=true;collect();check(untouched()&&found===0,'Tự nhặt trong phòng tập');
 Q4.spec.practice=false;crystals[0].x=x+20;
 player.x=x-52;U4.grid=false;u4Cancel();
 u4Tap(...u4W2S(sample.x,sample.y,14));
 check(U4.pathGoal===sample&&!U4.pathCB,'Chạm mẫu phải đi tới, không hẹn quét');
 u4Cancel();
 scanCD=.65;U4.ctxKind='talk';
 const start=charge;
 if(touch)Object.assign(U4.stick,{x:1,y:0,mag:1});else keys.d=true;
 for(let i=0;i<35&&(!sample.got||!crystals[0].got);i++)update(1/60);
 if(touch)Object.assign(U4.stick,{x:0,y:0,mag:0});else keys.d=false;
 check(player.x>x-52&&sample.got,'Đi tới vật chứng không nhặt được '+[player.x,player.y,mode]);
 const remaining=scanCD;
 collect();collect();collect();
 check(count()===3&&!Q78Album.pending(),'Nhặt trùng lọ');
 check(archive.length===1&&sample.got&&found===1&&LD.crystals===balance,'Mẫu nhiệm vụ hoặc ví bị ghi trùng '+[archive.length,sample.got,found,LD.crystals,balance]);
 check(remaining>0&&remaining<.65&&scanCD===remaining&&!foe.marked&&!foe.stun&&mode==='play','Tự quét, tiêu hồi chiêu hoặc mở thoại');
 const after=charge;
 check(after>=start,'Mất lực khi nhặt');collect();check(charge===after,'Cộng lực nhiều lần');
 const distant=evidence(player.x+66);specimens.push(distant);
 collect();check(!distant.got,'Hút vật chứng quá xa');
 U4.ctxKind='idle';scanCD=0;scan();
 check(!distant.got&&archive.length===1&&!foe.marked&&!scanCD,'E còn quét');
 player.x=distant.x;collect();check(distant.got&&archive.length===2,'Thiếu vật chứng thứ hai');
 // A new contact in a clear room must not silently sweep remote bottles.
 enemies=[];Q4.spec.needC=found;Q4.spec.needS=archive.length;Q4.spec.boss=false;Q4.clear=true;
 check(q4StageClear(),'Chưa dọn ải');
 collect();check(count()===3,'Thừa hoặc thiếu mẫu');
 scanCD=0;scan();collect();
 check(count()===3&&!Q78Album.pending()&&archive.length===2,'Trùng sau khi dọn ải');
 check(Q78Album.status().count===3&&Q78Album.status().range>=122,'Mất mốc mở tầm hút');
 mode='pause';
 return count();
}
(async()=>{
 let b;
 try{
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const entry=process.argv.includes('--source')?'goc.html':'index.html';
  for(const touch of [true,false]){
   const p=await b.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:720},isMobile:touch,hasTouch:touch});
   const err=[];p.on('pageerror',e=>err.push(e.message));
   const ready=()=>p.waitForFunction(()=>window.Q75&&window.Q78Album&&window.Q30Coach,null,{timeout:60000});
   await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1');
   await ready();assert.equal(await p.evaluate(hunt,touch),3);
   await p.reload();await ready();
   assert.deepEqual(await p.evaluate(()=>Q78Album.collected().map(o=>o.count)),[1,1,1]);
   assert.deepEqual(err,[]);
   await p.close();
   console.log(entry,touch?'Cảm ứng':'Bàn phím','· lọ, vật chứng, tường, tạm dừng, nhận từ xa và tải lại ✓');
  }
 }finally{await b?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

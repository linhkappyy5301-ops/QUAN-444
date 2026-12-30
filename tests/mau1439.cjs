// A disposable hunt, with real room, combat, movement and collection handlers.
// CHROMIUM_PATH=/path/to/chrome node tests/mau1439.cjs [--source]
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
function hunt(quick){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 QCompass991.skip();Q14Story.skipIntro();
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 LD.roster75.joined=[0,2];LD.roster75.scans=0;LD.aid=false;
 ldContract={...ldMake('F',0),evt:'none',mod:'thuong',risk68:0,boss:false,quick60:quick};
 ldAccepted=true;ldRewarded=false;mode='play';chosen=0;reset(0);mode='play';
 Q4.spawns=[];Q4.waves=[];Q4.clear=false;boss=null;crystals=[];specimens=[];heals=[];buildings=[];ldLocations=[];ldRival=null;
 Q444LivingWorld.state.npcs=[];Q444Next.state.people=[];
 Object.assign(Q4.R,{x0:110,x1:900,y0:100,y1:710});
 const x=450,y=400;
 Object.assign(EXIT,{x:810,y:650});
 Object.assign(player,{x,y,z:0,inv:9});

 enemies=[Object.assign(q4Enemy('crawler',730,580,0),{qKind:null,lwSpawn:0,stun:9,marked:0})];
 const lead=party[active],full=lead.maxhp;
 const ticks=n=>{while(n-->0)update(1/60)};
 const kit=dx=>({x:x+dx,y,got:false});
 const feedback=()=>Q4J.state.nums.filter(n=>n.txt==='ĐẦY MÁU').length;
 lead.hp=full;Q1393HP.begin(ldContract);
 const a=kit(48);heals=[a];
 ticks(12);
 check(!a.got&&a.x===x+48,'Đầy máu vẫn hút hộp máu');
 player.x=a.x-10;mode='pause';collect();
 check(!a.got,'Nhặt khi tạm dừng');
 mode='play';ticks(1);
 check(a.got&&lead.hp===full&&feedback()===1,'Chạm hộp lúc đầy máu phải biến mất và báo đầy');
 player.x=x;ticks(5);collect();
 check(a.x===x+48&&feedback()===1&&Q1393HP.read().heal===0,'Hộp đã nhặt còn đi theo, báo trùng hoặc tính dư máu');
 const b=kit(56);heals=[b];lead.hp=full-65;
 ticks(16);
 check(b.got&&b.x<x+56&&lead.hp===full-35,'Thiếu máu phải hút hộp và hồi đúng 30 HP');
 const c=kit(14),d=kit(18);
 heals=[c,d];lead.hp=full-4;Q1393HP.begin(ldContract);
 collect();collect();
 check(c.got&&d.got&&lead.hp===full&&Q1393HP.read().heal===4,'Hộp thứ hai kẹt hoặc hồi quá trần');
 const drop=Object.assign(kit(220),{dropped:true,heal:14});
 heals=[drop];collect();
 check(!drop.got,'Không được tiêu máu rơi từ xa khi đầy');
 lead.hp=full-30;collect();collect();
 check(drop.got&&lead.hp===full-16,'Máu rơi từ quái phải hồi từ xa đúng một lần');
 const onTop=Object.assign(kit(0),{dropped:true,heal:14});
 heals=[onTop];lead.hp=full;collect();
 check(onTop.got&&lead.hp===full,'Máu rơi ngay trên người không biến mất');
 const behind=kit(22);heals=[behind];
 buildings=[{x:x+15,y:y-15,w:2,d:30}];collect();
 check(!behind.got,'Chạm xuyên tường');
 buildings=[];heals=[];
 const green=Object.assign(kit(40),{type:'iron'}),before=found,stock=iron;
 crystals=[green];Object.assign(player,{z:110,vz:0,ground:false});ticks(2);
 check(!green.got&&green.x===x+40,'Hút lọ khi trên cao chưa thể nhặt');
 Object.assign(player,{z:0,vz:0,ground:true});ticks(12);collect();
 check(green.got&&found===before+1&&iron===stock+1&&lead.hp===full,'Lọ xanh phải biến mất sau khi nhặt đúng một lần');
 mode='pause';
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
   const ready=()=>p.waitForFunction(()=>window.Q75&&window.Q78Album&&window.Q30Coach&&window.Q1393HP,null,{timeout:60000});
   await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1&fresh=1',{waitUntil:'domcontentloaded',timeout:60000});
   await ready();
   for(const quick of [false,true]){
    await p.evaluate(hunt,quick);
    console.log(entry,touch?'Cảm ứng':'Bàn phím',quick?'Săn nhanh':'Hợp đồng','· đầy máu, hồi máu, lọ xanh, nhặt đúng một lần ✓');
   }
   assert.deepEqual(err,[]);
   await p.close();
  }
 }finally{await b?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

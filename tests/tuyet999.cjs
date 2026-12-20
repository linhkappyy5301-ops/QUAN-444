// node tests/tuyet999.cjs · 9.9.9d: Tuyệt chiêu cấp 3/5, nhánh Luyện chiêu mới, Tốc chiến & Ban phước,
// và thử thách skin của Duy đếm chiêu tốn máu. Cần Playwright và Chromium (CHROMIUM_PATH nếu cần).
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href+'?khach';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{const next=requestAnimationFrame;window.requestAnimationFrame=f=>f.name==='loop'?0:next.call(window,f)});
  await p.goto(url);await p.waitForTimeout(800);
  const r=await p.evaluate(()=>{
   const ok=(v,msg)=>{if(!v)throw Error(msg)},out={};
   const step=(s)=>{for(let k=0;k<Math.round(s*60);k++)update(1/60)};
   menu();LD.completed=40;LD.xp=50000;LD.roster75.joined=[0,1,2,3,4,5];
   LD.missions82.second={0:true,1:true,2:true,3:true,4:true,5:true};ldSave();
   Q98Save.local.setItem('q444-chieu-v1',JSON.stringify({lv:[[5,5],[5,5],[5,5],[5,5],[5,5],[5,5]]}));Q999.reload();
   ok(Q999.level(0,0)===5&&Q999.level(2,0)===5,'cấp chiêu');
   QHard991.set(false);
   function start(hero,practice=false){
    ldAccepted=ldRewarded=false;chosen=hero;
    ldContract={...ldMake('A'),mod:'thuong',evt:'none',risk68:0};
    mode='play';ldAccepted=true;reset(0);mute=true;
    document.querySelectorAll('dialog[open]').forEach(d=>d.close());
    if(practice)Q4.spec.practice=true;
    Q4.spawns=[];Q4.waves=[];boss=null;enemies=[];projectiles=[];ldEvent=ldRival=null;
    clearKeys();u4Cancel();buildings=[];ldLocations=[];Q4.R={x0:20,y0:20,x1:920,y1:760};Q4.fade=0;Q444LivingWorld.state.npcs=[];
    Object.assign(player,{x:460,y:400,z:0,inv:0,dash:0,face:1});
    party[active].energy=100;Q444Next.state.cool[0]=Q444Next.state.cool[1]=0;
   }
   function spawn(x,y=400,hp=4000){const e=q4Enemy('crawler',x,y,0);delete e.qKind;Object.assign(e,{lwSpawn:0,hp,max:hp,atk:0});enemies.push(e);return e}
   const hpSum=()=>enemies.reduce((a,e)=>a+Math.max(0,e.hp),0);
   // --- Lê Duy: Vệt Máu + Huyết Bộc (U), Vòng Lửa + Địa Ngục Trảo (I) ---
   start(0);
   const far=spawn(760),mid=spawn(640,420);spawn(780,380);
   ok(Q444Next.useSkill(0),'Duy U');step(1.2);
   out.duyZones=QTuyet999.zones;ok(QTuyet999.zones>=3,'vệt máu '+QTuyet999.zones);
   ok(enemies.some(e=>QTuyet999.hasDot(e,'bleed')),'Huyết Bộc làm chảy máu '+enemies.map(e=>[Math.round(e.x),Math.round(e.y),Math.round(e.hp)]).join('|')+' p '+[Math.round(player.x),Math.round(player.y)]);
   let h0=hpSum();step(2);out.bleed=h0-hpSum();ok(out.bleed>0,'chảy máu gây sát thương theo thời gian');
   Q444Next.state.cool[1]=0;party[0].energy=100;
   const z0=QTuyet999.zones;ok(Q444Next.useSkill(1),'Duy I');step(.5);
   ok(QTuyet999.zones>=1,'vòng lửa '+z0+'→'+QTuyet999.zones);
   h0=hpSum();step(1);out.aftershock=h0-hpSum();ok(out.aftershock>0,'sóng chấn + lửa');
   // --- Linh: Liên Hoàn mỗi U thứ 3 ---
   start(2);for(let k=0;k<4;k++)spawn(520+k*20,400+k*10,99999);
   const casts=[];
   for(let k=0;k<3;k++){Q444Next.state.cool[0]=0;party[2].energy=100;Q444Next.state.crystal=1;casts.push(Q444Next.useSkill(0));step(.05)}
   h0=hpSum();step(.5);out.linhEcho=h0-hpSum();ok(casts.every(Boolean)&&out.linhEcho>0,'Liên Hoàn bùng thêm lần nữa '+JSON.stringify([casts,out.linhEcho,elapsed,enemies.map(e=>Math.round(e.hp))]));
   ok(QTuyet999.zones>=1,'Mưa Pha Lê');
   // --- Tốc chiến + Ban phước ---
   start(0);spawn(520,400,10);spawn(540,420,10);
   const race=QTuyet999.race;ok(race&&race.limit>=26,'có đồng hồ tốc chiến');
   for(const e of enemies)hitEnemy(e,99,true);step(2);
   ok(QTuyet999.race?.done,'đạt tốc chiến '+JSON.stringify([QTuyet999.race,elapsed,enemies.map(e=>[e.dead,e.hp]),Q4.spawns.length,Q4.waves.length,!!boss,ldAccepted,ldRewarded,Q4.spec?.practice,mode,!!Q4.plan]));ok(QTuyet999.offer,'hiện bảng ban phước');
   const choices=[...QTuyet999.offer.querySelectorAll('button[data-b]')].map(b=>b.dataset.b);
   ok(choices.length===3,'3 lựa chọn');
   ok(QTuyet999.choose('mang'),'chọn Mạng Thứ Hai');
   party[0].hp=1;player.inv=0;player.dash=0;shield=0;hurt(500);
   out.revive=[mode,party[0].hp];ok(mode==='play'&&party[0].hp>0,'Mạng Thứ Hai cứu thua '+JSON.stringify([mode,party[0].hp,QTuyet999.blessings,active,ldAccepted,ldRewarded]));
   player.inv=0;party[0].hp=1;hurt(500);ok(mode!=='play','chỉ một mạng');
   // --- Song Chiêu: dùng lại ngay 1 lần ---
   start(0);spawn(700);spawn(720,430);
   // ban phước gắn theo kèo: kèo mới phải sạch
   ok(QTuyet999.blessings.length===0,'kèo mới không còn phước cũ');
   for(const e of enemies.slice())e.hp=e.max;
   QTuyet999.choose('song');
   ok(Q444Next.useSkill(1),'I lần 1');ok(Q444Next.state.cool[1]===0,'Song Chiêu mở lần 2');
   step(.8);const en=party[0].energy;ok(Q444Next.useSkill(1),'I lần 2');
   ok(Q444Next.state.cool[1]>0&&party[0].energy===en,'lần 2 miễn phí, rồi vào hồi chiêu');
   return out;
  });
  console.log(r);
  // --- Nhánh mới: Bất Khuất (Duy, tầng 4 phải) và Gai Phản (tầng 2 trái) ---
  const branch=await p.evaluate(()=>{
   const ok=(v,msg)=>{if(!v)throw Error(msg)};
   const pk=Array.from({length:6},()=>Array(5).fill(-1));pk[0]=[0,0,0,1,0];
   Q98Save.local.setItem('qt444-phong-v1',JSON.stringify({v:1,lv:[5,0,0,0,0,0],picks:pk}));Q78Phong.reload();
   ok(Q78Phong.choice(0,3)===1&&Q78Phong.choice(0,1)===0,'đọc nhánh');
   menu();ldAccepted=ldRewarded=false;chosen=0;
   ldContract={...ldMake('A'),mod:'thuong',evt:'none',risk68:0};mode='play';ldAccepted=true;reset(0);mute=true;
   Q4.spawns=[];Q4.waves=[];boss=null;enemies=[];
   const e=q4Enemy('crawler',player.x+40,player.y,0);delete e.qKind;Object.assign(e,{lwSpawn:0,hp:5000,max:5000,atk:0});enemies.push(e);
   player.inv=0;player.dash=0;shield=0;const hp=e.hp;hurt(5);
   ok(e.hp<hp,'Gai Phản trả đòn');
   party[0].hp=1;player.inv=0;player.dash=0;hurt(999);
   ok(mode==='play'&&party[0].hp===1,'Bất Khuất trụ 1 HP');
   return QBranch992.trees[0].map(t=>t[0].name+' / '+t[1].name);
  });
  console.log(branch);
  // --- Thử thách skin của Duy: chiêu tốn máu trong dạng Quái vẫn được đếm ---
  const trial=await p.evaluate(()=>{
   const ok=(v,msg)=>{if(!v)throw Error(msg)};
   menu();QHard991.set(true);ldAccepted=ldRewarded=false;chosen=0;
   ldContract={...ldMake('S'),mod:'thuong',evt:'none',risk68:0,do99:true,boss:true};
   mode='play';ldAccepted=true;reset(0);mute=true;
   Object.assign(player,{x:boss.x-60,y:boss.y,inv:0});
   charge=100;combatHits=10;overload();ok(over>0,'hóa quái');
   party[0].energy=0;Q444Next.state.cool[0]=Q444Next.state.cool[1]=0;
   ok(Q444Next.skillSpec(0).cost===0,'dạng Quái không tốn EN');
   const hp=party[0].hp;ok(Q444Next.useSkill(1),'Giáng Trảo khi EN = 0');ok(party[0].hp<hp,'trả bằng máu');
   const c=Q82.curseRun994,l=Q82.lampRun993;
   ok(c?.casts===1&&l?.casts===1,'đếm chiêu: '+JSON.stringify([c,l]));
   ok(/Chiêu U\/I 1\/2|Trúng 0\/10/.test(Q994Abyss.status()),'nhãn Đọa Quỷ khớp mốc: '+Q994Abyss.status());
   return [c.casts,l.casts,Q994Abyss.status()];
  });
  console.log(trial);
  assert.deepEqual(errors,[]);
  console.log('PASS tuyệt chiêu, nhánh mới, tốc chiến & ban phước, thử thách skin Duy');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

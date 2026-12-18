// Playwright on the actual expedition loop, with a fixed clock and a clear arena.
'use strict';
const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const url=pathToFileURL(path.join(__dirname,'../choi/index.html')).href+'?khach';
async function check(b,width,height){
 const mobile=width<1000,p=await b.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  const next=window.requestAnimationFrame;
  window.requestAnimationFrame=f=>f.name==='loop'?0:next.call(window,f);
 });
 await p.goto(url);
 const stats=await p.evaluate(()=>{
  const ok=(v,why)=>{if(!v)throw Error(why)},stats={};
  menu();chosen=0;LD.completed=40;LD.xp=50000;
  ldContract={...ldMake('E'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
  ldAccepted=false;ldDeploy();document.querySelector('#doi75Confirm')?.click();
  document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  ok(mode==='play'&&q4Challenge(),'start '+mode);
  Q4.spec.pattern=null;Q4.spec.sg=null;Q4.spec.dem=null;Q4.spec.boss=false;Q4.spawns=[];Q4.waves=[];Q4.fade=0;
  clearKeys();u4Cancel();heals=[];boss=null;crystals=[];specimens=[];ldEvent=ldRival=null;ldAIAt=Infinity;
  Q444LivingWorld.state.npcs=[];buildings=[];ldLocations=[];
  Q4.R={x0:20,y0:20,x1:920,y1:760};
  ixCam=460;iyCam=400;
  function tick(n){for(let i=0;i<n;i++)update(1/60);draw(gameTime)}
  function spawn(id,x=520,y=400){
   const e=q4Enemy(id,x,y,0);if(id==='fly'||id==='crawler')delete e.qKind;
   Object.assign(e,{lwSpawn:0,stun:0,hp:1000,max:1000,cool:4,qNext:areaTime+3,qSpecialAt:areaTime+4,atk:2});
   enemies.push(e);return e;
  }
  function reset(){
   Q4J.state.stop=0;Q4J.state.crit=0;active=0;atkCD=dashCD=shield=0;enemies=[];projectiles=[];buildings=[];
   Object.assign(player,{x:460,y:400,z:0,vz:0,dx:1,dy:0,face:1,vx:0,vy:0,inv:0,dash:0,ground:true,jumps:0});
   party[0].hp=party[0].maxhp;party[0].energy=100;
  }
  reset();let e=spawn('fly');tick(1);
  ok(e.c80?.wing&&e.z>40,'high fly '+JSON.stringify(e));
  const pre=charge,health=party[0].hp,energy=party[0].energy;
  ok(Q444Next.useSkill(1)===false&&Q444Next.useSkill(0)===false,'decline high melee skills');
  ok(energy===party[0].energy&&health===party[0].hp&&!e.stun,'no HP, EN or stun on refusal');
  attack();tick(10);ok(e.hp===1000&&charge===pre,'ground whiff');
  jump();tick(10);ok(player.z>25,'jump physics');atkCD=0;attack();tick(9);
  ok(e.hp<1000&&e.weak80,'air hit '+JSON.stringify([player.z,e.z,e.hp,active,player.attack]));stats.jump=[Math.round(player.z),Math.round(e.z)];
  reset();e=spawn('bat',598);e.cool=0;tick(2);ok(e.st==='warn','bat aim');
  const a=e.c80.dive;player.y=470;tick(40);ok(e.st==='dive'&&Math.abs(Math.atan2(e.vy,e.vx)-a)<.01,'locked bat');
  tick(29);ok(e.z<=12&&e.c80.open>.75,'bat landed '+JSON.stringify([e.z,e.c80,e.st]));
  player.x=e.x+52;player.y=e.y;hitEnemy(e,10);ok(e.hp<990&&e.weak80,'landed hit');stats.landed=e.c80.open;
  reset();e=spawn('fly');e.atk=0;tick(3);ok(e.c80.phase==='wind','fly tell');
  tick(38);ok(e.c80.phase==='open'&&e.z<20,'fly landed');
  reset();e=spawn('fly');tick(1);active=2;
  projectiles.push({x:470,y:400,z:30,dmg:20,vx:550,vy:0,life:.5,enemy:false,type:'arrow',color:'#fff'});
  tick(6);ok(e.hp<1000&&e.weak80,'ranged hit');
  reset();e=spawn('fly',555);tick(1);active=2;attack();tick(8);
  ok(projectiles.some(q=>q.aim80===e&&q.z>31),'aim up');tick(16);ok(e.hp<1000,'airborne ranged contact '+JSON.stringify([e.x,e.y,e.z,projectiles.length]));
  reset();e=spawn('mai');tick(1);e.qState='guard';e.qTime=.9;hitEnemy(e,20);
  const blocked=1000-e.hp;ok(blocked<9&&e.c80.plates===2,'front block');
  player.x=e.x+50;let hp=e.hp;hitEnemy(e,20);const rear=hp-e.hp;
  ok(rear>blocked*3&&e.weak80,'backstab');stats.damage=[blocked,rear];
  hp=e.hp;hitEnemy(e,20,true,{vx:400,vy:0});ok(hp-e.hp<9&&e.c80.plates===1,'shot origin');
  hitEnemy(e,20,true,{vx:400,vy:0});ok(e.c80.open>2&&e.stun>.5,'guard break');
  reset();e=spawn('pounce');tick(1);hitEnemy(e,10);ok(e.c80.phase==='brace','brace');
  hitEnemy(e,10);ok(e.c80.phase==='counter','retaliate');hp=party[0].hp;
  tick(20);Q4J.state.fin=true;hitEnemy(e,10);Q4J.state.fin=false;
  tick(10);ok(hp===party[0].hp&&e.c80.phase==='counter','finisher cannot skip the tell');tick(26);ok(hp>party[0].hp&&e.c80.open>0,'counter hit');
  stats.counter=hp-party[0].hp;
  reset();e=spawn('pounce');tick(1);hitEnemy(e,10);hp=party[0].hp;tick(66);
  ok(e.c80.open>0&&hp===party[0].hp,'bait '+JSON.stringify([e.c80,hp,party[0].hp,areaTime,mode]));hitEnemy(e,10);ok(e.weak80,'punish');
  reset();e=spawn('pounce');tick(1);hitEnemy(e,10);hitEnemy(e,10);hp=party[0].hp;
  ok(e.c80.phase==='counter','second counter');
  buildings=[{x:484,y:290,w:3,d:190,h:99}];tick(53);
  ok(hp===party[0].hp&&e.c80.open>0,'cover stops counter');
  reset();e=spawn('spit',610);tick(1);e.c80.retry=0;tick(2);
  ok(e.c80.buried&&targets(player,300).length===0,'below ground');
  player.x=340;hp=party[0].hp;tick(70);
  ok(e.c80.open>0&&!e.hide&&e.x===460&&hp===party[0].hp,'fixed ambush');
  reset();e=spawn('crawler');const j=spawn('nhieu',610,412);tick(15);
  ok(e.c80.ward===j,'link setup');hitEnemy(e,20);const ward=1000-e.hp;
  j.marked=1;hp=e.hp;hitEnemy(e,20);ok(hp-e.hp>ward*1.3,'mark cuts tether');stats.ward=ward;
  reset();e=spawn('bat');ldContract.a5='tut';tick(1);hitEnemy(e,10);
  ok(!e.c80&&e.hp<1000,'tutorial untouched');delete ldContract.a5;
  reset();e=spawn('bat');Q4.spec.practice=true;tick(1);hitEnemy(e,10);
  ok(!e.c80&&e.hp<1000,'practice untouched');Q4.spec.practice=false;
  reset();e=spawn('crawler');e.qKind='bo';e.x=613;tick(2);ok(e.c80.phase==='crate','mimic');hitEnemy(e,12);
  ok(e.c80.open>0,'reveal');
  reset();e=spawn('crawler',515);e.qKind='hoa';e.hp-=50;
  crystals=[{x:562,y:392,type:'blood',got:false}];tick(18);ok(e.hp>950,'healing source');
  crystals[0].got=true;hp=e.hp;tick(12);ok(e.hp===hp,'source collected');crystals=[];
  reset();e=spawn('kim',648);tick(2);ok(!e.c80.out,'sniper home');
  e.x-=118;tick(2);ok(e.c80.out,'sniper outside');hitEnemy(e,10);ok(e.weak80,'exposed sniper');
  reset();e=spawn('vo',660);tick(2);ok(e.c80.phase==='stalk','stalk when observed');
  player.dx=-1;tick(3);ok(!e.c80.hold,'commit from rear');
  reset();e=spawn('crawler',572);e.qKind='meo';tick(1);atkCD=.85;tick(2);
  ok(e.c80.phase==='listen','heard attack '+JSON.stringify([e,atkCD,e.c80,player.x,player.y]));player.x=520;tick(12);
  ok(e.c80.phase==='listen'&&e.x<566,'follow noise');tick(39);ok(!e.c80.hold,'hearing expires');
  reset();e=spawn('crawler',585);const parasite=spawn('fly',675);parasite.qKind='cot';tick(15);
  ok(parasite.c80.link===e,'parasite attached');parasite.marked=1;tick(15);ok(!parasite.c80.link,'parasite interrupted');
  reset();e=spawn('bat',590);e.cool=0;tick(2);ok(e.st==='warn','before interruption');
  e.marked=2;e.stun=.85;tick(3);ok(e.z<=12&&e.st==='move','scan grounds bat');
  reset();e=spawn('pounce');tick(1);hitEnemy(e,10);hitEnemy(e,10);hp=party[0].hp;
  ok(e.c80.phase==='counter','counter before dodge');tick(22);
  player.dx=-1;dash();tick(30);ok(hp===party[0].hp&&e.c80.open>0,'real dodge and opening');
  stats.ranged=[];
  for(const i of [1,2,3,4,5]){
   reset();e=spawn('fly',555);tick(1);active=i;
   ok(party[i],'missing roster '+i);party[i].energy=100;
   attack();tick(25);ok(e.hp<1000&&e.weak80,'high contact for hero '+i);
   stats.ranged.push(i);
  }
  reset();e=spawn('mai',578,423);e.qNext=areaTime;spawn('nhieu',677,381);tick(24);
  return stats;
 });
 if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'combat'+width+'.png')});
 assert.deepEqual(errors,[]);console.log('PASS',width,stats);await p.close();
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const dims of [[1280,720],[390,844],[844,390]])await check(b,...dims)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

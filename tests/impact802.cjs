// Confirmed hits only. Exercise the real projection, combat clock and draw order.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'../choi/index.html')).href+'?khach';
async function check(b,width,height){
 const mobile=width<1000,p=await b.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  const next=requestAnimationFrame;
  window.requestAnimationFrame=f=>f.name==='loop'?0:next.call(window,f);
 });
 await p.goto(url);
 const result=await p.evaluate(()=>{
  const ok=(v,msg)=>{if(!v)throw Error(msg)};
  menu();chosen=0;LD.completed=40;LD.xp=50000;
  ldContract={...ldMake('E'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
  ldAccepted=false;ldDeploy();document.querySelector('#doi75Confirm')?.click();
  document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  ok(mode==='play'&&q4Challenge(),'start '+mode);
  Object.assign(Q4.spec,{pattern:null,sg:null,dem:null,boss:false,practice:true});
  Q4.spawns=[];Q4.waves=[];Q4.fade=0;Q4.R={x0:20,y0:20,x1:920,y1:760};
  clearKeys();u4Cancel();boss=null;enemies=[];projectiles=[];buildings=[];ldLocations=[];
  ldEvent=ldRival=null;ldAIAt=Infinity;Q444LivingWorld.state.npcs=[];
  Object.assign(player,{x:460,y:400,z:0,dx:1,dy:0,face:1,vx:0,vy:0,ground:true,dash:0});
  ixCam=460;iyCam=400;active=0;party[active].energy=100;atkCD=0;
  const J=Q4J.state;J.crit=J.stop=0;
  function spawn(x,y=400){
   const e=q4Enemy('crawler',x,y,0);delete e.qKind;
   Object.assign(e,{lwSpawn:0,hp:1000,max:1000,atk:2});
   enemies.push(e);return e;
  }
  const paint=Q60Ink.floor,events=[],layers=[],mob=mob25;
  Q60Ink.floor=function(c,e,k){events.push({k,angle:e.floorAngle,crystal:e.crystal});layers.push('light');paint(c,e,k)};
  mob25=function(){layers.push('actor');return mob.apply(this,arguments)};
  const state=()=>JSON.stringify([J.stop,J.clock,atkCD,player.x,player.y,party[active].energy,
    J.nums.map(n=>[n.t,n.txt,n.h78]),enemies.map(e=>[e.hp,e.x,e.y,e.stun]),Q59FX.counts(),
    ctx.getTransform(),ctx.globalAlpha,ctx.globalCompositeOperation]);
  function sample(){
   events.length=0;const before=state();Q59FX.floorImpact();
   ok(before===state(),'painting changed combat, damage labels or canvas state');
   return events.length;
  }
  const e=spawn(517);
  hitEnemy(e,0);hitEnemy(e,5);hitEnemy(e,90,false);ok(!sample(),'miss, light hit or assist');
  J.duyStep=1;J.duyLast=J.clock;const hp=e.hp;
  attack();ok(!sample(),'windup lit without damage');
  for(let i=0;i<15&&e.hp===hp;i++)update(1/60);
  ok(e.hp<hp&&sample()===1&&J.stop>0,'missing confirmed finisher');
  const damage=hp-e.hp,age=events[0].k;
  layers.length=0;draw(gameTime);
  ok(layers[0]==='light'&&layers.filter(x=>x==='light').length===1&&layers.includes('actor'),'ground pass order '+layers);
  ok(sample()===1&&events[0].k===age,'draw advanced impact time');
  const delta=J.simDelta76(1/60);update(1/60);sample();
  ok(Math.abs(events[0].k-age-delta/.34)<1e-6,'impact ignored hit stop');
  J.reduce=true;ok(!sample(),'reduced motion');J.reduce=false;
  for(let i=0;i<32;i++)update(1/60);
  ok(!sample(),'stale impact');
  const high=spawn(530);high.z=60;hitEnemy(high,100);ok(!sample(),'aerial contact on road');
  const left=spawn(390);hitEnemy(left,100);hitEnemy(left,100);
  ok(sample()===1&&Math.cos(events[0].angle)<0,'left strike or duplicate');
  hitEnemy(spawn(4900),100);ok(sample()===1,'offscreen light');
  hitEnemy(spawn(540),100);hitEnemy(spawn(460,490),100);hitEnemy(spawn(460,310),100);
  const count=sample();ok(count===(U4.touch?2:3),'crowd cap '+count);
  Q59FX.reset();ok(!sample(),'reset');
  active=2;party[2].energy=100;Q444Next.state.crystal=1;
  ok(Q444Next.useSkill(0)&&sample()&&events.every(e=>e.crystal===1),'crystal skill palette');
  return {damage,count};
 });
 assert.deepEqual(errors,[]);console.log('PASS',width,height,result);await p.close();
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const dims of [[1280,720],[390,844],[844,390]])await check(b,...dims)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

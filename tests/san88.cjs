// CHROMIUM_PATH=/tmp/chromium node tests/san88.cjs
// A fresh guest deploys through the normal launcher. Drive the real game clock
// ourselves to test contact edges, cooldowns and paused states deterministically.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=new URL(process.env.Q444_URL||pathToFileURL(path.join(__dirname,'../choi/index.html')));
url.searchParams.set('khach','1');

function combat(){
 let seed=innerWidth+88;
 Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const check=(ok,reason)=>{if(!ok)throw Error(Q4.spec?.theme+' · '+reason)};
 globalThis.Q69Film=null;
 const c=Object.assign(ldMake('F'),{zone:0,street81:'rap88',boss:false,special:false,a5:null,dem:false,song:null});
 ldBrief(c);Q75.launchReady(c);if(mode==='perk')$('a5pick0')?.click();
 check(mode==='play'&&ldAccepted&&Q88Field.current()?.theme==='rap88','launch');
 const enter=id=>{
  const m=Q81Atlas.terrain(id);
  Q4.plan[0]={i:0,n:2,zone:m.zone,z:0,theme:id,kinds:m.kinds.slice(),boss:false,kill:4,needC:1,needS:1,addC:1,addS:1};
  q4Enter(0);
  const r=Q88Field.current();
  check(r?.theme===id&&!Q81Weather.current(),'two simultaneous weather fields');
  check(m.kinds.every(k=>buildings.some(b=>b.kind===k)),'building missing');
  for(const p of r.patches){
   check(clearAt(p.x,p.y,Math.max(p.rx,p.ry))&&u4FindPath(START,p),'obstructed floor');
   check([START,EXIT,...Q4.spawns,...heals,...specimens,...crystals].every(o=>
    ((o.x-p.x)/p.rx)**2+((o.y-p.y)/p.ry)**2>1),'blocked spawn or pickup');
  }
  return r;
 };
 const summary={},tick=()=>update(1/60);
 for(const [id,count] of Object.entries({rap88:1,lan88:2,da88:3,bong88:2})){
  let r;
  for(let n=0;n<8;n++){r=enter(id);check(r.patches.length===count,'patch count '+r.patches.length)}
  const p=r.patches[0],hero=party[active];
  summary[id]=r.patches.length;
  Q4.spawns=[];Q4.waves=[];Q4.clear=false;Q4.fade=0;ldRival=ldEvent=null;ldAIAt=Infinity;
  clearKeys();u4Cancel();shield=0;enemies=[];
  const place=(at=p)=>Object.assign(player,{x:at.x,y:at.y,z:0,dash:0,vx:0,vy:0,vz:0,inv:0,ground:true});
  const foe=(dx=0,kind='crawler')=>{
   const e=q4Enemy(kind,p.x+dx,p.y,0);
   Object.assign(e,{stun:.5,lwSpawn:0,hp:100,max:100});enemies.push(e);return e;
  };
  ixCam=p.x;iyCam=p.y;draw(3);
  if(id==='rap88'){
   const e=foe(),base=p.x;
   tick();check(e.marked===2.5&&p.x!==base,'light did not sweep or mark');
   hitEnemy(e,8,false);check(e.hp===90,'expected 8 × 1.25 damage');
   Object.assign(e,START);tick();check(e.marked<2.5,'mark refreshed outside beam');
   const time=r.clock;mode='pause';tick();mode='play';check(r.clock===time,'clock advanced on pause');
  }else if(id==='lan88'){
   const e=foe(24),bat=foe(16,'bat'),base=e.x;
   place();tick();
   check(e.x>base&&e.stun>=1.15&&clearAt(e.x,e.y,16)&&bat.stun<.5&&p.cool===5,'drum impulse');
   Q81Weather.paint();
   place(START);tick();place();tick();check(p.cool<5,'drum retriggered before cooldown');
   p.cool=.001;tick();check(!p.cool,'drum retriggered while stationary');
   place(START);tick();place();tick();check(p.cool===5,'drum did not rearm');
  }else if(id==='da88'){
   const e=foe(),bat=foe(3,'bat');
   r.clock=4.99;place();tick();
   check(Q81Weather.warning()&&r.phase==='warn'&&Q81Weather.pace(1,0)===1,'frost warning');
   Q81Weather.paint();
   r.clock=6.39;tick();Q81Weather.paint();
   check(e.frozen===1.8&&!bat.frozen&&r.phase==='active','freeze');
   check(Q81Weather.pace(1,0)===.6,'slow');
   player.dash=.2;check(Q81Weather.pace(1,0)===1,'dash');
   player.dash=0;player.z=26;check(Q81Weather.pace(1,0)===1,'jump');
   player.z=0;tick();check(e.frozen<1.8,'freeze repeated');
   r.clock=7.99;tick();check(!Q81Weather.warning()&&Q81Weather.pace(1,0)===1,'frost reset');
  }else{
   foe();place();dashCD=.7;hero.energy=30;tick();
   check(p.cool===4&&dashCD===0&&hero.energy>=48,'dash charge');
   Q81Weather.paint();dashCD=.4;tick();
   check(dashCD>0&&hero.energy<49,'energy or dash spam');
   p.cool=0;tick();check(dashCD>0,'retriggered while stationary');
   place(START);tick();place();hero.energy=98;tick();check(hero.energy===100&&!dashCD,'rearm and energy cap');
  }
  const time=r.clock;Q4.clear=true;tick();check(time===r.clock,'clock advanced after clear');
 }
 Q4.plan[0]={...Q4.plan[0],theme:'san',zone:0,kinds:[]};q4Enter(0);
 check(!Q88Field.current()&&!Q81Weather.warning()&&Q81Weather.pace(1,0)===1,'field leaked into next room');
 return summary;
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
  ...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{
  for(const [width,height] of [[844,390],[390,844],[1280,720]]){
   const p=await browser.newPage({viewport:{width,height},hasTouch:width<1000,isMobile:width<1000,
    reducedMotion:height>width?'reduce':'no-preference',ignoreHTTPSErrors:!!process.env.Q444_URL});
   const errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{
    const schedule=requestAnimationFrame;
    window.requestAnimationFrame=fn=>fn.name==='loop'?0:schedule.call(window,fn);
    localStorage.setItem('qt444-tour-v3','done');
   });
   await p.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000});
   const summary=await p.evaluate(combat);
   assert.deepEqual(errors,[]);
   console.log('PASS',width,height,summary);
   await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

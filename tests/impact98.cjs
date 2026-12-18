// CHROMIUM_PATH=/tmp/chromium node tests/impact98.cjs
// Set IMPACT_SHOTS to capture the live playfield. IMPACT_BASE may point to
// a previous index.html for the same deterministic scenes before the change.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 try{
  const {IMPACT_SHOTS:out,IMPACT_BASE:base,IMPACT_REDUCE:reduce}=process.env;
  const width=+process.env.IMPACT_W||1280,height=+process.env.IMPACT_H||720,phone=width<900,errors=[];
  const page=await browser.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,reducedMotion:reduce?'reduce':'no-preference'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
   const raf=window.requestAnimationFrame;
   window.requestAnimationFrame=f=>f.name==='loop'?0:raf.call(window,f);
   let seed=98;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   localStorage.setItem('qt444-tour-v3','done');
  });
  await page.goto(pathToFileURL(path.resolve(base||path.join(__dirname,'../index.html'))).href+'?khach=1&bai=all');
  await page.evaluate(async()=>{
   globalThis.Q69Film=null;
   const main=Object.assign(ldMake('S'),{zone:0,rank:'S',ri:6,boss:true,special:false,a5:null,dem:false,song:null});
   ldBrief(main);Q75.launchReady(main);
   if(mode==='perk')$('a5pick0')?.click();
   if(mode!=='play')throw Error('could not launch');
   const J=Q4J.state,play=Q59Sound.play,ink=Q60Ink.paint;
   const m=globalThis.monitor98={sounds:0,hits:[]};
   Q59Sound.play=function(name){if(name==='negative98')m.sounds++;return play.apply(this,arguments)};
   Q60Ink.paint=function(g,e){if(e.kind==='hit')m.hits.push([!!e.crit98,e.strong]);return ink.apply(this,arguments)};
   globalThis.start98=id=>{
    const contract=id>=0?Q4B.contract(id,6):main;
    ldContract=contract;Q4.plan=q4MakePlan(contract);q4Enter(Q4.plan.length-1);
    Q4.fade=0;ldRival=ldEvent=null;ldAIAt=Infinity;clearKeys();u4Cancel();J.crit=-1;
    Object.assign(boss,{x:605,y:430,awake:true});
    Object.assign(player,{x:493,y:491,ground:true,inv:0,face:1});
    Q4.spawns=[];Q4.waves=[];enemies=[];party[active].hp=party[active].maxhp;
    ixCam=546;iyCam=454;updateHUD();u4RenderHUD();m.hits.length=m.sounds=0;
    if(id===-2){
     boss=null;const e=q4Enemy('pounce',565,491,0);Object.assign(e,{lwSpawn:0,hp:800,max:800,stun:1});
     enemies=[e];
    }
    draw(1);
   };
   globalThis.capture98=(tick,dt=0)=>{
    for(let i=0;i<dt;i++)update(1/60);
    m.hits.length=0;ixCam=546;iyCam=454;updateHUD();u4RenderHUD();
    const state=()=>JSON.stringify([gameTime,party[active].hp,boss?.hp,player.x,player.y,J.stamp?.age,J.stop,J.slow,J.score,
     J.nums.map(n=>n.t),ctx.globalAlpha,ctx.globalCompositeOperation,ctx.getTransform()]);
    const before=state();draw(1+tick/60);
    if(before!==state())throw Error('painting changed game or canvas state');
    return {age:J.stamp?.age,score:J.score,mode,ink:!!J.stamp?.negative98,errs:Q4B.errs,...m};
   };
   start98(-1);await document.fonts.ready;
   for(let i=0;i<90&&(!Q67Art.frame('reaper')||!assets.boss?.naturalWidth);i++)await new Promise(requestAnimationFrame);
  });
  if(out)fs.mkdirSync(out,{recursive:true});
  async function shot(name){
   if(!out)return;
   const raw=await page.evaluate(()=>canvas.toDataURL('image/jpeg',.94).split(',')[1]);
   fs.writeFileSync(path.join(out,width+'-'+name+'.jpg'),Buffer.from(raw,'base64'));
  }
  for(const crit of [false,true]){
   const marks=await page.evaluate(crit=>{
    start98(-2);Q4J.state.crit=crit?1:-1;
    hitEnemy(enemies[0],0);
    if(capture98(0).hits.length)throw Error('a miss painted a contact');
    hitEnemy(enemies[0],20);return capture98(5,5);
   },crit);
   if(!base){assert.equal(marks.sounds,0);assert.deepEqual(marks.hits,reduce?[]:[[crit,false]])}
   await shot(crit?'critical':'normal');
  }
  for(const id of [-1,8,0,1,2,3,4,5,6,7]){
   const start=await page.evaluate(id=>{
    start98(id);
    const J=Q4J.state,score=J.score;
    hitBoss(16);if(J.stamp||monitor98.sounds)throw Error('early shutter');
    hitBoss(1e6);hitBoss(1e6);
    if(J.score!==score+2500||!boss.dead||!J.stamp?.large)throw Error('incorrect boss reward');
    return capture98(0);
   },id);
   if(!base){assert.equal(start.sounds,1);assert.equal(start.ink,!reduce)}
   let last=0;
   for(const tick of (id===8||id===-1?[7,21,33,50,68,136]:[26])){
    const data=await page.evaluate(([tick,dt])=>capture98(tick,dt),[tick,tick-last]);last=tick;
    assert.equal(data.mode,'play');assert.deepEqual(data.errs,[]);assert.equal(data.sounds,start.sounds);
    if(tick>=136)assert.equal(data.age,undefined);
    if(tick<136)await shot((id<0?'mom':String(id))+'-'+tick);
   }
   assert.deepEqual(errors,[]);console.log('PASS',width,id);
  }
  const tape=await page.evaluate(async()=>{
   ldContract=Q4DEM.contract();Q4.plan=q4MakePlan(ldContract);q4Enter(Q4.plan.length-1);
   Q4.fade=0;ldRival=ldEvent=null;ldAIAt=Infinity;Q4.waves=[];Q4.spawns=[];
   boss=null;enemies=[q4Enemy('dem2',605,430,2)];
   const url='assets/tape/monsters/'+Q4DEM.maps[2].monster+'.webp';
   for(let k=0;k<90&&!Q4SG.img(url);k++)await new Promise(requestAnimationFrame);
   enemies[0].lwSpawn=0;monitor98.sounds=0;
   hitEnemy(enemies[0],1e5);return capture98(21,21);
  });
  if(!base){assert.equal(tape.sounds,1);assert.equal(tape.ink,!reduce)}
  await shot('dem2-21');
  console.log('PASS',width,'Nhiễu Sóng');
  if(!base&&!reduce)await page.evaluate(()=>{
   start98(-1);
   const J=Q4J.state,last=q4Enemy('pounce',580,450,0);
   enemies=[last];hitBoss(1e6);
   const bossSeal=J.stamp,points=J.score;
   hitEnemy(last,1e6);
   if(!last.dead||J.score<=points||J.stamp!==bossSeal)throw Error('simultaneous area kill lost boss image or score');
  });
  await page.evaluate(()=>{q4Enter(0);if(Q4J.state.stamp)throw Error('carried exposure to next room')});
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

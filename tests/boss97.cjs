// CHROMIUM_PATH=/tmp/chromium node tests/boss97.cjs
// Optional BOSS_W=390 BOSS_H=844 BOSS_REDUCE=1 BOSS_SHOTS=/tmp/q444
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 try{
  const width=+process.env.BOSS_W||844,height=+process.env.BOSS_H||390;
  const phone=width<900,reduce=!!process.env.BOSS_REDUCE,out=process.env.BOSS_SHOTS,errors=[];
  const p=await b.newPage({viewport:{width,height},hasTouch:phone,isMobile:phone,reducedMotion:reduce?'reduce':'no-preference'});
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   const raf=requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:raf.call(window,fn);
   localStorage.setItem('qt444-tour-v3','done');
  });
  await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?khach=1&bai=all');
  await p.evaluate(()=>{
   let seed=1703;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   globalThis.Q69Film=null;
   const main=Object.assign(ldMake('S'),{zone:0,rank:'S',ri:6,boss:true,special:false,a5:null,dem:false,song:null});
   ldBrief(main);Q75.launchReady(main);
   if(mode==='perk')$('a5pick0')?.click();
   if(mode!=='play')throw Error('could not launch');
   globalThis.test97=id=>{
    const c=id<0?{...main,a5:'fin'}:id===0?main:id<10?Q4B.contract(id-1,6):Q4DEM.contract();
    ldContract=c;Q4.plan=q4MakePlan(c);
    const i=id>=10?Q4.plan.findIndex(s=>s.chapter===id-10):Q4.plan.length-1;
    q4Enter(i);ldRival=ldEvent=null;ldAIAt=Infinity;clearKeys();
    if(id>=10)enemies=[q4Enemy('dem'+(id-10),626,411,2)];
   };
   globalThis.lock97=()=>JSON.stringify([ixCam,iyCam,Array.from(ctx.getTransform().toFloat32Array()),gameTime,areaTime,player.x,player.y,
    party[active].hp,party[active].energy,atkCD,boss?.timer,enemies.map(e=>e.hp)]);
   test97(0);
  });
  await p.evaluate(()=>document.fonts.ready);
  if(out)fs.mkdirSync(out,{recursive:true});
  for(const id of [0,1,2,3,4,5,6,7,8,9,10,11,12,-1,0]){
   const x=await p.evaluate(async id=>{
    test97(id);
    if(id>=10){
     if(Q97Boss.frame(500))throw Error('focused on an empty spawn portal');
     const art='assets/tape/monsters/'+Q4DEM.maps[id-10].monster+'.webp';
     for(let k=0;k<90&&!Q4SG.img(art);k++)await new Promise(requestAnimationFrame);
     if(!Q4SG.img(art))throw Error('missing guardian art');
     Q4.spawns=[];Q4.waves=[];
     for(let k=0;k<65&&enemies[0].lwSpawn;k++)update(1/60);
    }
    const start=lock97();loop(1000);loop(1400);
    const root=$('bossIntro97'),name=root.querySelector('.name97');
    return {start,visible:!!Q97Boss.actor&&!root.hidden&&root.dataset.stage==='hold',
     name:name.innerText,serial:root.dataset.identifier,still:root.dataset.still,lock:lock97(),errs:Q4B.errs};
   },id);
   assert(x.visible,'intro not opened for '+id);assert(x.name.length>2);
   assert.equal(+x.serial,Math.max(id,0));assert.equal(x.still,String(reduce));assert.equal(x.start,x.lock);assert.deepEqual(x.errs,[]);
   if(id===9)await p.keyboard.press('j');
   if(out)await p.screenshot({path:path.join(out,width+'-'+id+'.jpg'),quality:93});
   if(id===1)await p.keyboard.press('Escape');
   if(id===2)await p.locator('.skip97')[phone?'tap':'click']({timeout:3000});
   const end=await p.evaluate(id=>{
    const skipped=id===1||id===2;
    const at=lock97(),off=!Q97Boss.actor;
    if(!skipped){loop(2100);loop(3100)}
    const after=lock97();
    loop(3117);loop(3134);
    return {at,after,off,hidden:!Q97Boss.actor&&$('bossIntro97').hidden&&!$('viewport').classList.contains('bossZoom97'),
      running:lock97()!==after};
   },id);
   assert.equal(x.start,end.at);assert.equal(x.start,end.after);
   assert.equal(end.off,id===1||id===2);assert(end.hidden&&end.running,'game did not resume');
   assert.deepEqual(errors,[]);
   console.log('PASS',width,id,x.name);
  }
  const clean=await p.evaluate(()=>{
   test97(0);loop(3400);q4Enter(0);loop(3500);
   return !Q97Boss.actor&&$('bossIntro97').hidden&&!$('viewport').classList.contains('bossZoom97');
  });
  assert(clean);assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

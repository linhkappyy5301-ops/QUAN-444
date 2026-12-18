// Browser check for all nine song encounters + Mồm Cống on the current /choi/ build.
// CHROMIUM_PATH=/path/to/chromium BOSS_W=844 BOSS_H=390 node tests/boss90.cjs
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--allow-file-access-from-files']});
try{
 const width=+process.env.BOSS_W||844,height=+process.env.BOSS_H||390,phone=width<900,errors=[];
 const page=await b.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,reducedMotion:process.env.BOSS_REDUCE?'reduce':'no-preference'});
 page.on('pageerror',e=>errors.push(e.stack));
 await page.addInitScript(()=>{const sched=requestAnimationFrame;window.requestAnimationFrame=fn=>fn.name==='loop'?0:sched.call(window,fn);localStorage.setItem('qt444-tour-v3','done')});
 await page.goto(pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach=1&bai=all');
 if(await page.locator('script[src*="boss90.js"]').count()!==1)throw Error('boss script missing or duplicated');
 await page.evaluate(()=>{
  let seed=22;
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  globalThis.Q69Film=null;
  const c=Object.assign(ldMake('S'),{zone:0,rank:'S',ri:6,boss:true,special:false,a5:null,dem:false,song:null});
  ldBrief(c);Q75.launchReady(c);if(mode==='perk')$('a5pick0')?.click();if(mode!=='play')throw Error('could not launch');
  globalThis.switch90=id=>{
    const m=id>=0?Q4B.contract(id,6):c;
    ldContract=m;Q4.plan=q4MakePlan(m);q4Enter(Q4.plan.length-1);
    Q4.fade=0;ldRival=ldEvent=null;ldAIAt=Infinity;clearKeys();u4Cancel();
    Object.assign(boss,{x:638,y:412,awake:true});
    Object.assign(player,{x:452,y:528,ground:true,inv:0});
    Q4.spawns=[];Q4.waves=[];enemies=[];party[active].hp=party[active].maxhp;
    ixCam=526;iyCam=427;updateHUD();draw(1);
  };
  switch90(-1);
 });
 await page.waitForTimeout(400);
 for(const id of [-1,0,1,2,3,4,5,6,7,8]){
 const data=await page.evaluate(([id,n])=>{
  switch90(id);
  for(let i=0;i<n;i++){
    update(1/60);
    if(i%13===0||i===n-1){ixCam=526;iyCam=427;draw(elapsed)}
  }
  updateHUD();u4RenderHUD();draw(elapsed);
  return {id,mode,fx:Q4B.fx.map(f=>f.shape),song:boss.song,errs:Q4B.errs,point:[boss.x,boss.y]};
 },[id,118]);
 assert.equal(data.mode,'play');
 assert.deepEqual(data.errs,[]);
 assert(data.point.every(Number.isFinite));
 if(id>=0)assert.equal(data.song,id);
 if(id===7)assert(data.fx.includes('line'),'Tận Thế laser not active');
 assert.deepEqual(errors,[]);
 console.log('PASS',id,data.fx);
 }
}finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

// CHROMIUM_PATH=/tmp/chromium node tests/phim444.cjs
// Uses a fresh, isolated guest. Q444_SHOTS optionally saves viewport captures.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {pathToFileURL}=require('node:url');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 try{
  const out=process.env.Q444_SHOTS;
  if(out)fs.mkdirSync(out,{recursive:true});
  for(const [width,height] of [[1280,720],[390,844],[844,390]]){
  const phone=width<900,errors=[];
  const page=await browser.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,reducedMotion:'no-preference'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
   const raf=window.requestAnimationFrame;
   window.requestAnimationFrame=f=>f.name==='loop'?0:raf.call(window,f);
   let seed=98;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   localStorage.setItem('qt444-tour-v3','done');
  });
  await page.goto(pathToFileURL(path.join(__dirname,'../index.html')).href+'?khach=1&bai=all');
  await page.evaluate(async()=>{
   globalThis.Q69Film=null;
   const main=Object.assign(ldMake('S'),{zone:0,rank:'S',ri:6,boss:true,special:false,a5:null,dem:false,song:null});
   ldBrief(main);Q75.launchReady(main);
   if(mode==='perk')$('a5pick0')?.click();
   if(mode!=='play')throw Error('could not launch');
   const J=Q4J.state;
   globalThis.start98=id=>{
    const contract=id>=0?Q4B.contract(id,6):main;
    ldContract=contract;Q4.plan=q4MakePlan(contract);q4Enter(Q4.plan.length-1);
    Q4.fade=0;ldRival=ldEvent=null;ldAIAt=Infinity;clearKeys();u4Cancel();J.crit=-1;
    Object.assign(boss,{x:605,y:430,awake:true});
    Object.assign(player,{x:493,y:491,ground:true,inv:0,face:1});
    Q4.spawns=[];Q4.waves=[];enemies=[];party[active].hp=party[active].maxhp;
    ixCam=546;iyCam=454;updateHUD();u4RenderHUD();
    if(id===-2){
     boss=null;const e=q4Enemy('pounce',565,491,0);Object.assign(e,{lwSpawn:0,hp:800,max:800,stun:1});
     enemies=[e];
    }
    draw(1);
   };
   start98(-2);await document.fonts.ready;
   for(let i=0;i<90&&!Q67Art.frame('reaper');i++)await new Promise(requestAnimationFrame);
   Object.assign(J,{combo:0,comboT:0,clock:2,roomHits:0});
   globalThis.swing981=(kill=false,dt=.18)=>{
    const e=enemies[0];
    if(kill){
     const m=q4Enemy('pounce',565,491,0);
     enemies.unshift(Object.assign(m,{lwSpawn:0,hp:1,max:1,stun:2}));
    }
    J.clock+=dt;Q981Ink.tick(dt);hitEnemy(enemies[0],10,true);
    if(kill)enemies.shift();
    Object.assign(e,{x:565,y:491});
    return Q981Ink.state
   };
  });
  async function shot(name){
   await page.evaluate(()=>{
    const j=Q4J.state,read=()=>JSON.stringify([gameTime,j.score,j.combo,j.stop,j.slow,ctx.globalAlpha,ctx.getTransform(),player.x,player.y]);
    const before=read();draw(2.3);
    if(before!==read())throw Error('drawing changed game or canvas state')
   });
   if(out)await page.screenshot({path:path.join(out,width+'-'+name+'.jpg'),quality:92})
  }
  const r=await page.evaluate(()=>{
   if(globalThis.Q444Cut||globalThis.Q444CutEvents||document.querySelector('#q444Film,.cast98'))throw Error('retired cutaways loaded');
   hitEnemy(enemies[0],0);
   const primary=swing981();const same=swing981(false,0);
   const next=swing981();const third=swing981();
   return [primary.run,same.run,next.frame,third.frame,third.run]
  });
  assert.deepEqual(r,[1,1,null,'clean',3]);await shot('clean');
  const combo=await page.evaluate(()=>{
   Q981Ink.tick(.24);const fade=Q981Ink.state.frame;
   swing981(true,1.8);swing981(true);
   return [fade,swing981(true).frame,Q4J.state.combo,Q981Ink.frenzy]
  });
  assert.deepEqual(combo,[null,'chain',3,false]);await shot('chain');
  const fire=await page.evaluate(async()=>{
   swing981(true);
   if(Q981Ink.frenzy||Q981Ink.state.fire!==null)throw Error('early frenzy');
   await Q84Film.load('transform');
   swing981(true);const entry=Q981Ink.state.fire;
   Q981Ink.tick(.48);
   return [entry,Q981Ink.state.fire,Q4J.state.combo,Q981Ink.frenzy]
  });
  assert.deepEqual(fire,[6,15,5,true]);await shot('fire');
  const end=await page.evaluate(()=>{
   swing981(true);const a=Q981Ink.state.fire;
   Q981Ink.tick(.6);
   swing981(true);swing981(true);
   const b=Q981Ink.state.fire,c=Q981Ink.frenzy;
   player.inv=shield=0;hurt(10);
   return [a,b,c,Q981Ink.frenzy,Q981Ink.state.run,Q4J.state.combo]
  });
  assert.deepEqual(end,[19,null,true,false,0,0]);
  const repeat=await page.evaluate(async()=>{
   for(let i=0;i<5;i++)swing981(true);
   await Q84Film.load('transform');
   const j=Q4J.state,b=Q981Ink.state.fire;
   j.comboT=.01;j.slow=j.stop=0;update(.035);update(.02);
   const e=Q981Ink.state.fire,was=Q981Ink.frenzy;
   j.reduce=true;
   for(let i=0;i<6;i++)swing981(true);
   return [b,e,was,Q981Ink.state.frame,Q981Ink.state.fire,!!document.getElementById('q444Film')]
  });
  assert.deepEqual(repeat,[6,null,false,null,null,false]);
  assert.deepEqual(errors,[]);await page.close();
  console.log('PASS',width,height,'clean hits, combo, fire only on entry, timeout, damage, reduced motion');
  }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

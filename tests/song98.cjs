// Local boot, actual crystal collection and room advance. Controls and photos
// are not stubbed. Drive game time by hand to check drawing is side-effect free.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?khach=1';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--allow-file-access-from-files']});
 try{
 for(const reduced of [false,true]){
  const errors=[],page=await browser.newPage({viewport:{width:1280,height:720},isMobile:reduced,hasTouch:reduced,reducedMotion:reduced?'reduce':'no-preference'});
  page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{
   const raf=requestAnimationFrame;window.requestAnimationFrame=f=>f.name==='loop'?0:raf.call(window,f);
   localStorage.setItem('qt444-tour-v3','done');
   let s=317;Math.random=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
  });
  await page.goto(url);await page.evaluate(()=>document.fonts.ready);
  const proof=await page.evaluate(()=>{
   window.Q69Film=null;menu();chosen=0;LD.completed=0;LD.xp=6000;
   ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong',quick60:true};
   ldAccepted=false;ldDeploy();document.querySelector('#doi75Confirm')?.click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   if(mode==='perk')$('a5pick0')?.click();
   if(mode!=='play')throw Error(mode);
   const room=Q4.plan[0];delete room.sg;
   Object.assign(room,{zone:0,theme:'hem',z:0,boss:false,kill:3,addC:2,needC:2,addS:0,needS:0,pattern:null,kinds:['chungcu']});
   q4Enter(0);
   for(let i=0;i<30;i++){player.inv=5;update(1/60)}
   const gem={x:player.x,y:player.y,got:false,type:'blood'};
   const next={...gem,x:player.x+170,type:'iron'};
   crystals.splice(0,crystals.length,gem,next);found=0;U4.pin=null;
   Q4J.state.clock=2;draw(2);
   const before=totalCrystals;
   collect();collect();Q4J.state.clock=2.62;draw(2.62);
   const snap=()=>JSON.stringify([found,player.x,player.y,party[active].hp,blood,iron,totalCrystals,Q4.idx,gameTime,U4.path,U4.navPath,ctx.getTransform().toString(),ctx.globalAlpha]);
   const state=snap(),random=Math.random,render=ctx.drawImage,counts=[];
   Math.random=()=>{throw Error('presentation used gameplay randomness')};
   let n=0;
   ctx.drawImage=function(im,...args){if(im.width===36&&im.height===22)n++;return render.call(this,im,...args)};
   try{
    for(const t of [2.62,5]){n=0;Q4J.state.clock=t;Q98Song.floor();counts.push(n)}
   }finally{ctx.drawImage=render;Math.random=random}
   if(state!==snap())throw Error('floor changed gameplay state');
   const receipt={got:gem.got,inc:totalCrystals-before,counts};
   for(const e of enemies)e.dead=true;
   Q4.waves=[];Q4.spawns=[];Q4.spec.needS=0;Q4.clear=true;found=99;kills=20;
   if(Q80Director.state?.task)Q80Director.state.task.done=true;
   q4Advance();
   return receipt
  });
  assert.equal(proof.inc,1);assert.ok(proof.got);
  if(!reduced)assert.ok(proof.counts[0]-proof.counts[1]>=4);else assert.deepEqual(proof.counts,[0,0]);
  const buttons=page.locator('#route786 [data-route]');
  assert.equal(await buttons.count(),2);const labels=await buttons.allTextContents();
  const dims=reduced?[[390,844],[320,568],[568,320],[844,390],[667,375],[768,1024]]:[[1280,720],[1024,640],[800,530]];
  for(const [width,height] of dims){
   await page.setViewportSize({width,height});
   const box=await page.evaluate(()=>{
    const d=document.getElementById('route786'),f=d.querySelector('footer button');
    const overflow=[...d.querySelectorAll('button')].filter(b=>b.clientWidth<b.scrollWidth-1||b.clientHeight<b.scrollHeight-1);
    return [d.scrollHeight-d.clientHeight,d.scrollWidth-d.clientWidth,overflow.length,f.getBoundingClientRect().bottom<=innerHeight];
   });
   assert.ok(box[0]<2&&box[1]<2&&!box[2]&&box[3],JSON.stringify({width,height,box}));
  }
  await page.keyboard.press('ArrowDown');assert.equal(await page.evaluate(()=>document.activeElement.dataset.route),'1');
  if(reduced)await page.locator('.stay98').tap();else await page.keyboard.press('Escape');
  assert.deepEqual(await page.evaluate(()=>[Q4.idx,mode]),[0,'play']);
  await page.evaluate(()=>q4Advance());assert.deepEqual(await buttons.allTextContents(),labels);
  if(reduced)await buttons.last().tap();else await page.keyboard.press('1');
  assert.equal(await page.evaluate(()=>Q4.idx),1);
  assert.deepEqual(errors,[]);
  console.log('PASS',reduced?'reduced + tap':'keyboard',dims,proof);await page.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

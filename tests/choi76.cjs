// Standalone Playwright checks for controlled display time, actual practice
// inputs, perfect dodge accounting and interruptible attacks. No network.
'use strict';
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../choi/index.html'))).href+'?khach';
const shots=process.env.Q444_SHOTS;
async function check(browser,width,height,reduce){
 const touch=width<1000,errors=[];
 const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,offline:true,reducedMotion:reduce?'reduce':'no-preference'});
 try{
  p.setDefaultTimeout(6500);
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   const next=window.requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:next.call(window,fn);
  });
  const snap=async name=>{if(shots)await p.screenshot({path:path.join(shots,name+width+'.png')})};
  const hit=async s=>{const b=p.locator(s);await (touch?b.tap():b.click())};
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);// The selector now lives in the island HQ.
  await hit('#start');await hit('#life72 .dock92 [data-life=hq]');
  await hit('#hqMissions');await hit('#tap59start');
  await p.waitForSelector('#beat76');await p.waitForTimeout(180);
  const first=await p.evaluate(()=>JSON.stringify(LD.roster75));
  assert.deepEqual(await p.evaluate(()=>{
   const result=[],old=update,paint=draw;
   let frames=0,seconds=0;
   update=dt=>{frames++;seconds+=dt};draw=()=>{};
   try{
    for(let hz of [30,60,120]){
     frames=seconds=last=0;
     for(let k=0;k<=hz;k++)loop(1000+1000*k/hz);
     result.push([frames,Math.round(seconds*1000)]);
    }
    frames=seconds=0;loop(3000);result.push([frames,Math.round(seconds*1000)]);
    last=0;loop(9000);result.push([frames,Math.round(seconds*1000)]);
   }finally{last=0;update=old;draw=paint}
   return result;
  }),[[60,1000],[60,1000],[60,1000],[6,100],[6,100]]);
  const step=n=>p.evaluate(n=>{for(let i=0;i<n;i++)update(1/60);draw(gameTime)},n);
  await step(4);await snap('enter');await hit('#beat76');await step(26);await snap('ring');
  for(let j=0;j<4;j++){
   const cue=await p.evaluate(()=>{
    for(let i=0;i<75&&!Q76Beat.cue?.ready;i++)update(1/60);
    draw(gameTime);return Q76Beat.cue;
   });
   assert(cue.ready);assert.equal(cue.beat,j+1);
   if(touch)await hit('#u4dash');else await p.keyboard.press('k');
   await step(10);assert.equal(await p.evaluate(()=>Q76Beat.cue.success),j+1);
   if(j===1)await snap('dodge');
  }
  await step(45);
  assert.deepEqual(await p.evaluate(()=>[Q76Beat.training,enemies.length,JSON.stringify(LD.roster75)]),[false,3,first]);
  await hit('#beat76');await step(67);assert.equal(await p.evaluate(()=>Q76Beat.cue.success),0);
  await hit('#rhythm76 button');assert.equal(await p.evaluate(()=>Q76Beat.training),false);
  await hit('#tap59exit');
  await p.evaluate(()=>{
   menu();chosen=0;ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};ldAccepted=false;ldDeploy();
   document.getElementById('doi75Confirm').click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  });
  const state=await p.evaluate(()=>{
   const c=party[active],hp=c.hp;
   Object.assign(player,{x:460,y:400,z:0,dx:1,dy:0,face:1,vx:0,vy:0,inv:0,dash:0,ground:true});
   ixCam=460;iyCam=400;Q444LivingWorld.state.npcs=[];ldEvent=ldRival=null;ldAIAt=Infinity;buildings=[];
   clearKeys();u4Cancel();dashCD=0;shield=0;c.energy=50;
   Q4.spawns=[];Q4.waves=[];heals=[];enemies=[];boss=null;crystals=[];specimens=[];projectiles=[];Q4.fade=0;
   dash();
   const x=player.x,y=player.y;
   for(let i=0;i<2;i++)projectiles.push({x:x-56,y,z:20,dmg:13,vx:4500,vy:0,life:1,enemy:true,color:'#ffe382'});
   buildings=[];update(1/60);draw(gameTime);
   return [c.hp===hp,Q76Beat.count,Math.floor(c.energy),Q4J.state.hits];
  });
  assert.deepEqual(state,[true,1,40,0]);await step(7);await snap('refund');
  assert.deepEqual(await p.evaluate(()=>{
   const c=party[active];
   player.inv=0;player.dash=dashCD=0;c.energy=80;dash();gameTime+=.16;hurt(9);
   const late=c.energy;
   player.inv=.62;player.dash=dashCD=0;dash();hurt(9);
   return [late,c.energy,Q76Beat.count,player.inv];
  }),[62,44,1,.62]);
  assert.deepEqual(errors,[]);assert.deepEqual(await p.evaluate(()=>Array.from(globalThis.__q4demo?.missing??[])),[]);
  console.log('PASS',width,height,'fixed clock, slow frame cap, 4 real taps, cancel, same-frame double projectile, dodge, immunity');
 }finally{await p.context().close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const dims of [[390,844,false],[844,390,false],[1280,720,false],[320,568,true],[568,320,false]])await check(b,...dims)}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

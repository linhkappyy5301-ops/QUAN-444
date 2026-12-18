// Test the actual street renderer, on both sides of a shop roof.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=process.env.Q444_URL||pathToFileURL(path.join(__dirname,'../choi/index.html')).href+'?khach';
async function check(b,width,height){
 const touch=width<1000;
 const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,ignoreHTTPSErrors:!!process.env.Q444_URL});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.addInitScript(()=>{
   const schedule=window.requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:schedule.call(window,fn);
   localStorage.setItem('qt444-tour-v3','done');
  });
  await p.goto(url,{timeout:90000});
  const result=await p.evaluate(()=>{
   let seed=41;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   menu();chosen=0;
   ldContract={...ldMake('F'),rank:'F',ri:0,boss:false,zone:0,risk68:0,evt:'none',mod:'thuong'};
   ldAccepted=false;ldDeploy();$('doi75Confirm').click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   delete ldContract.mission80;
   const order=[],scenes=[],cover=streetCover60,paint=drawPerson;
   let roof;
   streetCover60=function(b,t){if(b===roof)order.push('roof');return cover(b,t)};
   drawPerson=function(i,o,t,lead){if(lead)order.push('player');return paint(i,o,t,lead)};
   const state=()=>JSON.stringify([mode,active,player.x,player.y,player.z,party[active].hp,party[active].energy,
    Q4.idx,ldContract.rank,Q4.spawns.length,enemies.map(e=>[e.x,e.y,e.hp]),buildings.map(b=>[b.x,b.y,b.w,b.d,b.solid])]);
   for(const theme of ['hem','kenh','bom']){
    seed=4237;
    const {z}=Q4_THEMES[theme],zone=Q4_THEMES[theme].zone??z;
    const kinds=Q4_ZONEKINDS[zone].filter(k=>!Q4_KINDS[k].shop).slice(0,2);
    Q4.plan[0]={i:0,n:2,zone,z,theme,kinds,boss:false,kill:3,needC:1,needS:1,addC:1,addS:1};
    q4Enter(0);Q4.fade=0;player.inv=0;
    scenes.push(Q4Street.scene());
    const before=state();
    const g=document.createElement('canvas').getContext('2d'),glints=[];
    Q802Quay.bake(g,Q4.R,Q4Street.scene(),(x,y)=>[x,y],glints);
    if(!glints.length||g.globalAlpha!==1||g.globalCompositeOperation!=='source-over')throw Error('Lighting state');
    draw(5.6);draw(5.7);
    if(state()!==before)throw Error('Draw mutated gameplay in '+theme);
    if(theme!=='hem')continue;
    roof=buildings.find(b=>b.kind==='radio');
    if(!roof)throw Error('No radio in fixture');
    player.x=ixCam=roof.x+roof.w/2;player.y=iyCam=roof.y-18;player.z=0;
    if(!Q802Quay.occludes(roof))throw Error('Occluded leader not detected');
    order.length=0;draw(6);
    if(order.join()!= 'roof,player')throw Error('Layer order '+order);
    player.y=iyCam=roof.y+roof.d+25;
    if(Q802Quay.occludes(roof))throw Error('Unobstructed shop faded');
    order.length=0;draw(7);
    if(order.filter(s=>s==='player').length!==1)throw Error('Leader painted twice');
    roof=null;
   }
   return scenes;
  });
  assert.deepEqual(result,[0,2,1]);
  await p.emulateMedia({reducedMotion:'reduce'});
  const fixed=await p.evaluate(()=>{
   // Read just the draw commands so live cross-origin assets do not taint a pixel test.
   const commands=[],rect=ctx.fillRect,blit=ctx.drawImage;
   ctx.fillRect=(...a)=>commands.push([ctx.globalAlpha,...a]);
   ctx.drawImage=(_, ...a)=>commands.push([ctx.globalAlpha,...a]);
   function frame(t){
    commands.length=0;
    Q802Quay.bow(t);
    if(!commands.length)throw Error('No lighting');
    return JSON.stringify(commands);
   }
   try{return frame(1)===frame(8)}finally{ctx.fillRect=rect;ctx.drawImage=blit}
  });
  assert.ok(fixed,'reduced motion');assert.deepEqual(errors,[]);
  console.log('PASS',width,height,'roof, three lighting zones, gameplay invariants, reduced motion');
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{for(const size of [[390,844],[844,390],[1280,720]])await check(b,...size)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

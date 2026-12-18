// Exercise the actual camera, input mapping and leader pass through resizes.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=process.env.Q444_URL||pathToFileURL(path.join(__dirname,'../choi/index.html')).href+'?khach';
async function check(browser,dpr,touch,sizes){
 const p=await browser.newPage({deviceScaleFactor:dpr,hasTouch:touch,isMobile:touch,
  viewport:{width:sizes[0][0],height:sizes[0][1]},ignoreHTTPSErrors:!!process.env.Q444_URL});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.addInitScript(()=>{
   const schedule=window.requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:schedule.call(window,fn);
   localStorage.setItem('qt444-tour-v3','done');
  });
  await p.goto(url,{timeout:90000});
  await p.evaluate(()=>{
   menu();chosen=0;
   ldContract={...ldMake('F'),rank:'F',ri:0,boss:false,zone:0,risk68:0,evt:'none',mod:'thuong'};
   ldAccepted=false;ldDeploy();$('doi75Confirm').click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   Q4.fade=0;draw(5.6);
  });
  for(const [width,height,bw,bh] of sizes){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))));
   const r=await p.evaluate(()=>{
    const dimensions=()=>[canvas.width,canvas.height];
    const target=dimensions();
    const world=[player.x+57,player.y-36];
    const screen=u4W2S(...world);
    ctx.resetTransform();canvas.dispatchEvent(new Event('contextrestored'));
    const restored=ctx.getTransform().a;
    u4Fit();u4Fit();draw(6);
    const m=ctx.getTransform(),point=u4S2W(...screen),style=getComputedStyle(canvas);
    let pose;
    Q76Light(ctx,c=>{pose=[c.canvas.width,c.canvas.height];return false},{move:'idle',alpha:1},true);
    return {touch:U4.touch,target,after:dimensions(),logical:[VW,VH],pose,
     drift:Math.hypot(point.x-world[0],point.y-world[1]),
     matrix:[restored,m.a,m.d,m.b,m.c,m.e,m.f],css:[style.transform,style.filter,style.objectFit]};
   });
   assert.equal(r.touch,touch);
   if(!touch){
    assert.deepEqual(r.logical,[1120,630]);
    assert.deepEqual(r.css,['none','none','contain']);
   }
   assert.deepEqual(r.target,touch?r.logical:[bw,bh]);
   assert.deepEqual(r.after,r.target);
   const x=r.target[0]/r.logical[0],y=r.target[1]/r.logical[1];
   assert.ok(r.matrix.every((v,i)=>Math.abs(v-[x,x,y,0,0,0,0][i])<1e-5),'restored scale and identity origin');
   assert.deepEqual(r.pose,[Math.round(208*x),Math.round(146*x)]);
   assert.ok(r.drift<1e-6,'projection round trip');
   console.log('PASS',width,height,'DPR',dpr,'backing',...r.target,'pose',...r.pose);
  }
  assert.deepEqual(errors,[]);
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
  ...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{
  await check(b,1,false,[[1920,1080,1920,1080],[1366,768,1365,768],[1440,900,1440,810],[960,540,1120,630]]);
  await check(b,2,false,[[1280,720,2560,1440],[1920,1080,2560,1440],[960,540,1920,1080]]);
  await check(b,3,true,[[390,844],[844,390]]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

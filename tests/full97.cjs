// CHROMIUM_PATH=/tmp/chromium node tests/full97.cjs
// Exercise actual activation from the title and an open native dialog.
// Run in isolated guest contexts, including a browser that denies fullscreen.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?khach=1';
async function run(browser,kind,width,height){
 const touch=width<900,viewport={width,height},errs=[];
 const p=await browser.newPage({viewport,isMobile:touch,hasTouch:touch});
 p.setDefaultTimeout(12000);p.on('pageerror',e=>errs.push(e.message));
 const hit=sel=>p.locator(sel)[touch?'tap':'click']();
 // The window manager cannot resize an actual fullscreen window. Change
 // the emulated phone's orientation without resizing that outer window.
 const metrics=touch?await p.context().newCDPSession(p):null;
 const orient=(w,h)=>metrics.send('Emulation.setDeviceMetricsOverride',{
  width:w,height:h,deviceScaleFactor:1,mobile:true,
  screenOrientation:w>h?{angle:90,type:'landscapePrimary'}:{angle:0,type:'portraitPrimary'}
 });
 const settle=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1)))));
 const inspect=async()=>{
  await settle();
  const data=await p.evaluate(()=>{
   const el=document.querySelector('dialog[open] .full791')||document.querySelector('#full57');
   const rect=el.getBoundingClientRect(),pt=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2);
   const g=document.querySelector('#game').getBoundingClientRect();
   const w=u4S2W(...u4W2S(629,490));
   return {w:VW,h:VH,cameraError:Math.hypot(w.x-629,w.y-490),pressed:el.getAttribute('aria-pressed'),
    clickable:el.contains(pt)&&rect.top>=0&&rect.right<=innerWidth&&rect.bottom<=innerHeight&&rect.left>=0,
    native:!!document.fullscreenElement,focus:document.documentElement.classList.contains('q97-focus'),
    gameAspect:g.width/g.height,overflow:el.scrollWidth-el.clientWidth};
  });
  assert(data.clickable,JSON.stringify(data));
  assert(data.cameraError<.001,JSON.stringify(data));
  return data;
 };
 const check=async on=>{
  const native=kind==='native';
  await p.waitForFunction(({on,native})=>{
   const d=document.documentElement;
   return d.classList.contains('q97-focus')===(on&&!native)&&!!document.fullscreenElement===(on&&native);
  },{on,native});
  const a=await inspect();assert.equal(a.pressed,String(on));
  if(on)assert(Math.abs(a.gameAspect-a.w/a.h)<.006,JSON.stringify(a));
  return a;
 };
 try{
  if(kind!=='native')await p.addInitScript(kind=>{
   Object.defineProperty(document,'fullscreenEnabled',{value:kind!=='unsupported'});
   if(kind==='denied')Element.prototype.requestFullscreen=()=>Promise.reject(new TypeError('blocked'));
  },kind);
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.evaluate(()=>document.fonts.ready);
  await p.waitForSelector('#full57');
  const base=await inspect();
  if(!touch)await p.keyboard.press('f');else await hit('#full57');
  const full=await check(true);
  if(kind!=='native')assert(full.w<base.w,'fallback must magnify the playfield');
  if(process.env.FULL97_SHOTS)await p.screenshot({path:path.join(process.env.FULL97_SHOTS,kind+'-title.jpg')});
  await hit('#start');await p.waitForSelector('#life72 .full791');
  await check(true);
  if(touch){await orient(height,width);await check(true)}
  if(process.env.FULL97_SHOTS)await p.screenshot({path:path.join(process.env.FULL97_SHOTS,kind+'-island.jpg')});
  await hit('#life72 .full791');await check(false);
  await hit('#life72 .full791');await check(true);
  await hit('#life72 [data-life=exit]');await hit('#prefs57');await check(true);
  await hit('#settings57 .full791');await check(false);
  await hit('#settings57 .full791');await check(true);
  if(touch)await orient(width,height);
  if(!touch)await p.keyboard.press('f');else await hit('#settings57 .full791');
  const final=await check(false);
  assert.deepEqual([final.w,final.h],[base.w,base.h]);
  assert.deepEqual(errs,[]);console.log('PASS',kind,[width,height],full.w,full.h);
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
  for(const [kind,w,h]of [['unsupported',390,844],['denied',320,568],['native',1120,780],['native',844,390]])await run(b,kind,w,h);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

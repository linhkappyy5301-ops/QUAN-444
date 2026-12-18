// Playwright, mobile guest. Switch orientation in place and read all relationship pages.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(6000);
  const tap=s=>p.tap(s),wait=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));
  const check=async sel=>{
   await wait();
   const bad=await p.locator(sel).evaluate(el=>[el,...el.querySelectorAll('button')].filter(n=>{
    if(!n.clientWidth)return false;
    const r=n.getBoundingClientRect();
    return r.top< -1||r.left< -1||r.bottom>innerHeight+1||r.right>innerWidth+1||
     n.scrollHeight>n.clientHeight+3||n.scrollWidth>n.clientWidth+3;
   }).map(n=>[n.id||n.className,n.clientWidth,n.scrollWidth,n.clientHeight,n.scrollHeight]));
   assert.deepEqual(bad,[],sel+' fits');
  };
  await p.goto(url);await p.evaluate(()=>document.fonts.ready);
  await tap('#full57');await p.waitForFunction(()=>!!document.fullscreenElement);
  await tap('#start');await tap('#skipTraining80');await p.waitForSelector('#life72 .full791');
  assert.equal(await p.locator('#tour788,.scene794').count(),0);
  const session=await p.context().newCDPSession(p);
  await session.send('Emulation.setDeviceMetricsOverride',{width:568,height:320,deviceScaleFactor:1,mobile:true,screenOrientation:{angle:90,type:'landscapePrimary'}});
  await wait();assert(await p.evaluate(()=>!!document.fullscreenElement));
  await tap('#life72 .full791');await p.waitForFunction(()=>!document.fullscreenElement);
  await p.evaluate(()=>{$('life72').close();menu()});
  await tap('#prefs57');await check('#settings57');
  await tap('#settings57 .full791');await p.waitForFunction(()=>!!document.fullscreenElement);
  await tap('#settings57 .full791');await p.waitForFunction(()=>!document.fullscreenElement);
  await p.evaluate(()=>{$('settings57').close();menu();ldRelationships()});
  const total=await p.locator('#dialog>.ldClient').count();
  assert(total>5);
  for(const [width,height] of [[568,320],[320,568],[844,390],[390,844]]){
   await p.setViewportSize({width,height});await wait();
   const seen=new Set();
   const step=p.locator('#dialog .turn791 button');
   if(await step.count())for(let i=0;i<total&&await step.first().isEnabled();i++)await step.first().tap();
   for(let i=0;i<total;i++){
    await check('#dialog');
    const rows=await p.locator('#dialog>.ldClient').evaluateAll(list=>list.map((x,i)=>x.clientHeight?i:-1).filter(i=>i>=0));
    assert(rows.length>0);
    for(const n of rows)seen.add(n);
    if(!await step.count()||!await step.last().isEnabled())break;
    await step.last().tap();
   }
   assert.equal(seen.size,total);
   console.log('PASS',width,height,total,'residents');
  }
  await p.addInitScript(()=>Object.defineProperty(document,'fullscreenEnabled',{value:false}));
  await p.reload();await tap('#full57');await check('#tip791');await tap('#tip791 button');
  await p.waitForSelector('#tip791',{state:'detached'});
  assert.deepEqual(errors,[]);
  console.log('PASS mobile fullscreen, rotation and fallback');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

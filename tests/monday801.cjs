// Play Monday through the live buttons. Accelerate only the enemies and room
// requirements inside the hunt. Practice, day clock and rewards use real input.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const pub=process.env.Q444_URL;
const url=pub||require('node:url').pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(pub&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,ignoreHTTPSErrors:!!pub,reducedMotion:'reduce'});
 p.setDefaultTimeout(pub?70000:9000);
 const errs=[],tap=s=>p.tap(s),wait=s=>p.waitForSelector(s),get=()=>p.evaluate(()=>Q72Life.read());
 p.on('pageerror',e=>{errs.push(e.message);console.error(e.message)});
 const snap=async t=>{if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'mon-'+t+'.png')})};
 const reload=async()=>{await p.reload({waitUntil:'domcontentloaded'});await tap('#start')};
 const layouts=async(tag,selector)=>{
  for(const [width,height] of [[320,568],[390,844],[568,320],[844,390],[1280,720]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(180);await snap(tag+width);
   const issues=await p.evaluate(selector=>{
    const root=document.querySelector(selector), issues=[];
    if(!root)return ['missing '+selector];
    for(const el of [root,...root.querySelectorAll('h2,h3,button,article,section,strong,footer')]){
     const r=el.getBoundingClientRect();
     if(!r.width||r.top<-.5||r.left<-.5||r.right>innerWidth+.5||r.bottom>innerHeight+.5||
      el.scrollHeight>el.clientHeight+2||el.scrollWidth>el.clientWidth+2)
      issues.push([el.tagName,el.innerText.slice(0,17),el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight]);
     if(el.matches('button')&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))issues.push('blocked '+el.dataset.life);
    }
    return issues;
   },selector);
   if(issues.length)console.log(tag,width,issues);
   assert.deepEqual(issues,[]);
  }
  await p.setViewportSize({width:390,height:844});
 };
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});await tap('#start');await wait('[data-step=move]');
  const c=await p.context().newCDPSession(p),r=await p.locator('#u4stick').boundingBox();
  const finger={id:1,x:r.x+r.width/2,y:r.y+r.height/2};
  const send=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
  await send('touchStart',finger);await send('touchMove',{...finger,x:finger.x+54});
  await wait('[data-step=attack]');await send('touchEnd');await c.detach();
  await tap('#u4attack');await wait('[data-step=skill]');await tap('#q4skill0');await wait('[data-step=reward]');await snap('practice');
  await tap('#skipTraining80');await wait('.mission72.step801');await p.waitForTimeout(400);await snap('morning');
  assert.equal((await get()).slot,0);assert.equal(await p.evaluate(()=>LD.crystals),2);
  await tap('.mission72');await wait('[data-life=hunt].step801');await snap('board');
  await tap('[data-life=hunt]');if(await p.locator('#skip71:visible').count())await tap('#skip71');
  await tap('.first788');await wait('#ready792');
  assert.equal((await get()).slot,0);assert.equal(await p.evaluate(()=>ldContract.rank),'F');
  await tap('#ready792');await p.waitForFunction(()=>mode==='play'&&Q72Life.guidedHunt());
  assert.equal((await get()).slot,1);
  await p.evaluate(()=>{player.inv=60;Q4.spawns=[];Q4.waves=[];enemies=[];found=12;kills=40;
   while(archive.length<ldContract.s+1)archive.push({name:'Vật chứng',type:'Thử',desc:''});q4Advance()});
  await wait('#route786[open]');assert.equal(await p.locator('#route786 [data-route]').count(),2);
  await p.locator('#route786 [data-route]').first().tap();await p.waitForFunction(()=>Q4.idx===1);
  await p.evaluate(()=>{
   if(!q4Final())q4Enter(Q4.plan.length-1);
   player.inv=60;Q4.spawns=[];Q4.waves=[];enemies=[];found=20;kills=50;
   while(archive.length<ldContract.s+3)archive.push({name:'Vật chứng',type:'Thử',desc:''});
   if(!ldReady())throw Error(q4Need());ldComplete(true);ldComplete(true);
  });
  await wait('.summary75');await snap('receipt');
  const pm=await get();assert.equal(pm.journal[0].invite.kind,'mix');assert.equal(pm.journal[0].invite.name,'Tín Radio');
  assert.deepEqual([pm.slot,pm.clues,pm.rep],[1,1,1]);await tap('#db0');
  await wait('.studio72.step801');await p.waitForTimeout(380);await snap('night');
  // The menu can settle a daily bounty on return. Snapshot after that.
  const before=await get();await reload();await wait('.studio72.step801');assert.deepEqual(await get(),before);
  await tap('.transmission72');await wait('[data-life=record].step801');await p.waitForTimeout(360);await snap('studio');
  await tap('[data-life=flip-b]');assert.equal(await p.locator('[data-life=record].step801').count(),0);
  await tap('[data-life=flip-b]');await wait('[data-life=record].step801');
  await p.waitForTimeout(310);await tap('[data-life=record]');await wait('.day801');
  const end=await get();assert.deepEqual([end.slot,end.clues,end.rep,end.art,end.mix.witness],[2,2,2,1,'Tín Radio']);
  assert.deepEqual(await p.evaluate(()=>Q72Life.collection()),{songs:3,totalSongs:9,heroes:1,totalHeroes:6,samples:0,totalSamples:47});
  await reload();await wait('.day801');assert.deepEqual(await get(),end);
  await layouts('end','.day801');
  await tap('[data-life=finish801]');await wait('.mission72');assert.match(await p.locator('#lifeTitle72').innerText(),/Thứ Ba/i);
  const tuesday=await get();assert.equal(tuesday.slot,2);assert(!tuesday.monday801);
  await reload();await wait('.goals72');await tap('.goals72');await tap('[data-life=day]');await wait('.day801');
  await layouts('sample','.day801');
  await tap('.day801 [data-life=home]');assert.deepEqual(await get(),tuesday);
  assert.deepEqual(errs,[]);console.log('PASS Monday combat, two shifts, clue + recording, Tuesday, collection, example, 5 sizes, reload');
 }catch(e){await snap('failed');console.log(errs,await p.evaluate(()=>[mode,document.querySelector('dialog[open]')?.innerText.slice(0,185),document.querySelector('#dialog')?.innerText.slice(0,120)]));throw e}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

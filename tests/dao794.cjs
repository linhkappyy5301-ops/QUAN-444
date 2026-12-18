// Exercise the actual island UI and accelerate only the fight between rooms.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=process.env.Q444_URL||pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,reducedMotion:'reduce',ignoreHTTPSErrors:!!process.env.Q444_URL});
 const tap=s=>p.tap(s),read=()=>p.evaluate(()=>Q72Life.read()),errors=[];
 const snap=async name=>{if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,name+'.png')})};
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(process.env.Q444_URL?40000:6000);
 try{
 await p.goto(url,{waitUntil:'domcontentloaded'});await tap('#start');
 await tap('#skipTraining80');await tap('.goals72');await tap('[data-life=replay]');
 for(let i=0;i<3;i++)await tap('.next794');
 await tap('.help788');await tap('[data-tour=skip]');await tap('.mission72');
 assert.equal((await read()).slot,0);
 assert.equal(await p.locator('.choices79 button').count(),6);
 await tap('.keo794 [data-life=goals]');await tap('[data-life=replay]');await tap('.skip794');
 if(await p.locator('.goals794').count())await tap('.goals794 [data-life=home]');
 for(let j=0;j<2;j++){
  await tap('.studio72');await p.waitForTimeout(320);await tap('[data-life=record]');await tap('footer [data-life=home]');
 }
 assert.equal((await read()).rep,2);
 await tap('.mission72');await tap('[data-life=show]');const hit='[data-show=tap]';await tap(hit);
 for(let i=0;i<3;i++){await p.waitForTimeout(340);await p.waitForSelector('.cue794.lit794');await tap(hit)}
 await p.waitForTimeout(360);await tap(hit);await tap('footer [data-life=home]');
 const paid=await read();assert.deepEqual([paid.slot,paid.rep,paid.encore,paid.performed],[3,4,true,true]);
 await p.reload({waitUntil:'domcontentloaded'});await tap('#start');assert.deepEqual(await read(),paid);
 await tap('.mission72');await tap('[data-life=hunt]');
 if(await p.locator('#skip71:visible').count())await tap('#skip71');
 await tap('.first788');await tap('#ready792');await p.waitForFunction(()=>mode==='play');
 assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,Q72Life.read().encore,Q72Life.boosted()]),[4,false,true]);
 await p.evaluate(()=>{player.inv=30;enemies=[];Q4.spawns=[];Q4.waves=[];found=20;kills=20;archive.length=10;q4Advance()});
 await p.waitForSelector('#extra794');
 await snap('route320');const opts=await p.locator('#route786 [data-action]').allTextContents();
 assert.equal(opts.length,2);await tap('#extra794');await snap('extras320');
 await tap('[data-life=leave]');assert.equal((await read()).slot,4);
 await p.setViewportSize({width:568,height:320});await p.waitForTimeout(240);await snap('route568');await tap('#extra794');await tap('[data-life=viec-1]');
 for(let j=0;j<3;j++){
  const row=p.locator('.earth79>div').nth(j);
  for(let k=0;k<4;k++){await row.locator('button').nth(k).tap();if(await row.locator('.gem79').count()){await row.locator('.gem79').tap();break}}
 }
 await tap('[data-work=finish]');await snap('reward568');
 const side=await read();assert.deepEqual([side.slot,side.favors,side.clues], [4,1,paid.clues+1]);
 assert.equal(await p.evaluate(()=>LD.crystals),1);assert(await p.locator('#extra794').isDisabled());
 assert.deepEqual(await p.locator('#route786 [data-action]').allTextContents(),opts);
 await p.locator('#route786 [data-action]').first().tap();await p.waitForFunction(()=>Q4.idx===1);
 assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,Q72Life.boosted(),Q72Life.sideAvailable()]),[4,true,false]);
 assert.deepEqual(errors,[]);console.log('PASS tour, replay, 2 recordings, gig, save, boost, field task, 2 routes',side.journal.at(-1).extra);
 }catch(e){
 console.error(errors,await p.evaluate(()=>[mode,document.querySelector('dialog[open]:last-of-type')?.innerText.slice(0,180),[...document.querySelectorAll('dialog[open]')].map(k=>k.id),document.querySelector('#life72')?.innerText.slice(0,150),Q4.idx,Q72Life.read().slot]));
 await snap('daoerror');throw e;
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

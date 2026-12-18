// A skipped or returning guest opts in at the island. Monday should follow
// the actual receipt even when the guest loses or picks a non-combat job.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const url=require('node:url').pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 for(const loss of [true,false]){
  const p=await browser.newPage({viewport:loss?{width:320,height:568}:{width:568,height:320},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  p.setDefaultTimeout(10000);
  const errs=[],tap=s=>p.tap(s),wait=s=>p.waitForSelector(s),get=()=>p.evaluate(()=>Q72Life.read());
  p.on('pageerror',e=>errs.push(e.message));
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await tap('#start');await tap('#skipTraining80');await tap('.goals72');
  await tap('[data-life=day]');await tap('[data-life=guide801]');await wait('.mission72.step801');
  assert.equal((await get()).slot,0);
  if(loss){
   await tap('.mission72');await tap('[data-life=hunt]');
   if(await p.locator('#skip71:visible').count())await tap('#skip71');
   await tap('.first788');await tap('#ready792');await p.waitForFunction(()=>mode==='play');
   await p.evaluate(()=>{player.inv=0;shield=0;party[active].hp=1;hurt(99999)});
   await wait('#a5retry');await tap('#db0');await wait('.crew72.step801');
  }else{
   await tap('.job72');await p.waitForTimeout(350);await tap('[data-life=decision-0]');await wait('[data-screen=result]');
   await p.reload({waitUntil:'domcontentloaded'});await tap('#start');await wait('.local72.step801');
  }
  const pm=await get(),h=pm.journal[0].invite;
  assert.equal(pm.slot,1);assert.equal(pm.clues,0);assert.equal(h.kind,loss?'hero':'local');
  assert.equal(!!pm.journal[0].lost,loss);
  if(!loss)assert.equal(h.name,'Dì Hạnh');
  await tap('.transmission72');await wait('.l72talk');await p.waitForTimeout(350);
  await tap('[data-life=decision-0]');await wait('.day801');
  const day=await get(),summary=await p.locator('.day801').innerText();
  assert.equal(day.slot,2);assert(day.clues>=1);assert.equal(day.journal[1].signed,h.name);
  assert(summary.includes(h.name));assert(!summary.includes('băng hiện trường'));
  assert.equal(await p.locator('.day801').evaluate(el=>[el,...el.querySelectorAll('article,header,footer')].some(e=>e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)),false);
  await tap('.day801 [data-life=goals]');await wait('.track80');await tap('.track80 [data-life=home]');await wait('.mission72');
  assert(!(await get()).monday801);assert.equal((await get()).slot,2);
  assert.deepEqual(errs,[]);console.log('PASS alternate Monday',loss?'defeat':'job',h.name,day.clues);
  await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

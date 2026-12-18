// The training, film replay and compass tour now wait for a player's input.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=process.env.Q444_URL||pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{
 const p=await b.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,ignoreHTTPSErrors:!!process.env.Q444_URL});
 p.setDefaultTimeout(process.env.Q444_URL?40000:6200);
 const errors=[],tap=s=>p.tap(s),read=()=>p.evaluate(()=>Q72Life.read());
 p.on('pageerror',e=>errors.push(e.message));
 const snap=async file=>{if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,file+'.png')})};
 await p.clock.install();await p.goto(url,{waitUntil:'domcontentloaded'});await tap('#start');
 const tick=()=>p.clock.fastForward(11000);
 await tick();await p.waitForSelector('#training80[data-step=move]');
 await tap('#skipTraining80');await p.waitForSelector('.transmission72.nextTraining80');
 assert.equal(await p.locator('.scene794,#tour788').count(),0);
 await tap('.goals72');await tap('[data-life=replay]');
 await p.waitForSelector('.scene794');await p.waitForTimeout(320);await snap('opening');
 await tick();assert.match(await p.locator('.line794 p').textContent(),/ký nợ/);
 await tap('.next794');await tick();assert.match(await p.locator('.line794 p').textContent(),/đền bù/);
 await tap('.next794');assert.match(await p.locator('.line794 p').textContent(),/4 manh mối/);
 await tap('.next794');await tap('.help788');await p.waitForSelector('#tour788');
 const step=()=>p.locator('.filled788').count();
 const total=await p.locator('.bar788 i').count();
 assert.equal(total,16);await tick();assert.equal(await step(),1);
 assert(await p.locator('.transmission72').evaluate(el=>!!el.closest('[inert]')));
 await tap('[data-tour=next]');await tick();assert.equal(await step(),2);
 await p.reload({waitUntil:'domcontentloaded'});await tap('#start');await tap('.skip794');
 assert.equal(await p.locator('#training80,#tour788').count(),0);
 await tap('.help788');assert.equal(await step(),1);
 await p.setViewportSize({width:568,height:320});
 for(let i=2;i<=total;i++){await tap('[data-tour=next]');assert.equal(await step(),i)}
 await tick();assert.equal(await step(),total);
 assert.match(await p.locator('[data-tour=go]').innerText(),/Giao cơm/);
 await tap('[data-tour=skip]');assert(await p.locator('.transmission72').isVisible());
 assert.equal(await p.locator('#tour788').count(),0);assert.equal((await read()).slot,0);
 await p.setViewportSize({width:320,height:568});await tap('.transmission72');await snap('rice');
 assert.match(await p.locator('.talk79').innerText(),/ký sổ/);
 for(let j=0;j<2;j++){
  const steps=await p.evaluate(()=>{
   const cells=[...document.querySelectorAll('.road79 button')],where=name=>cells.findIndex(b=>b.classList.contains(name));
   const dest=where('to79'),queue=[[where('at79')]],seen=new Set();
   while(queue.length){
    const path=queue.shift(),x=path.at(-1);
    if(x===dest)return path.slice(1);
    if(seen.has(x))continue;
    seen.add(x);
    cells.forEach((b,y)=>{
     if(!b.querySelector('img[src$="/rao.webp"]')&&Math.abs(x%4-y%4)+Math.abs((x>>2)-(y>>2))===1)queue.push([...path,y]);
    });
   }
  });
  assert(steps?.length);
  for(const at of steps)await tap('.road79 [data-work="'+at+'"]');
  await tap('[data-work=deliver]');
 }
 await tap('[data-work=finish]');await p.waitForSelector('[data-screen=result]');await snap('witness');
 assert.match((await read()).journal[0].text,/dì Hạnh/);
 await p.reload({waitUntil:'domcontentloaded'});await tap('#start');await p.waitForSelector('.due789');
 assert.equal(await p.locator('#tour788').count(),0);await tap('.transmission72');await p.waitForTimeout(350);
 await snap('appointment');assert.match(await p.locator('.l72talk').innerText(),/ký nợ/);
 await tap('[data-life=decision-0]');await p.waitForSelector('[data-screen=result]');
 const s=await read();assert.deepEqual([s.slot,s.clues,s.journal[1].signed],[2,2,'Dì Hạnh']);
 await tap('.l72primary[data-life=witness]');await p.waitForTimeout(350);
 await tap('[data-life=record]');assert.equal((await read()).mix.witness,'Dì Hạnh');
 // Try the other path as a 7.x guest who already saw the old island tour.
 await p.evaluate(()=>{
  localStorage.removeItem('qt444-life-v1');localStorage.removeItem('qt444-living-v1');
  localStorage.setItem('qt444-tour-v3','done');
 });
 await p.reload({waitUntil:'domcontentloaded'});
 assert.deepEqual(await p.evaluate(()=>[!!LD.training80,Q80Training.pending(),LD.coins]),[false,false,120]);
 await tap('#start');
 await tap('.skip794');await tap('.job72');await p.waitForTimeout(320);await tap('[data-life=decision-1]');
 await tap('.l72primary[data-life=meet]');assert.equal((await read()).slot,1);await snap('sen');
 assert.deepEqual(await p.evaluate(()=>[LD.coins,Q72Life.read().cash]),[132,132]);
 assert.match(await p.locator('.l72talk').innerText(),/mượn bút/);
 await p.waitForTimeout(320);await tap('[data-life=decision-1]');assert.equal((await read()).journal[1].signed,'Dì Sen');
 assert.deepEqual(errors,[]);console.log('PASS manual film and compass, no clock, reload, reminders, signatures, Hạnh, Sen, record');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

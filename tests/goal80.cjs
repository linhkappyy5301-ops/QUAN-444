// Exercise the same registered buttons used on the island and after a reload.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const url=process.env.Q444_URL||require('node:url').pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce',ignoreHTTPSErrors:!!process.env.Q444_URL});
 const errors=[],tap=s=>p.tap(s),pin=id=>tap('[data-goal80="'+id+'"]');
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.setDefaultTimeout(process.env.Q444_URL?45000:6000);
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});await tap('#start');await tap('#skipTraining80');
  await tap('.goals72');await pin('album');await p.waitForSelector('.samples788');
  await tap('footer [data-life=home]');await p.waitForSelector('.pinned80');
  assert.equal(await p.evaluate(()=>Q72Life.goal().key),'album');
  await tap('.goals72');
  for(const [width,height] of [[320,568],[390,844],[568,320],[844,390],[1280,720]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(170);
   const issues=await p.evaluate(()=>{
    const root=document.querySelector('.track80'),out=[];
    if(root.querySelectorAll('[data-goal80]').length!==8)out.push('count');
    for(const e of [root,...root.querySelectorAll('button,header,p,footer,small,b,strong')]){
     const r=e.getBoundingClientRect();
     if(!r.width||r.x<0||r.y<0||r.right>innerWidth+.5||r.bottom>innerHeight+.5||
       e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)out.push([e.tagName,e.innerText.slice(0,32),e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight]);
     if(e.matches('button')&&!e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))out.push('covered');
    }return out;
   });
   if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'goal'+width+'.png')});
   console.log('bounds',width,issues);assert.deepEqual(issues,[]);
  }
  await pin('skin');await p.waitForSelector('.choices79');await tap('.keo794 [data-life=home]');
  assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,LD.goal80]),[0,'skin']);
  await p.reload({waitUntil:'domcontentloaded'});await p.evaluate(()=>Q72Life.open(true));await p.waitForSelector('.pinned80');
  await tap('.transmission72');await p.waitForSelector('.choices79');await tap('.keo794 [data-life=home]');
  await tap('.goals72');await tap('[data-life=unpin]');assert.equal(await p.evaluate(()=>Q72Life.goal()),null);
  await tap('.track80 [data-life=home]');assert.match(await p.locator('.transmission72').innerText(),/Giao cơm/i);
  await tap('.goals72');await pin('case');await p.waitForSelector('.heard74');await tap('footer [data-life=home]');
  await tap('.goals72');await pin('practice');await p.waitForSelector('.viec79');
  assert.equal(await p.evaluate(()=>Q72Life.goal().code),'viec-1');
  await p.evaluate(()=>{LD.coins=150;LD.crystals=2;ldSave()});await p.reload({waitUntil:'domcontentloaded'});
  await p.evaluate(()=>Q72Life.open(true));await tap('.transmission72');await tap('#upgrade-0');
  assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,Q72Life.read().cash,LD.crystals,LD.upgrades[0],Q72Life.goal().code]),[0,100,0,1,'viec-1']);
  await p.reload({waitUntil:'domcontentloaded'});assert.deepEqual(await p.evaluate(()=>[LD.coins,LD.upgrades[0],LD.goal80]),[100,1,'practice']);
  assert.deepEqual(errors,[]);console.log('PASS goals, no turn spent browsing, album, skin, case, crafting, reload, clear pin');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

// Exercise the same registered buttons used on the island and after a reload.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const url=process.env.Q444_URL||require('node:url').pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?khach=1';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce',ignoreHTTPSErrors:!!process.env.Q444_URL});
 const errors=[],tap=s=>p.locator(s).tap(),pin=id=>tap('[data-goal80="'+id+'"]');
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 p.setDefaultTimeout(process.env.Q444_URL?45000:12000);
 const board=async()=>{
  await p.waitForSelector('#ldOffer0');
  await p.locator('#skip71').waitFor({state:'detached'});
  assert.equal(await p.locator('#dialog button.mission60:visible').count(),3);
  await tap('#ldSwap');await p.waitForSelector('.dock92');
 };
 const restart=async()=>{
  await p.reload({waitUntil:'domcontentloaded'});await tap('#start');await p.waitForSelector('.dock92');
 };
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});await tap('#start');await p.waitForSelector('.dock92');
  await tap('.goals72');await pin('album');await p.waitForSelector('.samples788');
  await tap('footer [data-life=home]');await p.waitForSelector('.pin86');
  assert.equal(await p.evaluate(()=>Q72Life.goal().key),'album');
  await tap('.goals72');
  for(const [width,height] of [[320,568],[390,844],[568,320],[844,390],[1280,720]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(170);
   const issues=await p.evaluate(()=>{
    const root=document.querySelector('.track80'),out=[];
    // Measure the ink against its clipping ancestor. Bụi Sắt's diacritics
    // reach outside a line box on labels that use overflow: visible.
    function clipped(e){
     if(e.scrollHeight<=e.clientHeight+1)return false;
     if(!e.matches('small,p')||getComputedStyle(e).overflowY!=='visible')return true;
     const parent=(e.closest('button')||root).getBoundingClientRect();
     const range=document.createRange();range.selectNodeContents(e);
     const text=range.getBoundingClientRect();
     return text.top<parent.top-1||text.bottom>parent.bottom+1
    }
    if(root.querySelectorAll('[data-goal80]').length!==8)out.push('count');
    for(const e of [root,...root.querySelectorAll('button,header,p,footer,small,b,strong')]){
     const r=e.getBoundingClientRect();
     if(!r.width||r.x<0||r.y<0||r.right>innerWidth+.5||r.bottom>innerHeight+.5||
       e.scrollWidth>e.clientWidth+1||clipped(e))out.push([e.tagName,e.innerText.slice(0,32),e.scrollWidth-e.clientWidth,e.scrollHeight-e.clientHeight]);
     if(e.matches('button')&&!e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))out.push('covered');
    }return out;
   });
   if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'goal'+width+'.png')});
   console.log('bounds',width,issues);assert.deepEqual(issues,[]);
  }
  await pin('skin');await board();
  assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,LD.goal80]),[0,'skin']);
  await restart();await tap('.pin86');await board();
  await tap('.goals72');await tap('[data-life=unpin]');assert.equal(await p.evaluate(()=>Q72Life.goal()),null);
  await tap('.track80 [data-life=home]');assert.equal(await p.locator('.pin86').count(),0);
  await tap('.goals72');await pin('case');await board();
  assert.equal(await p.evaluate(()=>Q72Life.goal().key),'case');
  // With no crystals, the goals card takes us to the contracts desk.
  await tap('.goals72');await pin('practice');await board();
  assert.equal(await p.evaluate(()=>Q72Life.goal().code),'mission');
  await p.evaluate(()=>{LD.coins=150;LD.crystals=2;ldSave()});
  await restart();
  await tap('.pin86[data-life=forge]');
  await p.waitForSelector('#train78 #hqUpgrade');
  assert.equal(await p.locator('#train78 #train78btn').count(),1);
  assert.deepEqual(await p.evaluate(()=>[mode,Q75.main,Q78Phong.selected,LD.coins,LD.crystals,LD.upgrades[0]]),['hq',0,0,150,2,0]);
  await tap('#hqHome');
  await tap('.goals72');await pin('practice');
  assert(await p.locator('#train78 #train78btn').isDisabled());
  await tap('#train78 #hqUpgrade');
  assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,Q72Life.read().cash,LD.crystals,LD.upgrades[0],Q78Phong.level(0),Q72Life.goal().code]),[0,100,0,1,0,'mission']);
  await restart();
  assert.deepEqual(await p.evaluate(()=>[LD.coins,LD.upgrades[0],LD.goal80]),[100,1,'practice']);
  assert.equal(await p.locator('.pin86 span').textContent(),'1/5');
  assert.deepEqual(errors,[]);console.log('PASS goals, no turn spent browsing, album, skin, case, crafting, reload, clear pin');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

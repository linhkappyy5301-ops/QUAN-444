// Open headquarters via the island, exercise every layout of the wardrobe tile.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?khach=1';
const shots=process.env.Q444_SHOTS;
if(shots)require('node:fs').mkdirSync(shots,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
 for(const type of ['desktop','touch']){
  const touch=type==='touch',sizes=touch?[[320,480],[320,568],[360,640],[390,844],[430,932],[568,320],[640,360],[667,375],[844,390],[932,430],[744,490],[768,1024],[820,1180]]:[[1366,768],[1280,720],[1024,768],[960,540],[800,600],[768,768],[701,550],[600,720]];
  const p=await b.newPage({viewport:{width:sizes[0][0],height:sizes[0][1]},isMobile:touch,hasTouch:touch});
  const press=id=>p.locator(id)[touch?'tap':'click']();
  p.on('pageerror',e=>{console.error(e);process.exitCode=1});
  await p.goto(url);await press('#start');await press('.dock92 [data-life=hq]');await p.waitForSelector('#hqSkin');
  await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(640);
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});await p.waitForTimeout(335);
   const state=await p.evaluate(()=>{
    const all=[...document.querySelectorAll('#hqDock78 button')],bad=[],rect=e=>e.getBoundingClientRect();
    const tile=document.getElementById('hqSkin'),bag=document.getElementById('hqBag'),area=e=>rect(e).height*rect(e).width;
    if(area(tile)<1.4*area(bag))bad.push('small wardrobe');
    if(!tile.querySelector('small').innerText.includes('đã mở'))bad.push('missing count');
    if(all.length!==7||!document.querySelector('#train78 #hqUpgrade')||!document.querySelector('#train78 #train78btn'))bad.push('missing action');
    for(const btn of document.querySelectorAll('#train78 button')){
     const a=rect(btn);
     if(a.top<0||a.bottom>innerHeight+.5||btn.scrollWidth>btn.clientWidth+1||btn.scrollHeight>btn.clientHeight+1||!btn.contains(document.elementFromPoint(a.x+a.width/2,a.y+a.height/2)))bad.push(btn.id+' clipped or covered');
     for(const mark of btn.querySelectorAll('b,span')){
      const r=rect(mark);
      if(r.left<a.left-1||r.right>a.right+1||r.top<a.top-1||r.bottom>a.bottom+1||mark.scrollWidth>mark.clientWidth+1)bad.push(btn.id+' clipped '+mark.className)
     }
    }
    for(const btn of all){
     const a=rect(btn),el=btn.querySelector('b');
     if(a.left<0||a.right>innerWidth+.5||a.top<0||a.bottom>innerHeight+.5||!btn.contains(document.elementFromPoint(a.x+a.width/2,a.y+a.height/2)))bad.push(btn.id+' off screen');
     if(el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)bad.push(btn.id+' clipped');
     for(const other of all.slice(all.indexOf(btn)+1)){
      const c=rect(other);
      if(Math.min(a.right,c.right)>Math.max(a.left,c.left)+1&&Math.min(a.bottom,c.bottom)>Math.max(a.top,c.top)+1)bad.push(btn.id+' overlaps '+other.id)
     }
    }
    return {bad,ratio:(area(tile)/area(bag)).toFixed(2),dims:[tile.offsetWidth,tile.offsetHeight]};
   });
   if(state.bad.length){console.log('FAIL',width,height,state);process.exitCode=1}else console.log('PASS',width,height,state.ratio,state.dims);
   if(shots)await p.screenshot({path:path.join(shots,width+'-'+height+'.jpg'),quality:96});
  }
  await press('#hqSkin');assert(await p.locator('#skin444').isVisible());await press('#skinExit444');await press('#hqHome');await p.waitForSelector('.dock92');
  await p.close();
 }
 }finally{await b.close()}
})();

'use strict';
const {chromium}=require('playwright'),path=require('node:path'),{pathToFileURL}=require('node:url');
const shots=process.env.Q444_SHOTS;
if(shots)require('node:fs').mkdirSync(shots,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});p.on('pageerror',e=>{console.error(e);process.exitCode=1});
 await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?khach=1');await p.waitForSelector('#start');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(4600);
 for(const [width,height] of [[1363,936],[1366,768],[1280,720],[1024,768],[820,1180],[768,1024],[768,768],[600,720],[744,383],[844,390],[640,360],[568,320],[320,480],[320,568],[360,640],[375,667],[390,844],[430,932],[400,960],[412,915]]){
  await p.setViewportSize({width,height});await p.waitForTimeout(260);
  const state=await p.evaluate(()=>{
   const bad=[],nav=[],rect=e=>e.getBoundingClientRect(),all=Array.from(document.querySelectorAll('#titleScreen button')).filter(k=>k.offsetWidth);
   const logo=rect(document.querySelector('.mark57'));const navBox=rect(document.querySelector('#nav57'));
   if(logo.top<0||logo.bottom>navBox.top+5)bad.push('logo '+[logo.y,logo.bottom,navBox.top]);
   for(const e of all){
    const a=rect(e);const hit=document.elementFromPoint(a.x+a.width/2,a.y+a.height/2);
    if(!e.contains(hit)||a.x<-.1||a.right>innerWidth+.1||a.y<-.1||a.bottom>innerHeight+.1)bad.push('bad '+e.id+' '+[a.x,a.y,hit?.id]);
    if(e.closest('#nav57')&&(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2))bad.push('label '+e.id);
    if(e.closest('#nav57'))nav.push(e.id);
    for(const f of all){if(e===f)continue;const c=rect(f);
     if(Math.min(a.right,c.right)>Math.max(a.left,c.left)+1&&Math.min(a.bottom,c.bottom)>Math.max(a.top,c.top)+1)bad.push('overlap '+e.id+'/'+f.id)}
   }
   const art=getComputedStyle(document.querySelector('.scene58')).backgroundImage;
   if(!art.includes('ton-dan.webp'))bad.push('missing street');
   if(!getComputedStyle(document.querySelector('.mark57')).backgroundImage.includes('quan981.webp'))bad.push('missing punk logo');
   if(!getComputedStyle(document.querySelector('.mark57 strong')).fontFamily.includes('MauKho')||!document.fonts.check('400 44px MauKho','QUẬN'))bad.push('missing font');
   if(nav.join()!=='start,life72Open,prefs57'||all.length!==4||!all.some(n=>n.id==='full57'))bad.push('unexpected actions '+all.map(n=>n.id).join());
   return {bad,total:nav.length,art,view:[innerWidth,innerHeight]};
  });
  if(state.total!==3||state.bad.length){console.log('FAIL',width,height,state);process.exitCode=1}else console.log('PASS',width,height);
  if(shots)await p.screenshot({path:path.join(shots,'menu'+width+'x'+height+'.png')})
 }
 }finally{await b.close()}
})();

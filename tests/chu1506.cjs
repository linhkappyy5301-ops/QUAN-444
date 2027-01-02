// Check the actual glyphs and the label inside the button, including short landscape screens.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep))return res.writeHead(404).end();
 fs.readFile(f,(e,b)=>res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'max-age=300'}).end(e?'':b));
});

const sizes=[[320,568],[355,635],[390,700],[568,320],[667,375],[844,390],[1280,800]];
function measure(selector){
 const bad=[];
 for(const el of document.querySelectorAll(selector)){
  if(!el.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue;
  const frame=el.getBoundingClientRect();
  const range=document.createRange(),text=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  for(let n;n=text.nextNode();){
   if(!n.textContent.trim()||!n.parentElement.checkVisibility()||n.parentElement.closest('svg,kbd,[aria-hidden=true]'))continue;
   range.selectNodeContents(n);
   for(const r of range.getClientRects()){
    const out=Math.max(frame.left-r.left,r.right-frame.right,frame.top-r.top,r.bottom-frame.bottom);
    if(r.width&&r.height&&out>2.1)bad.push([n.textContent.trim(),out]);
   }
  }
 }
 return bad;
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const page=await browser.newPage({viewport:{width:390,height:700},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/index.html?khach=1',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.Q75&&window.Q77Acc?.account&&window.Q78Phong&&window.Q30Coach);
  const reset=()=>page.evaluate(()=>{
   for(const d of document.querySelectorAll('dialog[open]')) d.close();
   QCompass991.skip();Q14Story.skipIntro(true);menu();Q30Coach.pages.forEach(k=>Q30Coach.seen[k]=1);
  });
  const cdp=await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');await cdp.send('CSS.enable');
  const verify=async(selector,title,body)=>{
   await page.locator(selector).first().waitFor({state:'visible'});
   await page.evaluate(()=>document.fonts.ready);
   const {root}=await cdp.send('DOM.getDocument');
   for(const [sel,expect] of [[title,'Chu De 1477'],[body,'Chu Hem 1477']]){
    const {nodeIds}=await cdp.send('DOM.querySelectorAll',{nodeId:root.nodeId,selector:sel});
    let count=0;
    for(const nodeId of nodeIds){
     const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});
     for(const f of fonts){count+=f.glyphCount;assert.equal(f.familyName,expect,sel+' dùng '+f.familyName)}
    }
    assert(count>0,'Thiếu chữ ở '+sel);
   }
   for(const [width,height] of sizes){
    await page.setViewportSize({width,height});
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const issues=await page.evaluate(measure,selector);
    assert.deepEqual(issues,[],JSON.stringify({width,height,selector,issues}));
   }
   await page.setViewportSize({width:390,height:700});
  };
  await reset();
  await page.locator('#jobsTitle444').tap();
  await verify('#jobsDesk444 button','#jobsDesk444 h2','#jobsDesk444 .jobValue1504');
  await reset();await page.evaluate(()=>{ldHQ();Q444Skins.open('hip-hop')});
  await verify('#skin444 .skinWho444 button,#skin444 .skinChoices444 [data-skin]','#skinHeading444','#skin444 .skinWho444 button>span');
  await reset();await page.evaluate(()=>Q72Life.open(true));
  await verify('#life72 .quick997 button','#life72 .date72 h2','#life72 .quick997 button');
  await reset();await page.evaluate(()=>QQuan1500.enter(()=>{}));
  await verify('#quan1500 footer>button','#quan1500 h2','#quan1500 footer b');
  assert.deepEqual(errors,[]);
  console.log('PASS • 4 screens × 7 viewports, native headline and label glyphs');
 }finally{await browser.close();server.close()}
})().catch(err=>{console.error(err);process.exitCode=1;server.close()});

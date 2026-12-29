// Simulate only the outcome inside a disposable profile. Use the real calendar,
// save, wallet, UI, back button and next hunt. FILE_143 may point to an extracted copy.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),out=process.env.PREVIEW_DIR||'/tmp/receipt143';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.ttf':'font/ttf','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!file.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(file,(err,bytes)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(err?'':bytes)});
});
async function run(b,url,w,h){
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<1000,isMobile:w<1000,reducedMotion:'reduce'});
 const p=await c.newPage(),errors=[],bad=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.status()>=400)bad.push(r.url())});
 p.on('requestfailed',r=>{if(r.failure().errorText.includes('NOT_FOUND'))bad.push(r.url())});
 p.setDefaultTimeout(45000);
 const wait=async(n=350)=>p.waitForTimeout(n),l=s=>p.locator(s).first();
 const snap=async name=>{await wait(350);await p.screenshot({path:path.join(out,w+'-'+name+'.png')})};
 async function hit(s){
  await l(s).waitFor({state:'visible'});
  const ok=await l(s).evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight+1&&r.left>=0&&r.right<=innerWidth+1&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});
  assert(ok,w+' invisible or covered '+s);
 }
 async function play(){
  for(let i=0;i<12&&!await p.evaluate(()=>mode==='play');i++){await wait(380);await p.keyboard.press('Enter')}
  await p.waitForFunction(()=>mode==='play'&&ldAccepted);
 }
 try{
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:80000});
  await p.waitForFunction(()=>window.QUI143&&window.QHang143&&window.QPho143&&window.Q30Coach);
  await p.evaluate(()=>{Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();Q72Life.open(true)});
  await l('#life72 .act143').waitFor();await snap('island');
  await hit('#life72 .act143');await hit('#life72 [data-life=build143]');
  await l('#life72 .stamps143').click();await l('#mission991[open] [data-focus=back]').click();
  await l('#life72 [data-life=build143]').click();await l('#pho143[open]').waitFor();await snap('street');
  await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();Q30Next.start()});
  await play();
  for(const win of [true,false]){
   const before=await p.evaluate(win=>{
    const original=ldReady,xp=LD.xp;ldReady=()=>true;
    try{ldComplete(win)}finally{ldReady=original}
    return xp;
   },win);
   await l('#dialog .receipt143').waitFor();await wait(600);
   for(let i=0;i<5&&await p.locator('dialog[open]').count();i++){await p.keyboard.press('Escape');await wait(300)}
   const go=win?'#next30':'#a5retry';
   await snap(win?'won':'lost');
   await hit('#db0');await hit(go);
   assert.equal(await p.locator('#dialog>.actions75>button:visible').count(),2);
   assert.equal(await p.locator('#dialog>h2:visible').count(),0);
   if(win){
    const paid=await p.evaluate(x=>LD.xp-x,before);assert(paid>0);
    assert.equal(await l('.loot143 div:last-child strong').textContent(),'+'+paid);
    assert.match(await l('.receipt143').textContent(),/1 kèo mở Linh/);
   }
   await l('.report143 summary').click();await wait();await hit('#db0');await hit(go);
   if(win)await snap('details');
   await l('.report143 summary').click();await wait();
   if(win){await l(go).click();await play()}
   else{await l('#db0').click();await l('#life72[open] .act143').waitFor();await snap('back')}
  }
  await l('.act143').click();await wait(700);
  assert(await p.evaluate(()=>!document.querySelector('#life72[open] .home86')||!!document.querySelector('dialog[open]:not(#life72)')||mode!=='menu'),'stale action');
  assert.deepEqual(errors,[]);assert.deepEqual([...new Set(bad)],[]);
  console.log('PASS',w,h,'island, goal, neighborhood, win, match details, next, loss, home, recommendation');
 }catch(e){await snap('failure').catch(()=>{});console.error(w,h,errors,bad.slice(-10),e);throw e}
 finally{await c.close()}
}
(async()=>{
 fs.mkdirSync(out,{recursive:true});let b;
 try{
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));
  const url=(process.env.FILE_143?require('url').pathToFileURL(process.env.FILE_143).href:'http://127.0.0.1:'+srv.address().port+'/index.html')+'?khach=1';
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  for(const [w,h] of (process.env.FILE_143?[[1280,720]]:[[390,844],[320,568],[844,390],[1280,720]]))await run(b,url,w,h);
 }finally{await b?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

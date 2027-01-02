// Independent fresh-player test; source or bundle, no real player data.
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'), source=process.argv.includes('--source');
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{const file=path.join(root,decodeURIComponent(new URL(q.url,'http://localhost').pathname));fs.readFile(file,(e,b)=>r.writeHead(e?404:200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'}).end(e?'':b))});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc.html':'index.html')+'?khach=1';
 try{
  for(const [width,height] of [[320,568],[390,844],[844,390],[1280,800]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true});p.setDefaultTimeout(30000);let errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.Q444Sau);
   await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();menu()});
   await p.locator('#huntTitle444').click();await p.locator('.quip112').waitFor({state:'visible'});
   assert.match(await p.locator('.quip112').innerText(),/Thơm nhất là mùi nhang/);
   if(width===390&&process.env.Q444_QA){await p.waitForTimeout(650);await p.screenshot({path:path.join(process.env.Q444_QA,'chu-sau-390.png')})}
   const initial=await p.evaluate(()=>({wallet:[LD.coins,LD.crystals,Q72Life.read().slot],cards:ldOffers.map(c=>[c.rank,c.title])}));
   for(const expected of ['harder','hardest']){
    await p.locator('#harder68').click();
    if(width===390&&process.env.Q444_QA&&expected==='harder'){await p.waitForTimeout(650);await p.screenshot({path:path.join(process.env.Q444_QA,'chu-sau-kho-390.png')})}
    assert.equal(await p.locator('.say71').getAttribute('data-sau'),expected);
    assert(await p.locator('.quip112').isVisible());
    const box=await p.locator('.quip112').evaluate(e=>{const r=e.getBoundingClientRect(),head=e.closest('.live107').getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,headRight:head.right,headBottom:head.bottom,headX:head.x,headY:head.y}});
    assert(box.x>=box.headX-1&&box.y>=box.headY-1&&box.right<=box.headRight+1&&box.bottom<=box.headBottom+1,JSON.stringify({width,height,box}));
    assert.deepEqual(await p.evaluate(()=>({wallet:[LD.coins,LD.crystals,Q72Life.read().slot],cards:ldOffers.map(c=>[c.rank,c.title])})),initial);
   }
   assert(await p.locator('#harder68').isDisabled());
   if(width===390){
    await p.locator('#ldOffer0').click();
    await p.locator('#doi75Confirm').waitFor({state:'visible'});await p.locator('#doi75Confirm').click();
    // A new player gets exactly the native first-hunt controls, never a redundant arrival film.
    await p.locator('#firstHunt1458').waitFor({state:'visible'});await p.locator('.fh1458Go').click();
    await p.waitForFunction(()=>mode==='play'&&ldAccepted);
    assert(!(await p.evaluate(()=>mode==='entry69'||window.Q69Entry?.active)), 'ordinary hunt must not show entry film');
   }
   assert.deepEqual(errors,[]);console.log('PASS',width,height,'quote/risk/unchanged wallet/rank');
   await p.close();
  }
 } finally {await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

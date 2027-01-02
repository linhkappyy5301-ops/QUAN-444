// Actual touch and mouse interactions; record stable document/frame geometry across the native board.
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),source=process.argv.includes('--source');
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(new URL(q.url,'http://localhost').pathname));if(f.endsWith('/'))f=path.join(f,'index.html');fs.readFile(f,(e,b)=>r.writeHead(e?404:200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'}).end(e?'':b))});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--disable-dev-shm-usage']});
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc.html':'index.html')+'?khach=1';
 try{
  for(const [width,height,touch] of [[320,568,true],[390,844,true],[844,390,true],[1280,800,false]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});p.setDefaultTimeout(30000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.addInitScript(()=>{localStorage.setItem('q444-rung-v1','2')});
   await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.Q38Rung);
   await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();menu()});
   assert.deepEqual(await p.evaluate(()=>[Q38Rung.muc,Q38Rung.he,localStorage.getItem('q444-rung-v1'),localStorage.getItem('q444-rung-v2')]),[0,0,'0','0']);
   const push=sel=>touch?p.locator(sel).tap():p.locator(sel).click();
   const capture=()=>p.evaluate(()=>{window.frames1507=[];let at=performance.now();function frame(){const a={};for(const k of ['#app','#viewport','#dialog','.ldContractGrid','#ldOffer0','#harder68']){const e=document.querySelector(k);if(!e||!e.getClientRects().length)continue;const z=e.getBoundingClientRect();a[k]=[z.x,z.y,z.width,z.height].map(n=>Math.round(n*100)/100)}a.tier=document.querySelector('.risk68')?.dataset.tier;a.dscroll=document.getElementById('dialog').scrollTop;a.scale=visualViewport.scale;a.scroll=[scrollX,scrollY];window.frames1507.push(a);if(performance.now()-at<1500)requestAnimationFrame(frame)}requestAnimationFrame(frame)});
   const settle=async(sel)=>{await p.locator(sel).scrollIntoViewIfNeeded();await p.waitForTimeout(180);await capture();await push(sel);await p.waitForTimeout(1550);const samples=await p.evaluate(()=>frames1507);const result={};for(const sel of ['#app','#viewport','#dialog','.ldContractGrid','#ldOffer0','#harder68']){const vals=samples.filter(s=>s[sel]).map(s=>s[sel]);if(!vals.length)continue;result[sel]=vals[0].map((_,i)=>+(Math.max(...vals.map(v=>v[i]))-Math.min(...vals.map(v=>v[i]))).toFixed(2))}assert(samples.every(a=>Math.abs(a.scale-1)<.01&&a.scroll.every(n=>Math.abs(n)<1)));return result};
   await push('#huntTitle444');await p.locator('#harder68').waitFor();await p.waitForTimeout(1600);
   for(const k of ['harder','hardest']){
    const r=await settle('#harder68');console.log(width,height,k,JSON.stringify(r));
    // Button labels can reflow once at the click. Cards must not animate relative to grid.
    for(const sel of ['#app','#viewport'])assert(r[sel].every(x=>x<=1),sel+' whole viewport moved');
    const frames=await p.evaluate(()=>{const tier=frames1507.at(-1).tier;return frames1507.filter(s=>s.tier===tier&&s['#ldOffer0']&&s['.ldContractGrid']).map(s=>s['#ldOffer0'].map((v,i)=>i<2?v-s['.ldContractGrid'][i]:v))});
    const trimmed=frames.slice(2);assert(trimmed.length>=3);const spread=trimmed[0].map((_,i)=>Math.max(...trimmed.map(v=>v[i]))-Math.min(...trimmed.map(v=>v[i])));
    if(!process.env.REPORT_ONLY)assert(spread.every(x=>x<=2),'card moved during risk reveal '+spread);
   }
   if(width===390){await push('#ldOffer0');await p.locator('#doi75Confirm').waitFor();await push('#doi75Confirm');await p.locator('#firstHunt1458').waitFor();await push('.fh1458Go');await p.waitForFunction(()=>mode==='play'&&ldAccepted);assert.equal(await p.evaluate(()=>Q38Rung.he),0);assert.equal(await p.evaluate(()=>document.querySelector('meta[name=viewport]').content),'width=device-width,initial-scale=1,viewport-fit=cover');
    // Native hit/dash using actual input. Camera setting remains disabled.
    await p.keyboard.down('d');await p.waitForTimeout(350);await p.keyboard.up('d');await p.keyboard.press('j');await p.keyboard.press('k');await p.waitForTimeout(250);assert.equal(await p.evaluate(()=>mode),'play');assert.equal(await p.evaluate(()=>Q38Rung.he),0);
   }
   if(width===1280){
    // High-rank animation used to flip and lunge the entire dossier. Pin a valid A
    // roll in this disposable profile only; the live player still draws randomly.
    await p.evaluate(()=>{LD.completed=30;LD.xp=10400;Q98Save.local.setItem('qt444-hang-keo-v1',JSON.stringify({shift:Q72Life.turn(),wins:LD.completed,rank:5}));menu()});
    await push('#huntTitle444');await p.locator('.mission60.rankA').first().waitFor();
    await p.waitForTimeout(2400);
    const r=await settle('#harder68');console.log('A-rank risk',JSON.stringify(r));
    assert(r['#dialog'].every(x=>x<=1),'high rank entire board moved '+JSON.stringify(r));
    const frames=await p.evaluate(()=>{const tier=frames1507.at(-1).tier;return frames1507.filter(s=>s.tier===tier&&s['#ldOffer0']&&s['.ldContractGrid']).map(s=>s['#ldOffer0'].map((v,i)=>i<2?v-s['.ldContractGrid'][i]:v))});
    const post=frames.slice(2);assert(post.length>=3);assert(post[0].every((_,i)=>Math.max(...post.map(a=>a[i]))-Math.min(...post.map(a=>a[i]))<=2),'high rank post-tap animation moved card');
   }
   assert.deepEqual(errors,[]);await p.close();
  }
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

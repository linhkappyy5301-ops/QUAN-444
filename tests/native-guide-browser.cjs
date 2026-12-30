'use strict';
// Run against integrated source or release directory:
// node native-guide-browser.cjs /path/to/release [--source]
const assert=require('node:assert/strict'),{chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{let f=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);if(f.endsWith('/'))f+='index.html';f=path.resolve(root,'.'+f);if(!f.startsWith(root+path.sep)){res.writeHead(404).end();return}fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)})});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));let b;
 try{
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/'+(process.argv.includes('--source')?'goc.html':'')+'?khach=1&fresh=1',{timeout:105000,waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.Q78HuongDan&&window.Q77Acc?.account&&window.Q72Life&&window.QCompass991&&window.Q14Story,null,{timeout:60000});
  // Fixture: isolate the guide after the separate native story/landing. This
  // does NOT claim physical-iPhone or full tutorial completion.
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();Q72Life.open(true)});
  await p.locator('#life72[open] .home86:not(.landing93)').waitFor({timeout:10000});
  let snap=await p.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,LD.completed,Q72Life.read().slot,LD.team]));
  await p.locator('#life72 [data-life=guide92]').click();
  await p.locator('#hd78guide[open] #hd78native').waitFor();
  assert.match(await p.locator('#hd78native').innerText(),/NHẬN KÈO ĐẦU TIÊN/);
  await p.evaluate(()=>document.fonts.ready);
  for(const [width,height] of [[320,568],[390,844],[667,375],[568,320]]){
   await p.setViewportSize({width,height});
   const geo=await p.evaluate(()=>{const d=document.querySelector('#hd78guide'),box=d.getBoundingClientRect(),nodes=[...d.querySelectorAll('button')];return {scroll:d.scrollHeight>d.clientHeight+2,overflow:d.scrollWidth>d.clientWidth+2,box:[box.left,box.top,box.right,box.bottom],bad:nodes.filter(e=>{let r=e.getBoundingClientRect();return r.height<43||r.right>innerWidth+1||r.bottom>innerHeight+1||r.top<0||r.left<0}).map(e=>e.textContent)}});
   console.log(width,height,geo);assert.equal(geo.overflow,false);assert.equal(geo.scroll,false);assert.deepEqual(geo.bad,[]);
  }
  await p.setViewportSize({width:390,height:844});
  await p.locator('#hd78tab-demo').click();await p.locator('#hd78guide .hoc1436').waitFor();
  await p.locator('#hd78tab-loop').click();await p.locator('#hd78native').click();
  await p.waitForFunction(()=>mode==='board'&&!!document.getElementById('ldOffer0'),null,{timeout:6000});
  assert.equal(await p.locator('#hd78guide').evaluate(e=>e.open),false);
  assert.equal(await p.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,LD.completed,Q72Life.read().slot,LD.team])),snap);
  assert.deepEqual(errors,[]);
  console.log('PASS native Cách chơi → Nhận kèo → actual board, 4 viewport checks, no economy/slots/loadout mutation, demo remains reachable');
 }finally{await b?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

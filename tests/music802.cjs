// Short mobile sessions against the game, its real mixer and its MP3s.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../choi');
const url=process.env.Q444_URL||'https://game.test/index.html?khach';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,ignoreHTTPSErrors:!!process.env.Q444_URL});
  p.setDefaultTimeout(process.env.Q444_URL?45000:15000);
  const errors=[],files=[],ids=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(/\/nhac\/(783|444)\//.test(r.url()))files.push(r.url())});
  if(!process.env.Q444_URL)await p.route('**/*',route=>{
   const u=new URL(route.request().url()),file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
   if(u.origin!=='https://game.test'||!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
   return route.fulfill({path:file});
  });
  const ready=()=>p.waitForFunction(()=>Q444Score.state().voices===1&&Q4Music._M.ctx.state==='running');
  const pref=()=>p.evaluate(()=>JSON.parse(localStorage['qt444-music-v1']).rot.catalog);
  const opts={waitUntil:'domcontentloaded'};
  await p.goto(url,opts);
  for(let i=0;i<9;i++){
   if(i)await p.reload(opts);
   await p.tap('#start');
   await ready();
   const id=await p.evaluate(()=>Q444Score.state().now);
   assert.match(id,/(-bed|^tet-high)$/);
   const k=id.split('-')[0];
   assert.equal((await pref()).order.at(-1),k);
   ids.push(k);
  }
  assert.equal(new Set(ids).size,9,ids.join(','));
  assert.equal(files.length,9,'only the opening passage is downloaded');
  const before=await pref();
  await p.evaluate(()=>Q4Music.preview('trap'));
  await p.waitForTimeout(700);
  assert.equal(await p.evaluate(()=>Q4Music.state().track),'trap');
  assert.deepEqual(await pref(),before);
  await p.evaluate(()=>Q4Music.release());
  await ready();
  assert.equal(await p.evaluate(()=>Q444Score.state().now.split('-')[0]),ids[0]);
  await p.evaluate(()=>Q444Score.setVolume(0));
  assert.equal(await p.evaluate(()=>Q444Score.state().voices),0);
  const count=files.length;
  await p.reload(opts);
  await p.tap('#start');
  await p.waitForTimeout(900);
  assert.equal(files.length,count,'silent reload must not fetch a song');
  assert.equal(await p.evaluate(()=>Q444Score.state().volume),0);
  await p.evaluate(()=>Q444Score.setVolume(45));
  await ready();
  await p.evaluate(()=>toggleMute());
  assert.equal(await p.evaluate(()=>Q444Score.state().voices),0);
  const next=(await pref()).order[0];
  await p.addInitScript(()=>{window.AudioContext=window.webkitAudioContext=undefined});
  await p.reload(opts);
  await p.tap('#start');
  await p.waitForFunction(()=>Q4Music._M.hadMedia&&document.getElementById('music').currentTime>.1);
  assert.equal((await pref()).order.at(-1),next);
  assert.equal(await p.evaluate(()=>Q444Score.state().volume),45);
  assert.deepEqual(errors,[]);
  console.log('PASS 9 short sessions ('+ids.join(', ')+'), preview, volume, mute and HTML audio fallback');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

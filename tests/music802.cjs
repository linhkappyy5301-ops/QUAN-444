// Short mobile sessions against the game, its real mixer and its MP3s.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../choi');
const url=new URL(process.env.Q444_URL||'https://game.test/index.html');
url.searchParams.set('khach','1');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,ignoreHTTPSErrors:!!process.env.Q444_URL});
  p.setDefaultTimeout(process.env.Q444_URL?45000:15000);
  const errors=[],files=[],ids=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(/\/nhac\/(783|803|444)\//.test(r.url()))files.push(r.url())});
  if(!process.env.Q444_URL)await p.route('**/*',route=>{
   const u=new URL(route.request().url()),file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
   if(u.origin!=='https://game.test'||!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
   return route.fulfill({path:file});
  });
  const ready=()=>p.waitForFunction(()=>Q444Score.state().voices===1&&Q4Music._M.ctx.state==='running');
  const pref=()=>p.evaluate(()=>JSON.parse(localStorage['qt444-music-v1']).rot.catalog);
  const opts={waitUntil:'domcontentloaded'};
  await p.goto(url.href,opts);
  for(let i=0;i<9;i++){
   if(i)await p.reload(opts);
   await p.tap('#start');
   await ready();
   const id=await p.evaluate(()=>Q444Score.state().now);
   assert.match(id,/-(bed|alt)$/);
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
  const secondRound=await p.evaluate(()=>Q444Score.state().now);
  assert.notEqual(secondRound.split('-')[0],ids.at(-1));
  assert.match(secondRound,/-alt$/);
  assert.equal(await p.evaluate(()=>document.querySelector('#q444SongName b')?.textContent===Q444Score.title(Q444Score.state().now)),true);
  const decoded=await p.evaluate(async()=>{
   const result=[];
   for(const song of Object.keys(Q444Score.songs))for(const part of ['bed','alt','hook','a','b']){
    const id=song+'-'+part;
    const res=await fetch(Q444Score.path(id)+'?mix=783');
    if(!res.ok)throw Error(id+' '+res.status);
    const buf=await Q4Music._M.ctx.decodeAudioData(await res.arrayBuffer());
    if(!(buf.duration>5&&buf.getChannelData(0).some(v=>Math.abs(v)>.005)))throw Error('empty clip '+id);
    result.push(id);
   }
   return result;
  });
  assert.equal(new Set(decoded).size,45);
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
  // Seed a unique least-heard song, then reach the station with no tapes.
  await p.evaluate(()=>{
   const data=JSON.parse(localStorage['qt444-music-v1']),cat=data.rot.catalog;
   for(const k of cat.order)cat.counts[k]=5;
   cat.counts.tet=0;cat.counts.cui=1;cat.counts.sao=2;
   cat.bag=['save','vndna','than','ran'];
   localStorage['qt444-music-v1']=JSON.stringify(data);
  });
  await p.reload(opts);
  await p.tap('#start');
  const visit=cmd=>p.tap('#life72 [data-life='+cmd+']');
  await visit('extras');await visit('radio');await ready();
  const original=await p.evaluate(()=>JSON.stringify(Q72Life.read()));
  await visit('station');
  await p.waitForFunction(()=>Q444Score.state().heard==='tet');
  assert.equal((await pref()).counts.tet,1);
  assert.equal(await p.textContent('#l72station b'),await p.evaluate(()=>Q444Score.title('tet')));
  await visit('station');
  await p.waitForFunction(()=>Q444Score.state().heard==='cui');
  assert.equal((await pref()).counts.cui,2);
  assert.equal(await p.textContent('#l72station b'),await p.evaluate(()=>Q444Score.title('cui')));
  await visit('silence');
  assert.equal(await p.evaluate(()=>Q444Score.radioState().active),false);
  await visit('station');await visit('book');
  assert.equal(await p.evaluate(()=>Q444Score.radioState().active),false);
  assert.equal(await p.evaluate(()=>JSON.stringify(Q72Life.read())),original);
  const beforeFallback=await pref();
  await p.addInitScript(()=>{window.AudioContext=window.webkitAudioContext=undefined});
  await p.reload(opts);
  await p.tap('#start');
  await p.waitForFunction(()=>Q4Music._M.hadMedia&&document.getElementById('music').currentTime>.1);
  const afterFallback=await pref(),next=afterFallback.order.at(-1);
  assert.equal(afterFallback.counts[next],beforeFallback.counts[next]+1);
  assert.equal(await p.evaluate(()=>Q444Score.state().heard),next);
  assert.equal(await p.evaluate(()=>Q444Score.state().volume),45);
  assert.deepEqual(errors,[]);
  console.log('PASS 9 short sessions ('+ids.join(', ')+'), 45 decoded clips, title, preview, mute, volume, least-heard station and HTML audio fallback');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

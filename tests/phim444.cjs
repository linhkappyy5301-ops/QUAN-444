// Run against the checked-out game or Q444_URL. A fresh guest context keeps
// forced contracts and damage completely separate from any player's save.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../choi'),remote=process.env.Q444_URL;
const url=new URL(remote||'https://game.test/index.html');
url.searchParams.set('khach','1');

function scenario(render){
 const events=[],present=globalThis.Q444Cut;
 if(typeof present!=='function'||!globalThis.Q444CutEvents)throw Error('Missing cinematic scripts');
 let accepted=false;
 globalThis.Q444Cut=type=>{
  events.push(type);
  if(render&&events.length===1)accepted=present(type);
  return accepted;
 };
 // Skip just the deployment film. Keep the live mission, wave, hit, boss
 // and transform implementations. Several ticks per edge catch duplicates.
 globalThis.Q69Film=null;
 const c=Object.assign(ldMake('F'),{zone:0,boss:false,special:false,a5:null,dem:false,song:null});
 ldBrief(c);Q75.launchReady(c);
 if(mode==='perk')$('a5pick0')?.click();
 if(!ldAccepted||mode!=='play'||active!==0)throw Error('Expected Duy in a live contract, got '+mode);
 const tick=()=>{for(let i=0;i<6;i++)update(1/60)};
 q4QueueWave(['crawler','crawler','fly','bat']);
 tick();
 if(render){
  const burst=present('burst','Đột kích Huyết Sắt');
  return {events,accepted,burst};
 }

 // The transformation costs HP. Only a real enemy hit should fire danger.
 party[active].hp=Math.floor(party[active].maxhp*.25)+5;
 charge=100;combatHits=5;overload();tick();
 ldKitUsed=true;player.inv=player.dash=shield=0;
 hurt(5);tick();
 player.inv=0;hurt(2);tick();
 if(!Q64Meteor.force())throw Error('Meteor could not start');
 tick();
 const last=Q4.plan.length-1;
 Q4.plan[last].boss=true;q4Enter(last);tick();
 hitBoss(1);tick();
 hitBoss(100000);tick();
 return {events};
}

(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
  ...(remote&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,
   reducedMotion:'no-preference',ignoreHTTPSErrors:!!remote});
  p.setDefaultTimeout(remote?45000:15000);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  if(!remote)await p.route('**/*',route=>{
   const u=new URL(route.request().url()),file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
   if(u.origin!==url.origin||!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
   return route.fulfill({path:file});
  });
  const opts={waitUntil:'domcontentloaded'};
  await p.goto(url.href,opts);
  const first=await p.evaluate(scenario,true);
  assert.deepEqual(first.events,['horde']);
  assert.equal(first.accepted,false,'Opening wave should leave space for skills');
  assert.equal(first.burst,true);
  await p.waitForFunction(()=>document.getElementById('q444Film')?.dataset.cut==='burst');
  // Reset the presentation cooldown. Observe the fast sequence independently
  // of clip loading, transfer latency and the UI's anti-repeat policy.
  await p.reload(opts);
  const result=await p.evaluate(scenario,false);
  assert.deepEqual(result.events,['horde','transform','danger','meteor','boss','victory']);
  assert.deepEqual(errors,[]);
  console.log('PASS rendered skill and six distinct combat events:',result.events.join(', '));
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});

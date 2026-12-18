// Playwright + Chromium. Optionally set CHROMIUM_PATH / Q444_SHOTS.
// No injected unlocks. Fast-forward combat inside each room and pass the real
// exits, mission settlement and save code. This also runs on the offline export.
'use strict';
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(path.resolve(process.argv[2]||path.join(__dirname,'../choi/index.html'))).href+'?khach';
const shots=process.env.Q444_SHOTS;
async function run(b,width,height){
 const c=await b.newContext({viewport:{width,height},hasTouch:true,isMobile:true,offline:true});
 try{
  const p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('request',r=>{if(!/^(blob|file|data):/.test(r.url()))errors.push(r.url().substring(0,80))});
  await p.goto(url);await p.waitForSelector('#titleScreen.ticket74');
  const snap=async name=>{if(shots){await p.waitForTimeout(300);await p.screenshot({path:path.join(shots,name+width+'.png')})}};
  const play=async(lead,actions='',victory=true)=>p.evaluate(({lead,actions,victory})=>{
   const check=(x,msg)=>{if(!x)throw Error(msg)};
   menu();chosen=lead;ldBoard(true);$('ldOffer0').click();$('db0').click();$('db0').click();
   check(Q75Team.active,'no team prompt');
   $('doi75Confirm').click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   check(mode==='play'&&active===lead,'leader changed at launch '+mode);
   const n=LD.completed,playing=[active,...supports()];
   if(actions.includes('scan')){
    // Recruit credit accepts every live species. Only named variants also
    // add a summon. A known entry in an old album cannot prove a new scan.
    const plain=LD.completed===4;
    const target=q4Enemy(plain?'crawler':'mai',player.x+5,player.y,1);
    if(plain){delete target.qKind;delete target.sg}
    enemies.push(target);scanCD=0;
    check(targets(player,160).includes(target),'fixture not in sight');
    scan();
    check(scanCD>0&&target.marked>0,'no live scan '+mode+' '+target.type);
    if(!plain)check(Q444Next.scans().length,'no summon recorded');
   }
   if(actions.includes('summon'))check(Q444Next.useSkill(0),'failed summon');
   if(actions.includes('hit')){
    const me=party[lead],hp=me.hp;
    player.inv=0;player.z=0;shield=0;hurt(1);check(me.hp<hp,'damage blocked');me.hp=me.maxhp;
   }
   if(actions.includes('shield')){
    player.inv=0;shield=1;hurt(50);check(!shield,'shield unused');
   }
   if(actions.includes('evo')){
    charge=100;combatHits=4;overload();check(over>0,'cannot transform');
   }
   if(!victory)ldComplete(false);
   else{
    const move=t=>Object.assign(player,{x:t.x,y:t.y,z:0,dash:0});
    for(let room=0;room<Q4.plan.length;room++){
     check(Q4.idx===room&&mode==='play','incorrect room '+room+' in '+mode);
     const task=globalThis.Q80Director?.state?.task;
     for(let f=0;f<800&&(!Q61.canTalk()||task&&!task.done);f++){
      if(task&&!task.wait&&!task.done)move(task.target);
      player.inv=5;
      if(boss&&!boss.dead)boss.awake=true;
      update(.04);
      for(const e of enemies)if(!e.dead)hitEnemy(e,99999,false);
      if(boss&&!boss.dead)hitBoss(99999,false);
      if(Q64Meteor.state?.phase==='hunt')hitEnemy(Q64Meteor.state.entity,99999,false);
     }
     for(const s of specimens)if(!s.got){move(s);scanCD=0;scan()}
     for(const t of crystals)if(!t.got){move(t);collect()}
     check(ldReady(),'mission requirements '+ldContract.rank+' '+room+' '+q4Need());move(EXIT);collect();
     if(room<Q4.plan.length-1){
      const options=document.querySelectorAll('#route786[open] [data-route]');
      check(mode==='route786'&&options.length===2,'expected two routes, got '+mode);
      options[(n+room)%2].click();
      check(Q4.idx===room+1,'route did not advance');
     }
    }
   }
   check(mode==='end'&&ldRewarded,'missing settlement');
   ldComplete(true);
   check(LD.completed===n+Number(victory),'duplicate win');
   check(document.querySelectorAll('#dialog .a5grade').length===1,'duplicate grade');
   return {...LD.roster75,playing};
  },{lead,actions,victory});
  assert.deepEqual(await p.evaluate(()=>LD.roster75.joined),[0]);
  await p.locator('#story60').tap();await snap('fresh');
  const first=await play(0,'scan');
  assert.deepEqual(first.playing,[0]);assert.deepEqual(first.joined,[0]);await snap('first');
  // 7.7: recruit goals are one step longer (Linh 3 contracts, Dũng 2 scan wins,
  // Thiện 3 clean wins, Khang 3 rites, Dacol 3 evolved leaders).
  assert.deepEqual((await play(0,'scan')).joined,[0]);
  assert.deepEqual((await play(0,'scan')).joined,[0,2]);await snap('linh');
  const half=await play(2,'scan');assert.deepEqual(half.joined,[0,2]);assert.equal(half.scans,1);
  assert.deepEqual((await play(2,'scan')).joined,[0,2,1]);await snap('dung');
  assert.equal((await play(0,'evo')).clean,1);
  await p.reload();await p.waitForSelector('#titleScreen.ticket74');
  assert.equal(await p.evaluate(()=>LD.roster75.clean),1);
  const healed=await play(0,'evo hit');assert.deepEqual(healed.voices,[0]);assert.equal(healed.clean,0);
  const two=await play(2,'evo');assert.deepEqual(two.joined,[0,2,1]);assert.deepEqual(two.voices,[0,2]);
  assert.deepEqual((await play(1,'evo')).joined,[0,2,1,5]);
  assert.equal((await play(1,'scan summon',false)).clean,0);
  assert.equal((await play(1,'scan summon')).rites,1);
  const pre=await play(1,'scan summon');assert.equal(pre.rites,2);assert.deepEqual(pre.joined,[0,2,1,5]);
  const final=await play(1,'scan summon shield');assert.deepEqual(final.joined,[0,2,1,5,3,4]);
  await snap('duo');
  await p.reload();await p.waitForSelector('#titleScreen.ticket74');
  assert.equal(await p.evaluate(()=>Q75.count),6);
  assert.deepEqual(await p.evaluate(()=>Array.from(globalThis.__q4demo?.missing||[])),[]);
  assert.deepEqual(errors,[]);console.log('PASS',width,height,'recruited all 6, shield, heal, loss, repeated leader, simultaneous unlocks, reload');
 }finally{await c.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const [w,h] of [[390,844],[844,390]])await run(b,w,h)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

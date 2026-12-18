// Chromium, isolated guest. These are accelerated game integration fixtures.
// Movement, armoured damage, drops, gate locks, reward and route handlers use the game.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright'),path=require('node:path');
const url=process.env.Q444_TEST_URL||require('node:url').pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 const errors=[];
 try{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  page.on('pageerror',e=>errors.push(e.stack));
  await page.goto(url);
  const probe=async()=>{
   await page.evaluate(()=>{
    const G=globalThis;
    G.verify=(ok,why)=>{if(!ok)throw Error(why)};
    G.moveToPoint=t=>Object.assign(player,{x:t.x,y:t.y,z:0,dash:0});
    G.boot=(rank,id,source,risk68=0)=>{
     menu();chosen=0;LD.xp=LD_THRESH[6];LD.completed=Math.max(10,LD.completed);
     const c={...ldMake(rank,0,source),risk68,mod:'thuong',evt:'none',quick60:true};
     if(id)c.mission80=id;
     ldBrief(c);$('ready792').click();
     document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
     verify(mode==='play'&&Q80Director.active(),'start '+rank+'/'+id+' '+mode);
     player.inv=60;return c;
    };
   });
  };
  await probe();
  const report=await page.evaluate(()=>{
   const D=Q80Director,cfg=D.config;
   let rooms=0,checks=0,plans=0;
   const routes=new Set(),kinds=new Set(),packs=new Set();
   for(const rank of LD_RANKS){
    const rows=cfg.ranks[rank];
    verify(rows.length>1,'rank templates');
    const source=(rank==='S'?S_CONTRACTS:A_CONTRACTS).find(x=>!x[8]);
    for(const entry of rows){
     const c=boot(rank,entry.id,source),wins=LD.completed;
     verify(D.describe(c)===entry,rank+' assignment');
     for(let i=0;i<Q4.plan.length;i++){
      const s=Q4.spec,t=D.state?.task;
      verify(s.i===i&&!ldReady(),entry.id+' locked');
      const line=Q4.spawns.map(o=>o.type),waves=[line,...Q4.waves];
      const extras=['shadow','drain','hunters'].includes(s.route786?.id)?2:0;
      verify(waves.flat().length>=s.kill&&waves.flat().length<=s.kill+extras,'count '+entry.id);
      for(const w of waves)verify(w.length<=3&&w.reduce((n,x)=>n+(cfg.cost[x]||2),0)<=cfg.budget[c.ri],entry.id+' pressure '+w);
      packs.add(D.state.pack);
      if(t){
       kinds.add(t.kind);
       verify(D.busy()&&!D.canMeteor(),'event guard');
       for(const p of t.steps){
        verify(clearAt(p.x,p.y,16)&&u4FindPath(START,p),'reachable '+t.kind);
        checks++;
       }
      }
      for(let f=0;f<700&&(!Q61.canTalk()||t&&!t.done);f++){
       player.inv=15;
       if(t&&!t.wait&&!t.done){
        verify(u4NavTarget().t===t.target&&!q4StageClear(),entry.id+' task gate');
        moveToPoint(t.target);
       }
       update(.04);
       for(const e of enemies)if(!e.dead)hitEnemy(e,99999,false);
       if(Q64Meteor.state?.phase==='hunt')hitEnemy(Q64Meteor.state.entity,99999,false);
      }
      verify(!t||t.done,'timeout '+entry.id+' '+t?.kind+' '+u4NavTarget()?.goal);
      for(const o of crystals)if(!o.got){moveToPoint(o);collect()}
      for(const o of specimens)if(!o.got){moveToPoint(o);scanCD=0;scan()}
      verify(ldReady()&&wins===LD.completed,'locked '+entry.id+' '+q4Need());
      if(rank==='S'&&i===Q4.plan.length-1)verify(ldSecret>=2,'S extra');
      moveToPoint(EXIT);collect();rooms++;
      if(i<Q4.plan.length-1){
       const choices=Array.from(document.querySelectorAll('#route786[open] [data-route]'));
       verify(choices.length===2,'route after '+entry.id+' '+mode);
       const next=choices.find(el=>el.dataset.action==='market')||choices[0];
       routes.add(next.dataset.action);next.click();
      }
     }
     verify(ldRewarded&&LD.completed===wins+1,'settle '+entry.id);
     const tally=[LD.xp,LD.coins,LD.crystals,LD.research,LD.completed].join();
     ldComplete(true);
     verify(tally===[LD.xp,LD.coins,LD.crystals,LD.research,LD.completed].join(),'duplicate '+entry.id);
     plans++;
    }
   }
   // Repeat the same rank without choosing a template. A retry of the same
   // offer stays fixed, a fresh deployment avoids the most recent template.
   let prior;
   for(let j=0;j<18;j++){
    const c=boot('D');
    verify(c.mission80!==prior,'repeated D '+prior);
    prior=c.mission80;
    if(j%3===0){
     const before=LD.completed,loot=LD.crystals;ldComplete(false);
     verify(LD.completed===before&&LD.crystals===loot,'failed payout');
    }
   }
   verify(!D.describe(Q4DEM.contract())&&!D.describe(Q4B.contract(0)),'special exemption');
   verify(D.history.length===8,'history bound');
   return {plans,rooms,checks,packs:[...packs],routes:[...routes],kinds:[...kinds],prior};
  });
  await page.reload();await probe();
  const more=await page.evaluate(prior=>{
   verify(Q80Director.history[0]?.id===prior,'history persistence');
   verify(ldMake('D').mission80!==prior,'repeat after reload');
   boot('B','aid');
   const t=Q80Director.state.task;
   for(let j=0;j<150&&t.wait;j++){
    update(.04);
    for(const e of enemies)if(!e.dead)hitEnemy(e,99999,false);
   }
   verify(t.person&&Q64Infection.state.seeded,'mid-stage rescue');
   // A converted target is replaced by recoverable evidence, never an
   // impossible requirement to rescue a removed resident.
   const L=Q444LivingWorld.state;
   L.npcs.splice(L.npcs.indexOf(t.person),1);
   buildings.splice(buildings.indexOf(t.person),1);update(.04);
   verify(t.kind==='recover'&&!t.done,'evidence fallback');
   moveToPoint(t.target);update(.04);verify(t.done,'recovery');
   boot('A','supply');
   const task=Q80Director.state.task;
   moveToPoint(task.target);party[active].energy=90;update(.04);
   verify(task.paid&&party[active].energy<72,'fast charge');
   for(let f=0;f<30;f++)update(.04);
   verify(task.index===1,'changed target');
   moveToPoint(task.target);
   for(let f=0;f<105;f++){party[active].energy=0;update(.04)}
   verify(task.done,'empty energy fallback');
   boot('E','shell');
   for(let i=0;i<65;i++)update(.04);
   const plate=enemies.find(e=>e.qKind==='mai');
   verify(plate&&plate.c80?.armour&&!plate.sg,'E enemy type');
   const start=ldSecret;
   // Send two rear shots using the normal attack provenance and damage path.
   const shot={vx:Math.cos(plate.c80.face),vy:Math.sin(plate.c80.face)};
   hitEnemy(plate,2,true,shot);update(.04);hitEnemy(plate,2,true,shot);update(.04);
   verify(plate.weak80&&ldSecret===start+1,'one weakness reward');
   boot('S','pulse',S_CONTRACTS.find(x=>!x[8]));
   const crystalsBefore=LD.crystals;
   for(let i=0;i<95;i++)update(.04);
   verify(party[active].energy<92,'S drain outside circle');
   const pulse=Q80Director.state.task;
   for(let i=0;i<175&&!pulse.done;i++){moveToPoint(pulse.target);update(.04)}
   verify(pulse.done&&ldSecret===2&&LD.crystals===crystalsBefore,'S escrow');
   ldComplete(false);
   verify(LD.crystals===crystalsBefore,'S payout on loss');
   boot('D','track');
   const current=Q80Director.state.task;
   const index=u4Objectives().length-1;
   U4.pin=index;
   verify(u4NavTarget().t===current.target,'custom objective pinned');
   U4.pin=null;
   verify(u4Go(current.target),'navigation started');
   for(let f=0;f<300&&!current.index;f++)update(.04);
   verify(current.index===1&&Q4.waves.length,'first clue');
   return {history:prior,autoWalk:current.index,emergency:t.kind,emptyEnergy:task.done,weak:plate.weak80,pulse:pulse.done};
  },report.prior);
  assert.deepEqual(errors,[]);
  console.log('PASS director',report,more);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

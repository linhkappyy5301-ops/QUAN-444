// Observe the completed combat step. The player owns presentation and cooldowns.
(()=>{
 'use strict';
 const G=globalThis;
 if(G.Q444CutEvents||typeof update!=='function'||typeof Q4==='undefined')return;
 let room,team,guardian,awakened,defeated,meteor,transformed=false;
 let hits=0,danger=false,horde=false,backlog=0,combo=0;
 let pursued,warmed,watched,traced,enraged,escaped,files,clues,initialKills;
 // Cut at the second wave rather than stacking location clips on the
 // deployment film. The hints are memories, not extra spawns or tasks.
 const memory={
  xe:'garage', 'sg_bai-xe-vo-chu':'garage',
  cho:'market',bat:'market',kho:'market',
  mai81:'storm',cho81:'storm',phao81:'storm'
 };

 // Q4.waves is a backlog. Only Q4.spawns is already telegraphed on the map.
 // Standard contracts cap waves at 2–3. A bite can turn a pair into a pack.
 function crowd(){
  let count=0,infected=0,grip=false;
  for(const mob of enemies){
   if(mob.dead||mob.hp<=0)continue;
   if(++count>=4)return true;
   if(mob.infected64||mob.type==='zombie64'){
    ++infected;
    if(mob.bite64)grip=true;
   }
  }
  for(const slot of Q4.spawns){
   if(++count>=4)return true;
   if(slot.type==='zombie64')++infected;
  }
  return infected>=2||infected>0&&(count>=3||grip&&count>=2);
 }
 function sample(){
  if(mode!=='play'||!ldAccepted||!ldContract||ldRewarded||!Q4.spec||Q4.spec.practice||
    G.document?.hidden||G.Q59Tap?.active||G.Q80Training?.active||G.Q76Beat?.training||
    G.Q444StreetHub?.active||G.Q69Entry?.active)return null;
  const lead=party[active];
  if(!lead||lead.hp<=0)return null;
  const j=G.Q4J?.state,age=j?.roomT||0;
  const director=G.Q80Director?.state,task=director?.task;
  const found=task&&(task.kind==='trace'||task.kind==='listen'||task.kind==='recover')?task.index:0;
  if(room!==Q4.spec||team!==party){
   if(team!==party)transformed=false;
   room=Q4.spec;team=party;guardian=null;meteor=danger=horde=false;hits=0;
   backlog=Q4.waves.length;combo=j?.combo||0;
   pursued=warmed=watched=traced=escaped=false;
   files=archive.length;clues=found;initialKills=kills;
  }
  if(guardian!==boss){
   guardian=boss;awakened=defeated=enraged=false;
  }
  // A hit must register in the damage system. Duy's cast costs and wounds
  // at deployment never count. Rearm only after a meaningful recovery.
  const n=j?.roomHits||0;
  if(lead.hp>lead.maxhp*.35)danger=false;
  const wounded=n>hits&&!danger&&lead.hp<=lead.maxhp*.25;
  if(wounded)danger=true;
  hits=n;
  const evolve=over>0&&!transformed;
  transformed=over>0;
  const falling=!!G.Q64Meteor?.active,arrival=falling&&!meteor;
  const caught=meteor&&!falling&&G.Q64Meteor?.state?.phase==='won';
  meteor=falling;
  const win=boss?.dead&&!defeated,wake=boss?.awake&&!boss.dead&&!awakened;
  const rage=boss?.awake&&!boss.dead&&!enraged&&boss.hp>0&&
   (boss.song!=null?boss.phase>1:boss.hp<boss.max*.45);
  if(win)defeated=true;
  if(wake)awakened=true;
  if(rage)enraged=true;
  const field=!boss&&!falling&&!Q4.clear;
  const wave=!horde&&field&&crowd();
  if(wave)horde=true;
  // Some contracts hold even the very first wave until a clue is found.
  const next=Q4.waves.length<backlog&&Q4.spawns.length&&director?.wave!==1&&!boss&&!falling&&
   !room.dem&&!room.special&&room.song==null&&!ldContract.a5&&memory[room.theme];
  backlog=Q4.waves.length;
  // Read actual progress. A scan that merely marks enemies is not evidence.
  const trace=!traced&&!boss&&!falling&&(archive.length>files||found>clues);
  if(trace)traced=true;
  files=archive.length;clues=found;
  // F contracts open with only two creatures. Wait until they're on the
  // street and the deployment has settled, never cut on a queued spawn.
  let pursuit=false,watch=false;
  if(field&&!warmed&&!pursued&&!wave&&!next&&!traced&&age<3.2&&enemies.some(e=>!e.dead&&e.hp>0)){
   warmed=true;
   try{G.Q444Cut?.warmSkill?.()}catch(error){console.warn('Q84Film',error)}
  }
  if(field&&age>=1.8&&(!pursued||!watched)){
   for(const mob of enemies){
    if(mob.dead||mob.hp<=0||mob.lwSpawn)continue;
    if(!watched&&(mob.c80?.phase==='stalk'||mob.c80?.phase==='burrow'))watch=true;
    if(!pursued&&age>=3.2)pursuit=true;
   }
  }
  if(watch)watched=true;
  if(pursuit||watch||wave||next)pursued=true;
  const count=j?.combo||0;
  const chain=combo<3&&count>=3&&!j?.stamp&&!falling&&!boss;
  // Vary the cut between rooms without firing twice on a single streak.
  const fever=chain&&(count>=5||Q4.idx>0);
  combo=count;
  // Let the existing KO animation finish. An empty road with unfinished
  // objectives or a locked gate isn't an escape.
  const escape=!escaped&&!boss&&!falling&&Q4.clear&&!j?.stamp&&kills>initialKills&&ldReady();
  if(escape)escaped=true;
  // Consume coincident edges together. Never show a stale alert a frame later.
  const type=win?'victory':caught?(active===0?'shard':'catch'):arrival?'meteor':
   evolve?(active===0?'transform':'ascend'):wake&&!G.Q97Boss?.shown(boss)?'boss':
   wounded?'danger':rage?'embers':next||(trace?'trace':fever?'fever':
    chain?'chain':escape?'escape':watch?'watch':wave?'horde':pursuit?'pursuit':null);
  if(!type||typeof U4!=='undefined'&&U4.expanded)return null;
  try{G.Q444Cut?.(type)}catch(error){console.warn('Q444Cut',error)}
  return type;
 }
 const step=update;
 update=function(dt){
  const result=step.apply(this,arguments);
  if(dt>0)sample();
  return result;
 };
 G.Q444CutEvents=Object.freeze({sample});
})();

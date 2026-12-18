// Observe the completed combat step. The player owns presentation and cooldowns.
(()=>{
 'use strict';
 const G=globalThis;
 if(G.Q444CutEvents||typeof update!=='function'||typeof Q4==='undefined')return;
 let room,team,guardian,awakened,defeated,meteor,transformed=false;
 let hits=0,danger=false,horde=false,backlog=0,combo=0;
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
  if(room!==Q4.spec||team!==party){
   if(team!==party)transformed=false;
   room=Q4.spec;team=party;guardian=null;meteor=danger=horde=false;hits=0;
   backlog=Q4.waves.length;combo=G.Q4J?.state?.combo||0;
  }
  if(guardian!==boss){
   guardian=boss;awakened=defeated=false;
  }
  // A hit must register in the damage system. Duy's cast costs and wounds
  // at deployment never count. Rearm only after a meaningful recovery.
  const n=G.Q4J?.state?.roomHits||0;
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
  if(win)defeated=true;
  if(wake)awakened=true;
  const wave=!horde&&!boss&&!falling&&!Q4.clear&&crowd();
  if(wave)horde=true;
  const next=Q4.waves.length<backlog&&Q4.spawns.length&&!boss&&!falling&&
   !room.dem&&!room.special&&room.song==null&&!ldContract.a5&&memory[room.theme];
  backlog=Q4.waves.length;
  const count=G.Q4J?.state?.combo||0;
  const chain=combo<3&&count>=3&&!G.Q4J?.state?.stamp&&!falling&&!boss;
  combo=count;
  // Consume coincident edges together. Never show a stale alert a frame later.
  const type=win?'victory':caught?(active===0?'shard':'catch'):arrival?'meteor':
   evolve?(active===0?'transform':'ascend'):wake?'boss':
   wounded?'danger':next||(chain?'chain':wave?'horde':null);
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

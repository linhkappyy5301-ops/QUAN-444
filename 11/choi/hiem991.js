/* Quận 444 • Giáp ×80. Apply the multiplier after all native room/rank
 * adjustments. Only the preference is saved. Combo history belongs to actors.
 */
(()=>{
 'use strict';
 const G=globalThis,slot='qt444-hiem991',factor=80;
 let enabled=true;
 try{enabled=G.Q98Save.local.getItem(slot)!=='off'}catch{}
 const running=()=>!!(ldAccepted&&!ldRewarded&&ldContract);
 const eligible=()=>enabled&&running()&&Q4.spec&&!Q4.spec.practice&&!G.Q59Tap?.active&&
  !G.Q76Beat?.training&&!G.Q80Training?.active&&!G.Q444StreetHub?.active;
 const armour=new WeakMap();
 const seconds=2;
 let dodgeCount=0,until=-1,lastLabel=-1,opening=null;
 // Keep the original armour break in Legend. Standard contracts can
 // instead refund the rest of one dash when the leader lands a reply.
 function ordinary(){
  return running()&&Q4.spec&&!Q4.spec.practice&&!Q4.spec.gate22&&!Q4.spec.dem&&Q4.spec.song==null&&
   !ldContract.practice&&!ldContract.gate22&&ldContract.song==null&&
   !ldContract.arena999&&!ldContract.dem&&!ldContract.do99&&!ldContract.special&&!ldContract.a5&&
   !G.QArena999?.active&&!G.Q59Tap?.active&&!G.Q18Practice?.active&&!G.Q80Training?.active&&
   !G.Q76Beat?.training&&!G.Q444StreetHub?.active&&!G.Q14Story?.active&&!(G.Q64Meteor?.active&&G.Q64Meteor?.state?.story22);
 }
 function remaining(){
  if(mode!=='play'||!opening||opening.actor!==player||opening.spec!==Q4.spec||
     opening.run!==ldContract||elapsed<opening.at||elapsed>=until||!ordinary()||
     !party[active]||party[active].hp<=0||(!enabled&&opening.lead!==party[active]))return 0;
  return until-elapsed;
 }
 function plate(e){
  if(!e||e.dead||e.hp<=0||!(e.max>0)||armour.has(e))return;
  e.max*=factor;
  e.hp*=factor;
  armour.set(e,{hits:0,time:-10});
 }
 function prepare(){
  if(!eligible())return;
  plate(boss);
  for(const e of enemies)plate(e);
  if(G.Q64Meteor?.active)plate(G.Q64Meteor.state.entity);
 }
 function arm(){
  const n=G.Q76Beat?.count||0;
  if(n>dodgeCount){
   const allowed=ordinary();
   if(enabled||allowed)until=elapsed+seconds;
   opening=allowed?{actor:player,spec:Q4.spec,run:ldContract,at:elapsed,lead:party[active]}:null;
  }
  dodgeCount=n;
 }
 // q4Enter installs the final boss stats, including the ferry guardians.
 const enter=q4Enter;
 q4Enter=function(){
  const result=enter.apply(this,arguments);
  dodgeCount=G.Q76Beat?.count||0;until=-1;lastLabel=-1;opening=null;
  prepare();
  return result;
 };
 // Reinforcements, infections, and optional meteor spawns may enter between
 // rooms. A first-frame hit can arrive before the end of this update.
 const tick=update;
 update=function(){
  const result=tick.apply(this,arguments);
  if(mode==='play'){if(enabled)prepare();arm()}
  return result;
 };
 const hit=hitEnemy,large=hitBoss;
 // Apply leader talents after deriving armour damage, including ×1 contracts.
 function resolve(fn,obj,e,args,i){
  if(e&&args[i]>0&&G.QPressure992)args[i]*=G.QPressure992.dealt();
  return G.QBranch992?G.QBranch992.hit(fn,obj,e,args,i):fn.apply(obj,args);
 }
 function answer(fn,obj,e,args,i){
  // Only a real HP loss can spend the dodge. Reserve before resolving:
  // splash, bleed and weapon hooks may call back into hitEnemy.
  if(!e||e.dead||!(e.hp>0)||!(args[i]>0)||!Number.isFinite(args[i])||
     (args[i+1]!==undefined&&args[i+1]!==true)||!remaining()||
     !(e===boss||enemies.includes(e)||e===G.Q64Meteor?.state?.entity))return resolve(fn,obj,e,args,i);
  const entry=opening,owner=entry.lead,before=e.hp;
  opening=null;
  const result=resolve(fn,obj,e,args,i);
  if(e.hp<before){
   const gain=Math.max(0,Math.min(10,100-owner.energy));
   if(gain>0&&entry.actor===player&&entry.run===ldContract&&owner===party[active]){
    owner.energy+=gain;hudAt=0;
    if(gain>=1)G.Q4J?.num(entry.actor.x,entry.actor.y,66,'PHẢN +'+Math.floor(gain)+' EN','#99ffe0',true);
   }
  }else if(!opening&&entry.actor===player&&entry.spec===Q4.spec&&entry.run===ldContract)opening=entry;
  return result;
 }
 function charged(fn,obj,e,args,i){
  const n=args[i];
  if(!enabled&&mode==='play'){arm();return answer(fn,obj,e,args,i)}
  if(mode!=='play'||!eligible()||!e||e.dead||!(n>0)||!Number.isFinite(n))return resolve(fn,obj,e,args,i);
  if(!armour.has(e)&&(e===boss||enemies.includes(e)||e===G.Q64Meteor?.state?.entity))plate(e);
  const a=armour.get(e);
  if(!a)return resolve(fn,obj,e,args,i);
  const own=args[i+1]===undefined||args[i+1]===true;
  // Support fire can help to finish an exposed target but never spends the
  // player's counter or chains nested splash damage into more breaks.
  if(!own){
   if((e.marked>0||e.frozen>0)&&n<e.max*.01)args[i]=n*12;
   return resolve(fn,obj,e,args,i);
  }
  arm();
  const dt=elapsed-a.time;
  if(dt>=0&&dt<.08)return resolve(fn,obj,e,args,i); // one beat per volley
  const count=(dt>=0&&dt<=1.75?a.hits:0)+1;
  const counter=until>=elapsed,strong=e===boss||e.dem!=null||e.meteor64;
  const exposed=e.marked>0||e.frozen>0||over>0;
  // Inject damage via the original pipeline. A concealed boss, an airborne
  // target, armour plates and invulnerability still use their native rules.
  let power=0;
  if(counter)power=strong?.19:.85;
  else if(count>=3)power=strong?(exposed?.076:.042):(exposed?.51:.30);
  const before=e.hp;
  // Armour break uses a fraction of target HP. Apply PvE attack tuning only to
  // that fraction, since the underlying strike already uses party attack.
  const rate=party[active]?.breakRate143??1;
  if(power)args[i]=n+e.max*power*rate*(G.QPressure992?.breakScale()??1)*(counter?1:(G.Q999?.tough?.(e)??1));
  const result=resolve(fn,obj,e,args,i);
  if(e.hp<before){
   a.time=elapsed;
   a.hits=power?0:count;
   if(counter){until=-1;opening=null}
   G.Q82?.strike993?.(counter);
   if(power&&!e.dead&&(counter||elapsed-lastLabel>.48)){
    lastLabel=elapsed;
    const tint=counter?'#9ffce2':exposed?'#ffe198':'#ffb882';
    G.Q4J?.num(e.x,e.y,strong?96:(e.z||0)+70,counter?'PHẢN ĐÒN':'VỠ GIÁP',tint,true);
    if(!G.Q4J?.state.reduce)ring(e.x,e.y,tint,strong?60:32,.24);
   }
  }
  return result;
 }
 hitBoss=function(){return charged(large,this,boss,arguments,0)};
 hitEnemy=function(e){return charged(hit,this,e,arguments,1)};
 G.QHard991=Object.freeze({
  get enabled(){return enabled},
  get counterLeft(){return remaining()},
  get counterDuration(){return seconds},
  get multiplier(){return enabled?factor:1},
  set(value){
   if(typeof value!=='boolean'||running()||mode==='entry69')return false;
   enabled=value;opening=null;until=-1;
   try{G.Q98Save.local.setItem(slot,value?'on':'off')}catch{}
   return true;
  }
 });
})();

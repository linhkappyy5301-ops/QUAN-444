// Shared short status channel. Never open a modal or interrupt the current input.
(()=>{
 'use strict';
 const G=globalThis,seen=new Set();
 function notice(text,seconds=2.5){
  if(mode!=='play'||!text||G.Q59Tap?.active||G.Q80Training?.active||U4.expanded||document.hidden)return false;
  if(document.getElementById('print789')||document.getElementById('wire790')||
    (seconds>=3&&toastTimer>.4))return false;
  toast(text);toastTimer=seconds;return true;
 }
 // Keep objective ownership independent of the hero and transient summons.
 // IDs are local to this run, never account identifiers. AI cannot spend a
 // player's energy or advance an objective just by crossing its radius.
 const roles=['Áp sát','Ghi hình','Khống chế','Đánh nhanh','Yểm trợ','Đánh xa'];
 const leader={slot:'local',controlled:true,get hero(){return active},get role(){return roles[active]},
  get body(){return player},get stats(){return party[active]}};
 const participants=Object.freeze([Object.freeze(leader)]);
 function squad(){
  return [leader,...(G.Q75?.supports(active)||[]).map((hero,i)=>({
   slot:'aid-'+i,hero,role:roles[hero],controlled:false,body:null,stats:party[hero]
  }))];
 }
 function contributor(point,radius,canSee,ground=false,actors=participants){
  for(const actor of actors){
   const p=actor.body;
   if(!actor.controlled||!p||!(actor.stats?.hp>0)||ground&&p.z>=22)continue;
   if(dist(point,p)<=radius&&canSee(p,point))return actor;
  }
  return null;
 }
 function landmark(room){
  if(seen.has(room.id)||room.hot||room.wait||toastTimer>.4||dist(room.point,player)>155||
    !Q76Danger.open(player,room.point))return;
  if(notice(room.tip,3.5))seen.add(room.id);
 }
 // Use only the threats still alive at defeat, not the roster of the next roll.
 function counter(){
  let nearest=Infinity,note;
  for(const e of enemies){
   if(e.dead||e.hp<=0)continue;
   const d=dist(e,player);if(d>=nearest)continue;
   const profile=G.Q80Combat?.profile(e.hem62||e.c80?.id||e.qKind||e.type);
   if(profile?.weak){nearest=d;note=profile}
  }
  return note?note.label+' · '+note.weak:'';
 }
 G.Q80=Object.freeze({notice,landmark,contributor,squad,counter});
})();

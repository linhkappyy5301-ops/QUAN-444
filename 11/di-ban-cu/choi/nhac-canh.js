// Quận 444 · Read the room at the mixer's cadence. No timer or gameplay RNG.
// weather: clear / rain / fog / storm / dawn / tide / wind / heat
// place:   menu / hq / street / b3 / market / port
// action:  calm / combat / boss / critical / meteor / clear (room cleared)
(()=>{
 'use strict';
 const G=globalThis;
 const zones=['street','b3','market','port'];
 // The walkable hub has a different zone order from contract rooms.
 const hubZones=['hq','market','street','port'];
 function weatherOf(room,place,scene){
  // Weather is attached to the current map, not the contract's first stop.
  // A branch may leave the ferry or roof while the offer still advertises it.
  if(place==='b3')return 'clear';
  const local=G.Q81Atlas?.maps?.[room?.theme]?.weather;
  if(local)return local;
  switch(room?.theme){
   case 'phao81':return 'tide';
   case 'mai81':return 'wind';
   case 'lo81':return 'heat';
   case 'cho81':{
    const phase=G.Q81Weather?.current?.()?.phase;
    return phase==='calm'?'rain':'storm';
   }
  }
  const offer=typeof ldContract!=='undefined'&&ldContract;
  const sky=room?.weather||offer?.weather||(!offer?.street81&&offer?.condition)||'';
  if(scene==='bai_taivisao'||/giông|dông|bão|sấm|sét|mưa (lớn|ba đêm)|storm/i.test(sky))return 'storm';
  if(/sương|fog|mist/i.test(sky))return 'fog';
  if(/mưa|rain/i.test(sky))return 'rain';
  if(/nắng|clear/i.test(sky))return 'clear';
  // Match the vista in pho444.js. Its scene() requires both of these globals.
  const vista=room&&typeof stage!=='undefined'?G.Q4Street?.scene?.():undefined;
  if(vista===2||place==='port')return 'dawn';
  if(vista===0)return 'rain';
  return 'clear';
 }
 function actionOf(scene,world){
  const meteor=G.Q64Meteor;
  if(meteor?.active)return 'meteor';
  const b=typeof boss!=='undefined'&&boss;
  const fightingBoss=scene==='boss'||(b?.awake&&!b.dead);
  // Tập chiêu sets the exit flag at spawn and replenishes its training dummies.
  if(!fightingBoss&&world?.clear&&!world.spec?.practice)return 'clear';
  // The mixer already confirms damage. Keep this even in a named song room
  // where the chapter masks the "combat" scene, but never infer it from spawns.
  if(!fightingBoss&&scene!=='combat'&&!G.Q4Music?._M?.inCombat&&!G.Q67Threat?.active)return 'calm';
  const lead=typeof party!=='undefined'&&typeof active!=='undefined'&&party?.[active];
  if(lead?.maxhp>0&&lead.hp<=lead.maxhp*.25)return 'critical';
  if(fightingBoss&&b?.max>0&&b.hp<=b.max*.25&&!b.dead)return 'critical';
  return fightingBoss?'boss':'combat';
 }
 G.Q444MusicScene=function(scene){
  const hub=G.Q444StreetHub;
  if(hub?.active)return {weather:'rain',place:hubZones[hub.position?.zone]||'street',action:'calm'};
  if(!scene||scene==='menu'){
   const island=G.document?.getElementById?.('life72')?.open;
   return {weather:island?'clear':'rain',place:island?'hq':'menu',action:'calm'};
  }
  if(scene==='hq'||scene==='duel'||scene==='story')return {weather:'clear',place:'hq',action:'calm'};
  const world=typeof Q4!=='undefined'?Q4:null,room=world?.spec;
  const zone=room?.zone??world?.zone;
  const atlas=G.Q81Atlas?.maps?.[room?.theme];
  const bank=room?.theme==='kenh'||room?.dem&&room.chapter===2;
  const place=bank?'port':room?.z===1?'b3':atlas?zones[atlas.zone]:
   zones.includes(scene)?scene:zones[zone]||'street';
  return {weather:weatherOf(room,place,scene),place,action:actionOf(scene,world)};
 };
})();

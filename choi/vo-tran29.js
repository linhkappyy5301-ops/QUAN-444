// Ngày thứ 29 · One room, one impact. The chapter owns the decision and its save.
(() => {
 'use strict';
 const G=globalThis, D=document, MODE='burst29', unit=x=>Math.max(0,Math.min(1,x));
 let shot=null;

 function street(expected) {
  if (typeof mode==='undefined'||mode!==expected||!ldAccepted||ldRewarded||!ldContract||
      !player||!(party[active]?.hp>0)||boss||Q4.clear||!Q4.spec||D.hidden||
      (typeof lost72!=='undefined'&&lost72)||(typeof U4!=='undefined'&&U4.expanded)||
      G.Q444StreetHub?.active||G.Q80Training?.active||G.Q59Tap?.active||G.Q76Beat?.training||
      G.Q97Boss?.actor||G.Q64Meteor?.active||D.querySelector('dialog[open]')) return false;
  const c=ldContract, s=Q4.spec, task=G.Q80Director?.state?.task;
  if (c.a5||c.dem||c.do99||c.arena999||c.song!=null||c.special||
      s.z||s.boss||s.dem||s.sg||s.special||s.song!=null||s.practice||s.do99||s.arena999||
      s.route786?.id==='rescue'||task?.person||['aid','guide','evac'].includes(task?.kind)) return false;
  return true;
 }
 const residents=()=>(G.Q444LivingWorld?.state?.npcs||[]).filter(b=>
  b.lw && (b.kind==='lwNPC'||b.kind==='sgnpc') && b.record==null &&
  b.lw.actor?.role!=='explorer' && buildings.includes(b));
 const ordinary=e=>!e.dead && !e.boss && e.dem==null && e.song==null && e.hp>0;
 function ready(){
  return !shot && street('play') && enemies.some(e=>ordinary(e)&&!(e.lwSpawn>0)) && residents().length>0;
 }
 function same(s){
  return street(MODE) && s.owner===player && s.hero===active && s.contract===ldContract &&
   s.room===Q4.spec && s.world===G.Q444LivingWorld?.state && s.serial===s.world.room;
 }

 function impact(s){
  const victims=residents();
  if (!victims.length||!enemies.some(ordinary)) return;
  // Remove only local instances. Keep the actor catalogue, story records and party intact.
  for (const b of victims) {
   s.world.npcs.splice(s.world.npcs.indexOf(b),1);
   buildings.splice(buildings.indexOf(b),1);
   s.world.seen?.delete(b);
   G.Q4DEM?.state?.seen?.delete(b);
   if (typeof U4!=='undefined'){
    if (U4.pathGoal===b && typeof u4Cancel==='function') u4Cancel();
    if (U4.pin===b) U4.pin=null;
   }
   s.echoes.push(b);
  }
  s.result.civilians=s.echoes.length;
  s.result.applied=true;
  // Normal defeat hooks advance room goals and detach infected hosts. Do not touch future waves.
  for (const e of enemies.slice()) if (ordinary(e)){
   hitEnemy(e,Math.max(1,e.hp)*100,false);
   if (e.dead) s.result.monsters++;
  }
  for (let i=projectiles.length-1;i>=0;i--) if (projectiles[i].enemy) projectiles.splice(i,1);
  sound(108,.64,'sawtooth',.045);
 }

 function ring(x,y,r,color,a,w){
  ctx.beginPath();ctx.ellipse(x,y,r,r*.59,0,0,2*Math.PI);
  ctx.globalAlpha=unit(a);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
 }
 function paint(s,t,f){
  const [px,y]=pr(player.x,player.y,player.z||0), side=px>VW*.5?-1:1;
  const x=px+(active===0?0:side*62);
  const heat=unit(f/.53)*unit((1-f)/.4), wave=unit((f-.53)/.4);
  // Reuse the standing/attack rigs and equipped skins. A render-only stand-in keeps
  // Duy separate from the controlled hero, even when Linh or Dũng leads the party.
  const person=drawPerson;
  try {
   drawPerson=function(i,o,...args){if(i>2||(o===player&&i!==0))return person.call(this,i,o,...args)};
   draw(t);
  } finally {drawPerson=person}
  ctx.save();
  try{
   ctx.fillStyle='rgba(2,12,14,'+.68*heat+')';ctx.fillRect(0,0,VW,VH);
   const beast=(f>=.36&&f<.9)||(active===0&&over>0);
   const fighting=beast&&!s.quiet&&f<.69;
   const pose=beast?(fighting?'duy-attack':'duy-idle'):'human-idle';
   // Place the two witnesses on the back plane. Preserve the actual leader on the street.
   for (const i of [1,2]){
    if(i===active)continue;
    const dir=(active===1||active===2)?side:(i===1?-1:1);
    const at=[Math.max(32,Math.min(VW-32,x+dir*68)),y-(active>2?65:27)];
    const ally=s.witnesses[i-1], idle=i===1?'dung-new':'linh-new';
    ally.face=-dir;
    actor57(i,ally,t,at,idle,q444SpriteH(idle),false,.83*unit(Math.min(f,1-f)*9),false,true);
   }
   if(!s.quiet){
    if(f<.53){
     for(let k=0;k<3;k++){
      const a=(f*1.7+k/3)%1;
      ring(x,y,20+125*(1-a)**2,'#83ffbb',a*heat,1+a*2);
     }
    }else{
     const radius=Math.hypot(VW,VH)*wave;
     ring(x,y,18+radius,'#bd4938',1-wave,14-10*wave);
     ring(x,y,19+radius*.86,'#d7ffe1',1-wave,2);
    }
    for(const b of s.echoes){
     const [u,v]=pr(b.x,b.y);
     ctx.globalAlpha=1-wave;ctx.fillStyle='#b1ffdd';ctx.fillRect(u-1,v-37,2,34*(1-wave));
    }
   }
   ctx.globalAlpha=1;
   const shadow=ctx.createRadialGradient(x,y-35,5,x,y-35,86);
   shadow.addColorStop(0,beast?'#b72b1e99':'#49ffc86b');shadow.addColorStop(1,'transparent');
   ctx.fillStyle=shadow;ctx.fillRect(x-86,y-121,172,172);
   // actor57 animates a non-leader's strike over the first .41s of a support pose.
   // Use that clock on the stand-in only, never invoking support() or its cooldown.
   s.body.max=fighting ? 1 : 0;
   s.body.t=.41*unit((f-.36)/.33);
   actor57(0,s.body,t,[x,y],pose,q444SpriteH(pose),false,1,false,!fighting);
  }finally{ctx.restore()}
 }

 function stop(s){
  if (shot!==s) return;
  shot=null;
  clearTimeout(s.timer);
  cancelAnimationFrame(s.raf);
  if (mode===MODE) mode='play';
  s.finish?.(s.result);
 }
 function frame(s,ms){
  if (shot!==s) return;
  try{
   if(!same(s)) return stop(s);
   const f=unit((ms-s.start)/(s.quiet?1100:2250));
   if(f>=.53&&!s.result.applied){
    impact(s);
    if(!s.result.applied) return stop(s);
   }
   paint(s,(s.quiet?s.start:ms)/1000,f);
   if(f>=1) return stop(s);
   s.raf=requestAnimationFrame(t=>frame(s,t));
  }catch(error){
   stop(s);
   console.error('Quận 444 · Vỡ trận',error);
  }
 }
 function begin(onFinish){
  if (!ready()) return false;
  const world=G.Q444LivingWorld.state;
  const standIn=()=>({x:player.x,y:player.y,z:0,vx:0,vy:0,face:player.face||1,ground:true});
  const s=shot={owner:player,hero:active,contract:ldContract,room:Q4.spec,world,serial:world.room,
   echoes:[],body:standIn(),witnesses:[standIn(),standIn()],
   start:performance.now(),quiet:G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches||
    D.body?.classList.contains('ui57-still'),
   finish:onFinish,result:{applied:false,civilians:0,monsters:0}};
  mode=MODE;
  s.timer=setTimeout(()=>stop(s),5000);
  clearKeys();G.Q444LivingWorld.cancelAttack?.();
  if(typeof joyReset==='function') joyReset();
  sound(175,.55,'triangle',.068);
  s.raf=requestAnimationFrame(t=>frame(s,t));
  return true;
 }
 // No dependence on update(), future frames or a manual unpause for cleanup.
 const cancel=()=>{if(shot)stop(shot)};
 for(const event of ['blur','pagehide']) G.addEventListener(event,cancel);
 D.addEventListener('visibilitychange',()=>{if(D.hidden)cancel()});
 canvas.addEventListener('contextlost',cancel);
 Q4.onEnter.push(cancel);
 for(const event of ['keydown','pointerdown','click']) G.addEventListener(event,e=>{
  if(!shot)return;
  e.preventDefault();e.stopImmediatePropagation();
 },true);
 G.Q29Burst={ready,begin,get active(){return !!shot},get civilians(){return ready()?residents().length:0}};
})();

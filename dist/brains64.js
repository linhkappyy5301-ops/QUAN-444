// QUẬN 444 · Enemy coordination. Decisions run on the combat clock, including hit stop.
// No input polling, extra damage sources, persistent memory or new spawns.
(()=>{
 'use strict';
 const ranks=LD_RANKS.map((rank,i)=>Object.freeze({
  rank, recovery:.06+.02*i, lead:.12+.033*i, flank:.32+.026*i, think:.24-.019*i
 }));
 const basic=new Set(['crawler','fly','bat','pounce','spit']);
 const frontier=new Set(['sniper','jammer','tank','pounce']);
 const shooters=new Set(['tru-dien','hu-tieu','lu-ga','kem-dao','nuoc-sam']);
 const excluded=e=>e.dead||e.infected64||e.meteor64;
 const stopped=e=>e.stun>0||e.frozen>0||e.lwSpawn>0;
 const walking=e=>!e.qWarn&&(e.qAI?e.qState==='idle':e.st==='move'||e.st==='track');
 const hem=e=>globalThis.Q62Hem?.byId[e.hem62];
 const known=e=>!excluded(e)&&(e.dem!=null||hem(e)||(e.qAI?frontier.has(e.qAI):basic.has(e.type)));
 const ranged=e=>e.qAI?e.qAI==='sniper'||e.qAI==='jammer':
  e.type==='fly'||e.type==='spit'||shooters.has(e.hem62);
 const range=e=>e.dem!=null?360:e.qAI?365:e.hem62?352:
  e.type==='spit'?440:e.type==='pounce'?460:e.type==='bat'?480:286;
 let memory,stage;
 function reset(){
  memory=new WeakMap();
  stage={next:0,serial:0,awake:0};
 }
 reset();
 Q4.onEnter.push(reset);

 // Only observations in uninterrupted line of sight count. A pair of aligned
 // dashes leaves a short-lived expectation. Changing direction fools the pack.
 function observe(m,p,dt){
  const dash=p.dash>0;
  if(dash&&!m.dash){
   const x=p.dx||0,y=p.dy||0;
   m.repeat=m.recent>0&&m.dx*x+m.dy*y>.86;
   m.dx=x;m.dy=y;m.recent=2.3;
  }
  m.dash=dash;
  m.recent=Math.max(0,m.recent-dt);
  if(!m.recent)m.repeat=false;
  if(atkCD>m.cooldown+.08){
   m.swings=m.lastHit>0?Math.min(3,m.swings+1):1;
   m.lastHit=.92;
  }
  m.cooldown=atkCD;
  m.lastHit=Math.max(0,m.lastHit-dt);
  if(!m.lastHit)m.swings=0;

  // Filter actual displacement. Ignore warps, impact motion and single dashes.
  const dx=p.x-m.x,dy=p.y-m.y,speed=Math.hypot(dx,dy)/dt;
  const k=1-Math.exp(-dt*7),sample=!dash&&speed<185?1/dt:0;
  m.vx+=(dx*sample-m.vx)*k;m.vy+=(dy*sample-m.vy)*k;
  m.x=p.x;m.y=p.y;m.time+=dt;
 }
 function see(e,dt,profile){
  let m=memory.get(e);
  if(!m){
   m={id:stage.serial++,x:player.x,y:player.y,time:0,vx:0,vy:0,dx:0,dy:0,
    dash:false,recent:0,repeat:false,cooldown:atkCD,lastHit:0,swings:0,
    role:ranged(e)?'support':'point',side:0};
   memory.set(e,m);stage.next=0;
  }
  m.profile=profile;
  observe(m,player,dt);
  return m;
 }
 function prediction(m){
  const bonus=m.repeat?Math.min(1,m.recent)*32:0;
  const x=m.vx*m.profile.lead+m.dx*bonus,y=m.vy*m.profile.lead+m.dy*bonus;
  const k=Math.min(1,48/(Math.hypot(x,y)||1));
  return {x:x*k,y:y*k};
 }
 // Nearest melee holds centre. The other two lanes alternate around it.
 // One lane assignment per decision, no pairwise neighbour searches.
 function formation(){
  let nearest=null,best=Infinity;
  for(const e of enemies){
   const m=memory.get(e);
   if(!m||ranged(e)||e.dem!=null||e.type==='bat')continue;
   const d=dist(e,player)-(m.role==='point'?12:0);
   if(d<best){nearest=e;best=d}
  }
  let left=1,right=1;
  for(const e of enemies){
   const m=memory.get(e);
   if(!m)continue;
   if(e.dem!=null||e.type==='bat'){m.role='special';continue}
   if(ranged(e)){m.role='support';m.side=right;right=-right;continue}
   if(e===nearest){m.role='point';m.side=0;continue}
   m.side=left;left=-left;m.role=m.side>0?'left':'right';
  }
 }
 // Small lateral steps complement the normal AI's forward motion. The profile
 // limits extra transverse speed to 32–48% (at most ~11% faster diagonally).
 function position(e,m,dt){
  if(e.type==='bat'||e.dem!=null)return;
  const d=dist(e,player);
  if(d<2)return;
  const x=(player.x-e.x)/d,y=(player.y-e.y)/d;
  const cfg=hem(e),repeat=m.swings>=3;
  let lateral=0,back=0;
  if(m.role==='support'){
   const near=cfg?cfg.reach*.50:e.type==='fly'?79:120;
   const ready=e.qAI?e.qNext-areaTime:e.type==='fly'?e.atk:e.cool;
   // A short withdrawal between shots leaves time to close for melee.
   if(d<near&&ready>.38&&e.type!=='spit'&&!e.qAI)back=repeat?42:29;
   if(d<range(e)*.81&&ready>.22&&e.type!=='spit')lateral=m.side*(repeat?26:17);
   if(e.type==='spit'&&d>=165&&d<=260)e.spin=m.side;
  }else{
   const speed=cfg?.speed||(e.qAI==='tank'?50:e.type==='pounce'?105:92)*ldDifficulty();
   const lead=prediction(m);
   const side=m.side||(repeat?(m.id%2?1:-1):0);
   const gain=clamp((d-41)/54,0,1);
   const turn=side*m.profile.flank+(x*lead.y-y*lead.x)/Math.max(72,d);
   lateral=clamp(turn,-.5,.5)*speed*gain;
  }
  if(!lateral&&!back)return;
  const vx=-y*lateral-x*back,vy=x*lateral-y*back;
  const r=e.ai||e.qAI?15:16,ox=e.x,oy=e.y;
  if(!clearAt(ox+vx*.15,oy+vy*.15,r))return;
  moveO(e,vx*dt,vy*dt,r);
  if(cfg)e.step+=Math.hypot(e.x-ox,e.y-oy);
 }
 function recovery(e,extra){
  if(e.qAI){
   if(e.qNext>areaTime)e.qNext-=extra;
   return;
  }
  if(e.atk>0)e.atk=Math.max(0,e.atk-extra);
  if(e.cool>0)e.cool=Math.max(0,e.cool-extra);
  if(e.qSpecialAt>areaTime)e.qSpecialAt-=extra;
 }
 const baseRecovery=q4Recovery;
 q4Recovery=function(dt,c){
  baseRecovery.apply(this,arguments);
  if(!(dt>0)||!player||Q4.spec?.practice||globalThis.Q59Tap?.active)return;
  const profile=ranks[LD_RANKS.indexOf(ldContract?.rank)];
  if(!profile)return;
  const extra=dt*profile.recovery;
  stage.next-=dt;
  for(const e of enemies){
   if(!known(e)||stopped(e)||dist(e,player)>range(e)||!visible(e,player)){
    if(memory.delete(e))stage.next=0;
    continue;
   }
   see(e,dt,profile);
  }
  if(stage.next<=0){formation();stage.next=profile.think}
  for(const e of enemies){
   const m=memory.get(e);
   if(!m||!walking(e))continue;
   if(m.time>.65)recovery(e,e.dem!=null?extra*.5:extra);
   if(m.time>.18)position(e,m,dt);
  }
  // Only idle space between boss patterns. Preserve intros, dashes, guard,
  // explicit rest animations and every authored telegraph.
  if(!boss?.awake||excluded(boss)||stopped(boss)||boss.dash||boss.jump)return;
  stage.awake+=dt;
  if(stage.awake<2)return;
  if(boss.action==='idle')boss.timer-=extra*.6;
  else if(boss.action==='song'&&boss.st==='idle'&&boss.i>=0)boss.t-=extra*.6;
 };

 // Use precisely the same aim point for warning and release. Hem attacks lock
 // once on entry, while the older attacks track until their own cutoff.
 const baseAI=q4AI;
 q4AI=function(e,p,dt){
  const m=memory.get(e);
  if(!m||excluded(e)||stopped(e)||m.time<.18||e.dem!=null||
     Q4.spec?.practice||globalThis.Q59Tap?.active)return baseAI.apply(this,arguments);
  const cfg=hem(e),spit=e.type==='spit',leap=e.type==='pounce';
  const cast=cfg&&cfg.reach>=120&&e.hem62!=='trieu-cuong'&&e.st==='move'&&e.cool<=dt&&dist(e,p)<=cfg.reach;
  const tracking=spit&&e.st==='aim'&&e.t-dt>.2||leap&&e.st==='crouch'&&e.t-dt>.18;
  if(cast||tracking){
   const off=prediction(m),target={x:p.x+off.x,y:p.y+off.y};
   if((!cfg||dist(e,target)<=cfg.reach)&&clearAt(target.x,target.y,14)&&visible(e,p)&&visible(e,target)){
    return baseAI.call(this,e,target,dt);
   }
  }
  return baseAI.apply(this,arguments);
 };
 globalThis.Q64Brains=Object.freeze({
  ranks:Object.freeze(ranks),
  inspect(e){
   const m=memory.get(e);
   return m?{role:m.role,side:m.side,time:m.time,repeat:m.repeat,swings:m.swings,lead:prediction(m)}:null;
  }
 });
})();

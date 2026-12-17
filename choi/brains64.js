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
 let memory,stage,pursuit;
 function reset(){
  memory=new WeakMap();
  pursuit=new WeakMap();
  stage={next:0,serial:0,awake:0,cooldown:0,shots:0,alert:0,sidestep:0,rest:0};
 }
 // Idle monsters regroup around cover instead of waiting outside their
 // aggro radius. Reuse tap-to-walk's collision grid and stagger route refreshes.
 // Reaching line of sight hands movement back to the authored combat state.
 function closeIn(e,dt,c,d){
  if(!walking(e)||e.dem!=null||d<36)return;
  let route=pursuit.get(e),goal=player;
  if(!visible(e,player)||!u4LineClear(e,player)){
   if(!route||areaTime>=route.at){
    route={points:u4FindPath(e,player)||[],at:areaTime+.65+(e.phase%4)*.08};
    pursuit.set(e,route);
   }
   while(route.points.length&&dist(e,route.points[0])<10)route.points.shift();
   goal=route.points[0];
   if(!goal)return;
  }
  const dx=goal.x-e.x,dy=goal.y-e.y,len=Math.hypot(dx,dy)||1;
  const step=Math.min(len,dt*(123+10*c.tier));
  moveO(e,dx*step/len,dy*step/len,16);
  e.march68=true;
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
 // Advance in formation, then drop the bonus at melee range. This routine
 // runs only while walking with clear sight, never during a tell or lunge.
 function position(e,m,dt,advance,press){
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
   if(d<range(e)*.81&&ready>.22&&e.type!=='spit')lateral=m.side*(press?46:repeat?26:17);
   if(e.type==='spit'&&d>=165&&d<=260)e.spin=m.side;
  }else{
   const speed=cfg?.speed||(e.qAI==='tank'?50:e.type==='pounce'?105:92)*ldDifficulty();
   const lead=prediction(m);
   const side=m.side||(repeat?(m.id%2?1:-1):0);
   const gain=clamp((d-41)/54,0,1);
   // Point closes on the shooter. Flanks cut across their observed path.
   const cross=x*m.vy-y*m.vx;
   const turn=side*m.profile.flank+(x*lead.y-y*lead.x)/Math.max(72,d);
   lateral=(clamp(turn,-.5,.5)*speed+(press?clamp(cross*.58,-58,58):0))*gain;
   back=-(31+speed*advance+(press?(m.role==='point'?67:46):0))*gain;
  }
  // Slip across the line of fire once per volley, at walking speed.
  // The next shot can connect, and corners still prevent the sidestep.
  if(stage.sidestep>0&&d>112&&d<320){
   lateral=(m.side||(m.id%2?1:-1))*162;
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
  // The attack clock rises only on release, never on an empty camera click
  // or a cancelled windup. A visible second shot alerts the whole pack.
  const fired=active!==0&&atkCD>stage.cooldown+.08;
  stage.cooldown=atkCD;
  stage.alert=Math.max(0,stage.alert-dt);
  if(!stage.alert||active===0)stage.shots=0;
  let witnessed=false;
  stage.next-=dt;
  for(const e of enemies){
   e.march68=false;
   if(!known(e)||stopped(e)){
    if(memory.delete(e))stage.next=0;
    continue;
   }
   const d=dist(e,player);
   if(fired&&d>=95&&d<=450&&e.dem==null&&visible(e,player))witnessed=true;
   if(d>range(e)||!visible(e,player)){
    if(memory.delete(e))stage.next=0;
    closeIn(e,dt,c,d);
    continue;
   }
   see(e,dt,profile);
  }
  if(witnessed){stage.shots=Math.min(2,stage.shots+1);stage.alert=1.8}
  const press=stage.shots===2;
  stage.rest=Math.max(0,stage.rest-dt);
  stage.sidestep=Math.max(0,stage.sidestep-dt);
  if(witnessed&&!stage.rest){stage.sidestep=.27;stage.rest=2.05}
  const extra=dt*(profile.recovery+.09)*c.tempo;
  if(stage.next<=0){formation();stage.next=profile.think/c.tempo}
  for(const e of enemies){
   const m=memory.get(e);
   if(!m||!walking(e))continue;
   if(m.time>.65)recovery(e,e.dem!=null?extra*.5:press?extra+dt*.35:extra);
   if(m.time>(stage.sidestep>0?0:.18))position(e,m,dt,c.advance,press);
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
  // One clear lane, chosen at cast time. No knowledge of the player's input.
  get alert(){return stage.shots===2},
  intercept(){
   if(stage.shots<2||active===0)return null;
   let source=null,best=78;
   for(const e of enemies){
    const d=dist(e,player);
    if(d<=best||d>450||!known(e)||stopped(e)||!walking(e)||e.dem!=null||!visible(e,player))continue;
    source=e;best=d;
   }
   if(!source)return null;
   const off=memory.has(source)?prediction(memory.get(source)):{x:0,y:0};
   const a=Math.atan2(player.y+off.y-source.y,player.x+off.x-source.x);
   return {source,a,L:best+110};
  },
  inspect(e){
   const m=memory.get(e);
   return m?{role:m.role,side:m.side,time:m.time,repeat:m.repeat,swings:m.swings,lead:prediction(m)}:null;
  }
 });
})();

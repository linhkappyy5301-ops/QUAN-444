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
 const walking=e=>!e.c80?.hold&&!e.qWarn&&(e.qAI?e.qState==='idle':e.st==='move'||e.st==='track');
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
  stage={next:0,serial:0,awake:0,cooldown:0,shots:0,alert:0,sidestep:0,rest:0,
   trail:null,regroup:0};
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
 // Two consecutive bends of similar curvature require four visible releases.
 // The signed radius preserves which side the player is circling around.
 function readBend(t,next){
  const bend=Math.atan2(t.ux*next.uy-t.uy*next.ux,t.ux*next.ux+t.uy*next.uy);
  if(Math.abs(bend)<=.14)return;
  const radius=(t.len+next.len)/(4*Math.sin(bend/2));
  if(Math.abs(radius)<115||Math.abs(radius)>340)return;
  next.radius=radius;
  if(t.radius&&Math.abs(t.radius/radius-1)<.28&&Math.abs(t.speed/next.speed-1)<.25)
   next.heading=Math.atan2(next.uy,next.ux)+bend/2;
 }
 // Three releases across two long, aligned strides reveal a retreat.
 // Measure world movement between shots, never held keys or the aim vector.
 function readRetreat(dt,seen,shot){
  stage.regroup=Math.max(0,stage.regroup-dt);
  const p=player,t=stage.trail;
  if(!seen||p.dash>0||ldContract.a5==='tut'||Q4.spec.boss||Q4.spec.dem||
     globalThis.Q64Meteor?.active){stage.trail=null;return}
  if(t){
   // Recovery precedes movement. Use the previous step when hit stop starts.
   const step=dist(p,t),dx=p.x-t.x,dy=p.y-t.y,span=t.dt;
   t.age+=span;t.x=p.x;t.y=p.y;t.dt=dt;
   t.pause=step<25*span?t.pause+span:0;
   if(t.hero!==active||t.age>1.45||t.pause>.26||step>340*span||
      (t.len&&step>25*span&&dx*t.ux+dy*t.uy<step*.55))stage.trail=null;
  }
  if(!shot)return;
  const next={hero:active,x:p.x,y:p.y,fromX:p.x,fromY:p.y,age:0,pause:0,dt};
  if(stage.trail){
   const dx=p.x-t.fromX,dy=p.y-t.fromY,len=Math.hypot(dx,dy);
   if(len>=34&&len>=t.age*58){
    next.len=len;next.ux=dx/len;next.uy=dy/len;
    if(t.len&&t.len+len>=86&&t.ux*next.ux+t.uy*next.uy>.78){
     next.speed=clamp(len/t.age,66,210);
     readBend(t,next);
    }
   }
  }
  stage.trail=next;
 }
 // Match the rank-scaled windup of the red line in route67.
 const windup=()=>.96-.015*LD_RANKS.indexOf(ldContract.rank);
 function crossing(){
  const t=stage.trail;
  if(!t?.speed||t.hero!==active||player.dash>0)return null;
  const lead=t.speed*windup();
  const goal={x:player.x+t.ux*lead,y:player.y+t.uy*lead};
  return u4LineClear(player,goal)?goal:null;
 }
 // Project one chord of the observed orbit. The centre must be near a
 // visible monster, so curving down an empty street is no extra signal.
 function orbitCrossing(){
  const t=stage.trail;
  if(t?.heading==null||t.hero!==active||player.dash>0||t.age>.72)return null;
  const omega=t.speed/t.radius,heading=t.heading+omega*t.age;
  const center={x:player.x-Math.sin(heading)*t.radius,y:player.y+Math.cos(heading)*t.radius};
  const angle=heading+omega*windup();
  const goal={x:center.x+Math.sin(angle)*t.radius,y:center.y-Math.cos(angle)*t.radius};
  if(!u4LineClear(player,goal))return null;
  return enemies.some(e=>known(e)&&!stopped(e)&&e.dem==null&&dist(e,center)<Math.abs(t.radius)*.65&&
   visible(e,player))?goal:null;
 }
 // Just one walker cuts ahead. Its partner keeps chasing normally. The
 // walker spends its existing movement budget and can be baited off course.
 function pinch(){
  const goal=crossing();
  if(!goal)return;
  let pack=0,runner,best=Infinity;
  for(const e of enemies){
   const m=memory.get(e);
   if(!m||!walking(e)||e.dem!=null)continue;
   pack++;
   if(ranged(e)||e.type==='bat'||dist(e,player)<88)continue;
   const cost=dist(e,goal)+(m.role==='point'?80:0);
   if(cost<best&&u4LineClear(e,goal)){runner=e;best=cost}
  }
  if(pack<2||!runner)return;
  memory.get(runner).cut={...goal,until:areaTime+.82};
  stage.regroup=2.7;
  globalThis.Q4J?.num(runner.x,runner.y,85,'ĐÓN ĐẦU','#ffbc64');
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
  let vx=-y*lateral-x*back,vy=x*lateral-y*back;
  if(m.cut&&m.cut.until>areaTime&&d>58){
   const len=dist(e,m.cut);
   if(len>8){
    const gain=Math.min(132,Math.hypot(vx,vy),len/dt)/len;
    vx=(m.cut.x-e.x)*gain;vy=(m.cut.y-e.y)*gain;
   }
  }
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
  globalThis.Q80Combat?.step(dt);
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
  let witnessed=false,seen=false;
  const watch=active===1||active===2;
  stage.next-=dt;
  for(const e of enemies){
   e.march68=false;
   if(!known(e)||stopped(e)||e.c80?.hold){
    if(memory.delete(e))stage.next=0;
    continue;
   }
   const d=dist(e,player);
   const inRange=d<=range(e);
   const spot=(fired||watch&&stage.trail)&&d>=95&&d<=450&&e.dem==null;
   const sight=(inRange||spot)&&visible(e,player);
   if(spot&&sight){if(fired)witnessed=true;if(watch)seen=true}
   if(!inRange||!sight){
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
  readRetreat(dt,seen,witnessed);
  if(witnessed&&!stage.regroup)pinch();
  for(const e of enemies){
   const m=memory.get(e);
   if(m?.cut&&(m.cut.until<=areaTime||!walking(e)))m.cut=null;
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
  // A hard interrupt retires the telegraphed move. Ordinary hit stop only
  // pauses its combat clock, so the marker cannot outrun the attack.
  if(!e.hem62&&e.dem==null&&!e.qAI&&basic.has(e.type)&&(e.frozen>0||e.stun>.18)){
   if(e.st==='warn'||e.st==='dive'||e.st==='aim'||e.st==='leap'||e.st==='crouch'){
    e.st='move';e.cool=.75;e.hitDone=true;e.t=0;
    if(e.type==='pounce')e.z=0;
   }
   return true;
  }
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
   const orbit=orbitCrossing(),goal=orbit||crossing();
   let source=null,best=78,lane=null,clearance=48;
   for(const e of enemies){
    const d=dist(e,player);
    if(d<=(goal?78:best)||d>450||!known(e)||stopped(e)||!walking(e)||e.dem!=null||!visible(e,player))continue;
    if(d>best){source=e;best=d}
    // The existing line reaches 28 + 9 units to either side. A new crossfire
    // must leave room to brake. Choose a second monster and the widest gap.
    if(!goal||memory.get(e)?.cut)continue;
    const x=goal.x-e.x,y=goal.y-e.y,len=Math.hypot(x,y);
    if(len<60)continue;
    const gap=Math.abs(x*(player.y-e.y)-y*(player.x-e.x))/len;
    if(gap>clearance&&visible(e,goal)){
     lane={source:e,a:Math.atan2(y,x),L:len+52};
     clearance=gap;
    }
   }
   if(lane){
    if(orbit)globalThis.Q4J?.num(lane.source.x,lane.source.y,85,'CẮT VÒNG','#ffbc64');
    return lane;
   }
   if(!source)return null;
   const off=memory.has(source)?prediction(memory.get(source)):{x:0,y:0};
   const a=Math.atan2(player.y+off.y-source.y,player.x+off.x-source.x);
   return {source,a,L:best+110};
  },
  inspect(e){
   const m=memory.get(e);
   return m?{role:m.role,side:m.side,time:m.time,repeat:m.repeat,swings:m.swings,
    lead:prediction(m),cut:m.cut?{...m.cut}:null}:null;
  }
 });
})();

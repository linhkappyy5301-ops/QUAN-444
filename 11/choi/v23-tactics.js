// QUẬN 444 • Keep one simulation clock. Every new hit uses the original Q4B
// ground marker, obstruction, freeze, owner death and invulnerability rules.
(()=>{
 'use strict';
 const G=globalThis,{abs,min,max,sin,cos,atan2,hypot,PI}=Math;
 if(G.Q23Tactics||!G.Q4B)return;
 const aim=(a,b)=>atan2(b.y-a.y,b.x-a.x);
 const unit=x=>min(1,max(0,x));
 const blocked=e=>e.dead||e.hide||e.frozen>0||e.stun>.18||e.lwSpawn>0;
 const sign=a=>IX*cos(a)+IY*sin(a)<0?-1:1;
 const mark=(state,kind,progress,angle,phase)=>({state,kind,progress:unit(progress),angle,direction:sign(angle),phase:phase||1});
 let brain,clock,tactical,track,team;
 function reset(){
  brain=new WeakMap();clock=0;tactical=false;
  track={x:null,y:null,vx:0,vy:0,foot:0,away:0,dash:false,turn:0,side:1};
  team={next:1.02,cross:0,leader:null,wing:null,side:-1};
 }
 reset();Q4.onEnter.push(reset);
 function memory(b){
  let m=brain.get(b);
  if(!m){
   m={turn:0,side:1,wall:0,move:0,last:'',
      action:null,step:null,cast:null,path:null,seek:0};
   brain.set(b,m);
  }
  return m
 }
 function observe(dt){
  const p=player,o=track;
  const dx=p.x-(o.x??p.x),dy=p.y-(o.y??p.y),d=hypot(dx,dy),k=min(.4,dt*10);
  o.x=p.x;o.y=p.y;
  if(d>70){o.vx=o.vy=0;o.foot=0;return}
  const u=1/max(dt,d/235); // Don't extrapolate through an entire dash.
  o.vx+=(dx*u-o.vx)*k;o.vy+=(dy*u-o.vy)*k;
  o.foot=d<28*dt?min(3,o.foot+dt):0;
  if(boss&&!boss.dead&&boss.awake){
   const a=aim(boss,p),forward=o.vx*cos(a)+o.vy*sin(a),turn=o.vy*cos(a)-o.vx*sin(a);
   o.away=clamp(o.away+(forward>44?dt:-dt*1.6),0,2);
   if(p.dash>0&&!o.dash&&abs(turn)>16&&visible(boss,p)){
    const side=Math.sign(turn);
    o.turn=side===o.side?min(3,o.turn+1):1;o.side=side
   }
  }
  o.dash=p.dash>0;
 }
 // Aim only at an observed stride, then lock the marker. Reversing course or
 // stepping behind a wall beats it. A second same-side dash teaches the boss.
 function lead(b,p,seconds=.18){
  const v=track;if(!tactical||p!==player||!visible(b,p))return p;
  const dt=min(seconds+(v.turn>=2?.055:0),65/max(1,hypot(v.vx,v.vy)),dist(b,p)*.46/max(1,hypot(v.vx,v.vy)));
  const target={x:p.x+v.vx*dt,y:p.y+v.vy*dt};
  return clearAt(target.x,target.y,16)&&visible(b,target)?target:p
 }
 // Only animate movement that really occurred. A rush is a finite segment
 // along the locked vector, stopping at the first wall with no second hit.
 function drive(b,m,a,length,time){
  if(length<1)return;
  m.step={a,left:length,v:length/time};
 }
 function lunge(b,m,dt){
  const s=m.step;if(!s)return;
  if(blocked(b)){m.step=null;return}
  let d=min(s.left,s.v*dt),r=b===boss?26:15;
  while(d>1e-5){
   const n=min(5,d),x=b.x+cos(s.a)*n,y=b.y+sin(s.a)*n;
   if(!clearAt(x,y,r)){m.step=null;break}
   b.x=x;b.y=y;d-=n;s.left-=n;
  }
  if(s.left<.001)m.step=null
 }
 function stepToward(b,m,p,dt,speed,near,side=0){
  if(m.step||blocked(b)||b.stun>0)return;
  const d=dist(b,p);if(d<.1){moveO(b,m.side*max(1,dt*speed),0,20);return}
  let a=aim(b,p);
  // Replan at most twice a second when a solid stall blocks a boss.
  if(d>122&&!visible(b,p)&&typeof u4FindPath==='function'){
   if(m.seek<=clock){m.path=u4FindPath(b,p)||[];m.seek=clock+.58}
   while(m.path?.length&&dist(b,m.path[0])<15)m.path.shift();
   if(m.path?.length){a=aim(b,m.path[0]);near=0;side=0}
  }
  const range=clamp((d-near)/64,-.58,1),v=dt*speed*min(1,1/max(.1,hypot(range,side)));
  const x=b.x,y=b.y,r=clearAt(x,y,26)?26:18;
  moveO(b,v*(cos(a)*range-sin(a)*side),v*(sin(a)*range+cos(a)*side),r);
  if(abs(x-b.x)+abs(y-b.y)<.01&&abs(d-near)>38){
   if(clock>=m.wall){m.wall=clock+.5;m.side*=-1}
   moveO(b,-sin(a)*v*m.side,cos(a)*v*m.side,r);
  }
  m.move=clock+.08;
 }
 function annotate(e,m,kind,a,wind,impact=.2,rest=.34){
  m.action={kind,a,start:clock,wind,impact,rest}
 }
 function shoot(b,kind,f){
  const a=f.a??aim(b,f.x!=null?f:player);
  const m=memory(b),end=(f.delay||0)+f.t;
  const fx=G.Q4B.strike({source:b,x:b.x,y:b.y,col:'#ef7243',...f,kind23:kind});
  if(!f.delay||end<(m.cast?.t||0))m.cast=fx;
  return fx
 }
 function pose(e){
  if(!e||!tactical||blocked(e)||!player)return null;
  const m=brain.get(e),phase=e===boss&&e.phase===2?2:1;
  const c=e.c80;
  if(e!==boss){
   if(c?.phase==='warn81'||c?.phase==='strike81'){
    const id=c.id,k=id==='dieu81'?'pounce':['cau81','neo81','hut81','loa81'].includes(id)?'beam':
     ['xi81','sac81','ren81','luoi81'].includes(id)?'stomp':'sweep';
    return mark(c.phase==='warn81'?'wind':'strike',k,1-c.time/max(.001,c.total),c.face??aim(e,player),phase)
   }
   if(e.qWarn)return mark('wind',e.qWarn.ranged?'beam':'sweep',1-e.qWarn.left/.65,aim(e,e.qWarn),phase);
   if(e.qAI&&e.qState!=='idle'){
    const w=e.qState,durations={crouch:.66,aim:.85,leap:.55,guard:.95,slam:.45,cast:.9};
    const k=w==='aim'||w==='cast'?'beam':w==='slam'||w==='guard'?'stomp':'pounce';
    if(durations[w])return mark(w==='leap'?'strike':'wind',k,1-e.qTime/durations[w],e.qTarget?aim(e,e.qTarget):aim(e,player),phase)
   }
  }
  if(e===boss){
   if(e.dash||e.ferry?.dash){
    const d=e.dash||e.ferry.dash;
    return mark('strike','ram',d.t!=null?1-d.t/.85:.5,d.a??atan2(d.uy,d.ux),phase)
   }
   if(e.action==='warn')return mark('wind','stomp',1-e.timer/.85,e.aim76??aim(e,player),phase);
  }
  let w=null;
  if(e===boss){
   for(const f of G.Q4B.fx){
    if(f.delay>0||f.shape==='none'||(f.source||f.caster||f.stick)!==e)continue;
    if(f.hot&&f.released23!=null){
     const age=clock-f.released23;
     if(age<.2){
      const kind=f.kind23||(f.shape==='line'?f.beam||f.va?'beam':'ram':f.shape==='fan'?'sweep':'stomp');
      return mark('strike',kind,age/.2,f.a??(dist(e,f)>5?aim(e,f):aim(e,player)),phase)
     }
     continue;
    }
    if(f.done)continue;
    if(!w||f.t<w.t)w=f
   }
  }else if(m?.cast&&!m.cast.done)w=m.cast;
  if(w){
   const k=w.kind23||(w.shape==='line'?w.beam||w.va?'beam':'ram':w.shape==='fan'?'sweep':w.meteor?'beam':'stomp');
   const a=w.a??(dist(e,w)>5?aim(e,w):aim(e,player));
   return mark(w.hot?'strike':'wind',k,w.hot?.62:1-w.t/w.t0,a,phase)
  }
  if(m?.action){
   const {kind,a,start,wind,impact,rest}=m.action,t=clock-start;
   if(t>=0&&t<wind)return mark('wind',kind,t/wind,a,phase);
   if(t>=wind&&t<wind+impact)return mark('strike',kind,(t-wind)/impact,a,phase);
   if(t>=wind+impact&&t<wind+impact+rest)return mark('recover',kind,(t-wind-impact)/rest,a,phase);
  }
  if(m?.move>clock)return mark('chase',e===team.wing?'flank':'hunt',clock*1.7%1,aim(e,player),phase);
  return null
 }
 // Between commitments each named boss has a preferred range. Respect its
 // authored vulnerable state and stun windows regardless of player rank.
 const reach={ret:114,mieu:88,rap:182,nhan:215,guong:124,tre:96};
 function approach(b,p,dt){
  if(!tactical)return false;
  const m=memory(b),id=b.boss997,d=dist(b,p);
  stepToward(b,m,lead(b,p,.12),dt,(id==='mieu'?108:142)*(b.phase>1?1.13:1),reach[id],m.side*(d>240?.18:id==='mieu'?.19:.53));
  if(abs(p.x-b.x)>5)b.ai997.dir=p.x<b.x?1:-1;
  return true
 }
 function special(b,p,recovery){
  if(!tactical||!reach[b.boss997])return false;
  const m=memory(b),a=b.ai997,id=b.boss997,high=b.phase>1,d=dist(b,p),target=lead(b,p,.21),dir=aim(b,target);
  m.turn++;m.side*=-1;
  const punish=id==='mieu'&&d>130||id==='guong'&&track.turn>=2||id==='tre'&&track.away>.27;
  // Preserve the original species move on every other turn. A repeat dodge
  // or prolonged escape can pull the answer one turn earlier, never twice.
  if(m.last==='reply'||m.turn%2===1&&!punish){m.last='native';return false}
  m.last='reply';a.state='cast';a.dir=p.x<b.x?1:-1;
  let finish=0;const wind=high?.72:.89;
  function use(kind,f,final=false,travel=0){
   const delay=f.delay||0,total=delay+f.t;
   finish=max(finish,total);
   shoot(b,kind,{...f,go(){
    if(b.dead||b.frozen>0||b.stun>.18)return;
    if(travel)drive(b,m,f.a,travel,.22);
    annotate(b,m,kind,f.a??dir,0,.23,.54);
    if(final)recovery(b,high?1.55:1.94)
   }})
  }
  if(id==='mieu'){
   // One shoulder check to close distance, or an arcing counter at the altar.
   if(d>126)use('ram',{shape:'line',a:dir,L:min(425,d+45),w:86,t:wind+.04,dmg:24,big:1,col:'#edac50'},true,min(315,d-66));
   else use('sweep',{shape:'fan',a:dir,r:182,span:2.8,t:wind,dmg:23,col:'#efab63'},true,max(0,d-65));
  }else if(id==='nhan'){
   // Iris closes in a cross. Orthogonal lanes fire later, leaving corners open.
   const turn=dir+PI/2,r=168,x=target.x,y=target.y;
   use('beam',{shape:'line',a:dir,L:min(650,d+165),w:48,t:wind,dmg:21,beam:1,col:'#c49bff'});
   use('beam',{shape:'line',x:x-cos(turn)*r,y:y-sin(turn)*r,a:turn,src:b,L:r*2,w:58,delay:.48,t:wind,dmg:19,beam:1,col:'#e4a8ff'},true);
  }else if(id==='rap'){
   // The projection shutter cuts once on the actor and once into their habitual escape.
   const side=track.turn>=2?track.side:m.side;
   use('beam',{shape:'line',a:dir,L:570,w:58,t:wind,dmg:22,beam:1,col:'#ffa555'});
   use('sweep',{shape:'fan',a:dir+side*.88,r:265,span:1.18,t:wind,delay:.58,dmg:19,col:'#ff8040'},true);
  }else if(id==='guong'){
   const side=track.turn>=2?track.side:m.side;
   use('ram',{shape:'line',a:dir,L:min(368,d+64),w:70,t:wind,dmg:21,col:'#d19cfd'},true,min(255,max(0,d-64)));
   if(high)use('stomp',{x:target.x-sin(dir)*side*74,y:target.y+cos(dir)*side*74,r:56,t:wind,delay:.52,dmg:16,col:'#dfa0d5'});
  }else if(id==='tre'){
   use('ram',{shape:'line',a:dir,L:min(360,d+56),w:74,t:wind,dmg:21,col:'#9fe786'},true,min(272,max(0,d-62)));
   if(high)use('stomp',{x:b.x,y:b.y,r:81,t:wind,delay:.6,dmg:16,bolt:1,col:'#d5fc70'});
  }else{
   // The centipede's second bite leaves its rear completely exposed.
   use('sweep',{shape:'fan',a:dir,r:192,span:2.2,t:wind,dmg:20,col:'#f89d63'});
   use('ram',{shape:'line',a:dir,L:min(424,d+110),w:69,t:wind,delay:.62,dmg:21,col:'#fa6739'},true,min(286,max(0,d-44)));
  }
  a.wait=finish+.16;
  return true
 }
 function maw(b,p){
  if(!tactical||b.gate22||b.ar||b.ferry||b.song!=null||b.ai997||!visible(b,p))return false;
  const m=memory(b),high=b.hp<b.max*.45,d=dist(b,p);
  if(++m.turn%2===0)return false;
  const dir=aim(b,lead(b,p,.22)),ram=d>122||track.away>.22;
  const kind=ram?'ram':'sweep',t=high?.71:.91;
  // While the threat is marked, suspend the old radial windup completely.
  b.action='jaw23';b.timer=t+.17;
  const spec=ram?{shape:'line',w:93,L:min(430,d+58)}:{shape:'fan',span:2.74,r:174};
  shoot(b,kind,{...spec,a:dir,t,dmg:ram?24:21,big:1,go(){
   if(b.dead)return;
   b.action='idle';b.timer=high?1.84:2.35;
   drive(b,m,dir,min(ram?310:42,max(0,d-65)),.23);
   annotate(b,m,kind,dir,0,.24,.6)
  }});
  if(high&&!ram)shoot(b,'stomp',{r:86,t:.69,delay:t+.12,dmg:17,col:'#e4a451'});
  return true
 }
 // Every track keeps its authored deck and move counts. Swap the order of
 // the next two cards if the distance would make one completely miss.
 const far={helix:'chain',hook:'dots',snake:'lunge',lion:'pounce',meteor:'tear',sos:'beam',angel:'fall',doom:'duck',reaper:'behind'};
 const near={helix:'sweep',hook:'swing',snake:'venom',lion:'crackers',meteor:'nova',sos:'call',angel:'halo',doom:'siren',reaper:'reap'};
 function song(b,p,list,index){
  const normal=list[index];if(!tactical)return normal;
  const m=memory(b),id=G.Q4B.SONGS[b.song].ai;
  const d=dist(b,p),preferred=d>203||track.away>.3?far[id]:d<120||track.foot>.54?near[id]:null;
  if(m.list!==list||index===0){m.list=list;m.order=list.slice()}
  const j=m.order.indexOf(preferred,index+1);
  if(j>index&&preferred!==m.last&&visible(b,p))[m.order[index],m.order[j]]=[m.order[j],m.order[index]];
  m.last=m.order[index];m.side*=-1;
  // Shot volleys without a ground effect still have an attack silhouette.
  if(['copy','venom','envelopes','sos','call','feathers','closing'].includes(m.last))
    annotate(b,m,'beam',aim(b,p),.06,.39,.32);
  return m.last
 }
 function ferry(b,p,a,k,fish,d){
  if(!tactical)return {a,k};
  const m=memory(b),t=lead(b,p,.15);
  if(k!==m.last){
   if(fish&&d<135&&m.last!==2&&k===3)k=2;
   if(!fish&&d>254&&k===4&&m.last!==3)k=3;
  }
  m.last=k;
  return {a:aim(b,t),k}
 }
 // Ordinary packs designate one pursuer and one flanker. Aim and impact
 // stay on the same Q4B geometry. This replaces a contact bite, never adds
 // a parallel attack on top of a species' special skill.
 const available=e=>!blocked(e)&&!e.stun&&!e.ai&&!e.qAI&&!e.qWarn&&!e.c80?.hold&&!e.sg&&!e.hem62&&
   e.dem==null&&!e.infected64&&!e.meteor64&&!G.Q81AI?.has(e.qKind)&&e.st==='move'&&
   (e.type==='crawler'||e.type==='fly')&&e.atk<=.35;
 function appoint(){
  team.next=clock+.29;team.leader=null;team.wing=null;
  let score=1e4;
  for(const e of enemies){
   if(!available(e))continue;
   const d=dist(e,player);
   if(d>285||!visible(e,player)||d<14)continue;
   const weight=abs(d-146)+(e.type==='fly'?20:0);
   if(weight<score){team.wing=team.leader;team.leader=e;score=weight}
   else if(!team.wing)team.wing=e
  }
 }
 function pack(e,p,dt){
  if(e.ai||e.qAI)return false;
  if(e.st==='chase23'){
   const m=brain.get(e);
   if(m?.cast&&!m.cast.done&&!blocked(e)&&!e.c80?.hold)return true;
   e.st='move';
   return true
  }
  if(!tactical||Q4.spec?.boss||boss||G.Q64Meteor?.active||Q4.spec?.dem||clock<1.02||!available(e))return false;
  if(team.next<=clock)appoint();
  if(e!==team.leader&&e!==team.wing)return false;
  const d=dist(e,p);
  if(d<14||d>285||!visible(e,p))return false;
  const m=memory(e),a=aim(e,p),side=team.side;
  if(e===team.wing&&team.leader&&!team.leader.dead&&d>=88){
   // Swing around to the open shoulder instead of blocking the first attacker.
   const turn=side*clamp((238-d)/145,.37,1.05);
   moveO(e,cos(a+turn)*dt*106,sin(a+turn)*dt*106,15);
   e.dir=sign(a);m.move=clock+.08;return true
  }
  if(e!==team.leader||clock<team.cross||e.atk>.05||d>203||
     G.Q67Threat?.active||G.Q81AI?.busy?.())return false;
  const shot=e.type==='fly',t=shot?.87:.73,dir=aim(e,lead(e,p,.12));
  e.st='chase23';e.dir=sign(dir);
  if(e.qKind&&e.qSpecialAt<areaTime+t+1.4)e.qSpecialAt=areaTime+t+1.4;
  team.cross=clock+(LD_RANKS.indexOf(ldContract.rank)>2?2.36:3.3);team.side*=-1;
  const kind=shot?'beam':d<66?'sweep':'pounce';
  shoot(e,kind,{shape:kind==='sweep'?'fan':'line',r:88,span:2.27,a:dir,L:shot?294:min(202,d+23),w:shot?38:51,t,dmg:shot?14:16,
    beam:shot?1:0,col:shot?'#e75d99':'#f8734a',go(){
     if(e.dead)return;
     e.atk=shot?2.4:1.42;
     if(!shot)drive(e,m,dir,min(146,d-32),.2);
     annotate(e,m,kind,dir,0,.2,.42)
    }});
  return true
 }
 function before(dt){
  tactical=mode==='play'&&!!player&&!!ldAccepted&&!ldRewarded&&!!Q4.spec&&
    !Q4.spec.practice&&!Q4.spec.arena999&&!G.Q80Training?.active&&!G.Q59Tap?.active&&
    !G.Q444StreetHub?.active&&!G.Q76Beat?.training;
  if(!tactical||!(dt>0))return;
  clock+=dt;observe(dt);
  // Disabled enemies cannot complete an old queue. A cancel restores control
  // to the same source state machine as an ordinary recovery.
  for(const e of enemies){
   const m=brain.get(e);
   if(m?.step)lunge(e,m,dt);
   if(e.dem!=null&&!blocked(e)&&!e.stun&&e.st==='track'&&e.cool>.1&&dist(e,player)<238&&visible(e,player)){
    // Nhiễu Sóng weaves between attacks only. Its trace and rewind remain exact.
    const a=aim(e,player),step=dt*(e.hp<e.max*.44?85:57)*((e.turn+e.dem)%2?-1:1);
    moveO(e,-sin(a)*step,cos(a)*step,15)
   }
   if(e.st==='chase23'&&(e.c80?.hold||blocked(e))){
    e.st='move';
    if(m?.cast){m.cast.done=true;m.cast.life=0}
   }
  }
  const b=boss;
  if(!b||b.dead||b.ar)return;
  if(!b.awake){
   // Approach from the dormant side of the room, never fire outside normal
   // hearing range. Enemies still use their own wake and opening timers.
   if(clock>1.6&&Q4.spec.boss&&!b.gate22&&!b.ferry&&!G.Q72Duo?.hidden?.()&&dist(b,player)>338)
    stepToward(b,memory(b),player,dt,114,210,0);
   return
  }
  for(const f of G.Q4B.fx)if(f.hot&&f.released23==null&&(f.source||f.caster||f.stick)===b)f.released23=clock;
  if(b.gate22||b.ferry)return;
  const m=memory(b);
  if(m.step)lunge(b,m,dt);
  if(b.action==='jaw23'&&(b.frozen>0||b.stun>.18||b.timer<=0)){
   b.action='idle';b.timer=.72;
   if(m.cast){m.cast.done=true;m.cast.life=0}
  }
  if(blocked(b)||b.stun>0||b.dash||b.jump||b.z>100||m.step||G.Q72Duo?.hidden?.())return;
  if(b.ai997?.recovery>0&&dist(b,player)<42){
   // After a burrow, yield just enough room to show the hero and the tail.
   const d=dist(b,player);
   const step=min(42-d,dt*150);
   moveO(b,d>.01?(b.x-player.x)*step/d:m.side*step,d>.01?(b.y-player.y)*step/d:0,18);
  }
  if(b.song!=null&&b.st==='idle'){
   const id=G.Q4B.SONGS[b.song]?.ai;
   if(id==='snake')return;
   if(id==='doom'){
    // Walk the alarm mast around the hub during the rest between rotations.
    const R=Q4.R,target={x:(R.x0+R.x1)/2+cos(clock)*90,y:(R.y0+R.y1)/2+sin(clock)*80};
    stepToward(b,m,target,dt,96,4,.13);return
   }
   const far=dist(b,player)>240,ranged=['meteor','sos','angel','helix'].includes(id);
   stepToward(b,m,player,dt,far?96:79,ranged?152:81,m.side*(far?.14:.78))
  }else if(b.action==='idle'&&b.song==null&&!b.ai997){
   stepToward(b,m,player,dt,97,102,m.side*.47)
  }
 }
 const tick=update;
 update=function(dt){before(dt);return tick.apply(this,arguments)};
 G.Q23Tactics=Object.freeze({pose,lead,maw,special,approach,song,ferry,pack});
})();

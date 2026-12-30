// 14.4 · district support, scoped to one PvE contract, with a fresh team
// of helpers for each inhabited street. Never insert friendly shots into
// the hostile projectile list or count them as player combo strikes.
(()=>{
 'use strict';
 const G=globalThis;
 if(G.QCanh144)return;
 let run=null,escorts=[],shots=[],cd=0;
 const squad={oc:['#87dec7',188,.6,2.9],hoa:['#ff9a55',183,.47,3.4],
  bac:['#eed389',306,.84,2.65],local:['#ffdc8d',157,.36,3.4]};
 function eligible(){
  return ldAccepted&&ldContract&&!ldRewarded&&!ldContract.arena999&&!ldContract.practice&&!Q4.spec?.practice&&
   !G.QArena999?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q18Practice?.active;
 }
 const live=()=>run&&run.job===ldContract&&mode==='play'&&eligible();
 function enter(s,i){
  shots=[];escorts=[];cd=.42;
  if(!eligible()){run=null;return}
  if(!i||run?.job!==ldContract){
   const town=G.QPho143.status();
   run={job:ldContract,town,perks:G.QGoi144.effects(town.perks),shield:town.hq>0};
  }
  if(s.boss||s.z||!G.Q444LivingWorld?.state.npcs.length)return;
  for(const [k,member] of run.town.guards.entries()){
   const at=freeNear(player.x-46,player.y+(k-1)*43);
   escorts.push({...member,...at,cd:.24+.23*k,face:1,moving:false,pose:0,announced:false});
  }
 }
 function block(){
  if(!live()||!run.shield)return false;
  run.shield=false;player.inv=.65;
  ring(player.x,player.y,'#ffda80',72,.43);burst(player.x,player.y,'#efcf82',11);
  G.Q4J?.num(player.x,player.y,83,'XUÂN VỀ · ĐỠ ĐÒN','#ffe6a4',false);
  return true;
 }
 const alive=e=>e&&!e.dead&&e.hp>0&&!e.hide&&!e.c80?.buried&&!(e.lwSpawn>0);
 function target(from,id){
  let best=null,score=-Infinity;
  const range=(squad[id][1]+(id==='local'?run.town.shelter*6:0))*run.perks.reach;
  for(const e of enemies){
   if(!alive(e))continue;
   const d=dist(from,e);
   if(d>range||dist(player,e)>365)continue;
   const rank=id==='bac'?e.hp-d/1000:-d;
   if(rank>score&&visible(from,e)){score=rank;best=e}
  }
  return best;
 }
 function fire(b,e,id){
  const t=run.town,help=id==='local'?t.shelter:t.support;
  const face=IX*(e.x-b.x)+IY*(e.y-b.y)<0?-1:1;
  const scale=squad[id][2]*(1+help*.10)*(1+t.hq*.10)*run.perks.fire;
  const span=Math.min(.42,.15+dist(b,e)*.001);
  shots.push({x:b.x,y:b.y,e,id,age:0,span,power:Math.max(1,Math.round(party[active].atk*scale))});
  if(id==='local'){
   b.lw.face=face;b.lw.defend=.42;b.lw.moving=false;
   G.Q4J?.num(b.x,b.y,78,'TIẾP VIỆN','#ffdc8d',false);
  }else{
   b.face=face;b.pose=.42;
   if(!b.announced){b.announced=true;G.Q4J?.num(b.x,b.y,78,b.name,squad[id][0],false)}
  }
  return squad[id][3]/(1+help*.09);
 }
 function damage(e,n){
  // Legend's exposed victims already give support fire a native ×12 bonus.
  // Give ordinary shots a smaller boost without spending a player counter.
  const scale=G.QHard991?.enabled&&!(e.frozen>0||e.marked>0)?7:1;
  hitEnemy(e,n*scale,false);
 }
 function land(q){
  const e=q.e;
  if(!alive(e)||!enemies.includes(e)||!visible(q,e))return;
  const fire=q.id==='hoa';
  damage(e,q.power);
  if(q.id==='oc')e.stun=Math.max(e.stun,.55+.05*run.town.watch);
  if(fire)for(const other of enemies.slice()){
   if(other!==e&&alive(other)&&dist(other,e)<73&&visible(e,other))damage(other,Math.max(1,Math.round(q.power*.7)));
  }
  ring(e.x,e.y,squad[q.id][0],fire?73:27,.26);
 }
 function tick(dt,locals){
  if(!live()||!locals.length||!player||!(dt>0))return;
  for(let i=shots.length-1;i>=0;i--){
   const q=shots[i];q.age+=dt;
   if(q.age>=q.span){shots.splice(i,1);land(q)}
  }
  for(let i=0;i<escorts.length;i++){
   const a=escorts[i];
   a.pose=Math.max(0,a.pose-dt);a.cd-=dt;a.moving=false;
   if(a.pose)continue;
   // Follow with collision in the same coordinate system as the leader.
   const dx=player.x-a.x-51,dy=player.y-a.y+(i-(escorts.length-1)/2)*53,d=Math.hypot(dx,dy);
   if(d>19){
    const speed=Math.min(d,dt*(d>114?300:142)),x=a.x,y=a.y;
    moveO(a,dx*speed/d,dy*speed/d,10);
    a.moving=x!==a.x||y!==a.y;
    if(a.moving)a.face=dx*IX+dy*IY<0?-1:1;
   }
   if(a.cd<=0){
    const e=target(a,a.id);a.cd=e?fire(a,e,a.id):.18;
   }
  }
  if(!run.town.shelter||(cd-=dt)>0)return;
  cd=.2;
  for(const b of locals){
   const n=b.lw;
   if(!n||n.actor?.id==='be-ti'||n.gripped64||n.contact>0||n.defend>0||dist(player,b)>315)continue;
   const e=target(b,'local');
   if(e){cd=fire(b,e,'local');break}
  }
 }
 function draw(add,t){
  if(!run||run.job!==ldContract||!eligible()||!G.Q444LivingWorld?.state.npcs.length)return;
  for(const b of escorts)add(b.x,b.y,()=>{
   const [x,y]=pr(b.x,b.y);
   shadow3(b.x,b.y,14);
   G.V10Residents.draw(ctx,Math.round(x),Math.round(y),56,b.index,t,b.moving,b.face,b.pose?'attack':b.moving?'walk':'idle');
   ctx.save();ctx.translate(x,y-66);ctx.fillStyle=squad[b.id][0];ctx.strokeStyle='#1c1715';ctx.lineWidth=1.5;
   ctx.beginPath();ctx.moveTo(0,5);ctx.lineTo(-5,1);ctx.lineTo(-5,-5);ctx.lineTo(5,-5);ctx.lineTo(5,1);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
  });
  for(const q of shots){
   const e=q.e,k=q.age/q.span;
   const arc=u=>[q.x+(e.x-q.x)*u,q.y+(e.y-q.y)*u,37-10*u+(q.id==='bac'?0:100*u*(1-u))];
   const [x,y,z]=arc(k);
   add(x,y,()=>{
    const v=pr(x,y,z),w=pr(...arc(Math.max(0,k-.18)));
    ctx.save();ctx.lineCap='round';ctx.lineWidth=q.id==='bac'?2:4;ctx.strokeStyle=squad[q.id][0];
    ctx.beginPath();ctx.moveTo(...w);ctx.lineTo(...v);ctx.stroke();
    ctx.fillStyle='#fff2c8';ctx.beginPath();ctx.arc(...v,q.id==='hoa'?4:2.5,0,2*Math.PI);ctx.fill();ctx.restore();
   });
  }
 }
 Q4.onEnter.push(enter);
 G.QCanh144=Object.freeze({tick,draw,block,
  regen:()=>live()?run.town.cafe+Number(run.town.cafePair)+run.perks.regen:0,
  taken:()=>live()?1-run.perks.armor:1,aid:()=>live()?run.perks.aid:1,
  rescue:c=>live()?Math.round(c.maxhp*run.perks.rescue):0,
  get info(){return {guards:escorts.length,shots:shots.length,shield:!!run?.shield}}});
})();

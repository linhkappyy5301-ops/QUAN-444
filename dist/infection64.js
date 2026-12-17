// QUẬN 444 • Xác sống trong hẻm. Only ordinary street residents can turn.
(()=>{
 'use strict';
 const G=globalThis,L=G.Q444LivingWorld.state, type='zombie64',tone='#b8fb73';
 const state={seeded:false,converted:0,cap:0,rank:0};
 Q4_EN[type]={ai:1,hp:52,name:'XÁC SỐNG'};
 const oldHeight=Q59Size.height;
 Q59Size.height=e=>e.infected64?68:oldHeight(e);
 const ordinary=b=>!!b?.lw&&['lwNPC','sgnpc'].includes(b.kind)&&b.solid===false&&
  b.record==null&&!b.shop&&b.lw.actor?.role!=='explorer'&&b.sgActor?.role!=='explorer';
 function eligible(s,c){
  return !!s&&!!c&&LD_RANKS.includes(c.rank)&&!s.z&&!s.practice&&!G.Q59Tap?.active&&
   !s.boss&&!c.boss&&!s.dem&&!c.dem&&!s.special&&!c.special&&s.song==null&&c.song==null&&!c.a5;
 }
 const residents=()=>L.npcs.filter(b=>ordinary(b)&&buildings.includes(b));
 const chance=r=>.50+.05*r;
 // Prefer a reachable position in the first camera view, outside the spawn
 // grace radius. Never replace a named cart, change a wave timer or add a slot.
 function position(slot,people){
  let best=null,cost=Infinity;
  for(const [x,y] of Q4.cells||[]){
   const p={x,y},d=dist(p,START);
   if(d<230||d>475||!clearAt(x,y,18)||Q4.spawns.some(o=>o!==slot&&dist(p,o)<74))continue;
   let near=Infinity;
   for(const b of people)if(dist(p,b)<near&&visible(p,b))near=dist(p,b);
   const value=Math.abs(near-146)+.55*Math.abs(d-280)+(visible(START,p)?0:78);
   if(value<cost){best=p;cost=value}
  }
  if(best)Object.assign(slot,best);
 }
 let rolled=null;
 Q4.onEnter.push(s=>{
  const rank=Math.max(0,LD_RANKS.indexOf(ldContract?.rank));
  Object.assign(state,{seeded:false,converted:0,cap:0,rank});
  if(!ldAccepted||!eligible(s,ldContract))return;
  const people=residents();
  state.cap=rank<3?2:rank<5?3:4;
  if(people.length<2||rolled===Q4.plan||Q4.spawns.length<2)return;
  rolled=Q4.plan;
  if(q4R()>=chance(rank))return;
  const slot=Q4.spawns.find(o=>!G.Q62Hem?.byId[o.type]);
  if(!slot)return;
  position(slot,people);
  slot.type=type;delete slot.sg;state.seeded=true;
 });
 const make=q4Enemy;
 q4Enemy=function(id,x,y,k){
  const e=make.apply(this,arguments);
  if(id!==type)return e;
  return Object.assign(e,{infected64:true,phase:k||0,step:0,clock:0,cool:.15,
   generation64:0,look64:0,bite64:null,lash64:0,route64:null,repath64:0,
   dir:player&&IX*(player.x-x)+IY*(player.y-y)<0?-1:1});
 };
 function spawn(x,y,parent=null,b=null){
  const e=q4Reinforce(q4Enemy(type,x,y,enemies.length),q4Challenge());
  if(parent){
   e.generation64=parent.generation64+1;
   e.look64=b.lw.role==='vendor'?1:2;
   e.max=e.hp=Math.max(1,Math.round(e.hp*.70));
   e.lwTotal=e.lwSpawn=.58;e.stun=.74;e.dir=b.lw.face||1;
  }
  enemies.push(e);return e;
 }
 function release(e,cool){
  const b=e.bite64;
  if(b?.lw){delete b.lw.gripped64;b.lw.panic=Math.max(b.lw.panic,2)}
  e.bite64=null;e.st='move';e.cool=cool;e.t=0;e.route64=null;
 }
 const hit=hitEnemy;
 hitEnemy=function(e,n,own=true){
  const hp=e?.hp,result=hit.apply(this,arguments);
  if(e?.infected64&&e.hp<hp&&e.st==='warn'){
   const freed=e.bite64;
   release(e,1.15);
   if(freed)G.Q4J?.num(freed.x,freed.y,72,'THOÁT!','#a1ffe5');
  }
  return result;
 };
 function turn(e,b){
  // Remove the exact moving instance, including its interaction and collision
  // entries. Never touch the underlying actor definition or story records.
  const i=L.npcs.indexOf(b),j=buildings.indexOf(b);
  if(i<0||j<0||!ordinary(b)||state.converted>=state.cap)return;
  L.npcs.splice(i,1);buildings.splice(j,1);
  L.seen.delete(b);G.Q4DEM?.state.seen.delete(b);
  if(U4.pathGoal===b)u4Cancel();
  if(U4.pin===b)U4.pin=null;
  state.converted++;
  spawn(b.x,b.y,e,b);
  ring(b.x,b.y,tone,43,.38);burst(b.x,b.y,tone,14);sound(82,.21,'sawtooth',.036);
  G.Q4J?.num(b.x,b.y,84,'LÂY NHIỄM!',tone);
 }
 function nearest(e){
  if(state.converted>=state.cap)return null;
  let best=null,d=460;
  for(const b of L.npcs){
   if(!ordinary(b)||b.lw.gripped64||dist(b,e)>=d||!buildings.includes(b)||!clearAt(b.x,b.y,9))continue;
   if(!visible(e,b))continue;
   best=b;d=dist(e,b);
  }
  return best;
 }
 function walk(e,target,dt,speed,gap){
  let to=target;
  e.repath64-=dt;
  if(!visible(e,to)){
   if(e.repath64<=0||!e.route64){
    e.route64=u4FindPath(e,to)||[];e.repath64=.52;
   }
   if(e.route64.length&&dist(e,e.route64[0])<5)e.route64.shift();
   if(e.route64.length){to=e.route64[0];gap=0}
  }else e.route64=null;
  const d=dist(e,to),x=e.x,y=e.y;
  if(d<=gap)return;
  const a=Math.min(d-gap,dt*speed)/d;
  moveO(e,(to.x-x)*a,(to.y-y)*a,10);
  e.step+=Math.hypot(e.x-x,e.y-y);
 }
 const ai=q4AI;
 q4AI=function(e,p,dt){
  if(!e.infected64)return ai.apply(this,arguments);
  if(e.dead||e.stun>0||e.frozen>0||e.lwSpawn>0){
   if(e.st==='warn')release(e,1);
   return true;
  }
  e.clock+=dt;e.lash64=Math.max(0,e.lash64-dt);
  if(e.st==='warn'){
   const b=e.bite64;
   if(b&&(!ordinary(b)||!L.npcs.includes(b)||!buildings.includes(b)||state.converted>=state.cap||
    dist(e,b)>29||!visible(e,b))){release(e,.6);return true}
   e.t-=dt;
   if(e.t>0)return true;
   if(b)turn(e,b);
   else if(dist(e,p)<50&&visible(e,p)&&p.z<34&&!p.dash)hurt(10+state.rank);
   e.lash64=.26;release(e,b?1.25:1.45);
   return true;
  }
  e.cool=Math.max(0,e.cool-dt);
  const human=nearest(e),d=dist(e,p);
  const b=human&&(dist(human,e)<=23||d>64||!visible(e,p))?human:null;
  const target=b||p,range=dist(e,target);
  e.dir=IX*(target.x-e.x)+IY*(target.y-e.y)<0?-1:1;
  if(!e.cool&&range<=(b?23:38)&&visible(e,target)){
   e.st='warn';e.bite64=b;e.t=e.wind64=b?1.18-state.rank*.05:.58;
   if(b){b.lw.gripped64=true;b.lw.panic=1.5;b.lw.moving=false}
   sound(b?330:158,.13,'triangle',.03);
  }else if(e.cool<.78){
   walk(e,target,dt,(b?132:78)+state.rank*4,b?19:32);
  }
  return true;
 };
 // A battered delivery helmet, a straw nón lá and a torn rain hood. Draw
 // jointed limbs on a 2 px grid so the leading foot plants with each lurch.
 const ink='#141427',skin='#83ca93',shade='#3a766e',glint='#d3ffa6';
 const cloth=[['#ba393a','#fc6842','#ffb469'],['#74365f','#c75986','#ffd294'],['#205782','#348fbe','#7aeddd']];
 function pixel(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 function head(look,jaw){
  const r=pixel;
  r(-5,-1,11,9,ink);r(-3,8,8,2+jaw,ink);
  r(-4,1,9,5,shade);r(-2,1,7,6,skin);r(5,4,2,2,ink);r(5,4,1,1,glint);
  r(-5,4,2,2,skin);r(-4,4,1,1,shade);r(-1,6,2,1,shade);
  r(-2,2,4,3,ink);r(3,2,3,3,ink);
  r(-1,3,2,1,'#ebff64');r(4,3,1,1,'#ffff9f');r(-1,4,1,1,'#f8a451');
  r(0,6,6,3+jaw,ink);r(1,6,2,1,'#fffec9');r(4,6,1,1,'#fffec9');
  r(1,7+jaw,3,1,'#dd4e64');r(-1,8+jaw,6,1,skin);r(1,9+jaw,2,1,shade);
  if(look===1){
   for(let j=0;j<5;j++){
    const w=1+j*2;
    r(-w-1,j-5,2*w+3,2,ink);r(-w,j-5,w*2+1,1,'#d48d46');r(-w,j-5,w+1,1,'#ffe092');
   }
   r(-10,0,20,1,'#8c4a38');r(-9,-1,17,1,'#fff1aa');r(-6,1,2,5,'#cc5067');
  }else if(look===2){
   r(-5,-3,9,4,ink);r(-6,-1,3,6,ink);r(-4,-2,7,3,'#247ba2');
   r(-5,-1,2,5,'#328eb3');r(-3,-2,5,1,'#9ff8ec');r(1,-1,4,1,'#56c8cd');
   r(-3,1,3,1,ink);r(0,0,2,3,ink);r(4,-1,2,2,ink);
  }else{
   r(-5,-3,10,4,ink);r(-3,-4,6,1,ink);r(-6,-1,3,5,ink);
   r(-4,-2,8,3,'#f67332');r(-3,-3,6,1,'#fba14c');r(-5,-1,2,4,'#b53d30');
   r(-2,-2,2,3,'#fff19a');r(-3,-2,1,1,'#fff3bf');
   r(-2,0,10,2,ink);r(-1,0,8,1,'#ffae49');r(-5,1,2,2,'#ffe073');
  }
 }
 function figure(e,born,k){
  const r=pixel,look=e.look64,[dark,mid,bright]=cloth[look];
  const walk=Math.sin(e.step*.093),drift=Math.sin(e.clock*3.2+e.phase);
  const swing=Math.round(walk*4),lash=e.lash64>.08?1:0;
  const lean=Math.round(2*k)+lash*3-(e.hit>0?2:0);
  const bob=Math.round(1.2*Math.abs(walk)+drift*.6+6*(1-born)+1.6*k);
  for(const side of [1,-1]){
   const toe=side*(2+swing),knee=Math.round(toe*.52)+1,up=side*walk>0?1:0;
   r(knee-2,-13+bob,5,8,ink);r(knee-1,-12+bob,3,6,side===1?'#273142':'#474361');
   r(toe-2,-7,5,6,ink);r(toe-1,-7,3,5,side===1?'#223347':'#454765');
   r(toe,-6,2,1,shade);r(toe-2,-3-up,7,3,ink);r(toe-1,-3-up,4,1,'#816775');
   r(toe-1,-1-up,5,1,side===1?'#546877':'#c6b6a0');
  }
  ctx.save();ctx.translate(lean,-21+bob);
  const reach=Math.round(3*k)+2*lash;
  // The far arm is partly hidden by the hunched shoulder.
  r(1,1,10+reach,4,ink);r(3,2,8+reach,2,shade);r(8+reach,0,3,2,shade);
  r(-6,-1,10,11,ink);r(-5,-2,8,2,ink);r(-6,7,2,5,ink);
  r(-5,0,8,9,dark);r(-4,-1,6,2,mid);r(-1,1,4,6,mid);
  r(-4,0,6,1,bright);r(-5,6,2,4,mid);r(-5,8,5,1,bright);
  r(0,7,2,2,ink);r(2,8,1,2,bright);r(-1,0,3,3,shade);
  r(-2,1,1,3,bright);r(-1,4,2,1,bright);
  ctx.save();ctx.translate(3+lash,-8+Math.round(drift*.55));head(look,k>.4||lash?1:0);ctx.restore();
  const elbow=4+Math.round(walk)-Math.round(k*4),hand=7+reach;
  r(-6,1,5,elbow+4,ink);r(-5,2,3,elbow+2,mid);r(-5,2,2,1,bright);
  r(-5,elbow,hand+6,4,ink);r(-4,elbow+1,hand+3,2,shade);
  r(-3,elbow+1,hand+2,1,skin);r(-4,elbow,3,1,bright);
  r(hand-1,elbow-2,5,5,ink);r(hand,elbow-1,3,3,skin);
  r(hand+2,elbow-1,3,1,glint);r(hand+3,elbow+1,2,1,skin);r(hand+3,elbow+3,1,1,skin);
  ctx.restore();
 }
 const paint=mob25;
 mob25=function(e,t){
  if(!e.infected64)return paint.apply(this,arguments);
  const q=pr(e.x,e.y),warn=e.st==='warn',grab=e.bite64;
  const born=e.lwSpawn>0?clamp(1-e.lwSpawn/e.lwTotal,0,1):1;
  const h=Q59Size.height(e),k=warn?clamp(1-e.t/e.wind64,0,1):0;
  ctx.save();
  shadow3(e.x,e.y,19);
  if(warn||born<1){
   const at=grab?pr(grab.x,grab.y):q,r=grab?25:warn?50:18+born*16;
   ctx.strokeStyle=grab?'#ffe087':warn?'#ff7969':tone;ctx.lineWidth=2;
   ctx.fillStyle=warn?'#ff662336':'#b4fa6136';
   ctx.beginPath();ctx.ellipse(...at,r,r*ID,0,0,2*Math.PI);ctx.fill();ctx.stroke();
   if(warn){
    ctx.fillStyle=ink;ctx.fillRect(q[0]-24,q[1]+9,48,6);
    ctx.fillStyle=grab?'#ffdc5a':'#ff6b4f';ctx.fillRect(q[0]-23,q[1]+10,Math.ceil(46*k),4);
   }
  }
  light(q[0],q[1]-44,36,warn?'#fa793854':'#a6ff6939');
  ctx.save();ctx.translate(Math.round(q[0]),Math.round(q[1]));ctx.scale(e.dir*2,2);
  ctx.globalAlpha=.45+born*.55;
  if(e.hit>0)ctx.filter='brightness(1.85)';
  figure(e,born,k);ctx.restore();
  if(e.frozen>0)light(q[0],q[1]-29,38,'#95eaff95');
  Q59Size.bar(e,q,h);
  if(warn||e.marked>0||dist(e,player)<320){
   const title=grab?'ĐÁNH ĐỂ CỨU!':warn?'NÉ CÚ CẮN!':(e.marked>0?'⌖ ':'')+(e.generation64?'MỚI NHIỄM':'XÁC SỐNG');
   label(e.x,e.y,Q59Size.z(h,19),title,warn?'#ffdf89':tone,warn?11:10);
  }
  ctx.restore();
 };
 function inspect(){
  const live=enemies.filter(e=>e.infected64&&!e.dead);
  return {...state,live:live.length,biting:live.filter(e=>e.bite64).length,residents:residents().length};
 }
 G.Q64Infection={type,eligible,inspect,spawn,state,chance};
})();

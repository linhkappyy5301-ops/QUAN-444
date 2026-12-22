// Chợ Mới & ngoài địa phận Quận 444. All clocks below use the same combat
// delta as the skill dock, including hit stop, pause and room transitions.
(()=>{
 'use strict';
 const G=globalThis, J=G.Q4J.state, FX=G.Q59FX;
 const tint=color=>G.Q995Jet?.worn()?(color===steel?'#adfaff':'#19dfff'):color;
 const steel='#e6ecff',volt='#ffe664',amber='#ffbb59',violet='#c092f8';
 const specs={
  3:[
   {name:'Ẩn mình',cost:22,cd:6,desc:'Né đòn 2 giây. Phi dao hoặc Xuyên ảnh từ bóng tối mạnh hơn.'},
   {name:'Xuyên ảnh',cost:26,cd:5,desc:'Lao tới quái trong tầm 280. Có dấu dao thì tầm 400, đánh choáng.'}
  ],
  4:[
   {name:'Lên đèn',cost:28,cd:7,desc:'Thiêu quái quanh đèn. Quái dính bướm chịu thêm sát thương tới tầm 500.'},
   {name:'Gọi xác',cost:32,cd:12,desc:'Gọi một xác sống trong 10 giây. Nó ưu tiên quái dính bướm.'}
  ]
 };
 const cloakSeconds=2;
 let cloak=0,rush=null,ally=null,allyAttacking=false;
 const arcs=[],cursed=new Set();
 function reset(){
  G.QGhost?.reset();
  cloak=0;rush=ally=null;allyAttacking=false;arcs.length=0;
  for(const e of cursed)delete e.curse72;
  cursed.clear();
 }
 Q4.onEnter.push(reset);
 // Cloak interrupts enemy sight without changing player targeting, line of
 // sight through buildings, residents' conversations or pending area attacks.
 const sight=visible;
 visible=function(from,to){
  if(cloak>0&&to===player&&(from===boss||from.meteor64||enemies.includes(from)))return false;
  return sight(from,to);
 };

 function pose(i){
  if(i!==active||i<3||!player)return null;
  const kind=FX.pose(i)?.kind;
  const attacking=G.Q444LivingWorld.state.pending?.i===i||kind==='attack';
  if(i===3){
   if(over>0)return 'swallow';
   if(rush||player.dash>0||kind==='ult')return 'vanish';
   return attacking?'throw':cloak>0?'vanish':'idle';
  }
  if(kind==='ult'||kind==='skill'||kind==='evolve')return 'ritual';
  return attacking?'release':over>0?'ritual':'idle';
 }
 const facing=(x,y)=>IX*x+IY*y<0?-1:1;
 // Aim with a key/stick direction in the projected view, or auto-target while
 // standing still. Picking a foe in the forward cone lets a player single out
 // a sniper behind the front line without dropping lock when backing away.
 function aim(){
  const p=player,foes=targets(p,500);
  let t=foes[0];
  if(active===4){
   const h=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;
   const v=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;
   const d=Math.hypot(h,v);
   if(d>.12){
    const ux=(IX*h-IY*v)/d,uy=(IY*h+IX*v)/d;
    if(!t)return {x:ux,y:uy,target:null};
    let score=.58;
    for(const e of foes){
     const n=dist(e,p)||1;
     const s=((e.x-p.x)*ux+(e.y-p.y)*uy)/n-n*.00035;
     if(s>score){score=s;t=e}
    }
   }
  }
  const dx=t?t.x-p.x:p.dx,dy=t?t.y-p.y:p.dy,d=Math.hypot(dx,dy);
  return {x:d?dx/d:p.face*IX,y:d?dy/d:p.face*IY,target:t};
 }
 // The engine owns EN, startup, haste, cooldown, projectile movement, walls,
 // civilian collisions and cleanup. Origins stay inside the player's radius.
 function fire(i,n){
  if(i===5){
   const v=aim(),index=projectiles.length;
   G.QGhost.fire(n,v);
   if(v.target?.c80?.wing&&projectiles[index])projectiles[index].aim80=v.target;
   return;
  }
  const p=player,v=aim(),bird=i===3,empowered=bird&&cloak>0;
  p.face=facing(v.x,v.y);J.focus=v.target||null;J.focusT=v.target?.42:0;
  const a=Math.atan2(v.y,v.x),speed=bird?560:402,fan=!bird&&over>0;
  if(empowered){n*=1.55;cloak=0}
  const color=bird?tint(empowered||over>0?volt:steel):violet;
  for(const offset of fan?[0,-.23,.23]:[0]){
   const dx=Math.cos(a+offset),dy=Math.sin(a+offset);
   projectiles.push({duo:i,empowered,type:bird?'knife':'moth',aim80:v.target?.c80?.wing?v.target:null,color,enemy:false,evo:over>0,
    x:p.x+dx*11,y:p.y+dy*11,z:p.z+34,vx:dx*speed,vy:dy*speed,life:545/speed,
    dmg:n*(fan?.68:1),target:!bird&&!offset?v.target:null});
  }
 }
 function hit(t,n,own=true,shot){
  if(t===boss)hitBoss(n,own);else hitEnemy(t,n,own,shot);
 }
 function curse(t){
  if(t.dead)return;
  t.curse72=4;cursed.add(t);
 }
 function bolt(a,b,color){
  if(arcs.length>=8)arcs.shift();
  arcs.push({x:a.x,y:a.y,u:b.x,v:b.y,color,left:.21});
 }
 function collide(q,special){
  const t=special||enemies.find(e=>!e.dead&&dist(e,q)<24)||
   (boss&&!boss.dead&&dist(boss,q)<59?boss:null);
  if(!t)return;
  q.life=0;
  const before=t.hp;
  hit(t,q.dmg,true,q);
  if(q.duo===3&&q.empowered&&t.hp<before){
   q.empowered=false;
   G.Q82?.technique('knife');
  }
  if(q.duo===5)return G.QGhost.hit(t,q);
  if(q.duo===4){curse(t);return}
  if(!t.dead)t.marked=Math.max(t.marked||0,3);
  if(q.evo){
   const next=targets(t,135).find(e=>e!==t);
   if(next){bolt(t,next,tint(volt));hit(next,q.dmg*.52)}
  }
 }
 function cast(index,spend){
  if(active===5)return G.QGhost.cast(index,spend);
  const p=player,c=party[active];
  if(active===3){
   if(rush)return false;
   if(!index){
    spend();cloak=cloakSeconds;p.inv=Math.max(p.inv,.05);
    ring(p.x,p.y,tint(steel),48,.34);
   }else{
    const list=targets(p,400),t=list.find(e=>e.marked>0)||list.find(e=>dist(p,e)<280);
    if(!t){toast('Xa quá thầy ơi! Phi dao lấy dấu trước.');return false}
    spend();
    rush={target:t,left:.62,damage:c.atk*(over>0?2.6:1.8)*(cloak>0?1.55:1)};
    cloak=0;p.inv=Math.max(p.inv,.3);
    if(typeof u4Cancel==='function')u4Cancel();
    if(typeof U4!=='undefined')U4.step=null;
    p.face=facing(t.x-p.x,t.y-p.y);
    bolt(p,t,tint(volt));
   }
  }else if(!index){
   spend();
   ring(p.x,p.y,amber,170,.55);
   for(const e of targets(p,500)){
    const tagged=cursed.has(e);
    if(!tagged&&dist(p,e)>170)continue;
    if(tagged){
     bolt(p,e,violet);cursed.delete(e);delete e.curse72;
    }
    const before=e.hp;
    hit(e,c.atk*(tagged?2.25:1.3)*(over>0?1.38:1));
    if(ally&&tagged&&e.hp<before)G.Q82?.technique('lantern');
    e.stun=Math.max(e.stun||0,e===boss?.5:tagged?1.6:.76);
    burst(e.x,e.y,amber,J.reduce?3:9);
   }
  }else{
   // A summoned echo never enters the resident pool, enemy count, infection
   // chain or save. The two frames belong to this one transient apparition.
   spend();
   const at=freeNear(p.x-p.dx*38,p.y-p.dy*38);
   ally={...at,left:10,atk:.48,face:p.face,walk:0};
   ring(at.x,at.y,violet,51,.54);
  }
  hudAt=0;
  return true;
 }
 function support(i){
  const bird=i===3,ghost=i===5,r=assists75[i].r,col=bird?tint(chars[i].color):chars[i].color;
  for(const e of targets(player,r)){
   hit(e,bird?23:ghost?27:16,false);
   if(!J.reduce&&bird)bolt(player,e,col);
   if(e.dead)continue;
   if(ghost){
    // This is a brief bind from the guest, independent of the lead's charges.
    e.stun=Math.max(e.stun||0,(e===boss||e.meteor64) ? .4 : 1);
    if(!J.reduce&&arcs.length<8)arcs.push({bind:e,color:col,left:.38});
   }
   else if(bird)e.marked=Math.max(e.marked||0,3);
   else{curse(e);e.stun=Math.max(e.stun||0,e===boss?.52:1.35)}
  }
  ring(player.x,player.y,col,r,.5);
  toast(chars[i].name+' · '+chars[i].support.toUpperCase());
 }
 function dive(dt){
  const p=player,t=rush.target;
  if(t.dead||(rush.left-=dt)<=0||!visible(p,t)){rush=null;return}
  const d=dist(t,p),reach=t===boss?66:32;
  p.inv=Math.max(p.inv,.16);
  if(d>reach+.001){
   const dx=(t.x-p.x)/d,dy=(t.y-p.y)/d,step=Math.min(d-reach,900*dt);
   const start={x:p.x,y:p.y};
   p.dx=dx;p.dy=dy;p.face=facing(dx,dy);p.attack=.15;
   moveO(p,step*dx,step*dy,16);
   if(dist(p,start)<.01){rush=null;return}
   if(!J.reduce)burst(start.x,start.y,tint(volt),2);
   // Resolve on arrival. Waiting a frame lets a retreating target move
   // just beyond reach repeatedly while the dash chases the same last step.
   if(dist(p,t)>reach+.001)return;
  }
  const marked=t.marked>0,n=rush.damage;
  rush=null;
  hit(t,n);
  if(marked)t.stun=Math.max(t.stun||0,t===boss?.6:1.3);
  ring(t.x,t.y,tint(volt),55,.26);
 }
 function summonTick(dt){
  const a=ally;
  if((a.left-=dt)<=0){ally=null;return}
  a.atk=Math.max(0,a.atk-dt);
  if(a.left>9.55)return;
  const list=targets(a,275),t=list.find(e=>cursed.has(e))||list[0];
  const dest=t||player,d=dist(a,dest),reach=t?(t===boss?69:43):67;
  if(d>reach){
   const v=Math.min(d-reach,dt*(t?168:200))/d;
   const x=(dest.x-a.x)*v,y=(dest.y-a.y)*v;
   a.face=facing(x,y);a.walk+=dt*13;
   moveO(a,x,y,13);
   // Return to the lantern if the player has gone around a building.
   if(!t&&d>265&&!visible(a,player))Object.assign(a,freeNear(player.x-24,player.y+22));
  }else if(t&&!a.atk){
   a.atk=.98;
   allyAttacking=true;
   try{hit(t,party[4].atk*(cursed.has(t)?1.08:.76),false)}
   finally{allyAttacking=false}
   ring(t.x,t.y,violet,34,.26);
  }
 }
 // A dash shakes moths off the lantern. They tag nearby pursuers but only
 // the separate lamp cast consumes their curse and does burst damage.
 const dash0=dash;
 dash=function(){
  const before=dashCD,result=dash0.apply(this,arguments);
  if(active===3&&dashCD>before)rush=null;
  if(active===4&&dashCD>before){
   for(const e of targets(player,95))curse(e);
   ring(player.x,player.y,violet,95,.32);
  }
  return result;
 };
 function tick(dt){
  G.QGhost?.tick(dt);
  if(cloak>0){
   cloak=Math.max(0,cloak-dt);
   if(cloak>0)player.inv=Math.max(player.inv,dt+.02);
  }
  if(rush)dive(dt);
  if(ally)summonTick(dt);
  for(const t of cursed)if(t.dead||(t.curse72-=dt)<=0){delete t.curse72;cursed.delete(t)}
  for(let i=arcs.length-1;i>=0;i--)if((arcs[i].left-=dt)<=0)arcs.splice(i,1);
  // Steer only the central moth. Outer moths preserve the fan, and the
  // central one loses lock if the target disappears around hard cover.
  if(active===4)for(const q of projectiles){
   const t=q.duo===4&&q.target;
   if(!t)continue;
   if(t.dead||!visible(q,t)){q.target=null;continue}
   const a=Math.atan2(q.vy,q.vx),b=Math.atan2(t.y-q.y,t.x-q.x);
   const angle=a+clamp(Math.atan2(Math.sin(b-a),Math.cos(b-a)),-4*dt,4*dt);
   q.vx=402*Math.cos(angle);q.vy=402*Math.sin(angle);
  }
 }
 function queueAlly(add){
  const a=ally;
  if(!a)return;
  add(a.x,a.y,()=>{
   ctx.save();
   const [x,y]=pr(a.x,a.y),lift=J.reduce?0:Math.abs(Math.sin(a.walk))*2;
   const alpha=clamp(Math.min(a.left,10-a.left)*5,0,1);
   shadow3(a.x,a.y,14);
   G.Q72Art.draw(ctx,a.left>9.55?'rider.marked':'rider.turned',
    x,y-lift,62,a.face,alpha,J.reduce?0:a.face*(a.atk>.81?.15:.04*Math.cos(a.walk)));
   const r=(a.left/10)*Math.PI*2;
   ctx.strokeStyle=violet;ctx.lineWidth=2;ctx.beginPath();
   ctx.ellipse(x,y,16,7,0,-Math.PI*.5,r-Math.PI*.5);ctx.stroke();
   ctx.restore();
  });
 }
 function drawProjectile(q){
  const [x,y]=pr(q.x,q.y,q.z),a=Math.atan2(ID*depth(q.vx,q.vy),IX*q.vx+IY*q.vy);
  const wing=J.reduce?0:Math.sin(q.life*34);
  if(q.duo===5)return G.QGhost.projectile(ctx,q,x,y,a);
  if(q.duo===3){
   ctx.save();ctx.translate(x,y);ctx.rotate(a);
   ctx.strokeStyle=q.color;ctx.lineWidth=1.4;ctx.beginPath();
   ctx.moveTo(-26,0);ctx.lineTo(-8,0);ctx.stroke();
   G.Q72Art.draw(ctx,'knife',0,0,10);
   ctx.restore();
  }else{
   light(x,y,17,'#cf88ff88');
   G.Q72Art.draw(ctx,'moth',x,y+wing*2,17,1,1,wing*.26);
  }
 }
 function drawBolt(a){
  if(a.bind){
   if(a.bind.dead)return;
   const [x,y]=pr(a.bind.x,a.bind.y,18),f=a.left/.38;
   ctx.save();ctx.globalAlpha*=Math.min(1,f*3);
   for(let i=0;i<2;i++){
    ctx.beginPath();ctx.ellipse(x,y-11*i,16+18*f,7,(i-.5)*.45,.4,6);
    ctx.strokeStyle='#071323';ctx.lineWidth=4;ctx.stroke();
    ctx.strokeStyle=a.color;ctx.lineWidth=1.5;ctx.stroke();
   }
   ctx.restore();return;
  }
  const [x,y]=pr(a.x,a.y,35),[u,v]=pr(a.u,a.v,35);
  ctx.save();ctx.globalAlpha*=a.left/.21;
  if(a.color==='#19dfff'){
   G.Q995Jet?.ray(ctx,x,y,u,v);
   ctx.restore();return;
  }
  ctx.beginPath();ctx.moveTo(x,y);
  for(let i=1;i<7;i++){
   const sign=J.reduce?0:i%2?1:-1;
   ctx.lineTo(x+(u-x)*i/7+sign*4,y+(v-y)*i/7-sign*6);
  }
  ctx.lineTo(u,v);ctx.lineWidth=4;ctx.strokeStyle=a.color+'80';ctx.stroke();
  ctx.lineWidth=1.4;ctx.strokeStyle='#fffbd9';ctx.stroke();ctx.restore();
 }
 const oldPaint=FX.paint;
 FX.paint=function(){
  if(mode==='play'&&(active>=3||cursed.size||arcs.length)){
   ctx.save();
   for(const q of projectiles)if(q.duo&&inView(q.x,q.y,48))drawProjectile(q);
   for(const t of cursed)if(!t.dead&&inView(t.x,t.y,100)){
    const [x,y]=pr(t.x,t.y,t===boss?80:t.type==='fly'?55:31);
    const wing=J.reduce?0:Math.sin(13*t.curse72);
    light(x+13,y,13,'#fdb84fa0');
    G.Q72Art.draw(ctx,'moth',x+13,y+wing,15,1,clamp(t.curse72*2,0,1),wing*.24);
   }
   // Same clock as stealth. The arc vanishes on the frame a knife or
   // Xuyên ảnh consumes the bonus. Keep it readable above overlapping foes.
   if(active===3&&cloak>0){
    const [x,y]=pr(player.x,player.y);
    const a=-Math.PI*.5,b=a+Math.PI*2*cloak/cloakSeconds;
    ctx.lineCap='round';ctx.lineWidth=5;ctx.strokeStyle='#041426';
    ctx.beginPath();ctx.ellipse(x,y+1,25,11,0,0,2*Math.PI);ctx.stroke();
    ctx.lineWidth=2.6;ctx.strokeStyle=cloak>.55?'#92eaff':tint(volt);
    ctx.beginPath();ctx.ellipse(x,y+1,25,11,0,a,b);ctx.stroke();
    ctx.fillStyle='#ffffce';ctx.beginPath();
    ctx.arc(x+25*Math.cos(b),y+1+11*Math.sin(b),2.6,0,Math.PI*2);ctx.fill();
   }
   for(const a of arcs)drawBolt(a);
   ctx.restore();
  }
  return oldPaint.apply(this,arguments);
 };
 G.Q72Duo=Object.freeze({aim,fire,collide,support,cast,tick,queueAlly,pose,reset,
  skillSpec:(i,k)=>i===5?G.QGhost.skills[k]:specs[i][k],hidden:()=>cloak>0,get rushing(){return !!rush},
  get ally(){return ally},get allyAttacking(){return allyAttacking}});
})();

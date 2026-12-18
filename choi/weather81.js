// Mùa nước nổi · The same world-space footprints drive both art and contact.
// No real-time timers, loot changes or new colliders. All state expires on exit.
(()=>{
 'use strict';
 const G=globalThis,A=G.Q81Atlas;
 if(!A)return;
 let field=null;
 const plan=q4MakePlan;
 q4MakePlan=function(c){return A.apply(c,plan.apply(this,arguments))};
 // Preferred solid lots, checked by the existing layout/door reachability pass.
 function lot(s,kind,k,r,tries){
  if(tries>2||!A.maps[s.theme])return null;
  const L=r.x0+174,R=r.x1-k.w-166,B=r.y1-k.d-22,T=r.y0+18;
  switch(s.theme){
   case 'phao81':return kind==='container'?{x:L,y:B}:{x:R,y:T};
   case 'mai81':return kind==='tower'?{x:R,y:B}:{x:L,y:T};
   case 'lo81':return kind==='power'?{x:R,y:T}:{x:L,y:T};
   case 'cho81':return kind==='stall'?{x:L,y:B}:{x:R,y:B};
   case 'rap88':return kind==='rap88A'?{x:L,y:T}:{x:R,y:T+48};
   case 'lan88':return kind==='lan88A'?{x:R-42,y:T}:{x:L,y:B};
   case 'da88':return kind==='da88A'?{x:L,y:(T+B)/2}:{x:R,y:T};
   case 'bong88':return kind==='bong88A'?{x:L,y:T}:{x:R,y:B};
  }
 }
 const current=()=>field&&field.spec===Q4.spec&&field.contract===ldContract&&ldAccepted&&!ldRewarded?field:null;
 const live=r=>r&&mode==='play'&&!Q4.clear&&!document.hidden&&!U4.expanded&&party[active]?.hp>0&&
  !G.Q64Meteor?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q444StreetHub?.active;
 const inside=(p,o)=>((o.x-p.x)/p.rx)**2+((o.y-p.y)/p.ry)**2<=1;
 const patch=(r,o)=>r.patches.find(p=>inside(p,o));
 const above=o=>o.z>8||o.dash>0||o.ground===false;
 const inPatch=o=>{const r=current();return !!(r?.sewer&&!above(o)&&patch(r,o))};
 const warning=()=>{const r=current();return !!(G.Q88Field?.warning()||r&&!r.sewer&&r.phase!=='calm'&&r.theme!=='mai81'&&!Q4.clear)};
 // Choose reachable, obstacle-free patches without hiding a door, pickup,
 // director objective, field service or either end of the room.
 function place(r,fx,fy,rx,ry){
  const {x0,y0,x1,y1}=Q4.R,ax=x0+(x1-x0)*fx,ay=y0+(y1-y0)*fy;
  const fixed=[...ldLocations,...crystals,...specimens,...heals];
  const action=G.Q80Streets?.current()?.point;
  const tasks=G.Q80Director?.state?.task?.steps||[];
  for(const scale of [1,.76,.58]){
   let best=Infinity,site;
   for(const [x,y] of Q4.cells){
    const score=(ax-x)**2+(ay-y)**2;
    const w=rx*scale,h=ry*scale;
    if(score>=best||x<x0+165||x>x1-126||y<y0+h+35||y>y1-h-35||!clearAt(x,y,Math.max(w,h)+3))continue;
    const p={x,y,rx:w,ry:h};
    if(action&&dist(action,p)<Math.max(w,h)+48||tasks.some(t=>dist(t,p)<Math.max(w,h)+76))continue;
    if(fixed.some(o=>dist(p,o)<Math.max(w,h)+16))continue;
    if(r.patches.some(v=>((x-v.x)/(w+v.rx+18))**2+((y-v.y)/(h+v.ry+18))**2<1))continue;
    best=score;site=p;
   }
   if(site){r.patches.push(site);return}
  }
 }
 Q4.onEnter.push(s=>{
  field=null;
  const m=A.terrain(s.theme);
  if(!m||m.field88||s.special||s.boss||s.practice||s.dem||s.song!=null||s.relay||s.sg||
    !ldAccepted||!ldContract||ldContract.boss||q4StoryRoute(ldContract)||G.Q72Life?.guidedHunt?.()||
    G.Q80Training?.active||G.Q59Tap?.active||G.Q444StreetHub?.active||G.Q76Beat?.training)return;
  const r=field={theme:s.theme,contract:ldContract,spec:s,sewer:m.zone===1,clock:0,dir:1,power:0,
   phase:'calm',cycle:0,patches:[],spent:new WeakSet(),tip:m.tip};
  const [w,h]=r.sewer?[74,55]:s.theme==='phao81'?[102,76]:s.theme==='mai81'?[110,60]:[67,59];
  place(r,.31,.52,w,h);place(r,.70,.49,w,h);place(r,.52,.69,w,h);
  if(s.theme==='lo81'&&r.patches.length>1)r.patches.at(-1).cool=true;
 });
 const mobile=o=>!o.dead&&!o.hide&&!o.lwSpawn&&!o.c80?.buried&&!o.c80?.wing&&
   o.type!=='fly'&&o.type!=='bat'&&!o.meteor64&&!above(o);
 function pace(dx,dy){
  const r=current();
  if(!r)return G.Q88Field?.pace()??1;
  if(!live(r)||above(player))return 1;
  if(r.sewer)return patch(r,player) ? .56 : 1;
  if(r.theme==='mai81'&&r.phase==='active'&&patch(r,player))return 1+.42*r.dir*dx;
  return 1;
 }
 // Slow pursuit only. Forced travel, recoil, lunges and the navigation mesh stay intact.
 const walk=moveO;
 moveO=function(o,dx,dy,radius){
  if(field?.sewer&&o!==player&&o?.type&&o.qKind!=='rac81'&&mobile(o)&&
    !o.c80?.hold&&Math.abs(dx)+Math.abs(dy)<9&&live(current())&&inPatch(o)){
   dx*=.54;dy*=.54;
  }
  return walk.call(this,o,dx,dy,radius);
 };
 const num=(o,s,col)=>G.Q4J?.num(o.x,o.y,66,s,col);
 function hazard(r,p,o,dt){
  const leader=o===player,free=leader?!above(o):mobile(o);
  if(!free)return;
  if(r.theme==='phao81'){
   if(!leader&&(o.c80?.hold||o.qWarn||o.qAI&&o.qState!=='idle'||o.cast||o.bite64))return;
   // The current is weaker than a walk. It cannot sweep someone through a wall.
   moveO(o,0,(leader?86:156)*dt,16);return;
  }
  if(p.cool){
   if(leader){
    const hero=party[active];
    hero.energy=Math.min(100,hero.energy+22*dt);
   }else o.marked=Math.max(o.marked||0,1.6);
   return;
  }
  if(r.spent.has(o))return;
  r.spent.add(o);
  if(leader){
   if(o.inv>0||ldHas('hazard')||shield>0||r.safe)return;
   const hero=party[active],n=r.theme==='cho81'?16:10;
   const spent=Math.min(Math.floor(hero.energy),n);
   if(spent>0){hero.energy-=spent;num(player,'−'+spent+' EN','#ffbb6e')}
  }else if(r.theme==='cho81'){
   o.stun=Math.max(o.stun||0,1.55);o.marked=Math.max(o.marked||0,3);
   num(o,'GIẬT ĐIỆN','#a0ebff');
  }else{
   // Hot grates soften, but never kill. XP and samples stay on the normal kill path.
   o.hp=Math.max(1,o.hp-Math.min(30,Math.ceil(o.max*.18)));
   o.marked=Math.max(o.marked||0,4);
   num(o,'BỎNG','#ffac65');
  }
 }
 function tick(r,dt){
  r.clock+=dt;
  if(!r.advised&&r.clock>1.1&&toastTimer<=.15&&G.Q80?.notice){G.Q80.notice(r.tip,3.5);r.advised=true}
  if(r.sewer){
   const stuck=inPatch(player);
   if(stuck&&!r.stuck&&(!r.said||r.clock-r.said>4)){
    num(player,'LƯỚT QUA RÁC','#d1e981');r.said=r.clock;
   }
   r.stuck=stuck;return;
  }
  const wind=r.theme==='mai81',water=r.theme==='phao81';
  const cycle=wind?7:7.8,activeFor=wind?3:water?2:1.2;
  const t=r.clock%cycle,start=cycle-activeFor;
  r.cycle=Math.floor(r.clock/cycle);r.dir=wind&&r.cycle%2?-1:1;
  const prev=r.phase;
  r.phase=t<start-1.65?'calm':t<start?'warn':'active';
  r.power=r.phase==='active'?1:r.phase==='warn'?(t-start+1.65)/1.65:0;
  const here=patch(r,player);
  if(here?.cool)hazard(r,here,player,dt);
  if(r.phase==='calm')return;
  if(r.phase!==prev&&r.phase==='warn'){
   r.spent=new WeakSet();r.safe=false;
  }
  // Do not add an energy penalty or push to an existing attack tell.
  if(G.Q81AI?.busy()||G.Q67Threat?.active||G.Q80Streets?.current()?.hot)r.safe=true;
  if(here&&!here.cool&&r.phase==='warn'&&!wind&&!r.safe&&!r.spent.has(r)){
   num(player,water?'LƯỚT QUA':'NHẢY RA','#ffe0a3');r.spent.add(r);
  }
  if(r.phase!=='active'||wind)return;
  if(here&&!here.cool&&!(water&&r.safe))hazard(r,here,player,dt);
  for(const o of enemies){
   if(!mobile(o))continue;
   const p=patch(r,o);if(p)hazard(r,p,o,dt);
  }
 }
 const step=update;
 update=function(dt){
  const r=current(),playing=live(r);
  const res=step.apply(this,arguments);
  if(playing&&r===current()&&live(r)&&dt>0)tick(r,dt);
  return res;
 };
 const reduced=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const ring=(w,h,fill,ink,l=2)=>{
  ctx.beginPath();ctx.ellipse(0,0,w,h,0,0,Math.PI*2);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(ink){ctx.strokeStyle=ink;ctx.lineWidth=l;ctx.stroke()}
 };
 function stroke(points,c,l){
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
  ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke();
 }
 // Draw in normalized patch space. Fixed details stay still as the camera pans.
 function litter(t){
  ring(70,54,'#1e2014cc','#afb446bb');
  ring(65,50,'#64692777','#1a2016',3);
  for(let j=0;j<16;j++){
   const a=j*2.4,d=Math.sqrt(j/16);
   ctx.save();ctx.translate(Math.cos(a)*54*d,Math.sin(a)*39*d);
   ctx.rotate(a*.23);
   if(j%3===0){
    ring(13,10,'#151d20','#101214');
    stroke([[-10,-4],[-5,-9],[5,-8],[8,-3]],'#687564',2);
    stroke([[-2,-8],[1,-13],[6,-14]],'#a99556',3);
   }else{
    ctx.fillStyle=['#a48350','#bbc2a1','#317f66','#853e27'][j%4];
    ctx.fillRect(-5,-4,10,8);ctx.fillRect(5,-2,4,4);
    ctx.fillStyle='#e7ecbe99';ctx.fillRect(-4,-4,3,8);
   }
   ctx.restore();
  }
  for(let j=0;j<5;j++){
   ctx.save();ctx.translate(Math.cos(j*2.51)*55,Math.sin(j*2.51)*38);
   const n=2+(t*4+j)%5;ring(n,n*.78,'#c2de5455','#def79ca8',1.5);ctx.restore();
  }
 }
 function flow(r,t,wind,v){
  const col=wind?'#ffdb88':'#76f7f5';
  ring(70,54,wind?'#e3952921':'#0c4d689e',col+'a2',1.6);
  ctx.save();ctx.clip();
  ctx.globalAlpha*=.44+v*.56;
  if(wind)ctx.scale(r.dir,1);
  else {ctx.scale(1,.77);ctx.rotate(Math.PI/2)}
  const off=t*(14+v*30)%39;
  for(let j=-3;j<=3;j++){
   const x=(j*13+off)%39-32,y=j*14;
   stroke([[x-43,y],[x-11,y-2],[x+7,y]],col+'bb',1.5);
   stroke([[x+18,y+3],[x+68,y+2]],col+'88',1);
  }
  for(let j=-2;j<=1;j++){
   const x=39*j+off;
   stroke([[x-9,-17],[x+1,0],[x-9,17]],'#18374599',6);
   stroke([[x-9,-17],[x+1,0],[x-9,17]],col,3);
  }
  ctx.restore();
 }
 function electric(t,v,on){
  ring(70,54,'#102747cc',v?'#ffd75a':'#61a8da',2+2*v);
  ctx.save();ctx.clip();
  for(let i=0;i<13;i++){
   const x=51*Math.sin(t*1.8+i*5),y=i*8-51;
   stroke([[x-14,y],[x+13,y]],i%3?'#91c5ff99':'#ff7ceb99',2);
  }
  if(on)for(let i=0;i<5;i++){
   ctx.rotate(Math.PI*.4);
   stroke([[12,0],[34,Math.sin(12*t+i)*14],[44,2],[72,-9]],'#b5f4ff',3);
  }
  const mark=[[1,-27],[-16,5],[11,2],[-5,26]];
  stroke(mark,'#11141e',11);stroke(mark,v?'#ffeb7f':'#84d3fa',6);
  ctx.restore();
 }
 function grate(cool,t,v){
  const c=cool?'#78f9ed':'#ff7c38';
  ring(70,54,'#0c1013ea',c,2.5);
  ring(61,46,cool?'#2eb3be':'#9e3020','#584843',5);
  ctx.save();ctx.clip();
  ctx.globalAlpha*=.45+.55*v;
  for(let i=0;i<10;i++){
   const x=i*12-53;
   stroke([[x,49],[x,11*Math.sin(i+t*5)],[x+2,-48]],cool?'#abfcff':'#ffc35c',6);
  }
  ctx.restore();ring(61,46);ctx.clip();
  for(let x=-55;x<=55;x+=11){
   ctx.fillStyle='#19191d';ctx.fillRect(x-3,-48,7,96);
   ctx.fillStyle='#9d8565';ctx.fillRect(x-3,-48,1.4,96);
  }
  ring(22,22,'#10181deb',c);
  if(cool){
   stroke([[-12,0],[12,0]],c,6);stroke([[0,-12],[0,12]],c,6);
  }else for(let i=-1;i<=1;i++){
   const x=i*9;stroke([[x,11],[x+3,4],[x-1,-5],[x+1,-12]],c,3.5);
  }
 }
 function paint(){
  G.Q88Field?.paint();
  const r=current();if(!r||G.Q64Meteor?.active)return;
  const t=reduced?.matches||G.Q4J?.state?.reduce?0:r.clock;
  const v=Q4.clear?0:r.power,on=v===1;
  for(const p of r.patches){
   const [x,y]=pr(p.x,p.y,0);
   if(x< -160||x>VW+160||y< -120||y>VH+120)continue;
   ctx.save();ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,x,y);
   ctx.scale(p.rx/70,p.ry/54);ctx.lineJoin='round';
   if(Q4.clear)ctx.globalAlpha*=.32;
   if(r.sewer)litter(t);
   else if(r.theme==='cho81')electric(t,v,on);
   else if(r.theme==='lo81')grate(p.cool,t,v);
   else flow(r,t,r.theme==='mai81',v);
   if(v&&!p.cool)ring(70,54,null,on?'#fff1a0':'#ffbf55',1.5+v*3);
   ctx.restore();
  }
 }
 G.Q81Weather={current,paint,pace,inPatch,warning,lot};
})();

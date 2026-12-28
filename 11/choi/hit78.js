// ĐÒN TRÚNG 78. The ~300 ms around a landed hit, read at a glance:
// a silhouette flash on the victim (white, then the attacker's ink), a squash
// toward the blow, a short collision-safe slide, sparks thrown along the line
// of the strike in the attacker's colour, a slightly longer hit-stop, and
// damage numbers that pop, carry a coloured rim and drift away from the hero.
// Wraps hitEnemy/hitBoss/mob25/drawBoss25/update/draw; never touches stats,
// hitboxes or saves. Original code and shapes only.
(()=>{
 'use strict';
 const G=globalThis;
 if(typeof hitEnemy!=='function'||typeof mob25!=='function'||typeof draw!=='function'||!G.Q4J)return;
 const J=G.Q4J.state;
 const touch=(()=>{try{return matchMedia('(hover: none), (pointer: coarse)').matches||navigator.maxTouchPoints>0}catch(e){return false}})();
 const calm=()=>!!J.reduce||document.body.classList.contains('ui57-still');
 const cl=x=>x<0?0:x>1?1:x,out=x=>1-(1-cl(x))**3,TAU=Math.PI*2;
 // [core, ink, shade]. Duy: blood and iron. Dũng: camera flash. Linh: moon crystal.
 const INK=[
  ['#fff1ec','#ff2b36','#8f99a6'],
  ['#ffffff','#7cf4ff','#d9fbff'],
  ['#ffffff','#a9d6ff','#e4f3ff'],
  ['#fffbe0','#ffe568','#c7a43c'],
  ['#fff4ff','#dc99ff','#8a5bc4'],
  ['#f2fffb','#8ce9d5','#4c9e8c'],
  ['#fff7d8','#ffc07c','#c7583a'],['#f6ffff','#9de5fe','#428cbb'],
  ['#fff8e3','#ffcd77','#b74551'],['#effefc','#84ffe3','#8872da']
 ];
 const OUTLINE='#120a10';
 const sea=['#ebffff','#46c9ff','#387bff'],moon=['#fff9e0','#c0afff','#91f9d6'];
 const ink=i=>(i===0||i===3)&&G.Q59FX?.cosmetic?.(i)?sea:i===2&&G.Q59FX?.cosmetic?.(i)?moon:INK[i]||INK[0];

 // ---------- Pools (preallocated; no per-hit allocation) ----------
 const MAXP=touch?26:52,MAXS=6,MAXF=touch?4:8;
 const parts=Array.from({length:MAXP},()=>({life:0,max:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,len:0,w:0,col:'',kind:0}));
 const stars=Array.from({length:MAXS},()=>({ex:0,ey:0,life:0,max:0,x:0,y:0,z:0,ang:0,r:0,c:0,hero:0,kill:0,dir:1}));
 let pi=0,si=0;
 function spark(x,y,z,vx,vy,vz,len,w,col,kind,max){
  const p=parts[pi];pi=(pi+1)%MAXP;
  p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.len=len;p.w=w;p.col=col;p.kind=kind;p.life=p.max=max;
 }
 // Enemies currently flashing; capped so a crowd never multiplies draw calls.
 const flashing=new Set();

 // ---------- Hit bookkeeping ----------
 function heightOf(e){
  if(e===G.boss)return G.Q59Size?.height({type:'boss'})??132;
  return G.Q59Size?.height(e)||52;
 }
 function land(e,own,dead,dealt){
  if(!e||!player||mode!=='play')return;
  const hero=own?active:-1;
  const dx=e.x-player.x,dy=e.y-player.y,d=Math.hypot(dx,dy)||1;
  // Screen direction of the blow (x right, y down) for numbers and squash.
  const sx=IX*dx+IY*dy,sdir=Math.abs(sx)<2?(player.face||1):Math.sign(sx);
  const big=e===G.boss,heavy=dead||J.fin||dealt>=Math.max(40,(party[active]?.atk||26)*1.5);
  // 1. Flash + squash timers on the victim (render only).
  if(flashing.size<MAXF||flashing.has(e)){
   e.h78f=calm()?.07:.15;e.h78hero=hero;e.h78dir=sdir;e.h78k=heavy?1:.7;flashing.add(e);
  }
  if(!own)return;
  // 2. Slightly longer hit-stop: normal contact holds about a frame and a half; longer pauses made combos stutter.
  J.stop=Math.max(J.stop||0,big&&dead?0:dead?.06:heavy?.048:big?.028:.024);
  // 3. Short slide away from the hero (collision-safe, never the boss or a guarding tank).
  if(!big&&!dead&&!e.c80?.hold&&!(e.frozen>0)&&!(e.qAI==='tank'&&e.qState==='guard')){
   const k=(heavy?150:95)*(e.type==='fly'?1.2:1);
   e.h78vx=dx/d*k;e.h78vy=dy/d*k;e.h78t=.11;
  }
  if(calm())return;
  // 4. Sparks along the strike line, from the contact point on the hero's side.
  const h=heightOf(e),fly=e.c80?.wing?e.z:e.type==='fly'?32:0,z=fly+h*(big?.5:.56);
  const cx=e.x-dx/d*(big?20:8),cy=e.y-dy/d*(big?20:8);
  const c=ink(hero),ux=dx/d,uy=dy/d;
  const st=stars[si];si=(si+1)%MAXS;
  st.x=cx;st.y=cy;st.ex=e.x;st.ey=e.y;st.z=z;st.life=st.max=dead?.2:heavy?.15:.12;st.hero=hero;st.kill=dead?1:0;st.dir=sdir;
  // Dấu tiếp xúc đi theo góc chiếu thật. Không lấy ngẫu nhiên của trận để vẽ.
  st.ang=Math.atan2((-IY*ux+IX*uy)*.55,IX*ux+IY*uy);
  st.r=(heavy?21:13)*(big?1.35:1)*(touch?1.08:1);st.heavy=heavy;
  const n=dead?7:heavy?5:3;
  for(let j=0;j<n;j++){
   const side=j%2===1?1:-1,lane=Math.ceil(j/2),a=side*lane*(dead?.41:.32);
   const ca=Math.cos(a),sa=Math.sin(a);
   const vx=ux*ca-uy*sa,vy=ux*sa+uy*ca,sp=(dead?268:204)*(1-.13*lane);
   const kind=hero===2||hero===8?2:hero===0&&j%3===2?3:hero===1&&j%2?1:0;
   spark(cx,cy,z+side*lane,vx*sp,vy*sp,(kind===3?52:86)+side*lane*16,
    kind===2?5:11-lane*1.5,kind===2?3:1.55,j===0?c[0]:kind===3?c[2]:c[1],kind,(dead?.29:.21)-lane*.022);
  }
 }
 // Re-dress fresh damage numbers from juice444: keep its lifetime and slot
 // placement, draw them here with a pop, a coloured rim and a drift.
 const DIG=/^\d+$/;
 function dressNumbers(hero,sdir,crit){
  for(const n of J.nums){
   if(n.t!==0||n.txt===''||!DIG.test(n.txt))continue;
   n.h78=n.txt;n.txt='';n.h78hero=hero;n.group1393=hero>=0&&!!G.Q1393?.compact;n.h78dir=sdir;n.h78crit=crit;n.h78big=n.big;
  }
 }
 function wrapHit(fn,isBoss){
  return function(a,b,c){
   const e=isBoss?G.boss:a,own=isBoss?(b!==false):(c!==false);
   if(!e||e.dead)return fn.apply(this,arguments);
   const hp=e.hp,len=J.nums.length;
   const r=fn.apply(this,arguments);
   const dealt=hp-Math.max(0,e.hp);
   if(dealt>0){
    try{
     land(e,own,!!e.dead,dealt);
     if(own)G.Q1393?.land(e,dealt);
     if(J.nums.length||len){
      const sx=IX*(e.x-player.x)+IY*(e.y-player.y);
      const crit=J.nums.some(n=>n.t===0&&n.big&&DIG.test(n.txt));
      dressNumbers(own?active:-1,Math.abs(sx)<2?(player.face||1):Math.sign(sx),crit);
     }
    }catch(err){}
   }
   return r;
  };
 }
 hitEnemy=wrapHit(hitEnemy,false);
 if(typeof hitBoss==='function')hitBoss=wrapHit(hitBoss,true);

 // ---------- Silhouette flash + squash, applied to the victim's own image ----------
 const off=document.createElement('canvas'),og=off.getContext('2d');
 const real=CanvasRenderingContext2D.prototype.drawImage;
 let cur=null;
 function flashDraw(im,...a){
  const e=cur;
  let dx,dy,dw,dh;
  if(a.length===8){dx=a[4];dy=a[5];dw=a[6];dh=a[7]}
  else if(a.length===4){dx=a[0];dy=a[1];dw=a[2];dh=a[3]}
  else{dx=a[0];dy=a[1];dw=im.width;dh=im.height}
  if(!e||!(Math.abs(dh)>=22)||!(im instanceof HTMLImageElement||im instanceof HTMLCanvasElement||(G.ImageBitmap&&im instanceof ImageBitmap)))return real.call(this,im,...a);
  const k=1-e.h78f/(calm()?.07:.15); // 0 → 1 over the flash
  this.save();
  const pose=G.Q14Beasts?.pose(G.V10Cast?.stamp?.(im,a),e.frozen?null:J.clock,dx,dy,dw,dh,e,a.length===8);
  if(pose){
   if(pose.left){this.translate(pose.x*2+pose.w,0);this.scale(-1,1)}
   im=pose.im;a=[dx=pose.x,dy=pose.y,dw=pose.w,dh=pose.h];
  }
  if(!calm()){
   // Squash toward the blow for 50 ms, rebound, settle. Anchor at the feet.
   const s=e.h78k*(k<.33?Math.sin(k/.33*Math.PI*.5):Math.cos((k-.33)/.67*Math.PI*.5)*Math.cos((k-.33)*9));
   const ax=dx+dw/2,ay=dy+dh,lean=e.h78dir*s*.1*Math.sign(dw||1);
   this.translate(ax,ay);this.transform(1+.13*s,0,-lean*.6,1-.11*s,0,0);this.translate(-ax,-ay);
  }
  real.call(this,im,...a);
  // White for the first third, then the attacker's ink, fading out.
  const alpha=k<.34?.92:.8*(1-(k-.34)/.66);
  if(alpha>.03){
   const m=this.getTransform(),sc=Math.max(.5,Math.min(3,Math.hypot(m.a,m.b)));
   const W=Math.min(400,Math.ceil(Math.abs(dw)*sc)),H=Math.min(400,Math.ceil(Math.abs(dh)*sc));
   if(W>1&&H>1){
    if(off.width<W)off.width=W;if(off.height<H)off.height=H;
    og.globalCompositeOperation='source-over';og.clearRect(0,0,W,H);
    if(a.length===8)real.call(og,im,a[0],a[1],a[2],a[3],0,0,W,H);else real.call(og,im,0,0,W,H);
    og.globalCompositeOperation='source-in';
    og.fillStyle=k<.34?'#ffffff':ink(e.h78hero)[1];og.fillRect(0,0,W,H);
    this.globalAlpha*=alpha;
    real.call(this,off,0,0,W,H,dx,dy,dw,dh);
   }
  }
  this.restore();
 }
 function withFlash(fn){
  return function(e){
   const t=e&&e.h78f>0?e:null;
   if(!t||cur)return fn.apply(this,arguments);
   cur=t;ctx.drawImage=flashDraw;
   try{return fn.apply(this,arguments)}finally{cur=null;delete ctx.drawImage}
  };
 }
 mob25=withFlash(mob25);
 if(typeof drawBoss25==='function')drawBoss25=withFlash(drawBoss25);

 // ---------- Clock ----------
 const update0=update;
 update=function(dt){
  const r=update0.apply(this,arguments);
  if(mode!=='play'){return r}
  const sim=J.simDelta76?J.simDelta76(dt):dt;
  for(const e of flashing){
   e.h78f-=dt;
   if(e.h78t>0&&!e.dead&&!e.c80?.hold&&sim>0){
    const k=Math.min(sim,e.h78t);e.h78t-=k;
    const f=e.h78t/.11;moveO(e,e.h78vx*k*f*1.6,e.h78vy*k*f*1.6,14);
   }
   if(!(e.h78f>0)&&!(e.h78t>0)){e.h78f=0;flashing.delete(e)}
  }
  for(const p of parts)if(p.life>0){
   p.life-=dt;const drag=p.kind===2?.9:.86;
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz-=(p.kind===3?520:p.kind===2?90:300)*dt;
   p.vx*=drag**(dt*60);p.vy*=drag**(dt*60);if(p.z<0){p.z=0;p.vz*=-.3}
  }
  for(const s of stars)if(s.life>0)s.life-=dt;
  return r;
 };
 if(G.Q4?.onEnter)Q4.onEnter.push(()=>{for(const e of flashing){e.h78f=0;e.h78t=0}flashing.clear();for(const p of parts)p.life=0;for(const s of stars)s.life=0});

 // ---------- Paint ----------
 function star4(x,y,r,ang,fill,rim){
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);
  ctx.beginPath();
  for(let j=0;j<8;j++){const rr=j%2?r*.2:(j%4?r*.62:r),a=j*TAU/8;j?ctx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr*.82):ctx.moveTo(rr,0)}
  ctx.closePath();ctx.lineWidth=3;ctx.strokeStyle=OUTLINE;ctx.stroke();ctx.fillStyle=rim;ctx.fill();
  ctx.scale(.55,.55);ctx.fillStyle=fill;ctx.fill();
  ctx.restore();
 }
 function paintStar(s){
  const k=1-s.life/s.max,c=ink(s.hero),q=pr(s.x,s.y,s.z);
  ctx.globalAlpha=k<.5?1:1-(k-.5)*2;
  if(s.heavy){
   // Hai gợn sáng từ chân mục tiêu khi trúng đòn nặng.
   const ground=pr(s.ex,s.ey,0),radius=s.r*(.5+out(k)*1.24);
   ctx.globalAlpha=.65*(1-k);ctx.lineWidth=2.4-k;ctx.strokeStyle=c[1];
   for(const a of [0,Math.PI]){
    ctx.beginPath();ctx.ellipse(ground[0],ground[1],radius,radius*.37,0,a-.82,a+.86);ctx.stroke()
   }
   ctx.globalAlpha=k<.5?1:1-(k-.5)*2;
  }
  if(s.hero===1&&k<.6){
   // Camera flash: a hard white disc with a cyan iris ring.
   const r=s.r*(.7+.9*out(k));
   ctx.fillStyle='#ffffff';ctx.globalAlpha=.6*(1-k/.6);ctx.beginPath();ctx.ellipse(q[0],q[1],r,r*.8,0,0,TAU);ctx.fill();
   ctx.globalAlpha=1-k/.6;ctx.lineWidth=2.5;ctx.strokeStyle=c[1];ctx.beginPath();ctx.ellipse(q[0],q[1],r*1.25,r,0,0,TAU);ctx.stroke();
   ctx.globalAlpha=k<.5?1:1-(k-.5)*2;
  }
  if(s.kill&&s.hero!==1&&k<.45){
   // Kill pop: one hard white disc behind the star, gone in ~90 ms.
   const r=s.r*(.55+.75*out(k/.45)),b=pr(s.ex,s.ey,s.z);
   ctx.globalAlpha=.53*(1-k/.45);ctx.fillStyle=c[0];
   ctx.beginPath();ctx.ellipse(b[0],b[1],r,r*.85,0,0,TAU);ctx.fill();
   ctx.lineWidth=3;ctx.strokeStyle=c[1];ctx.stroke();
  }
  ctx.globalAlpha=k<.5?1:1-(k-.5)*2;
  star4(q[0],q[1],s.r*(k<.25?.6+1.6*k:1-.9*(k-.25)/.75)*(s.kill?1.35:1),s.ang,c[0],c[1]);
 }
 function paintSpark(p){
  const k=1-p.life/p.max,q=pr(p.x,p.y,p.z);
  const v=Math.hypot(p.vx,p.vy)||1,L=p.len*(1-k*.6);
  const ux=(IX*p.vx+IY*p.vy)/v,uy=(-IY*p.vx+IX*p.vy)/v*(typeof ID==='number'?ID:.6)-p.vz/v*.4;
  const ul=Math.hypot(ux,uy)||1,ex=q[0]-ux/ul*L,ey=q[1]-uy/ul*L;
  ctx.globalAlpha=k<.6?1:1-(k-.6)/.4;
  if(p.kind===2){
   // Moon crystal: a small spinning diamond.
   const r=p.w*(1-k*.5);
   ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(k*7+p.len);
   ctx.beginPath();ctx.moveTo(0,-r*1.6);ctx.lineTo(r,0);ctx.lineTo(0,r*1.6);ctx.lineTo(-r,0);ctx.closePath();
   ctx.lineWidth=1.6;ctx.strokeStyle='#1c2a44';ctx.stroke();ctx.fillStyle=p.col;ctx.fill();ctx.restore();
   return;
  }
  ctx.lineCap='round';
  ctx.strokeStyle=OUTLINE;ctx.lineWidth=p.w+1.6;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(q[0],q[1]);ctx.stroke();
  ctx.strokeStyle=p.col;ctx.lineWidth=p.w;ctx.stroke();
 }
 const RIM=['#ff2b36','#5feaff','#8fc8ff','#ffd84a','#d08cff','#6fe0c6'];
 function paintNumbers(){
  const base=VW<VH?17:16;
  ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineJoin='round';
  for(const n of J.nums){
   if(!n.h78||n.txt!==''||n.group1393)continue;
   const k=n.t/n.max,crit=n.h78crit&&n.h78big;
   const q=pr(n.x,n.y,n.z);
   const pop=calm()?1:k<.12?1.55-.55*out(k/.12):1;
   const rise=calm()?18*k:38*out(k*1.4),drift=calm()?0:n.h78dir*10*out(k*1.6);
   const x=Math.round(q[0]+(n.dx||0)+drift),y=Math.round(q[1]+(n.dy||0)-rise);
   const size=Math.round((crit?base*1.24:base)*pop);
   ctx.globalAlpha=k<.62?1:Math.max(0,1-(k-.62)/.38);
   ctx.font='800 '+size+'px "Q444 Ben Tau Punk", "Q444 Ben Tau", QUI, sans-serif';
   const txt=crit?n.h78+'!':n.h78,hero=n.h78hero;
   const rim=hero<0?'#6fd8b4':G.Q59FX?.cosmetic?.(hero)?.[1]||(crit?'#ff5a2a':RIM[hero]||RIM[0]);
   // Two broken brush marks underline a critical. Length follows the number
   // of digits without measuring a moving string on every frame.
   if(crit){
    const w=(.18+.24*txt.length)*size;
    ctx.beginPath();ctx.moveTo(x-w-4,y+3);ctx.lineTo(x+w+4,y-2);
    ctx.lineTo(x+w-2,y+3);ctx.lineTo(x-w-1,y+5);
    ctx.moveTo(x+w*.14,y+6);ctx.lineTo(x+w+2,y+4);ctx.lineTo(x+w-4,y+7);
    ctx.fillStyle=rim;ctx.fill()
   }
   ctx.lineWidth=size*.28;ctx.strokeStyle=OUTLINE;ctx.strokeText(txt,x,y);
   ctx.lineWidth=size*.1;ctx.strokeStyle=rim;ctx.strokeText(txt,x,y+.5);
   ctx.fillStyle=k<.06&&!calm()?'#ffffff':hero<0?'#c9f5e4':crit?'#ffe36a':'#fff6ea';ctx.fillText(txt,x,y);
  }
 }
 const draw0=draw;
 draw=function(t){
  const r=draw0.apply(this,arguments);
  if(mode!=='play'||!player||(G.Q4&&Q4.fade>0))return r;
  ctx.save();
  if(!calm())for(const s of stars)if(s.life>0)paintStar(s);
  if(!calm())for(const p of parts)if(p.life>0)paintSpark(p);
  ctx.globalAlpha=1;
  paintNumbers();
  ctx.restore();
  return r;
 };
 G.Q78Hit=Object.freeze({get flashing(){return flashing.size},get sparks(){return parts.filter(p=>p.life>0).length},cap:MAXP});
})();


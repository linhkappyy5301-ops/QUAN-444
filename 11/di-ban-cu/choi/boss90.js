// QUẬN 444 · Đài cộng hưởng. The disc is fixed to the street, not to
// the caster. Its circuits read the same clock and strikes as the game.
(()=>{
 'use strict';
 const G=globalThis,TAU=2*Math.PI;
 if(typeof document==='undefined'||typeof Q4==='undefined'||typeof q4RightWall!=='function')return;
 const reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const quiet=()=>reduce?.matches||G.Q4J?.state?.reduce;
 const unit=n=>Math.max(0,Math.min(n,1));
 const dawn='#fff3bf',ink='#0b151a',brass='#d59957',jade='#77f7bd';
 const visibleRoom=()=>mode==='play'||mode==='pause'||mode==='dying';
 function arc(c,r,a,b,col,w){
  c.beginPath();c.arc(0,0,r,a,b);c.lineWidth=w;c.strokeStyle=col;c.stroke();
 }
 function ring(c,r,col,w){arc(c,r,0,TAU,col,w)}
 function dot(c,x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();
 }
 function glyph(c,pts,col){
  c.beginPath();c.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  c.closePath();c.fillStyle=col;c.fill();
 }
 const pools=new Map();
 function glow(c,x,y,r,col){
  let pool=pools.get(col);
  if(!pool){
   pool=document.createElement('canvas');pool.width=pool.height=72;
   const p=pool.getContext('2d'),g=p.createRadialGradient(36,36,0,36,36,36);
   g.addColorStop(0,col);g.addColorStop(.24,col+'91');g.addColorStop(1,col+'00');
   p.fillStyle=g;p.fillRect(0,0,72,72);
   if(pools.size>=24)pools.delete(pools.keys().next().value);
   pools.set(col,pool);
  }
  c.drawImage(pool,x-r,y-r,r*2,r*2);
 }
 // Patinated cast iron. The outer track is a bronze drum with stylised
 // Lạc birds. A reactor, a twelve-point sun and a stencilled 444 sit inside.
 // Bake once. A local seed keeps weathering independent of encounter RNG.
 let plate;
 function mould(){
  if(plate)return plate;
  const tile=document.createElement('canvas');tile.width=tile.height=656;
  const c=tile.getContext('2d');if(!c)return null;
  let n=444;
  const rand=()=>((n=Math.imul(n,1664525)+1013904223)>>>0)/4294967296;
  c.translate(328,328);
  const metal=c.createLinearGradient(-155,-243,194,274);
  for(const [u,s] of [[0,'#836e4c'],[.2,'#453934'],[.46,'#50736b'],[.57,'#394746'],[.8,'#40332c'],[1,'#725738']])metal.addColorStop(u,s);
  dot(c,0,5,312,'#050f15a8');dot(c,0,0,310,metal);
  for(const [r,col,w] of [[307,ink,6],[302,'#b08457',3],[293,ink,11],[282,'#e8ae62',4],
     [259,'#271e18',33],[241,'#9d794e',3],[231,'#061516',7],[219,'#977f58',2],[154,'#b8b077',2],
     [138,'#12201e',22],[133,'#c98b56',3],[122,'#150f0e',3]])ring(c,r,col,w);
  for(let i=0;i<96;i++){
   c.rotate(TAU/96);
   c.fillStyle=i%4?'#856344':'#d0a574';c.fillRect(-4,-297,8,6);
   c.fillStyle='#121e208c';c.fillRect(-1,-225,2,i%2?8:75);
   c.fillStyle='#dfbb76b3';c.fillRect(-1,-147,3,7);
   if(i%2===0){
    glyph(c,[-14,-217,0,-198,14,-217,9,-217,0,-208,-9,-217],'#C49B6499');
    glyph(c,[-9,-158,0,-169,9,-158],'#10181dcc');
   }
   if(i%4===0){
    // Long beak, plume, wing, tail and feet.
    glyph(c,[31,-268,10,-269,6,-273,-7,-275,1,-270,5,-266,0,-259,-12,-259,-25,-263,-15,-253,-2,-253,-8,-248,-1,-248,9,-258,10,-266],'#c09a5d');
    glyph(c,[-2,-261,-12,-272,-26,-275,-15,-262],'#a97349');
    dot(c,6,-269,1.4,ink);
   }
   if(i%8===0){
    glyph(c,[-26,-70,0,-121,26,-70,0,-49],'#201f1cc9');
    glyph(c,[-21,-70,0,-111,21,-70,0,-59],'#bf9057');
    glyph(c,[0,-107,20,-70,0,-62],'#745540');
    dot(c,0,-185,7,ink);dot(c,0,-186,4,'#867353');
    dot(c,0,-188,2,'#efc383');
   }
  }
  dot(c,0,0,68,ink);ring(c,61,brass,3);ring(c,55,'#735334',2);
  for(const x of [-29,0,29]){
   c.save();c.translate(x,1);
   glyph(c,[-11,8,-11,0,0,-23,7,-23,-3,0,1,0,1,-8,10,-8,10,0,13,0,13,8,10,8,10,20,1,20,1,8],brass);
   c.restore();
  }
  for(let i=0;i<4500;i++){
   const x=rand()*616-308,y=rand()*616-308;if(x*x+y*y>93000)continue;
   c.fillStyle=i%3?'#06141843':'#ead69138';
   c.fillRect(x,y,1+rand()*5,1+rand()*2);
  }
  plate=tile;return plate;
 }
 let stageRing=null;
 Q4.onEnter.push(s=>{
  stageRing=null;
  if(!s.boss||!boss||!Q4.R)return;
  const R=Q4.R,mx=(R.x0+R.x1)/2,my=(R.y0+R.y1)/2;
  const r=Math.min(308,(R.y1-R.y0)*.45,(R.x1-R.x0)*.45);
  // Bias towards the confrontation but stay on the playable paving.
  const x=clamp((mx+boss.x-120)/2,R.x0+r+12,R.x1-r-12);
  const y=clamp((my+boss.y)/2,R.y0+r+12,R.y1-r-12);
  stageRing={s,b:boss,x,y,r,lit:null,phase:1,flare:null,off:null,tile:mould()};
 });
 function groundAt(x,y){
  const p=pr(x,y,1);
  ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,p[0],p[1]);
 }
 const phase=b=>b.song!=null?(b.phase||1):b.hp<b.max*.45?2:1;
 function clock(r){
  const b=r.b;
  if(b.awake&&r.lit===null){r.lit=elapsed;r.flare=elapsed}
  if(phase(b)>r.phase){r.phase=2;r.flare=elapsed}
  if(b.dead&&r.off===null)r.off=elapsed;
 }
 function turntable(r,color,still){
  const {x,y,tile}=r;if(!tile||!inView(x,y,r.r+100))return;
  const dt=still?2:elapsed-r.lit,spin=still?0:dt*.1+(r.phase===2?(elapsed-r.flare)*.16:0);
  const heat=r.lit==null?0:r.off===null?1:still?0:unit(1-(elapsed-r.off)/.68);
  const shine=still?0:unit(1-(elapsed-r.flare)/1.15);
  const reach=1-(1-unit(dt/.95))**3;
  ctx.save();groundAt(x,y);ctx.scale(r.r/310,r.r/310);
  ctx.globalAlpha=.67;ctx.imageSmoothingEnabled=true;
  ctx.drawImage(tile,-328,-328);
  if(heat){
   ctx.globalCompositeOperation='lighter';
   ctx.globalAlpha=heat*(.28+shine*.62);
   ctx.rotate(spin);
   for(let n=0;n<3;n++){
    ctx.rotate(TAU/3);
    const end=reach*(TAU/3-.064);
    arc(ctx,231,0,end,color+'34',20);
    arc(ctx,231,0,end,color,3.2);
    arc(ctx,236,0,end,color+'80',1.5);
    arc(ctx,231,Math.max(0,end-.2),end,dawn,3);
    if(shine)glow(ctx,Math.cos(end)*231,Math.sin(end)*231,36,color);
   }
   ctx.rotate(-spin);
   ctx.globalAlpha=heat*(.43+shine*.35)*reach;
   for(let i=0;i<12;i++){
    ctx.rotate(TAU/12);
    ctx.fillStyle=color;ctx.fillRect(-4,-298,8,8);
    dot(ctx,0,-185,3,dawn);
    if(i%2)continue;
    arc(ctx,290,-.136,.136,color+'72',10);
    glow(ctx,0,-294,38,color);
    dot(ctx,0,-294,4,dawn);
   }
  }
  ctx.restore();
  // The six studs vent a short vertical plume as the drum wakes. Use world
  // height here, not distorted floor vectors. Off once the battle is underway.
  if(heat&&shine&&reach){
   ctx.save();ctx.globalCompositeOperation='lighter';
   for(let i=0;i<6;i++){
    const a=i*TAU/6-TAU/6,rad=294*r.r/310;
    const p=pr(x+rad*Math.cos(a),y+rad*Math.sin(a),1);
    const k=unit((1-shine)*1.5-i*.096);
    ctx.globalAlpha=heat*reach*Math.sin(Math.PI*k)*.68;
    if(!ctx.globalAlpha)continue;
    const h=40+42*k;
    const v=ctx.createLinearGradient(0,p[1],0,p[1]-h);
    v.addColorStop(0,color);v.addColorStop(1,color+'00');
    ctx.fillStyle=v;
    ctx.fillRect(p[0]-5,p[1]-h,10,h);ctx.fillRect(p[0]-1,p[1]-h,2,h);
    ctx.fillStyle=dawn;
    for(let j=0;j<3;j++)ctx.fillRect(p[0]+Math.sin(i+4*j)*8,p[1]-k*(42+j*15),2,4);
   }
   ctx.restore();
  }
 }
 // Accent the existing tell, inside its native hit shape only. No particles
 // or new timers are added to the game. Leave impact contours on top.
 function accent(f,still){
  const k=f.t0?unit(1-f.t/f.t0):1;
  const p=f.done?unit(f.life/.32):1;
  const tone=f.col,hot=f.hot;
  ctx.save();groundAt(f.x,f.y);
  ctx.globalAlpha=(hot?.84:.18+.57*k)*p;
  ctx.globalCompositeOperation='lighter';
  if(f.shape==='line'){
   ctx.rotate(f.a);
   const w=f.dmg?f.w/2+9:48,L=f.L;
   const a=hot?L:L*k;
   ctx.fillStyle=tone+'4a';ctx.fillRect(0,-w*.61,a,w*1.22);
   ctx.fillStyle=hot?dawn:tone;ctx.fillRect(0,-1.4,a,2.8);
   for(let i=26;i<L-5;i+=48){
    const d=Math.min(9,w*.45);
    glyph(ctx,[i-9,-d,i,0,i-9,d,i-3,d,i+6,0,i-3,-d],i<a?dawn:tone);
   }
  }else if(f.shape==='fan'){
   ctx.rotate(f.a);const r=f.r+9,h=f.span*.5;
   const a=hot?r-4:Math.max(1,(r-4)*k);
   arc(ctx,a,-h,h,tone+'70',7);arc(ctx,a,-h,h,dawn,2);
   for(let j=-3;j<=3;j++){
    const v=j*h/3.25;
    dot(ctx,Math.cos(v)*(r-10),Math.sin(v)*(r-10),2.6,tone);
   }
  }else if(f.shape==='circle'){
   const r=f.r+9;
   ctx.rotate(still?0:k*1.1);
   if(hot)glow(ctx,0,0,r,tone);
   for(let i=0;i<4;i++){
    ctx.rotate(Math.PI/2);
    glyph(ctx,[-6,-r+5,6,-r+5,0,-r+14],dawn);
    arc(ctx,r-7,.24,1.33,tone,2);
   }
  }else if(f.shape==='ring'){
   const w=(f.w||16)*.9;
   ring(ctx,f.rr,tone+'75',w*1.8);ring(ctx,f.rr,dawn,2);
  }
  ctx.restore();
 }
 function rotor(b,still){
  if(!b.count76||!Number.isFinite(b.aim76))return;
  const k=unit(1-b.timer/.85);
  ctx.save();groundAt(b.x,b.y);ctx.rotate(b.aim76);
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.35+k*.49;
  for(let i=0;i<b.count76;i++){
   ctx.rotate(TAU/b.count76);
   const a=still?96:62+k*43;
   glyph(ctx,[41,0,a,-5,a+18,0,a,5],'#ff563cc0');
   ctx.fillStyle=dawn;ctx.fillRect(a-5,-1.4,13,2.8);
  }
  ctx.restore();
 }
 // Draw bronze before either back-wall pass so that oil, wires and
 // firecracker fuses are never tinted or concealed by the disc.
 function underlay(){
  const r=stageRing;
  if(r&&r.s===Q4.spec&&r.b===boss&&visibleRoom()){
   clock(r);
   turntable(r,G.Q4B?.SONGS[boss.song]?.col||jade,quiet());
  }
 }
 const rail=G.Q4Street?.rail||q4BackWall;
 function deck(){underlay();return rail.apply(this,arguments)}
 if(G.Q4Street?.rail)G.Q4Street.rail=deck;
 else q4BackWall=deck;
 const base=q4RightWall;
 q4RightWall=function(){
  const r=stageRing;
  if(r&&r.s===Q4.spec&&r.b===boss&&visibleRoom()&&!boss.dead&&boss.awake){
   const still=quiet();
   if(boss.action==='warn')rotor(boss,still);
   if(boss.song!=null)for(const f of Q4B.fx){
    if(f.delay>0||f.shape==='none'||f.caster!==boss||f.shape==='ring'&&f.done)continue;
    accent(f,still);
   }
  }
  return base.apply(this,arguments);
 };
 // A split turbine behind the silhouette. Open only during a real cast or
 // phase transition. Its colour and movement are separate from floor danger.
 function turbine(b,h,col,charge){
  if(!(charge>0)||b.dead||b.hide||b.stun>0||b.frozen>0)return;
  const q=pr(b.x,b.y,b.z||0),r=h*.51,still=quiet(),a=still?0:elapsed;
  const opacity=G.Q59Size?.alpha(b,q,h)??1;
  ctx.save();ctx.translate(q[0],q[1]-h*.46);
  ctx.globalCompositeOperation='lighter';
  ctx.globalAlpha=opacity*.42*charge;
  glow(ctx,0,0,r*1.74,col);
  for(let i=0;i<2;i++){
   ctx.save();ctx.scale(i?-1:1,1);
   ctx.globalAlpha=opacity*.69*charge;
   arc(ctx,r*1.06,-1.06,.71,col+'5c',8);arc(ctx,r*1.06,-1.06,.71,col,1.8);
   for(let j=0;j<6;j++){
    const v=-1.02+j*.31;
    ctx.save();ctx.rotate(v);
    const w=(j===2?19:10)*(still?1:.8+.2*Math.sin(7*a+j));
    glyph(ctx,[r+9,-3,r+w+11,-6,r+12,3],j===2?dawn:col);
    dot(ctx,r*1.06,0,2,dawn);ctx.restore();
   }
   if(!still)for(let j=0;j<8;j++){
    const k=(a*.95+j*.381)%1,x=(1+j%4*.12)*r+Math.sin(j*6+a*2)*9;
    ctx.globalAlpha=opacity*charge*Math.sin(k*Math.PI);
    ctx.fillStyle=j%2?col:dawn;
    ctx.fillRect(Math.round(x),Math.round(r*(.82-1.86*k)),2,2+j%4);
   }
   ctx.restore();
  }
  ctx.restore();
 }
 const original=drawBoss25;
 drawBoss25=function(b){
  const r=stageRing;
  if(r?.b===b&&r.s===Q4.spec&&b.awake&&visibleRoom()){
   const s=G.Q4B?.SONGS[b.song],high=r.phase===2;
   const transition=r.flare===null||quiet()?0:unit(1-(elapsed-r.flare)/1.1);
   let cast=b.action==='warn'?.35+.65*unit(1-b.timer/.85):0;
   if(s&&b.st==='act'){
    cast=.35*unit(b.t*4);
    for(const f of Q4B.fx)if(f.caster===b&&!f.done&&f.delay<=0&&f.shape!=='none'){
     cast=Math.max(cast,f.hot?.78:.25+.75*unit(1-f.t/f.t0));
    }
   }
   turbine(b,s?Math.min(s.hgt,166):149,s?(high?s.col2:s.col):(high?'#ff623a':'#ffb656'),Math.max(cast,transition));
  }
  return original.apply(this,arguments);
 };
 const mob=mob25;
 mob25=function(e){
  if(e.dem!=null&&(e.st==='aim'||e.st==='hold')&&visibleRoom()){
   const col=['#ffb655','#84efff','#ff7652'][e.dem];
   if(col)turbine(e,G.Q59Size?.height(e)??123,col,.3+.7*unit(1-e.t/(e.st==='hold'?.49:e.duration)));
  }
  return mob.apply(this,arguments);
 };
})();

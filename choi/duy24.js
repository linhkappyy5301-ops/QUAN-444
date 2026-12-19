// QUÁI! LÊ DUY · animation on ones, 24 poses per game second.
// The world, actor origin, hit detection, and inputs keep the game's own clock.
(()=>{
 'use strict';
 const G=globalThis, TAU=Math.PI*2, hz=24, frames=new WeakMap();
 const cap=n=>Math.max(0,Math.min(1,n)), tick=t=>Math.floor(t*hz+1e-7);
 function smooth(k){k=cap(k);return k*k*(3-2*k)}
 function beat(k,a,b,c){return smooth((k-a)/(b-a))*(1-smooth((k-b)/(c-b)))}
 // All landmarks in the original art's coordinates. The shoulder, hips and
 // ankles are shared pivots. Masks overlap inside dark fabric, never at a cuff.
 function cut(c,im,path,x=0,y=0,rad=0,dx=0,dy=0){
  c.save();c.translate(x+dx,y+dy);c.rotate(rad);c.translate(-x,-y);
  c.beginPath();c.moveTo(path[0],path[1]);
  for(let j=2;j<path.length;j+=2)c.lineTo(path[j],path[j+1]);
  c.closePath();c.clip();c.drawImage(im,0,0);c.restore();
 }
 function glow(c,x,y,r){
  const hot=c.createRadialGradient(x,y,0,x,y,r);
  hot.addColorStop(0,'#fffdda');hot.addColorStop(.1,'#ff5b21dc');
  hot.addColorStop(.37,'#ff2b0944');hot.addColorStop(1,'#ff230000');
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=hot;
  c.fillRect(x-r,y-r,r*2,r*2);c.restore();
 }
 const still={
  legs:[0,668,402,668,402,386,120,386,124,488,82,498,81,546,0,579],
  cloth:[0,316,80,331,93,356,75,396,86,500,96,511,96,591,0,591],
  body:[0,0,402,0,402,531,290,514,283,432,141,432,144,505,80,509,74,385,91,352,0,329],
  hLegs:[0,514,230,514,230,312,0,312],
  hBody:[0,0,230,0,230,368,197,363,194,327,74,327,74,363,0,363]
 };
 function breathe(c,im,monster,t,charge){
  const w=Math.sin(TAU*t/2),s=Math.sin(TAU*t/2-.65);
  if(monster){
   cut(c,im,still.cloth,86,349,.069*s+.025*Math.sin(t*8)-charge*.43,0,-4*w);
   cut(c,im,still.legs);
   c.translate(204,410);c.rotate(.011*s-.041*charge);c.translate(-204,-410-5*w-7*charge);
   cut(c,im,still.body);
   glow(c,218,190,20+8*w+66*charge);
  }else{
   cut(c,im,still.hLegs);
   cut(c,im,still.hBody,129,319,.009*s-.032*charge,0,-3*w-4*charge);
  }
 }
 const rake={
  body:[0,0,553,0,553,308,409,307,395,332,366,354,331,358,323,376,353,393,365,442,365,522,0,522],
  arm:[324,358,345,343,389,312,422,316,547,393,553,522,388,522,385,425,354,389],
  tail:[0,144,163,162,219,218,166,238,162,253,121,272,88,305,0,339]
 };
 function claw(c,im,k,step,time){
  const wind=beat(k,-.08,.13,.31),reach=beat(k,.17,.35,.75),recover=beat(k,.4,.66,1);
  const angle=[.34*wind-.91*reach+.17*recover,-1.07*wind-.78*reach+.3*recover,.2*wind-1.39*reach-.38*recover][step];
  cut(c,im,rake.tail,198,211,.084*Math.sin(time*19)+.16*reach);
  c.fillStyle='#2d2016';c.beginPath();c.ellipse(363,348,44,31,-.47,0,TAU);c.fill();
  cut(c,im,rake.body);
  cut(c,im,rake.arm,366,347,angle,8*reach,2*wind);
  glow(c,360,215,22+reach*50);
 }
 const thigh=[
  [0,533,256,533,272,372,208,351,115,429,0,437],
  [255,519,399,519,413,352,309,334,253,391],
  [0,0,502,0,502,347,400,365,377,408,260,445,174,430,0,448]
 ];
 function air(c,im,k){
  const tuck=beat(k,0,.45,.91),fall=smooth((k-.54)/.46);
  cut(c,im,thigh[1],308,375,-.13*tuck+.23*fall);
  cut(c,im,thigh[0],214,406,.24*tuck-.16*fall);
  cut(c,im,thigh[2]);glow(c,314,178,21+12*tuck);
 }
 function punch(c,k,step,h){
  const J=G.Q4J?.state;
  if(!J?.sheetOK)return false;
  const idx=k<.08?0:k<.335?step*2+1:k<[.56,.63,.68][step]?step*2+2:k<.8?step*2+1:7;
  // Each cell has its own lead foot. Register the rear ankle instead of
  // centering the fist, so extension can't pull the whole body backwards.
  const anchors=[90,89,86,88,86,90,90,90];
  const s=h/205;
  // A short jab, a low cross and a rising finish share a single contact beat.
  // Feet stay planted. Let the chest turn through the hips and settle late.
  const load=beat(k,0,.19,.34),snap=beat(k,.19,.35,.71),brake=beat(k,.43,.7,1);
  const turn=[-.06,-.12,.07][step]*load+[.035,.135,-.125][step]*snap-.034*brake;
  const sink=[2,5,8][step]*load+(step===2?-4:0)*snap+2*brake;
  c.save();c.scale(s,s);c.translate(-anchors[idx],-224);
  c.drawImage(J.sheet,idx*192,141,192,86,0,141,192,86);
  c.translate(96+snap*3,145+sink);c.rotate(turn);c.translate(-96,-145);
  c.drawImage(J.sheet,idx*192,0,192,151,0,0,192,151);
  c.restore();
  return true;
 }
 function paint(c,o){
  const {evo=false,move='idle',time=0,cycle=0,step=0,face=1,skin='original',alpha=1,sprint=0}=o;
  const h=o.height||(evo?84:75),t=tick(time)/hz,k=cap(o.progress||0);
  const dash=move==='dash',run=move==='run'||dash,attack=move==='attack',jump=move==='jump',evolve=move==='evolve';
  const phase=(cycle%1+1)%1,heel=(phase*2)%1,flight=beat(heel,.48,.79,1.05);
  const wind=attack?beat(k,-.04,.14,.32):0,reach=attack?beat(k,.13,.37,.78):0;
  const charge=evolve?beat(k,-.07,.43,1.04):0;
  const planted=attack&&!evo&&skin==='original'&&G.Q4J?.state?.sheetOK;
  const x=attack&&!planted?-.044*wind+.081*reach:0;
  const lift=run&&!dash?(.034+.025*sprint)*flight:evolve?.087*charge:attack&&!planted&&step===2?.045*reach:0;
  const roll=planted?0:attack?-.083*wind+(.09-.047*step)*reach:jump?-.058+.139*k:run?
    (dash?.168:.038+.031*sprint)+Math.sin(TAU*phase)*.011:-.072*charge;
  c.save();
  try{
   c.globalAlpha=alpha;c.scale(face,1);c.translate(x*h,-lift*h);c.rotate(roll+(o.lean||0));
   if(skin!=='original'){
    const skins=G.Q444Skins;if(!skins)return false;
    const key=attack?'attack':jump||run&&evo&&!dash&&heel>.64&&heel<.95?'jump':run?'run':'idle';
    const cell=skins.frame(evo,key,phase,step,k);
    if(move==='idle')c.rotate(.009*Math.sin(t*3));
    return skins.ink(c,skin,evo,cell,0,0,h,1,alpha,t);
   }
   if(!evo&&attack&&punch(c,k,step,h))return true;
   const key=(evo?'duy-':'human-')+(run?'run':attack?'attack':jump?'jump':'idle');
   const im=assets[key];if(!im||!im.naturalWidth||im.complete===false)return false;
   const s=h/(evo?668:514);
   c.scale(s,s);
   c.translate(run?(evo?-258:-184):attack&&evo?-246:-im.naturalWidth/2,-im.naturalHeight);
   if(run){
    const draw=evo?G.duyRun24:G.duyHumanRun24;
    if(!draw)return false;
    draw(c,im,phase,sprint,dash,glow);
   }else if(attack&&evo)claw(c,im,k,step,t);
   else if(jump&&evo)air(c,im,k);
   else if(jump||attack)c.drawImage(im,0,0);
   else breathe(c,im,evo,t,charge);
   return true;
  }finally{c.restore()}
 }
 // The pose changes on a fixed animation clock. New actions can cut in between
 // ticks. Never cache world positions here, including during jumps and dashes.
 function render(c,o,q,a){
  const {i,evo,fx,face,alpha,g,step,stroke,attack,dash,called}=a;
  const cast=fx&&['skill','ult','support'].includes(fx.kind);
  if(i!==0&&!cast&&!called)return false;
  const time=G.Q4J?.state?.clock??a.t;
  const move=dash?'dash':attack||cast||called?'attack':g.air?'jump':fx?.kind==='evolve'?'evolve':g.run?'run':'idle';
  const kind=cast?fx.kind:called?'support':move;
  const height=i===0&&G.Q444Skins?.duyHeight?G.Q444Skins.duyHeight(evo):evo?(i===2?82:84):[75,70,72][i];
  const skin=(i===2?G.Q444Skins?.currentLinh:i===1?G.Q444Skins?.currentDung:G.Q444Skins?.current)||'original';
  const frame=tick(time),crystal=G.Q444Next?.state?.crystal||0;
  let cell=frames.get(o);
  if(!cell){
   if(typeof document==='undefined'||!document.createElement)return false;
   const canvas=document.createElement('canvas');canvas.width=464;canvas.height=320;
   const pen=canvas.getContext?.('2d');
   if(!pen||typeof pen.clip!=='function'||typeof pen.drawImage!=='function')return false;
   cell={canvas,pen,frame:-1};frames.set(o,cell);
  }
  const id=[i,evo,skin,move,kind,face,step,crystal,attack&&!cast?Math.round(stroke*100):0].join('|');
  if(cell.frame!==frame||cell.id!==id||cell.fx!==fx){
   const k=move==='jump'?cap(.5-(o.vz||0)/570):
    cast||move==='evolve'?cap(fx.age/fx.duration):stroke;
   const opts={time:frame/hz,move,kind,evo,cycle:(g.cycle+.25)%1,progress:k,
    step,face,alpha:1,height,sprint:g.sprint,skin,crystal,
    lean:move==='idle'||move==='run'?face*(g.lean-(g.run?.038*g.dx:0)):0};
   const draw=[paint,G.dungCast24,G.linhCast24][i];if(!draw)return false;
   const pen=cell.pen;
   pen.clearRect(0,0,464,320);pen.save();pen.translate(232,264);pen.scale(2,2);
   let ok;
   try{ok=draw(pen,opts)}finally{pen.restore()}
   if(!ok){cell.frame=-1;return false}
   cell.frame=frame;cell.fx=fx;cell.id=id;
  }
  c.save();c.globalAlpha=alpha;c.imageSmoothingEnabled=true;
  c.drawImage(cell.canvas,q[0]-116,q[1]-132,232,160);c.restore();
  return true;
 }
 G.Duy24={paint,render,tick,hz};
})();

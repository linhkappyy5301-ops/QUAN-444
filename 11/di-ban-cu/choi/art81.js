// QUẬN 444 · Grounded variants. One atlas supplies combat, cast shadows,
// the final-hit silhouette and all field guide entries.
(()=>{
 'use strict';
 const G=globalThis,size=G.Q59Size;
 if(!size||!G.Q67Art)return;
 // Bounds on the master atlas; pivot at lower centre. The last parameters are
 // projected height, cadence, lift, and signed wind-up lean, in local space.
 const W=1983,H=793;
 const cuts={
  rac81:[0,3,391,375,59,11,1.1,-.07],
  hut81:[398,30,757,357,49,5,.7,-.12],
  neo81:[781,0,1194,377,72,5,.8,-.22],
  luoi81:[1198,8,1572,375,68,6,1.4,.11],
  dieu81:[1586,0,1983,380,67,7,3.2,-.19],
  loa81:[5,394,393,793,65,8,1,.16],
  sac81:[394,419,784,783,57,7,.6,-.05],
  cau81:[801,392,1145,793,68,12,1.6,.1],
  xi81:[1146,434,1573,788,58,4,.6,-.08],
  ren81:[1586,384,1976,793,82,6,1.1,-.24]
 };
 const sheet=new Image(),cache=new Map();
 sheet.decoding='async';sheet.fetchPriority='low';
 sheet.src='assets/di-the81.webp';
 function frame(id){
  const spec=cuts[id];
  if(!Array.isArray(spec)||!sheet.naturalWidth||sheet.complete===false)return null;
  if(cache.has(id))return cache.get(id);
  const [a,b,c,d]=spec,sx=sheet.naturalWidth/W,sy=sheet.naturalHeight/H;
  const x=Math.round(a*sx),y=Math.round(b*sy);
  const cel=document.createElement('canvas');
  cel.width=Math.round(c*sx)-x;cel.height=Math.round(d*sy)-y;
  cel.getContext('2d').drawImage(sheet,x,y,cel.width,cel.height,0,0,cel.width,cel.height);
  cache.set(id,cel);return cel;
 }
 function ready(id,draw){
  if(!Array.isArray(cuts[id]))return false;
  const display=()=>{const im=frame(id);if(im)draw(im)};
  if(sheet.complete)display();
  else sheet.addEventListener('load',display,{once:true});
  return true;
 }
 G.Q81Art=Object.freeze({frame,ready});
 const nativeHeight=size.height,nativeMob=mob25;
 size.height=e=>{
  const h=cuts[e.qKind]?.[4];
  return h?(e.mutated?Math.round(h*1.24):h):nativeHeight(e);
 };
 const reduced=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 // Native spawn, hurt and encounter passes wrap this renderer. Sample the
 // encounter clock only; a paused or frozen creature holds its contact pose.
 mob25=function(e,t){
  const id=e.qKind,spec=cuts[id];
  if(!Array.isArray(spec))return nativeMob.apply(this,arguments);
  const im=frame(id);
  if(!im)return nativeMob.apply(this,arguments);
  const h=size.height(e),w=h*im.width/im.height,q=pr(e.x,e.y),m=e.c80;
  const warn=m?.phase==='warn81',strike=m?.phase==='strike81';
  shadow3(e.x,e.y,Math.min(34,w*.38));
  ctx.save();
  ctx.globalAlpha*=size.alpha(e,q,h);
  ctx.translate(q[0],q[1]);
  if(!(G.Q4J?.state?.reduce||reduced?.matches||e.frozen>0)){
   const recoil=G.Q59FX?.recoil(e);
   if(recoil){ctx.translate(recoil.dx,recoil.dy);ctx.rotate(recoil.angle)}
   const at=Math.floor((m?.age??t)*24)/24;
   const cycle=at*spec[5]+(e.phase||0)*1.67;
   const walk=m?.hold||e.stun>.18?0:Math.sin(cycle);
   const charge=warn?clamp(1-m.time/(m.total||1),0,1):0;
   const push=strike?clamp(m.time/(m.total||1),0,1):0;
   const bob=Math.abs(walk)*spec[6];
   const lean=spec[7]*(charge*charge-push*.72)+walk*(id==='dieu81'?.08:.026);
   const drop=charge*(id==='ren81'?.14:.08)+(m?.phase==='open'?.07:0)-push*.055;
   ctx.translate(0,-bob);ctx.rotate((e.dir||1)*lean);
   ctx.scale(1+drop*.36,1-drop);
  }
  ctx.scale(e.dir||1,1);ctx.imageSmoothingEnabled=true;
  ctx.drawImage(im,-w*.5,-h,w,h);
  ctx.restore();
  if(e.frozen>0){
   light(q[0],q[1]-h*.5,h*.57,'#c0edff88');
   ctx.strokeStyle='#d5f4ff';ctx.strokeRect(q[0]-w*.45,q[1]-h,w*.9,h);
  }
  size.bar(e,q,h);
  const info=G.Q81Atlas?.byId[id];
  if(e.marked>0)label(e.x,e.y,size.z(h,30),'⌖','#83fddd');
  if(info&&!warn&&!strike&&(e.marked>0||dist(e,player)<218))
   label(e.x,e.y,size.z(h,17),info.name,info.color||'#ffd68b',10);
 };
})();

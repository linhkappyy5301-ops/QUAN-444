// Quận 444 · One visible hazard edge and one cue per exposure.
// Shapes arrive from the ground renderer in world units. Never alter collision.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(G.Q1393Danger)return;
 let edge=null,nearest=Infinity,owner,room,seen=-Infinity,heard=-Infinity;
 function begin(){
  edge=null;nearest=Infinity;
  if(owner!==player||room!==Q4.R||gameTime<seen){
   owner=player;room=Q4.R;seen=heard=-Infinity;
  }
 }
 function distance(s){
  const x=player.x,y=player.y;
  if(s.shape==='disc'){
   const d=Math.hypot(s.x-x,s.y-y);
   return s.inner>0?Math.min(d-s.inner,s.r-d):s.r-d;
  }
  if(s.shape==='ray'){
   const dx=s.x2-s.x,dy=s.y2-s.y;
   return s.halfWidth-Math.abs((x-s.x)*dy-(y-s.y)*dx)/(Math.hypot(dx,dy)||1);
  }
  // The same vertices are painted in bai444. Project the player onto
  // each finite segment to find the closest boundary under overlapping fans.
  const p=s.pts;
  let min=Infinity;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
   const a=p[j],b=p[i],dx=b[0]-a[0],dy=b[1]-a[1],u=x-a[0],v=y-a[1];
   const k=Math.max(0,Math.min(1,(u*dx+v*dy)/(dx*dx+dy*dy||1)));
   min=Math.min(min,(u-k*dx)**2+(v-k*dy)**2);
  }
  return Math.sqrt(min);
 }
 function inside(shape,ready){
  if(mode!=='play'||!player||D.hidden||G.Q444StreetHub?.active)return;
  const d=distance(shape);
  if(d<nearest){edge=shape;edge.inside=true;nearest=d}
  if(!ready)return;
  // Avoid repeated alerts on every paint or when several areas coincide.
  const rising=gameTime-seen>.15;
  seen=gameTime;
  if(!rising||gameTime-heard<.38)return;
  heard=gameTime;
  G.Q59Sound?.play('danger',active);
  if(G.Q140Mix)G.Q140Mix.pulse('warning');
  else if(D.body.classList.contains('ui57-dangerBuzz')&&
     typeof navigator.vibrate==='function'&&navigator.userActivation?.hasBeenActive!==false){
   try{navigator.vibrate(18)}catch{/* platform policy or unsupported frame */}
  }
 }
 G.Q1393Danger=Object.freeze({begin,inside,nearest:()=>edge});
})();

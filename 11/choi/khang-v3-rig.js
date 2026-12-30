/* Khang V3 / Tiết Thanh Minh • approved authored rasters, new grounded mesh cels. */
(()=>{
 'use strict';
 const G=globalThis,D=document,W=304,H=288,N=8,AX=152,AY=274.4,path='assets/khang-v3/';
 const ids=['original','original-evo','thanh-minh','thanh-minh-evo'];
 const form=(skin,evo)=>(skin==='tiet-thanh-minh'?'thanh-minh':'original')+(evo?'-evo':'');
 const load=(suffix)=>Object.fromEntries(ids.map(id=>{const im=new Image();im.decoding='async';im.src=path+id+suffix+'.webp';return [id,im]}));
 const images=new Map(),icons=load('-icon'),canvases=new Map();
 function atlas(id){
  let im=images.get(id);if(!im){im=new Image();im.decoding='async';im.src=path+id+'.webp'}
  images.delete(id);images.set(id,im);
  while(images.size>2)images.delete(images.keys().next().value);
  return im
 }
 // Only the default base is eager; the selected partner form loads on first use.
 atlas('original');
 const ready=im=>!!(im?.complete&&im.naturalWidth);
 const handles=(i,skin)=>i===4&&(skin==='original'||skin==='tiet-thanh-minh');
 const rows={idle:0,walk:1,run:2,attack:3,skill:4,support:4,ult:4,hit:5,dash:6,cloak:6,evolve:7,jump:8,land:9};
 const clamp=x=>Math.min(1,Math.max(0,x));
 function draw(c,o){
  const skin=o.skin??'original';if(!handles(o.i,skin)||o.costume)return false;
  const id=form(skin,!!o.evo),im=atlas(id);if(!ready(im))return false;
  const partner=form(skin,!o.evo);if(!images.has(partner))atlas(partner);
  const freeze=!!(o.still||G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const motion=freeze&&!o.poseOnly?'idle':o.move||'idle',r=rows[motion]??0,t=freeze?0:o.time||0;
  const cycle=motion==='walk'||motion==='run';
  let k=r===0?Math.floor(t*4)%N:cycle?Math.floor((((o.cycle??(t*(motion==='run'?2.3:1.4)))%1+1)%1)*N):Math.min(N-1,Math.round(clamp(o.progress??.5)*(N-1)));
  if(freeze&&!o.poseOnly)k=0;
  if(freeze&&o.poseOnly&&cycle)k=2;
  const height=o.height||(o.evo?84:78),scale=height/(o.evo?529*.4:518*.4);
  const face=(o.face||o.dx||1)<0?-1:1;
  const act=r===3||r===4||r===6,progress=clamp(o.progress??.5),pulse=Math.sin(Math.PI*progress)**2;
  c.save();
  try{
   c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   // Shift within existing pose only: collision, movement and hit clocks remain untouched.
   if(!freeze||o.poseOnly)c.translate(face*height*(act?.065:r===5?-.045:0)*pulse,0);
   // Source faces screen-left; the entire cel mirrors, including lantern and moth.
   c.scale(face<0?scale:-scale,scale);
   c.drawImage(im,k*W,r*H,W,H,-AX,-AY,W,H);
   return true
  }finally{c.restore()}
 }
 function portrait(i,skin,evo){
  if(!handles(i,skin))return null;
  const id=form(skin,evo),im=icons[id];if(!ready(im))return null;
  if(!canvases.has(id)){const cv=D.createElement('canvas');cv.width=cv.height=120;cv.getContext('2d').drawImage(im,0,0,120,120);canvases.set(id,cv)}
  return canvases.get(id)
 }
 G.QKhangRig=Object.freeze({draw,handles,portrait,form,ready:()=>[...images.values()].every(ready),
  readyFor:(skin,evo)=>ready(atlas(form(skin,evo))),
  stand:(skin,evo)=>path+form(skin,evo)+'-stand.webp',icon:(skin,evo)=>path+form(skin,evo)+'-icon.webp'});
})();

'use strict';
// Sprites cut at their original atlas bounds. All poses face right.
// [pivot x, pivot y, reference height]. Grounded figures pivot between the
// soles. Flying figures and props pivot in the air at the supplied point.
(() => {
 const G=globalThis,frames={
  'thien.idle':[153,547,541], 'thien.throw':[208,527,541],
  'thien.vanish':[342,436,550], 'thien.swallow':[444,205,350],
  'khang.idle':[183,469,458], 'khang.release':[250,462,458],
  'khang.ritual':[295,520,467], 'rider.marked':[128,507,491],
  'rider.turned':[128,496,478], moth:[56,42,83], knife:[53,21,43]
 };
 const images=Object.create(null);
 for(const id of [...Object.keys(frames),'thien.face','thien.evo','khang.face','khang.evo']){
  const im=images[id]=new Image();
  im.decoding='async';im.fetchPriority='low';im.src='assets/duo72/'+id+'.webp';
  assets[id]=im;
 }
 Object.assign(Q444_SPRITE,{
  'thien.idle':[75],'thien.swallow':[51],'khang.idle':[78],'khang.ritual':[84]
 });
 // Reuse the street's distance-based gait sampler, surface sounds and splashes.
 stride59[3]={span:71,lift:2.6,pitch:.061,brake:.063,breath:3};
 stride59[4]={span:59,lift:2.1,pitch:.044,brake:.048,breath:2.5};
 const ready=id=>images[id]?.naturalWidth>0&&images[id].complete!==false;
 function place(c,id,x,y,H,face,alpha,angle){
  const [px,py,base]=frames[id],s=H/base;
  c.save();c.globalAlpha*=alpha;c.imageSmoothingEnabled=true;
  c.translate(x,y);if(angle)c.rotate(angle);
  c.scale(face<0?-s:s,s);c.translate(-px,-py);
 }
 function draw(c,id,x,y,H,face=1,alpha=1,angle=0){
  if(!frames[id]||!ready(id))return false;
  place(c,id,x,y,H,face,alpha,angle);
  c.drawImage(images[id],0,0);c.restore();
  return true;
 }
 // Each leg moves rigidly behind the hem of the coat. The knife, sleeves,
 // lantern and satchel stay attached to the upper body, even on the pass.
 const legs={
  'thien.idle':[
   [182,346,[170,321,205,321,268,470,295,563,143,563,145,431,151,389]],
   [129,346,[82,320,177,320,175,357,151,413,135,475,142,563,0,563,24,480,82,412]]
  ],
  'khang.idle':[
   [204,363,[171,341,229,327,240,389,276,432,284,477,174,477,177,410]],
   [136,363,[110,337,174,328,169,412,172,477,76,477,93,418]]
  ]
 };
 function cut(c,coords){
  c.beginPath();c.moveTo(coords[0],coords[1]);
  for(let j=2;j<coords.length;j+=2)c.lineTo(coords[j],coords[j+1]);
  c.closePath();c.clip();
 }
 const hem={
  'thien.idle':[0,0,295,0,295,420,209,368,198,348,166,337,135,345,126,371,83,369,72,423,42,474,0,474],
  'khang.idle':[0,0,284,0,284,167,420,167,420,369,253,369,253,403,230,365,182,371,163,399,114,366,93,451,0,451]
 };
 function glow(c,x,y,r,opacity){
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=opacity;
  const flame=c.createRadialGradient(x,y,0,x,y,r);
  flame.addColorStop(0,'#ffe6a8');flame.addColorStop(.24,'#ff963d');
  flame.addColorStop(1,'rgba(255,94,8,0)');c.fillStyle=flame;
  c.fillRect(x-r,y-r,2*r,2*r);c.restore();
 }
 function walk(c,id,x,y,H,face=1,alpha=1,angle=0,t=0,cycle=null){
  if(!legs[id]||G.Q4J?.state?.reduce)return draw(c,id,x,y,H,face,alpha,angle);
  if(!ready(id))return false;
  const im=images[id],lamp=id==='khang.idle';
  place(c,id,x,y,H,face,alpha,angle);
  if(cycle!=null){
   const phase=cycle*2*Math.PI;
   legs[id].forEach(([px,py,path],j)=>{
    const a=phase+j*Math.PI;
    c.save();c.translate(px,py-Math.max(0,Math.sin(a))*(lamp?24:32));
    c.rotate((lamp?.33:.31)*Math.cos(a));c.translate(-px,-py);
    cut(c,path);c.drawImage(im,0,0);c.restore();
   });
  }
  c.save();
  if(cycle!=null)cut(c,hem[id]);
  else if(lamp)cut(c,[0,0,284,0,284,167,420,167,420,477,0,477]);
  c.drawImage(im,0,0);c.restore();
  if(lamp){
   // Only the moth is detached. Keep the hand and brass loop locked together.
   c.save();c.translate(344+17*Math.sin(t*2.7),119+14*Math.cos(t*4.5));
   c.rotate(.19*Math.sin(8*t));c.drawImage(im,284,79,130,88,-60,-40,130,88);c.restore();
   glow(c,313,302,136,.32+.06*Math.cos(14*t)+.03*Math.cos(21*t));
  }else{
   const glint=Math.max(0,1-Math.abs(t%5.8-2.2)*6);
   if(glint)glow(c,205,91,39,glint);
  }
  c.restore();return true;
 }
 function actor(c,i,o,t,q,moving,alpha,player,evolved){
  const teacher=i===3,base=teacher?'thien.':'khang.',face=o.face||1;
  const still=!!G.Q4J?.state?.reduce,duo=G.Q72Duo;
  const dash=player&&o.dash>0,fly=teacher&&evolved;
  const cloak=player&&teacher&&!fly&&duo?.hidden?.();
  const action=player&&duo?.pose?.(i);
  let pose=action||'idle';
  if(fly)pose='swallow';
  else if(dash)pose=teacher?'vanish':'release';
  else if((!player&&o.t<.41)||(!duo&&o.attack>0))pose=teacher?'throw':'release';
  else if(evolved&&pose==='idle')pose='ritual';
  if(!ready(base+pose))pose='idle';
  const g=sample59(i,o,t,moving&&!fly,player&&!fly,face,still,dash,pose!=='idle');
  if(!still&&player&&!fly&&t-g.prints[g.next].time<.245){
   c.save();shoeSpray57(g,t,alpha);c.restore();
  }
  const [x,y]=q,id=base+pose,style=stride59[i];
  const step=!still&&g.run,lean=still?0:g.lean;
  if(cloak)alpha=.55;
  if(pose==='swallow'){
   const hover=still?0:3*Math.sin(t*6);
   return draw(c,id,x,y-34+hover,51,face,alpha,still?0:face*.065*Math.cos(t*6));
  }
  if(pose==='idle'){
   const lift=still?0:step?style.lift*Math.sin(Math.PI*g.phase)**2:
    .47*Math.sin(style.breath*t);
   const cycle=step?g.cycle:g.air&&!still ? .03 : null;
   return walk(c,id,x,y-lift,teacher?75:78,face,alpha,lean,t,cycle);
  }
  const ritual=pose==='ritual',height=teacher?75:evolved?84:78;
  const lift=ritual&&!still?2.5+2*Math.sin(4*t):0;
  return draw(c,id,x,y-lift,height,face,alpha,lean*.37);
 }
 G.Q72Art={draw,walk,actor,ready};
})();

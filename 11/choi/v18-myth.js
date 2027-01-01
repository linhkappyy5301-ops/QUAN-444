// Three legendary Duy costumes. Local units are hundredths of standing height.
// All motion is sampled from the pose clock, including the secondary debris.
(()=>{
'use strict';
const forge='bao-luc-va-nghe-thuat',deep='khong-ngay-tro-ve',hero='thien-menh-anh-hung';
const kinds=['attack','dash','skill','support','evolve','ult'];
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
const {sin,cos,PI,abs,max,min,sqrt}=Math, sat=x=>min(1,max(0,x)), cut=(x,a,b)=>sat((x-a)/(b-a));
const ease=x=>1-(1-x)**3, bell=(t,a,b,d,e)=>cut(t,a,b)*(1-cut(t,d,e)), mix=(a,b,t)=>a+(b-a)*t;
const coal='#120c16',fire=['#76132a','#ff4318','#ffa61a','#fff2ab'],ice=['#06485e','#00bdb9','#39fffa','#f1ffff'],
      gold=['#873720','#f09017','#ffdd63','#ffffcf'],blood=['#370f28','#a0172e','#fa3537','#ff946d'],
      acid=['#305822','#88ce12','#b6ff2d','#f5ffd8'];
// Small, hand-inked material studies. Rasterise once at game pixel pitch.
// Break up the lit planes without texturing the entire field of play.
const plates=new Map();
function plate(key,x,y,w,h,paint){
 if(plates.has(key))return plates.get(key);
 const a=document.createElement('canvas'),density=2;
 a.width=w*density;a.height=h*density;
 const b=a.getContext('2d',{willReadFrequently:true});
 b.scale(density,density);b.translate(-x,-y);
 function p(s,f,l,th=1.2){
  const d=new Path2D(s);
  if(f){b.fillStyle=f;b.fill(d)}
  if(l){b.strokeStyle=l;b.lineWidth=th;b.stroke(d)}
 }
 paint(p,b);
 const im=b.getImageData(0,0,a.width,a.height),v=im.data;
 for(let j=0;j<a.height;j++)for(let i=0;i<a.width;i++){
  const k=(j*a.width+i)*4;
  if(v[k+3]<112){v[k+3]=0;continue}
  v[k+3]=255;
  const noise=(((i*23+j*31+i*j*13)%53)/53-.5)*25-((i+j)%7===0?17:0);
  for(let z=k;z<k+3;z++)v[z]+=noise;
 }
 b.putImageData(im,0,0);
 const out={a,x,y,w,h};plates.set(key,out);return out;
}
function fist(){
 return plate('fist',-55,-25,76,52,(p,b)=>{
  p('M-49 -15L-32 -11L-34 -16L-20 -11L-14 -13L-11 -16L8 -18L14 -14L17 0L14 11L7 15L-5 16L-21 12L-32 14L-27 9L-46 14L-41 6L-52 2L-44 -4Z','#6d2b1c',coal,2.4);
  p('M-46 -12L-29 -7L-32 -13L-18 -9L-15 -1L-46 1L-38 -3Z','#f39926');
  p('M-43 -10L-31 -7L-23 -8L-19 -5L-26 -3L-32 -5L-27 -6Z','#fff8c3');
  p('M-47 2L-23 0L-20 8L-32 10L-29 6L-41 10L-37 5Z','#cc5b1d');
  p('M-38 4L-25 1L-28 4L-35 4L-39 7Z','#ffd355');
  p('M-21 -13L-16 -14Q-9 -4 -16 14L-23 14Q-16 3 -21 -13Z','#efb548',coal);
  p('M-20 -13L-17 -10L-15 -4L-18 2M-22 11L-19 9',null,'#fff9dd',2);
  p('M-14 -11L0 -15L5 -4L3 10L-4 13L-14 10L-11 5L-9 -1Z','#de6e14',coal);
  p('M-12 -10L-1 -14L1 -10L-9 -4Z','#fff3a1');
  p('M-7 -4L1 -9L0 -5L-9 1Z','#ffc02d');
  for(let j=0;j<4;j++){
   b.save();b.translate([0,2,1,-1][j],j*7-16);
   p('M0 1L5 -2L11 -2L15 1L14 5L10 8L2 7L-1 4Z','#ac5317',coal,1.6);
   p('M0 1L6 -1L11 -1L13 1L9 5L1 4Z','#ffd969');
   p('M1 1L8 -1L12 0L7 2L2 3Z','#fffde3');
   p('M10 4L14 1L13 4L10 6Z','#ef9621');
   b.restore();
  }
  p('M-10 4L1 6L5 10L5 15L-4 18L-13 11Z','#c47429',coal,1.8);
  p('M-8 5L0 7L4 11L-3 12L-6 10L-10 10Z','#ffdb64');
  p('M-9 6L0 7L3 10L-4 9Z','#fffcc7');
 });
}
function claw(hot){
 const k=hot?fire:ice;
 return plate(hot?'basalt':'glass',-63,-34,96,68,(p,b)=>{
  p('M-61 8L-46 -5L-49 -12L-37 -10L-48 -24L-28 -15L-32 -26L-11 -15L0 -17L11 -10L15 7L-4 16L-26 13L-46 21L-37 9Z',hot?'#321526':'#0c3044',coal,2);
  p('M-57 6L-37 -5L-45 -18L-24 -10L-29 -20L-10 -12L-16 -6L-25 -7L-23 -3L-40 4L-32 4L-41 10Z',k[1]);
  p('M-46 2L-30 -5L-34 -8L-23 -6L-30 0L-37 1L-35 3Z',k[2]);
  p('M-37 -13L-22 -8L-23 -14L-14 -10L-18 -8L-17 -2L-24 -3L-31 -1Z','#241927',coal);
  p('M-32 5L-18 1L-14 6L-14 10L-34 15L-28 9Z',hot?'#863340':'#1b5563',coal);
  p('M-35 14L-24 7L-18 8L-22 10L-30 12M-26 -15L-19 -11L-17 -7L-22 -10Z',k[1]);
  p('M-19 -5L-13 -13L-5 -16L3 -10L9 1L-4 12L-16 7Z',hot?'#59162a':'#082f4a',k[1],2);
  p('M-15 7L-12 0L-16 -6L-9 -4L-5 -12L-5 -4L1 1L-7 -1L-11 4Z',k[2]);
  p('M-12 4L-9 -2L-5 -1L-8 0Z',k[3]);
  for(let j=0;j<4;j++){
   b.save();b.translate([-4,3,5,-1][j],[-12,-5,3,11][j]);b.rotate([-.56,-.12,.21,.68][j]);b.scale(1,j>=2?-1:1);
   p('M-5 0L1 -7L7 -7L12 -4Q21 -5 25 6Q19 1 12 3L5 5L-1 2Z',coal,k[0],1.6);
   p('M-3 -1L1 -6L7 -6L12 -3L8 -1L2 2Z',k[1]);
   p('M0 -1L3 -5L7 -5L5 -4L4 0Z',k[2]);
   p('M9 0L13 -4Q22 -3 25 6Q19 1 11 3Z',k[2],coal);
   p('M11 0L15 -3L19 -2L23 3L17 0Z',k[3]);
   b.restore()
  }
 })
}
function blade(){
 return plate('barb',-29,-26,62,52,p=>{
  p('M-26 0L-8 -5L-22 -20L-2 -16L6 -12L29 -1L12 1L15 4L-17 21L-7 6Z','#331226',coal,2);
  p('M-22 -18L0 -14L27 -1L8 -4L-8 -5L-3 -8Z',blood[1]);
  p('M-21 -18L0 -15L22 -4L-1 -12L-5 -12L-3 -14Z',blood[2]);
  p('M-17 20L-3 4L17 1L7 6L0 6Z',blood[1]);
  p('M-16 20L-4 7L9 4L1 7Z',blood[2]);
  p('M-16 -2L-7 -6L12 -2L3 1L-10 4Z','#735053',coal);
  p('M-14 -2L-6 -4L10 -2L-3 -2L-7 0Z','#e5be92');
  p('M-9 1L1 -1L-4 2Z',acid[2]);
 });
}
function jaw(){
 return plate('jaw',-68,-39,130,80,(p,b)=>{
  p('M-62 3L-40 -6L-53 -22L-30 -14L-40 -35L-14 -18L-12 -27L7 -14Q40 -14 56 3L37 2L53 10L12 7L-20 9L-48 16Z','#211423',coal,2.4);
  p('M-51 -20L-25 -11L-38 -33L-11 -15L-12 -23L5 -12L28 -9L10 -7L-22 -5L-38 -9Z','#72152a');
  p('M-49 -18L-22 -9L-37 -32L-10 -14L-11 -20L8 -11L31 -8L6 -9L-14 -11L-27 -22L-19 -8Z',blood[2]);
  p('M-46 -3L-23 -6L-32 -14L-3 -6L9 -9L49 1L11 -3L-11 2Z','#583644');
  p('M-33 -5L-13 -4L-22 -9L-5 -5L15 -6L45 1L16 -4L-15 -1Z','#d49e88');
  p('M-43 10L-31 2L-22 4L-6 0L-16 6L-26 8Z',acid[1]);
  p('M-35 8L-29 4L-23 5L-14 3L-20 6L-27 6Z',acid[3]);
  for(let j=0;j<8;j++){
   b.save();b.translate(-23+j*10,5+abs(j-4)*.51);b.scale(1,[.5,.7,.78,.55,.88,.63,1.25,.88][j]);
   p('M-4 -2L6 -2Q6 10 -3 21L-5 1Z','#b69083',coal,1.9);
   p('M-2 0L4 0L-2 17Z','#fff0c3');
   b.restore()
  }
  p('M-32 2L-8 -2L28 0L50 8L31 5L20 6L11 4L-10 5L-18 7Z','#701329',coal);
  p('M-15 3L6 0L23 2L4 2L0 4Z',blood[2])
 })
}
// A luminous pixel brush for hot metal. Width, tilt and depth are applied
// by the caller so neighbouring planes catch a different amount of light.
const lights=new Map();
function brush(col){
 if(lights.has(col))return lights.get(col);
 const a=document.createElement('canvas');a.width=a.height=64;
 const c=a.getContext('2d'),gr=c.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,col);gr.addColorStop(.24,col+'ac');gr.addColorStop(.57,col+'37');gr.addColorStop(1,col+'00');
 c.fillStyle=gr;c.fillRect(0,0,64,64);lights.set(col,a);return a
}
function draw(c,o){
 const {id,kind}=o;
 if(!kinds.includes(kind)||![forge,deep,hero].includes(id))return false;
 // RC02 legendary physical arms and synchronised FX. Fallback is the original painter.
 if(id===hero&&window.Q993Sun?.live?.(c,o))return true;
 const still=o.still||reduced?.matches,t=still?.39:sat(o.progress??.39);
 // Returning true also at the empty endpoints suppresses the legacy emblem.
 if(t<=0||t>=1)return true;
 const unit=(o.height||75)/100,dir=o.face<0?-1:1,front=o.layer!=='back',back=o.layer!=='front';
 const evo=!!o.evo,step=(o.step||0)%3,skill=kind==='skill',ult=kind==='ult',attack=kind==='attack',
       support=kind==='support',dash=kind==='dash',evolve=kind==='evolve';
 // In play the strike follows the target's actual depth. The fitting room
 // uses a fixed dummy at a comfortable reach from the hero.
 const target=Number.isFinite(o.targetX)&&Number.isFinite(o.targetY)&&(skill||ult);
 const X=target?(o.targetX-o.x)*dir/unit:attack?71:ult?105:109;
 const Y=target?(o.targetY-o.y)/unit-44:attack?-43:-46;
 const drive=ease(cut(t,.115,.36)),late=cut(t,.5,.98),size=evo?1:.87;
 const alpha=bell(t,0,.105,.74,1),pulse=bell(t,.15,.34,.5,.89);
 c.save();
 c.translate(o.x||0,o.y||0);c.scale(unit*dir,unit);c.imageSmoothingEnabled=false;
 c.globalAlpha*=alpha*(still?.86:1);c.lineCap='square';c.lineJoin='bevel';
 function put(s,x,y,ang,k,ky=k){
  if(abs(k)<.025||abs(ky)<.025)return;
  c.save();c.translate(x,y);c.rotate(ang);c.scale(k,ky);c.drawImage(s.a,s.x,s.y,s.w,s.h);c.restore()
 }
 function at(x,y,a,scale,fn){
  if(scale<.01)return;
  c.save();c.translate(x,y);c.rotate(a);c.scale(scale,scale);fn();c.restore()
 }
 function tint(amount,fn){
  if(amount<=0)return;
  const a=c.globalAlpha;c.globalAlpha*=sat(amount);fn();c.globalAlpha=a
 }
 function glint(x,y,w,h,col,power=.6,ang=0){
  if(power<.005||w<=0||h<=0)return;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=sat(power);
  c.translate(x,y);if(ang)c.rotate(ang);c.drawImage(brush(col),-w,-h,w*2,h*2);c.restore();
 }
 function shape(fill,v,edge,width=1){
  c.beginPath();c.moveTo(v[0],v[1]);
  for(let j=2;j<v.length;j+=2)c.lineTo(v[j],v[j+1]);
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke()}
 }
 // Faceted, curved volume with a broken specular edge. Standalone embers
 // are always separate from the blade so the direction remains legible.
 function plume(x,y,u,v,bend,width,k,phase=0){
  if(width<.2)return;
  const a=Math.atan2(v-y,u-x),d=Math.hypot(u-x,v-y);
  if(d<1.5)return;
  at(x,y,a,1,()=>{
   const w=width,f=bend,q=sin(phase+t*19)*w*.14;
   shape(k[0],[0,0,.39*d,f*.9-w*.46,.3*d,f*.9-w*.63,.64*d,f*.88-w*.82,.87*d,f*.41-w*.68,d,0,.78*d,f*.72+w*.74,.85*d,f*.67+w,.47*d,f+w*.58,.54*d,f+w*.68],coal,.6);
   shape(k[1],[0,0,.37*d,f*.93-w*.39,.26*d,f*.94-w*.46,.62*d,f*.9-w*.65,.76*d,f*.68-w*.55,d,0,.78*d,f*.64+w*.6,.44*d,f*.94+w*.45,.55*d,f+w*.3]);
   shape(k[2],[d*.18,f*.5,.57*d,f+q-w*.3,.64*d,f*.82+q-w*.1,d*.95,f*.13,.74*d,f*.69+w*.25,.6*d,f*.96+.2*w,.52*d,f*.99-.1*w]);
   shape(k[3],[.51*d,f+q,.62*d,f*.9-.18*w,.77*d,f*.64-.22*w,.91*d,f*.36,.7*d,f*.82+.1*w]);
   if(w>5)shape(k[2],[d*.26,f*.72-w*.75,d*.48,f*.93-w*.93,d*.55,f-w,d*.33,f*.76-w*.86]);
  })
 }
 function shard(x,y,a,len,w,k,light=0){
  if(len<1||w<.17)return;
  const dx=cos(a)*len,dy=sin(a)*len,u=-sin(a)*w,v=cos(a)*w;
  const mx=x+dx*.29,my=y+dy*.29;
  shape(k[light?2:1],[x,y,mx+u,my+v,x+dx,y+dy,mx-u,my-v]);
  shape(k[light?3:2],[x,y,x+dx,y+dy,mx-u,my-v]);
 }
 // Ballistic chips. Fixed seeds make pausing, seeking and mirrored poses
 // deterministic without ticking a parallel particle simulation.
 function chips(x,y,k,from,n,scale=1,axis=0,width=PI){
  const z=(t-from)/.44;
  if(z<0||z>=1)return;
  tint(1-z*z,()=>{
   for(let j=0;j<(still?Math.ceil(n*.48):n);j++){
    const a=axis+width*(2*((j*.618033+.025)%1)-1),v=(19+(j*37)%48)*scale;
    const f=(j%4-1)*.019+z,d=max(0,f*(1.56-.65*f)*v);
    const u=x+cos(a)*d,w=y+sin(a)*d+(f*f*27-14*f)*scale;
    const approach=Math.atan2(sin(a)*v+(54*f-14)*scale,cos(a)*v);
    shard(u,w,approach,(1-z*.72)*(4+(j*11)%15)*scale,(.48+(j%4)*.43)*scale,k,j%4!==0);
    if(j%3===0){c.fillStyle=k[2];c.fillRect(Math.round(u+3),Math.round(w-3),1.65,1.65)}
   }
  })
 }
 function breakAt(x,y,k,from,r,dir=0){
  const u=(t-from)/.235;
  if(u<0||u>=1)return;
  const f=(1-u)*r;
  glint(x,y,59*r,33*r,k[1],.9*(1-u));
  for(let j=0;j<9;j++){
   const a=dir+j*2.4,w=(j%2?12:27)*f;
   shard(x,y,a,w*1.6,(j%2?3:6)*f,k,j%3)
  }
  glint(x,y,54*f,6*f,k[3],.76,dir)
 }
 function crack(x,y,k,z,s){
  if(z<=0)return;
  for(let j=0;j<7;j++){
   const a=j*.895+.2,l=(34+(j*13)%42)*s*ease(z),u=cos(a)*l,v=sin(a)*l*.21;
   const points=[x,y,x+u*.28,y+v*.2,x+u*.35+5,y+v*.62,x+u*.68,y+v*.56,x+u,y+v];
   shape(null,points,coal,2.3*s);
   shape(null,points,k[1],.91*s);
   shape(null,points.slice(0,6),k[3],.65*s)
  }
  glint(x,y,76*s,10*s,k[1],.5*(1-z*.6))
 }
 function arm(hot,x,y,r,h,motion=1){
  if(h<.02)return;
  const k=hot?fire:ice;
  const ax=x-30*h*cos(r),ay=y-30*h*sin(r);
  glint(ax,ay,59*h,30*h,k[1],.42,r);
  put(claw(hot),x,y,r,h);
  glint(x+12*h*cos(r),y+12*h*sin(r),18*h,8*h,k[1],.5,r);
  if(motion)chips(x,y,k,.3,4,h*.62,r+PI,.72)
 }
 function forgeCut(){
  const z=bell(t,.02,.28,.49,.86)*size;
  if(dash){
   if(back){
    for(let j=0;j<4;j++){
     const f=j%2===0?-1:1,v=sin(j*1.34+t*6)*5;
     plume(-34-43*drive-7*(j%3)+19*late,-50+f*(12+j*4)+v,5,-43+f*(12+j*2),v+8*f,9*z,j%2?fire:ice,j)
    }
    chips(-20,-42,fire,.12,13,.73,PI,.54);chips(-17,-53,ice,.33,8,.6,PI,.42)
   }
   if(front){plume(-28,-6,39*drive,-12,3,z*4,fire);glint(0,-2,63,8,fire[1],.46*z)}
   return
  }
  if(attack){
   const f=step===1?-1:1;
   for(let j=0;j<=(step===2?1:0);j++){
    const q=j?-1:f,hot=q>0;
    if(hot?!front:!back)continue;
    const r=q*(1.29-1.67*drive+.5*late),k=hot?fire:ice;
    const x=13+drive*(step===2?53:45)-31*late,y=-45+q*(22-29*drive+14*late);
    plume(4,-43+q*24,x+15,y,-q*11,9*z,k);
    arm(hot,x,y,r,z*(step===2?.55:.67));
    breakAt(77,y,k,.34,.53,r);chips(71,y,k,.34,8,.65,r,1.15)
   }
   return
  }
  if(skill){
   const focus=ease(cut(t,.18,.34)),end=1-cut(t,.52,.85);
   const u=mix(13,X,focus),v=mix(-43,Y,focus);
   if(back){
    arm(true,-11-drive*12,-33+12*late,-1.14,.75*z,0);
    glint(u,v,42*z,38*z,ice[1],.56);
    chips(12,-23,fire,.21,9,.55,-2.7,.6)
   }
   if(front){
    const a=Math.atan2(v+43,u-13),f=bell(t,.11,.28,.42,.76);
    plume(15,-42,u+15*cos(a),v+15*sin(a),0,f*13,ice);
    for(let j=-1;j<=1;j+=2){
     const p=[];
     for(let l=0;l<12;l++){
      const h=l/11,zig=(l%2?7:-3)*sin(h*PI)*sin(l*5+j*t*30);
      p.push(mix(19,u,h)+zig,mix(-43,v,h)+j*(6+zig)*sin(h*PI))
     }
     if(end)tint(end,()=>{shape(null,p,ice[0],3.3);shape(null,p,ice[3],1.3)})
    }
    arm(false,mix(19,u,.85*end),mix(-43,v,.85*end),a,.77*z);
    chips(u,v,ice,.34,16,.88,a,1.12);breakAt(u,v,ice,.34,.94,a)
   }
   return
  }
  if(evolve||support){
   if(back){
    for(let j=0;j<2;j++){
     const q=j?1:-1,k=j?ice:fire;
     const w=(evolve?46:35)*z,dx=q*(w+8),dy=-43-z*(evolve?37:13)+9*late;
     plume(q*10,-9,dx,dy,q*-15,z*17,k);
     arm(!j,dx,dy,q*.62-1.57,(evolve?.88:.72)*z);
     chips(dx,dy,k,.28,12,.82,-PI/2+q*.6,1.14)
    }
    if(evolve)crack(0,0,fire,cut(t,.25,.61),1)
   }
   if(front){
    const q=evolve?1:-1;
    plume(-49*z,-24+8*q,29*z,-9,6,5*z,fire);
    plume(46*z,-14-12*q,-21*z,-14,-6,5*z,ice);
    glint(10,-6,57,6,ice[1],.38*z);
    if(support)breakAt(36,-28,ice,.4,.65)
   }
   return
  }
  const squeeze=ease(cut(t,.17,.39)),retreat=ease(cut(t,.47,.84));
  const ax=mix(18,X,squeeze)-14+retreat*23,ay=mix(-42,Y,squeeze);
  if(back){
   crack(X,Y+44,fire,cut(t,.49,.73),1.15);
   plume(5,-81,ax+6,ay,-24,16*z,ice);
   arm(false,ax,ay-(18+23*retreat),.5+.56*retreat,1.06*z*(1-retreat));
   glint(X,Y,60,57,ice[1],pulse*.36);
   if(t>.21&&t<.7)for(let j=0;j<3;j++){
    const points=[];
    for(let l=0;l<=12;l++){
     const a=l*.23+j*2.04+t*4;
     const r=(22+8*sin(l*31+j*4+t*18)+20*cut(t,.35,.66))*size;
     points.push(X+cos(a)*r,Y+sin(a)*r*.84);
    }
    tint(bell(t,.21,.33,.56,.7),()=>{
     shape(null,points,ice[1],2.24);shape(null,points,ice[3],.89)
    })
   }
   const eruption=bell(t,.42,.58,.66,.95);
   for(let j=0;j<8;j++){
    const a=-PI*.8+j*.783-.74*late+.13*sin(j*4),q=(j*37%41+31)*eruption;
    plume(X,Y,X+q*cos(a),Y+q*sin(a),j%2?8:-6,11*eruption,j%3?fire:ice,j)
   }
  }
  if(front){
   plume(0,-16,ax+9,ay+5,19,17*z*(1-retreat),fire);
   arm(true,ax-6*retreat,ay+16+retreat*21,-.48-.42*retreat,1.08*z*(1-retreat));
   chips(X,Y,ice,.38,18,.93);chips(X,Y,fire,.5,26,1.04);
   if(t>.33&&t<.79)for(let j=0;j<6;j++){
    const a=j*1.05+t*2.5,r=15+47*cut(t,.31,.75),f=bell(t,.33,.45,.55,.79);
    const bx=X+cos(a)*r,by=Y+sin(a)*r;
    plume(bx,by,bx+sin(a)*28,by-cos(a)*23,6,4*f,j%2?ice:fire,j)
   }
   breakAt(X,Y,ice,.38,.88,-.48);breakAt(X,Y,fire,.53,1.34,.24);
   if(t>.52&&t<.92){
    const f=cut(t,.52,.92);
    for(let j=0;j<12;j++){
     const a=j*2.4,r=(j%2?40:65)*ease(f);
     at(X+r*cos(a),Y+r*sin(a)+f*f*19,a+f*4,(1-f)*(j%3?.68:1),()=>{
      shape('#311723',[-8,-6,3,-7,12,-2,3,6,-6,5],fire[1]);
      shape(fire[2],[-8,-5,3,-7,-1,-2,7,0,-4,-1]);
     })
    }
   }
  }
 }
 function sting(x,y,h,joint,sag,bend,side=1){
  if(h<.04)return;
  // The joints follow a single cubic. Hold the heavy hook tangent to the
  // last link even while the chain folds back towards Duy.
  const n=min(30,7+Math.floor(Math.hypot(x,y+24)/11));
  let u=side*4,v=-24,a=0;
  for(let j=1;j<=n;j++){
   const f=j/n,g=1-f;
   const dx=4*side*g*g*g+3*g*g*f*joint+3*g*f*f*(x-bend)+f*f*f*x;
   const dy=-24*g*g*g+3*g*g*f*sag+3*g*f*f*(y-13*side)+f*f*f*y;
   a=Math.atan2(dy-v,dx-u);
   const l=Math.hypot(dx-u,dy-v),w=(8.7-3.4*f)*h;
   at(u,v,a,1,()=>{
    shape('#2e2030',[-3,0,0,-w,l+2,-w*.72,l+3,w*.65,1,w],coal,1.65);
    shape('#714855',[0,-w*.79,l*.95,-w*.65,l,-w*.23,1,-.09*w]);
    shape('#cfaa8c',[0,-w*.7,l*.95,-w*.6,l*.35,-w*.42,1,-.1*w]);
    shape(blood[1],[-1,.1*w,l*.89,w*.15,l,w*.38,1,w*.73]);
    shape(j%3?blood[2]:acid[2],[l-2,-.3*w,l+1,-.53*w,l-.7,.62*w]);
    if(j%2)shape('#542136',[0,-w*.82,-.54*l,-w*1.92,l*.74,-w*.57],coal,.75)
   });
   u=dx;v=dy;
  }
  put(blade(),x,y,a,h);
  glint(x,y,21*h,6*h,blood[2],.59,a)
 }
 function maw(x,y,s,open,r){
  if(s<.04)return;
  const gape=4+open*21;
  at(x,y,r,s,()=>{
   shape('#120d17',[-51,0,-20,-gape,12,-gape,28,-gape*.46,26,gape*.42,-11,gape,-41,gape*.56]);
   glint(-3,0,40,19,acid[1],.89);
   for(let j=0;j<6;j++){
    const u=-24+j*11,h=gape*.8-2;
    shape(null,[u-2,-h,u+3*sin(j*2+t*9),0,u-3,h],acid[j%3?1:3],j%3?.85:1.6)
   }
   for(let j=0;j<2;j++){
    const sign=j?-1:1;
    put(jaw(),0,sign*-gape,sign*(-.29*open-.04),1,sign);
   }
   glint(-25,-gape-1,19,6,acid[1],.48,-.21);
   glint(16,1,32,6,acid[3],.7*(1-open));
  })
 }
 function core(x,y,s,r){
  if(s<.04)return;
  at(x,y,r,s,()=>{
   glint(0,0,44,46,acid[1],.76);
   for(let q=-1;q<=1;q+=2){
    c.save();c.scale(q,1);
    shape('#241321',[-1,-19,14,-29,10,-13,23,-20,16,-5,24,-8,15,8,19,15,3,22,-2,14],coal,2);
    shape(blood[2],[1,-17,14,-29,5,-17,9,-6,20,-16,11,-4,8,2]);
    shape('#a17d77',[6,15,17,2,12,10,15,12,9,14]);
    c.restore()
   }
   shape(acid[1],[-10,2,-7,-8,-1,-19,1,-12,11,-3,0,21],acid[0],1.2);
   shape(acid[3],[-7,0,-1,-14,2,-6,5,-3,0,14]);
   shape(acid[2],[0,-5,9,-3,0,13,4,0]);
   glint(0,2,38,10,acid[2],.79,-.35)
  })
 }
 function abyss(){
  const z=bell(t,.02,.24,.6,.93)*size;
  if(attack){
   if(step===0&&front){
    const a=-1.1+drive*1.45;
    sting(21+drive*39-late*30,-68+drive*32,.69*z,21,-3,16);
    plume(29,-92,74,-34,-13*drive,8*z,blood);
    chips(75,-40,blood,.34,10,.66,a,.9)
   }
   if(step===1&&back){
    const x=19+50*drive-late*36;
    sting(x,-43,.86*z,-26,-97,32);glint(x,-42,38,6,acid[1],.43*z);
    chips(73,-43,acid,.36,10,.64,-.17,.64)
   }
   if(step===2&&front){
    maw(26+drive*37,-42,z*.73,1-bell(t,.22,.37,.48,.78),-.13);
    chips(79,-41,acid,.34,13,.68);breakAt(79,-40,blood,.36,.61)
   }
   return
  }
  if(dash){
   if(back){
    sting(-26-drive*29+late*12,-51+sin(t*6)*19,.86*z,15,3,-41);
    plume(-70,-32,-13,-16,15,10*z,blood);
    chips(-24,-28,blood,.14,15,.78,PI,.84)
   }
   if(front){
    plume(-30,-8,32,-12,-3,5*z,acid);
    chips(8,-9,acid,.29,11,.5,-3.04,.6)
   }
   return
  }
  if(skill){
   const pull=ease(cut(t,.36,.62)),reach=ease(cut(t,.13,.34));
   const x=mix(31,mix(X,40,pull),reach),y=mix(-22,mix(Y,-31,pull),reach);
   if(back){
    plume(X,Y,x,y,-6,7*pulse*pull,acid);
    chips(X,Y,blood,.32,13,.74);
    glint(x,y,38,27,acid[1],.31*z);
   }
   if(front){
    sting(x,y,1.04*z,12,13-pull*32,42);
    breakAt(X,Y,acid,.34,.69);
    if(t>.35&&t<.75){
     const amount=bell(t,.35,.43,.59,.75);
     for(let j=0;j<7;j++){
      const f=(j*.21+t*1.7)%1;
      shard(mix(X,40,f),mix(Y,-34,f)+sin(j*5)*15,PI,18*amount,1.8,acid,j%2)
     }
    }
    breakAt(37,-32,blood,.62,.63);chips(37,-29,blood,.62,9,.6)
   }
   return
  }
  if(support||evolve){
   const radius=evolve?57:44;
   if(back){
    const h=radius*ease(cut(t,.02,.42));
    sting(-h,-55-26*z,.87*z,-68,11,19);
    sting(h,-49-26*z,.89*z,66,14,-13,-1);
    if(evolve){
     for(let j=-1;j<=1;j+=2){
      plume(5*j,-6,46*j,-114,23*j,13*z,blood);
      chips(30*j,-53,acid,.31,12,.77,-1.57+j*.4,.85)
     }
    }
    crack(0,2,acid,cut(t,.28,.61),.86)
   }
   if(front){
    core(support?34:0,-34,z*(support?.89:.62),.12*sin(t*12));
    for(let j=0;j<2;j++)plume(j?42:-38,-9,j?-22:35,-23,j?11:-9,z*4,acid,j);
    if(support)chips(29,-34,acid,.38,14,.71,.01,1.91)
   }
   return
  }
  // A drawn-in breath before the two hinged jaw plates snap shut.
  const grow=ease(cut(t,.08,.31)),open=bell(t,.08,.34,.45,.53)+.36*cut(t,.61,.74);
  const h=bell(t,.05,.24,.63,.89)*size;
  if(back){
   const sign=X<0?-1:1;
   sting(X-sign*7,Y+33,1.18*h,-19,20,60*sign);
   glint(X,Y,66*h,47*h,acid[1],.61*h);
   crack(X,Y+45,acid,cut(t,.5,.77),1.12);
   for(let j=0;j<10;j++){
    const a=j*2.4-t*.7,d=(.53-t)*54+48;
    if(t<.53)shard(X+cos(a)*d,Y+sin(a)*d,a+PI,17*grow,1.4*h,acid,j%3)
   }
  }
  if(front){
   maw(X-5,Y,h*1.04,open,-.19+.13*cut(t,.39,.54));
   if(t<.53)core(X+8,Y,open*h*.62,-.14);
   chips(X+10,Y,acid,.5,22,1.15);chips(X,Y,blood,.54,18,.98);
   breakAt(X+9,Y,acid,.53,1.03,-.08);
   if(t>.55){
    for(let j=0;j<9;j++){
     const u=cut(t,.55+j*.012,.98);
     const y=Y+3+u*u*(29+(j*37%17));
     shard(X+sin(j*2)*36,y,1.57,11*(1-u),1.64,acid,j%3)
    }
   }
  }
 }
 function star(x,y,s,a){
  if(s<.56)return;
  at(x,y,a,s,()=>{
   shape('#fff1b2',[0,-1.45,.29,-.37,1,0,.26,.31,0,1.46,-.28,.36,-.94,0,-.31,-.4],gold[1],.13);
   shape('#f9991e',[0,0,.95,0,.25,.29,0,1.4]);
   shape('#fff',[0,-1,.16,-.19,.66,0,.16,.14,0,.92,-.18,.21,-.63,0,-.19,-.21])
  })
 }
 function orbit(x,y,rx,ry,tilt,count,depth,scale){
  const u=cos(tilt),v=sin(tilt);
  for(let j=0;j<count;j++){
   const a=2*PI*j/count+t*5.63;
   if((sin(a)>0)!==depth)continue;
   const project=b=>[x+u*cos(b)*rx-v*sin(b)*ry,y+v*cos(b)*rx+u*sin(b)*ry];
   const [a1,a2]=project(a),[b1,b2]=project(a-.49);
   const h=scale*(1+.32*sin(a));
   plume(b1,b2,a1,a2,-1.3,h*1.52,gold,j);
   glint(a1,a2,12,12,gold[1],h*.58);
   star(a1,a2,h*(j%2?3.05:5.7),t*2+j)
  }
 }
 function scarf(s,fly){
  // Split-tail cloth streaming uphill. Copper underside, ember-lit hem.
  if(s<.03)return;
  at(-8,-59,-.06,s,()=>{
   for(let j=0;j<2;j++){
    const q=sin(t*9+j)*8,dx=j?-54:-72,h=(j?8:-15)+q-(fly?19:0);
    shape('#7c1b19',[2,1,-14,-9,-37,h-7,-49,h-2,dx,h+q,-47,h+11,-28,h+8,-8,8],coal,1.3);
    shape('#ff5b17',[0,1,-18,-7,-39,h-5,dx,h+q,-46,h+4,-29,h+3,-21,h+6,-11,3]);
    shape('#ffb62b',[-8,-3,-37,h-6,-45,h-3,-32,h-2,-19,h+4]);
    shape('#ffda66',[dx,h+q,-38,h-6,-46,h-2]);
   }
  })
 }
 function punch(x,y,a,h,k=gold,tail=1){
  if(h<.03)return;
  const u=cos(a)*h,v=sin(a)*h;
  glint(x-18*u,y-18*v,h*57,h*28,k[1],.46,a);
  if(tail){
   plume(x-87*u*tail+8*v,y-87*v*tail-8*u,x-22*u,y-22*v,-6*h,10*h,k);
   plume(x-69*u*tail-15*v,y-69*v*tail+15*u,x-20*u,y-20*v,4*h,5*h,gold)
  }
  put(fist(),x,y,a,h);
  glint(x+7*u-4*v,y+7*v+4*u,16*h,7*h,gold[2],.46,a-.15)
 }
 function sun(){
  const s=bell(t,.01,.28,.56,.85)*size;
  if(attack){
   const a=[.22,-.43,-.07][step],h=[.59,.73,.9][step]*s,x=20+(42+step*6)*drive-46*late,
      y=-42+sin(a)*(drive*44-27*late),f=cos(a);
   if(back){scarf(s*.64,false);shard(17,-33,a,54*s,3.7*s,gold)}
   if(front){
    punch(x,y,a,h,gold,.69);
    breakAt(x+12*f,y,gold,.33,.71*h,a);
    chips(78,y,gold,.35,10,.75,a,.96);
    star(x+14*f,y-9,7*pulse,t*4);
    if(step===2)orbit(x,y,27,11,.38,5,true,s)
   }
   return
  }
  if(dash){
   if(back){
    scarf(s,false);
    for(let j=0;j<6;j++){
     const y=-14-j*8+sin(j*3+t*7)*4;
     plume(-48-drive*27+(j%2?12:0),y,10,y-6,-5,j%2?3*s:5*s,j%2?gold:fire,j);
     star(-16-t*44+(j%2?13:0),y-6,4.1*s+.91*sin(j+t*6),t*5+j)
    }
   }
   if(front){
    chips(-6,-9,gold,.19,12,.82,PI,.54);
    glint(2,-4,59,9,gold[1],s*.58)
   }
   return
  }
  if(skill){
   const drop=ease(cut(t,.14,.36)),jump=1-cut(t,.46,.82),ax=X-66,ay=Y-66;
   const x=mix(ax,X,drop),y=mix(ay,Y,drop);
   if(back){
    scarf(s,true);
    plume(ax-33,ay-14,x,y,-7,s*17,fire);
    plume(ax-18,ay-19,x+6,y-7,-1,s*11,gold);
    for(let j=0;j<6;j++){
     const dx=(j%3)*12,dy=j%2?7:-7;
     star(mix(ax,X,drop*.69)+dx,mix(ay,Y,drop*.56)+dy,s*(3+j*.63),t*4)
    }
    crack(X,Y+43,gold,cut(t,.36,.68),.99)
   }
   if(front){
    punch(x-7,y-3,.92,1.1*s*jump,gold,.77);
    breakAt(X,Y,gold,.36,1.1,.78);chips(X,Y,gold,.36,17,.97,0,2.45);
    star(X,Y,12*bell(t,.3,.39,.48,.78),.13)
   }
   return
  }
  if(evolve||support){
   const radius=evolve?60:49;
   if(back){
    scarf(s,false);
    if(evolve)for(let j=0;j<6;j++){
     const a=-2.94+j*.548,x=cos(a)*radius*s,y=-52+sin(a)*radius*s;
     punch(x,y,a,.49*s,gold,.58);
     chips(x,y,gold,.28,4,.48,a,.44)
    }
    else{
     punch(44,-54,-1.29,.73*s);
     punch(-39,-46,-1.88,.73*s)
    }
    orbit(0,-50,radius,40,-.23,11,false,s);
    crack(0,-2,gold,cut(t,.28,.62),.87)
   }
   if(front){
    orbit(0,-40,radius,29,-.27,11,true,s);
    star(22,-33,7*s,t*2);
    chips(7,-14,gold,.28,14,.83,-1.57,1.49)
   }
   return
  }
  // The gauntlets arrive from alternating heights. Six contacts, in sync
  // with the six impact events. Their tails change colour like the silk in
  // the original armour study while all six metal hands remain gold.
  const tints=[fire,['#761325','#ee5917','#faaa27','#ffe8ac'],gold,
    ['#30733f','#50c883','#ddf56e','#ffffbc'],['#175079','#2faddc','#a6ece9','#ffffe8'],['#442055','#b567bf','#f7b5d4','#fff8ba']];
  if(back){
   scarf(s,true);
   orbit(X,Y,65,42,-.21,12,false,s);
   crack(X,Y+44,gold,cut(t,.52,.7),1.05)
  }
  for(let j=0;j<6;j++){
   if(j<4?!back:!front)continue;
   const hit=.28+j*.06,a=[.65,-.52,2.46,-2.69,PI,.07][j],u=ease(cut(t,hit-.145,hit));
   const shock=ease(cut(t,hit+.025,hit+.31));
   const hx=[-25,-22,28,30,25,-16][j],hy=[-34,27,-30,27,0,0][j];
   const x=X+hx-cos(a)*(1-u)*(j>=4?13:19)+cos(a)*shock*10;
   const y=Y+hy-sin(a)*(1-u)*11+sin(a)*shock*9;
   const d=[.68,.68,.76,.73,.81,.87][j]*size*bell(t,.01+j*.021,.21+j*.019,hit+.08,hit+.31);
   punch(x,y,a,d,tints[j],j===4?.66:.71);
   if(t>=hit){
    chips(X+hx,Y+hy,tints[j],hit,6,.7,a,1.41);
    breakAt(x+12*cos(a),y+12*sin(a),gold,hit,j===5?.99:.41,a)
   }
  }
  if(front){
   orbit(X,Y,62,44,-.21,12,true,s);
   breakAt(X,Y,gold,.58,1.26,.07);
   chips(X,Y,gold,.58,24,1.23);
   star(X,Y,13*bell(t,.54,.6,.65,.88),.18)
  }
 }
 try{
  if(id===forge)forgeCut();
  else if(id===deep)abyss();
  else sun();
  return true;
 }finally{c.restore()}
}
window.Q18Myth=Object.freeze({draw});
})();

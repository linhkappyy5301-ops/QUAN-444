// QUẬN 444 · Linh's five bow techniques. A technique follows the selected
// quiver, independently of the clothes drawn by the caller between layers.
(()=>{
'use strict';
const ink='#140f21',metal='#ffcf6f',white='#fff7d4';
const frost='linh-bang',flame='linh-hoa',royal='linh-hoang',storm='linh-loi',moon='trang-non';
const paints={
 [frost]:['#123355','#26669b','#56bbeb','#adf7ff','#f4ffff'],
 [flame]:['#4e1024','#b21929','#ff4d14','#ffb320','#fff5b4'],
 [royal]:['#571523','#9e381a','#db8419','#ffda57','#fffddd'],
 [storm]:['#331755','#773bc3','#008fdf','#50f4ff','#efffff'],
 [moon]:['#281841','#5f438f','#9c79dc','#e7c4ff','#fffae5']
};
const modes=['dash','attack','support','evolve','skill','ult'];
const {PI,sin,cos,min,max,sqrt,abs}=Math,twopi=PI*2,cl=x=>min(1,max(0,x)),step=(u,a,b)=>cl((u-a)/(b-a));
const mix=(a,b,t)=>a+(b-a)*t,swell=(u,a,b,c,d)=>step(u,a,b)*(1-step(u,c,d)),out=u=>1-(1-u)**3;
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
const cache=new Map();
// Cache etched weapon parts at two texels per scene unit. Dither within
// the sprite, keeping the silhouette and the surrounding scene untouched.
function die(key,x,y,w,h,engrave){
 if(cache.has(key))return cache.get(key);
 const a=document.createElement('canvas'),k=paints[key];
 a.width=w*2;a.height=h*2;
 const b=a.getContext('2d',{willReadFrequently:true});b.scale(2,2);b.translate(-x,-y);
 const paint=(d,col,line,n=1.2)=>{
  const p=new Path2D(d);
  if(col){b.fillStyle=col;b.fill(p)}
  if(line){b.strokeStyle=line;b.lineWidth=n;b.stroke(p)}
 };
 engrave(paint,b,k);
 const img=b.getImageData(0,0,a.width,a.height),v=img.data;
 for(let i=0;i<v.length;i+=4){
  if(v[i+3]<115){v[i+3]=0;continue}
  const u=(i/4)%a.width,r=i/(a.width*4)|0;
  const grain=((u*17+r*13+r*u*11)%21)-9-((u+r)%8===0?21:0);
  v[i+3]=255;v[i]+=grain;v[i+1]+=grain;v[i+2]+=grain;
 }
 b.putImageData(img,0,0);
 const glyph={a,x,y,w,h};
 cache.set(key,glyph);return glyph
}
function prism(){
 return die(frost,-3,-15,67,30,(p,b,k)=>{
  p('M0 2L6 -9L39 -13L60 -2L44 9L9 11Z',k[1],ink,1.8);
  p('M1 1L6 -7L38 -12L48 -9L38 -5L12 -1Z',k[3]);
  p('M11 -8L39 -12L30 -9L21 -8L16 -5L7 -6Z',k[4]);
  p('M6 2L37 -4L59 -2L35 0L13 5Z',k[2]);
  p('M22 2L36 -4L59 -2L38 0L39 3L16 7Z',k[3]);
  p('M35 -4L39 -12L60 -2L47 -4L45 -6L44 -3Z',k[4]);
  p('M40 -1L59 -2L44 9Z',k[2]);
  p('M9 10L26 6L43 7L38 1L35 5L28 4Z',k[0]);
  p('M7 -3L18 -4L11 -1L8 5L13 2M31 -9L28 -4L33 -4L27 2L37 -4M39 0L48 -1L45 5',null,k[4],.88);
  p('M17 -6L9 4M22 -6L16 1M25 -6L21 -1M27 -6L24 -2M8 -4L6 2',null,k[0],.7);
  p('M27 -2L24 7L31 2L28 3L37 -7Z',k[4]);
 })
}
function feather(){
 return die('ember',-3,-12,65,24,p=>{
  p('M0 0Q9 -10 24 -10L21 -6L39 -10L34 -6L59 -9L40 3L38 1L26 7L28 3L11 9Z','#7f1727',ink,1.8);
  p('M2 0Q14 -9 22 -9L18 -4L35 -9L30 -4L56 -8L33 0L19 1L12 4Z','#fc3417');
  p('M1 0L14 -5L13 -1L27 -4L24 -1L50 -6L30 -1L16 4Z','#ff9316');
  p('M1 0L13 -1L10 1L25 0L36 -2L24 2L15 2Z','#fff38a');
  p('M12 6L17 3L24 3L17 6ZM28 4L30 1L39 -1Z','#f83f0a')
 })
}
function bird(){
 return die('bird',-36,-32,77,60,p=>{
  p('M-32 -2L-6 -5L-24 -21L0 -11L-8 -29L14 -15L21 -13L25 -7Q39 -7 36 7Q32 1 22 4L10 15L-3 23L-8 15L-19 18L-12 12Z','#9c1729',ink,2.1);
  p('M-29 -3L0 -1L-21 -19L7 -7L-6 -26L16 -12L22 -7L11 -3L18 1L11 14L-3 21L1 11L-12 15Z','#ff4913');
  p('M-6 -11L3 -6L-2 -14L4 -9L9 -8L6 -13L14 -10L20 -5L10 0L4 9L-3 11L2 5L-14 3L4 1Z','#ff9c16');
  p('M-13 -1L5 -3L15 -3L9 1L5 6L6 1Z','#fff2b6');
  p('M15 0Q24 -12 34 -3L36 4Q31 -1 20 3L15 7Z','#ffb920',ink);
  p('M17 1Q28 -8 34 -2L25 -2Z','#fff7cb');
  p('M5 -7L20 -7L14 -2Z',ink);
  p('M11 -6L17 -6L14 -4Z',white)
 })
}
function crescent(){
 return die(moon,-33,-57,76,115,(p,b,k)=>{
  p('M-29 -52Q33 -44 34 1Q32 43 -30 52Q18 31 12 0Q18 -33 -29 -52Z',k[0],ink,2);
  p('M-29 -52Q28 -42 32 -2Q27 -21 5 -26Q-3 -42 -29 -52Z',k[2]);
  p('M-29 52Q30 39 33 2Q24 28 8 24Q2 41 -29 52Z',k[1]);
  p('M-29 -52Q24 -43 30 -9Q21 -36 -29 -52M-28 52Q31 40 32 2Q23 36 -28 52',k[4]);
  p('M-24 -49Q3 -39 11 -21L18 -24L14 -13L19 -17L13 0Q13 -30 -24 -49',k[3]);
  p('M-27 51Q16 31 13 0L20 15L14 12L18 25L12 22Z',k[3]);
  p('M14 -24L29 -14L31 -4L33 1L30 13L14 25L23 11L15 4L24 -12Z',k[2],ink);
  p('M16 -22L26 -13L29 -5L25 -10ZM18 21L27 9L28 14Z',metal);
  p('M13 -8L23 -12L36 -3L39 0L27 13L13 10L4 1Z','#974835',ink,1.7);
  p('M10 0L22 -10L37 0L24 10Z',metal);
  p('M14 0L22 -7L31 0L22 7Z',k[1],ink);
  p('M16 0L23 -6L28 0L21 3Z',k[3]);
  p('M16 1L22 -5L26 -4L22 0Z',white);
  p('M5 -37L-2 -42M10 -35L4 -41M16 -32L10 -38M9 34L6 39M15 28L13 34M17 26L18 32',null,k[3],1.4)
 })
}
function bolt(){
 return die(royal,-55,-12,86,26,(p,b,k)=>{
  p('M-45 -2L2 -2L2 2L-45 2Z','#e6a930',ink);
  p('M-52 -9L-35 -8L-26 0L-36 9L-53 9L-47 1Z','#9e152d',ink);
  p('M-50 -7L-38 -7L-31 -1L-44 -3ZM-49 7L-38 7L-31 1L-44 3Z','#ff5c19');
  p('M-47 -2L-35 -1L-38 -5L-33 -1L-35 -4L-29 0L-46 1Z',metal);
  p('M-8 -3L3 -5L-2 -10L14 -6L29 0L9 8L-1 8L2 4L-9 3Z',k[1],ink,1.6);
  p('M-7 -2L5 -3L2 -8L28 0L8 5L3 2L-5 3Z',k[2]);
  p('M-4 0L8 -3L5 -5L25 -1L10 0L7 2Z',k[3]);
  p('M6 -6L25 0L12 -1L12 -3L8 -3Z',k[4]);
  p('M-3 -4L1 -4L1 3L-3 4Z',k[3],ink,.85);
  p('M-27 -1L-15 -1L-26 0Z',white)
 })
}
function coil(){
 return die(storm,-30,-13,60,26,(p,b,k)=>{
  p('M-28 -6L-9 -9L-13 -4L0 -12L9 -5L26 0L6 7L-14 10L-9 5L-25 7L-15 1Z',k[0],ink,1.5);
  p('M-25 -5L-11 -8L-17 -2L1 -10L8 -4L1 -6L-5 -1Z',k[1]);
  p('M-21 6L-9 2L-11 5L21 0L-6 2L1 -3L-14 -1L1 -8L11 -3L25 0L-12 9L-8 6Z',k[2]);
  p('M-17 -1L1 -8L-4 -3L14 -4L7 -1L22 0L-6 6L0 2Z',k[3]);
  p('M-4 -1L6 -3L2 0L18 0L-7 5L-1 1Z',k[4]);
  p('M-17 0L-6 -4L-2 0L-6 4Z',metal,ink);
  p('M-13 -1L-7 -3L-9 0Z',white)
 })
}
function flareTile(col){
 if(cache.has(col))return cache.get(col);
 const a=document.createElement('canvas');a.height=a.width=64;
 const b=a.getContext('2d'),f=b.createRadialGradient(32,32,0,32,32,32);
 f.addColorStop(0,col);f.addColorStop(.25,col+'ab');f.addColorStop(.63,col+'30');f.addColorStop(1,col+'00');
 b.fillStyle=f;b.fillRect(0,0,64,64);cache.set(col,a);return a
}
function draw(c,o){
 const {kind,id}=o,k=paints[id];
 if(!k||!modes.includes(kind))return false;
 const still=o.still||reduced?.matches,t=still?.39:cl(o.progress??.39);
 if(!t||t===1)return true;
 const back=o.layer!=='front',front=o.layer!=='back',dash=kind==='dash',attack=kind==='attack',
  support=kind==='support',evolve=kind==='evolve',skill=kind==='skill',ult=kind==='ult';
 const unit=(o.height||72)/100,dir=o.face<0?-1:1,j=(o.step||0)%3,power=o.evo?1:.87;
 const tx=x=>(x-o.x)*dir/unit,ty=y=>(y-o.y)/unit-42;
 const aim=(skill||ult)&&Number.isFinite(o.targetX)&&Number.isFinite(o.targetY);
 const x=aim?tx(o.targetX):attack?113:106,y=aim?ty(o.targetY):attack?[-51,-38,-43][j]:-43;
 const h=swell(t,.01,.24,.58,.94)*power,m=out(step(t,.09,.36)),w=step(t,.55,.95);
 const epic=id===royal||id===moon;
 const span=(skill||ult)?(window.Q16FX?.duration(id,kind)||(skill?(epic?.67:.56):(epic?1.06:.72))):.24;
 const hit=skill?.23/span:ult?.36/span:.39;
 const wind=step(t,.03,.19),launch=step(t,.15,hit),vanish=step(t,hit+.09,hit+.35);
 c.save();c.translate(o.x||0,o.y||0);c.scale(unit*dir,unit);
 c.globalAlpha*=swell(t,0,.07,.77,1)*(still?.88:1);
 c.imageSmoothingEnabled=false;c.lineJoin='bevel';
 function put(q,x,y,a,u,v=u){
  if(abs(u)<.012||abs(v)<.012)return;
  c.save();c.translate(x,y);c.rotate(a);c.scale(u,v);c.drawImage(q.a,q.x,q.y,q.w,q.h);c.restore()
 }
 function group(x,y,a,u,v,fn){
  if(abs(u)<.012||abs(v)<.012)return;
  c.save();c.translate(x,y);c.rotate(a);c.scale(u,v);fn();c.restore()
 }
 function lit(x,y,w,h,col,alpha=.53,a=0){
  if(w<.15||h<.15||alpha<=0)return;
  c.save();c.globalAlpha*=cl(alpha);c.globalCompositeOperation='lighter';c.translate(x,y);if(a)c.rotate(a);
  c.drawImage(flareTile(col),-w,-h,w*2,h*2);c.restore()
 }
 function poly(col,v,line,width=1){
  c.beginPath();c.moveTo(v[0],v[1]);
  for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);
  if(col){c.closePath();c.fillStyle=col;c.fill()}
  if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
 }
 function ray(x,y,a,d,b,col=k[2],high=k[4]){
  if(d<.4||b<.17)return;
  const dx=d*cos(a),dy=d*sin(a),u=b*sin(a),v=-b*cos(a),px=x+dx*.36,py=y+dy*.36;
  poly(col,[x,y,px+u,py+v,x+dx,y+dy,px-u,py-v]);
  poly(high,[x,y,px+u,py+v,x+dx,y+dy])
 }
 function crystal(x,y,s,a){
  if(s<.36)return;
  const dx=sin(a)*s,dy=cos(a)*s;
  poly(k[4],[x+dx,y-dy,x+dy*.27,y+dx*.27,x-dx,y+dy,x-dy*.27,y-dx*.27]);
  poly(k[3],[x-dy,y-dx,x+dx*.21,y-dy*.21,x+dy,y+dx,x-dx*.21,y+dy*.21])
 }
 function ribbon(x,y,u,v,b,h,col=k[2],high=k[4]){
  if(h<.15)return;
  const d=Math.hypot(v-y,u-x),a=Math.atan2(v-y,u-x);
  if(d<1)return;
  group(x,y,a,1,1,()=>{
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.46*d,b*2-h,d,-.21*h);c.lineTo(d,h*.46);c.quadraticCurveTo(.42*d,b*2+h,0,0);c.fillStyle=col;c.fill();
   c.beginPath();c.moveTo(d*.4,b*.96);c.quadraticCurveTo(.74*d,b*1.22,d,-.23*h);c.lineTo(d,.16*h);c.quadraticCurveTo(.74*d,b*1.22+h*.6,d*.4,b*.96);c.fillStyle=high;c.fill()
  })
 }
 function debris(x,y,start,n,r,center=-PI/2,spread=PI){
  const u=(t-start)/.45;
  if(u<0||u>=1)return;
  const height=r*max(.01,1-u*u);
  for(let l=0;l<(still?n*.54:n);l++){
   const a=center+spread*((l*.618%1)*2-1),q=r*(9+42*(l*17%23)/23)*out(u);
   const px=x+q*cos(a),py=y+q*sin(a)+(31*u*u-20*u)*r;
   if(l%4===0&&id===flame)put(feather(),px,py,a+u*3,height*.27);
   else if(l%4===0&&id===frost)put(prism(),px,py,a+u*3,height*.2);
   else if(l%3===0&&epic)crystal(px,py,height*(l%5+2),a*.6);
   else ray(px,py,a+u*.6,height*(l%7+4),height*(.72+l%3*.62),l%2?k[2]:k[3]);
  }
 }
 function strike(x,y,start,size,rot=0){
  const f=(t-start)/.19;
  if(f<0||f>=1)return;
  const q=size*(1-f);
  lit(x,y,45*size,29*size,k[2],q*.83);
  for(let l=0;l<7;l++)ray(x,y,rot+l*2.7,q*(l%2?17:29),q*(l%2?2:4),k[3],k[4]);
  lit(x,y,60*q,6*q,k[4],.76,rot)
 }
 function arc(x,y,u,v,strength,phase){
  if(strength<.025)return;
  const a=Math.atan2(v-y,u-x),length=Math.hypot(u-x,v-y);
  if(length<1)return;
  const path=[],count=min(22,max(7,Math.ceil(length/8)));
  for(let l=0;l<=count;l++){
   const f=l/count,g=sin(f*PI)*(sin(l*4.2+phase+t*15)+.71*sin(l*7+t*39));
   const d=g*(3+strength*4),px=mix(x,u,f)+sin(a)*d,py=mix(y,v,f)-cos(a)*d;
   path.push(px,py);
   if(l%5===2){
    const sign=l%2?1:-1;
    poly(null,[px,py,px+sign*8,py-6,px+sign*4,py-9,px+sign*13,py-15],k[2],1.33*strength)
   }
  }
  poly(null,path,k[1],5*strength);poly(null,path,k[3],2.63*strength);poly(null,path,k[4],1.02*strength)
 }
 function missile(px,py,a,s){
  const u=cos(a)*s,v=sin(a)*s;
  lit(px-5*u,py-5*v,23*s,11*s,k[2],.64,a);
  if(id===frost)put(prism(),px-37*u,py-37*v,a,s*.74);
  if(id===flame){
   put(feather(),px,py,a+PI+.15,s*.83);
   put(feather(),px,py,a+PI-.21,s*.62,-s*.68);
   ray(px-11*u,py-11*v,a,29*s,6*s)
  }
  if(id===royal)put(bolt(),px,py,a,s);
  if(id===storm)put(coil(),px,py,a,s);
  if(id===moon)put(crescent(),px,py,a,s*.48);
 }
 function shoot(){
  if(back){
   lit(24,-49,24,12,k[2],h*.26);
   if(id===storm)arc(4,-38,29,-49,.72*h,1);
   if(id===moon)crystal(21,-28,5*h,t*4);
  }
  if(!front)return;
  const total=attack&&j===2?3:1;
  for(let l=0;l<total;l++){
   const q=total===3?l-1:0,v=attack?(j===1?15:q*19):0;
   const endX=x+(q?abs(q)*-11:0),endY=y+v;
   const f=step(t,.105+.035*l,hit+.035*l),dx=mix(19,endX,f),dy=mix(-47,endY,f)-sin(f*PI)*(j===1?14:q*5);
   const a=Math.atan2(endY+47-(j===1?31:14*q)*cos(f*PI),endX-19);
   const s=(total===3?.68:.96)*power*wind*(1-step(t,hit+.07,hit+.33));
   if(id===storm)arc(21,-47,dx,dy,s*.98,q+2);
   else{
    ribbon(12,-47,dx,dy,j===1?-12:3*q,3.32*s);
    ribbon(19,-46+q*2,dx,dy+4,j===1?-12:4*q,1.3*s,k[3]);
   }
   missile(dx,dy,a,s);strike(endX,endY,hit+.035*l,.74*s,a);
   debris(endX,endY,hit+.035*l,total===3?5:11,.63,a,1.27);
  }
 }
 function flee(){
  if(back){
   for(let l=0;l<6;l++){
    const u=l/5,a=-.13+u*.32,x=-69+u*31-4*m,r=sin(l*3+t*5)*5,y=-23-u*37+r;
    if(id===frost)put(prism(),x,y,a,h*(.37+u*.46));
    if(id===flame)put(feather(),x+34,y,a+PI,h*.66,(l%2?1:-1)*h*.69);
    if(id===royal)put(bolt(),x+28,y,a,h*.57);
    if(id===storm&&l%2===1)arc(x,y,7,-33-u*13,h*.68,l);
    if(id===moon&&l%2===1)put(crescent(),x+14,y,a+.2,h*.41);
    if(l%2===0)ribbon(x,-18-7*l,3,-34-3*l,-6+h*8,2.5*h)
   }
   debris(-23,-23,.13,13,.69,PI,.72)
  }
  if(front){
   lit(-4,-4,49,7,k[2],.41*h);
   ribbon(-42,-6,23,-3,2,3*h);
   if(id===storm)arc(-13,-13,24,-18,.62*h,4);
   if(epic)crystal(24,-5,7*h,t*3)
  }
 }
 // Ice grows out of the point under the target. Alternate peaks run
 // behind and in front of the actor, leaving a hollow in the middle.
 function winter(){
  const a=support?31:evolve?0:x,b=support?-7:evolve?-1:y+42;
  const q=ult?1.11:evolve?.97:support?.7:.93;
  const burst=ult?out(step(t,hit+.025,hit+.36)):0;
  const grow=out(step(t,skill?.18:.05,skill?hit+.08:.35));
  if(back){
   lit(a,b,81*q,9,k[2],grow*.59);
   lit(a,b-30,63*q,55*q,k[2],h*.42);
   if(skill){
    const dx=mix(26,a,launch),dy=mix(-47,y,launch);
    ribbon(14,-54,dx,dy,-6,5*h);
    missile(dx,dy,-.09,(1-vanish)*power*wind)
   }
   if(ult)for(let l=0;l<6;l++){
    const f=l*.99,dx=a+cos(f)*59*q*grow,dy=b+sin(f)*11*grow;
    poly(null,[a,b,(a+dx)*.5+4,(b+dy)*.5,a+(dx-a)*.77,b+(dy-b)*.29,dx,dy],k[2],1.9*h)
   }
  }
  for(let l=-4;l<=4;l++){
   const near=abs(l)===3||abs(l)===4;
   if(near?!front:!back)continue;
   if(support&&l<0)continue;
   if(skill&&abs(l)<2)continue;
   const tilt=l*.195+.043*sin(l*5.7),size=(1.6-.15*abs(l)+.17*sin(l*4))*q*power;
   const u=a+l*(3+6*grow)+sin(tilt)*burst*27,v=b+(near?4:-4)-burst*(l%2?17:32);
   put(prism(),u,v,-PI/2+tilt+tilt*burst*.56,size*grow*(1-burst*.91)*(1-w*.43),(.98+sin(l)*.19)*q*h*(1-burst*.69));
   if(l%2===0)crystal(u+sin(tilt)*size*grow*27,v-26*size*grow,h*(3.8-l*.23),l*.72+t*3)
  }
  if(front){
   if(ult){
    strike(x,y,hit,1.14,-.23);debris(x,y,hit,27,1.31);
    for(let l=0;l<9;l++){
     const a0=l*2.4,x0=x+cos(a0)*burst*49,y0=y+sin(a0)*burst*43;
     put(prism(),x0,y0,a0+t*2.3,.45*burst*h,.37*burst*h)
    }
   }else{
    debris(a,b-21,.32,17,.84,-PI/2,1.13);
    if(skill){
     strike(x,y,hit,.8);
     for(let l=0;l<6;l++){
      const a=l*PI/3+t*1.7;
      put(prism(),x+cos(a)*10,y+sin(a)*10,a,.31*h,.32*h)
     }
    }
   }
   ribbon(a-54*q,b+3,a+51*q,b,-4,h*5.7);
   if(evolve||support)for(let l=0;l<8;l++){
    const f=l*2.4+t;
    crystal(a+44*cos(f),b-42+sin(f)*38,h*(3.9+sin(f)),f)
   }
  }
 }
 // The wing has a folding wrist. Outer primaries lag behind the wrist
 // while the short coverts turn with it. The head stays on the flight line.
 function wings(px,py,s,beat){
  for(const side of [-1,1]){
   group(px,py,-.13,side*s,s,()=>{
    const wristX=35+6*beat,wristY=-29+14*beat;
    poly(k[1],[-3,1,wristX,wristY,wristX+14,wristY+9,29,8,10,16],ink,2);
    for(let l=0;l<8;l++){
     const tilt=-.81+l*.20+.23*beat+.05*sin(l*.83+t*9);
     put(feather(),wristX-l*2.5,wristY+l*4.2,tilt,.96-.042*l,1.11-l*.031);
    }
    for(let l=0;l<5;l++)put(feather(),5-l,-4+l*3,-.82+l*.28+.16*beat,.65-l*.04,.81-l*.07);
    ribbon(2,-5,wristX,wristY-4,-5,3.41,k[3],k[4]);
    lit(wristX,wristY,22,14,k[2],.47,-.76)
   })
  }
 }
 function phoenix(){
  const beat=sin(2*PI*(t+.15)),rise=out(step(t,.07,.46));
  if(evolve||support){
   if(back){
    wings(0,-47,rise*(evolve?.89:.81)*power*(1-w*.83),beat);
    lit(1,-36,53,24,k[2],.32*h);
    for(let l=0;l<7;l++)put(feather(),(l-3)*6,-6,-PI/2+(l-3)*.29,.57*h,.8*h)
   }
   if(front){
    ribbon(-49,-19,35,-3,7,8*h);ribbon(52,-22,-20,-4,-6,3*h,k[3]);
    if(support)put(bird(),41,-31,-.37,.58*h);
    debris(0,-23,.2,20,.99,-PI/2,1.45);lit(2,-3,44,9,k[2],.52*h)
   }
   return
  }
  const dx=mix(27,x,launch)+(ult?11*launch:0),dy=mix(-46,y,launch)-sin(launch*PI)*7;
  const burn=swell(t,.17,hit,.68,.91);
  if(back){
   for(let l=-2;l<=2;l++){
    const u=sin(l*3+t*11)*7;
    ribbon(15,-44+l*4,dx,dy+l*4,u-4,4*h,k[l===0?3:2])
   }
   lit(dx,dy,66,41,k[2],burn*.59);
  }
  if(skill){
   if(back){
    for(let l=0;l<7;l++){
     const a=-1.51+(l-3)*.38+.12*sin(t*12+l);
     put(feather(),dx,dy+9,a,(.7+.26*sin(l*2+t*16))*burn,.93*h)
    }
   }
   if(front){
    missile(dx,dy,-.02,h);strike(x,y,hit,.9);
    debris(x,y,hit,18,.98,-PI/2,1.7)
   }
   return
  }
  const flick=hit+.29/span,form=burn*power;
  if(back){
   wings(dx,dy,form*.95,beat);
   for(let j=-2;j<=2;j++){
    const f=sin(t*8+.76*j);
    ribbon(dx+j*18-8,dy+51,dx,dy,j*4+5*f,form*6,k[j===0?3:2]);
    put(feather(),dx+6*j,dy+6,1.82-.17*j,.75*form,.73*form)
   }
   lit(x,y+36,80,11,k[1],.6*h);
  }
  if(front){
   put(bird(),dx,dy,-.22,form*.92);
   lit(dx+9,dy+6,24,11,k[2],.58*h);
   strike(x,y+9,hit,.64,-.15);debris(x,y,hit,12,.88);
   strike(x,y,flick,1.05,.12);debris(x,y,flick,23,1.24);
   const f=step(t,hit+.11,flick+.18);
   for(let l=0;l<7;l++){
    const a=l*2.4;
    put(feather(),x+cos(a)*f*63,y+sin(a)*f*47,a-.21+t*.6,f*(1-f)*1.7,f*(1-f)*1.8)
   }
  }
 }
 // The ruler's throne unfolds from a stair of bronze. Its thirteen
 // lancets become the arrow shafts for the three volleys.
 function steppe(a,b,w,s){
  group(a,b,0,w,s,()=>{
   poly('#682520',[-49,-4,-37,-11,35,-11,49,-4,49,2,-49,2],ink,2);
   poly(k[2],[-48,-4,-36,-10,34,-10,48,-4],ink);
   poly(k[3],[-48,-4,48,-4,48,-2,-48,-2]);
   for(let l=-3;l<=3;l++){
    const u=l*13;poly(metal,[u-4,-2,u,-1,u+4,-2,u,1])
   }
  })
 }
 function court(){
  if(ult){
   const r=step(t,.03,.26);
   if(back){
    glintBase(x,y+44);
    for(let l=-3;l<=3;l++){
     const f=abs(l),u=x+l*14,v=y-52+f*5+sin(t*12+l)*3;
     const luster=swell(t,.02,.19,.41,.63);
     put(bolt(),u,v,-1.57+.11*l,(1-f*.112)*.74*luster,(1-f*.06)*luster);
     crystal(u,v-8,luster*4,0)
    }
   }
   for(let wave=0;wave<3;wave++){
    const beat=hit+wave*.22/span,g=step(t,beat-.21,beat),drop=swell(t,beat-.21,beat-.12,beat+.054,beat+.16);
    if(!drop)continue;
    const tilt=[.42,-.4,.02][wave];
    for(let l=-2;l<=2;l++){
     if(l%2?!back:!front)continue;
     const a=PI/2-tilt+l*.04,ux=x+19*l,uy=y+29+abs(l)*3;
     const dx=ux-cos(a)*87*(1-g*g),dy=uy-sin(a)*78*(1-g*g);
     const s=.72*drop*power*(wave===2?1.13:.87);
     ribbon(ux-cos(a)*88,uy-sin(a)*94,dx,dy,3*l,s*4);
     put(bolt(),dx,dy,a,s,s*1.14);
     lit(dx,dy,15,13,k[2],s*.49);
     if(l%2===0)strike(ux,uy,beat,.48,0)
    }
    if(front)debris(x,y+32,beat,10,.87,-PI/2,1.48)
   }
   if(front)lit(x,y-56,42,9,k[2],r*h*.37);
   return
  }
  const px=skill?x:0,py=skill?y+44:1;
  const expand=out(step(t,.07,.39))*(1-.68*w),v=(support?.83:1)*expand*power;
  if(back){
   for(let j=0;j<3;j++)steppe(px,py-8*j,.98*v*(1-.11*j),v);
   for(let j=-6;j<=6;j++){
    const dx=j*6.3,f=abs(j),b=py-17+f*.74,l=(82-f*5+(j%2?7:0))*v,a=dx*.006;
    const u=px+dx+sin(a)*l,q=b-cos(a)*l;
    poly('#76202a',[px+dx-5,b,u-4,q,u+4,q,px+dx+5,b],ink);
    ribbon(px+dx,b,u,q,-1,3.5*v);
    put(bolt(),u,q,a-PI/2,.55*v,.6*v);
    if(j%2===0)crystal(u,q-7,v*4,.12)
   }
   for(const q of [-1,1]){
    if(!skill){
     for(let j=0;j<4;j++)ribbon(q*31,-77+j*4,q*(42+j*7),-24+j*5,q*(12+sin(j+t*7)*4),8*h,k[1],k[2])
    }
    lit(px+q*29,py-33,19,37,k[2],.42*h)
   }
   glintBase(px,py)
  }
  if(front){
   if(skill){missile(mix(19,x,launch),mix(-43,y,launch),0,h*(1-vanish));strike(x,y,hit,.88)}
   for(const q of [-1,1]){
    put(bolt(),px+q*28,py-21,-1.57+q*.51,.63*v);
    crystal(px+q*41,py-27,6*h,.14)
   }
   debris(px,py-12,.26,19,.93,-1.57,1.36)
  }
 }
 function glintBase(a,b){
  lit(a,b,63,7,k[2],h*.61);
  ray(a-49,b,0,100*h,1.5*h,k[2],k[4])
 }
 // Actual chain vertices are projected by combat. A single target gets
 // the second strike in place. Never invent hits on nearby bystanders.
 function tempest(){
  if(evolve||support){
   const n=support?5:7;
   let prev;
   for(let l=0;l<n;l++){
    const a=(l/(n-1))*PI+PI,dx=cos(a)*51*h,dy=-37+sin(a)*64*h;
    if(back){
     put(coil(),dx,dy,a,.66*h,.82*h);
     if(prev)arc(prev[0],prev[1],dx,dy,h,l);
     if(l%2===0)arc(dx,dy,0,-42,h*.76,l+1);
     lit(dx,dy,23,15,k[2],.41*h)
    }
    prev=[dx,dy]
   }
   if(front){
    arc(-42,-12,38,-19,h*.89,3);
    if(support)arc(-24,-29,47,-37,h*.62,1);
    debris(10,-21,.31,18,.8,-PI/2,1.97);
    glintBase(0,-3)
   }
   return
  }
  const charge=swell(t,.12,hit,.66,.91)*power;
  if(back){
   arc(16,-45,mix(26,x,launch),mix(-46,y,launch),charge,1);
   glintBase(x,y+44);
   if(ult){
    const start=y-74;
    for(let l=-1;l<=1;l++){
     const dx=x+l*31,b=start+abs(l)*19;
     arc(dx,b,x+l*7,y,l===0?1.79*charge:.84*charge,l+2);
     put(coil(),dx,b,1.58+l*.46,.78*h)
    }
    lit(x,y-38,15,55,k[2],.7*charge)
   }else{
    for(let l=0;l<3;l++){
     const dx=x+(l-1)*35;
     arc(dx,y-31,dx,y+32,h*.75,l);
     put(coil(),dx,y-34,-1.55,.6*h)
    }
    arc(x-36,y-36,x+36,y-36,h*.91,1);
    arc(x-34,y+24,x+34,y+24,h*.76,2)
   }
  }
  if(front){
   const primary=hit+.095/span;
   const chain=aim&&Array.isArray(o.chain)?o.chain:[];
   if(aim&&chain.length){
    let ax=x,ay=y;
    for(let l=0;l<min(chain.length,ult?4:2);l++){
     const b=chain[l];if(!Number.isFinite(b.x)||!Number.isFinite(b.y))continue;
     const u=tx(b.x),v=ty(b.y),start=ult?primary+l*.095/span:hit;
     const local=step(t,start-.084,start);
     arc(ax,ay,mix(ax,u,local),mix(ay,v,local),swell(t,start-.084,start,start+.085,start+.24),l);
     strike(u,v,start,.54);debris(u,v,start,7,.52);
     ax=u;ay=v
    }
   }else if(ult){
    const second=hit+.24/span;
    arc(x+27,y-73,x,y,swell(t,second-.09,second,second+.06,second+.24)*1.41,4);
    strike(x,y,second,1)
   }
   missile(mix(21,x,launch),mix(-43,y,launch),ult?1.31:0,h*(1-vanish));
   strike(x,y,hit,ult?1.11:.79);debris(x,y,hit,17,.95)
  }
 }
 function lunar(){
  if(evolve||support){
   const g=out(step(t,.025,.34))*(1-w*.71);
   const f=-1.57+.48*sin(t*4);
   if(back){
    for(const q of [-1,1]){
     const dx=(support?22:32)*q;
     put(crescent(),dx,-54,q>0?-.21:PI+.21,g*power*(support?.7:1.03));
     lit(dx+q*16,-54,27,46,k[2],g*.47)
    }
    if(evolve)put(crescent(),0,-76,f,g*.82)
   }
   if(front){
    for(let l=0;l<11;l++){
     const a=l*twopi/11+t*4;
     if(sin(a)<0)continue;
     crystal(53*cos(a),-32+sin(a)*23,(5+sin(l*3))*h,t+l);
     ribbon(53*cos(a-.34),-32+sin(a-.34)*23,53*cos(a),-32+sin(a)*23,-1,h*1.5)
    }
    debris(0,-16,.24,16,.81,-1.57,1.34);glintBase(0,-1)
   }
   return
  }
  const second=hit+(ult?.34:.32)/span,pass=step(t,hit,second);
  const ret=step(t,second,1),turn=sin(pass*PI);
  if(back){
   lit(x,y,62,59,k[2],.5*h);
   if(ult)glintBase(x,y+39)
  }
  for(let l=0;l<(ult?2:1);l++){
   if(l?!back:!front)continue;
   const q=l?-1:1;
   const s=power*(ult?1:.88)*swell(t,.06,.23,second,.996);
   const a=mix(25,x,launch)+turn*48-ret*(x-25),b=mix(-49,y,launch)+q*(ult?16:5)*sin(PI*(launch+pass))+(ult?q*17:0);
   const angle=q*(-.47+launch*.14+pass*PI+ret*.52);
   const pattern=ult?.88:.89;
   ribbon(7,-42,a,b,-q*(22+19*turn),8*s);
   ribbon(19,-37,a+4,b+9,-q*(14+15*turn),3.1*s,k[3],metal);
   lit(a,b,42*s,36*s,k[2],.43*h);
   put(crescent(),a,b,angle,.88*s*pattern);
   for(let j=0;j<4;j++){
    const d=.18+j*.17,px=mix(24,a,d),py=mix(-44,b,d)-q*sin(d*PI)*(24+15*turn);
    crystal(px,py,(2+sin(j*8)*1.5)*h,t*5+j)
   }
   if(t>=second&&ult){
    const u=step(t,second,.98);
    for(let j=0;j<7;j++){
     const f=cl(u*1.33-.047*j),dx=mix(x,8,f),dy=mix(y,-34,f)+q*sin(f*PI)*(17+j*2);
     crystal(dx,dy,sin(f*PI)*(2+j*.72),f*3+j)
    }
   }
  }
  if(front){
   strike(x,y,hit,.79,-.4);strike(x,y,second,.93,.37);
   debris(x,y,hit,16,.83,-.17,2.07);debris(x,y,second,13,.79,PI,.99);
   if(ult)lit(4,-31,28,28,k[3],.58*ret)
  }
 }
 try{
  if(dash)flee();
  else if(attack)shoot();
  else if(id===frost)winter();
  else if(id===flame)phoenix();
  else if(id===royal)court();
  else if(id===storm)tempest();
  else lunar();
  return true
 }finally{c.restore()}
}
window.Q18Crystal=Object.freeze({draw});
})();

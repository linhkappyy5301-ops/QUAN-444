// Dũng · The lens, the bamboo steamer and the river dragon. Each cast has
// its own relative clock. The worn skin need not own the selected skill.
(()=>{
'use strict';
const G=window,{PI,sin,cos,min,max,floor,abs,hypot,atan2}=Math,TAU=2*PI;
const slate='#18232b',ink='#1b1017',bone='#fff3c6',brass='#e5963e',gold='#ffcb55',rust='#a5461e';
const jade='#55e6aa',pine='#23513f',ice='#affdff',blue='#38bad6',scarlet='#ef4229';
const sat=u=>max(0,min(1,u)),out=u=>1-(1-sat(u))**3;
const hash=i=>{let n=Math.imul(i+1319,0x85ebca6b);n=Math.imul(n^(n>>>16),0x1b873593);return ((n^(n>>>12))>>>0)/4294967296};
const paths=new Map(),cache=new Map(),reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
function draw(c,o){
 const {id,kind='ult',step=0,evo=false}=o;
 if(!['dung-may','dung-hao','dung-long'].includes(id)||!['attack','dash','skill','support','evolve','ult'].includes(kind))return false;
 const front=o.layer!=='back',back=o.layer!=='front',still=o.still||reduce?.matches;
 const t=still?.415:sat(o.progress??.415),power=evo?1.1:1,scale=(o.height||70)/100,face=o.face<0?-1:1;
 if(t===0||t===1)return false;
 const attack=kind==='attack',dash=kind==='dash',skill=kind==='skill',aid=kind==='support',change=kind==='evolve',ult=kind==='ult';
 const aimed=(skill||ult)&&Number.isFinite(o.targetX)&&Number.isFinite(o.targetY);
 const X=aimed?(o.targetX-(o.x||0))*face/scale:109,Y=aimed?(o.targetY-(o.y||0))/scale:0;
 const span=G.Q16FX?.duration(id,kind)||(ult?.98:.56);
 const pulse=(j,spacing,half)=>sat((t*span-(ult?.36+j*spacing:.23)+half)/(2*half));
 const u=out((t-.055)/.48),end=sat((t-.57)/.43),pull=sin(PI*sat((t-.13)*2.1)),phase=TAU*t;
 const along=32+step*4,barrel=-48-(evo?4:0);
 function place(x,y,a,r,fn,sy=r){
  c.save();c.translate(x,y);c.rotate(a);c.scale(r,sy);fn();c.restore()
 }
 function alpha(v,fn){const a=c.globalAlpha;c.globalAlpha*=sat(v);fn();c.globalAlpha=a}
 function path(d,fill,edge=ink,w=1.75){
  let p=paths.get(d);
  if(!p){p=new Path2D(d);paths.set(d,p)}
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p)}
 }
 function line(d,clr,w=1){path(d,null,clr,w)}
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function trace(col,w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
 function halo(x,y,r,col,sy=1){
  c.save();c.translate(x,y);c.scale(1,sy);c.globalCompositeOperation='lighter';
  const g=c.createRadialGradient(0,0,0,0,0,r);
  g.addColorStop(0,col);g.addColorStop(.5,col+'50');g.addColorStop(1,col+'00');box(-r,-r,2*r,2*r,g);
  c.restore()
 }
 // Scratch the stationary hardware once. Pixel density matches the outfit
 // cels, without re-rasterizing the sprite each time the camera zooms.
 function plate(key,w,h,job){
  let b=cache.get(key);
  if(!b){
   b=document.createElement('canvas');b.v10Inked=true;b.width=w*2;b.height=h*2;
   const old=c;
   try{
    c=b.getContext('2d');c.translate(w,h);c.scale(2,2);c.lineJoin='bevel';job();
    c.globalCompositeOperation='source-atop';
    for(let k=0;k<w*h/6;k++){
     const x=floor((hash(k*3)-.5)*w),y=floor((hash(k*3+1)-.5)*h);
     box(x,y,1+hash(k*3+2),.7,k%4?'#1e10194b':'#ffeeae64')
    }
   }finally{c=old}
   cache.set(key,b)
  }
  c.drawImage(b,-w/2,-h/2,w,h)
 }
 function fireflies(x,y,n,p,aim,spread,len,clr,gravity=18){
  if(p<=0||p>=1)return;
  alpha(1-p*p,()=>{
   for(let j=0;j<n;j++){
    const theta=aim+spread*(hash(j+8)-.5),r=(.23+.77*hash(j+4))*len*out(p*.72);
    const dx=cos(theta)*r,dy=sin(theta)*r;
    const a=floor(x+dx),b=floor(y+dy+gravity*p*p);
    c.beginPath();c.moveTo(a,b);c.lineTo(a-dx*.22*(1-p),b-dy*.22*(1-p));trace(clr,1.2+j%3*.5);
    box(a,b,1.5,1.4,bone)
   }
  })
 }
 function ray(x,y,a,b,col,width){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);trace(col,width)
 }
 // Camera • iridescent glass, moving shutter leaves and exposed negatives.
 function glass(){
  plate('glass',76,76,()=>{
   dot(0,0,37,ink);dot(0,0,34,brass);dot(0,0,32,slate);dot(0,0,26,'#697b77');
   for(let j=0;j<32;j++)place(0,0,j*PI/16,1,()=>{
    box(-.8,-35,1.3,5,ink);
    if(!(j%4)){dot(0,-30,1.9,brass);dot(-.5,-30,1,bone)}
   });
   dot(0,0,25,'#102436');dot(0,0,21,'#116378');dot(0,0,18,ink);
   path('M-20 3Q-21 -18 -1 -21Q-12 -15 -20 3Z',ice,null)
  })
 }
 function shutter(p){
  glass();
  for(let j=0;j<7;j++)place(0,0,j*TAU/7+t*.8,1,()=>{
   place(0,-18,.12+.78*p,1,()=>path('M-2 0Q7 0 13 6L3 17L-6 9Z','#597886',slate,1.2))
  });
  dot(0,0,3+10*p,'#0b242e');dot(-2,-2,2+8*p,blue);dot(-3,-3,1+4*p,ice);
  halo(0,0,25+18*p,'#29a4c8')
 }
 function flash(x,y,s){
  if(s<=0)return;
  halo(x,y,39*s,'#45c3db');
  place(x,y,0,s,()=>{
   path('M-44 0L-9 -2L-16 -9L-4 -5L1 -28L4 -5L12 -8L8 -1L49 0L7 2L15 10L3 6L1 24L-3 5L-11 8L-7 2Z','#f9ffff',ice,1);
   box(21,-4,7,1,ice);box(-28,4,13,1,ice)
  })
 }
 function strip(){
  plate('strip',84,36,()=>{
   box(-42,-17,84,34,ink);box(-42,-12,84,24,'#297587');
   for(let j=0;j<4;j++){
    box(-41+21*j,-11,18,22,'#172636');box(-39+21*j,-9,9,2,'#326373')
   }
   for(let j=0;j<14;j++)for(const s of [-1,1])box(-41+6*j,s*14-1,3,2,'#94cdd0')
  })
 }
 function negative(){
  plate('negative',62,82,()=>{
   box(-29,-39,58,78,ink);box(-21,-36,42,72,'#549aab');box(-19,-34,38,68,'#10283a');
   for(const s of [-1,1])for(let j=0;j<12;j++)box(s*25-1.6,-35+6.1*j,3.2,3,ice);
   // A hunched witness only visible on the reversal stock.
   path('M-19 34V24L-13 12L-5 7L-11 -6L-13 -21L-4 -26L8 -24L14 -18L11 -4L6 7L16 14L19 25V34Z','#477583',ice,1.2);
   path('M-9 -17L3 -21L10 -11L5 -1L-2 2L-7 -6Z',slate,null);
   line('M-7 -11L-2 -9M3 -10L8 -12M-3 -3H2M-12 17L-5 10L8 12M-13 23L-5 18L7 19M-12 28L-6 25L9 26',ice,2);
   line('M-6 -16Q-3 -8 4 -13M-3 -5L-3 2M2 -4V3M-4 1V7L0 9L4 4M-16 18L-10 13M-6 18L-9 29M9 18L13 31',ice,1);
   for(let j=0;j<18;j++)box(-17,-31+j*3.6,32*hash(j),.68,'#93ffff5a')
  })
 }
 function optic(){
  const x=X,y=Y-48;
  if(back){
   if(skill){
    for(const s of [-1,1])place(x+s*(6+19*u),y-7*s-12*end,.23*s,power*(.41+.48*u),negative)
   }else if(ult){
    for(let j=2;j>=0;j--){
     const p=sat((t-j*.14)*1.83);
     if(p)place(x+(j-1)*42*u,y+(j===1?-22:4),0,(j===1?.86:.62)*out(3*p)*power,()=>shutter(sin(PI*p)))
    }
   }else if(dash){
    for(let j=0;j<2;j++)place(-30-j*54-17*t,-26-14*j,.33-j*.22,.81,strip)
   }else if(change){
    place(0,-53,phase*.14,1.65*u*power,()=>shutter(pull));
    for(const s of [-1,1])place(52*s*u,-41-18*u,s*.17,.54,()=>shutter(u))
   }else if(aid){
    for(const s of [-1,1])place(54*s*u,-51-10*s,.17*s,.6*power,()=>shutter(pull))
   }
  }
  if(!front)return;
  if(attack){
   const a=along+43*u,b=barrel+[8,-7,1][step],s=power*(step===2?.81:.55);
   for(let j=0;j<=step;j++)ray(along,barrel,a,b+7*(j-step/2),j?ice:blue,j?1.4:3);
   flash(a,b,s*(.45+.8*pull));fireflies(a,b,12,t,.1,3,39,ice)
  }else if(skill||ult){
   const reveal=ult?(.18+cos(phase*3)*.08):.24;
   if(!aimed||X>43)alpha(.57,()=>{
    c.beginPath();c.moveTo(32,barrel);c.lineTo(x,y-35);c.lineTo(x,y+35);c.closePath();c.fillStyle='#54ecfb62';c.fill()
   });
   flash(34,barrel,reveal+pull*.32);
   if(ult)for(let j=0;j<3;j++){
    const p=pulse(j,.22,.16),a=x+(j-1)*42*u,b=y+(j===1?-22:4);
    flash(a,b,sin(PI*p)*power);fireflies(a,b,17,p,-1,5.4,54,ice)
   }
   else flash(x,y,.22+.8*pull);
   for(let j=0;j<4;j++)place(x,y,j*PI/2,1,()=>{
    line('M-44 -21V-41H-24',ink,5);line('M-44 -21V-41H-24',ice,2.6)
   })
  }else{
   flash(dash?-36:32,dash?-18:barrel,power*(.26+pull*.48));
   fireflies(dash?-19:0,-3,18,t,dash?-2.6:-1.6,2.4,90,ice)
  }
 }
 // Há cảo • woven bamboo, pleated buns and rising jade steam.
 function bun(){
  plate('bun',42,34,()=>{
   path('M-18 5Q-19 -3 -10 -7L-12 -13L-6 -12L1 -15L8 -12L14 -13L10 -5Q23 5 15 12Q1 18 -14 12Z','#deb781');
   path('M-16 7Q-17 0 -8 -6L-9 -11L-4 -9L1 -12L8 -10L12 -11L8 -4Q18 3 12 8Q4 13 -16 7Z',bone,null);
   line('M-8 -6Q-13 -1 -10 5M-4 -7Q-8 -1 -5 7M2 -7Q7 -3 6 4M8 -6L10 -1','#ae7d46',1.4);
   path('M-9 -9Q-2 -4 10 -9Q3 -12 -9 -9Z','#d68845','#75482b',1)
  })
 }
 function basket(){
  plate('basket',102,68,()=>{
   path('M-48 -12Q-5 -36 48 -12L43 19Q2 40 -43 19Z','#bc622d',ink,2.6);
   path('M-46 -10Q0 9 46 -10L43 13Q8 31 -43 13Z',brass,null);
   path('M-25 -3L-21 19L3 22L4 -1Z','#f8bc67',null);
   line('M-46 12Q1 34 46 12M-45 16Q0 38 44 16',rust,2.1);
   line('M-43 15Q0 35 44 15M-42 3Q-5 18 44 4',gold,1.5);
   for(let j=-4;j<=4;j++){
    const y=-j*j*.53;
    box(j*9,y,1.4,15,'#86452c');box(j*9+1.5,y,1,13,'#ffe8a6')
   }
   path('M-48 -12Q-3 -37 48 -12Q6 12 -48 -12Z','#684134',ink,2);
   line('M-45 -12Q0 -32 44 -12Q0 6 -45 -12',gold,2)
  })
 }
 function lid(){
  plate('lid',108,56,()=>{
   path('M-50 1L-45 -10Q-3 -28 45 -10L50 1L48 8Q8 25 -48 8Z',brass,ink,2.5);
   path('M-46 -4Q2 -29 46 -4Q-5 17 -46 -4Z','#cd7f40',rust,1.5);
   for(let j=-4;j<=4;j++)ray(9*j-4,3-.38*j*j,9*j+1,-13+.4*j*j,gold,2);
   for(let j=-1;j<=1;j++)ray(-39+abs(j)*9,-4+j*5,39-abs(j)*9,-4+j*5,rust,1.5);
   line('M-48 2Q0 21 48 2',rust,2);line('M-42 6Q0 21 42 6',gold,2);
   line('M-10 -7L-8 -18H9L11 -7',ink,6);line('M-10 -7L-8 -18H9L11 -7',gold,3)
  })
 }
 function mist(x,y,w,h,n,seed){
  for(let j=0;j<n;j++){
   const k=seed*29+j,p=(t*1.21+hash(k))%1;
   const a=x+(hash(k+70)-.5)*w*(.42+p)+sin(phase*2+j)*6,b=y-p*h;
   alpha(.82*sin(PI*p),()=>place(a,b,.34*sin(j+phase),.23+.72*p,()=>{
    path('M-3 17Q-20 11 -12 3Q-26 -5 -12 -12Q-12 -27 4 -19Q24 -25 18 -8Q24 2 13 8Q11 19 -3 17Z','#69d2ac',null);
    path('M-11 6Q-19 -3 -7 -9Q-5 -21 6 -15Q15 -21 16 -8Q9 -12 0 -4Q-10 -3 -11 6Z','#e1ffe1',null);
    line('M-4 9Q13 13 9 1Q7 -4 2 2',bone,1.8)
   }))
  }
 }
 function steam(){
  const x=X,y=Y-32;
  if(back){
   if(skill||ult){
    halo(x,y-8,74,'#23835b');mist(x,y-2,88,98,21,2);
    mist(-12,-3,54,52,9,4);
    if(ult){
     place(x,y+6,-.05,.99*power,basket);
     for(let j=-1;j<=1;j++)place(x+24*j,y-12-22*u+(j?12:0)+4*sin(phase+j),j*.21,.73,bun);
     place(x+18*u+13*end,y-12-60*u+9*end,.28*u+.09*end,power,lid)
    }else{
     for(let j=-1;j<=1;j++)place(x+j*28*u,y-16-18*pull+14*abs(j)+7*sin(phase+j),j*.27,.63*power,bun)
    }
   }else if(aid||change){
    for(const s of [-1,1]){
     const x=s*47*u;
     mist(x,-7,55,95,11,s+3);
     place(x,change?-61-19*u:-42-4*s,s*.15,.74*power,change?bun:basket)
    }
    if(change)place(0,-85-28*u,-.07,.95*power,lid)
   }else if(dash){
    mist(-45,-4,83,47,24,0);place(-28,-12,-.26,.62*power,lid)
   }else mist(27,barrel+6,31,26,6,1)
  }
  if(!front)return;
  if(attack){
   const x=31+49*u,y=barrel+[-9,5,0][step]-17*pull;
   place(x,y,-.65+phase*.27,(.43+step*.11)*power,step===2?lid:bun);
   fireflies(x,y,11,t,-.2,2,36,jade)
  }else if(skill||ult){
   const n=ult?3:1;
   for(let j=0;j<n;j++){
    const p=pulse(j,.43,ult?.229:.19);
    if(!p||p===1)continue;
    alpha(sin(PI*p),()=>{
     place(x,Y-2,0,out(p)*power,()=>{
      line('M-63 -4Q-41 20 0 18Q44 17 64 -2Q53 8 36 6',jade,3);
      line('M-58 6Q-14 20 25 16',bone,1.3)
     });
     fireflies(x,Y-3,20,p,-1.54,2,108,jade,-8);
     halo(0,-8,55,'#37bd78',.31)
    })
   }
   halo(0,-8,46,'#268459',.24)
  }else{
   fireflies(dash?-18:0,-3,18,t,dash?-2.5:-1.53,2.24,76,jade,5);
   halo(0,-6,59,'#268c52',.28)
  }
 }
 // Dragon • curved scale chain shares the leading jaw's velocity.
 function head(){
  plate('brow',99,86,()=>{
   path('M-4 -16L-19 -31L-28 -39L-25 -30L-44 -33L-36 -24L-28 -23L-18 -12Z',gold,ink,2);
   path('M-7 -7L-41 -22L-30 -9L-47 -9L-29 1L-40 9L-29 11L-42 23L-23 19L-31 31L-9 22L-4 3Z',scarlet,ink,2);
   line('M-16 -2L-32 -11M-18 6L-34 7M-16 13L-30 23',gold,2.6);
   path('M-26 -11L-7 -23L12 -17L17 -11L29 -11L37 -17L44 -11L40 -3L13 1L6 7L-18 13Z','#b0481e',ink,2.2);
   path('M-25 -12L-9 -9L-16 -18L-4 -23L13 -16L18 -9L29 -9L23 -5L9 -6L1 -1L-9 0L-14 6L-14 -3L-25 3Z',gold,ink,1.5);
   path('M-17 -17L-8 -11L0 -14L-5 -21L9 -14L5 -9L-6 -6L-11 -10Z',bone,null);
   path('M-8 -11L10 -9L2 -3L-5 -4Z',ink,null);dot(2,-7,2.3,ice);
   path('M25 -6L31 -15L42 -13L39 -6Z',brass);dot(35,-10,2,ink);
   path('M1 2L40 -3L34 8L31 1L25 7L22 1L16 6L13 2L8 10Z',bone,ink,1.4);
   line('M-29 -27L-16 -20M-27 10L-15 7M-15 10L-8 6M11 -13L24 -12',bone,1.3)
  });
  place(-5,8,.07+.19*pull,1,()=>{
   path('M-8 8L8 3L19 7L40 2L44 5L32 14L8 17L-8 26Z',brass,ink,2);
   line('M-4 18L6 13L32 11L40 5',gold,2.5);
   path('M13 5L18 0L22 5L27 -1L30 4L36 -2L35 6Z',bone,ink,1)
  });
  for(const s of [-1,1]){
   c.beginPath();c.moveTo(29,-5);
   c.bezierCurveTo(51,-3,52,32*s,28,30*s);c.bezierCurveTo(-12,24*s,-16,51*s,-32,36*s+8*sin(phase));
   trace(ink,3.5);trace(gold,1.7)
  }
 }
 function scaleTile(){
  plate('scale',27,35,()=>{
   path('M-8 -5L-12 -16L3 -8L10 -5L12 4L4 12L-7 11L-12 4Z','#a72d1f',ink,1.5);
   path('M-8 -9L4 -6L8 -2L2 4L-7 -1L-2 -2Z',gold,null);
   line('M-8 4L0 8L7 4M-4 -5L4 -3',brass,1.6)
  })
 }
 function longBody(x,y,s,n){
  for(let j=n;j>0;j--){
   const p=j/n,tail=1-.73*p*p;
   const a=x-(j*(9.8-2.95*p)+9)*s,b=y+sin(p*6-phase)*21*p*s;
   if(j<n){
    const q=(j+1)/n,dx=x-((j+1)*(9.8-2.95*q)+9)*s,dy=y+sin(q*6-phase)*21*q*s;
    ray(a,b,dx,dy,ink,13*tail*s);ray(a,b,dx,dy,rust,10*tail*s)
   }
   place(a,b,-.48*cos(p*7-phase),s*tail,scaleTile)
  }
  place(x,y,-.07+.19*sin(phase),s,head)
 }
 function pearl(x,y,s){
  halo(x,y,29*s,'#dc4c12');
  place(x,y,0,s,()=>{
   dot(0,0,11,ink);dot(0,0,9,scarlet);dot(-1,-1,7,gold);dot(-3,-3,4,bone)
  })
 }
 function dragon(){
  const x=X,y=Y-52;
  const targets=[{x,y}];
  if(aimed&&o.chain)for(const e of o.chain.slice(0,2)){
   if(Number.isFinite(e.x)&&Number.isFinite(e.y))targets.push({
    x:(e.x-(o.x||0))*face/scale,y:(e.y-(o.y||0))/scale-52
   })
  }
  if(!aimed&&ult)targets.push({x:x+44,y:y-7},{x:x+81,y:y+9});
  function lash(a,b,d,e){
   const r=hypot(a-d,b-e);
   if(r<8)return;
   place(a,b,atan2(e-b,d-a),1,()=>{
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.52*r,-38*pull,r,0);
    trace(ink,8);trace(scarlet,5);trace(gold,1.5);
    for(let i=1;i<r/16;i++){
     const p=i*16/r;place(16*i,-76*pull*p*(1-p),.46*(p-.5),.42,scaleTile)
    }
   })
  }
  if(back){
   if(skill||ult){
    const a=(x-34)*u+13*end,b=y-13*pull;
    halo(a,b,71,'#972713');
    if(skill&&targets[1]){
     const q=targets[1],v=out((t-.17)*4.3);
     lash(x,y,x+(q.x-x)*v,y+(q.y-y)*v);pearl(q.x,q.y,.81*v)
    }
    longBody(a,b,(ult?.94:.74)*power*(.67+.33*u),ult?17:13);
    if(ult)for(let j=0;j<targets.length;j++){
     const q=targets[j],p=out((t-.12*j)*2.31);
     if(p>0)pearl(q.x,q.y+23,.95*p)
    }
   }else if(change)longBody(36*u,-79-12*u,power*.86,13);
   else if(aid){
    for(const s of [-1,1])place(s*56*u,-42-s*10,0,s*.49*power,head,.49*power)
   }else if(dash){
    for(let j=0;j<10;j++)place(-12-8*j,-26+11*sin(j*.51+phase),-.28,(1-.065*j)*power,scaleTile)
   }else if(step===2)place(38,barrel,-.12,.47*power,head)
  }
  if(!front)return;
  if(skill||ult){
   const n=ult?3:min(2,targets.length);
   for(let j=0;j<n;j++){
    const p=pulse(j,.18,ult?.151:.168),q=targets[j%targets.length];
    if(!p||p===1)continue;
    alpha(sin(PI*p),()=>{
     halo(q.x,q.y+9,41,'#fe6f17');
     place(q.x,q.y+7,-.13+j*.09,out(p*2)*power,()=>{
      path('M-14 -26L-14 -10L-8 -14L-1 -37L5 -14L10 -21L14 -9L20 -17L13 2L8 9L4 29L0 36L-10 10L-19 0L-24 -13Z',scarlet,ink,1.8);
      path('M-16 -9L-6 -4L-1 -23L7 -6L14 -8L6 9L0 27L-7 7Z',gold,rust,1.2);
      path('M-13 -7L-2 0L0 7L2 0L11 -7L5 5L0 9L-8 4Z',ink,null);
      line('M0 11V23M-10 9L-19 -1M10 9L19 -1M-5 0L-10 -4M5 0L10 -4',bone,1.6)
     });
     fireflies(q.x,q.y+26,17,p,-1.53,4,70,gold)
    })
   }
  }else if(attack){
   const a=28+62*u,b=barrel+[-13,12,0][step];
   for(let j=0;j<5;j++)place(a-j*7,b+.69*j*(step-1),0,(.72-j*.09)*power,scaleTile);
   pearl(a,b,power*(.71+.18*step));fireflies(a,b,12,t,-.16,2.8,36,brass)
  }else if(dash){
   line('M-108 -34Q-46 -2 -37 -23T18 -5Q-14 -23 -53 -14',gold,2.4);
   fireflies(-20,-8,17,t,-2.9,1,79,scarlet)
  }else{
   pearl(0,-9,1.07*power);
   for(const s of [-1,1])fireflies(7*s,-2,11,t,-1.55+s*.6,1.44,109,gold)
  }
 }
 c.save();
 try{
  c.translate(o.x||0,o.y||0);c.scale(face*scale,scale);c.imageSmoothingEnabled=false;
  c.lineJoin='bevel';c.lineCap='butt';c.globalAlpha*=sat(11*t)*(1-end*end);
  if(id==='dung-may')optic();else if(id==='dung-hao')steam();else dragon();
  return true
 }finally{c.restore()}
}
G.Q18Photo=Object.freeze({draw});
})();

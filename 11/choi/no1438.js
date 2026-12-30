// Huyết Sắt / Giáng Trảo. Same ink plates in the fight and in Nhánh luyện.
(()=>{
 'use strict';
 const G=globalThis,PI=Math.PI,cap=v=>Math.max(0,Math.min(1,v)),out=t=>1-(1-cap(t))**3;
 const ink='#180e0b',ox='#752319',red='#ee4c21',gold='#ffaf42',paper='#fff8d1';
 const paths=new Map();
 let grain;
 function hatch(c){
  if(grain)return grain;
  const tile=document.createElement('canvas');tile.width=tile.height=24;
  const p=tile.getContext('2d');
  for(let y=0;y<24;y++)for(let x=0;x<24;x++){
   const n=(x+2*y)%8;
   if(n>2||(x*7+y*11)%9<2)continue;
   p.fillStyle=n===0?'#23070785':n===1?'#390d1745':'#ffe89c66';p.fillRect(x,y,1,1);
  }
  return grain=c.createPattern(tile,'repeat');
 }
 // Cache only fixed, hand-cut silhouettes. Motion uses the canvas transform.
 function plate(c,d,color,edge=ink,w=2){
  let p=paths.get(d);
  if(!p){p=new Path2D(d);paths.set(d,p)}
  c.fillStyle=color;c.fill(p);
  if(d.length>48&&color!==paper){c.fillStyle=hatch(c);c.fill(p)}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p)}
 }
 function place(c,x,y,a=0,s=1,h=s){
  c.save();c.translate(x,y);c.rotate(a);c.scale(s,h);
 }
 // A broken brass band with a dark bevel and a thin blade of light on the lip.
 function collar(c,r,t,hue){
  c.rotate(t*.41);
  for(let j=0;j<3;j++){
   c.rotate(PI*2/3);
   c.beginPath();c.arc(0,0,r,0,1.66);c.arc(0,0,r-4,1.66,.08,true);c.closePath();
   c.fillStyle=gold;c.fill();c.strokeStyle=ink;c.lineWidth=1.8;c.stroke();
   c.beginPath();c.arc(0,0,r+1.6,0,1.04);c.strokeStyle=hue;c.lineWidth=1.3;c.stroke();
   c.rotate(.26);place(c,r,0,0);
   plate(c,'M-2 -6 L5 -5 7 3 -2 5Z',ox,ink,1.4);
   plate(c,'M1 -4 L4 -4 5 -1 1 0Z',gold,null);c.restore();c.rotate(-.26);
  }
 }
 function flare(c,s,hue){
  place(c,0,0,0,s);
  plate(c,'M-38 -8 L-14 -9 -20 -18 -11 -13 -19 -42 -3 -15 2 -22 3 -11 29 -39 12 -8 23 -10 9 2 28 17 6 11 5 27 -3 12 -16 32 -11 11 -23 14 -15 4 -26 1 -15 -2Z',ox,ink,1.9);
  plate(c,'M-22 -8 L-10 -7 -15 -14 -8 -10 -15 -33 -3 -11 0 -16 2 -8 24 -32 8 -5 17 -8 7 3 21 14 4 9 3 19 -3 9 -13 26 -8 9 -18 12 -12 4 -18 2 -10 0Z',red,null);
  plate(c,'M-30 -5 L-8 -5 -12 -11 -5 -6 -12 -27 -1 -8 2 -5 18 -25 6 -3 34 -8 7 2 15 11 3 6 3 15 -2 6 -10 18 -6 5 -21 11 -8 1Z',hue,null);
  plate(c,'M-19 -3 L-4 -3 -8 -17 0 -4 12 -18 4 -2 24 -5 6 1 10 7 0 4 -6 10 -4 4 -13 5 -6 1Z',paper,null);
  c.restore();
 }
 // Fragments move outwards; heavy pavement chips drop back through the lighter filings.
 function chips(c,t,slam,hue){
  const travel=out(t*1.06);
  for(let j=0;j<14;j++){
   const a=slam?(-PI+.17+j*.216):(-1.35+j*.206);
   const r=(slam?61:49)+j*37%68;
   const x=Math.cos(a)*r*travel,y=Math.sin(a)*r*travel+(slam?64:25)*t*t;
   const s=(.58+(j%3)*.23)*(1-cap((t-.46)*1.85));
   if(s<=0)continue;
   place(c,x,y,a,s);
   if(j%3===0){
    c.rotate(t*5);plate(c,'M-8 -3 L-1 -7 7 -2 4 6 -4 4Z','#552f22',ink,1.7);
    plate(c,'M-7 -3 L-1 -6 5 -2 -2 -1Z',gold,null);
   }else{
    c.scale(1.8-travel,1);
    plate(c,'M-18 0 L5 -2 12 0 4 2Z',j%2?hue:paper,ox,1);
   }
   c.restore();
  }
 }
 // U travels in screen space along the projected dash. The dark ink of the wake
 // sits behind the runner, with a pair of hot blades bracketing his silhouette.
 function wake(c,len,fade,hue,front){
  c.globalAlpha*=1-fade;
  const reach=Math.min(280,len+42);
  for(const sign of [-1,1]){
   place(c,0,0,0,1,sign);
   if(!front){
    for(let j=0;j<3;j++){
     const d=28+(len*.79+39*j+(sign+1)*11)%113;
     if(d>reach)continue;
     place(c,-d,10+11*j,-.07*(j+1));
     plate(c,'M-22 0 L1 -2 7 0 2 2Z',j===1?paper:gold,ox,1);c.restore();
    }
    c.scale(reach/188,1-fade*.72);
    plate(c,'M8 18 L-53 13 -40 9 -142 8 -100 5 -192 0 -113 -3 -71 -1 -40 -11 9 -15Z',ox,ink);
    plate(c,'M-166 0 L-43 -5 -61 -9 8 -8 -8 12 -116 7 -53 6Z',red,null);
    plate(c,'M-150 1 L-22 -3 0 4 -79 5 -60 3Z',gold,null);
    plate(c,'M-178 0 L-13 -2 -46 2Z',paper,null);
    plate(c,'M-189 15 L-51 14 -134 17Z M-146 23 L-57 19 -81 22Z',hue,null);
   }else{
    plate(c,'M-71 24 Q-8 18 28 2 L18 15 35 9 Q18 27 -13 32 L-6 26Z',red,ink,2.1);
    plate(c,'M-54 24 Q-1 19 24 7 L14 18 29 13 -3 26 4 22Z',hue,null);
    plate(c,'M-19 30 L7 24 -4 29Z M-33 19 L-2 15 8 10 -3 17Z',paper,null);
   }
   c.restore();
  }
 }
 function takeoff(c,dx,dy,k,hue){
  const d=Math.hypot(dx,dy);
  if(d<8)return;
  place(c,dx,dy,Math.atan2(dy,dx),d/134,1);
  c.globalAlpha*=1-cap((k-.27)/.38);
  for(const sign of [-1,1]){
   place(c,0,0,0,1,sign);
   plate(c,'M-145 0 Q-86 23 -14 12 L-26 20 4 10 Q-51 39 -111 14 L-93 24Z',ox,ink,1.6);
   plate(c,'M-134 4 Q-82 26 -19 14 L-32 20 -3 13 Q-40 31 -104 15 L-97 20Z',hue,null);
   plate(c,'M-96 10 Q-53 16 -16 9 L-28 13Z M-127 20 L-90 31 -104 29Z',paper,null);
   c.restore();
  }
  c.restore();
 }
 function punch(c,t,hue,still){
  const spread=out(t*3),shrink=1-cap((t-.26)*1.37);
  if(!still)chips(c,t,false,hue);
  place(c,4+spread*10,0,0,.48,1);
  collar(c,33+spread*22,t,hue);c.restore();
  // A riveted spear-point punches through first, then separates into two barbs.
  for(const sign of [-1,1]){
   place(c,0,sign*t*23,sign*(-.08+.29*t),(.7+.52*spread)*shrink,sign*shrink);
   plate(c,'M-41 15 L-9 -2 18 -7 106 0 48 7 66 12 20 16 10 28 2 17 -21 28 -15 18Z',ox,ink,2.6);
   plate(c,'M-22 14 L11 -5 95 0 33 6 57 11 14 13 10 22 3 12 -15 22 -7 15Z',red,null);
   plate(c,'M-9 9 L12 -3 84 0 23 5 41 10 12 10 -4 15Z',hue,null);
   plate(c,'M-9 1 L5 -2 72 0 8 4 -1 9Z M20 19 L53 14 31 19Z',paper,null);
   c.restore();
  }
  flare(c,(1.07+.28*spread)*shrink,hue);
 }
 // I etches the landing site in the same projection as the actual area hit.
 function crater(c,t,hue,depth){
  const k=out(t*2.5);
  place(c,0,0,0,1,depth);
  c.save();collar(c,65+48*k,t,hue);c.restore();
  for(let j=0;j<9;j++){
   c.rotate(PI*2/9);
   place(c,0,0,0,(.63+.35*k)*(1-j%3*.095),1);
   plate(c,'M2 -5 L48 -9 43 -3 69 -6 65 -2 105 -12 59 6 61 1 34 9 38 3 4 10Z',ox,ink,3);
   plate(c,'M8 0 L44 -6 38 0 65 -4 58 0 96 -9 55 3 58 0 36 5 41 0Z',hue,null);
   c.restore();
  }
  c.restore();
 }
 function talons(c,t,hue){
  // Three tapered hooks cut in sequence from overhead. Their trailing edge
  // shortens after contact, exposing the player and the staggered enemies.
  for(let j=-1;j<=1;j++){
   const cut=cap(1+t*3-j*.10);
   if(cut<=0)continue;
   const h=(1-.17*Math.abs(j)-.055*j)*(1-cap(t*1.72))*(.54+.46*cut);
   if(h<=0)continue;
   place(c,j*31,-(1-cut)*94-6*Math.abs(j),.07*j,1-cap(t*1.65),h);
   c.globalAlpha*=cap(cut*2);
   plate(c,'M-10 11 Q-2 -16 -11 -41 L-16 -37 Q-19 -96 50 -157 Q24 -125 18 -104 L37 -118 Q-2 -76 7 -50 L11 -58 Q18 -22 -10 11Z',ox,ink,2.4);
   plate(c,'M-7 4 Q0 -15 -10 -48 L-14 -43 Q-14 -92 38 -143 Q17 -112 11 -92 L23 -103 Q-8 -71 5 -42 L9 -50 Q12 -25 -7 4Z',red,null);
   plate(c,'M-4 -3 Q2 -26 -10 -53 Q-11 -89 30 -133 Q10 -108 6 -84 L15 -95 Q-10 -64 4 -38 L6 -43 Q8 -28 -4 -3Z',hue,null);
   plate(c,'M0 -17 Q-1 -42 -7 -54 Q-10 -78 16 -111 Q-6 -73 -2 -55 Q4 -43 0 -17Z M-21 -46 Q-20 -98 37 -147 Q-14 -99 -21 -46Z',paper,null);
   plate(c,'M-24 -71 Q-10 -119 56 -168 Q-3 -122 -24 -71Z M-19 -38 L-11 -19 -15 -49Z',ink,null);
   c.restore();
  }
 }
 function slam(c,t,hue,still){
  const k=out(t*3),s=1-cap((t-.28)*1.5);
  if(!still)chips(c,t,true,hue);
  if(s>0)for(const sign of [-1,1]){
   place(c,sign*(12+k*25),0,0,sign*s,s);
   plate(c,'M-23 0 L-17 -37 1 -18 6 -70 19 -31 54 -58 33 -22 67 -28 49 -12 78 -8 47 2 19 -1 9 8Z',ox,ink,2.6);
   plate(c,'M-13 -5 L-11 -25 3 -12 7 -57 17 -24 46 -49 24 -16 57 -24 40 -10 69 -8 41 -2 17 -6 9 3Z',red,null);
   plate(c,'M-6 -3 L6 -10 8 -44 16 -17 34 -35 19 -11 41 -17 31 -8 57 -7 14 -3 8 1Z',hue,null);
   plate(c,'M-13 -4 L8 -7 10 -29 13 -7 32 -11 15 -3Z',paper,null);
   c.restore();
  }
  c.translate(0,-9);flare(c,.88*s,hue);
 }
 // Pixel coordinates at the feet. At .44 we switch from travel to impact.
 // Preview draws both layers by default; live play sandwiches the actors.
 function draw(c,i,k,o={}){
  if(i!==0&&i!==1||k<0||k>=1)return;
  const {x=0,y=0,fromX=x-128,fromY=y,scale=1,evo=false,still=false,layer='both',depth=.5}=o;
  const hue=evo?'#ceff60':'#ffdb64',u=(fromX-x)/scale,v=(fromY-y)/scale;
  const len=Math.hypot(u,v),a=len?Math.atan2(-v,-u):0;
  const t=still?.17:(k-.44)/.56,fly=cap(k/.44),front=layer!=='back',back=layer!=='front';
  c.save();c.translate(x,y);c.scale(scale,scale);c.lineJoin='round';
  c.globalAlpha*=still?.86:1-cap((t-.42)/.58);
  if(i===0){
   const remain=Math.max(0,len-38)*fly;
   const px=o.actorX!=null?(o.actorX-x)/scale:u+remain*Math.cos(a);
   const py=o.actorY!=null?(o.actorY-y)/scale:v+remain*Math.sin(a);
   if(!still&&t<.42){
    place(c,px,py-29,a);
    if(back){c.save();wake(c,Math.hypot(px-u,py-v),cap(t/.42),hue,false);c.restore()}
    if(front&&t<0)wake(c,0,0,hue,true);
    c.restore();
   }
   if(front&&t>=0){
    place(c,0,-(o.lift??27),a);
    punch(c,t,hue,still);c.restore();
   }
  }else{
   if(back){
    if(t<0){
     place(c,0,0,0,1,depth);collar(c,112+14*(1-fly),fly,hue);c.restore();
     if(fly<.65){
      const dx=o.actorX!=null?(o.actorX-fromX)/scale:-u*fly;
      const dy=o.actorY!=null?(o.actorY-fromY)/scale:-v*fly-72*Math.sin(PI*fly);
      place(c,u,v);takeoff(c,dx,dy,fly,hue);c.restore();
     }
     place(c,u,v,0,1,depth);c.globalAlpha*=1-fly;collar(c,23+49*out(fly),fly,hue);c.restore();
    }else{
     crater(c,t,hue,depth);
     place(c,0,0,0,u>0?-1:1,1);talons(c,t,hue);c.restore();
    }
   }
   if(front){
    c.scale(u>0?-1:1,1);
    if(t<0)talons(c,t,hue);else slam(c,t,hue,still);
   }
  }
  c.restore();
 }
 const F=G.Q59FX,J=G.Q4J?.state,Q=G.Q444Next?.state,live=[null,null];
 G.QNo1438=Object.freeze({draw});
 if(!F||!J||!Q)return;
 const {skill,rushHit,paint,floorImpact,reset}=F;
 const clear=()=>{live[0]=live[1]=null};
 Q4.onEnter.push(clear);
 F.reset=function(){clear();return reset.apply(this,arguments)};
 const token=i=>i===0?Q.rush:G.Q999?.leapToken;
 const position=e=>({x:e.x,y:e.y,z:e.z||0});
 F.skill=function(i,perform,spec){
  const prev=token(i);
  const ok=skill.apply(this,arguments);
  if(ok&&mode==='play'&&active===0&&(i===0||i===1)&&!spec?.style18&&!spec?.sample&&!spec?.cycle){
   const move=token(i);
   if(move&&move!==prev)live[i]={move,owner:player,from:position(player),evo:over>0,start:J.clock,at:null};
  }
  return ok;
 };
 function contact(l,e){
  l.at=J.clock;l.end=position(e);l.stop=position(player);
  l.lift=e===boss?57:Math.min(55,(G.Q59Size?.height(e)||52)*.52);
 }
 F.rushHit=function(e){
  const l=live[0];
  if(l&&l.move===Q.rush&&l.move.target===e)contact(l,e);
  return rushHit.apply(this,arguments);
 };
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function render(i,layer){
  const l=live[i];
  if(!l)return;
  if(l.owner!==player||mode!=='play'||J.clock<l.start){live[i]=null;return}
  const m=l.move;
  if(l.at===null&&m!==token(i)){
   // stepLeap retires its token after the last step. Its final .to is the
   // actual impact centre, even when the original target has already died.
   if(i===1&&m.t>=m.dur&&m.to)contact(l,m.to);
   else{live[i]=null;return}
  }
  const still=J.reduce||reduce.matches||document.body.classList.contains('ui57-still'),age=l.at===null?-1:J.clock-l.at;
  if(age>=(still?.21:i?.54:.44)){live[i]=null;return}
  if(still&&age<0)return;
  const e=l.end||m.to||m.target,p=l.stop||player,f=l.from;
  const [x,y]=pr(e.x,e.y,i?0:e.z||0),[fromX,fromY]=pr(f.x,f.y,f.z);
  const [actorX,actorY]=pr(p.x,p.y,p.z||0);
  const k=age<0?.44*Math.min(.999,i?m.t/m.dur:(J.clock-l.start)/.6):.44+.56*age/(i?.54:.44);
  draw(ctx,i,k,{x,y,fromX,fromY,actorX,actorY,scale:IZOOM,depth:ID,evo:l.evo,still,layer,lift:l.lift});
 }
 F.floorImpact=function(){
  const result=floorImpact.apply(this,arguments);
  render(0,'back');render(1,'back');return result;
 };
 F.paint=function(){
  const result=paint.apply(this,arguments);
  render(0,'front');render(1,'front');return result;
 };
})();

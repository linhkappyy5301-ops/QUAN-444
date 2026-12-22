// QUẬN 444 · 9.0 — Cels for committed hits, casts and assists.
// The event queue in vfx59 owns the clock, hit stop, cancels, skins and room reset.
// Replaces its ink pass, before damage text. No additional update or damage hooks.
(()=>{
 'use strict';
 const G=globalThis,ink=G.Q60Ink,fx=G.Q59FX,J=G.Q4J?.state;
 if(!ink||!fx||!J||G.Q90Impact||typeof document==='undefined')return;
 const next=ink.paint,low=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const PI=Math.PI,TAU=2*PI,{sin,cos,abs,min,max,floor}=Math;
 const cap=v=>min(1,max(0,v)),ease=v=>1-(1-cap(v))**3,cut=(v,a,b)=>cap((v-a)/(b-a));
 const dark='#191320',white='#fffde8',teal='#80ffdc',gold='#ffcf6a';
 const panes=[['#86ecff','#3668da','#f0ffff'],['#e6abff','#8e46df','#fffbff'],['#6affca','#198baa','#ffffcc']];
 const pulses=new Map();
 // Only tint a tiny local pool. The mask is baked once per RGB, including
 // different palettes for the three distinct Trăng Non crystals.
 function halo(g,x,y,w,h,col,alpha){
  if(w<1||h<1||alpha<.018)return;
  let c=pulses.get(col);
  if(!c){
   c=document.createElement('canvas');c.width=c.height=64;
   const s=c.getContext('2d'),v=s.createRadialGradient(32,32,0,32,32,32);
   v.addColorStop(0,col);v.addColorStop(.23,col+'af');v.addColorStop(.57,col+'41');v.addColorStop(1,col+'00');
   s.fillStyle=v;s.fillRect(0,0,64,64);
   if(pulses.size>=24)pulses.delete(pulses.keys().next().value);
   pulses.set(col,c);
  }
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=alpha;
  g.drawImage(c,x-w,y-h,2*w,2*h);g.restore();
 }
 // Local, integer-aligned cel cache. Nearest sampling keeps colour stops crisp
 // on high-DPI screens, and one frame held over a hit pause costs one blit.
 const slots=new Map(),W=166,H=126,X=83,Y=88,px=1.6,limit=36;
 function cel(g,key,fn,e,t,p){
  let c=slots.get(key);
  if(!c){
   if(slots.size<limit){c=document.createElement('canvas');c.width=W;c.height=H}
   else{const first=slots.keys().next().value;c=slots.get(first);slots.delete(first)}
   const b=c.getContext('2d');b.clearRect(0,0,W,H);
   b.save();b.translate(X,Y);b.scale(1/px,1/px);
   try{fn(b,e,t,p)}finally{b.restore()}
   slots.set(key,c);
  }
  g.imageSmoothingEnabled=false;
  g.drawImage(c,-X*px,-Y*px,W*px,H*px);
 }
 function poly(g,col,...pts){
  g.fillStyle=col;g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let j=2;j<pts.length;j+=2)g.lineTo(pts[j],pts[j+1]);
  g.closePath();g.fill();
 }
 function line(g,col,w,...pts){
  g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let j=2;j<pts.length;j+=2)g.lineTo(pts[j],pts[j+1]);
  g.stroke();
 }
 function star(g,p,x,y,r,turn=0){
  if(r<1)return;
  g.save();g.translate(x,y);g.rotate(turn);
  poly(g,p[0],-r,0,-r*.19,-r*.18,0,-r*1.3,r*.16,-r*.16,r,0,r*.16,r*.15,0,r*.95,-r*.16,r*.2);
  poly(g,white,-r*.72,0,-r*.09,-r*.08,0,-r*.96,r*.07,-r*.08,r*.72,0,r*.08,r*.1,0,r*.72,-r*.08,r*.1);
  g.restore();
 }
 // Tapered comet. Advance the head first, then catch up with the tail;
 // three bands of colour shear away from each other along the arc.
 function curl(g,p,x,y,w,h,a,b,d,ripple=0){
  if(d<.6||abs(b-a)<.05)return;
  const N=20;
  for(let l=0;l<3;l++){
   g.beginPath();
   for(let j=0;j<=N;j++){
    const k=j/N,v=a+k*(b-a),f=d*(.12+.88*k)*sin(k*PI)**.5;
    const r=f*(l===0?1+ripple*sin(29*k+a*9):l===1?.69:.37);
    g.lineTo(x+cos(v)*(w+r),y+sin(v)*(h+r));
   }
   for(let j=N;j>=0;j--){
    const k=j/N,v=a+k*(b-a),f=d*(.12+.88*k)*sin(k*PI)**.5;
    const r=f*(l===0?-.45:l===1?-.16:.095);
    g.lineTo(x+cos(v)*(w+r),y+sin(v)*(h+r));
   }
   g.closePath();g.fillStyle=p[l===0?1:l===1?0:2];g.fill();
  }
 }
 // A deterministic fan with a fast hot trail, slower metallic fragments,
 // then gravitational fall. No consumption of the run's random sequence.
 function fan(g,p,t,x,y,ang,span,n,len,salt=0){
  if(t>=1||t<0)return;
  for(let j=0;j<n;j++){
   const f=(j*.61803399+.11+salt)%1,a=ang+(f-.5)*span;
   const u=cap(t*1.13-.042*(j%4)),v=cap(u-.13),size=(1-u)*(j%3?2:3.4);
   if(size<.36||u<=0)continue;
   const dx=cos(a),dy=sin(a),r=len*(.5+.5*(j*29%13)/12);
   const h=6+r*ease(u),b=6+r*ease(v),drop=29*u*u;
   const X=x+h*dx,Y=y+h*dy+drop;
   poly(g,j%3?p[0]:p[2],x+b*dx,y+b*dy+drop-7*u,X-dy*size,Y+dx*size,X+dx*size*1.9,Y+dy*size*1.9,X+dy*size*.5,Y-dx*size*.5);
   if(j%4===0){g.fillStyle=p[2];g.fillRect(X-1,Y-1,2.4,2.4)}
  }
 }
 // The white impact flash and victim silhouette already live in hit78.
 // Here only charged contacts throw a molten plume. Light hits just skim.
 const tools98={poly,line,halo,star,fan,curl};
 function contact(g,e,t,p){
  if(G.Q98Negative)return G.Q98Negative.contact(g,e,t,p,tools98);
  const big=e.strong,r=e.seq%3;
  g.translate(0,-e.lift*.92);g.rotate((r-1)*.21);
  const f=1-cap(t*2.1);
  if(f>0){
   halo(g,4,0,big?63:36,big?44:19,p[0],f*.75);
   const l=(big?55:30)*(1-f*.3);
   poly(g,p[1],-l*.63,3,8,-6*f,l*1.24,-3,10,7*f);
   poly(g,p[2],-l*.73,4,0,-3*f,l,-3,11,3*f);
  }
  if(big){
   const a=-2.25+ease(t)*2.8;
   curl(g,p,6,2,9+28*ease(t),8+23*ease(t),a-2.2,a,6*(1-t),.5);
   fan(g,p,t,3,0,-.59,3.18,10,62,r*.07);
   fan(g,p,t,-5,0,-2.94,1.66,5,37);
  }else fan(g,p,t,6,0,-.28,2.47,5,43,r*.17);
 }
 // Duy's three strokes read as a jab, sweeping hook and rising fist.
 function iron(g,e,t,p){
  const k=e.step||0,s=e.kind==='attack',v=e.kind==='claw';
  const u=ease(t*2.15),b=ease((t-.17)*1.24),heat=1-t;
  if(s&&k===0){
   const x=22+33*u;
   halo(g,x,-39,35,20,p[0],heat*.72);
   for(let i=-1;i<=1;i++){
    const y=-39+i*(2+10*u),mid=x-4+abs(i)*4;
    poly(g,p[1],9+28*b,y-4,x+13,y-3,mid+5,y+3,mid-6,y+7);
    poly(g,p[0],14+28*b,y-3,x+12,y-3,mid,y+5);
    poly(g,p[2],24+25*b,y-2,x+9,y-2,mid+2,y+2);
   }
   curl(g,p,x-7,-40,17,15,2.2-3*b,-1.4*u,6*heat,.44);
   fan(g,p,t,41,-41,-.21,2.4,7,45);return;
  }
  if(s){
   const upper=k===2;
   g.translate(7,upper?-38:-33);g.rotate(upper?-.24:.15);
   const start=upper?1.7:-1.8,span=upper?-3.56:3.69,w=upper?40:66,h=upper?49:23;
   halo(g,30,upper?13-44*u:0,56,upper?61:25,p[0],heat*.58);
   curl(g,p,0,0,w,h,start+span*b,start+span*(.27+.73*u),17*heat,.6);
   curl(g,p,0,0,w+9,h+8,start+span*ease(t),start+span*(.23+.69*u),5*heat,.53);
   fan(g,p,t,29,0,upper?-1.15:-.24,2.21,11,62);return;
  }
  // On a rush contact the target itself is the origin. Cut through it
  // rather than offsetting the whole hitbox by another sword length.
  const sea=fx.cosmetic(0),claw=v?0:41;
  if(sea)g.globalAlpha*=.83;
  g.translate(claw,-37);
  halo(g,4,5,83,65,p[0],.8*heat);
  for(let j=0;j<3;j++){
   const h=cap((t-.083*j)*1.4),len=1-h;
   if(h>=1||!h&&j)continue;
   const head=ease(.18+h*2.14),tail=ease((h-.24)*1.32);
   g.save();g.translate(14*j-18,-j*3+8);g.rotate(.39+j*.065);
   const y=38-101*head,o=39-103*tail,r=9*len;
   g.globalAlpha*=.91;
   const mid=y+(o-y)*.49;
   poly(g,p[1],-9,o,-r*1.09,mid,4,y,3+r,mid);
   poly(g,p[0],-8,o-2,-r*.67,mid,4,y,2+r*.65,mid);
   poly(g,p[2],-4,o-4,-r*.23,mid,4,y+1,2+r*.28,mid);
   if(h<.45)star(g,p,4,y,9*len,.38);
   g.restore();
  }
  // In the woodcut contact, the second silhouette takes the place of the
  // two extra plumes. Keep the three fingers and their point of contact.
  if(e.print13)return;
  // Side tongues run upwards for Duy, curling water in the port outfit.
  for(let side=-1;side<=1;side+=2){
   g.save();g.scale(side,1);
   const x=12+27*u,y=32-46*ease((t-.23)*1.72);
   if(sea)curl(g,p,x,y-14,15,18,1.4-3.5*b,-3.77*u,12*heat,.55);
   else{
    const rise=ease(t*5.5)*(1-ease((t-.3)*2.25));
    if(rise>0){
     halo(g,x+7,y-10,34,37,p[0],rise*.6);
     for(let j=0;j<6;j++){
      const a=x+j*3,h=(17+j*13%24)*rise,k=sin(42*t+j)*4;
      const z=y-h;
      poly(g,p[1],a-13,y+3,a-3,z+h*.4,a-5,z+h*.42,a+k,z-6,a+6,z+h*.7,a+7,y-3);
      poly(g,p[0],a-11,y+2,a-1,z+h*.49,a+k,z,a+3,z+h*.66,a+5,y-5);
      poly(g,p[2],a-7,y+1,a+k*.61,z+h*.29,a+3,y-4);
      if(j%2===0){g.fillStyle=p[2];g.fillRect(a+k,z-4,2.1,2.1)}
     }
    }
   }
   g.restore();
  }
  fan(g,p,t,0,8,-1.5,4.7,18,81);
 }
 function shutter(g,e,t,p){
  const pulse=1-cap(t*2.57),open=ease(t*2.94),rise=ease(t*1.9);
  if(e.kind==='attack'){
   g.translate(26,-43);
   halo(g,5,0,60,35,p[0],pulse);
   if(pulse>0)star(g,p,4,0,23*pulse,.16);
   fan(g,p,t,3,0,-.04,2.34,7,48);
   for(const dir of [-1,1])curl(g,p,0,0,13+18*open,9+16*open,dir*.4,dir*(.78+1.19*open),5*(1-t));
   return;
  }
  g.translate(0,-34);
  const r=19+31*open,w=17+45*open,y=27-72*rise;
  halo(g,0,y,85,26,p[0],1-t);
  // Brass iris opens to reveal the actual summoned specimen.
  const turn=-1.12*open-.51*rise;
  g.save();g.rotate(turn);g.scale(1,.88);
  for(let j=0;j<8;j++){
   g.rotate(PI/4);
   // Leave the summoned specimen's name and time above it legible.
   if(sin((j+1)*PI/4+turn-.26)<-.5)continue;
   const h=10+29*open;
   poly(g,dark,h,0,r+3,-26,r+8,3,h*.7,h*.74);
   poly(g,p[1],h+1,0,r+3,-21,r+6,1,h*.72,h*.72);
   poly(g,p[0],h+1,0,r+4,-24,r+5,-17,h*.85,h*.44);
   line(g,p[2],1.6,h+2,0,r+4,-22);
   line(g,gold,1.5,r+8,-13,r+10,-2);
   g.fillStyle=white;g.fillRect(r+2,-5,2.8,2.8);
  }
  g.restore();
  for(let a=-1;a<=1;a+=2){
   g.save();g.translate(a*(w+9),-12+12*(1-rise));g.rotate(a*(.28-.44*t));
   g.fillStyle=dark;g.fillRect(-8,-30,16,76);
   g.fillStyle=p[0];for(let j=0;j<10;j++){g.fillRect(-6,j*7-28,2.3,4);g.fillRect(4,j*7-28,2.3,4)}
   for(let j=0;j<5;j++){g.fillStyle=j===floor(t*9)?p[2]:p[1];g.fillRect(-3,j*14-28,6,11)}
   g.restore();
   fan(g,p,t,a*22,0,a===1?-.9:-2.25,1.41,5,57);
   star(g,p,a*w,y,9*(1-t),.15);
  }
  if(pulse>0)star(g,p,0,-6,pulse*27,.19);
  if(t<.46)poly(g,p[2],-w,y,2,y-2,w,y,0,y+2);
 }
 function gem(g,p,x,y,w,h,rot){
  if(w<1||h<2)return;
  g.save();g.translate(x,y);g.rotate(rot);
  poly(g,p[1],0,0,-w,-h*.5,-.4*w,-h*.77,0,-h,w,-h*.45,w*.8,-h*.2);
  poly(g,p[0],0,-h,-w,-h*.48,.16*w,-h*.26,0,0,w*.32,-h*.42);
  poly(g,p[2],0,-h,-w,-h*.48,0,-h*.62,w*.94,-h*.45);
  line(g,p[2],1.4,-w,-h*.48,0,0);
  g.restore();
 }
 function quartz(g,e,t,p){
  if(e.kind==='attack'){
   g.translate(29,-42);
   const f=1-ease(t*.92);
   halo(g,8,0,41,32,p[0],.81*f);
   for(const d of [-1,1]){
    curl(g,p,-3,0,14+20*ease(t),19+15*ease(t),d*1.9*ease(t),d*.16,7*f);
    star(g,p,8+25*ease(t),d*19*ease(t),9*f);
   }
   fan(g,p,t,4,0,0,1.94,6,42);return;
  }
  const id=e.kind==='support'?0:e.index||0,heal=id===2,gemCount=heal?5:id===1?11:8;
  const radius=heal?58:id===1?101:78,u=ease(.12+t*2.82),f=1-cap((t-.45)*1.92);
  const veil=fx.cosmetic(2,id);
  // Behind Linh the ultimate fairy already spans the full height. Frame
  // the wings with low crystals. Keep her face and the bow unobstructed.
  halo(g,0,2,radius*1.3,28,p[0],.71*f);
  for(let j=0;j<gemCount;j++){
   const a=(j+.21)*TAU/gemCount,dx=cos(a),dy=sin(a);
   const v=cap((t-.078*(1+dy))*1.38);if(v<=0||v>=1)continue;
   const x=radius*dx*ease(v*3.25),y=radius*.42*dy*ease(v*3.25)-v*v*25;
   const shrink=1-ease((v-.55)*2),spike=heal?23:31+j*17%29;
   const clearance=dy<0?.12+.88*cut(abs(x),16,45):.74+.26*abs(dx);
   const h=spike*ease(v*4)*shrink*clearance*(veil?.7:1);
   gem(g,p,x,y,h*.19,h,dx*(id===1?.81:.31));
   if(v>.35&&abs(x)>20){
    const n=(v-.35)/.65,pos=y-12-67*n;
    gem(g,p,x+dx*n*15,pos,3.9*(1-n),17*(1-n),.43*dx+2*n);
   }
  }
  // Falling pendant stars bracket the orbit. Their descent is staggered.
  for(let j=0;j<5;j++){
   const q=cap(1.34*t-.07*j);if(!q||q>=1)continue;
   const x=(j%2?-1:1)*(38+12*j),y=-113+q*84+8*sin(j);
   const r=sin(q*PI);
   g.save();g.globalAlpha*=.86*r;line(g,p[0],1.25,x,y-11-26*r,x,y);
   star(g,p,x,y,10*r,.09);g.restore();
  }
  for(let j=0;j<2;j++){
   const b=TAU*(.12+t*.94)+j*PI,x=radius*u,y=heal?-63*t:-3-9*t;
   // Split arcs keep the crest clear of hostile rings on the ground.
   curl(g,p,0,y,x,x*.42,b-2.54*f,b,(heal?10:7)*f,.7);
   const X=cos(b)*x,Y=y+sin(b)*x*.42;
   halo(g,X,Y,28,26,p[0],f);star(g,p,X,Y,13*f,b*.23);
  }
 }
 function quill(g,p,x,y,l,a){
  g.save();g.translate(x,y);g.rotate(a);g.scale(l/36,l/36);
  poly(g,p[1],0,0,-21,8,-14,4,-35,5,-21,-5,-14,-4,-18,-7);
  poly(g,p[0],0,0,-20,4,-13,1,-31,4,-18,-4);
  line(g,p[2],1.7,2,0,-22,1);g.restore();
 }
 function knife(g,e,t,p){
  const u=ease(t*2.23),f=1-t;
  if(e.kind==='attack'){
   halo(g,38,-45,41,12,p[0],f);star(g,p,36,-45,12*f,.83);
   quill(g,p,38+29*u,-46,31*f,-.13);return;
  }
  const vanish=e.kind==='skill',x=vanish?8:-66*u;
  star(g,p,10,-49,16*(1-cap(3*t)),.16);
  halo(g,x,-26,51,29,p[1],.53*f);
  for(let j=0;j<8;j++){
   const k=cap(t*1.47-j*.04),side=j%2?1:-1;
   if(!k||k>=1)continue;
   const u=ease(k*1.72),dx=vanish?side*u*(24+j*5):-u*(75+j*4);
   const y=vanish?-82+67*u+sin(j)*9:-36+side*(4+j*5)*u;
   quill(g,p,dx,y,(vanish?27:54)*(1-k*k),vanish?side*.8+2.7*k:-side*.19);
  }
  if(vanish){
   curl(g,p,0,-11-9*t,46*u,16*u,t*7,t*7+3.69*f,6*f);
   const y=-37-18*u;
   halo(g,8,y,48,11,p[0],.88*f);
   if(t<.47){
    line(g,p[1],4,-52*u,y-4,-8,y-1,-14,y+5,58*u,y-1);
    line(g,p[2],1.5,-52*u,y-4,-8,y-1,-14,y+5,58*u,y-1);
   }
  }
  else if(t<.51){
   line(g,p[1],6,-83,-27,-42,-46,-51,-34,10,-46);
   line(g,p[2],2,-83,-27,-42,-46,-51,-34,10,-46);
  }
 }
 function moth(g,e,t,p){
  const n=e.kind==='attack'?2:e.kind==='ult'?5:7;
  const u=ease(t*2.15),f=1-t;
  g.translate(n===2?27:15,n===2?-42:-56);
  halo(g,0,0,46,49,p[0],.95*f);star(g,p,0,-6,15*f,.05);
  for(let j=0;j<n;j++){
   const k=cap(t*1.4-j*.05);if(k>=1||k<=0)continue;
   const a=j*2.398+2.8*k,h=ease(k*1.66);
   const x=n===2?32*h:cos(a)*h*(44+j*5);
   const y=n===2?(j?12:-12)*h:sin(a)*h*36-22*k;
   g.save();g.translate(x,y);g.rotate(sin(a)*.83);
   g.scale(.31+.74*abs(sin(j*1.5+t*24)),.92);g.globalAlpha*=1-k*k;
   for(let i=0;i<2;i++){
    g.scale(-1,1);
    poly(g,p[1],0,0,-5,-8,-13,-8,-10,-2,-5,1,-8,7,-3,6);
    poly(g,p[0],0,0,-6,-7,-11,-6,-8,-2,-4,0,-6,5,-3,4);
    poly(g,p[2],0,0,-6,-5,-9,-5,-2,-1,-5,3);
   }
   g.restore();
  }
  if(n>2){
   curl(g,p,0,30,61*u,22*u,1+6*t,4.9+4*t,8*f,.52);
   for(let j=0;j<3;j++){
    const a=j*TAU/3+t*5.7,x=cos(a)*61*u,y=30+sin(a)*22*u;
    halo(g,x,y,21,24,gold,.84*f);
    gem(g,p,x,y,4*f,14*f,.23*sin(a));
   }
   fan(g,p,t,6,0,-1.7,2.26,7,59);
  }
 }
 function eel(g,e,t,p){
  const small=e.kind==='attack',bind=e.kind==='ult',u=ease(2*t),f=1-t;
  const width=small?27:bind?28+32*f:64*u,h=small?12:bind?34:21;
  g.translate(small?29:0,small?-34:bind?-37:-10-15*t);
  halo(g,0,0,width*1.31,h*1.46,p[0],f*.55);
  for(let j=0;j<2;j++){
   const a=small?(.12+u*.6):j*PI+5.8*t;
   g.save();
   if(small)g.scale(1,j?-1:1);
   else{g.translate(0,j?9:-16);g.rotate(j?.26:-.31)}
   curl(g,p,0,0,width,h,a-3.73*f,a,small?7*f:17*f,.19);
   if(!small){
    const X=cos(a)*width,Y=sin(a)*h;
    halo(g,X,Y,28,18,teal,.75*f);
    for(let l=1;l<6;l++){
     const phase=a-l*.43*f,ox=cos(phase),oy=sin(phase);
     line(g,p[1],1.6,ox*width,oy*h,ox*(width+7*f),oy*(h+7*f));
    }
   }
   g.translate(cos(a)*width,sin(a)*h);g.rotate(Math.atan2(h*cos(a),-width*sin(a)));
   const z=f*(small?1:1.45);g.scale(z,z);
   poly(g,p[0],-11,-6,6,-6,15,1,1,0,9,6,-7,3);
   poly(g,p[1],-10,-4,5,-4,11,0,1,-1,-5,2);
   poly(g,p[2],3,-1,7,-1,4,7);
   g.fillStyle=gold;g.fillRect(0,-4,3,2);
   g.restore();
  }
 }
 // The streak follows the leader's actual projected displacement, including
 // depth-axis attacks, target loss and wall stops. It has no artificial reach.
 function wake(g,e,t,p){
  const a=pr(e.x,e.y,e.z||0),b=pr(player.x,player.y,player.z||0);
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);
  const f=1-t*t,s=e.kind==='skill',tail=max(0,d-(s?126:59)*f);
  if(d<4||!f){if(s)star(g,p,5,-36,13*f);return}
  // The port costume has already painted a high crest across Duy's back.
  const crest=s&&G.Q83Sea&&fx.cosmetic(0);
  if(crest)g.globalAlpha*=.66;
  g.translate(0,-32);g.rotate(Math.atan2(dy,dx));
  const h=s?19:9;
  halo(g,(d+tail)*.5,0,(d-tail)*.86,h*2,p[0],.45*f);
  for(let j=0;j<5;j++){
   const y=(j-2)*h*.48*f,u=tail+((t*5+.314*j)%1)*.42*(d-tail);
   const edge=d-6,k=y+sin(t*17+j*7)*4;
   const col=j===2?p[2]:j%2?p[0]:p[1];
   poly(g,col,u,k,edge*.45+u*.55,y-3.2*f,edge,y*.51,edge-6,y*1.03,u+5,k+2);
  }
  if(s&&!crest){
   for(let side=-1;side<=1;side+=2){
    g.save();g.translate(d-7,0);g.scale(1,side);
    curl(g,p,0,0,min(d,26),25,2.53,.44+1.67*t,11*f,.61);
    g.restore();
   }
   fan(g,p,t,d,0,PI,1.83,9,min(74,d));
  }
 }
 function relay(g,e,t,p){
  const a=pr(e.x,e.y,e.z||0),b=pr(e.from.x,e.from.y,e.from.z||0);
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);
  if(d<2)return;
  const other=e.other||p,fade=1-t;
  g.translate(0,-26);g.rotate(Math.atan2(dy,dx));
  const x=d*(1-ease(t*1.28));
  for(let j=-1;j<=1;j+=2){
   const h=min(22,d*.086)*j*fade;
   g.beginPath();g.moveTo(0,0);g.bezierCurveTo(d*.35,h,d*.64,-h,d,0);
   g.strokeStyle=j<0?other[0]:p[0];g.lineWidth=1.9*fade;g.stroke();
  }
  halo(g,x,0,24,16,p[0],fade);star(g,p,x,0,12*fade,.28);
 }
 const heroes=[iron,shutter,quartz,knife,moth,eel];
 ink.paint=function(g,e,k){
  if(J.reduce||low?.matches||!e?.pal||!heroes[e.i])return next.apply(this,arguments);
  const kind=e.kind;
  if(kind==='evolve'||kind==='select')return next.apply(this,arguments);
  const trail=kind==='dash'||kind==='skill'&&e.i===0;
  const link=kind==='link'||kind==='trace';
  const hit=kind==='hit',spell=kind==='support'||kind==='skill'||kind==='ult';
  if((link&&!e.from)||(!trail&&!link&&!hit&&!spell&&kind!=='attack'&&kind!=='claw'))return next.apply(this,arguments);
  const frames=max(1,Math.ceil(e.duration*24)),cell=min(frames-1,floor(k*e.duration*24+1e-5));
  const t=(cell+.26)/frames;
  const shape=e.i===2&&spell?(kind==='support'?0:e.index||0):e.crystal;
  const p=e.i===2&&shape!=null?(fx.cosmetic(2,shape)||panes[shape]||e.pal):e.pal;
  g.save();
  try{
   if(trail)wake(g,e,t,p);
   else if(link)relay(g,e,t,p);
   else{
    if(kind==='support'&&e.from&&t<.31){
     g.save();g.globalAlpha*=.73;relay(g,e,t/.31,p);g.restore();
    }
    g.scale(e.dir<0?-1:1,1);
    const key=[kind,e.i,p[0],p[1],p[2],shape,e.step,frames,cell,hit?e.seq%3:0,hit&&e.lift,!!e.strong,!!e.crit98,e.print13].join(':');
    cel(g,key,hit?contact:heroes[e.i],e,t,p);
   }
   return true;
  }finally{g.restore()}
 };
 G.Q90Impact=Object.freeze({stats:()=>({cels:slots.size,limit,halos:pulses.size})});
})();

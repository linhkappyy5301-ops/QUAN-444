// S+ · Thiên Mệnh Anh Hùng. A six-arm, two-pass rig on Duy's 24 Hz clock.
// Its origin is the grounded foot. World time and damage belong to the game.
(()=>{
 'use strict';
 const G=globalThis,D=document,id='thien-menh-anh-hung';
 const {sin,cos,PI,atan2,hypot,min,max}=Math,TAU=2*PI;
 const sat=n=>min(1,max(0,n)),ease=n=>{n=sat(n);return n*n*(3-2*n)};
 const mix=(a,b,k)=>a+(b-a)*k;
 const ink='#100f1c',gold='#ffcc62',pearl='#fffce1';
 // Trim, shadow, main plate, reflected highlight.
 const dyes=[
  ['#441025','#9e1c38','#ff4245','#ffab6c'],
  ['#481c22','#b54214','#ff8016','#ffd672'],
  ['#4a2313','#ba7316','#ffd331','#fff9a1'],
  ['#063b3a','#087153','#08e89a','#c8ff9c'],
  ['#112c62','#1b5cb0','#15cfff','#b3fbff'],
  ['#34195a','#712db2','#b46aff','#ffbeff']
 ];
 // The six colours above distinguish the challenge's six criteria in
 // its existing progress UI. The summoned mechanical arms and their lamps
 // use one warm brass/amber family; gameplay/timing/criteria are untouched.
 const armDye=['#3b251a','#86502c','#b47b40','#f7bd5e'];
 const lamps=[[.947,.2741],[.9528,.2811],[.9415,.339],[.9495,.2901]];
 const spots=new Map();
 function glow(c,x,y,rx,ry,color,power){
  if(power<.01)return;
  let im=spots.get(color);
  if(!im){
   im=D.createElement('canvas');im.width=im.height=96;
   const pen=im.getContext('2d'),r=pen.createRadialGradient(48,48,0,48,48,48);
   for(const [k,a] of [[0,'ff'],[.13,'c9'],[.34,'57'],[.7,'19'],[1,'00']])r.addColorStop(k,color+a);
   pen.fillStyle=r;pen.fillRect(0,0,96,96);spots.set(color,im);
  }
  const a=c.globalAlpha;c.globalAlpha*=sat(power);c.drawImage(im,x-rx,y-ry,rx*2,ry*2);c.globalAlpha=a;
 }
 function poly(c,fill,p,stroke=null,l=1){
  c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
  c.closePath();c.fillStyle=fill;c.fill();
  if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}
 }
 function disc(c,x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill();
 }
 function star(c,x,y,r,col){
  c.save();c.translate(x,y);
  poly(c,col,[-r,0,-r*.14,-r*.13,0,-r*1.18,r*.14,-r*.13,r,0,r*.14,r*.13,0,r*1.18,-r*.14,r*.13]);c.restore();
 }
 function lamp(c,k,w,h,a,t,low){
  const [u,v]=lamps[k]||lamps[0];
  const x=(u-a)*w,y=(v-1)*h,s=h*(low?.12:.124+.018*sin(t*4));
  glow(c,x,y,s*1.88,s*1.88,'#ff981c',.64);
  glow(c,x,y,s,s,gold,.89);
  glow(c,x,y,s*1.28,s*.075,'#ffed84',.95);
  disc(c,x,y,s*.18,pearl);star(c,x,y,s*.65,pearl);
 }
 // Hinges, plated gauntlets and fingers have separate pivots. Draw their
 // pixel-detail once at 3x instead of building hundreds of paths per frame.
 const parts=new Map();
 function stamp(index,kind){
  const key=index*4+kind;
  if(parts.has(key))return parts.get(key);
  const im=D.createElement('canvas');im.width=180;im.height=120;
  const c=im.getContext('2d');c.scale(3,3);c.translate(13,20);
  const [deep,lo,mid,hi]=armDye,shape=(p,color=mid,line=ink,w=1.2)=>poly(c,color,p,line,w);
  c.lineJoin='round';
  if(kind===0){
   shape([-2,-5,9,-8,19,-5,31,-4,32,3,17,6,3,6,-4,2],deep);
   shape([0,-6,9,-8,24,-5,20,0,7,2,0,5],mid);
   shape([4,-6,10,-7,22,-5,8,-4],hi,null);
   for(let i=0;i<3;i++){
    const x=18+4*i;
    shape([x,-4,x+4,-4,x+2,4,x-2,5],i===0?lo:deep,ink,.8);
    shape([x,-4,x+1,-4,x,0,x-1,1],hi,null);
   }
   disc(c,0,0,6,ink);disc(c,0,0,4.6,lo);disc(c,0,0,2.7,gold);
  }else if(kind===1){
   shape([-3,-4,1,-10,10,-8,17,-12,17,-9,29,-5,31,5,19,7,9,10,-3,5],lo);
   shape([-2,-5,1,-10,10,-8,17,-12,15,-7,29,-5,20,1,6,3,-4,0],mid);
   shape([0,-7,2,-9,10,-7,15,-10,12,-5,24,-4,11,-3,5,-5,0,-3],hi,null);
   shape([6,5,23,1,28,3,12,6,6,9],deep,null);
   shape([20,-7,24,-6,23,2,24,6,20,7,18,1],gold,ink,.7);
   shape([21,-6,23,-6,21,-1,20,-1],pearl,null);
   shape([26,-6,30,-5,30,5,26,6,24,2],deep,ink,.8);
   disc(c,0,0,6,ink);disc(c,0,0,4.8,deep);disc(c,0,0,3,mid);disc(c,-.5,-.7,1.6,pearl);
   shape([7,-1,12,-4,16,-1,12,2],hi,ink,.8);disc(c,12,-1,1.1,pearl);
  }else{
   const open=kind===3;
   shape([-2,-4,4,-7,10,-7,13,-3,12,5,5,7,-1,4],lo);
   shape([-1,-4,6,-7,11,-5,8,1,1,3],mid,ink,.8);
   for(let j=0;j<4;j++){
    c.save();c.translate(8+(j===1||j===2?1:0),-5.5+3.45*j);c.rotate(open?(j-1.65)*.27:0);
    const l=open?[7,9,8,6][j]:[5,6,6,4][j];
    shape([0,-1.7,l-1,-2,l+1,0,l,1.8,0,1.7,-1,.5],mid,ink,.9);
    shape([.4,-1.3,l-1,-1.4,l-.5,-.4,1,.25],hi,null);
    if(open)shape([l,-1.5,l+4,.2,l+4,4.5,l+1,2,l-1,1],hi,ink,.8);
    c.restore();
   }
   shape(open?[0,1,4,3,8,9,13,11,9,13,3,10,-1,6]:[0,1,4,1,10,4,8,8,2,6,-1,4],mid);
   shape([1,-3,4,-5,7,-3,4,-1],pearl,null);
  }
  parts.set(key,im);return im;
 }
 function joint(c,n,k,x,y,angle,sx,sy){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(sx,sy);
  c.drawImage(stamp(n,k),-13,-20,60,40);c.restore();
 }
 function arm(c,n,t,p,action){
  const hand=n<3?-1:1,r=n%3,phase=t*4.1+n*2;
  // Each path has a fold, a salute, a strike and a returning guard.
  const grow=ease((p-.035*r)*6),fade=ease((1-p)*7),size=grow*fade;
  if(size<.015)return;
  const swing=action==='claw',rise=action==='evolve',release=rise?.58:.42;
  const j=sat((p-release-.035*(n%3)-.018*n)/(rise?.25:.3));
  const impact=sin(j*PI)**2,reach=rise?impact*.12:impact;
  const originX=hand*(6+r),originY=-55+6*(r-1);
  const d=sin(phase)*2.2,fold=1-size;
  const aimX=hand*([45,69,55][r]+d),aimY=[-106,-64,-20][r]+cos(phase)*2.1;
  const punchY=(swing?[-105,-65,-33]:[-82,-61,-41])[r]-(n<3?5:-5);
  const x=mix(originX,mix(aimX,79+9*r,reach),size);
  const y=mix(originY+4,mix(aimY,punchY,reach),size);
  const sx=originX,sy=originY;
  const ex=mix(sx,mix(hand*[19,36,29][r],38,reach),size);
  const ey=mix(sy,mix([-85,-69,-34][r]+d,punchY-6,reach),size)-7*fold;
  const h1=atan2(ey-sy,ex-sx),h2=atan2(y-ey,x-ex);
  const hue=armDye;
  c.save();c.globalAlpha*=size;c.lineJoin='round';
  glow(c,x,y,23,23,hue[2],.58);
  if(reach>.12){
   const yy=aimY-punchY;
   poly(c,hue[2]+'71',[x,y-6,aimX-11,aimY,x-9,y+6]);
   poly(c,hue[3],[x,y-4,x-63*reach,y+yy*.6,x-11,y+3]);
  }
  const depth=hand*size*(1+reach*.14);
  joint(c,n,0,sx,sy,h1,hypot(ex-sx,ey-sy)/30,depth);
  joint(c,n,1,ex,ey,h2,hypot(x-ex,y-ey)/29,depth);
  const rotation=h2+hand*([-.58,.08,.42][r]+d*.027)*(1-reach);
  joint(c,n,r!==1&&impact<.35?3:2,x,y,rotation,Math.abs(depth)*1.07,depth*1.05);
  star(c,ex,ey,2.5+impact*2,pearl);
  if(impact>.54)star(c,x+cos(rotation)*13,y+sin(rotation)*13,7*impact,hue[3]);
  c.restore();
 }
 function aureole(c,t,reach,power,compact){
  c.save();c.translate(0,-59);
  c.globalAlpha*=power;
  c.rotate(t*.19);c.strokeStyle=gold;c.lineWidth=.7;
  c.beginPath();c.arc(0,0,reach,0,TAU);c.stroke();
  for(let j=0;j<12;j++){
   c.rotate(PI/6);
   const a=reach+.9,b=reach+3.5+(j%3===0?4:0);
   poly(c,j%3?gold:pearl,[a,0,b,1,b+4,0,b,-1]);
   if(compact)continue;
   c.strokeStyle=j%2?'#fff7ac':'#ea9419';c.lineWidth=j%2?.7:1.3;
   c.beginPath();c.arc(0,0,reach-3,.05,.47);c.stroke();
  }
  c.restore();
 }
 function swipe(c,k,wide){
  if(k<=0||k>=1)return;
  c.save();c.translate(1,-48);c.rotate(wide?-1.64+k*1.9:-.86);
  const a=sin(PI*k)**.65;
  c.globalAlpha*=a;
  for(let j=0;j<3;j++){
   const pts=[];
   for(const side of [1,-1])for(let z=0;z<=23;z++){
    const t=side>0?z/23:1-z/23;
    const ra=(wide?82:51)+9*k+8*t+side*[7.5,4.8,1.7][j]*sin(PI*t)*a+j;
    const ang=(t-.5)*(wide?2.77:1.72);
    pts.push(ra*cos(ang),ra*sin(ang));
   }
   poly(c,['#fc3d1a','#ffb638','#ffffd6'][j],pts);
  }
  c.restore();
 }
 // RC02: the six physical gauntlets belong to QSunLegend. These dies
 // only add local light/impact paper cuts; no second fist sprite, input,
 // particle clock, damage, hit timing, shake or world state.
 const tints=[
  ['#4b2224','#a94838','#e16b56','#ffe1b8'],
  ['#513122','#bd6830','#f2a057','#ffe7b2'],
  ['#4b351c','#ac792b','#f0c267','#fff0b3'],
  ['#30452a','#60854c','#b5cc74','#ebf3ba'],
  ['#26444d','#478b91','#87c5c9','#d8f1dd'],
  ['#49354f','#826393','#b8a0ce','#f6d9eb']
 ];
 const hitClock=[.28,.34,.40,.46,.52,.58];
 const kindAction={attack:'hit',skill:'rush',ult:'claw',dash:'rush',support:'sample',evolve:'evolve'};
 const phase=(p,a,b,d,e)=>ease((p-a)/max(.001,b-a))*(1-ease((p-d)/max(.001,e-d)));
 const bounded=(v,a,b)=>max(a,min(b,v));
 function withAlpha(c,a,fn){
  if(a<.012)return;
  c.save();try{c.globalAlpha*=sat(a);fn()}finally{c.restore()}
 }
 function chip(c,x,y,a,size,inkSet){
  if(size<.18)return;
  c.save();c.translate(x,y);c.rotate(a);
  const [shade,mid,lit,white]=inkSet;
  poly(c,mid,[-size*.65,0,-size*.08,-size*.31,size,0,-size*.08,size*.31],shade,.65);
  poly(c,lit,[-size*.44,0,-size*.08,-size*.26,size*.88,0,-size*.06,size*.065]);
  poly(c,white,[-size*.22,0,-size*.06,-size*.15,size*.43,0]);
  c.restore()
 }
 // A folded, pointed strip: deep cut edge, broad coloured face, one
 // cream bevel. Its bend is evaluated from the hand, not a free ghost fist.
 function ribbon(c,x,y,u,v,w,b,k){
  const dx=u-x,dy=v-y,d=hypot(dx,dy);
  if(d<2||w<.18)return;
  // Long-range target cues stay near contact instead of turning into a
  // fullscreen band; the final spark is still exactly on the real target.
  if(d>175.01){const z=1-175/d;return ribbon(c,x+dx*z,y+dy*z,u,v,w,b,k)}
  c.save();c.translate(x,y);c.rotate(atan2(dy,dx));
  const [shade,mid,lit,white]=k;
  poly(c,shade,[0,0,d*.28,b-w*.8,d*.62,b-w*.66,d,0,d*.72,b+w*.58,d*.34,b+w*.47]);
  poly(c,mid,[1,0,d*.28,b-w*.62,d*.66,b-w*.48,d*.95,0,d*.68,b+w*.37,d*.34,b+w*.3]);
  poly(c,lit,[d*.1,0,d*.33,b-w*.39,d*.68,b-w*.2,d*.93,0,d*.7,b+w*.05,d*.36,b-w*.08]);
  poly(c,white,[d*.47,b-w*.25,d*.73,b-w*.11,d*.95,0,d*.71,b+w*.04]);
  c.restore()
 }
 function flare(c,x,y,r,k,angle){
  if(r<.35)return;
  c.save();c.translate(x,y);c.rotate(angle);
  const [shade,mid,lit,white]=k;
  poly(c,mid,[-r,0,-r*.28,-r*.16,-r*.09,-r*.91,r*.15,-r*.22,r,0,r*.23,r*.17,r*.05,r*.93,-r*.16,r*.24],shade,.8);
  poly(c,lit,[-r*.75,0,-r*.15,-r*.11,0,-r*.67,r*.1,-r*.11,r*.65,0,r*.12,r*.12,0,r*.64,-r*.12,r*.12]);
  disc(c,0,0,max(.45,r*.09),white);c.restore()
 }
 function sparks(c,x,y,p,at,k,n,scale=1,axis=0,spread=PI){
  const v=(p-at)/.32;if(v<0||v>1)return;
  const open=1-(1-v)**2,fade=(1-v)**2;
  withAlpha(c,fade,()=>{
   for(let j=0;j<n;j++){
    const a=axis+((j*2.39996)%TAU/TAU-.5)*spread;
    const d=(11+(j*13)%27)*open*scale;
    chip(c,x+cos(a)*d,y+sin(a)*d-v*v*6*scale,a+.22*v,(2.7+(j*3)%5)*fade*scale,k);
   }
  })
 }
 function cutRing(c,x,y,rx,ry,power,k,phase0,segments=8){
  if(power<.014)return;
  withAlpha(c,power,()=>{
   for(let j=0;j<segments;j++){
    const a=phase0+j*TAU/segments,u=a+.36;
    const x1=x+cos(a)*rx,y1=y+sin(a)*ry,x2=x+cos(u)*rx,y2=y+sin(u)*ry;
    ribbon(c,x1,y1,x2,y2,3.1+(j%3===0?.8:0),0,k)
   }
  })
 }
 // LEGENDARY BURST: torn inked plates, broad stepped solar shockwaves,
 // six gem colours. Geometry is time-parametric and has a fixed budget;
 // no new timers or collision events. All units use 100px model height.
 const surge=[
  ['#452020','#a83a31','#f27153','#ffe2b5'],
  ['#4a2d17','#bf541f','#ffa148','#ffedbb'],
  ['#57371b','#ba7b26','#ffd36b','#fff4bf'],
  ['#203c28','#527843','#bde67b','#f4f7b6'],
  ['#203744','#367f9a','#87d8dd','#e4fff0'],
  ['#3a2d46','#80528d','#cda1e5','#fce1ff']
 ];
 // Radially cut copper/light wedges. Leave the centre open so the face,
 // enemy silhouette, and actual fists remain readable even during impact.
 function crown(c,x,y,rx,ry,width,alpha,turn,n,colors=surge){
  if(alpha<.018||rx<3)return;
  withAlpha(c,alpha,()=>{
   for(let i=0;i<n;i++){
    const a=turn+TAU*i/n,b=a+TAU/n*.72,m=(a+b)/2;
    const k=colors[Math.floor(i*colors.length/n)%colors.length];
    const P=(a,off)=>[x+cos(a)*(rx+off),y+sin(a)*(ry+off*ry/rx)];
    const points=[...P(a,-width*.55),...P(a,width*.65),...P(m,width*1.05),...P(b,width*.48),...P(b,-width*.42),...P(m,-width*.72)];
    poly(c,k[1],points,k[0],1.25);
    poly(c,k[2],[...P(a,width*.1),...P(a,width*.45),...P(m,width*.85),...P(b,width*.3),...P(m,-width*.02)]);
    poly(c,k[3],[...P(a,width*.45),...P(m,width*.85),...P(m,width*.48),...P(a,width*.15)]);
   }
  })
 }
 // Jagged radial aftershock: six welded faces, long sharp streaks, and
 // dark paper edges. Peak is local, then breaks into drifting embers.
 function detonate(c,x,y,p,at,span,r,k,compact,angle=0){
  let q=(p-at)/span;
  if(q<0||q>=1)return;
  const f=1-q,open=1-f*f,peak=1-ease(q/.48),w=2+7*peak;
  glow(c,x,y,r*.71,r*.57,k[2],.40*peak);
  withAlpha(c,.92*f,()=>{
   const n=compact?6:12;
   for(let j=0;j<n;j++){
    const a=angle+TAU*j/n+(j%2?.12:-.045),ca=cos(a),sa=sin(a);
    const a0=r*(.18+.13*(j%3))+r*.18*open,
          a1=r*(.82+.13*(j%4))*open+r*.38,
          a2=a0+(a1-a0)*.38;
    const xy=(d,b)=>[x+ca*d-sa*b,y+sa*d+ca*b];
    poly(c,k[1],[...xy(a0,-w*.58),...xy(a2,-w),...xy(a1,0),...xy(a2,w*.45),...xy(a0,w*.32)],k[0],1);
    poly(c,k[2],[...xy(a0,0),...xy(a2,-w*.76),...xy(a1,0),...xy(a2,w*.05)]);
    poly(c,k[3],[...xy(a2,-w*.46),...xy(a1,0),...xy(a2,-w*.12)]);
    if(!compact){const d=r*(.62+.065*(j%5))+r*.44*open;chip(c,x+ca*d,y+sa*d+q*q*5,a+.35*q,(3+j%4)*f,k)}
   }
   // Keep the flare briefly, never blank the whole scene.
   flare(c,x,y,r*.43*peak,k,angle);
  });
  crown(c,x,y,r*(.36+.74*open),r*(.24+.53*open),4.5*f,.75*f,angle+q*.15,compact?6:12,[k])
 }
 // A dense, short-lived ink-cut impact card, with uneven tongues and
 // an asymmetrical hot core. Unlike the open shockwave, this reads as a
 // real explosive beat at actual 75px character scale; it expires fast.
 function sunbreak(c,x,y,p,at,span,r,k,compact,prismatic=false){
  const q=(p-at)/span;if(q<0||q>=1)return;
  const expand=.43+.57*ease(q*2.8),fade=1-ease((q-.18)/.82);
  const heat=phase(q,0,.13,.36,.78),n=compact?8:12;
  const radii=[1,.59,.89,.53,1.09,.66,.84,.51,1.13,.61,.93,.64];
  const ang=j=>j*TAU/n-.26;
  withAlpha(c,fade,()=>{
   for(let j=0;j<n;j++){
    const a=ang(j),b=a+TAU/n*.42,z=a+TAU/n*.9;
    const col=prismatic?surge[Math.floor(j*6/n)]:k;
    const R=r*expand*radii[j],near=R*(.15+.19*q);
    const P=(a,d)=>[x+cos(a)*d,y+sin(a)*d*.82];
    // Uneven wide blades bright on their cut edge, rather than uniform lasers.
    poly(c,col[0],[...P(a-.16,near),...P(a-.23,R*.65),...P(a,R*1.07),...P(b,R*.63),...P(z-.08,near*.85)],ink,1.25);
    poly(c,col[1],[...P(a-.13,near),...P(a-.15,R*.65),...P(a,R),...P(b,R*.57),...P(z-.12,near*.7)]);
    poly(c,col[2],[...P(a-.06,near),...P(a-.09,R*.56),...P(a,R*.95),...P(b,R*.42),...P(b-.12,near)]);
    poly(c,col[3],[...P(a-.01,near),...P(a,R*.79),...P(a+.07,R*.29),...P(b-.12,near*.83)]);
   }
  });
  // Solid angular pressure front at first contact, local only.
  if(heat>.05){
   const pts=[],inner=[];
   for(let j=0;j<n*2;j++){
    const a=j*PI/n-.28,rad=r*(j%2?.22:.40)*expand*(1-.23*q);
    pts.push(x+cos(a)*rad,y+sin(a)*rad*.83);
    inner.push(x+cos(a)*rad*.72,y+sin(a)*rad*.62);
   }
   withAlpha(c,heat*.92,()=>{poly(c,k[2],pts,k[0],1.25);poly(c,k[3],inner)})
  }
 }
 // The pressure wave disturbs the ground, not the camera or game state.
 function groundBurst(c,x,y,p,at,span,r,k,compact){
  const q=(p-at)/span;if(q<0||q>=1)return;
  const f=1-q,dist=r*(.35+.78*ease(q*1.7));
  crown(c,x,y,dist,dist*.23,7*f,.78*f,.11,compact?6:12,[k]);
  withAlpha(c,f*.8,()=>{
   const n=compact?4:8;
   for(let j=0;j<n;j++){
    const a=j*TAU/n+.3,dx=cos(a)*dist,dy=sin(a)*dist*.19,up=7+((j*7)%14);
    // Low chunks of torn soot and copper, loft then settle.
    const yy=y+dy-up*sin(PI*q);
    poly(c,k[0],[x+dx-8*f,yy+4*f,x+dx-5*f,yy-3*f,x+dx+2*f,yy-7*f,x+dx+8*f,yy-1*f,x+dx+4*f,yy+4*f]);
    poly(c,k[1],[x+dx-5*f,yy-3*f,x+dx+2*f,yy-7*f,x+dx+6*f,yy-1*f,x+dx,yy+1*f]);
    chip(c,x+dx*.88,yy-5*f,a,5*f,k);
   }
  });
 }
 function haloCharge(c,x,y,p,at,end,r,compact){
  const q=sat((p-at)/max(.001,end-at)),a=phase(p,at,at+.08,end-.03,end+.06);
  if(a<.018)return;
  const radius=r*(1.28-.29*ease(q));
  crown(c,x,y,radius,radius*.76,4+5*q,a*.87,-.5+q*.7,compact?6:12);
  withAlpha(c,a*.74,()=>{
   for(let j=0;j<6;j++){
    const theta=j*TAU/6-.55+q*.45,k=surge[j],dx=cos(theta),dy=sin(theta)*.76;
    ribbon(c,x+dx*(radius+19),y+dy*(radius+19),x+dx*(radius-10),y+dy*(radius-10),5+3*q,3,k);
    chip(c,x+dx*(radius+10),y+dy*(radius+10),theta,9+5*q,k)
   }
  })
 }
 const legendReady=()=>!!G.QSunLegend?.isReady?.();
 const legacyCore={x:4,y:-55};
 function legendFX(c,part,o){
  const back=part==='back',still=!!o.still,compact=!!o.compact||still;
  const p=still?.39:sat(o.p??o.progress??0),t=still?0:(Number.isFinite(o.time)?o.time:p);
  const action=o.action??kindAction[o.kind]??'idle';
  const kind=o.kind??(action==='hit'?'attack':action==='rush'?'skill':action==='claw'?'ult':action==='sample'?'support':action);
  // One geometry sample per pass, with the same native motion clock.
  const evo=!!o.evo,raw=evo?G.QSunLegend?.points?.({...o,action,p,kind,progress:p}):null;
  const list=Array.isArray(raw)?raw:raw?.hands,arms=list?.length===6?list:null,core=raw?.core??legacyCore;
  const cx=Number.isFinite(core.x)?core.x:legacyCore.x,cy=Number.isFinite(core.y)?core.y:legacyCore.y;
  const f=phase(p,0,.11,.76,1),step=max(0,(o.step||0)%3);
  const isAtk=kind==='attack',isDash=kind==='dash';
  const sx=Number.isFinite(o.tx)?o.tx:isAtk?70:kind==='ult'?104:108;
  const sy=Number.isFinite(o.ty)?o.ty:isAtk?-43:-46;
  const X=sx,Y=sy;
  const pick=j=>arms?.[j]&&Number.isFinite(arms[j].x)&&Number.isFinite(arms[j].y)?arms[j]:null;
  const gemFx=(j,v)=>{
   const gem=raw?.gems?.[j]??pick(j)?.gem;if(back||!gem||v<.025||!Number.isFinite(gem.x)||!Number.isFinite(gem.y))return;
   const k=tints[j];
   // A separate crystal on each physical gauntlet, not the nearby fist.
   glow(c,gem.x,gem.y,7.6+2.5*v,7.6+2.5*v,k[2],.47*v);
   withAlpha(c,v*.86,()=>flare(c,gem.x,gem.y,2.7+1.1*v,k,j*.38))
  };
  if(action==='idle'||f<.015)return;
  c.save();
  try{
   c.lineJoin='bevel';c.lineCap='butt';
   // Each normal strike is a short solar blade with two alternating
   // colours from the corresponding gauntlet. Human stance uses gold only.
   if(isAtk){
    const slot=3+step,k=evo?surge[slot]:surge[2];
    const a=[.19,-.36,-.045][step],pulse=phase(p,.10,.31,.43,.76);
    const hand=pick(slot),natural=raw?.natural?.[step===1?0:1];
    const hx=natural?.x??(24+20*ease(p*2)),hy=natural?.y??(-43+sin(a)*8);
    const x=bounded(hx+26+18*ease(p*2),20,120),y=hy+sin(a)*18;
    if(back){
     withAlpha(c,pulse*.78,()=>ribbon(c,hx-23*pulse,hy+3,hx+11,hy-2,11*pulse,4*sin(a),k));
     if(hand)glow(c,hand.x,hand.y,16,12,k[2],.33*pulse);
     glow(c,hx,hy,17,13,k[2],.29*pulse)
    }else{
     withAlpha(c,pulse*.94,()=>{
      ribbon(c,hx-17,hy+sin(a)*3,x,y,(step===2?25:17)*pulse,6*sin(a),k);
      flare(c,x,y,step===2?20*pulse:12*pulse,k,a);
      if(hand&&!compact){ribbon(c,hand.x-8,hand.y+5,hand.x+18,hand.y-3,5.1*pulse,4,k);flare(c,hand.x+15,hand.y-2,4*pulse,k,a);}
      if(step===2)cutRing(c,x,y,18+12*sat((p-.33)*2.5),9,pulse*.7,k,.31,5)
     });
     gemFx(slot,pulse);
     detonate(c,x,y,p,.28,.58,step===2?42:29,k,compact,a);
     sunbreak(c,x,y,p,.29,.42,step===2?40:28,k,compact);
     sparks(c,x,y,p,.33,k,compact?4:8,1.42,a,2.1)
    }
    return
   }
   if(isDash){
    const k=tints[2],q=phase(p,0,.18,.52,.9);
    if(back)withAlpha(c,q*.85,()=>{
     for(let i=0;i<(compact?2:4);i++){
      const y=-20-i*13; const tint=evo?tints[[2,1,4,5][i]]:k;
      ribbon(c,-46-27*ease(p),y+4,16,y-3,6.2*q,-2-i*.6,tint)
     }
    });
    else {gemFx(2,q*.58);gemFx(4,q*.58);sparks(c,-11,-8,p,.19,k,compact?3:7,.7,PI,1.1)}
    return
   }
   if(kind==='evolve'){
    // Six separate ignition moments. Their physical plates remain visible;
    // no continuous white screen fill, and no moving particles on low.
    const open=phase(p,0,.24,.69,.98);
    if(back){
     haloCharge(c,cx,cy,p,.04,.49,67,compact);
     const blast=phase(p,.47,.58,.68,.96);
     crown(c,cx,cy,50+35*ease((p-.48)*2.1),43+26*ease((p-.48)*2.1),9*blast,blast*.92,.1,compact?6:12);
     detonate(c,cx,cy,p,.49,.47,79,surge[2],compact,-PI/2);
     sunbreak(c,cx,cy,p,.48,.43,88,surge[2],compact,true);
     groundBurst(c,0,-2,p,.5,.49,93,surge[1],compact);
     cutRing(c,cx,cy,43+17*ease(p),39+12*ease(p),open*.81,tints[2],-.2,compact?7:11);
     cutRing(c,0,-5,30+30*ease(p),6+7*ease(p),open*.62,tints[2],.1,8);
     crown(c,0,-3,43+47*ease((p-.44)*1.9),8+10*ease((p-.44)*1.9),9*blast,blast*.9,-.1,compact?6:12);
     glow(c,cx,cy,28,38,tints[2][2],.17*open)
    }
    for(let j=0;j<6;j++){
     const h=pick(j),ang=-2.75+j*.55,ox=h?.x??cos(ang)*48,oy=h?.y??-54+sin(ang)*38;
     const at=.14+j*.065,v=phase(p,at,at+.055,at+.19,at+.34),k=tints[j];
     if(v<.02)continue;
     if(back)glow(c,ox,oy,19,18,k[2],v*.41);
     else withAlpha(c,v,()=>{
      gemFx(j,v);
      flare(c,ox,oy,13*v,k,ang);
      if(!compact){chip(c,ox+cos(ang)*12,oy+sin(ang)*12,ang,6*v,k);chip(c,ox+cos(ang+.42)*19,oy+sin(ang+.42)*19,ang+.3,4*v,k)}
     })
    }
    if(!back){
     const burst=phase(p,.43,.57,.66,.92);
     withAlpha(c,burst,()=>flare(c,cx,cy,19*burst,tints[2],.1));
     if(!still)sparks(c,cx,cy,p,.52,tints[2],compact?5:9,.9,-PI/2,PI)
    }
    return
   }
   if(kind==='support'){
    const q=phase(p,.02,.25,.68,.97);
    if(back){
     cutRing(c,0,-43,45+9*q,30+7*q,q*.75,tints[2],.35,8);
     for(const j of [1,4]){
      const h=pick(j),x=h?.x??(j<3?-35:35),y=h?.y??-45;
      withAlpha(c,q*.8,()=>ribbon(c,x,y,0,-18,4.1*q,j<3?5:-5,evo?tints[j]:tints[2]))
     }
    }else{
     gemFx(1,q);gemFx(4,q);
     withAlpha(c,q*.9,()=>cutRing(c,0,-4,41,9,q,tints[2],.2,8));
     sparks(c,4,-17,p,.28,tints[2],compact?4:7,.7,-PI/2,1.6)
    }
    return
   }
   if(kind==='skill'){
    // The original rush's contact is .36 on its existing clock. Three
    // colour channels feed the strike, not three separate damage events.
    const k=surge[2],q=phase(p,.06,.32,.48,.87),u=ease((p-.12)/.24);
    const hx=pick(2)?.x??22,hy=pick(2)?.y??-59;
    const xx=mix(hx,X,u),yy=mix(hy,Y,u);
    if(back){
     withAlpha(c,q*.88,()=>{
      ribbon(c,hx-44*q,hy-8*q,xx,yy,30*q,-12,k);
      for(let j=0;j<(compact?2:4);j++) {
       const z=(j-1.5)*11;
       ribbon(c,hx-37-j*6,hy+z,xx,yy+z*.68,8*q,z*.42,evo?surge[[0,1,4,3][j]]:k)
      }
      if(evo)for(const [j,offset] of [[1,13],[4,-13]]){
       const h=pick(j);if(h)ribbon(c,h.x-19*q,h.y,xx,yy+offset*q,8.3*q,offset*.35,tints[j])
      }
     });
     glow(c,xx,yy,41,29,k[2],.43*q);
     cutRing(c,X,Y+35,21+28*ease((p-.36)*2),6+8*ease((p-.36)*2),phase(p,.33,.42,.57,.8)*.68,k,.1,7)
    }else{
     for(const j of [1,2,4])gemFx(j,q);
     withAlpha(c,q,()=>flare(c,xx,yy,9*q,k,.2));
     const burst=phase(p,.29,.37,.49,.78);
     withAlpha(c,burst,()=>flare(c,X,Y,24*burst,k,.32));
     detonate(c,X,Y,p,.33,.61,66,k,compact,0);
     sunbreak(c,X,Y,p,.33,.47,62,k,compact);
     groundBurst(c,X,Y+39,p,.36,.59,69,k,compact);
     sparks(c,X,Y,p,.36,k,compact?6:12,1.75,0,2.7)
    }
    return
   }
   // Ultimate: exactly six staggered local contacts on the old effect
   // timestamps. The rear physical gauntlets animate independently.
   if(kind==='ult'){
    if(back){
     haloCharge(c,X,Y,p,.025,.26,54,compact);
     const finale=phase(p,.54,.63,.74,.98);
     crown(c,X,Y,45+40*ease((p-.53)*2.1),36+33*ease((p-.53)*2.1),11*finale,finale*.94,.25,compact?6:12);
     cutRing(c,X,Y,43,25,phase(p,.1,.29,.64,.93)*.72,tints[2],.1,compact?7:10);
     cutRing(c,X,Y+39,36+15*ease(p),7+5*ease(p),phase(p,.48,.59,.75,.97)*.7,tints[2],.3,8)
    }
    for(let j=0;j<6;j++){
     const at=hitClock[j],v=phase(p,at-.12,at-.018,at+.035,at+.22);
     if(v<.016)continue;
     const k=evo?surge[j]:surge[2],hand=pick(j);
     const ox=hand?.x??(j<3?-16:29),oy=hand?.y??(-72+(j%3)*16);
     const x=X+[-22,-18,0,16,27,8][j],y=Y+[-22,17,-8,-18,15,4][j];
     const u=ease((p-(at-.125))/.125),xx=mix(ox,x,u),yy=mix(oy,y,u);
     if(back){
      withAlpha(c,v*.84,()=>ribbon(c,ox-9*v,oy,xx,yy,20*v,(j%2?-1:1)*11*v,k));
      glow(c,xx,yy,29,22,k[2],v*.44)
     }else{
      const peak=phase(p,at-.025,at+.022,at+.07,at+.24);
      gemFx(j,max(v*.72,peak));
      withAlpha(c,peak,()=>{
       ribbon(c,x-18*peak,y+(j%2?6:-6)*peak,x,y,6.4*peak,(j%2?-1:1)*3,k);
       flare(c,x,y,(j===5?20:14)*peak,k,j*.29);
      });
      detonate(c,x,y,p,at,.28,j===5?38:27,k,compact,.27*j);
      sunbreak(c,x,y,p,at,.19,j===5?32:26,k,compact);
      sparks(c,x,y,p,at,k,compact?3:6,1.15,.13*(j-2),2.4)
     }
    }
    if(!back){
     const seal=phase(p,.565,.63,.7,.96);
     withAlpha(c,seal,()=>flare(c,X,Y,28*seal,surge[2],.22));
     detonate(c,X,Y,p,.575,.405,83,surge[2],compact,.2);
     sunbreak(c,X,Y,p,.575,.415,91,surge[2],compact,evo);
     groundBurst(c,X,Y+39,p,.58,.42,101,surge[1],compact);
     const end=sat((p-.58)/.39),tail=phase(p,.58,.65,.77,.99);
     crown(c,X,Y,56+51*ease(end),35+40*ease(end),10*(1-end),tail*.91,-.25,compact?6:12);
     withAlpha(c,tail*.84,()=>{
      for(let j=0;j<6;j++){
       const a=j*TAU/6+.1,rad=31+50*ease(end),k=surge[j];
       ribbon(c,X+cos(a)*rad*.48,Y+sin(a)*rad*.38,X+cos(a)*rad,Y+sin(a)*rad*.79,8*(1-end),9*sin(a),k);
       chip(c,X+cos(a)*(rad+9),Y+sin(a)*(rad*.79+9),a,11*(1-end),k)
      }
     });
     cutRing(c,X,Y,29+18*ease((p-.58)*2.8),17+8*ease((p-.58)*2.8),seal*.85,tints[2],.2,8);
     sparks(c,X,Y,p,.58,tints[2],compact?6:11,1.04,0,TAU)
    }
   }
  }finally{c.restore()}
 }
 // Native battle and newer wardrobe both call Q18Myth through Q16FX.
 // Return false before any drawing when the new rig is unavailable, leaving
 // the original VFX and the original skin fully intact.
 function live(c,o){
  if(o?.id!==id||!kindAction[o.kind]||!legendReady())return false;
  const reduced=G.Q83?.low?.()||G.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  const still=!!(o.still||reduced),p=still?.39:sat(o.progress??.39);
  if(p<=0||p>=1)return true;
  const unit=(o.height||75)/100,dir=o.face<0?-1:1;
  const target=(o.kind==='skill'||o.kind==='ult')&&Number.isFinite(o.targetX)&&Number.isFinite(o.targetY);
  const tx=target?(o.targetX-(o.x||0))*dir/unit:undefined,ty=target?(o.targetY-(o.y||0))/unit-44:undefined;
  c.save();
  try{
   c.translate(o.x||0,o.y||0);c.scale(unit*dir,unit);
   const pose={...o,action:kindAction[o.kind],time:still?0:Number.isFinite(o.t)?o.t:p,move:o.kind,p,still,compact:!!o.compact||still,tx,ty};
   if(o.layer==='front'||o.layer==='back')legendFX(c,o.layer,pose);
   else for(const part of ['back','front'])legendFX(c,part,pose);
   return true
  }finally{c.restore()}
 }
 function draw(c,part,o){
  if(legendReady()){legendFX(c,part,o);return;}
  const {evo,action,compact,still}=o,t=still?.33:o.time,p=still?.36:sat(o.p);
  const back=part==='back',spell=['rush','claw','sample','evolve'].includes(action);
  if(back){
   if(evo||spell)glow(c,0,-49,46,59,'#ffbf38',spell?.38:.19);
   if(spell){
    const bloom=ease(p*5)*ease((1-p)*5);
    aureole(c,t,34+18*bloom,.79*bloom,compact);
    for(let n=5;n>=0;n--)arm(c,n,t,p,action);
   }else if(evo&&o.reel)aureole(c,t,43,.55,false);
   return;
  }
  if(action==='hit'&&!still)swipe(c,p,false);
  if(spell){
   if(action==='claw'&&!still)swipe(c,(p-.4)*2.3,true);
   if(action==='evolve')glow(c,0,-63,69,88,'#fff7b0',.76*(1-ease(p*5)));
   if(!still){
    const count=compact?9:19;
    for(let j=0;j<count;j++){
     const l=(p*1.33+j*.72)%1,theta=j*2.4+.45*p;
     const radius=23+l*52,color=armDye[3];
     star(c,cos(theta)*radius,-52+sin(theta)*radius,(1-l)*3.6*sin(p*PI),color);
    }
   }
  }
 }
 // Full skill preview is self-contained: it reads neither combat input nor saves.
 function reel(canvas,t,still,paint){
  // A fixed frame must also freeze the native layered rig's time/cycle.
  t=still?2.25:t;
  const g=canvas.getContext('2d'),u=t%7.55;
  const evo=u>=1.24;
  let action='idle',p=0;
  if(u>=1.08&&u<3.65){action='evolve';p=(u-1.08)/2.57}
  else if(u>=3.65&&u<5.23){action='rush';p=(u-3.65)/1.58}
  else if(u>=5.23&&u<7.03){action='claw';p=(u-5.23)/1.8}
  const swing=action==='rush'||action==='claw',wind=swing&&p>.2&&p<.79;
  const dash=action==='rush'?44*sin(PI*ease((p-.2)*1.34))**2:0;
  const x=250+dash,y=231,h=evo?164:162;
  g.save();g.clearRect(0,0,canvas.width,canvas.height);g.scale(canvas.width/520,canvas.height/268);
  g.globalAlpha=min(1,.2+u*6,(7.55-u)*3);
  glow(g,x,y,124,10,'#ffd383',.64);
  g.save();g.translate(x,y);g.scale(1,.12);disc(g,0,0,62,'#041719ac');g.restore();
  if(evo)glow(g,x,y-118,145,132,'#ffa828',.24);
  const pose={evo,move:wind?'attack':'idle',time:t,cycle:t*1.88%1,action,p,still,reel:true,preview:false,compact:false};
  // The wardrobe's skill reel uses the same articulated skill/ult poses as
  // real combat rather than the legacy generic attack cel. Keep fallback.
  if(legendReady()&&G.Q16Skins){
   const move=action==='evolve'?'evolve':action==='rush'?'skill':action==='claw'?'ult':'idle';
   const o={...pose,i:0,skin:id,move,kind:move,progress:p,face:1,height:100,poseOnly:true,step:action==='claw'?2:0};
   g.save();g.translate(x,y);g.scale(h/100,h/100);
   draw(g,'back',o);
   const ok=G.Q16Skins.draw(g,o);
   draw(g,'front',o);g.restore();
   if(!ok)paint(g,0,id,pose,x,y,h,action==='claw'?2:0);
  }else paint(g,0,id,pose,x,y,h,action==='claw'?2:0);
  g.restore();
 }
 // One source of truth for the unlock, including the live training ledger.
 let sheet;
 function trial(){
  const choice=G.Q82.outfit(id);
  if(!choice||sheet?.open)return;
  if(!sheet){
   sheet=D.createElement('dialog');sheet.id='lamps993';
   sheet.setAttribute('aria-labelledby','title993');
   sheet.innerHTML='<figure><img alt="QUÁI! lêDUY trong bộ giáp Thiên Mệnh Anh Hùng" src="assets/skins/thien-menh-anh-hung-card.webp?v=paper-cut02">'+
    '<figcaption>“Tui tính trước sáu nước rồi. Cả hẻm cứ theo ánh đèn của tui.”</figcaption></figure>'+
    '<section><small>S+ &nbsp; / &nbsp; QUÁI! lêDUY</small><h2 id="title993">Thiên Mệnh Anh Hùng</h2>'+
    '<p>Cho QUÁI! lêDUY dẫn đội thắng kèo S ở chế độ Thử thách Huyền Thoại. Mỗi kèo phải hóa quái và hoàn thành một mục bên dưới theo thứ tự.</p>'+
    '<h3>Sáu ngọn đèn <span></span></h3><ol></ol>'+
    '<p class="note993">Nối đòn cách nhau dưới 2,8 giây. Trúng đòn sẽ đứt chuỗi, tự hao HP thì vẫn tính. Né chuẩn rồi đánh trúng trong 2 giây để phản đòn. Thua vẫn giữ đèn.</p>'+
    '<button type="button" id="closeLamps993">Về tủ đồ</button></section>';
   D.body.append(sheet);
   sheet.querySelector('button').onclick=()=>sheet.close();
   // Keep focus inside the native dialog, including when the wardrobe is
   // underneath it. Escape is handled by the browser cancel event.
   sheet.addEventListener('keydown',e=>e.stopPropagation());
  }
  sheet.querySelector('h3 span').textContent=choice.have+' / 6';
  sheet.querySelector('ol').innerHTML=G.Q82.lamps993.map((s,k)=>
   '<li class="'+(k<choice.have?'lit':k===choice.have?'now':'')+'" style="--hue:'+dyes[k][2]+'">'+
   '<b>'+(k<choice.have?'✓':k+1)+'</b><span>'+s+'</span></li>').join('');
  sheet.showModal();sheet.querySelector('button').focus({preventScroll:true});
 }
 // Text in the existing objective panel. No input target, timer or second
 // game loop. The visible note disappears together with the contract HUD.
 let badge;
 const quest=typeof u4RenderQuest==='function'&&u4RenderQuest;
 function count(){
  const flight=G.Q82?.flightRun995;
  const a=G.Q82?.lampRun993,curse=G.Q994Abyss?.status();
  if(!a&&!curse&&!flight){if(badge)badge.hidden=true;return}
  if(!badge){
   const hub=D.getElementById('u4quest');if(!hub)return;
   badge=D.createElement('div');badge.id='lampRun993';hub.append(badge);
  }
  if(flight){
   const label='Én '+(flight.index+1)+'/4 · '+flight.label;
   badge.hidden=false;
   badge.className=flight.met?'met':'jet995';
   if(badge.textContent!==label)badge.textContent=label;
   return;
  }
  if(!a){
   badge.hidden=false;badge.className='dark994';
   if(badge.textContent!==curse)badge.textContent=curse;
   return;
  }
  const {index,chain,best,counters,casts,hit,evolved,met}=a;
  const n=[8,0,0,14,0,12][index],combo=(best>=n?n:chain)+'/'+n;
  const info=['Nối '+combo,'Phản đòn '+min(1,counters)+'/1','U hoặc I · '+min(2,casts)+'/2','Nối '+combo,'Phản '+min(2,counters)+'/2 · U/I '+min(2,casts)+'/2','Nối '+combo+' · Phản '+min(2,counters)+'/2'][index];
  const lost=false; // 9.9.9b: không còn đèn yêu cầu không trúng đòn
  const label='Đèn '+(index+1)+'/6 · '+(lost?'Đã trúng đòn':met?'Thắng để thắp đèn':info+(evolved?'':' · Cần Q'))+(curse?'\n'+curse:'');
  badge.hidden=false;
  if(badge.textContent!==label){
   badge.textContent=label;badge.className=lost?'lost':met?'met':'';
  }
 }
 if(quest&&D.defaultView)u4RenderQuest=function(){
  const r=quest.apply(this,arguments);count();return r;
 };
 // Show the earned lamp on the result itself. A duplicate settlement or
 // a failed attempt never produces a success message.
 const settle=ldComplete;
 ldComplete=function(){
  const before=G.Q82.outfit(id).have,other=G.Q994Abyss;
  const old=other&&G.Q82.outfit(other.id)?.have;
  const jet=G.Q995Jet,sorties=jet&&G.Q82.outfit(jet.id)?.have;
  const result=settle.apply(this,arguments);
  if(mode==='end'&&D.defaultView){
   other?.result(old);
   jet?.result(sorties);
  }
  const item=G.Q82.outfit(id);
  if(mode==='end'&&D.defaultView&&!item.storyAward&&item.have>before){
   const report=D.querySelector('#dialog .report80');
   if(report&&!report.querySelector('#lit993')){
    const note=D.createElement(item.owned?'button':'div');note.id='lit993';
    if(item.owned){
     note.type='button';note.textContent='S+ · Đã mở Thiên Mệnh Anh Hùng ›';
     note.onclick=()=>G.Q444Skins.open(id);
    }else note.textContent='S+ · Đã thắp '+item.have+'/6 đèn · '+G.Q82.lamps993[before];
    report.append(note);
   }
  }
  return result;
 };
 // A link to the wardrobe waits for the usual profile and check-in dialogs.
 // Never switch account, consume a turn, grant the item or auto-equip.
 const deepLink=D.defaultView?location.hash.slice(1):'';
 if(deepLink===id||deepLink==='khong-ngay-tro-ve'||deepLink==='en-sieu-thanh'){
  const preview=()=>{
   const modal=D.querySelector('dialog[open]');
   if(modal){modal.addEventListener('close',preview,{once:true});return}
   if(mode==='menu')G.Q444Skins?.open(deepLink);
  };
  D.addEventListener('DOMContentLoaded',()=>queueMicrotask(preview),{once:true});
 }
 G.Q993Sun=Object.freeze({draw,lamp,reel,trial,live});
})();

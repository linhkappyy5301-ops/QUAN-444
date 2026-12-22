// QUẬN 444 • Ánh đèn trở lại. Ground light, silhouettes and foreground pass.
// World-space reflections, particles and sources are deterministic and bounded.
(()=>{
 'use strict';
 const G=globalThis,S=G.Q4Street;
 const clamp01=n=>Math.max(0,Math.min(1,n)),pi2=Math.PI*2;
 const smooth=n=>{n=clamp01(n);return n*n*(3-2*n)};
 const reduce=()=>!!G.Q4J?.state.reduce;
 const touch=()=>typeof U4!=='undefined'&&U4.touch;
 const valid=()=>(ldAccepted||G.Q59Tap?.active)&&Q4.spec&&player&&!G.Q444StreetHub?.active;
 const gold='#ff9940',cyan='#40d8f1',jade='#65edbc';
 const lights=new Map();
 function pool(x,y,w,h,c,a){
  if(a<=0||x+w<0||y+h<0||x-w>VW||y-h>VH)return;
  let src=lights.get(c);
  if(!src){
   src=document.createElement('canvas');src.width=src.height=160;
   const g=src.getContext('2d'),p=g.createRadialGradient(80,80,0,80,80,80);
   for(const [k,tone] of [[0,'ff'],[.3,'ab'],[.68,'31'],[1,'00']])p.addColorStop(k,c+tone);
   g.fillStyle=p;g.fillRect(0,0,160,160);lights.set(c,src);
  }
  const old=ctx.globalAlpha;ctx.globalAlpha=old*clamp01(a);
  // A continuous 160-sample light mask needs no expensive image interpolation.
  const smooth=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;
  ctx.drawImage(src,x-w,y-h,2*w,2*h);ctx.globalAlpha=old;ctx.imageSmoothingEnabled=smooth;
 }
 let age=0,safe=0,lamps=[],lastStep=0,pacing=0;
 // Recycle footprint records. Keep the active array oldest first because
 // reflection ripples need the most recent matching step, not the closest.
 const prints=Array.from({length:6},()=>({x:0,y:0,u:0,v:0,born:0,dash:false,land:false,tint:'',angle:0}));
 const bursts=[];
 let nextPrint=0;
 const ripples=Array.from({length:22},(_,j)=>({phase:hash(j,2),x:hash(j,31),y:hash(j,78)}));
 const dust=Array.from({length:26},(_,j)=>({f:hash(j,52),x:hash(j,12),y:hash(j,11)}));
 const patterns=new Map();
 function pattern(seed){
  let rows=patterns.get(seed);
  if(!rows){
   rows=Array.from({length:17},(_,n)=>({
    w:(2+hash(n,seed)*15)*(1+n/17),alpha:(1-n/17)*(.18+.72*hash(4*n,seed+8)),
    jitter:hash(seed,n)*4,h:1+hash(n,5)*1.3
   }));
   patterns.set(seed,rows);
  }
  return rows;
 }
 let startled=-4,originX=0,originY=0,ready=-4,readyHero=-1,cooling=false;
 let lastX,lastY,airborne=false,side=1;
 const shakeFree=()=>reduce()||document.hidden;
 const tide=()=>G.Q64Meteor?.active&&G.Q64Meteor.state;
 function init(){
  age=safe=pacing=lastStep=nextPrint=bursts.length=0;
  patterns.clear();
  startled=ready=-4;readyHero=-1;cooling=false;
  lastX=player?.x;lastY=player?.y;airborne=false;side=1;
  lamps=buildings.filter(b=>b.kind==='lamp'||b.kind==='demLight'||b.shop).slice(0,7);
  for(const b of lamps)pattern(b.seed|0);
  for(const seed of [6,47,84,44,2,11,20])pattern(seed);
 }
 Q4.onEnter.push(init);
 const step=update;
 update=function(dt){
  const room=Q4.spec;
  const value=step.apply(this,arguments);
  if(!valid()||room!==Q4.spec||mode!=='play'||document.hidden)return value;
  age+=dt;
  // Only respond to real movement. The dust uses the simulation clock, so
  // it never advances while the route, help or pause overlay is open.
  if(!reduce()&&player.dash>0){
   startled=age;originX=player.x;originY=player.y;
  }
  const waiting=dashCD>0||party[active]?.energy<18;
  if(cooling&&!waiting&&readyHero===active&&!reduce())ready=age;
  if(readyHero!==active||waiting||reduce())ready=-4;
  cooling=waiting;readyHero=active;
  if(G.Q59Tap?.active||G.Q61.fighting()||tide())safe=0;
  else if(G.Q61.canTalk())safe+=dt;
  const dx=player.x-lastX,dy=player.y-lastY,travel=Math.hypot(dx,dy);
  lastX=player.x;lastY=player.y;
  const land=player.ground&&airborne;
  airborne=!player.ground;
  while(bursts.length&&age-bursts[0].born>.58)bursts.shift();
  if(shakeFree()||!(travel<70)||active===3&&over>0){
   bursts.length=pacing=0;return value;
  }
  // Use actual floor contact. A wall, a teleport or a flight never leaves
  // a wake. Alternating soles push two different rims of the reflection.
  if(!airborne&&(land||travel>.01)){
   pacing+=travel;
   const dash=player.dash>0||G.Q72Duo?.rushing;
   if(land||pacing>(dash?16:29)&&age-lastStep>(dash?.055:.092)){
    const k=travel>.01?1/travel:0,off=land?0:4*side;
    lastStep=age;pacing=0;side=-side;
    const scene=S.scene();
    const tint=over?chars[active].color:scene===1?'#81fff1':scene===2?'#ffcf87':'#95ddff';
    while(bursts.length>=(touch()?4:6))bursts.shift();
    const o=prints[nextPrint];nextPrint=(nextPrint+1)%prints.length;
    o.x=player.x-dy*k*off;o.y=player.y+dx*k*off;o.born=age;
    o.dash=dash;o.land=land;o.tint=tint;o.angle=Math.atan2(IX*dy-IY*dx,IX*dx+IY*dy);
    bursts.push(o);
   }
  }
  return value;
 };
 function wetTrail(){
  for(const o of bursts){
   const p=(age-o.born)/.58,r=2+(o.land?39:o.dash?31:17)*Math.sqrt(p);
   const x=o.u,y=o.v,fade=1-p;
   ctx.strokeStyle=o.tint;ctx.lineWidth=o.land?1.4:1;
   ctx.globalAlpha=fade*(o.land?.76:o.dash?.6:.42);
   // A missing section on the leading edge makes the wake point backwards.
   const gap=o.land?0:o.dash?1.48:.68;
   ctx.beginPath();ctx.ellipse(x,y,r,r*ID,0,o.angle+gap,o.angle+pi2-gap);ctx.stroke();
   if(o.dash||o.land){
    pool(x,y,32,12,o.tint,.21*fade*fade);
    ctx.fillStyle='#ffe7b8';
    for(let j=0;j<4;j++){
     const a=o.angle+2+j*.84;
     ctx.fillRect(x+Math.cos(a)*r,y+ID*Math.sin(a)*r-4*p*fade*(5+j*3),2,1.4);
    }
   }
  }
  ctx.globalAlpha=1;
 }
 function broken(x,y,h,col,opacity,t,seed,react=false){
  if(x<-50||x>VW+50||y>VH||y+h<0)return;
  let wave;
  if(react)for(let j=bursts.length-1;j>=0;j--){
   const o=bursts[j];
   if(Math.abs(o.u-x)<35&&o.v>y-20&&o.v<y+h+20){wave=o;break}
  }
  const p=wave?(age-wave.born)/.58:1;
  ctx.fillStyle=col;
  const stride=touch()?2:1,rows=pattern(seed);
  for(let n=0;n<17;n+=stride){
   const row=rows[n],w=row.w,top=y+n/17*h;
   if(top+row.h< -16||top>VH+16)continue;
   const rim=wave?(1-p)*clamp01(1-Math.abs(Math.abs(top-wave.v)-25*p)/14):0;
   ctx.globalAlpha=clamp01(opacity*row.alpha+.29*rim);
   ctx.fillRect(x-w/2+Math.sin(n*21+t*2)*4+row.jitter+rim*(n%3?13:-13),
    top,w*(1+.4*rim),row.h);
  }
  ctx.globalAlpha=1;
 }
 // The cone moves with the camera. Define its gradient in local space so
 // all lamps of a colour can share one, even during a pan.
 const lampBeams=new Map(),streetBeams=new Map();
 function beam(x,y,h,ox,col,strength){
  if(x+ox+92<0||x-94>VW||y+h+16<0||y-16>VH)return;
  const beams=h===182?lampBeams:streetBeams;
  let gr=beams.get(col);
  if(!gr||gr.h!==h||gr.ox!==ox){
   const fill=ctx.createLinearGradient(0,0,ox,h);
   fill.addColorStop(0,col+'85');fill.addColorStop(.55,col+'24');fill.addColorStop(1,col+'00');
   gr={h,ox,fill};beams.set(col,gr);
  }
  ctx.save();ctx.translate(x,y);
  ctx.fillStyle=gr.fill;ctx.globalAlpha=strength;
  ctx.beginPath();ctx.moveTo(-5,0);ctx.lineTo(5,0);ctx.lineTo(ox+75,h);
  ctx.lineTo(ox-78,h);ctx.closePath();ctx.fill();ctx.restore();
 }
 function amber(x,y,t,b){
  const col=stage?cyan:gold;
  const flicker=reduce()?1:.975+.025*Math.sin(t*4+b.seed);
  ctx.save();ctx.globalCompositeOperation='lighter';
  const strength=flicker*(.63+.26*smooth(safe));
  pool(x,y,67,56,col,strength*.57);pool(x,y,29,17,'#ffe39f',strength*.9);
  pool(x,y,44,2,'#ffe9b7',strength);beam(x,y,182,30,col,strength*.86);
  ctx.fillStyle='#fff5cd';ctx.fillRect(x-6,y-2,12,3);
  if(!reduce()&&x>-105&&x<VW+105&&y>-166&&y<VH+45){
   const since=age-startled;
   const near=since<1.65?1-smooth(Math.hypot(b.x-originX,b.y-originY)/186):0;
   const scatter=near*smooth(since/.19)*(1-smooth((since-.24)/1.41));
   for(let i=0;i<2;i++){
    const k=b.seed*.37+i*4+age*(i?2.3:1.84);
    const xx=x+Math.sin(k)*(21+12*i+52*scatter);
    const yy=y+16+11*i+Math.cos(1.76*k)*10-37*scatter;
    const wing=1.5+1.35*Math.cos(17*k);
    ctx.globalAlpha=.85-.38*scatter;ctx.fillStyle=i?'#ffd380':'#fff2ca';
    ctx.fillRect(xx-3,yy-wing,2,wing);ctx.fillRect(xx,yy-wing,2,wing);
   }
   ctx.fillStyle='#fff5cd';
   for(let i=0;i<5;i++){
    const p=(hash(i,b.seed)+age*.14)%1;
    ctx.globalAlpha=Math.sin(Math.PI*p)*.55;
    ctx.fillRect(x+25*p+(hash(i,81)-.5)*92*p+Math.sin(age+i*5)*6,y+145*p,1.45,1.45);
   }
  }
  ctx.restore();
 }
 // Flatten the alpha mask of the current pose along the light vector.
 // Masks are made once per source. No readback or live CSS blur on mobile.
 const ink=new WeakMap();
 function shadow(image,x,y,h,face,angle,fade){
  if(!image||!(image.naturalWidth||image.width))return;
  let mat=ink.get(image);
  if(!mat){
   mat=document.createElement('canvas');mat.height=112;
   mat.width=Math.max(1,Math.round(112*(image.naturalWidth||image.width)/(image.naturalHeight||image.height)));
   const g=mat.getContext('2d');g.drawImage(image,0,0,mat.width,112);
   g.globalCompositeOperation='source-in';g.fillStyle='#080817';g.fillRect(0,0,mat.width,112);ink.set(image,mat);
  }
  const w=h*mat.width/112;
  // The sole (bottom row) is the fixed point. A vertical atlas coordinate
  // above it projects forwards along the ground, away from the source.
  ctx.save();ctx.globalAlpha=fade;ctx.transform(face,0,-angle,-.34,x,y);
  ctx.drawImage(mat,-w/2,-h,w,h);ctx.restore();
 }
 // Project each light once, then reuse its position for every actor nearby.
 // A soft falloff keeps the key continuous between adjacent shop windows.
 const key={angle:.67,power:0},fixtures=new Float32Array(14);
 let count=0,ambient=.67,strength=.29;
 function project(u,v,output){
  let axis=ambient*strength,weight=strength,power=0;
  for(let i=0;i<count;i+=2){
   const dx=u-fixtures[i],dy=v-fixtures[i+1];
   const fall=1-(dx*dx+dy*dy*1.7)/42000;
   if(fall<=0)continue;
   axis+=clamp(dx/86,-1,1)*fall*fall;weight+=fall*fall;
   power=Math.max(power,fall);
  }
  if(output)output.power=power;
  return axis/weight;
 }
 function shadows(u,v){
  const p=player;
  let depth=1,angle=project(u,v,key);
  const star=tide();
  if(star&&star.entity){
   const [mx,my]=pr(star.entity.x,star.entity.y);
   const fall=star.phase==='fall'?smooth(star.age/1.2):1;
   const k=(1-smooth(Math.hypot(u-mx,v-my)/310))*fall;
   angle+=(clamp((u-mx)/86,-1,1)-angle)*k;depth+=.43*k;
   key.power=Math.max(key.power,k);
  }
  ctx.save();ctx.globalCompositeOperation='source-over';
  key.angle=angle;
  const jump=p.z||0,x=u+jump*.29*angle,y=v+1+jump*.12;
  const fade=.44+.12*key.power-.27*clamp01(jump/52);
  if(!G.Q76Light?.cast?.(ctx,x,y,angle,depth,fade)){
   const id=charPose(active,Math.hypot(p.vx,p.vy)>9,p.ground,p.attack>0,over>0);
   shadow(assets[id],x,y,q444SpriteH(id)*depth,p.face,angle,fade);
  }
  for(const e of enemies){
   if(e.dead||e.meteor64||e.type==='fly'||e.type==='bat')continue;
   const [x,y]=pr(e.x,e.y);
   if(x<=-88||x>=VW+88||y<=-88||y>=VH+88)continue;
   shadow(G.Q67Art.art(e),x,y,e.infected64?59:G.Q59Size?.height(e)||46,e.qAI?-e.dir:e.dir||1,project(x,y),.35);
  }
  ctx.restore();
 }
 // Project warm light diagonally from the practicals. No postprocess on hazard marks.
 function deck(t){
  if(!valid())return;
  const [u,v]=pr(player.x,player.y),still=reduce(),calm=smooth(safe/1.4);
  if(still)t=0;
  ctx.save();ctx.imageSmoothingEnabled=true;
  const h=tide(),dawn=S.scene()===2;
  ctx.fillStyle=h?'#05082351':dawn?'#5528340b':'#05162826';ctx.fillRect(0,0,VW,VH);
  ctx.globalCompositeOperation='lighter';
  if(still)bursts.length=0;
  for(const o of bursts)[o.u,o.v]=pr(o.x,o.y,1);
  count=0;strength=dawn?1.4:.29;ambient=S.scene()===1?-.59:.67;
  for(const b of lamps){
   const [x,y]=pr(b.x+(b.shop?b.w*.48:24),b.y+b.d);
   if(x<-230||x>VW+230||y<-200||y>VH+170)continue;
   const col=stage?cyan:b.shop?b.seed%2?gold:'#f36148':gold;
   fixtures[count++]=x;fixtures[count++]=y+16;
   const gain=.82+.28*calm+.035*Math.sin(t*2+b.x);
   pool(x+16,y+40,165,91,col,.32*gain);pool(x+20,y+42,83,37,'#ffbc61',.23*gain);
   broken(x+8,y+6,150,col,.59*gain,t,b.seed|0,true);
  }
  // Breathing room at the entrance, independent of procedural building placement.
  const a=G.Q59Tap?.active?pr(521,427):pr(START.x+62,START.y-41);
  pool(a[0],a[1],243,145,stage?'#20bcb6':gold,.29+(still?0:.24*(1-smooth(age/4))));
  pool(u,v,133,78,over?chars[active].color:'#ffc878',over?.34:.16);
  pool(u,v+6,65,25,'#ffe19b',.17);
  if(over)broken(u,v+8,52,chars[active].color,.44,still?0:t,47,true);
  // One pair of matching chevrons when dash is usable again. No new HUD.
  if(!still&&age-ready<.31&&player.ground&&!(active===3&&G.Q72Duo?.hidden())){
   const f=(age-ready)/.31;
   ctx.save();ctx.translate(u,v+12);ctx.scale(player.face||1,1);
   ctx.globalAlpha*=Math.sin(Math.PI*f);ctx.lineWidth=2.2;
   ctx.strokeStyle='#fff2ba';ctx.beginPath();
   for(let j=0;j<2;j++){
    const left=-13+j*8+10*smooth(f);
    ctx.moveTo(left,-3);ctx.lineTo(left+6,0);ctx.lineTo(left,3);
   }
   ctx.stroke();ctx.restore();
  }
  if(active===4){
   // The lamp in Khang's hand casts a separate pool beside his boots.
   const x=u+(player.face||1)*(over?35:22),f=.94+.06*Math.cos(t*14);
   const fade=f/(1+Math.max(0,player.z||0)/45);
   pool(x,v+2,58,20,gold,.31*fade);
   broken(x,v+4,48,'#ffcf76',.68*fade,t,84,true);
  }
  for(const c of crystals)if(!c.got){
   const [x,y]=pr(c.x,c.y),tone=c.type==='blood'?'#fc415c':jade;
   pool(x,y,66,32,tone,.19);broken(x,y,52,tone,.45,t,6,true);
  }
  if(h){
   const [x,y]=pr(h.entity.x,h.entity.y);
   const q=h.phase==='fall'?smooth(h.age/1.2):1;
   pool(x,y,255,148,'#ff481b',.37*q);pool(x,y,114,48,gold,.42*q);
   broken(x,y,126,gold,.9*q,t,44,true);
  }
  if(safe){
   const [x,y]=pr(EXIT.x,EXIT.y);
   pool(x,y,144,63,jade,calm*.47);
   if(!still&&safe<2.8){
    for(let j=0;j<=12;j++){
     const p=j/12,gain=1-smooth((safe-.88*p-.86)/.95);
     const [a,b]=pr(player.x+(EXIT.x-player.x)*p,player.y+(EXIT.y-player.y)*p);
     pool(a,b,58,28,'#ffb358',gain*smooth((safe-p*.88)/.44)*.26);
    }
   }
  }
  wetTrail();shadows(u,v);
  if(!still&&!dawn){
   ctx.lineWidth=1;ctx.strokeStyle='#c7ebfc';
   const drops=stage?6:touch()?12:22;
   for(let j=0;j<drops;j++){
    const R=Q4.R,d=ripples[j],f=(t*.74+d.phase)%1;
    const p=pr(R.x0+d.x*(R.x1-R.x0),R.y0+d.y*(R.y1-R.y0));
    if(p[0]<-14||p[0]>VW+14||p[1]<-6||p[1]>VH+6)continue;
    ctx.globalAlpha=(1-f)*.23;ctx.beginPath();ctx.ellipse(...p,2+11*f,1+4*f,0,0,pi2);ctx.stroke();
   }
  }
  ctx.restore();
 }
 const lamp=Q4_DRAW.lamp;
 Q4_DRAW.lamp=function(b,t){
  lamp(b,t);if(!valid())return;
  const [x,y]=pr(b.x+21,b.y+4,b.h<100?62:b.h-2);
  amber(x,y,t,b);
 };
 // Far roofs are graded independently of the actors and combat plane.
 const horizon=S.horizon;
 S.horizon=function(t){
  const ok=horizon(t);
  if(!ok||!valid()||stage)return ok;
  const y0=pr(ixCam,Q4.R.y0)[1];
  if(y0<5)return ok;
  const h=Math.min(VH*.46,y0+50),dusk=S.scene()===2;
  ctx.save();
  const haze=ctx.createLinearGradient(0,0,0,h);
  haze.addColorStop(0,dusk?'#ffb57922':'#1723421a');
  haze.addColorStop(.68,dusk?'#eeb28644':'#52899c43');
  haze.addColorStop(1,'#15455800');
  ctx.fillStyle=haze;ctx.fillRect(0,0,VW,h);
  if(VH>VW&&h>VH*.22){
   // Utility wires and pairs of porch bulbs high over Tôn Đản.
   const sway=reduce()?0:Math.sin(t*.85)*1.8,base=h*.53;
   ctx.lineWidth=1.55;ctx.strokeStyle='#0d1425ae';
   for(let j=0;j<2;j++){
    const d=j*8;ctx.beginPath();ctx.moveTo(-1,base-d);
    ctx.quadraticCurveTo(VW*.5,base+57+sway-1.8*d,VW+1,base-41+d);ctx.stroke();
   }
   for(let n=0;n<9;n++){
    const q=(n+.4)/9,x=q*VW,y=base+2*q*(1-q)*(57+sway)-41*q*q;
    const lit=hash(n,22)>.51||safe>(.13*n+.15);
    ctx.fillStyle=lit?'#ffd896':'#221f26';ctx.fillRect(x-1.5,y,3,5);
    if(lit)pool(x,y+4,18,17,gold,.48);
   }
  }
  ctx.restore();return ok;
 };
 // Keep edges atmospheric without blurring the interactive plane or painting over the HUD.
 const weather=S.weather;
 S.weather=function(t){
  weather(t);if(!valid())return;
  const still=reduce(),r=tide(),calm=smooth(safe/1.1),dawn=S.scene()===2;
  if(still)t=0;
  const [u,v]=pr(player.x,player.y);
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.globalCompositeOperation='lighter';
  const wash=stage?cyan:dawn?'#ffd896':'#ff9138';
  const shift=still?0:Math.sin(t*.34+Q4.idx)*17;
  pool(u-35,v-56,112,133,wash,.088);
  const [sx,sy]=G.Q59Tap?.active?pr(430,380,109):pr(START.x-36,START.y-120,130);
  if(!r){
   pool(sx,sy,288,247,wash,dawn?.21:.14);
   beam(sx,sy,242,103,wash,dawn?.34:.19);
  }else{
   const [x,y]=pr(r.entity.x,r.entity.y);
   pool(x,y-53,176,125,'#ff5319',.17);
   pool(x,y-51,128,1.7,'#ffb749',.54);
  }
  // After the last blow the residents light their windows, from west to east.
  if(safe)for(const b of buildings){
   if(!b.shop&&b.kind!=='house')continue;
   const [x,y]=pr(b.x+b.w*.48,b.y+b.d,47);
   const m=still?1:smooth((safe-(b.x-Q4.R.x0)/880)/.52);
   pool(x,y,86,101,gold,m*.28);pool(x,y,52,25,'#ffcd83',m*.27);
  }
  if(!still)for(let j=0;j<(touch()?12:VW<600?14:26);j++){
   const d=dust[j],f=d.f,x=((d.x*VW+Math.sin(j+t*.35)*14-ixCam*.18+VW*3)%VW),
    y=(d.y*VH-t*(5+8*f)-iyCam*.19+VH*50)%VH;
   if(Math.abs(u-x)<55&&Math.abs(v-39-y)<62)continue;
   ctx.fillStyle=j%3?'#ffe7a8':'#a5f9ff';ctx.globalAlpha=(.2+.14*Math.sin(j+2*t))*(1+.6*calm);
   ctx.beginPath();ctx.arc(x,y,.58+f*1.2,0,pi2);ctx.fill();
  }
  ctx.globalAlpha=1;
  if(VH>VW){
   // Out-of-focus lamps reflected in the canal on tall screens.
   const near=pr(ixCam,Q4.R.y1)[1]+42;
   if(near<VH-80){
    for(let j=0;j<3;j++){
     const x=VW*(.15+.34*j)+shift, y=near+64+hash(j,5)*98;
     const col=j===1?gold:cyan;
     pool(x,y,71,192,col,.14);broken(x,y-62,158,col,.51,t,9*j+2);
    }
   }
  }
  pool(VW*.79+shift,0,246,123,cyan,dawn?.045:.11);
  pool(0,VH,.32*VW,.31*VH,'#ff8348',.12);
  ctx.restore();
 };
 G.Q67Street={deck,key,get safe(){return safe}};
})();

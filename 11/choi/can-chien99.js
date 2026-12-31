/* 10.22 • Normal field projection and uninterrupted controls for every boss.
   Underground streets without bosses retain their low camera. */
(()=>{
 'use strict';
 const G=globalThis;
 if(G.QClose99)return;
 const baseDraw=draw, toScreen=u4W2S, fromScreen=u4S2W;
 const {min,max,abs,exp,sin,floor}=Math, det=IX*IX+IY*IY;
 const along=(x,y)=>IX*x+IY*y;
 let last=null, painting=null, shade=null, rest=0;
 const heard=new WeakSet();
 function foe(){
  if(boss&&!boss.dead)return boss;
  const m=G.Q64Meteor;
  if(m?.active)return m.state.entity;
  return enemies.find(e=>e.dem!=null&&!e.dead&&!e.lwSpawn)||null;
 }
 function scene(){
  if(G.Q33Diban?.talking)return null; // cảnh thoại tự cầm máy quay
  const s=Q4.spec;
  if(!s||!player||!ldAccepted||ldRewarded||G.Q444StreetHub?.active||
     !['play','dying','pause','perk','clue99'].includes(mode))return null;
  if(s.boss||s.arena999||s.gate22||foe()||G.Q30Scene?.focus)return 'wide';
  if(s.practice||G.Q59Tap?.active)return null;
  return /^(?:ong|nap|bai_randen_[01]|bai_thanchet_[0134])$/.test(s.theme)?'pipe':null;
 }
 // Limit the camera by both fighters' safe regions, with priority to the hero.
 function framePair(pos,heroLo,heroHi,foeLo,foeHi){
  return clamp(clamp(pos,foeLo,foeHi),heroLo,heroHi);
 }
 function camera(kind,t){
  const R=Q4.R,port=U4V.port,reduced=!!G.Q4J?.state?.reduce;
  const previous=last?.room===R&&last.hero===player&&last.kind===kind&&last.w===VW&&last.h===VH?last:null;
  if(previous&&mode==='clue99')return previous;
  const dt=previous?clamp(t-previous.t,0,.1):0;
  const cx=(R.x0+R.x1)/2,cy=(R.y0+R.y1)/2;
  const row=along(cx,cy),lane=depth(cx,cy),u=along(player.x,player.y),v=depth(player.x,player.y);
  // A burrowed boss is nowhere to be seen: stay with the hero until it surfaces.
 const wide=kind==='wide',target=wide?foe():null,enemy=target?.hide&&!target.ar?null:target;
  if(enemy&&enemy===boss&&enemy.awake&&enemy.dem==null&&!heard.has(enemy)){
   heard.add(enemy);G.Q59Sound?.play('boss',active,{stage:Q4.idx});
  }
  const du=enemy?along(enemy.x,enemy.y)-u:0,dv=enemy?depth(enemy.x,enemy.y)-v:0;
  const tilt=wide?ID:port?.32:.29;
  const close=port?1.34:clamp(VH/399,1.18,1.83);
  const large=enemy?.longMach444==='long-mach',bossHeight=large?330:enemy?.ar?96:enemy?.meteor64?112:148;
  const fitX=VW*.87/(abs(du)*IZOOM+(large?enemy.width444*.68+116:168));
  const fitY=VH*(port?.5:U4.touch?.645:.71)/(abs(dv)*tilt*IZOOM+(dv<0?bossHeight:92)+12);
  // 11.3: stay close enough to read the hero. Pull back quickly when the
  // boss runs off, then drift in again once both are near each other.
  const nominal=large?(port?.58:.95):port?1.04:U4.touch?1.2:1.15,minimum=large?(port?.29:.43):port?.68:U4.touch?.86:.86;
  let zoom=wide?clamp(min(nominal,fitX,fitY),minimum,nominal):reduced?min(close,port?1.17:1.34):close;
  if(wide&&reduced&&!large)zoom=port?.88:U4.touch?.94:.94;
  if(wide&&previous&&!reduced){
   const gap=zoom-previous.base.zoom;
   if(gap<-.012)zoom=previous.base.zoom+gap*(1-exp(-dt*5.5)),rest=0;
   else if(gap<0)zoom=previous.base.zoom;
   else{
    rest=gap>.035||rest>.7?rest+dt:0;
    zoom=previous.base.zoom+(rest>.7?gap*(1-exp(-dt*1.7)):0);
   }
  }
  const ay=wide?(port?.455:U4.touch?.555:.59):port?.49:U4.touch?.63:.685;
  const scale=IZOOM*zoom,half=VW/scale,high=VH/(scale*tilt);
  const span=(IX*(R.x1-R.x0)+IY*(R.y1-R.y0))*.5;
  const limit=max(0,span-half*(wide?.39:.29));
  let x=clamp(u+clamp(.5*du,-half*.347,half*.347),row-limit,row+limit);
  let y=lane+(v+.5*dv-lane)*(port?.49:wide?.62:.73);
  if(previous&&!reduced){
   const ease=1-exp(-dt*8);
   x=previous.base.row+(x-previous.base.row)*ease;
   y=previous.base.lane+(y-previous.base.lane)*ease;
  }
  if(wide){
   const a=half*.39,b=large?max(10,half*.5-enemy.width444*.46):half*.5-min(113,half*.16);
   const floorHero=port?.64:U4.touch?.775:.84;
   const floorFoe=port?.71:U4.touch?.83:.91;
   const ceiling=port?.18:U4.touch?.14:.11;
   const head=ceiling+(82+(player.z||0)*IZ)*zoom/VH;
   const top=ceiling+(bossHeight+4)*zoom/VH;
   x=framePair(x,u-a,u+a,u+du-b,u+du+b);
   y=framePair(y,v-(floorHero-ay)*high,v+(ay-head)*high,
    v+dv-(floorFoe-ay)*high,v+dv+(ay-top)*high);
  }else{
   x=clamp(x,u-half*.355,u+half*.355);
   y=clamp(y,v-high*.116,v+high*.141);
  }
  // Arrival close-up: travel to the target itself. Enlarging the finished frame
 // showed bare street whenever it stood outside the hero's view.
 const base={row:x,lane:y,zoom},shot=G.Q30Scene?.focus;
 if(shot){
  const near=min(shot.zoom,VH*.5/max(60,shot.h)),z=zoom+(near-zoom)*shot.k,q=z*IZOOM;
  x+=(along(shot.x,shot.y)-x)*shot.k;
  y+=(depth(shot.x,shot.y)-((.46-ay)*VH/q+shot.z*IZ)/tilt-y)*shot.k;zoom=z;
 }
 return {kind,base,tree:false,arena:false,room:R,hero:player,w:VW,h:VH,t,zoom,tilt,ay,row:x,lane:y,scroll:x-row,
   x:(IX*x-IY*y)/det,y:(IY*x+IX*y)/det,reduced};
 }
 // Use the exact last displayed camera for touch input between physics ticks.
 // The DOM overlay and navigation arrows use this path even during draw().
 function shown(){
  return painting||(last&&last.room===Q4.R&&last.hero===player&&last.w===VW&&last.h===VH&&scene()===last.kind?last:null);
 }
 u4W2S=function(x,y,z=0){
  const f=shown();
  if(!f)return toScreen.apply(this,arguments);
  const box=u4CanvasBox();
  if(!box)return [0,0];
  const k=f.zoom*IZOOM;
  return [box.ox+box.s*(f.w*.5+(along(x,y)-f.row)*k),
          box.oy+box.s*(f.h*f.ay+((depth(x,y)-f.lane)*f.tilt-z*IZ)*k)];
 };
 u4S2W=function(x,y){
  const f=shown();
  if(!f)return fromScreen.apply(this,arguments);
  const b=u4CanvasBox();
  if(!b)return null;
  const k=IZOOM*f.zoom;
  const a=((x-b.ox)/b.s-f.w*.5)/k,d=((y-b.oy)/b.s-f.h*f.ay)/(k*f.tilt);
  return {x:f.x+(IX*a-IY*d)/det,y:f.y+(IY*a+IX*d)/det};
 };
 // A boss outside the frame leaves an arrow on the nearest edge.
 function pointer(f,t){
  const e=f.kind==='wide'&&mode==='play'&&foe();
  if(!e||e.hide||G.Q30Scene?.active)return;
  const k=f.zoom*IZOOM,x=f.w*.5+(along(e.x,e.y)-f.row)*k,y=f.h*f.ay+(depth(e.x,e.y)-f.lane)*f.tilt*k-52*f.zoom;
  if(x>-24&&x<f.w+24&&y>-24&&y<f.h+24)return;
  const cx=clamp(x,30,f.w-30),cy=clamp(y,f.h*.2,f.h*.62),a=Math.atan2(y-cy,x-cx),b=f.reduced?0:3*sin(t*7);
  ctx.save();ctx.translate(cx+Math.cos(a)*b,cy+sin(a)*b);ctx.rotate(a);
  ctx.beginPath();ctx.moveTo(17,0);ctx.lineTo(-10,-14);ctx.lineTo(-4,0);ctx.lineTo(-10,14);ctx.closePath();
  ctx.lineJoin='round';ctx.lineWidth=6;ctx.strokeStyle='#180806';ctx.stroke();ctx.fillStyle='#ff5a3c';ctx.fill();ctx.restore();
 }
 draw=function(t){
  G.Q1393Danger?.begin();
  const kind=scene();
  if(!kind){last=null;return baseDraw.apply(this,arguments)}
  const f=camera(kind,t),cx=ixCam,cy=iyCam,tilt=ID,ay=U4V.ay;
  u4CanvasBox(); // Cache layout before switching to logical world pixels.
  ctx.save();
  try{
   painting=f;
   VW=f.w/f.zoom;VH=f.h/f.zoom;
   ixCam=f.x;iyCam=f.y;ID=f.tilt;U4V.ay=f.ay;
   ctx.scale(f.zoom,f.zoom);
   const out=baseDraw.apply(this,arguments);
   last=f;
   return out;
  }finally{
   ctx.restore();
   VW=f.w;VH=f.h;ixCam=cx;iyCam=cy;ID=tilt;U4V.ay=ay;painting=null;
   try{pointer(f,t)}catch{}
  }
 };

 function flood(f,t,line){
  const img=G.QDoArt?.tree;
  const tree=f.tree&&img?.width&&img?.height&&img.complete!==false;
  ctx.fillStyle='#071722';ctx.fillRect(0,0,VW,VH);
  if(tree){
   // Keep the submerged church and the roots in frame for narrow screens.
   const h=max((VW+50)*img.height/img.width,line/.655),w=h*img.width/img.height;
   const x=clamp(VW*.45-w*.405-f.scroll*.15,VW-w,0),y=line-h*.655;
   ctx.drawImage(img,x,y,w,h);
   if(!f.reduced){
    for(let j=0;j<38;j++){
     const v=.554+hash(j,49)*.102;
     ctx.drawImage(img,0,v*img.height,img.width,3,x+sin(t*1.3+j)*2,y+v*h,w,2);
    }
   }
   const wash=ctx.createLinearGradient(0,0,0,line);
   wash.addColorStop(0,f.kind==='reaper'?'#180a2b6b':'#140d2538');
   wash.addColorStop(1,'#08213924');
   ctx.fillStyle=wash;ctx.fillRect(0,0,VW,line);
  }else if(G.drawFloodTunnel){
   // A portrait screen has much more space above the action. Keep the
   // sluice at a believable scale, extending the ceiling behind the HUD.
   const h=min(line,max(255,VW*.58)),roof=line-h;
   if(roof>0){
    ctx.fillStyle='#090e17';ctx.fillRect(0,0,VW,roof+1);
    const shift=(f.scroll*.39%198+198)%198;
    for(let x=-shift;x<VW;x+=198){
     ctx.fillStyle='#161e27';ctx.fillRect(x,0,13,roof);
     ctx.fillStyle='#314049';ctx.fillRect(x+3,0,2,roof);
     ctx.fillStyle='#06080e';ctx.fillRect(x+13,0,6,roof);
    }
    for(let y=roof-38;y>-33;y-=62){
     ctx.fillStyle='#03070c';ctx.fillRect(0,y,VW,32);
     ctx.fillStyle='#272935';ctx.fillRect(0,y+3,VW,17);
     ctx.fillStyle='#3c3940';ctx.fillRect(0,y+5,VW,3);
    }
   }
   ctx.save();ctx.translate(0,roof);
   G.drawFloodTunnel(ctx,VW,VH,t,f.scroll,h,f.reduced);
   ctx.restore();
   if(roof>0){
    const cover=ctx.createLinearGradient(0,roof-45,0,roof+42);
    cover.addColorStop(0,'#05091200');cover.addColorStop(.51,'#050912');
    cover.addColorStop(1,'#05091200');
    ctx.fillStyle=cover;ctx.fillRect(0,roof-45,VW,87);
   }
  }
  const water=ctx.createLinearGradient(0,line,0,VH);
  water.addColorStop(0,tree?'#06312d46':'#093840');
  water.addColorStop(.38,'#071c26ed');water.addColorStop(1,'#010716');
  ctx.fillStyle=water;ctx.fillRect(0,line-1,VW,VH-line+1);
  for(let j=0;j<100;j++){
   const px=hash(j,41),py=hash(j,39),s=py*py;
   const x=(px*VW*1.21-f.scroll*.5+VW*2.42)%(VW*1.21)-VW*.1;
   const y=line+s*(VH-line);
   ctx.fillStyle=j%5?'#50b8a743':'#ff955036';
   ctx.fillRect(floor(x+sin(t+25*px)*4),floor(y),3+px*(7+19*s),1);
  }
 }
 function perimeter(w,d,wood){
  for(let i=0;i<2;i++){
   const x=i?w-13:0;
   ctx.fillStyle='#081822';ctx.fillRect(x,0,13,d);
   ctx.fillStyle=wood?'#32544e':'#475258';ctx.fillRect(x+2,0,9,d);
   ctx.fillStyle=wood?'#97c2ab':'#94a3a8';ctx.fillRect(x+2,0,1.5,d);
   for(let y=2;y<d-33;y+=68){
    ctx.fillStyle='#071820';ctx.fillRect(x,y,13,6);
    ctx.fillStyle=wood?'#d4c599':'#f4be72';ctx.fillRect(x+5,y+11,5,16);
    ctx.fillStyle=wood?'#53e4c975':'#f4be72a6';ctx.fillRect(i?x-4:x+13,y+10,3,21);
   }
   if(wood){
    const y=i?d-12:7;
    ctx.fillStyle='#132828';ctx.fillRect(0,y,w,8);
    ctx.fillStyle='#64b49e';ctx.fillRect(0,y+6,w,3);
    for(let a=24;a<w-50;a+=106)ctx.fillRect(a,y+1,36,3);
   }
   // Four low corner cleats sit inside the actual movement limits.
   for(const end of [0,d-23]){
    ctx.fillStyle='#18252f';ctx.fillRect(x-2,end,17,23);
    ctx.fillStyle=wood?'#a8e7cf':'#feb353';ctx.fillRect(x-2,end,17,5);
    ctx.fillStyle='#928773';ctx.fillRect(x+3,end+9,6,8);
   }
  }
 }
 function platform(f,t){
  const R=f.room,w=R.x1-R.x0,d=R.y1-R.y0,wood=f.tree,top=pr(R.x0,R.y0);
  const atlas=G.QStreet99?.floor?.(wood?2:0);
  // Affine the same wet stone / pier texture used in Vào phố onto this
  // room's four projected corners. All seams stay fixed during a pan.
  ctx.save();
  ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,...top);
  if(atlas)ctx.drawImage(atlas,atlas.width*.26,(atlas.height-d/2)/2,w/2,d/2,-1,-1,w+2,d+2);
  else{ctx.fillStyle=wood?'#203331':'#1f3139';ctx.fillRect(0,0,w,d)}
  const depthTint=ctx.createLinearGradient(0,0,0,d);
  depthTint.addColorStop(0,'#021827a3');
  depthTint.addColorStop(.38,wood?'#10404723':'#16485428');
  depthTint.addColorStop(.79,'#11092218');depthTint.addColorStop(1,'#03071997');
  ctx.fillStyle=depthTint;ctx.fillRect(0,0,w,d);
  if(!wood){
   // Recessed storm drain and the painted service line at its edges.
   for(const y of [13,d-40]){
    ctx.fillStyle='#071319';ctx.fillRect(0,y,w,23);
    ctx.fillStyle='#62808a';ctx.fillRect(0,y+22,w,2);
    ctx.fillStyle='#36505a';
    for(let i=2;i<w-4;i+=8)ctx.fillRect(i,y,4,21);
    ctx.fillStyle='#ffbc5c9c';
    for(let i=12;i<w-31;i+=72)ctx.fillRect(i,y===13?40:d-49,31,5);
   }
  }
  ctx.fillStyle=wood?'#5db7a8':'#7daaaa';ctx.fillRect(0,0,w,3);
  ctx.fillStyle='#080f17';ctx.fillRect(0,4,w,9);
  for(let i=6;i<w-4;i+=86){
   ctx.fillStyle='#bf8454';ctx.fillRect(i,5,3,6);
   ctx.fillStyle='#afdfca66';ctx.fillRect(i+4,4,23,1.5);
  }
  if(f.arena)perimeter(w,d,wood);
  ctx.restore();
  if(f.arena)side(R.x0,R.y0,-19,d,19,'#13242f','#08121c');
  // The lower fascia and its bolts sell depth without occluding feet.
  front(R.x0,R.y1,-19,w,19,wood?'#161922':'#12232e','#030817');
  front(R.x0,R.y1,-4,w,2,wood?'#649e93':'#3d676e');
  for(let i=0;i<w-5;i+=74){
   front(R.x0+i,R.y1,-19,4,19,'#090d13');
   front(R.x0+i+4,R.y1,-10,3,3,'#a47754');
   if(i%222===0&&i+22<w){
    const [x,y]=pr(R.x0+i+15,R.y1,-12);
    if(x<-52||x>VW+52||y>VH)continue;
    const hot=wood||i%444!==0;
    light(x,y,29,hot?'#ff813b58':'#62e2ef58');
    ctx.fillStyle=hot?'#ffbd78':'#a3e9eb';ctx.fillRect(x-5,y-1,10,2);
    // Short, broken reflections anchored to each lamp on the front edge.
    for(let j=0;j<24;j++){
     const n=hash(i,j),u=j/24;
     ctx.fillStyle=hot?'#ff9645':'#74e6e9';ctx.globalAlpha=(1-u)*.38;
     ctx.fillRect(x+sin(t*1.5+j*.9+i)*4+(n-.5)*u*50-5,y+10+u*63,3+14*n,1+n);
    }
    ctx.globalAlpha=1;
   }
  }
  for(const b of buildings)if(b.solid!==false)ground(b.x-3,b.y-3,b.w+6,b.d+6,'#04091c68');
  if(!f.reduced)for(let j=0;j<21;j++){
   const x=R.x0+hash(53,j)*w,y=R.y0+hash(85,j)*d;
   if(!inView(x,y,30))continue;
   const a=(hash(34,j)+t*(.45+hash(j,77)*.3))%1,p=pr(x,y);
   ctx.beginPath();ctx.ellipse(...p,a*15,a*15*ID,0,0,Math.PI*2);
   ctx.strokeStyle='rgba(174,239,244,'+(.34*(1-a))+')';ctx.lineWidth=.8;ctx.stroke();
  }
 }
 function paintGround(t){
  const f=painting;
  if(!f||f.kind==='wide')return false;
  const R=f.room,low=pr(R.x0,R.y0)[1];
  // Separate vertical parallax from apparent focal length. Walking toward
  // a wall must not zoom the church or the distant drain in and out.
  const rear=VH*f.ay+(IY*(R.x1-R.x0)-IX*(R.y1-R.y0))*.5*ID*IZOOM;
  f.rear=pr(R.x1,R.y0)[1];
  t=f.reduced?0:t;
  ctx.save();
  try{
   ctx.imageSmoothingEnabled=false;
   flood(f,t,clamp(rear+.21*(low-rear)+4,VH*.26,VH*.79));
   platform(f,t);
  }finally{ctx.restore()}
  return true;
 }

 // Keep the original 90% blind zone on the playable floor. Fade just the
 // sky part of that mask so the silhouette of the tree survives the blackout.
 function dark(q,r0,r1){
  if(!painting||painting.rear==null)return false;
  if(!shade){
   const cv=document.createElement('canvas');
   cv.width=512;cv.height=320;shade=cv.getContext('2d');
  }
  const c=shade;
  c.setTransform(c.canvas.width/VW,0,0,c.canvas.height/VH,0,0);
  const g=c.createRadialGradient(...q,r0,...q,r1);
  g.addColorStop(0,'#02020400');g.addColorStop(1,'rgba(2,2,4,.9)');
  c.globalCompositeOperation='copy';c.fillStyle=g;c.fillRect(0,0,VW,VH);
  const mask=c.createLinearGradient(0,painting.rear-100,0,painting.rear);
  mask.addColorStop(0,'#0003');mask.addColorStop(1,'#000');
  c.globalCompositeOperation='destination-in';c.fillStyle=mask;c.fillRect(0,0,VW,VH);
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(c.canvas,0,0,VW,VH);ctx.restore();
  return true;
 }
 G.QClose99=Object.freeze({ground:paintGround,dark,get active(){return painting?.kind==='pipe'},get scale(){return shown()?.zoom||1},get kind(){return shown()?.kind||null}});
})();

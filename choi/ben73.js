// Bến Tôn Đản · décors only. Same camera, contact plane and world coordinates.
// The material work is confined to wetQuay444's cached room plate.
(()=>{
 'use strict';
 const G=globalThis,S=G.Q4Street,sg=G.Q4SG;
 if(!S||!sg)return;
 const sheet='assets/ben73.webp',tiles='assets/mat73.webp',shops='assets/tiem73.webp';
 const material=()=>sg.img(tiles);
 const media=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const still=()=>G.Q4J?.state?.reduce||media?.matches;
 const valid=()=>player&&Q4.spec&&(ldAccepted||G.Q59Tap?.active)&&!G.Q444StreetHub?.active;
 const finish=()=>G.Q67Street?.safe||0;
 const sat=n=>Math.max(0,Math.min(1,n));
 const twoPi=2*Math.PI;
 // No image decoding in the first menu frame is needed for game input.
 sg.img(sheet);material();sg.img(shops);
 const bays={garage:[4,4],kitchen:[324,4],home:[4,324],shutter:[324,324]};
 function storefront(x,y,w,h,kind,z=0){
  const image=sg.img(shops);
  if(!image||w<40||h<40)return;
  const [u,v]=bays[kind],[a,b]=pr(x,y,z+h);
  if(a>VW||a+w<0||b-.19*w>VH||b+h<0)return;
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.transform(IX*IZOOM,-IY*ID*IZOOM,0,IZ*IZOOM,a,b);
  // Alternate the lit side, depth and colour of neighbouring shop bays.
  const k=Math.floor(hash(x,y)*4);
  if(k%2){ctx.translate(w,0);ctx.scale(-1,1)}
  const inset=kind==='kitchen'?(k>>1)*40:0;
  ctx.drawImage(image,u+inset,v,312-2*inset,312,0,0,w,h);
  ctx.fillStyle=kind==='home'?'#121b3357':k<2?'#16152a22':'#05394b45';
  ctx.fillRect(0,0,w,h);
  ctx.restore();
 }
 const surfaces={
  river:[390,390,360,210,.5],street:[6,6,400,404,.40],stone:[390,6,179,179,.51]
 };
 function surface(c,im,kind,x,y,w,h){
  if(w<=0||h<=0)return;
  const [u,v,a,b,alpha]=surfaces[kind];
  // Mirror the four edges rather than stretching a texture across an entire district.
  c.save();c.globalAlpha=alpha;
  c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);
  for(let j=0;j*b<h;j++)for(let i=0;i*a<w;i++){
   c.save();c.translate((i+i%2)*a,(j+j%2)*b);c.scale(i%2?-1:1,j%2?-1:1);
   c.drawImage(im,u,v,372,372,-.5,-.5,a+1,b+1);c.restore();
  }
  c.restore();
 }
 // Project the corrugations with the same two basis vectors as the 3D roof.
 // Only large, closed shells qualify, never railings, walkable tiles or signs.
 const box=box3;
 box3=function(x,y,z,w,d,h,face,wall,lid){
  box(x,y,z,w,d,h,face,wall,lid);
  if(z===0&&w>=76&&d>=32&&h>=52&&Q4.R&&y>=Q4.R.y0-8)G.Q802Quay?.masonry(x,y,w,d,h);
  if(z!==0||w<77||d<33||h<87||!Q4.R||y<Q4.R.y0-8)return;
  const image=material();
  if(!image)return;
  const [a,b]=pr(x,y,h);
  if(a>VW+8||a+(w+d)*1.1<0||b-w*.19>VH||b+d*.65<0)return;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=.76;
  ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,a,b);
  ctx.drawImage(image,6,391,370,368,1,1,w-2,d-2);
  ctx.fillStyle='#100c2082';ctx.fillRect(1,d-6,w-2,5);
  ctx.fillStyle='#ffdc967d';ctx.fillRect(1,1,w-2,1.6);ctx.fillRect(1,1,1.8,d-2);
  ctx.restore();
 };
 // Soft light stamps. No filter(), buffer reads or full-frame blur during combat.
 const lights=new Map();
 function lightAt(x,y,w,h,tone,alpha){
  if(alpha<=0||x+w<0||y+h<0||x-w>VW||y-h>VH)return;
  let img=lights.get(tone);
  if(!img){
   img=document.createElement('canvas');img.width=img.height=96;
   const c=img.getContext('2d'),grad=c.createRadialGradient(48,48,0,48,48,48);
   grad.addColorStop(0,tone);grad.addColorStop(.46,tone+'77');grad.addColorStop(1,tone+'00');
   c.fillStyle=grad;c.fillRect(0,0,96,96);lights.set(tone,img);
  }
  const prev=ctx.globalAlpha;ctx.globalAlpha*=sat(alpha);
  const smooth=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;
  ctx.drawImage(img,x-w,y-h,w*2,h*2);ctx.globalAlpha=prev;ctx.imageSmoothingEnabled=smooth;
 }
 // Only the four individual cutouts have a soft near or distant version.
 const crops=[[0,1,377,354],[391,78,376,205],[43,362,320,399],[382,366,383,392]];
 const soft=[];
 function prop(atlas,k,x,y,w,h,flip=false,blur=false){
  const [sx,sy,sw,sh]=crops[k];
  if(blur&&!soft[k]){
   const cv=soft[k]=document.createElement('canvas');
   cv.width=84;cv.height=Math.round(84*sh/sw);
   const c=cv.getContext('2d');c.imageSmoothingEnabled=true;
   c.drawImage(atlas,sx,sy,sw,sh,0,0,cv.width,cv.height);
  }
  ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);
  if(blur){ctx.imageSmoothingEnabled=true;ctx.drawImage(soft[k],-w*.5,-h,w,h)}
  else ctx.drawImage(atlas,sx,sy,sw,sh,-w*.5,-h,w,h);
  ctx.restore();
 }
 function ferry(im,t,stillFrame){
  const r=Q4.R,[a,b]=pr(r.x0,r.y0),[x1,y1]=pr(r.x0,r.y1);
  // Keep the boat and all its ripples outside the playable retaining wall.
  if(x1<35)return;
  const route=stillFrame ? .47 : .43+.12*Math.sin(t*.089+Q4.idx);
  const x=a+(x1-a)*route-122,y=b+(y1-b)*route+23+1.7*Math.sin(t*1.7);
  if(x<-110||y<-75||y>VH+104)return;
  ctx.save();ctx.translate(x,y);
  ctx.fillStyle='#08152494';ctx.beginPath();ctx.ellipse(-12,-4,70,8,-.14,0,twoPi);ctx.fill();
  for(let i=0;i<15;i++){
   const d=Math.sin(t*2+i*3.2)*i*.43;
   ctx.globalAlpha=.60*(1-i/15);
   ctx.drawImage(im,391,262-i*10,376,10,-84+d,-7+i*3.7,169,4);
  }
  ctx.globalAlpha=1;
  prop(im,1,0,7,176,96);
  G.Q802Quay?.bow(t);
  for(const k of [-64,31]){
   lightAt(k,-54,28,26,'#ffbe46',.56);lightAt(k,22,12,41,'#ff9927',.4);
   for(let j=0;j<9;j++){
    ctx.fillStyle=j%3?'#ffd1758a':'#fff7b596';
    ctx.fillRect(k-6+Math.sin(t*2.7+j*9.1)*(2+j*.51),6+j*4,5+hash(k,j)*9,1.4);
   }
  }
  ctx.strokeStyle='#ffcda673';ctx.lineWidth=1.3;
  for(let j=0;j<3;j++){
   const f=(t*.29+j/3)%1;ctx.globalAlpha=1-f;
   ctx.beginPath();ctx.ellipse(0,2,76+40*f,5+12*f,-.05,0,Math.PI*.91);ctx.stroke();
  }
  ctx.restore();
 }
 // A moving patch of sun on the quay. Storm drains have slatted light instead.
 function slats(x,y,t,drain){
  if(x<-265||x>VW+150||y<-185||y>VH+160)return;
  const shift=Math.sin(t*.58)*6;
  ctx.save();ctx.translate(x+shift,y);
  ctx.transform(1,-.17,.61,1,0,0);
  ctx.fillStyle=drain?'#7dfff72a':'#ffe79022';
  for(let i=0;i<6;i++)ctx.fillRect(i*18,-49,11,91);
  ctx.restore();
  lightAt(x+43,y-6,156,103,drain?'#64ffd9':'#ffd584',.19);
 }
 function shore(t){
  if(!valid())return;
  const im=sg.img(sheet),scene=S.scene(),freeze=still(),r=Q4.R;
  if(freeze)t=0;
  ctx.save();ctx.imageSmoothingEnabled=true;
  if(im&&scene!==1&&!['lo81','mai81'].includes(Q4.spec?.theme))ferry(im,t,freeze);
  if(scene===1||scene===2){
   for(let x=r.x0+278;x<r.x1;x+=530){
    const p=pr(x,r.y0+(r.y1-r.y0)*.34);
    slats(p[0],p[1],t,scene===1);
   }
  }
  if(!freeze&&scene!==1){
   // A dash lifts loose colour from the street, then the petals settle again.
   const [u,v]=pr(player.x,player.y),dash=player.dash>0;
   for(let j=0;j<26;j++){
    const [x,y]=pr(r.x0+hash(j,60)*(r.x1-r.x0),r.y0+hash(j,101)*(r.y1-r.y0));
    if(x<-60||x>VW+40||y<-30||y>VH+60)continue;
    const dist=Math.hypot(x-u,y-v),lift=sat(1-dist/110)*(dash?1:.55*sat(Math.hypot(player.vx,player.vy)/190));
    const a=Math.sin(j+t*1.2);
    ctx.fillStyle=j%3?'#ff8d727a':'#ffdf91a8';
    ctx.beginPath();ctx.ellipse(x+a*3+(x-u)*lift*.4,y-lift*(20+9*a),3,1.3,j+.3*a+lift*3,0,twoPi);ctx.fill();
   }
  }
  ctx.restore();
 }
 // Static sky colour + vignette share one precomposed stamp. The only
 // invalidations are a phone rotation or entering a different light zone.
 let lens,day,width,height;
 function grade(){
  const dawn=S.scene()===2;
  if(!lens||day!==dawn||width!==VW||height!==VH){
   lens=document.createElement('canvas');lens.width=Math.ceil(VW/3);lens.height=Math.ceil(VH/3);
   const c=lens.getContext('2d');
   if(!c||c===ctx||!c.createRadialGradient){lens=null;return false}
   width=VW;height=VH;day=dawn;
   c.scale(lens.width/width,lens.height/height);
   if(day){
    const sun=c.createLinearGradient(0,0,width*.58,height*.63);
    sun.addColorStop(0,'#ffb46f41');sun.addColorStop(1,'#ffb46f00');
    c.fillStyle=sun;c.fillRect(0,0,width,height);
   }
   // Keep the upper street and the reflection under it readable on tall phones.
   if(height>width)c.scale(1,height/width);
   const cy=height>width?width*.46:height*.55;
   const v=c.createRadialGradient(width*.5,cy,Math.min(145,width*.23),width*.5,cy,width*.65);
   v.addColorStop(0,'transparent');v.addColorStop(1,height>width?'#02040d72':'#02040d82');
   c.fillStyle=v;c.fillRect(0,0,width,Math.min(height,width));
  }
  const smooth=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;
  ctx.drawImage(lens,0,0,VW,VH);ctx.imageSmoothingEnabled=smooth;return true;
 }
 G.Q73Quay={surface,material,shore,storefront,grade};
 // Haze and greenery are drawn under the ground plate. The ramp and the
 // cast from the old grid disappear together at the first row of shops.
 const horizon=S.horizon;
 S.horizon=function(t){
  const ok=horizon(t);
  if(!ok||!valid())return ok;
  const im=sg.img(sheet),r=Q4.R,kind=S.scene(),dawn=kind===2;
  const [x,y]=pr(r.x0,r.y0),edge=y+x*.18;
  if(edge<-5)return ok;
  if(still())t=0;
  ctx.save();ctx.imageSmoothingEnabled=true;
  if(im&&kind!==1){
   for(let j=-1;j<=6;j++){
    const a=x+268*j-74,b=y-(a-x)*.18+6;
    if(a<-148||a>VW+145||b<-8)continue;
    const h=95+hash(j,Q4.idx+44)*64;
    ctx.globalAlpha=dawn?.83:.64;
    prop(im,j%3?3:0,a+2*Math.sin(t*.51+j),b,h*1.07,h,!!(j%2),true);
   }
  }
  ctx.globalAlpha=1;ctx.transform(1,-.18,0,1,0,edge);
  ctx.fillStyle=dawn?'#ffb15a19':kind?'#47c6bb12':'#5388b319';
  ctx.fillRect(0,-VH-64,VW,VH+76);
  ctx.restore();return ok;
 };
 // Keep the foreground below the feet and clear the near bank early when
 // the player or a threat gets close. Never occlude a telegraph or pickup.
 function foreground(im,t,scene){
  const [u,v]=pr(player.x,player.y,0);
  const offset=36*Math.sin(ixCam*.0027)+Math.sin(t*.6)*3;
  const size=Math.min(248,VW*.24,VH*.36);
  for(const side of [1,-1]){
   const a=side>0?offset:VW+offset,b=VH+size*.21+17*Math.sin(iyCam*.008+side);
   let fade=sat((Math.hypot((u-a)*.88,v-b)-size*.63)/90);
   if(fade===0)continue;
   const risky=o=>{
    if(o.dead||o.got)return false;
    const [x,y]=pr(o.x,o.y);
    return Math.abs(x-a)<size*.83&&y>b-size-55;
   };
   if(enemies.some(risky)||boss&&risky(boss)||Q4.spawns.some(risky)||projectiles.some(risky)||crystals.some(risky))fade*=.1;
   ctx.save();ctx.globalAlpha=fade*.87;
   if(scene===1||side<0){
    prop(im,2,a-side*size*.09,b,size*.80,size,side<0,true);
    const x=a+side*size*.145,y=b-size*.46;
    lightAt(x,y,size*.29,size*.27,scene===1?'#58e7dc':'#ffa032',.77);
    ctx.strokeStyle='#0c1020db';ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(a-side*size*.15,b-size*.84);
    ctx.quadraticCurveTo(a+side*size*.46,b-size*.19,a+side*size*1.47,VH+11);ctx.stroke();
   }else{
    prop(im,0,a,b,size*1.61,size*.95,false,true);
   }
   ctx.restore();
  }
 }
 // Four folded ferry tickets take flight after the last hostile falls.
 // Driven by the encounter clock, so pausing, retrying or moving rooms
 // cannot leave particles or callbacks running in the next encounter.
 let departure=null;
 Q4.onEnter.push(()=>{departure=null});
 function swallows(age){
  if(!age||age>3.8){departure=null;return}
  if(!departure)departure={x:player.x,y:player.y};
  const [u,v]=pr(departure.x,departure.y),sign=EXIT.x<departure.x?-1:1;
  for(let i=0;i<4;i++){
   const f=(age-.32-i*.20)/2.75;
   if(f<=0||f>=1)continue;
   const a=Math.sin(f*9+i*1.5);
   const x=u+sign*(30+(183+i*69)*f)+a*19,y=v-51-(145+i*16)*Math.sqrt(f)+19*a;
   const flap=Math.sin(f*31+i)*8;
   ctx.save();ctx.globalAlpha=sat(f*6)*sat((1-f)*3);ctx.translate(x,y);ctx.scale(sign*1.24,1.24);
   lightAt(0,0,31,26,'#ffb74e',.53);
   ctx.fillStyle='#f1a15d';ctx.beginPath();ctx.moveTo(-6,2);ctx.lineTo(-12,flap-6);ctx.lineTo(9,-2);ctx.fill();
   ctx.fillStyle='#fff7ce';ctx.beginPath();ctx.moveTo(-13,5);ctx.lineTo(9,-2);ctx.lineTo(-4,-flap-4);ctx.lineTo(-1,0);ctx.fill();
   ctx.restore();
  }
 }
 const weather=S.weather;
 S.weather=function(t){
  weather(t);
  if(!valid())return;
  const im=sg.img(sheet),freeze=still(),scene=S.scene();
  ctx.save();ctx.imageSmoothingEnabled=true;
  if(im)foreground(im,freeze?0:t,scene);
  if(!freeze)swallows(finish());
  ctx.restore();
 };
})();

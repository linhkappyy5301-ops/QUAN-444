// QUẬN 444 · Mặt tiền và mái tôn. No additional solids or draw queue.
// Each elevation uses the ground plane and visual heights of its original lot.
(()=>{
 'use strict';
 const G=globalThis,source='assets/vat-lieu81.webp';
 const palettes=new Map([
  ['phao81',{index:0,accent:'#9ffafa',sun:'#bee9f9',shade:'#061832'}],
  ['mai81',{index:1,accent:'#ffe495',sun:'#ffd6a2',shade:'#371d3d'}],
  ['cho81',{index:2,accent:'#ff9fb0',sun:'#ffa6af',shade:'#0d0a28'}],
  ['lo81',{index:3,accent:'#ffb45e',sun:'#ffc885',shade:'#160914'}]
 ]);
 const captions={
  phao81:{container:'BẾN SỐ 7',warehouse:'KHO BẾN PHÀ'},
  mai81:{tower:'BỒN NƯỚC',power:'ĐIỆN MÁI'},
  cho81:{stall:'SẠP ĐÊM',hall:'NHÀ LỒNG'},
  lo81:{warehouse:'LÒ ĐÚC',power:'ĐIỆN LÒ'}
 };
 const tiles=new Map(),models=new Map();
 // Only one request on first visiting any of the four districts. A slow
 // connection keeps the existing draw routines until the image has decoded.
 function tile(theme,row){
  const info=palettes.get(theme);
  if(!info||!Number.isInteger(row)||row<0||row>2)return null;
  const idx=info.index,key=idx+row*4;
  if(tiles.has(key))return tiles.get(key);
  const im=G.Q4SG?.img(source);
  if(!im||!im.naturalWidth||!im.naturalHeight)return null;
  const dx=im.naturalWidth/4,dy=im.naturalHeight/3;
  const inset=5,sx=Math.ceil(idx*dx)+inset,sy=Math.ceil(row*dy)+inset;
  const c=document.createElement('canvas');
  c.width=Math.floor((idx+1)*dx)-inset-sx;
  c.height=Math.floor((row+1)*dy)-inset-sy;
  c.getContext('2d').drawImage(im,sx,sy,c.width,c.height,0,0,c.width,c.height);
  tiles.set(key,c);return c;
 }
 G.Q81Materials=Object.freeze({tile});
 Q4.onEnter.push(s=>{if(palettes.has(s?.theme))G.Q4SG?.img(source)});
 function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
 function shade(g,w,h,top,bottom){
  const grad=g.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,top);grad.addColorStop(1,bottom);
  rect(g,0,0,w,h,grad);
 }
 function plate(theme,b,h,face,lid){
  const {w,d,kind}=b,p=palettes.get(theme);
  const X=IX*IZOOM,Y=IY*IZOOM,Z=IZ*IZOOM;
  const pad=4,top=Math.ceil(w*Y*ID+h*Z)+pad;
  const width=Math.ceil(w*X+d*Y)+2*pad,height=top+Math.ceil(d*X*ID)+pad;
  const stamp=document.createElement('canvas'),k=1.5;
  stamp.width=Math.ceil(width*k);stamp.height=Math.ceil(height*k);
  const g=stamp.getContext('2d');
  g.scale(k,k);g.translate(pad,top-h*Z);
  // Shadowed return wall. Crop only an outer bay of the facade and
  // reinforce the depth with a drip edge, columns and ground dirt.
  g.save();g.transform(Y,X*ID,0,Z,0,0);
  const strip=Math.min(face.width,Math.ceil(face.width*d/w));
  g.drawImage(face,0,0,strip,face.height,0,0,d,h);
  shade(g,d,h,p.shade+'be',p.shade+'8b');
  for(let a=2;a<d;a+=36){
   rect(g,a,0,2,h,p.shade+'cc');rect(g,a+2,0,1,h,p.sun+'66');
  }
  rect(g,0,0,d,6,p.shade+'99');rect(g,0,h-8,d,8,p.shade+'88');
  g.restore();
  // Face, including the shop lights already painted into the sheet.
  g.save();g.transform(X,-Y*ID,0,Z,d*Y,d*X*ID);
  if(kind==='container'){
   // The roof's metal ridges run vertically on the loading doors.
   g.save();g.translate(w,0);g.rotate(Math.PI/2);
   g.drawImage(lid,0,0,h,w+.5);g.restore();
   rect(g,0,0,w,h,'#0c30475c');
  }else if(kind==='hall'){
   // A second bay of produce distinguishes the hall from the lone stall.
   g.drawImage(face,-.5,0,w*.59+1,h);
   g.save();g.translate(w,0);g.scale(-1,1);
   g.drawImage(face,0,0,face.width*.73,face.height,0,0,w*.41,h);g.restore();
   rect(g,w*.59-3,0,6,h,p.shade+'bd');
   rect(g,w*.59,0,1,h,p.sun+'8c');
  }else if(kind==='power'){
   // Two service bays, cropped to avoid stretching one door across the lot.
   for(const x of [0,w/2])g.drawImage(face,0,face.height*.3,face.width,face.height*.7,x-.5,0,w/2+.5,h);
   rect(g,w/2-2,0,4,h,p.shade+'d9');
  }else g.drawImage(face,-.5,0,w+.5,h);
  shade(g,w,h,p.shade+'0d',p.shade+'22');
  rect(g,0,0,w,5,p.shade+'a3');rect(g,0,h-3,w,3,p.shade+'bb');
  for(const x of [0,w-4]){
   rect(g,x,1,4,h,p.shade+'d5');rect(g,x+1,0,1,h,p.sun+'80');
  }
  if(kind==='container'){
   rect(g,w/2-1,0,3,h,p.shade);rect(g,0,h-7,w,6,p.shade+'db');
   for(const x of [8,w*.4,w*.6-6,w-15]){
    rect(g,x,0,5,h,'#101728af');rect(g,x+1,0,2,h,'#dfdfcca1');
    rect(g,x-3,h*.64,11,4,'#dce6ddba');
   }
  }
  g.restore();
  // Roof transform is exactly the room's oblique projection. No copy
  // of the atlas is sampled while panning or running behind a building.
  g.save();g.transform(X,-Y*ID,Y,X*ID,0,0);
  if(kind==='container'){
   g.save();g.translate(w,0);g.rotate(Math.PI/2);
   g.drawImage(lid,0,0,d+.7,w);g.restore();
  }else g.drawImage(lid,0,0,w,d+.7);
  shade(g,w,d,p.sun+'22',p.shade+'4b');
  rect(g,0,0,w,2,p.sun+'ab');rect(g,0,0,1,d,p.sun+'bd');
  rect(g,0,d-3,w,4,p.shade+'db');rect(g,0,d-4,w,1,p.sun+'95');
  g.restore();
  return {stamp,width,height,top,pad};
 }
 const shellHeight=b=>b.kind==='tower'?83:b.kind==='power'?45:b.h;
 // Density-dependent row houses keep their native balconies, residents'
 // signs, rooftop clutter and seeded lighting. Only refit the inset shop.
 const house=Q4_DRAW.house;
 if(house)Q4_DRAW.house=function(b,t){
  const theme=Q4.spec?.theme;
  const face=tile(theme,0);
  if(!face||b.ho?.sign)return house.apply(this,arguments);
  const p=palettes.get(theme);
  house({...b,ho:{...b.ho,awning:p.shade,stripe:p.sun}},t);
  if(ctx.globalAlpha<=.65)return;
  const {x,y,w,d}=b,h=(G.Q4KHOI?.DOOR||100)-14;
  const [u,v]=pr(x+5,y+d+1,h+2);
  if(u>VW||u+w*IX*IZOOM<0||v+h*IZ*IZOOM<0||v-w*IY*ID*IZOOM>VH)return;
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.transform(IX*IZOOM,-IY*ID*IZOOM,0,IZ*IZOOM,u,v);
  ctx.drawImage(face,0,0,w-10,h);
  shade(ctx,w-10,h,p.shade+'85',p.shade+'29');
  ctx.restore();
 };
 for(const kind of ['stall','hall','container','warehouse','tower','power']){
  const native=Q4_DRAW[kind];
  if(!native)continue;
  Q4_DRAW[kind]=function(b,t){
   const theme=Q4.spec?.theme;
   const title=palettes.has(theme)&&captions[theme][kind];
   if(!title)return native.apply(this,arguments);
   const face=tile(theme,0),lid=tile(theme,1);
   if(!face||!lid)return native.apply(this,arguments);
   // Keep tank, wiring, spark cadence and silhouette on the smaller lots.
   if(kind==='tower'||kind==='power'){
    native.apply(this,arguments);
    if(ctx.globalAlpha<=.65)return;
   }
   const {x,y,w,d}=b,h=shellHeight(b),[u,v]=pr(x,y);
   if(u>VW+12||u+(w*IX+d*IY)*IZOOM< -12||v+d*IX*ID*IZOOM< -12||
      v-(h*IZ+w*IY*ID)*IZOOM>VH+12)return;
   const key=[theme,kind,w,d,h].join('/');
   let cached=models.get(key);
   if(!cached){cached=plate(theme,b,h,face,lid);models.set(key,cached)}
   const {stamp,width,height,top,pad}=cached;
   ctx.save();
   // Alpha belongs to the native occlusion pass, including roof fade.
   ctx.imageSmoothingEnabled=true;
   ctx.drawImage(stamp,u-pad,v-top,width,height);
   if(ctx.globalAlpha>.65&&kind!=='tower'){
    const sw=Math.min(w-16,title.length*6.6+22);
    q4Sign(x+(w-sw)/2,y+d+1,h-18,sw,16,title,palettes.get(theme).accent,'#131525',11);
   }
   ctx.restore();
  };
 }
})();

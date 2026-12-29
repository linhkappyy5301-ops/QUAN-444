// Đèn bến Rỉ Sét. Only paint existing surfaces, sprites and practical lights.
// Room space is projected by pr. No readbacks, random calls or additional tick.
(()=>{
 'use strict';
 const G=globalThis,S=G.Q4Street;
 if(!S||!G.Q73Quay||typeof document==='undefined')return;
 const media=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const still=()=>G.Q4J?.state?.reduce||media?.matches;
 const live=()=>player&&Q4.R&&Q4.spec&&(ldAccepted||G.Q59Tap?.active)&&!G.Q444StreetHub?.active;
 const warm='#ff9d43',gold='#ffcd73',mint='#51efce',blue='#56caff',violet='#be68ff',rose='#ff6b47';
 // Night market, B3, first light. Keep the old red / green danger and loot codes.
 const tones=[{key:gold,fill:mint,edge:'#ffedb6'},{key:blue,fill:violet,edge:'#a8fbff'},{key:'#ffe695',fill:rose,edge:'#fff5d9'}];
 const stamps=new Map(),rims=new WeakMap();
 let scene=0,pal=tones[0],wallTile,detail=1;
 function tile(w,h){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c;
 }
 // Make soft beams once. Fading both the borders and tail removes the hard
 // triangles that would otherwise read as attack cones on a small screen.
 function stamp(col,beam){
  const id=col+beam;
  let c=stamps.get(id);
  if(c)return c;
  c=tile(96,96);const g=c.getContext('2d');
  if(beam){
   for(let i=0;i<96;i++){
    const h=6+.43*i;
    g.globalAlpha=(1-i/96)**1.6;
    const v=g.createLinearGradient(48-h,0,48+h,0);
    v.addColorStop(0,col+'00');v.addColorStop(.29,col+'9b');v.addColorStop(.48,col);
    v.addColorStop(.73,col+'8a');v.addColorStop(1,col+'00');
    g.fillStyle=v;g.fillRect(0,i,96,1);
   }
  }else{
   const v=g.createRadialGradient(48,48,0,48,48,48);
   v.addColorStop(0,col);v.addColorStop(.22,col+'bb');v.addColorStop(.58,col+'40');v.addColorStop(1,col+'00');
   g.fillStyle=v;g.fillRect(0,0,96,96);
  }
  stamps.set(id,c);return c;
 }
 function pool(x,y,w,h,col,a,g=ctx){
  if(a<=0)return;
  g.globalAlpha=a;g.drawImage(stamp(col,0),x-w,y-h,2*w,2*h);
 }
 function beam(x,y,dx,dy,w,col,a,g=ctx){
  g.save();g.translate(x,y);g.rotate(-Math.atan2(dx,dy));
  g.globalAlpha=a;g.drawImage(stamp(col,1),-w*.5,0,w,Math.hypot(dx,dy));g.restore();
 }
 function add(g=ctx){g.save();g.imageSmoothingEnabled=false;g.globalCompositeOperation='lighter'}
 function bulb(x,y,col,k,g=ctx){
  pool(x,y,48,40,col,.38*k,g);pool(x,y,17,15,col,.84*k,g);pool(x,y,27,1.9,gold,.68*k,g);
  g.globalAlpha=k;g.fillStyle='#fff4d1';g.fillRect(x-2.6,y-2,5.2,4);
 }
 // The ferry's bow is part of the existing atlas. Project a low moving
 // shaft and break up the reflected light on the water beneath it.
 function bow(t){
  if(still())t=0;
  add();
  const x=66,y=-31;
  beam(x,y,142,58+11*Math.sin(.48*t),99,gold,.66);
  pool(x+37,10,81,28,warm,.24);pool(x+3,37,13,44,gold,.32);
  bulb(x,y,gold,1);
  ctx.restore();
 }
 function hue(b){
  switch(b.sgId||b.kind){
   case 'radio':return mint;
   case 'pump':case 'cabinet':case 'power':return violet;
   case 'com':case 'com-tam':case 'oc':case 'stall':case 'hall':return warm;
   case 'warehouse':case 'repair':case 'sua-xe':return blue;
   case 'photo':case 'pawn':return rose;
   case 'house':case 'nha-pho':return b.seed%2?gold:rose;
   default:return null;
  }
 }
 function begin(){
  if(!live())return;
  scene=S.scene();pal=tones[scene];
  // In a crowd keep the rim and deck lights, dial back extra facade layers.
  detail=Math.max(0,Math.min(1,(11-enemies.length)/5));
 }
 // Bake stationary shafts and pier lights into the existing projected plate
 // once per room. Neither camera movement nor a new wave rebuilds the plate.
 function bake(g,r,i,at,gleams){
  if(!live())return;
  const light=tones[i],day=i===2,W=r.x1-r.x0;
  add(g);g.imageSmoothingEnabled=true;
  for(const b of buildings){
   if(b.lw||b.sgActor)continue;
   const lamp=b.kind==='lamp'||b.kind==='demLight',col=lamp?light.key:hue(b);
   if(!col)continue;
   const [x,y]=at(b.x-r.x0+(lamp?20:b.w*.5),b.y+b.d-r.y0);
   if(lamp){
    pool(x,y+12,177,94,col,.21,g);continue;
   }
   const n=day?.66:1;
   pool(x+10,y+23,b.w*.95,74,col,.29*n,g);
   pool(x+4,y+9,b.w*.52,26,gold,.28*n,g);
   if(!day){
    g.globalAlpha=.16;g.fillStyle=col;
    for(let j=0;j<9;j++){
     const f=hash(j,b.x);
     g.fillRect(x-29+f*44,y+7+j*5,f*19+3,1.5);
    }
   }
  }
  for(let x=120;x<W;x+=510){
   const [u,y]=at(x,30),v=y-98*IZ*IZOOM;
   const w=day?155:89,lift=day?218:100,col=day?light.key:light.fill;
   beam(u,v,lift,375,w*2.2,col,day?.41:.24,g);
   beam(u+39,v,lift,383,w*.55,col,day?.29:.14,g);
   pool(u+lift*.65,v+240,w*1.26,48,col,day?.21:.13,g);
  }
  // Individual lamps along the rail. Extend the existing water glints
  // only below the concrete face, clear of hazards and character feet.
  if(Q4.spec.theme==='mai81'||Q4.spec.theme==='lo81'){g.restore();return}
  for(let j=0;54+j*184<W;j++){
   const [u,y]=at(54+j*184,r.y1-r.y0+6),v=y-16*IZ*IZOOM;
   const col=i===1?(j%2?blue:violet):(j%3===2?mint:warm);
   bulb(u,v,col,.88,g);
   pool(u,v+86,54,98,col,.22,g);pool(u,v+87,12,80,col,.26,g);
   g.fillStyle=col;
   for(let k=0;k<19;k++){
    const f=hash(k+3,j),wave=Math.sin(f*5+k*1.7);
    g.globalAlpha=(.21+.17*wave+.28*f)*(1-k/21);
    g.fillRect(u+(f-.5)*22-6+wave*(k*.36+2),v+55+k*5,4+f*17,1+2*f);
   }
   gleams.push([u,v+55,col]);
  }
  g.restore();
 }
 // Reuse the original stone and weathered metal from mat73 for the sides
 // of large shells. Draw before the existing windows, stairs and signage.
 function masonry(x,y,w,d,h){
  if(!detail||!live())return;
  const [a,v]=pr(x,y,h);
  if(a>VW+5||a+w+d*.33<0||v-w*.19>VH||v+d*.63+h<0)return;
  if(!stone())return;
  clad(x,y,w,d,h,a,v);
 }
 function stone(){
  if(!wallTile){
   const texture=G.Q73Quay.material();if(!texture)return;
   wallTile=tile(160,164);const g=wallTile.getContext('2d');
   g.drawImage(texture,391,7,368,368,0,0,160,164);
   const shade=g.createLinearGradient(0,0,0,164);
   shade.addColorStop(0,'#01051fea');shade.addColorStop(.14,'#0a182b40');shade.addColorStop(.72,'#1d18283f');shade.addColorStop(1,'#080b18ef');
   g.fillStyle=shade;g.fillRect(0,0,160,164);
   g.fillStyle='#ffcd8c52';g.fillRect(0,1,3,162);
   for(let i=1;i<=3;i++){g.fillStyle='#0809175e';g.fillRect(40*i,0,2,164)}
  }
  return wallTile;
 }
 function clad(x,y,w,d,h,a,v){
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.globalAlpha*=.53*detail;
  ctx.transform(IY*IZOOM,IX*ID*IZOOM,0,IZ*IZOOM,a,v);
  ctx.drawImage(wallTile,0,0,d,h);ctx.restore();
  const p=pr(x,y+d,h);
  ctx.save();ctx.globalAlpha*=.31*detail;ctx.imageSmoothingEnabled=true;
  ctx.transform(IX*IZOOM,-IY*ID*IZOOM,0,IZ*IZOOM,p[0],p[1]);
  ctx.drawImage(wallTile,0,0,w,h);ctx.restore();
 }
 function occludes(b){
  if(!b.kind||b.kind.startsWith('wall')||b.lw||b.sgActor||b.kind==='lamp'||b.kind==='demLight'||!live())return false;
  const h=G.Q4KHOI?.visualHeight(b)||b.h;
  if(b.w<22||b.d<13||h<18)return false;
  // Test the projected silhouette, including the rear roof pitch. A low
  // pump can hide a whole sprite at the far end of its return wall.
  if(G.Q90Lens?.behind(b,h,player,76))return true;
  if(!q4Fade(h===b.h?b:{...b,h}))return false;
  const [x,y]=pr(player.x,player.y,player.z||0),left=pr(b.x,b.y),right=pr(b.x+b.w,b.y+b.d);
  if(x<left[0]-17||x>right[0]+17)return false;
  return y+5>pr(b.x+b.w,b.y,h+12)[1];
 }
 function frontage(b){
  const col=hue(b);
  if(!col||!detail||!b.w||!b.d||!live())return;
  const h=G.Q4KHOI?.visualHeight(b)||b.h;
  const z=b.kind==='radio'?105:b.kind==='pump'?58:Math.min(h-13,b.kind==='com'?88:98);
  const [x,y]=pr(b.x+b.w*.5,b.y+b.d+3,z);
  if(x<-180||x>VW+180||y>VH+105||y< -195)return;
  const k=detail*(scene===2?.72:1)*(G.Q67Street?.safe?1:.84);
  add();
  pool(x,y+20,b.w*.79,104,col,.22*k*detail);
  for(const side of [-1,1]){
   const u=x+side*b.w*.36,v=y-side*b.w*.065;
   const shade=side===1?col:scene===1?blue:gold;
   beam(u,v,side*8,z+31,71,shade,.61*k);
   bulb(u,v,shade,k);
  }
  if(b.kind==='radio'){
   const [a,v]=pr(b.x+b.w-38,b.y+34,h+150);
   pool(a,v,35,32,rose,.55);
  }
  ctx.restore();
 }
 // Opaque rear wall only. Lit windows share the placement of the existing bars.
 function rear(r,h){
  // The material is a cached tile, not a dynamic lighting effect. Keeping
  // it in crowded rooms avoids the flat, untextured wall during combat.
  if(!live()||!stone())return;
  const [u,v]=pr(r.x0,r.y0,h);
  if(v+h<0||pr(r.x1,r.y0,h)[1]>VH)return;
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.transform(IX*IZOOM,-IY*ID*IZOOM,0,IZ*IZOOM,u,v);
  ctx.globalAlpha=.69;
  for(let x=0;x<r.x1-r.x0;x+=220){
   const w=Math.min(r.x1-r.x0-x,220);
   ctx.drawImage(wallTile,0,0,160*w/220,164,x,0,w,h);
  }
  ctx.restore();
  if(stage)return;
  add();
  for(let x=r.x0;x<r.x1;x+=110){
   const k=(x/110|0)+Q4.idx;
   if(hash(k,1)<=.35||hash(k,2)<=.5)continue;
   const [a,b]=pr(x+35,r.y0,45);
   if(a< -100||a>VW+100||b< -136||b>VH+50)continue;
   pool(a,b,72,53,warm,.53*detail);
   beam(a,b,26,136,135,gold,.52*detail);
  }
  for(const f of [.35,.72]){
   const [a,b]=pr(r.x0+f*(r.x1-r.x0),r.y0,f===.35?24:46);
   pool(a,b,92,39,rose,.24);
  }
  ctx.restore();
 }
 // One highlight behind the actual sprite, including the player's chosen
 // skin. Cache just the three base actors' masks for a raking edge light.
 function key(q,i){
  if(!detail||!live()||i===3&&G.Q72Duo?.hidden())return;
  add();pool(q[0]-8,q[1]-37,66,76,pal.key,.17*detail);
  pool(q[0]-9,q[1]-29,39,45,pal.edge,.16*detail);ctx.restore();
 }
 function rim(frame,face,k,x,y,w,h){
  if(!live())return;
  let frames=rims.get(frame);
  if(!frames){frames=[];rims.set(frame,frames)}
  const id=scene*5+k+1;
  if(!frames[id]){
   const mask=tile(Math.ceil(w*1.5),Math.ceil(h*1.5)),g=mask.getContext('2d');
   if(k<0)g.drawImage(frame,0,0,mask.width,mask.height);
   else g.drawImage(frame,k%2*256,(k>>1)*256,256,256,0,0,mask.width,mask.height);
   g.globalCompositeOperation='source-in';
   const tone=g.createLinearGradient(0,0,0,mask.height);
   tone.addColorStop(0,pal.edge);tone.addColorStop(.56,pal.edge+'88');tone.addColorStop(1,pal.edge+'00');
   g.fillStyle=tone;g.fillRect(0,0,mask.width,mask.height);frames[id]=mask;
  }
  ctx.drawImage(frames[id],x-face*1.45,y-1.3,w,h);
 }
 G.Q802Quay=Object.freeze({begin,bake,bow,frontage,rear,key,rim,masonry,occludes});
})();

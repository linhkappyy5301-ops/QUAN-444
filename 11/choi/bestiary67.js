// QUẬN 444 • 2.5D plates. Coordinates measured on the 1254-unit master sheets.
// The pivot is the ground contact (lower centre), separate from world collision.
(()=>{
 'use strict';
 const G=globalThis,frames=new Map(),plates={};
 function sheet(name,rects){
  const im=new Image();
  im.decoding='async';im.src='assets/hem67/'+name+'.webp';
  for(const [id,r] of Object.entries(rects))plates[id]={im,r};
 }
 sheet('alley',{
  pounce:[9,50,310,280],spit:[315,48,628,270],bat:[629,40,945,280],fly:[947,19,1247,295],
  z0:[25,310,307,626],z1:[332,310,611,625],z2:[667,308,934,624],z3:[956,308,1247,627],
  bo:[4,679,313,921],cot:[330,631,608,936],gac:[617,630,943,932],loc:[945,633,1253,937],
  hoa:[4,941,312,1246],bao:[314,939,613,1247],song:[618,945,940,1242],meo:[943,944,1250,1246]
 });
 sheet('night',{
  helix:[58,0,385,374],hook:[476,0,766,368],snake:[890,8,1222,370],
  lion:[6,390,412,767],meteor:[416,369,837,775],sos:[924,372,1166,790],
  angel:[12,770,390,1248],doom:[410,776,821,1242],reaper:[827,790,1248,1249]
 });
 function frame(id){
  if(frames.has(id))return frames.get(id);
  const p=plates[id];
  if(!p)return G.Q81Art?.frame(id)||null;
  if(!p.im.naturalWidth||p.im.complete===false)return null;
  const {im,r:[x,y,x1,y1]}=p,k=im.naturalWidth/1254;
  const c=document.createElement('canvas');
  c.width=Math.round((x1-x)*k);c.height=Math.round((y1-y)*k);
  c.getContext('2d').drawImage(im,Math.round(x*k),Math.round(y*k),c.width,c.height,0,0,c.width,c.height);
  frames.set(id,c);return c;
 }
 function idFor(e){return e.infected64?'z'+e.look64:e.meteor64?'meteor':e.qKind||e.type}
 function art(e){
  // The shadow and final-hit cutout use the same contour as the live ink.
  const cel=e.dem==null&&G.Q14Beasts?.frame(e.hem62||e.sg||idFor(e));
  if(cel)return cel;
  if(e.hem62)return G.Q62Hem?.byId[e.hem62]?.im;
  if(e.sg)return G.Q4SG?.img(G.Q4SG.MON[e.sg]?.asset);
  if(e.qAI)return assets[G.Q444Next?.variants[e.qKind]?.art];
  if(e.dem!=null)return null;
  return frame(idFor(e))||assets.crawler;
 }
 function paint(id,x,y,h,face=1,alpha=1,angle=0){
  const im=frame(id);
  if(!im){
   // Keep a visible target for the first frame on slow connections.
   sprite('crawler',x,y,h,-face,alpha);return;
  }
  const w=h*im.width/im.height;
  ctx.save();
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.globalAlpha*=alpha;ctx.translate(x,y);ctx.scale(face,1);
  if(angle)ctx.rotate(angle);
  ctx.drawImage(im,-w*.5,-h,w,h);ctx.restore();
 }
 G.Q67Art={frame,paint,art,idFor};
})();

/* Săn ảnh · animation is registered to the three approved 1672×941 plates.
   Markers below are measured on an 850×478 survey. No external assets, timer,
   world mutation or separate random state. The host owns the camera and clock. */
const SW=850,SH=478;
const scenes={
 'b3-main':{
  water:[
   [[310,231],[364,229],[400,221],[431,230],[482,223],[557,232],[557,236],[310,236]], // narrow water channel behind rail
   [[0,281],[34,273],[55,267],[75,261],[101,261],[84,273],[53,290],[53,284],[34,284],[34,304],[0,316]],
   [[768,263],[792,262],[849,278],[849,288],[829,287],[829,302],[794,283]]
  ],
  wheels:[[215.5,150,26,.35],[432.5,42,18,-.48]],
  vents:[[186,105,-1,.75],[691,117,1,.8],[300,74,-1,.55]],
  drips:[[75,266],[790,269]],
  lights:[[137,49,15,20,.19],[166,109,12,18,.15],[288,153,13,19,.13],[586,151,13,19,.14],[727,87,13,20,.18],[65,177,9,13,.14],[799,174,9,13,.14]],
  reflect:[[123,306,21,67,.09],[293,310,17,63,.10],[580,307,18,58,.09],[811,305,18,48,.09]]
 },
 'b3-flank':{
  water:[],
  wheels:[[483,195,7,.61],[557,195,7,-.59],[628,195,7,.53],[696,195,7,-.56]],
  vents:[[181,128,-1,.91],[247,179,-1,.82],[336,181,1,.74],[458,183,-1,.71],[685,177,1,.74]],
  lights:[[86,75,16,24,.16],[79,174,10,18,.13],[414,159,13,20,.16],[767,95,15,23,.17],[788,172,11,17,.12],[292,124,33,48,.13],[289,251,34,11,.10],[586,137,54,10,.10]],
  reflect:[[142,330,16,52,.08],[292,342,22,58,.11],[413,321,16,37,.08],[766,328,17,60,.09]]
 },
 'ben-basin':{
  // Keep dock edging, bollards and the gate sill out of the moving surface.
  water:[[[180,276],[237,263],[282,256],[334,249],[515,246],[681,246],[849,250],[849,477],
   [490,477],[478,462],[478,416],[437,416],[437,421],[395,371],[394,339],[359,339],[359,343],
   [338,317],[338,290],[310,290],[310,308],[223,287],[223,273],[199,273],[199,283],[180,279]]],
  wheels:[[361,172.5,30,.29,182],[755,173,30,-.27,182]],
  vents:[[304,107,1,.66],[440,163,1,.95],[689,131,-1,.8]],
  drips:[[246,274,221],[295,267,217],[503,254],[607,253]],
  lights:[[192,64,15,21,.15],[288,96,13,19,.14],[464,105,13,19,.14],[666,109,12,18,.13],[788,97,12,19,.14],[89,151,11,15,.12],[242,174,10,14,.10]],
  reflect:[[108,320,12,45,.21],[147,428,17,45,.18],[288,385,21,61,.22],[281,266,12,23,.16],[459,291,14,42,.11],[674,292,15,43,.10],[788,292,12,38,.10]]
 }
};
const reflections=[281,409,444,560,679,766,790];
function patch(bg,w,h,row){
 let [x,y,rx,ry,intensity]=row;
 x*=w/SW;y*=h/SH;rx*=w/SW;ry*=h/SH;
 // Pre-feather a fragment of the original paint, to ensure there is no
 // spherical sprite, hard light edge, or new silhouette.
 const left=Math.max(0,Math.floor(x-rx)),top=Math.max(0,Math.floor(y-ry)),right=Math.min(w,Math.ceil(x+rx)),bottom=Math.min(h,Math.ceil(y+ry));
 const q=document.createElement('canvas');q.width=right-left;q.height=bottom-top;const p=q.getContext('2d');
 p.drawImage(bg,left,top,q.width,q.height,0,0,q.width,q.height);
 p.globalCompositeOperation='destination-in';p.save();p.translate(x-left,y-top);p.scale(rx,ry);const g=p.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#fff');g.addColorStop(.42,'#fff9');g.addColorStop(1,'#fff0');p.fillStyle=g;p.fillRect(-1,-1,2,2);p.restore();
 return {q,left,top,intensity};
}
// A plume curls away from a pipe joint. Bake its irregular edges just once.
function makeSteam(){
 const mist=document.createElement('canvas');mist.width=80;mist.height=56;
 const c=mist.getContext('2d');
 for(const [x,y,r] of [[39,33,22],[25,28,20],[48,21,17],[57,26,17],[37,14,13]]){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'#e2e4c5aa');g.addColorStop(.48,'#bfdbc54a');g.addColorStop(1,'#b4cdb600');
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
 }
 return mist;
}
const frac=x=>x-Math.floor(x);
function steam(c,sprite,vents,t,light){
 const n=light?4:7;
 for(let i=0;i<vents.length;i++){
  const [x,y,dir,k]=vents[i],cycle=frac(t*.21+i*.36);
  if(cycle>.68)continue;
  for(let j=0;j<n;j++){
   const f=(cycle-j*.33/n)/.35;
   if(f<=0||f>=1)continue;
   const s=k*(5+27*f),u=x+dir*k*(27*f+4*f*Math.sin(7*f+j)),v=y-k*(5*f+37*f*f);
   c.globalAlpha=(light?.38:.27)*Math.sin(Math.PI*f)**1.3;
   c.drawImage(sprite,u-s*.65,v-s*.45,s*1.3,s*.9);
  }
 }
}
// Short, broken arcs stay inside the water mask. Air bubbles are released by
// the sluices. Only the two drains at the quay have visible falling drops.
function ripple(c,x,y,t,size,alpha){
 const r=2+t*size;
 c.save();c.translate(x,y);c.scale(1,.21);c.globalAlpha=alpha*Math.sin(t*Math.PI)**.7;
 c.strokeStyle='#c0ebc6';c.lineWidth=2.4;
 c.beginPath();c.arc(0,0,r,.14,2.9);c.moveTo(-r,0);c.arc(0,0,r,Math.PI,5.48);c.stroke();
 c.restore();
}
function drains(c,drips,t){
 for(let i=0;i<drips.length;i++){
  const [x,y,top]=drips[i],f=frac(t*(.59+.039*i)+.46*i);
  if(top&&f>.74){
   const q=(f-.74)/.26,v=top+q*q*(y-top);
   c.globalAlpha=.66;c.strokeStyle='#bed3af';c.lineWidth=1.15;
   c.beginPath();c.moveTo(x,Math.max(top,v-1-q*6));c.lineTo(x,v+1);c.stroke();
  }
 }
}
function surface(c,data,t,light,basin,left,width){
 const n=light?2:4;
 for(let i=0;i<data.drips.length;i++){
  const [x,y]=data.drips[i];
  if(x<left||x>left+width)continue;
  const f=frac(t*(.59+.039*i)+.46*i);
  ripple(c,x,y,f,basin?23:14,.52);
  if(f<.56)ripple(c,x,y,f/.56,basin?12:8,.35);
 }
 if(!basin)return;
 // Break the actual vertical lamp streaks, never the surrounding dock.
 c.lineCap='round';c.lineWidth=.85;
 for(let i=0;i<reflections.length;i++){
  const x=reflections[i];
  c.strokeStyle=i===3?'#d6efb6':'#ffdd90';
  for(let j=0;j<n;j++){
   const f=frac(t*.21+i*.37+j/n),y=255+f*(i===0?43:101);
   const u=x+6*Math.sin(5*f+i+j),l=3+7*Math.sin(f*Math.PI);
   c.globalAlpha=Math.sin(f*Math.PI)**2*.59;
   c.beginPath();c.moveTo(u-l,y);c.quadraticCurveTo(u,y-1,u+l,y+.5);c.stroke();
  }
 }
 // Two small wakes drift past the subject at different depths.
 for(let j=0;j<2;j++){
  const f=frac(t*.15+j*.54);
  ripple(c,j?740:490,j?414:322,f,32,.35);
  ripple(c,j?741:489,j?415:323,frac(f+.17),27,.26);
 }
}
export function makePhotoEnvironment(bg,route,w,h){
 const data=scenes[route];if(!data||!bg||!w||!h)return ()=>{};
 const light=!!globalThis.matchMedia?.('(pointer:coarse), (max-width:880px)').matches;
 const basin=route==='ben-basin',sx=w/SW,sy=h/SH,sw=bg.naturalWidth||bg.width,sh=bg.naturalHeight||bg.height;
 if(!sw||!sh)return ()=>{};
 const steamSprite=makeSteam();
 // All cutouts read in native image coordinates. Rendering into smaller
 // targets must not accidentally crop the upper left portion of the source.
 const bulbs=[...data.lights,...data.reflect].map(row=>patch(bg,sw,sh,row));
 const wheels=data.wheels.map(([x,y,r,speed,cut])=>{
  const rr=Math.ceil(r*sw/SW),q=document.createElement('canvas');q.width=q.height=2*rr;
  const pen=q.getContext('2d');
  const copy=()=>pen.drawImage(bg,(x-r)*sw/SW,(y-r)*sh/SH,2*r*sw/SW,2*r*sh/SH,0,0,2*rr,2*rr);
  copy();
  if(cut){
   // The rail occludes the bottom spokes in the plate. Reconstruct the
   // hidden arc from the opposite spokes so the rail cannot rotate into view.
   pen.save();pen.beginPath();pen.rect(0,rr+(cut-y)*rr/r,2*rr,rr);pen.clip();
   pen.translate(2*rr,2*rr);pen.rotate(Math.PI);copy();pen.restore();
  }
  pen.globalCompositeOperation='destination-in';
  const feather=pen.createRadialGradient(rr,rr,rr*.88,rr,rr,rr);
  feather.addColorStop(0,'#fff');feather.addColorStop(1,'#fff0');pen.fillStyle=feather;pen.fillRect(0,0,2*rr,2*rr);
  return {q,x,y,r,speed,cut};
 });
 const water=data.water.map((poly,i)=>{
  const path=new Path2D();poly.forEach(([x,y],k)=>path[k?'lineTo':'moveTo'](x,y));path.closePath();
  const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),l=Math.min(...xs),r=Math.max(...xs),a=Math.min(...ys),b=Math.max(...ys);
  const count=Math.min(light?26:48,Math.ceil((b-a)/3.8)),dh=(b-a)/count;
  const rows=Array.from({length:count},(_,j)=>{
   const y=a+j*dh;
   return {y,sy:y*sh/SH,phase:y*.23+i,phase2:y*.083};
  });
  // Keep both the source and displaced destination inside the painted water.
  const margin=basin?4.5:2.2;
  return {path,rows,l:l+margin,width:r-l-2*margin,dh};
 });
 return function paintEnvironment(c,t,still=false){
  if(still||!Number.isFinite(t))return;
  c.save();c.scale(sx,sy);
  if(data.drips)drains(c,data.drips,t);
  for(const {path,rows,l,width,dh} of water){
   c.save();c.clip(path);c.globalAlpha=basin?.48:.41;
   for(const row of rows){
    const dx=(Math.sin(row.phase+t*1.61)+.46*Math.cos(row.phase2-t*.91))*(basin?2.3:1.18);
    c.drawImage(bg,l*sw/SW,row.sy,width*sw/SW,dh*sh/SH,l+dx,row.y,width,dh+.15);
   }
   surface(c,data,t,light,basin,l,width);
   c.restore();
  }
  c.globalAlpha=1;
  for(const {q,x,y,r,speed,cut} of wheels){
   c.save();
   if(cut){c.beginPath();c.rect(x-r,y-r,r*2,cut-y+r);c.clip()}
   c.translate(x,y);c.rotate(t*speed);c.drawImage(q,-r,-r,r*2,r*2);c.restore();
  }
  steam(c,steamSprite,data.vents,t,light);
  c.globalCompositeOperation='screen';
  for(let i=0;i<bulbs.length;i++){
   const b=bulbs[i],pulse=.56+.32*Math.sin(t*1.42+i*.81)+.12*Math.sin(t*2.51+i*.3);
   c.globalAlpha=b.intensity*pulse;
   c.drawImage(b.q,b.left*SW/sw,b.top*SH/sh,b.q.width*SW/sw,b.q.height*SH/sh);
  }
  c.restore();
 }
}

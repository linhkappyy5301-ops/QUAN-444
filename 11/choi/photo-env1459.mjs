/* Native field-camera environment motion candidate. Exact approved plates remain
   the sole source of every light/reflection texture. Design coordinates use the
   850x478 survey reduced from the 1672x941 source plates.
   No actors, scenery regeneration, particles, game state, or physics. */
const SW=850,SH=478;
const scenes={
 'b3-main':{
  water:[
   [[308,224],[557,224],[557,237],[308,237]], // narrow water channel behind rail
   [[0,279],[32,258],[75,257],[91,263],[59,274],[0,307]],
   [[762,262],[791,248],[850,265],[850,328],[819,303],[808,284]]
  ],
  wheels:[[216,148,24,.285],[432,42,15,-.30]],
  lights:[[137,49,15,20,.19],[166,109,12,18,.15],[288,153,13,19,.13],[586,151,13,19,.14],[727,87,13,20,.18],[65,177,9,13,.14],[799,174,9,13,.14]],
  reflect:[[123,306,21,67,.09],[293,310,17,63,.10],[580,307,18,58,.09],[811,305,18,48,.09]]
 },
 'b3-flank':{
  water:[],
  wheels:[[483,195,7,.29],[558,195,7,-.31],[628,192,7,.27],[698,192,7,-.28]],
  lights:[[86,75,16,24,.16],[79,174,10,18,.13],[414,159,13,20,.16],[767,95,15,23,.17],[788,172,11,17,.12],[292,124,33,48,.13],[289,251,34,11,.10],[586,137,54,10,.10]],
  reflect:[[142,330,16,52,.08],[292,342,22,58,.11],[413,321,16,37,.08],[766,328,17,60,.09]]
 },
 'ben-basin':{
  // Exact quay silhouette. Never animate wooden walkway, rail/posts or
  // architecture; this polygon is inset from the painted shore by 3px.
  water:[[[210,265],[249,249],[320,245],[350,244],[365,250],[847,248],[847,475],[478,475],[457,445],[445,421],[394,363],[349,324],[292,300],[233,284]]],
  lights:[[192,64,15,21,.15],[288,96,13,19,.14],[464,105,13,19,.14],[666,109,12,18,.13],[788,97,12,19,.14],[89,151,11,15,.12],[242,174,10,14,.10]],
  reflect:[[281,266,12,23,.09],[459,291,14,42,.11],[674,292,15,43,.10],[788,292,12,38,.10]]
 }
};
const tau=Math.PI*2;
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
export function makePhotoEnvironment(bg,route,w,h){
 const data=scenes[route];if(!data||!bg||!w||!h)return ()=>{};
 const sx=w/SW,sy=h/SH;
 const paths=data.water.map(poly=>{const p=new Path2D();poly.forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x*sx,y*sy));p.closePath();return p});
 const bands=data.water.map(poly=>[Math.max(0,Math.floor(Math.min(...poly.map(a=>a[1]))*sy)),Math.min(h,Math.ceil(Math.max(...poly.map(a=>a[1]))*sy))]);
 const bulbs=[...data.lights,...data.reflect].map(row=>patch(bg,w,h,row));
 const wheels=(data.wheels||[]).map(([x,y,r,speed])=>{const px=x*sx,py=y*sy,rr=Math.round(r*Math.min(sx,sy)),q=document.createElement('canvas');q.width=q.height=2*rr;const pen=q.getContext('2d');pen.drawImage(bg,px-rr,py-rr,rr*2,rr*2,0,0,rr*2,rr*2);pen.globalCompositeOperation='destination-in';const feather=pen.createRadialGradient(rr,rr,rr*.86,rr,rr,rr);feather.addColorStop(0,'#fff');feather.addColorStop(1,'#fff0');pen.fillStyle=feather;pen.fillRect(0,0,2*rr,2*rr);return{q,x:px,y:py,r:rr,speed}});
 // The existing authored full plate is painted by the host before calling.
 // Wave ribbons sample exactly that surface, at slightly displaced x each
 // world-space row, with small alpha so the underlying handpaint remains.
 return function paintEnvironment(c,t,still=false){
  if(still||!Number.isFinite(t))return;
  c.save();
  for(let i=0;i<paths.length;i++){
   c.save();c.clip(paths[i]);c.globalAlpha=.32;
   const [start,end]=bands[i],step=Math.max(3,Math.round(sy*3.8));
   for(let y=start;y<end;y+=step){
    const amp=(route==='ben-basin'?3.2:1.9)*sx,dx=Math.sin(t*1.4+y*.052+i)*amp+Math.cos(t*.94+y*.023)*sx;
    c.drawImage(bg,5,y,w-10,Math.min(step+1,h-y),5+dx,y,w-10,Math.min(step+1,h-y));
   }
   c.restore();
  }
  // Turn only the actual interior spokes of the existing round valves.
  // Keep the outer metal ring, pipe and surroundings fixed.
  for(const wheel of wheels){c.save();c.translate(wheel.x,wheel.y);c.rotate(t*wheel.speed);c.drawImage(wheel.q,-wheel.r,-wheel.r);c.restore();}
  // Actual painted lamp glass and amber reflections brighten gently
  // together; low 24 Hz host cadence, no strobe.
  c.globalCompositeOperation='screen';
  for(const [i,b] of bulbs.entries()){
   const pulse=.42+.34*Math.sin(t*.86+i*.81)+.18*Math.sin(t*1.71+i*.3);
   c.globalAlpha=b.intensity*Math.max(0,pulse);c.drawImage(b.q,b.left,b.top);
  }
  c.restore();
 }
}

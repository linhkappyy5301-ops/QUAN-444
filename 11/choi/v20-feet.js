// QUẬN 444 • Footwork for the costume drawings. Measured ankle centres in
// the four source sheets, in pixels. Ankle, knee and heel have separate
// pivots. The viewer and the game run the same solver, including mirroring.
(()=>{
'use strict';
const {abs,min,max,sin,cos,PI,sqrt,round,hypot}=Math, TAU=2*PI;
const clamp=x=>max(0,min(1,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x));
const lerp=(x,y,t)=>x+(y-x)*t;
const marks={
 human:[[182,249],[593,665],[1013,1086],[183,249],[604,664],[1020,1089],[181,248],[598,668],[1018,1091]],
 quai:[[209,275],[593,672],[997,1079],[212,275],[603,680],[1006,1079],[196,296],[569,674],[1022,1095]],
 ally:[[172,238],[510,579],[862,936],[1218,1279],[174,232],[507,571],[860,924],[1221,1286],[173,237],[524,583],[863,920],[1226,1287]],
 evo:[[140,233],[517,587],[867,946],[1231,1294],[166,231],[518,576],[874,939],[1222,1285],null,null,null,[1236,1299]]
};
// Convex support points of the opaque sole at rest (ankle-relative),
// sorted heel to toe. Baked to avoid GPU readback, also for file:// play.
const soles=[
 [[-26.84,20,-22.84,21,-15.84,22,-6.84,23,19.16,23,32.16,22,35.16,21,36.16,20],[-24.5,19,-17.5,20,15.5,21,39.5,21,48.5,20,51.5,19,52.5,18]],
 [[-30.42,21,-10.42,22,25.58,22,33.58,21,34.58,20],[-25.5,20,11.5,21,25.5,21,51.5,20,53.5,18]],
 [[-27.5,19,-24.5,20,-19.5,21,-13.5,22,-5.5,23,15.5,23,26.5,22,33.5,21,34.5,20],[-25.5,18,-17.5,19,33.5,21,44.5,20,51.5,19,54.5,18,56.5,16]],
 [[-35.42,20,-31.42,21,-15.42,22,37.58,22,44.58,21],[-33.5,21,48.5,20,54.5,19,55.5,18]],
 [[-26.78,20,-23.78,21,-12.78,23,2.22,24,9.22,24,27.22,23,33.22,22,34.22,21],[-27.5,19,-13.5,20,11.5,21,42.5,21,50.5,20,52.5,19,53.5,18]],
 [[-33.39,20,-28.39,21,-3.39,22,8.61,22,35.61,21,41.61,20,44.61,17],[-36.5,18,-30.5,19,49.5,19,58.5,18,59.5,17]],
 [[-31.81,19,-28.81,20,-18.81,22,-10.81,23,15.19,23,25.19,22,27.19,21,29.19,19],[-27.5,18,-23.5,19,-7.5,20,21.5,21,34.5,21,45.5,20,51.5,19,53.5,18,54.5,17]],
 [[-29.39,21,-22.39,22,28.61,22,30.61,21,31.61,20],[-25.5,20,-20.5,21,56.5,21,58.5,20]],
 [[-30.92,20,-20.92,22,-12.92,23,13.08,23,23.08,22,25.08,21,27.08,19],[-23.5,19,-19.5,20,8.5,21,46.5,21,52.5,20,54.5,18]],
 [[-34.45,21,-28.45,22,39.55,22,40.55,21,41.55,19],[-32.5,20,-29.5,21,57.5,21,59.5,19]],
 [[-32.84,19,-28.84,20,-19.84,22,-9.84,23,-5.84,23,23.16,22,29.16,21,30.16,20,31.16,18],[-27.5,19,-22.5,20,7.5,21,43.5,21,49.5,20,51.5,19,52.5,18]],
 [[-32.42,21,-25.42,22,35.58,22,37.58,21],[-28.5,20,-24.5,21,58.5,21,60.5,20]],
 [[-29.87,20,-26.87,21,-16.87,23,25.13,23,30.13,22,32.13,20],[-27.5,19,-23.5,20,-10.5,21,16.5,22,36.5,22,45.5,21,50.5,20,52.5,19,55.5,16]],
 [[-47.81,24,-21.81,26,13.19,27,51.19,23,52.19,21],[-28.5,20,31.5,25,32.5,25,52.5,24,68.5,22]],
 [[-30.5,21,-25.5,22,-18.5,23,24.5,23,31.5,22,32.5,21],[-25.5,21,4.5,22,43.5,22,51.5,21,53.5,19]],
 [[-46.12,21,-16.12,26,15.88,27,17.88,27,52.88,24,54.88,22,55.88,20],[-37.5,14,-34.5,15,-28.5,16,32.5,23,34.5,23,55.5,22,69.5,20,70.5,18]],
 [[-28.9,21,-16.9,23,24.1,23,28.1,22,29.1,21],[-26.5,20,-23.5,21,-18.5,22,26.5,23,33.5,23,44.5,22,47.5,21,50.5,19]],
 [[-32.62,20,0.38,22,19.38,22,34.38,21,36.38,20],[-26.5,19,-11.5,20,40.5,21,43.5,21,56.5,20,58.5,18]],
 [[-25.16,17,-21.16,18,-10.16,19,5.84,19,24.84,18,30.84,17,31.84,16],[-22.5,16,-19.5,17,15.5,18,32.5,18,42.5,17,48.5,16,49.5,15]],
 [[-24.96,17,-21.96,18,-16.96,19,26.04,19,31.04,18,33.04,16],[-31.5,13,-26.5,14,10.5,16,43.5,16,50.5,15,52.5,14,53.5,13]],
 [[-27.27,17,-24.27,18,-12.27,19,7.73,19,22.73,18,27.73,17,28.73,16],[-23.5,16,-20.5,17,-11.5,18,30.5,18,40.5,17,48.5,16]],
 [[-22.24,17,-16.24,18,-3.24,19,5.76,19,20.76,18,25.76,17],[-20.5,13,-17.5,14,-8.5,15,11.5,16,36.5,16,42.5,15,45.5,14,46.5,13]],
 [[-27.19,17,-23.19,18,-12.19,19,16.81,19,24.81,18,31.81,17,32.81,16],[-21.5,17,-10.5,18,32.5,18,45.5,17,50.5,16,51.5,15]],
 [[-28.19,17,-22.19,18,-12.19,19,-2.19,19,14.81,18,19.81,17,21.81,16],[-12.5,14,1.5,15,21.5,16,49.5,16,54.5,15,56.5,14,57.5,13]],
 [[-27.16,17,-24.16,18,-13.16,19,16.84,19,26.84,18,30.84,17],[-21.5,16,-17.5,17,9.5,18,33.5,18,41.5,17,46.5,16,47.5,15]],
 [[-25.22,17,-22.22,18,-6.22,19,-1.22,19,14.78,18,19.78,17,20.78,16],[-19.5,13,-13.5,14,11.5,16,27.5,16,36.5,15,38.5,14]],
 [[-26.96,17,-21.96,18,-11.96,19,11.04,19,23.04,18,26.04,17,27.04,16],[-19.5,17,-9.5,18,30.5,18,39.5,17,40.5,16]],
 [[-21.41,19,-16.41,20,13.59,20,19.59,19,20.59,18],[-17.5,16,7.5,18,30.5,18,37.5,17,38.5,16]],
 [[-21.77,15,-15.77,17,-9.77,18,12.23,18,20.23,17,25.23,16,26.23,15],[-18.5,16,-8.5,17,32.5,17,40.5,16,43.5,15]],
 [[-26.41,18,-23.41,19,-14.41,20,6.59,20,17.59,19,19.59,18],[-16.5,16,-8.5,17,21.5,19,23.5,19,34.5,18,40.5,17,42.5,16]],
 [[-29.99,17,-25.99,18,-15.99,19,13.01,19,24.01,18,25.01,17],[-20.5,17,-13.5,18,34.5,18,41.5,17,42.5,16]],
 [[-25.36,17,-21.36,18,-13.36,19,7.64,19,17.64,18,20.64,17,21.64,16],[-19.5,14,-12.5,15,13.5,17,23.5,17,32.5,16,37.5,15,38.5,14]],
 [[-26.85,17,-14.85,18,11.15,18,23.15,17,24.15,16],[-20.5,16,-14.5,17,32.5,17,39.5,16,41.5,15]],
 [[-26.08,17,-21.08,18,-13.08,19,3.92,19,14.92,18,16.92,17,17.92,16,33.92,-14],[-18.5,15,-12.5,16,9.5,17,33.5,17,37.5,16,40.5,15]],
 [[-26.52,19,-12.52,20,18.48,20,28.48,19,29.48,18],[-20.5,18,-14.5,19,43.5,19,50.5,18,51.5,17]],
 null,
 [[-25.5,19,-17.5,20,16.5,20,26.5,19],[-20.5,18,-14.5,19,39.5,19,48.5,18,49.5,17]],
 null,
 [[-23.38,19,-14.38,20,20.62,20,29.62,19,30.62,18],[-20.5,18,-12.5,19,43.5,19,50.5,18,51.5,17]],
 null,
 [[-30.52,18,-24.52,19,-17.52,20,24.48,20,28.48,19],[-31.5,19,42.5,19,50.5,18,53.5,17]],
 [[-29.19,17,-23.19,18,-14.19,19,21.81,19,29.81,18,30.81,17],[-31.5,16,9.5,17,39.5,17,45.5,16,48.5,15,50.5,13]]
];
// Heel, shank and toe cut from the same ink. A narrow sight line down the
// source trouser avoids bringing parts of the bow, a tie or a claw along.
function setup(q,p){
 const {h,b}=q;
 for(const f of p.feet){
  const {im,l,j}=f,x=f.ankleX??marks[q.tag][q.idx][j],w=im.width;
  const chunky=q.tag==='quai'&&(q.idx===6||q.idx===7),front=j===1;
  const ah=f.ankleY??(b-round(h*(chunky?.071:.061))), ky=f.kneeY??min(ah-.047*h,max(p.top+.021*h,b-.157*h));
  const cut=max(p.top+4,round(ah-.045*h));
  const sole=document.createElement('canvas');sole.width=w;sole.height=b-cut;sole.v10Inked=true;
  const ctx=sole.getContext('2d');ctx.drawImage(im,0,p.top-cut);
  const heel=f.soleProfile??soles[q.ref][j],base=q.tag==='evo'&&q.idx===2&&j? .085 :chunky?.156:.125;
  const L=max(0,round(x-l-h*base)),R=min(w,round(x-l+h*(front?.204:chunky?.153:.118)));
  ctx.clearRect(0,0,L,b-cut);ctx.clearRect(R,0,w-R,b-cut);
  // Read the actual shoe silhouette, including serrated toes, into a small
  // support table for heel strike through roll-off. No per-frame pixel reads.
  const support=new Float32Array(148);
  for(let a=0;a<support.length;a++){
   const r=(a-35)*.01;let low=-1e6;
   for(let i=0;i<heel.length;i+=2)low=max(low,sin(r)*heel[i]+cos(r)*heel[i+1]);
   support[a]=heel.length?low:b-ah-2
  }
  const kneeX=x+(q.root-x)*.092,hipX=x+(q.root-x)*.28;
  const top=p.top,hem=round(ky+.026*h),sz=round(h*(chunky?.098:q.e?.085:.081));
  const thighStart=max(0,round(hipX-sz-l)),thighEnd=min(w,round(hipX+sz-l));
  const shankStart=max(0,round(x-sz-l)),shankEnd=min(w,round(x+sz-l));
  f.joint={x,ah,ky,kneeX,hipX,sole,support,cut,top,hem,thighStart,thighEnd,shankStart,shankEnd,sz}
 }
 p.fitted=true
}
function hermite(a,b,da,db,x){return a+(b-a)*x*x*(3-2*x)+x*(1-x)*(da*(1-x)-db*x)}
// The planted foot travels backwards at actor speed. Stride recovery uses
// a lifted heel, a tucked boot passing the body and a reach before contact.
function stride(u,walk,travel,mass){
 const contact=walk?.56:.325,edge=.48*travel;
 let x=edge-u*travel/contact,turn,lift=0;
 const heel=walk?.12:.21,roll=walk?.37:.63;
 if(u<=contact){
  turn=-heel*(1-smooth(u/(contact*.24)))+roll*smooth((u/contact-.59)/.41);
 }else{
  const t=(u-contact)/(1-contact),vel=-travel*(1-contact)/contact;
  const back=edge-travel-(walk?.018:.073),reach=edge+(walk?.011:.028);
  if(t<.16)x=hermite(edge-travel,back,.16*vel,0,t/.16);
  else if(t<.88)x=lerp(back,reach,smooth((t-.16)/.72));
  else x=hermite(reach,edge,0,.12*vel,(t-.88)/.12);
  const crest=walk?.38:.36,height=walk?.055:(.148-.027*mass);
  lift=t<crest?hermite(0,height,walk?.045:.14,0,t/crest):
    hermite(height,0,0,walk?-.034:-.111,(t-crest)/(1-crest));
  turn=roll+((walk?.49:1.025)-roll)*smooth(t/.24)
    -((walk?.49:1.025)+heel+.025)*smooth((t-.25)/.55)+.025*smooth((t-.8)/.2)
 }
 return {x,turn,lift}
}
function texture(c,f,start,end,y0,y1,ax,ay,bx,by,x,y,X,Y){
 const w=end-start,h=y1-y0;if(w<=0||h<=0)return;
 const dx=bx-ax,dy=by-ay,dX=X-x,dY=Y-y;
 const d=dx*dx+dy*dy,inv=1/sqrt(d*(dX*dX+dY*dY)||1);
 const r=f.joint.sz*(y0===f.joint.top?.92:.81),dist=hypot(dX,dY);
 if(dist<1.5||d<1)return;
 // Constrain embroidery to the volume of its bone. A raw rectangular
 // crop produces spikes through the boot when the heel folds back.
 c.save();c.translate(x,y);c.rotate(Math.atan2(-dX,dY));
 const t=r*.51,b=r*.42;
 c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(-r,-t,0,-t);
 c.quadraticCurveTo(r,-t,r,0);c.lineTo(r*.92,dist-.18*r);
 c.quadraticCurveTo(r*.91,dist+b,0,dist+b);c.quadraticCurveTo(-r*.91,dist+b,-r*.92,dist-.18*r);c.closePath();c.clip();
 c.rotate(Math.atan2(dX,dY));c.translate(-x,-y);
 c.transform(dX*dx/d+dY*dy*inv,dY*dx/d-dX*dy*inv,dX*dy/d-dY*dx*inv,dY*dy/d+dX*dx*inv,x,y);
 c.drawImage(f.im,start,y0-f.joint.top,w,h,f.l+start-ax,y0-ay,w,h);c.restore()
}
const tones=['#483830','#373345','#433436','#4c3d33','#2d3341','#aa865f','#473333','#493330','#512e40',
 '#554032','#633d2a','#542a22','#363341','#443339','#77532f','#36344c','#443355','#643b30','#26324a','#412337','#3e3b3b'];
function leg(c,q,p,m,dx,dy,f,mass,walk){
 const {h,b,root}=q,{j,l}=f,s=j?1:-1;
 const {x,ah,ky,kneeX,hipX,sole,support,cut,top,hem,thighStart,thighEnd,shankStart,shankEnd,sz}=f.joint;
 const speed=m.striding?clamp(m.run):0,u=(m.phase+.5*j)%1;
 const tuck=m.air*(.27+.73*sin(m.k*PI));
 const dart=m.dash*(.54+.46*sin(m.k*PI));
 const brace=m.land*.75+m.hit*.25+m.wind*.52+m.after*.23;
 const tr=walk?.22:.34,a=stride(u,walk,m.stride||tr,mass);
 // Short, weighted recovery under the skirt. The contact phase and
 // horizontal travel stay locked to the same footprint as the sound.
 if(m.i===2){a.lift*=.81;a.turn*=.83}
 const roll=a.turn*speed+(j?-.12:.53)*tuck+(j?.12:.65)*dart,def=support[max(0,min(147,round(roll*100)+35))];
 const spread=walk?.034:.027;
 const X=lerp(x,root+h*(a.x+s*spread),speed)+h*(s*(.068*tuck+.021*brace)-(j?.045:.143)*dart);
 const Y=b-2-h*(a.lift*speed+tuck*(j?.042:.107)+dart*(j?.007:.064))-def;
 // Infer the hip under long skirts. Use a two-link leg with a forward knee
 // in the camera plane, preserving bone widths through compression.
 const origin= min(.693,q.hip-.019);
 const A=lerp(hipX,root+h*(s*.047-.007),speed)+dx,B=b-(1-origin)*h+dy;
 const vx=(X-A)/h,vy=(Y-B)/h,span=max(.06,hypot(vx,vy));
 const neutral=1-origin-(b-ah)/h;
 const len=neutral+.014+(walk?.012:.027)*speed;
 const front=u<(walk?.56:.325);
 const bend=.076*tuck+.042*dart+.038*brace+min(walk?.08:.125,sqrt(max(.00023,len*len-span*span))*.5)*speed*
    (front?(walk?.71:.69):.69+.31*sin(PI*(u-(walk?.56:.325))/(walk?.44:.675)));
 const K=(X+A)*.5+h*bend*vy/span,N=(Y+B)*.5-h*bend*vx/span;
 // Paint the hidden part of the trousers behind the embroidered front.
 const thick=sz*(q.e?1.39:1.33);
 c.save();
 c.beginPath();c.rect(root-h,b-h,2*h,h-2);c.clip();
 c.lineCap=c.lineJoin='round';
 c.beginPath();c.moveTo(A,B);c.lineTo(K,N);c.lineTo(X,Y);
 c.strokeStyle='#160f13';c.lineWidth=thick;c.stroke();
 const tone=q.tag==='quai'?(q.idx===6?'#251a23':q.idx===7?'#352021':'#393035'):(q.lining||tones[q.n]);
 c.strokeStyle=tone;c.lineWidth=thick*.83;c.stroke();
 // Leave a dark rear fold visible when the knee comes out from the coat.
 const near=((q.tag==='quai'&&q.idx===6)||(q.tag==='quai'&&q.idx===7));
 const map=(r,z)=>c.lineTo(A+(K-A)*r+(N-B)*z,B+(N-B)*r+(A-K)*z);
 c.beginPath();map(.05,-.12);map(.56,-.25);map(.98,-.11);
 map(.66,-.09);map(.73,.071);map(.40,-.085);map(.31,.065);
 c.fillStyle=near?'#0e0b12':'#1e141482';c.fill();
 if(near){
   c.beginPath();map(.26,.17);map(.7,-.05);map(.56,.095);map(.92,.037);map(.62,.16);map(.46,.105);
   c.fillStyle=q.idx===6?'#823937':'#a64f20';c.fill()
 }
 // The source drawing starts below the hip when a coat or gauntlet covers it.
 const pt=clamp((top-(b-(1-origin)*h))/(ky-(b-(1-origin)*h)));
 const fromX=lerp(A,K,pt),fromY=lerp(B,N,pt);
 texture(c,f,thighStart,thighEnd,top,hem,hipX,top,kneeX,ky,fromX,fromY,K,N);
 texture(c,f,shankStart,shankEnd,round(ky-.022*h),round(ah+.018*h),kneeX,ky,x,ah,K,N,X,Y);
 c.translate(X,Y);c.rotate(roll);c.drawImage(sole,l-x,cut-ah);c.restore()
}
function draw(c,q,p,m,dx,dy){
 if(!p.fitted)setup(q,p);
 const walk=m.action==='walk';
 const mass=q.tag==='quai'?([.48,.25,.85,.38,.6,.68,.89,1,.24][q.idx]):
  (q.n===9||q.n===20?.78:q.n===6?.04:q.n>=12&&q.n<=18?.11:.37);
 // In the drawing the viewer is on the actor's left. Far leg first.
 leg(c,q,p,m,dx,dy,p.feet[1],mass,walk);
 leg(c,q,p,m,dx,dy,p.feet[0],mass,walk)
}
globalThis.Q20Feet=Object.freeze({draw});
})();

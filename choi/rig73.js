// QUẬN 444 • the original six silhouettes, retargeted from the NB3 isometric rig.
// Coordinates in this file refer to a 400-unit-high copy of each source cel.
// Cache only cut pieces. Foot positions, joints and weapon pivots are continuous.
(()=>{
 'use strict';
 const G=globalThis,PI=Math.PI,T=PI*2, lim=v=>Math.max(0,Math.min(1,v));
 const mix=(a,b,k)=>a+(b-a)*k,soft=k=>(k=lim(k),k*k*(3-2*k));
 const beat=(k,a,b,d)=>soft((k-a)/(b-a))*soft((d-k)/(d-b));
 const data=[
  {key:'human-idle',belt:[93,249],neck:[94,120],arm:[43,166],elbow:[27,218],wrist:[37,264],ink:'#362820',fabric:'#6f623b',
   legs:[[70,259,55,331,54,372,0,99],[118,259,122,331,124,372,98,180]],hem:246,
   cuts:{
    hat:[0,0,180,0,180,129,120,132,69,118,23,112],
    body:[31,109,70,106,131,121,149,144,160,190,147,231,152,264,47,264,46,208,54,164,20,144],
    upper:[0,153,35,134,68,150,55,206,44,228,0,231],
    lower:[0,207,46,206,51,246,42,254,14,254],
    fist:[15,251,40,245,61,256,56,284,10,284]}},
  {key:'duy-idle',belt:[128,251],neck:[132,169],arm:[60,197],elbow:[57,238],wrist:[67,281],ink:'#291a1b',fabric:'#4b372c',
   legs:[[103,261,95,324,83,371,50,119],[151,261,159,324,151,371,118,201]],hem:251,
   cuts:{
    hat:[0,0,244,0,244,165,187,179,162,181,62,149,11,144],
    body:[66,151,180,173,194,237,171,266,77,263,78,211,64,201],
    upper:[15,146,69,151,107,178,91,215,75,236,38,234,17,204],
    lower:[40,220,71,224,80,263,50,273,38,262],
    fist:[48,267,75,257,90,264,89,292,80,301,47,300],
    cloth:[0,202,49,197,48,263,60,338,0,349]}},
  {key:'dung-new',belt:[165,264],neck:[177,131],arm:[131,170],ink:'#382329',fabric:'#554057',
   legs:[[130,269,83,325,50,371,0,156],[192,269,221,322,218,371,155,285]],hem:253,
   cuts:{
    hat:[61,0,287,0,287,77,248,77,230,138,183,143,122,127,71,117],
    body:[102,127,160,123,190,139,182,167,161,186,179,209,207,210,235,264,175,283,87,263,84,215],
    pack:[0,113,131,113,127,145,103,177,99,222,73,282,0,278],
    gun:[100,167,119,145,140,141,171,166,195,171,213,158,230,130,250,118,250,76,339,76,339,198,277,195,249,231,221,214,217,198,165,215,127,199]}},
  // The powered-up photographer shares Dũng's proportions. The viewfinder
  // rides on the glasses and the camera pivots at the rolled sleeve.
  {key:'dung-evo',belt:[163,264],neck:[176,131],arm:[135,169],ink:'#321e25',fabric:'#493342',
   legs:[[127,266,82,316,43,371,0,155],[192,268,225,312,219,370,156,285]],hem:257,
   cuts:{
    hat:[66,0,280,0,278,72,253,80,253,115,232,117,218,145,183,144,132,130,70,118],
    lens:[224,91,246,90,248,109,227,110,224,108],
    cap:[75,0,268,0,269,61,262,70,253,77,239,82,245,65,234,52,210,52,172,63,134,79,109,95,104,115,76,116],
    earpad:[113,99,119,90,129,87,138,90,143,99,138,112,128,119,116,113],
    knee:[211,302,217,295,239,295,249,301,250,318,244,326,216,326,211,322],
    glass:[296,154,300,141,305,134,318,128,328,132,335,145,335,168,327,179,317,185,306,181,299,172],
    // Uncut toes and buckles survive extreme angles at the top of a jump.
    sole0:[13,355,68,355,66,367,82,374,82,401,7,401,7,373],
    sole1:[190,356,248,355,258,365,283,370,283,401,186,401],
    lower0:[45,309,84,319,98,327,79,346,62,371,17,368],
    lower1:[189,317,241,300,251,331,247,362,233,375,194,373,182,332],
    body:[92,142,138,128,180,139,206,152,209,165,183,177,117,186,117,197,159,213,180,216,201,208,206,225,220,233,227,255,202,263,190,268,165,268,155,279,88,255,88,210],
    pack:[0,117,115,117,123,137,114,150,108,181,92,210,88,258,73,273,0,278],
    gun:[109,173,117,157,130,149,142,151,164,172,184,178,206,169,218,155,221,129,252,112,253,75,338,75,338,193,281,192,257,207,243,224,225,228,202,216,201,204,179,214,166,215,129,199,113,188]}},
  {key:'linh-new',belt:[141,244],neck:[151,145],arm:[177,183],ink:'#281e2b',fabric:'#453548',
   legs:[[120,249,82,316,52,373,0,139],[163,249,189,316,205,373,137,272]],hem:235,
   cuts:{
    hat:[46,24,196,26,218,94,216,153,157,153,112,149,60,147],
    body:[77,155,124,138,167,151,186,175,176,220,199,257,135,255,89,278,59,287,77,248,106,228,116,189],
    pack:[0,62,58,76,67,149,60,180,101,213,94,254,52,253,0,154],
    hand:[50,153,104,147,152,148,150,172,134,181,93,196,61,188],
    bow:[199,0,314,0,315,254,236,328,214,310,239,261,265,233,278,186,254,186,236,205,183,206,169,164,268,160,293,158,273,109,246,67,212,35]}},
  {key:'linh-evo',belt:[254,235],neck:[258,151],arm:[285,179],ink:'#24253e',fabric:'#536698',
   legs:[[216,259,176,328,152,378,112,235],[271,259,309,328,328,378,244,378]],hem:261,
   cuts:{
    hat:[171,41,298,41,305,106,297,153,251,150,204,145,166,141],
    body:[183,157,226,144,272,149,292,178,288,221,324,273,272,281,253,306,187,299,136,318,169,269,209,225,212,191],
    pack:[0,0,175,0,179,135,221,177,200,211,146,198,72,192,0,162],
    cloth:[0,219,104,201,136,176,215,176,192,236,118,282,81,359,0,354],
    hand:[157,157,205,146,265,144,267,162,245,173,194,187,160,180],
    bow:[304,0,453,0,459,306,328,309,333,257,390,205,394,177,367,181,350,196,310,194,281,178,277,157,390,155,397,137,375,117,333,58,306,44]}}
 ];
 function polygon(c,path,col){
  c.beginPath();c.moveTo(path[0],path[1]);
  for(let i=2;i<path.length;i+=2)c.lineTo(path[i],path[i+1]);
  c.closePath();if(col){c.fillStyle=col;c.fill()}
 }
 function oval(c,x,y,w,h,col){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,T);c.fill();
 }
 function line(c,x,y,a,b,w,col){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineCap='round';c.strokeStyle=col;c.lineWidth=w;c.stroke();
 }
 function cut(im,p){
  const xs=p.filter((_,i)=>!(i%2)),ys=p.filter((_,i)=>i%2);
  const x=Math.floor(Math.min(...xs)),y=Math.floor(Math.min(...ys));
  const w=Math.ceil(Math.max(...xs))-x,h=Math.ceil(Math.max(...ys))-y;
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const c=cv.getContext('2d');c.translate(-x,-y);polygon(c,p);c.clip();
  c.drawImage(im,0,0,400*im.naturalWidth/im.naturalHeight,400);
  return {cv,x,y};
 }
 function prepare(r,im){
  if(r.im===im)return r.inked;
  const p={};for(const k in r.cuts)p[k]=cut(im,r.cuts[k]);
  for(let j=0;j<2;j++){
   const [,,x,y,u,v,l,h]=r.legs[j];
   
   // Bias the inner seam toward the crotch so each moving thigh keeps its pocket.
   const folded=[
    [[55,253,100,253,99,299,84,346,25,346,25,288,54,279],[98,253,147,253,150,284,160,310,156,345,98,345]],
    [[91,254,121,254,122,340,58,340,58,303,91,296],[119,252,166,252,179,299,178,340,120,340]],
    [[91,264,158,265,157,294,102,352,28,339,48,305],[156,262,229,262,253,285,255,341,186,341,190,310,155,296]],
    [[86,258,154,272,153,293,101,335,72,338,54,324,60,289],[153,265,216,260,247,280,248,316,243,325,225,328,187,312,151,294]],
    [[83,251,140,244,139,283,93,344,49,337],[141,246,171,242,203,268,218,339,171,342,136,283]],
    [[198,287,244,287,222,308,174,353,143,339],[265,270,306,270,327,329,301,343,274,297]]
   ][data.indexOf(r)][j];
   p['upper'+j]=cut(im,folded);
   p['lower'+j]??=cut(im,[Math.max(l,x-45),y-15,Math.min(h,x+(r===data[4]&&j?26:43)),y-15,Math.min(h,u+21),v+3,Math.max(l,u-21),v+3]);
   p['sole'+j]??=cut(im,[Math.max(l,u-32),v-17,Math.min(h,u+27),v-17,Math.min(h,u+59),401,Math.max(l,u-39),401]);
  }
  if(r===data[1]&&assets['duy-attack']?.naturalWidth){
   p.claw=cut(assets['duy-attack'],[295,353,318,334,362,335,419,348,425,400,296,400]);
  }
  r.im=im;return r.inked=p;
 }
 function paint(c,p,x=0,y=0,a=0,u=x,v=y,sx=1,sy=1){
  c.save();c.translate(u,v);if(a)c.rotate(a);if(sx!==1||sy!==1)c.scale(sx,sy);
  c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function link(c,p,x,y,X,Y,a,b,A,B,width=1){
  const len=Math.hypot(X-x,Y-y),to=Math.hypot(A-a,B-b),ang=Math.atan2(B-b,A-a),src=Math.atan2(Y-y,X-x);
  c.save();c.translate(a,b);c.rotate(ang);c.scale(to/len,width);c.rotate(-src);
  c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function leg(c,r,p,j,f,m,shadow){
  const [hx,hy,kx,ky,ax,ay]=r.legs[j];
  let [x,y,u,v,X,Y,tilt]=f;
  // Keep the short shin from telescoping through the brass knee brace.
  if(p.knee){
   const length=Math.hypot(u-x,v-y);
   const ratio=Math.min(1,76/Math.max(1,length));
   u=x+(u-x)*ratio;v=y+(v-y)*ratio;
  }
  // Underpaint trouser folds and the ankle cuff behind the overlapping cuts.
  const w=m.i===2&&m.evo?24:m.i===0?39:35;
  line(c,x,y,u,v,w,r.ink);line(c,u,v,X,Y,w*.78,r.ink);
  link(c,p['upper'+j],hx,hy,kx,ky,x,y,u,v);
  link(c,p['lower'+j],kx,ky,ax,ay,u,v,X,Y);
  if(p.knee)paint(c,p.knee,230,311,Math.atan2(X-u,Y-v)*-.28,u+5,v,1,1);
  paint(c,p['sole'+j],ax,ay,tilt,X,Y,1-.09*Math.abs(m.dy));
 }
 // Measured heel extents, toe extents and tread depths at the ankle pivot.
 // The oblique ground is evaluated at the active support point as the boot rolls.
 const treads=[
  [[31,31,27],[26,52,25]],[[31,30,28],[30,42,25]],
  [[38,26,29],[25,55,27]],[[35,33,28],[29,58,29]],
  [[26,23,25],[17,53,23]],[[24,29,22],[18,46,22]]
 ];
 function feet(r,m,j){
  const {i,evo,dx,dy,s,run,phase,land,air,dash,launch,hit,sink,axis,stance}=m;
  const [,hy,,ky,,ay]=r.legs[j],side=j?1:-1;
  const back=dy<-.4,leg=j!==+back?s.l:s.r;
  const swing=Math.cos((phase+(j!==+back?.5:0))*T),cur=Math.sin((phase+(j!==+back?.5:0))*T);
  const x=axis+side*(19+10*Math.abs(dy)),y=hy+sink;
  const [heel,tip,thick]=treads[2*i+(+evo)][j];
  let X=side*(32+stance*(i?45:33)),Y=400-thick;
  if(i===0)X+=side*dx*(23*m.act+29*m.heavy)+dx*14*m.rush;
  let toe=0,bend=0;
  if(run){
   const stride=(phase+(j!==+back?.5:0))%1;
   // Linear support travel follows the same span as the world-space player.
   // The airborne ankle returns along a cubic curve, as in the reference run.
   const support=(.25-stride)*m.travel;
   const cycle=m.travel*(soft((stride-.5)*2)-.5)*.5;
   const lane=side*3*7.3*dy*(back?-1:1);
   const forward=(stride<.5?support:cycle)*dx+lane;
   const depth=leg.ankle[1]-.4472*(-side*(m.run?3:4.35)*dx);
   // A foot stays at ground height from contact to passing. Lift the
   // other boot independently. The knee leads the ankle on its return.
   const lift=cur>=0?0:Math.max(0,(-depth-1.4+dy*swing*4.2)*8.8)*soft(-cur*3);
   X=mix(X,forward+side*11*dx,run);
   Y+=run*(dy*(stride<.5?support:cycle)*.53-lift);
   bend=(leg.knee[0]-(leg.hip[0]+leg.ankle[0])*.5)*6.4*run;
   toe=run*dx*(.425*Math.max(0,-cur)-.145*Math.max(0,swing)+.21*beat(stride,.31,.51,.68));
   const pivot=(toe<0?-heel:tip)*(1-.09*Math.abs(dy));
   const contact=1-soft(-cur*3);
   const sin=Math.sin(toe),cos=Math.cos(toe);
   // Hold the pivot fixed through heel strike and toe-off. The far boot
   // leaves the pavement only after the other heel is bearing weight.
   Y+=contact*(thick*(1-cos)-pivot*sin);
   X+=contact*(pivot*(1-cos)+thick*sin);
  }
  if(air||dash){
   const apex=beat(m.k,0,.46,.94),stride=air||dash;
   const tuck=air*(.16+.46*launch+.65*apex)+dash*.77;
   X=mix(X,side*(28+dx*(21+32*tuck))-dx*(dash*33+air*14),stride);
   Y-=tuck*(j?44:53)+air*apex*(j?27:3)-side*dy*27*stride;
   bend+=tuck*(j?54:29)*dx;
   if(air&&j)bend+=20*apex*dx;
   toe+=tuck*(j?-.22:.63);
  }
  const flex=Math.max(0,sink)*.8+land*15+hit*8;
  const u=(x+X)*.5+bend+dx*flex*(j?1:1-.72*m.heavy);
  const v=(y+Y)*.5+(ky-(hy+ay)*.5)*.52-(X-x)*.2*dx*(1-m.heavy)-air*(j?34:6)*beat(m.k,0,.46,.93);
  return [x,y,u,v,X,Y,toe,leg.ankle[2]];
 }
 // Front view. The inner face is paired about its nose bridge, retaining
 // the existing crown, hats, pins, asymmetric bangs and collar underneath.
 function fieldHat74(c,p,mid,back){
  // Level the field hat's tilted brim without mirroring the hardware.
  c.save();c.translate(mid,back?77:75);c.rotate(.285);c.translate(-170,-76);
  paint(c,p.cap);c.restore();
 }
 function frontHead(c,m,r,p){
  const {i,evo}=m;
  if(p.lens){
   // Join at the bridge. Both sides share one continuous hat and chin.
   const mid=171;
   for(let d of [-1,1]){
    c.save();c.translate(mid,0);c.scale(d,1);
    c.drawImage(p.hat.cv,113-p.hat.x,40,105,104,-69,40,69.5,104);
    c.restore();
   }
   fieldHat74(c,p,mid,false);
   paint(c,p.lens,236,100,0,188,99,1.35,1.38);
   return;
  }
  const [cx,base,x,y,w,h]=[
   [95,125,62,54,69,74,69],
   [128,170,77,61,79,107,73],
   [172,140,144,66,82,74,80],
   [172,139,142,67,79,73,80],
   [147,147,104,76,76,75,86],
   [251,151,220,92,66,60,102]
  ][2*i+(+evo)];
  const a=p.hat,w1=w*.84;
  c.save();
  const shift=cx-(x+w*.54);
  c.translate(shift,0);
  paint(c,p.hat);
  c.restore();
  c.save();c.beginPath();c.ellipse(cx,base-h*.54,w1+4,h*.56,0,0,T);
  c.clip();
  for(let n of [1,-1]){
   c.save();c.translate(cx,base-h);c.scale(n,1);
   c.drawImage(a.cv,x-a.x,y-a.y,w,h,-w1-.4,0,w1+1,h);
   c.restore();
  }
  c.restore();
 }
 function rearHead(c,m,r,p){
  const {i,evo,dx}=m;
  if(p.lens){
   // The crown, leather band and ear pads wrap around the back, keeping
   // hair between the hat and the developer. No reflected face.
   c.save();c.translate(170-7*dx,0);
   oval(c,0,89,63,50,'#16111a');
   oval(c,0,82,58,51,'#251e2a');
   for(let n=-3;n<=3;n++){
    const x=n*14,y=111-1.1*n*n;
    polygon(c,[x-14,73,x+6,69,x+11,y+15,x+2,y+24,x-9,y],n%2?'#1b1520':'#261c29');
    line(c,x-2,91,x+3,110-1.2*n*n,4,'#342737');
   }
   fieldHat74(c,p,0,true);
   for(const d of [-1,1]){
    c.save();c.scale(d,1);paint(c,p.earpad,128,102,0,-55,99);c.restore();
   }
   c.restore();return;
  }
  // Retain the actual hats, hair crowns, rim, spines and headset. On a
  // rear view their lower half is occluded by dark hair or the backplate.
  const a=i===0?evo?[124,110,65,59,69]:[95,83,58,47,65]:
     i===1?evo?[175,99,59,42,79]:[186,100,60,42,79]:
     evo?[249,116,54,43,82]:[150,110,54,47,69];
  const [cx,cy,w,h,edge]=a;
  c.save();c.translate(-8*dx,0);
  oval(c,cx,cy,w,h,'#160f1c');
  oval(c,cx-4,cy-5,w-5,h-6,i===2?'#362633':evo&&i===0?'#44332e':'#23212b');
  for(let n=-3;n<4;n++){
   const u=cx+n*w*.21;
   polygon(c,[u-13,cy-15,u+6,cy-22,u+10,cy+h*.43,u+3,cy+h*.95-2*n*n,u-8,cy+h*.72],n%2?'#221c26':'#191622');
  }
  // Fold the hair-bearing part of the crown behind the skull. Reusing its
  // actual locks keeps the pixel highlights and removes all frontal features.
  const tex=i===0?evo?[52,39,44,121]:[35,8,71,64]:i===1?evo?[151,81,17,95]:[146,79,20,99]:evo?[212,77,33,120]:[78,69,45,112];
  const [tx,ty,tw,th]=tex;
  c.save();c.beginPath();c.ellipse(cx,cy,w+2,h+1,0,0,T);c.clip();
  for(let n of [-1,1]){
   c.save();c.translate(cx,cy-h);c.scale(n,1);
   c.drawImage(p.hat.cv,tx-p.hat.x,ty-p.hat.y,tw,th-ty,-w-1,0,w+2,2*h);c.restore();
  }
  c.restore();
  c.save();c.beginPath();c.rect(-100,-50,600,edge+50);c.clip();
  paint(c,p.hat);c.restore();
  if(i===1&&!evo){
   c.save();c.beginPath();c.ellipse(cx,cy-24,w+28,17,-.115,0,T);c.clip();
   c.translate(cx,cy-24);c.rotate(-.11);
   for(let n of [-1,1]){
    c.save();c.scale(n,1);c.drawImage(p.hat.cv,45,39,57,28,-78,-19,81,39);c.restore();
   }
   c.restore();
   line(c,cx-65,cy-1,cx+68,cy-17,4,'#392327');
  }
  c.save();c.beginPath();c.rect(-100,edge-.6,cx+100-w*.48,140);c.clip();paint(c,p.hat);c.restore();
  if(i===0&&evo){
   for(let k=0;k<3;k++){
    const y=91+14*k;
    polygon(c,[93,y-9,147,y,172,y+12,112,y+7],'#1c1518');
    line(c,95,y-8,151,y+2,2,'#775444');
   }
  }
  c.restore();
 }
 function arm(c,m,p,r,j){
  const {evo,dx,dy,run,phase,t,air,dash,wind,snap,settle,step,land,hit,charge,act}=m;
  const [sx,sy]=r.arm,[ex,ey]=r.elbow,[wx,wy]=r.wrist;
  const side=j?1:-1,rev=dy<-.4,limb=j!==+rev?m.s.l:m.s.r;
  const {rise,rush,rake,heavy}=m;
  const hand=m.move==='ult'?0:step===1&&m.move==='attack'?0:1;
  const swing=Math.cos(T*phase)*side,reach=(j===hand?1:0);
  const jab=reach*snap,fight=act*.85;
  const x=r.belt[0]+side*(48+Math.abs(dy)*9)+(j?4:63)*jab*dx,y=sy+side*3;
  let a=x+side*13+(limb.elbow[0]-limb.shoulder[0])*6*run;
  let b=y+46+3*Math.sin(t*3+side)-run*(14+10*Math.abs(swing));
  let A=a+side*2+dx*(limb.hand[0]-limb.elbow[0])*6.5*run;
  let B=b+(evo?41:48)-run*(45+32*swing);
  a+=dx*(side*(air*45+dash*61)-19*wind+74*jab+9*settle-16*hit);
  b+=dy*jab*29-43*jab-17*charge-26*air-12*dash;
  A+=dx*(side*(air*50+dash*86)-18*wind+155*jab+31*fight-27*hit+15*settle);
  B+=dy*jab*62-(step===2?146:step===1?67:90)*jab-58*fight-26*wind-68*charge-58*air-53*dash-33*hit;
  if(reach&&heavy>0){
   // Distinct finishing paths. The third punch leads with the elbow before
   // rising above eye level. Rush is a straight drive. V rakes downward.
   const boost=rise+rush+rake;
   const ax=x+dx*(rise*73+rush*81+rake*74)/boost;
   const ay=y+(-rise*44-rush*34+rake*13)/boost;
   const fx=x+dx*(rise*108+rush*156+rake*146)/boost;
   const fy=y+(-rise*141-rush*74+rake*14)/boost;
   a=mix(a,ax,heavy);b=mix(b,ay+dy*20,heavy);
   A=mix(A,fx,heavy);B=mix(B,fy+dy*52,heavy);
  }else if(!reach&&heavy>0){
   a-=dx*34*heavy;A-=dx*42*heavy;B+=26*heavy;
  }
  if(dx<.01){A-=side*jab*19;B+=jab*47}
  // Clamp the reach of each bone before fitting the glove. A long swing
  // is driven by the shoulder and hips rather than growing the fist.
  const first=Math.min(1,((evo?55:64)+reach*heavy*22)/Math.max(1,Math.hypot(a-x,b-y)));
  a=x+(a-x)*first;b=y+(b-y)*first;
  const last=Math.min(1,((evo?54:61)+reach*heavy*20)/Math.max(1,Math.hypot(A-a,B-b)));
  A=a+(A-a)*last;B=b+(B-b)*last;
  line(c,x,y,a,b,36,r.fabric);line(c,a,b,A,B,32,r.ink);
  line(c,a,b,A,B,22,r.fabric);
  link(c,p.upper,sx,sy,ex,ey,x,y,a,b);
  link(c,p.lower,ex,ey,wx,wy,a,b,A,B);
  {
   const scale=1+.24*jab*dy+.19*jab;
   const ang=Math.atan2(a-A,B-b);
   oval(c,A,B,17*scale,17*scale,r.ink);
   if(evo&&p.claw&&jab>.19){
    const d=.32+.46*soft((jab-.19)/.58);
    paint(c,p.claw,335,351,ang+.65,A,B,d,d);
   }else paint(c,p.fist,wx,wy,.77*ang,A,B,scale,scale);
   if(jab>.22&&heavy&&dx>.1){
    c.save();c.globalAlpha*=jab*.82;
    const hue=evo?'#c3ff64':'#ffbc71';
    for(let n=-1;n<=1;n++){
     const X=A+23+10*n,Y=B+12*n;
     if(rise)polygon(c,[X-12,Y+94,X+7,Y+47,X+13,Y-28,X+3,Y+39],hue);
     if(rush)polygon(c,[X-95,Y+29,X+28,Y-11,X-14,Y+7],hue);
     if(rake)polygon(c,[X-97,Y-54,X-37,Y-32,X+36,Y+15,X-35,Y-24],hue);
    }
    c.restore();
   }
  }
 }
 const gems=['#d8f9ff','#eeb2ff','#73eaff'];
 function crystal(c,id,x,y,r,a){
  c.save();c.translate(x,y);c.rotate(a);
  const hue=gems[id],outline=['#2985b2','#751fc9','#224fc0'][id];
  polygon(c,[-r,0,0,-r*1.7,r,0,0,r*1.7],hue);
  c.lineWidth=2;c.strokeStyle=outline;c.stroke();
  polygon(c,[-r,0,0,-1.55*r,.25*r,-r*.32,0,.4*r],'#fff');
  polygon(c,[0,.4*r,r*.88,0,0,1.5*r],outline);c.restore();
 }
 function gear(c,m,p,r){
  const {i,evo,dx,dy,run,t,phase,land,air,hit,dash,wind,snap,settle,act,charge,move,k}=m;
  const [x,y]=r.arm,turn=Math.abs(dy),angle=.48*dy+.028*Math.sin(t*3.3)+.1*run*Math.sin(phase*T-.25);
  const select=move==='ult',skill=move==='skill'||move==='support';
  c.save();
  const frontal=turn**6;
  c.translate(x-frontal*(i===1?11:16),y+frontal*8);
  const focus=act*beat(k,0,.27,.81),discharge=act*beat(k,.29,.36,.55);
  const pitch=angle+(i===1?(evo?.26:.39):.48)*(1-focus)+.12*wind-.18*snap+.14*settle+.4*dash+.21*land-.37*charge-.41*air-.32*hit-(select?.6:skill?.15:0)*act;
  const depthScale=1-turn*(.23+(i===2?.16:.30)*turn**4);
  c.rotate(p.lens?pitch*(1-frontal*.73):pitch);c.scale(depthScale,1);c.translate(-x,-y);
  if(i===1){
   line(c,x,y,x+49,y+9,evo?28:21,r.fabric);
   const lx=evo?315+7*wind-9*snap:315,ly=155;
   paint(c,p.gun,x,y,0,x+7*wind-9*snap,y);
   const w=11*(1+.30*frontal);
   if(evo&&turn<=.8){
    c.save();c.translate(lx,ly);c.rotate(.04);c.beginPath();
    c.ellipse(0,1,17,25,0,-1.25,1.4);
    c.strokeStyle='#5dfce9';c.lineWidth=3+snap*2;c.stroke();
    c.restore();
   }
   if((skill||select)&&act>.01){
    c.save();c.translate(lx,ly);c.globalAlpha*=act;
    if(select){
     c.translate(-47,-86-62*soft(k/.63));c.rotate(.4*k-.23);
     c.fillStyle='#17131c';c.fillRect(-20,-27,40,54);
     c.fillStyle='#ffcd7a';c.fillRect(-17,-23,34,46);
     c.fillStyle='#463445';c.fillRect(-13,-19,26,31);
    }else{
     c.rotate(k*2);c.strokeStyle='#6cffee';c.lineWidth=4;
     c.beginPath();
     for(let n=0;n<6;n++){
      const a=n*T/6,d=24+k*52;
      c.lineTo(Math.cos(a)*d,Math.sin(a)*d);
     }
     c.closePath();c.stroke();
     const pulse=beat(k,.12,.34,.75);
     if(pulse){
      c.globalAlpha*=pulse;
      for(let n=0;n<6;n++){
       const a=n*T/6,d=39+n%2*36;
       line(c,0,0,d*Math.cos(a),d*Math.sin(a),6,'#94fff0');
      }
     }
    }
    c.restore();
   }
   // Keep the painted optical glass in profile. Foreshorten the brass
   // barrel towards a circular lens when it points at the viewer.
   if(evo&&turn>.8){
    c.save();c.translate(lx-9,ly);c.scale(1/depthScale,1);
    oval(c,0,0,31,31,'#1a121a');oval(c,0,0,28,28,'#ce8c44');
    paint(c,p.glass,316,157,.09,0,0,1.28,.96);c.restore();
   }else if(!evo){
    oval(c,lx,ly,w*(1+turn*.62),w*1.63,'#141323');
    oval(c,lx,ly,w*.76*(1+turn*.62),w*1.36,'#31a39d');
    oval(c,lx+2,ly,w*.64*(1+turn*.62),w*1.13,'#112e39');
    oval(c,lx+4,ly-6,3,7,'#dffff2');
   }
   if(discharge){
    c.save();c.globalAlpha*=discharge;
    polygon(c,[lx-27,ly,lx-6,ly-8,lx+3,ly-52,lx+9,ly-9,lx+63,ly,lx+8,ly+7,lx,ly+47,lx-6,ly+7],'#fffcc6');
    oval(c,lx,ly,w*1.4,w*1.8,'#fff');c.restore();
   }
  }else{
   const [a,b,u,v,X,Y,H]=evo?[323,48,341,269,410,164,252]:[217,31,220,294,286,169,139];
   const id=m.move==='support'?0:G.Q444Next?.state?.crystal||0,hue=gems[id];
   // Convert the drawing hand to bow space before pinning the nock.
   // Both string segments release against the same contact frame.
   const pull=act*(soft(k/.26)-soft((k-.33)/.097));
   const handPitch=.83*(1-focus)-.14*wind-.23*snap+.15*dash+.06*run*Math.cos(T*phase);
   const ux=H-57+Math.cos(handPitch)*57-12*snap-x+frontal*16;
   const uy=(evo?160:163)+Math.sin(handPitch)*57-y-frontal*8;
   const aimX=x+(ux*Math.cos(pitch)+uy*Math.sin(pitch))/depthScale;
   const aimY=y-ux*Math.sin(pitch)+uy*Math.cos(pitch);
   const nock=mix(a-4,aimX,pull)+snap*7*Math.sin(43*k),notch=mix(Y-11,aimY,pull);
   for(const [sx,sy] of [[a,b],[u,v]]){
    line(c,sx,sy,nock,notch,4,'#231629');line(c,sx,sy,nock,notch,1.6,hue);
   }
   paint(c,p.bow);
   if(act&&!select&&k<.48){
    const dep=soft((k-.34)/.14)*95,tip=X+(evo?87:62)+dep;
    line(c,nock+dep,notch,tip,Y-15,8,'#1b2140');
    line(c,nock+dep,notch,tip,Y-15,4,hue);
    polygon(c,[tip-22,Y-26,tip+6,Y-15,tip-22,Y-5,tip-16,Y-15],hue);
   }
   if(skill&&k>.23&&k<.79){
    const shot=soft((k-.26)/.49),sx=X+shot*166;
    c.save();c.globalAlpha*=1-soft((k-.53)/.26);
    line(c,X-5,Y-13,sx,Y-13,10,hue);
    line(c,X-5,Y-13,sx,Y-13,4,'#fff');
    for(let n=-1;n<=1;n++){
     const q=shot*56*n;
     crystal(c,id,sx-13*Math.abs(n),Y-13+q,14-3*Math.abs(n),1.57+n*.46);
    }
    c.restore();
   }
  }
  c.restore();
  if(i===2&&select&&act){
   const id=G.Q444Next?.state?.crystal||0;
   c.save();c.globalAlpha*=act;
   for(let n=0;n<3;n++){
    const a=(n-id)*T/3+4.25*k-2.1;
    crystal(c,n,r.belt[0]+Math.cos(a)*151,161+Math.sin(a)*102-28*act,n===id?24:14,a*.27);
   }
   c.restore();
  }
  if(i===2){
   const a=evo?252:139,b=evo?156:159;
   paint(c,p.hand,a-57,b+4,.83*(1-focus)-.14*wind-.23*snap+.15*dash+.06*run*Math.cos(T*phase),a-57-12*snap,b+4);
  }
 }
 function opticGlow74(c,x,y,r,amount){
  const glow=c.createRadialGradient(x,y,0,x,y,r);
  glow.addColorStop(0,'rgba(75,255,213,'+amount+')');
  glow.addColorStop(1,'rgba(50,250,210,0)');
  oval(c,x,y,r,r,glow);
 }
 // The exposure meter reacts to the shutter, including from behind.
 // Its motion is purely visual, independent of the ammo counter.
 function filmPack74(c,p,m,back){
  c.save();
  if(back){c.translate(182,205);c.rotate(-.12);c.scale(1.1,.9);c.translate(-98,-202)}
  else{
   c.translate(96,190-5*m.run*Math.cos(T*m.phase));
   c.rotate(.045*Math.sin(m.t*3)-.105*m.run);c.translate(-96,-190);
  }
  paint(c,p.pack);
  const light=Math.max(m.snap,m.charge),level=2+Math.round(1.6*light+.44*Math.sin(3*m.t));
  c.fillStyle='#0e2b30';c.fillRect(43,174,30,17);
  for(let j=0;j<4;j++){
   c.fillStyle=j<level?'#78ffe4':'#266661';
   c.fillRect(45+7*j,185-3*j,5,5+3*j);
  }
  line(c,42,209,51,209,3,'#4be8d5');
  line(c,64,209,73,209,3,'#4be8d5');
  if(light>.08)opticGlow74(c,58,182,32,light*.64);
  c.restore();
 }
 function torso(c,r,p,m){
  const {i,evo,dx,dy,axis,sink,t,phase,run,charge,land,air,dash,hit,act,snap,tilt}=m;
  const [x,y]=r.belt,[a,b]=r.neck,back=dy<-.42;
  c.save();c.translate(axis,y+sink);c.rotate(tilt);c.translate(-x,-y);
  const flutter=.13*Math.sin(t*5-.8)+run*(.25+.12*Math.cos(T*phase))+dash*.63+.35*charge;
  const pack=()=>{if(p.pack)paint(c,p.pack,x-67,y-74,i===2&&evo?-.16*Math.sin(t*7)+.32*charge:.045*Math.sin(t*3)-.105*run, x-67+(back?47:0),y-74-5*run*Math.cos(T*phase))};
  if(p.cloth&&!back)paint(c,p.cloth,x-66,y-47,flutter);
  if(!back){if(p.lens)filmPack74(c,p,m,false);else pack()}
  if(i===0&&dy<.9)arm(c,m,p,r,1);
  else if(back)gear(c,m,p,r);
  oval(c,x,y-35,52,49,r.fabric);
  if(p.lens){
   polygon(c,[109,168,152,146,207,162,208,203,200,225,130,230,100,204],'#211820');
   polygon(c,[111,167,161,156,203,167,201,219,129,224,106,209],'#423041');
   line(c,168,178,168,217,6,'#1b141d');
   line(c,182,177,185,219,4,'#8b582d');
  }
  paint(c,p.body,x,y,0,x,y,1+Math.abs(dy)*.055);
  if(p.lens){
   // Hide the painted sleeve on the source chest behind the live arm.
   polygon(c,[109,164,130,151,155,169,180,181,197,177,205,200,170,218,150,211,111,191],'#231824');
   line(c,118,183,144,162,25,'#493441');
   line(c,121,205,158,176,9,'#805036');
   line(c,159,177,190,174,5,'#ad793e');
  }
  if(back&&i===0){
   c.save();c.beginPath();c.ellipse(x,y-42,50,48,0,0,T);c.clip();
   const from=evo?p.upper:p.body;
   c.drawImage(from.cv,0,0,from.cv.width,from.cv.height,x-53,y-94,106,104);c.restore();
   line(c,x-32,y-74,x+35,y-69,7,r.ink);
   line(c,x-34,y-20,x+38,y-16,5,r.ink);
   line(c,x,y-68,x,y-24,3,r.ink);
  }
  c.save();c.translate(a,b);c.rotate(-.6*tilt+.023*Math.sin(t*2.8-.56)+.08*hit-.07*charge);
  c.translate(-a,-b-2*Math.sin(t*3)+4*land);
  if(back)rearHead(c,m,r,p);else if(dy>.96)frontHead(c,m,r,p);else paint(c,p.hat);
  if(p.lens&&!back){
   const cx=dy>.96?188:236,pulse=Math.max(snap,charge);
   opticGlow74(c,cx,99,28+9*pulse,.32+.36*pulse);
   if(pulse>.04)line(c,cx-22*pulse,99,cx+22*pulse,99,2.5,'#cbffff');
  }
  c.restore();
  if(i===0){if(dy>=.9)arm(c,m,p,r,1);arm(c,m,p,r,0)}else if(!back)gear(c,m,p,r);
  if(back){if(i!==1)pack();if(p.cloth)paint(c,p.cloth,x-66,y-47,flutter,x-33,y-47);
   if(p.lens)filmPack74(c,p,m,true);
   else if(i===1)paint(c,p.pack,x-65,y-62,-.12,x+20,y-59,1.1,.9);
  }
  c.restore();
 }
 function draw(c,o){
  if(o.i>=3)return !!G.Q72Art?.rig?.(c,o);
  const {i,evo=false,move='idle',time:t=0,cycle=0,step=0,face=1,alpha=1,skin='original'}=o;
  if(!G.nb3Pose||typeof assets==='undefined'||!data[2*i+(+!!evo)]||skin!=='original')return false;
  const r=data[2*i+(+!!evo)],im=assets[r.key];
  if(!im?.naturalWidth||im.complete===false||!im.naturalHeight||typeof document==='undefined')return false;
  const p=prepare(r,im),h=o.height||(evo?(i===2?82:84):[75,70,72][i]);
  const X=o.dx??face,Y=o.dy||0,sign=Math.abs(X)<.001?1:Math.sign(X),len=Math.hypot(X,Y)||1;
  const dx=Math.abs(X)/len,dy=Y/len,k=lim(o.progress||0);
  const isRun=move==='run'||move==='walk',run=o.run??(+isRun),phase=cycle-Math.floor(cycle);
  const s=G.nb3Pose(run?(move==='walk'?'walk':'run'):'idle',run?phase*8:t*3.8,dx,dy);
  const attack=['attack','skill','ult','support'].includes(move),act=attack?beat(k,0,.23,1):0;
  const wind=attack?beat(k,0,.16,.335):0,snap=attack?beat(k,.18,.36,.67):0,settle=attack?beat(k,.45,.68,1):0;
  const dash=move==='dash'?.65+.35*beat(k,0,.36,1):0,air=+(move==='jump'),launch=air*(1-soft(k)),fall=air*soft(k);
  const land=move==='land'?beat(k,-.08,.21,.94):0,hit=move==='hit'?beat(k,-.13,.22,1):0;
  const charge=move==='evolve'?beat(k,0,.41,1):0;
  const heavy=i===0&&attack&&(step===2||move!=='attack')?beat(k,.14,.36,.79):0;
  const rise=move==='attack'?heavy:0,rake=move==='ult'?heavy:0,rush=heavy-rise-rake;
  const tilt=dx*(run*((move==='walk'?.074:.187)+.035*Math.cos(T*phase*2))+.35*dash+.18*land+.16*fall-.11*launch-.245*hit-.13*charge-.145*wind+(i===0?(step===2?-.08:.14):-.12)*snap+.35*rush+.54*rake-.05*rise+.05*settle+.014*Math.sin(t*2.75));
  const axis=dx*(run*4+dash*18-hit*19-9*wind+(i===0?28:-8)*snap+23*rise+37*rush+26*rake)+dy*run*8*Math.cos(T*phase);
  const sink=run*(-6*s.bob+3)+(1-run)*3*Math.sin(3*t)+dash*23+air*9+land*29+hit*13+wind*13+settle*4+(step===2?-11:3)*snap+50*rush+68*rake+17*wind*(i===0)-12*rise;
  const stance=lim(.16+act*.87+land*.71+hit*.3+charge*.6);
  const lift=charge*43+(i===2&&evo?19+7*Math.sin(t*5.4):0);
  const travel=(o.span||[66,60,70][i])*400*1.04/h;
  const m={i,evo,dx,dy,t,k,s,rise,rush,rake,heavy,phase,run,travel,land,air,dash,launch,fall,hit,sink,axis,stance,step,charge,tilt,wind,snap,settle,move,act};
  const L=feet(r,m,0),R=feet(r,m,1),near=run?+(R[7]>L[7]):+(dy<0);
  c.save();c.globalAlpha*=alpha;c.imageSmoothingEnabled=true;
  c.scale(h/400*sign,h/400);c.translate(0,-400-lift);
  leg(c,r,p,1-near,near?L:R,m,true);leg(c,r,p,near,near?R:L,m,false);
  torso(c,r,p,m);c.restore();return true;
 }
 const compass=Array.from({length:8},(_,j)=>[Math.sin(j*PI/4),Math.cos(j*PI/4)]);
 function render(c,o,q,a){
  const {i,evo,g,t,face,alpha,attack,step,stroke,dash,fx,called,isPlayer,assist,timing}=a;
  const skin=(i===2?G.Q444Skins?.currentLinh:i===1?G.Q444Skins?.currentDung:G.Q444Skins?.current)||'original';
  if(skin!=='original')return false;
  const cast=fx&&['skill','support','ult','evolve'].includes(fx.kind);
  const hurt=isPlayer&&t-g.hurt<.29,land=t-g.land<.17;
  const rushHit=i===0&&fx?.kind==='ult'&&fx.duration===.33;
  const move=hurt?'hit':dash?'dash':rushHit?'skill':cast?fx.kind:called?'support':attack?'attack':g.air?'jump':land?'land':g.run?(g.weight<.67?'walk':'run'):'idle';
  const time=G.Q4J?.state?.clock??t;
  let k=hurt?(t-g.hurt)/.29:dash?1-(o.dash||0)/.2:cast?fx.age/fx.duration:attack?stroke:g.air?.5-(o.vz||0)/505:land?(t-g.land)/.17:0;
  const [dx,dy]=compass[g.sector]||[face,0];
  const run=g.run&&!dash&&!g.air?soft((t-g.started)/.095):0;
  // Reconstruct the inter-frame pose at display rate. Do not lead the
  // actual damage event during startup, hit-stop or a queued second hit.
  if(timing&&move==='attack'){
   const pending=G.Q444LivingWorld?.state?.pending;
   const start=(i===0?[3,4,5][step]:3)/24;
   if(pending)k=.31*lim(pending.age/start);
   else if(o.attack>0&&timing.duration>start)k=.35+.65*lim(1-o.attack/(timing.duration-start));
  }
  c.save();c.translate(q[0],q[1]);
  const ok=draw(c,{i,evo,move,time,cycle:(g.cycle+.75)%1,progress:k,step,dx,dy,run,face,span:g.span,alpha:assist?alpha*lim((o.max-o.t)/.22):alpha});
  c.restore();return ok;
 }
 G.Q73Rig={draw,render};
})();

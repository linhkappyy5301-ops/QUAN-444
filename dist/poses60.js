// Registered attack cels for Khứa Dũng and Phương Linh. Pure paint, origin at the feet.
// Columns are time within the action, torso pitch, weapon pitch, pull, follow-through.
// The pause at full draw lasts two frames. Recoil moves the hands before the shoulders.
(()=>{
 'use strict';
 const camera=[
  [0,-.025,.24,0,0],[.10,.025,.13,.48,0],[.23,.07,-.042,1,0],[.31,.068,-.035,1,0],
  [.35,.065,-.043,.98,.06],[.42,-.066,-.108,.76,1],[.52,-.103,-.046,.48,.73],
  [.64,-.047,.063,.34,.27],[.78,.023,.105,.2,.04],[1,0,.21,0,0]
 ];
 const archer=[
  [0,.046,.25,0,0],[.12,.022,.09,.36,0],[.25,-.052,.018,.93,0],[.31,-.065,.02,1,0],
  [.35,-.061,.025,1,.08],[.42,-.031,-.067,.95,1],[.53,.041,-.128,.84,.89],
  [.68,.055,-.06,.67,.6],[.83,.019,.13,.22,.15],[1,0,.29,0,0]
 ];
 function sample(table,p){
  let b=1;
  while(b<table.length-1&&table[b][0]<p)b++;
  const start=table[b-1],end=table[b],k=(p-start[0])/(end[0]-start[0]),u=k*k*(3-2*k);
  return start.slice(1).map((v,j)=>v+(end[j+1]-v)*u);
 }
 function pivot(c,x,y,theta){c.translate(x,y);c.rotate(theta);c.translate(-x,-y)}
 function poly(c,p){
  c.beginPath();c.moveTo(p[0],p[1]);
  for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
  c.closePath();
 }
 function layer(c,im,pts){c.save();poly(c,pts);c.clip();c.drawImage(im,0,0);c.restore()}
 function patch(c,p,col){poly(c,p);c.fillStyle=col;c.fill()}
 function link(c,x,y,a,b,w,col){
  c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke();
 }
 // The three focus marks move with the rotated lens or nocked arrow.
 function focus(c,p,size,ink){
  if(p<=0||p>=.34||globalThis.Q4J?.state?.reduce)return;
  const k=Math.min(1,p/.25);
  c.save();c.scale(size,size);c.globalAlpha*=.34+.66*k;
  for(let j=-1;j<=1;j++){
   const r=1.45+(1-k)*2.7;
   link(c,r,j*r*.78,r+1.3,j*(r+1.3)*.78,.25,ink);
  }
  if(p>.14)patch(c,[-1,0,-.15,-.16,.05,-1.58,.26,-.13,2.02,0,.19,.18,.06,1.5,-.13,.26],'#fff9e5');
  c.restore();
 }
 // Two sets of physical landmarks, recorded in the native sprite coordinates.
 const dRig=[
  {w:473,h:564,cx:232,belt:[220,362],joint:[189,242],lens:[445,219,23],
   boots:[-1,420,103,362,188,348,312,361,412,419,412,566,-1,566],
   trunk:[-1,-1,393,-1,393,107,348,107,345,167,330,176,308,204,270,201,261,219,255,236,266,260,306,280,303,318,340,364,278,381,223,398,116,373,80,412,-1,400],
   shutter:[148,237,159,213,185,200,205,207,249,239,274,241,298,220,309,195,334,176,348,169,350,108,475,108,475,308,355,319,294,315,269,291,234,302,191,285]},
  {w:1101,h:1118,cx:530,belt:[526,819],joint:[652,397],lens:[1021,495,63],
   boots:[112,1029,208,879,377,819,472,844,560,807,708,805,926,1068,926,1120,112,1120],
   trunk:[-1,-1,797,-1,784,305,706,313,691,381,640,446,675,476,661,513,604,529,560,708,646,730,793,824,788,930,702,951,627,860,532,839,438,926,401,888,373,962,226,917,160,1026,-1,993],
   shutter:[426,688,449,622,486,579,536,544,604,531,649,516,706,484,748,440,699,444,647,439,629,419,627,367,641,355,642,323,695,314,713,316,724,330,757,347,768,383,789,375,799,312,895,218,1103,216,1103,603,957,641,898,649,855,691,810,744,770,767,700,758,661,724,570,687,498,700]}
 ];
 function shoot(c,im,r,p,step){
  const [angle,aim,brace,kick]=sample(camera,p);
  const mech=r===dRig[1],force=step===2?1.15:step===1?.94:1;
  layer(c,im,r.boots);
  pivot(c,...r.belt,angle*force);
  layer(c,im,r.trunk);
  // Cloth beneath the pivot keeps the shoulder attached as the elbow rises.
  if(mech)patch(c,[485,628,532,553,618,523,674,545,641,703,570,677,512,669],'#302d38');
  else {
   patch(c,[184,225,209,202,233,207,254,228,269,258,260,289,215,273,178,250],'#292433');
   patch(c,[205,216,222,210,241,221,237,249,198,263],'#444052');
  }
  pivot(c,...r.joint,aim*(mech?.32:1));
  layer(c,im,r.shutter);
  const [x,y,f]=r.lens;
  c.translate(x,y);c.scale(f,f);
  // The front element tracks focus. The aperture snaps shut once per exposure.
  const blink=Math.max(0,1-Math.abs(p-.35)/.10);
  c.translate((mech?.03:.14)*brace-.09*kick,0);
  c.fillStyle='#061826';c.beginPath();c.ellipse(0,0,.53,1.08,0,0,Math.PI*2);c.fill();
  c.strokeStyle=blink>.2?'#fff6ce':'#36e4ce';c.lineWidth=.13;
  c.beginPath();c.ellipse(0,0,.37,.78,0,0,Math.PI*2);c.stroke();
  c.fillStyle=blink>.2?'#fff4db':'#29aead';c.beginPath();
  c.ellipse(.04,0,.13+.32*blink,.22+.78*blink,0,0,Math.PI*2);c.fill();
  focus(c,p,1,'#ffe299');
  if(blink>.1){
   c.globalAlpha*=blink;
   patch(c,[-.35,0,-.06,-.32,.21,-1.86,.31,-.33,2.28,0,.33,.24,.11,1.97,-.09,.33],'#fff8e6');
  }
 }
 const lRig=[
  {w:516,h:580,cx:258,belt:[205,349],joint:[251,254],grip:[414,249],rear:[200,229],tip:[513,214],eyes:[314,46,321,428],
   boots:[0,375,119,336,253,335,287,372,319,448,409,583,-2,583],
   trunk:[-1,-1,275,-1,281,88,309,101,305,206,256,217,222,216,226,230,244,229,260,233,247,299,251,360,208,373,149,348,80,381,-1,378],
   hand:[83,228,110,214,163,216,207,211,227,217,216,247,188,253,164,251,134,279,99,274,82,256],
   bow:[247,234,283,234,326,231,349,233,386,232,388,223,417,222,438,229,438,285,475,326,456,404,360,469,320,469,315,414,377,378,390,283,377,263,342,295,272,297,248,281],
   crown:[287,-1,471,-1,465,174,437,206,396,209,393,160,374,116,342,81,303,54]},
  {w:1234,h:988,cx:617,belt:[630,541],joint:[687,422],grip:[1010,410],rear:[628,387],tip:[1231,355],eyes:[800,118,842,664],
   boots:[306,815,458,654,487,525,651,515,713,522,792,647,963,989,247,989],
   trunk:[-1,-1,723,-1,726,224,755,267,740,334,691,365,645,367,646,388,691,392,711,456,704,541,662,576,540,586,501,687,369,785,236,891,-1,891],
   hand:[403,384,428,357,505,357,522,369,604,357,646,360,653,377,640,418,570,420,476,455,415,438],
   bow:[684,390,767,388,846,382,923,392,963,391,1000,375,1057,380,1095,456,1099,772,811,794,815,648,932,520,981,491,985,439,867,450,850,477,773,462,708,445],
   crown:[776,-2,1112,-2,1107,309,1073,351,985,352,944,316,924,273,898,228,811,284,816,153,794,122]}
 ];
 function loose(c,im,r,p,step,crystal){
  const [lean,aim,draw,recoil]=sample(archer,p),f=r.h/580;
  const [a,b]=r.joint,[gx,gy]=r.grip,[hx,hy]=r.rear,[tx,ty]=r.tip,[ux,uy,vx,vy]=r.eyes;
  const tilt=aim*(step===1?.92:1),hue=['#bcefff','#bf8aff','#56dafe'][crystal]||'#bcefff';
  const shift=f*(32*(1-draw)-18*draw-24*recoil),handY=f*(15*(1-draw)+7*recoil);
  layer(c,im,r.boots);
  pivot(c,...r.belt,lean);
  layer(c,im,r.trunk);
  // Fill the opening behind the draw hand with the collar and vest.
  if(r===lRig[0]){
   patch(c,[124,218,204,211,232,219,243,249,199,256,161,252,128,237],'#282231');
   patch(c,[181,219,199,218,228,251,237,225,245,232,232,267,214,252],'#eee4dd');
  }else{
   patch(c,[472,371,584,356,642,362,659,387,654,414,572,425,464,408],'#384469');
   patch(c,[604,365,645,366,641,393,620,412,599,395],'#daecff');
  }
  c.save();
  pivot(c,a,b,tilt);
  // Rebuild the bowstring between its two eyes, lagging one frame after release.
  const snap=Math.min(1,Math.max(0,(p-.35)/.083));
  const nockX=hx+shift,nockY=hy+handY;
  const approachX=a+Math.cos(tilt)*(nockX-a)+Math.sin(tilt)*(nockY-b);
  const approachY=b-Math.sin(tilt)*(nockX-a)+Math.cos(tilt)*(nockY-b);
  const lineX=approachX+(ux*.5+vx*.5-approachX)*snap+f*12*Math.sin((p-.42)*39)*recoil*snap;
  const lineY=approachY+(gy-approachY-14*f)*snap;
  for (const [x,y] of [[ux,uy],[vx,vy]]) {
   link(c,x,y,lineX,lineY,4*f,'#242333');
   link(c,x,y,lineX,lineY,2*f,hue);
  }
  link(c,gx,gy-56*f,gx,gy,19*f,r===lRig[0]?'#56322c':'#818db0');
  layer(c,im,r.crown);layer(c,im,r.bow);
  if(p<.45){
   const travel=f*85*snap;
   link(c,lineX+travel,lineY,tx+travel,ty,11*f,'#292b52');
   link(c,lineX+travel,lineY,tx+travel,ty,6*f,hue);
   c.save();c.translate(tx+travel,ty);c.scale(f,f);
   patch(c,[2,0,-43,-20,-32,-5,-63,0,-32,5,-43,20],hue);
   patch(c,[0,0,-29,-7,-22,0,-29,7],'#fff');
   focus(c,p,23,hue);
   c.restore();
  }
  c.restore();
  // Forearm follows the drawn string, then folds away beside the cheek.
  c.save();c.translate(shift,handY);pivot(c,hx,hy,.12*(1-draw)-.15*recoil);
  layer(c,im,r.hand);c.restore();
 }
 function draw(c,{i,evo=false,skin='original',height,face=1,alpha=1,progress=0,step=0,t=0,duration=.56}){
  if((i!==1&&i!==2)||typeof assets==='undefined'||!Number.isFinite(progress))return false;
  const rig=(i===1?dRig:lRig)[+!!evo],h=height||(evo?82:72);
  const ticks=Math.max(1,duration*24),clamped=Math.min(1,Math.max(0,progress));
  const p=Math.min(1,Math.round(ticks*clamped)/ticks);
  const crystal=globalThis.Q444Next?.state?.crystal||0;
  if(i===1&&skin&&skin!=='original'){
   return !!globalThis.dungCast24?.(c,{kind:'attack',progress:p,evo,height:h,face,alpha,time:t,skin});
  }
  if(i===2&&skin&&skin!=='original'){
   return !!globalThis.linhCast24?.(c,{kind:'attack',progress:p,evo,height:h,face,alpha,time:t,crystal,skin});
  }
  const im=assets[(i===1?'dung':'linh')+(evo?'-evo':'-new')];
  if(!im||im.complete===false||im.naturalWidth!==rig.w||im.naturalHeight!==rig.h)return false;
  c.save();
  try{
   c.globalAlpha=alpha;c.scale(face*h/rig.h,h/rig.h);
   c.translate(-rig.cx,-rig.h-(i===2&&evo?rig.h*(.049+.024*Math.sin(Math.PI*p)):0));
   if(i===1)shoot(c,im,rig,p,step);
   else loose(c,im,rig,p,step,crystal);
   return true;
  }finally{c.restore()}
 }
 globalThis.Q60Pose={draw};
})();

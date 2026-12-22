// QUẬN 444 · Mắt Xanh · isolated review cast
// Local projections of the game's rigs in v10-motion, v15-team and v16-moc.
// Loaded once from the host's image table, without game globals or save writes.
(()=>{
 'use strict';
 const files = Object.freeze(Object.fromEntries(
   ['quai','dung','linh','idle','run','wind','attack','hit','down'].map(name => ['mx_cast_'+name,'cast/'+name+'.webp'])
 ));
 const image=(images,key)=>images['mx_cast_'+key];
 const crew=(()=>{
 const tau=Math.PI*2,ease=x=>(x=cap(x),x*x*(3-2*x));
 const lerp=(a,b,t)=>a+(b-a)*t,kick=(a,b,t)=>ease((t-a)/(b-a));
 const gait={
  // ground time, peak heel lift, toe pitch, then [phase, x, dx, lift, pitch]
  run:{plant:.325,rise:47,angle:1.04,swing:[
   [.325,-.5,-1/.325,0,.52],[.448,-.925,-1.07,.43,.98],
   [.552,-.783,3.68,.94,1],[.706,-.11,4.48,1,.48],
   [.813,.373,3.63,.76,.01],[.927,.602,0,.37,-.16],[1,.5,-1/.325,0,-.145]
  ]},
  walk:{plant:.56,rise:12,angle:.56,swing:[
   [.56,-.5,-1/.56,0,.76],[.613,-.565,0,.4,.94],
   [.75,-.211,4.39,1,.42],[.899,.423,3.26,.58,-.19],
   [.966,.534,0,.27,-.34],[1,.5,-1/.56,0,-.32]
  ]}
 };
 const weights=[1,.83,.82,1.05,.68,.83];
 const lean=[.16,.103,.1,.19,.068,.107];
 function pose(m){

  const run=m.move==='run',walk=m.move==='walk';
  if(!run&&!walk)m.run=0;
  if((run||walk)&&m.run){
   const w=m.i??0,r=m.run,step=m.phase*2*tau;
   const load=Math.cos(step-1.41),pitch=Math.sin(step-.68);
   const weight=(weights[w]??1)*(m.evo&&w===0?1.05:1);
   // Lowest pelvis follows impact by a tenth of a stride. At a walk the
   // pelvis instead rises above the support leg as the free foot passes.
   m.axis=r*(3+1.65*pitch);
   m.sink=r*(walk?5.5+weight*4.2*Math.cos(step-.5):
      6+weight*(12.4*load+1.4*Math.sin(2*step-1.2)));
   m.tilt=r*((lean[w]??.145)+(walk?.011:.024)*pitch)*(walk?.42:1);
   m.striding=true;
  }else if(m.move==='attack'){
   const k=m.k;
   m.planted=true;
   m.snap=kick(.18,.35,k)*(1-kick(.45,.83,k));
   m.wind=kick(0,.17,k)*(1-kick(.17,.35,k));
   m.settle=kick(.45,.72,k)*(1-kick(.72,1,k));
   m.act=.47+.53*kick(0,.18,k)*(1-kick(.75,1,k));
   const force=m.i?-.25:m.step===2?.77:1;
   m.axis=(-12*m.wind+(m.step===1?26:20)*m.snap)*force;
   m.tilt=.052-.119*m.wind+force*(m.step===2?-.079:.15)*m.snap;
   m.sink=6+(m.step===2?17:8)*m.wind+(m.step===2?-8:6)*m.snap+4*m.settle;
   m.stance=.64;
  }
 }
 function stepFoot(m,j,hy,heel,tip,thick){
  const side=j?1:-1,walk=m.move==='walk',g=walk?gait.walk:gait.run;
  const r=cap(m.run),q=(m.phase+.5*j)%1,cycle=q/g.plant;
  const distance=400*(m.stride??(walk?.22:.34));
  let xFoot=.5-cycle,lift=0;
  let pitch=walk?-.32+.32*kick(0,.24,cycle)+.76*kick(.69,1,cycle):
                 -.145+.145*kick(0,.28,cycle)+.52*kick(.56,1,cycle);
  if(q>g.plant){
   const s=g.swing;
   let k=1;while(k<s.length-1&&q>s[k][0])k++;
   const a=s[k-1],b=s[k],len=b[0]-a[0],u=(q-a[0])/len,v=1-u;
   const t=u*u*(3-2*u);
   xFoot=lerp(a[1],b[1],t)+u*v*len*(a[2]*v-b[2]*u);
   lift=g.rise*lerp(a[3],b[3],u);
   pitch=lerp(a[4],b[4],u);
  }
  // Roll about the loaded end of the tread. Hold its floor point until
  // release, then recover under the hips. The cloth of long coats hides
  // the upper thigh, so solve the hidden joint too.
  const hipY=Math.min(hy,285),rest=400-thick-hipY;
  const gaitWeight=m.i===4?.82:m.i===1?.94:1;
  const roll=g.angle*r*pitch,pivot=roll<0?-heel:tip;
  const C=Math.cos(roll),S=Math.sin(roll);
  const x=m.axis+side*(17-7*r)+r*(walk?4.7:9.6)*Math.cos(q*tau+.56);
  const y=hipY+m.sink;
  let X=lerp(side*33,xFoot*distance+side*4,r)+pivot*(1-C)+thick*S;
  let Y=400-thick*C-pivot*S-r*lift*gaitWeight;
  // Protect the short trouser legs from overreaching during flight.
  const free=kick(0,9,lift)*r,d=Math.hypot(X-x,Y-y)||1;
  if(free&&d>1.107*rest){
   const w=lerp(1,1.107*rest/d,free);
   X=x+(X-x)*w;Y=y+(Y-y)*w;
  }
  const dx=X-x,dy=Y-y,L=Math.max(1,Math.hypot(dx,dy));
  const soft=(rest*rest*1.046-L*L)*.25;
  const bend=Math.min(.463*rest,Math.sqrt(27+.5*(soft+Math.sqrt(soft*soft+27000))));
  // Positive (dy,-dx) always bends the knee forward, even in a mirror.
  const midX=x+dx*.51+dy/L*bend,midY=y+dy*.51-dx/L*bend;
  return [x,y,midX,midY,X,Y,roll];
 }
 function brace(m,j,hy,thick){
  const side=j?1:-1, x=m.axis+side*19, y=hy+m.sink;
  const X=side*(m.i?49:61),Y=400-thick;
  const knee=(x+X)/2+(j?21:5)+m.wind*8+m.snap*(j?8:1);
  return [x,y,knee,(y+Y)*.5-(X-x)*.14,X,Y,0];
 }
 function armPose(m,j,cx,sy){
  const side=j?1:-1, sx=cx+side*44;
  if(m.striding){
   const walk=m.move==='walk',r=m.run,q=tau*(m.phase+j*.5);
   const pump=Math.cos(q+.34),lag=Math.cos(q-.11);
   const force=(m.evo?.92:1)*r;
   // At near heel strike the near elbow is behind the jacket. Let the
   // hand turn over later instead of translating the whole sleeve.
   const x=sx-(j?.06:.21)*pump*force*(walk?26:56);
   const shoulder=force*((walk?.17:.32)+(walk?.48:.887)*pump-(m.tilt||0));
   const a=x-53*Math.sin(shoulder),b=sy+53*Math.cos(shoulder);
   const forearm=.18+force*((walk?.38:1.11)-(walk?.42:.61)*lag);
   return [x,sy,a,b,a+44*Math.sin(forearm),b+44*Math.cos(forearm)];
  }
  const front=m.step===1?0:1, striking=j===front;
  const wind=m.wind,snap=m.snap,rise=m.step===2;
  const x=sx+(striking?(j?8:48)*snap-11*wind:-12*snap);
  // Both fists guard the rib cage. Only the striking arm opens at contact.
  const a=x+(j?8:1)-(striking?24*wind:14*snap),b=sy+51;
  const A=a+38+(striking?-14*wind:0), B=sy+9+(striking?wind*23:12*snap);
  if(!striking)return [x,sy,a,b,A,B];
  return [x,sy,lerp(a,x+(rise?51:60),snap),lerp(b,sy+(rise?1:8),snap),
      lerp(A,x+(rise?78:117),snap),lerp(B,sy+(rise?-56:-8),snap)];
 }

 const TAU=2*Math.PI,{sin,cos}=Math,cap=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>(x=cap(x),x*x*(3-2*x)),mix=(x,y,a)=>x+(y-x)*a;
 const beat=(t,a,b,d)=>smooth((t-a)/(b-a))*smooth((d-t)/(d-b));

 // x,y is the source origin in the artist's registration sheet, bx the belt centre.
 // Artwork extracted losslessly at native resolution, including thin antenna & bowstring.
 const forms=[
 null,
 {name:'quai',x:304,y:11,bx:455,by:319,neck:[451,149],trouser:'#392d28',lining:'#48332d',
  legs:[[423,336,410,406,401,460,351,435],[482,334,485,405,471,460,435,544]],
  head:[302,0,556,0,560,164,510,167,481,167,447,158,401,144,380,142,340,151,293,144],
  collar:[362,141,399,140,457,157,492,165,520,194,512,237,518,277,499,317,481,338,404,332,390,281,394,222,352,207],
  flap:[290,162,375,145,400,159,361,204,351,223,329,291,293,291],
  shoulder:[388,205],elbow:[378,270],wrist:[388,320],
  upper:[336,221,354,185,385,173,409,177,434,195,417,252,404,271,391,278,354,261],
  lower:[343,264,365,250,388,254,405,274,407,308,396,326,354,337],
  fist:[349,332,383,316,404,320,418,341,413,361,392,373,357,362],
  thigh:[[399,348,417,322,467,325,436,421,376,422,364,382],[466,326,510,318,505,372,516,407,497,432,448,430,436,404]],
  shins:[[363,398,391,383,436,395,430,436,418,472,371,470,356,432],[448,384,509,380,508,424,495,471,447,467,434,423]],
  shoe:[[368,439,420,441,422,471,435,488,435,520,349,520,347,471],[443,443,492,439,501,466,546,480,548,520,435,519,436,466]]},
 {name:'dung',x:583,y:21,bx:714,by:324,neck:[719,149],trouser:'#63482c',lining:'#503425',
  legs:[[687,340,677,418,665,463,626,708],[739,339,747,411,736,461,708,807]],
  head:[600,8,814,6,819,155,782,163,759,170,732,167,689,150,674,151,617,154,599,148],
  collar:[659,151,687,145,741,162,759,174,789,222,776,278,765,331,701,344,648,344,626,256],
  pack:[566,148,671,149,699,177,667,210,638,301,644,330,673,340,656,372,568,356],
  lens:[622,277,638,242,652,250,674,257,715,265,744,243,747,221,795,221,835,235,837,327,773,320,756,303,657,317],
  sleeve:[627,244,649,195,663,188,690,190,707,205,694,250,686,272,665,296,632,288],
  thigh:[[645,325,716,327,709,384,686,442,639,443,629,389],[716,327,787,326,778,402,767,420,741,429,716,422,701,401]],
  shins:[[640,395,700,390,712,407,687,472,644,471,630,425],[715,409,744,392,765,403,774,420,763,470,712,471,707,424]],
  shoe:[[642,443,689,443,695,475,706,490,709,519,622,519,623,478,639,467],[710,444,759,441,767,465,810,485,811,519,707,520]]},
 {name:'linh',x:875,y:26,bx:990,by:323,neck:[999,146],trouser:'#30332c',lining:'#253433',
  legs:[[969,336,951,417,947,464,903,985],[1010,335,1016,418,1011,465,985,1078]],
  head:[877,0,1093,0,1091,156,1079,162,1071,204,1050,204,1048,159,1015,154,982,143,973,151,968,164,940,160,906,119,866,113],
  collar:[934,152,970,149,995,142,1026,177,1045,198,1060,226,1045,264,1052,329,984,333,938,308,930,239],
  pack:[862,111,897,113,911,132,953,174,955,216,939,273,919,271,868,200],
  bow:[1047,199,1084,152,1139,184,1138,422,1040,422,1049,357,1063,316,1049,308,1048,275,1058,257],
  sleeve:[905,252,914,227,937,192,955,189,974,201,984,229,970,278,934,305,919,300],
  forearm:[927,298,949,284,960,283,998,301,1017,307,1033,329,1012,347,990,332,940,314],
  thigh:[[936,318,999,321,987,390,969,427,944,439,919,425,915,372],[998,319,1050,325,1049,377,1033,425,1000,437,980,414]],
  shins:[[928,392,987,399,984,426,964,468,914,465,907,436],[992,410,1016,397,1033,408,1046,435,1028,469,990,468,984,422]],
  shoe:[[915,445,970,448,972,479,989,488,985,519,905,519,902,480],[984,448,1031,441,1035,466,1079,487,1082,519,986,520]]}
 ];
 const clip=(c,pts)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let j=2;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1]);c.closePath()};
 function cut(r,poly){
  const a=poly.filter((_,i)=>!(i&1)),b=poly.filter((_,i)=>i&1);
  const x=Math.min(...a),y=Math.min(...b),cv=document.createElement('canvas');
  cv.width=Math.max(...a)-x;cv.height=Math.max(...b)-y;cv.v10Inked=true;
  const g=cv.getContext('2d');g.translate(-x,-y);clip(g,poly);g.clip();g.drawImage(r.im,r.x,r.y);
  return {cv,x,y};
 }
 function prepare(r){
  const p={};for(const key of ['head','collar','flap','upper','lower','fist','pack','lens','sleeve','bow','forearm']){
   if(r[key])p[key]=cut(r,r[key]);
  }
  for(const key of ['thigh','shins','shoe'])p[key]=r[key].map(q=>cut(r,q));
  // Under the source hands, draw only the occluded strip of garment. Otherwise
  // the still shutter hand would appear a second time when the camera is raised.
  function mend(part,shape,color,texture){
   const c=part.cv.getContext('2d');c.save();c.setTransform(1,0,0,1,-part.x,-part.y);
   clip(c,shape);c.clip();c.clearRect(part.x,part.y,part.cv.width,part.cv.height);
   if(color){
    c.fillStyle=color;c.fillRect(part.x,part.y,part.cv.width,part.cv.height);
    if(texture)texture(c);
   }
   c.restore();
  }
  // The two trailing scarves turn behind the shoulder even at rest. Keep an
  // intact copy for still mode and remove the loose ends from the moving cel.
  if(p.flap){
   const X=r.x+r.im.naturalWidth,Y=r.y+r.im.naturalHeight;
   p.rest=cut(r,[r.x,r.y,X,r.y,X,Y,r.x,Y]);
   mend(p.rest,r.name==='duy'?[19,195,75,180,70,201,55,222,42,258,25,271]:
    [289,160,364,147,377,162,350,205,342,226,325,287,294,291],null);
  }
  if(r.name==='dung'){
   const {cloth,light,edge}=r.trim||{};
   mend(p.collar,[610,239,696,228,725,241,741,220,800,217,814,315,614,313],cloth||'#5f3921',c=>{
    if(cloth){c.fillStyle='#19131873';c.fillRect(610,213,210,110)}
    for(let j=0;j<7;j++){
     const x=626+j*26,y=212+j*22;
     line(c,x,217,x+8,317,6,cloth?'#241920a0':'#432714');
     line(c,x+1,217,x+9,317,3,edge||'#b48341');
     line(c,625,y+3,787,y,4,cloth?'#23171bb0':'#3a2819');line(c,625,y,787,y-6,2,light||'#cb9a52');
    }
    for(let j=0;j<19;j++){
     const x=645+(j%3)*43,y=232+(j%7)*11;
     for(let z=0;z<6;z++)line(c,x+3*z,y+3,x+3*z+5,y-4,1,'#261c179e');
    }
    for(let x of [703,758]){
     backing(c,x,212,x+7,312,20,cloth||'#513122');
     line(c,x+4,214,x+11,310,2,edge||'#996443');
     line(c,x-6,264,x+10,261,6,'#211310');
     line(c,x-5,262,x+9,260,2,light||'#c99251');
    }
    line(c,742,214,751,314,7,'#281810');
    line(c,766,276,718,308,6,'#311e16');
    line(c,761,281,722,310,2,'#b57833');
    line(c,778,217,780,263,10,'#160f0c');line(c,780,263,771,318,10,'#160f0c');
    line(c,771,211,773,262,2,'#cb9a52');
    line(c,640,308,780,306,10,'#170e0c');
    line(c,640,311,781,309,4,'#633c22');
   });
   mend(p.collar,[782,200,807,216,792,307,774,318,783,263],null);
   mend(p.pack,[623,230,665,221,669,314,652,323,629,301],'#43291e');
  }
  if(r.name==='linh'){
   const {cloth,light,edge}=r.trim||{};
   p.cuff=cut(r,[928,246,954,243,965,253,968,278,962,287,951,281,928,295,924,286]);
   mend(p.collar,[904,199,936,177,954,189,987,211,980,276,1017,300,1050,309,1041,338,939,337,912,289],cloth||'#263537',c=>{
    if(cloth){c.fillStyle='#19131886';c.fillRect(902,177,150,163)}
    for(let l=0;l<7;l++){
     line(c,938+l*18,188,956+l*18,332,2.5,light?light+'80':'#656456');
     line(c,934,208+l*18,1028,200+l*18,2.5,edge||'#545452');
    }
    backing(c,945,303,1050,227,19,'#68442e');
    line(c,939,315,1044,310,14,'#28201a');line(c,939,310,1040,306,3,'#8d603d');
   });
   mend(p.thigh[0],[932,290,1013,303,1018,348,991,348,937,333],'#343a32');
   mend(p.thigh[1],[981,301,1036,305,1029,345,992,352],'#353832');
   mend(p.bow,[1046,177,1076,185,1053,287,1042,322,1027,319],null);
   // The original string crosses the model. Remove it from the bow and
   // reattach its ends at the rotating nocks before moving the draw hand.
   mend(p.bow,[1071,162,1096,198,1066,287,1041,283],null);
   mend(p.bow,[1037,325,1064,332,1055,390,1043,399],null);
   mend(p.bow,[1043,283,1068,277,1061,312,1042,309],null);
   mend(p.thigh[1],[1042,322,1066,334,1054,390,1036,414,1040,376],null);
   mend(p.collar,[1048,234,1067,231,1069,314,1046,322,1041,305],null);
   mend(p.collar,[948,314,1037,305,1042,317,1015,328,942,336],'#201816',c=>{
    backing(c,947,315,1038,311,17,'#70472d');
    line(c,976,318,1020,316,2,'#a4744d');
   });
   mend(p.pack,[909,221,954,206,954,285,921,287],'#493429');
  }
  // A pocket, belt and buckle overlap both trousers on the flat drawing.
  // Keep only the hem that ought to travel with each leg. Otherwise an
  // adjacent strip of cotton appears in the air at the top of the knee.
  const trouser=r.trouser;
  if(r.name==='duy'){
   mend(p.thigh[0],[64,335,144,335,125,370,89,377],trouser);
   mend(p.thigh[1],[200,329,235,329,235,375,217,378,207,364],trouser);
   mend(p.thigh[1],[142,370,155,364,161,410,159,444,140,444],null);
   mend(p.shoe[1],[145,469,158,469,158,522,145,522],null);
  }
  if(r.name==='quai'){
   mend(p.thigh[0],[364,329,420,321,399,374,367,377],trouser);
   mend(p.thigh[1],[501,308,530,308,526,377,494,375],trouser);
   mend(p.shoe[1],[430,443,440,443,440,522,430,522],null);
   mend(p.shoe[0],[431,443,439,443,439,522,431,522],null);
  }
  if(r.name==='dung'){
   mend(p.thigh[0],[604,300,678,300,660,345,641,375,621,396],null);
   mend(p.thigh[1],[693,342,714,342,723,395,720,427,688,427],null);
   mend(p.thigh[1],[781,318,793,318,797,370,773,366],null);
   mend(p.shins[1],[700,387,713,391,716,425,713,463,700,466],null);
   mend(p.shoe[1],[705,452,712,452,712,519,705,519],null);
  }
  if(r.name==='linh'){
   mend(p.thigh[1],[1028,321,1078,321,1078,426,1024,426,1034,357],null);
   mend(p.thigh[1],[953,322,1001,321,1008,356,984,404,962,407],trouser);
   mend(p.collar,[1023,300,1049,313,1051,339,1026,337],null);
   mend(p.shoe[0],[981,440,995,440,995,519,981,519],null);
   mend(p.shoe[1],[978,440,987,440,987,519,978,519],null);
  }
  r.p=p;
 }
 // Transform separated parts about their authored joints. Use an orthonormal width
 // across each bone, so a compressed step will not fatten a sleeve or trouser leg.
 function link(c,p,x,y,u,v,X,Y,U,V){
  const dx=u-x,dy=v-y,dx2=U-X,dy2=V-Y,d=dx*dx+dy*dy,e=1/Math.sqrt(d*(dx2*dx2+dy2*dy2)||1);
  c.save();c.transform(dx2*dx/d+dy2*dy*e,dy2*dx/d-dx2*dy*e,dx2*dy/d-dy2*dx*e,dy2*dy/d+dx2*dx*e,X,Y);
  c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function part(c,p,x=0,y=0,angle=0,X=x,Y=y){
  if(!angle&&x===X&&y===Y){c.drawImage(p.cv,p.x,p.y);return}
  c.save();c.translate(X,Y);c.rotate(angle);c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function line(c,x,y,u,v,w,color){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineCap='round';c.lineWidth=w;c.strokeStyle=color;c.stroke();
 }
 function backing(c,x,y,a,b,w,col){line(c,x,y,a,b,w,'#171110');line(c,x,y,a,b,w-8,col)}
 function glint(c,x,y,s,color){
  if(s<.012)return;
  c.save();c.translate(x,y);c.scale(s,s);
  clip(c,[-18,0,-4,-3,0,-21,3,-4,16,0,3,3,0,19,-4,4]);
  c.fillStyle=color;c.fill();c.restore()
 }
 function shimmer(c,n,t,strength){
  if(n===1){
   const f=(t+.13)%4.8/.96;
   if(f>1)return;
   c.save();
   // Keep the black centre rib solid as the reflection crosses the visor.
   clip(c,[411,64,433,63,461,88,471,111,426,101,401,83]);
   c.moveTo(445,67);c.lineTo(465,75);c.lineTo(498,109);c.lineTo(480,110);c.closePath();c.clip();
   c.globalAlpha*=sin(f*Math.PI)*.6*strength;c.fillStyle='#edfc98';
   c.translate(385+f*145,81);clip(c,[-13,-34,7,-34,-12,40,-31,40]);c.fill();
   c.fillRect(-5,-34,3,75);c.restore();
  }else if(n===2){
   glint(c,799,264,beat((t+.7)%5.2,.1,.32,.8)*strength,'#a2e7e9');
  }else if(n===3){
   for(let j=0;j<3;j++)glint(c,889+j*18,154-j*9,beat((t+1.15-j*.15)%6,.26,.56,.92)*strength*.7,'#c9ecfe');
  }
 }
 // 10.17. Pose keys measured on the same 400-unit skeleton as the soles.
 // Each contact is [spine degrees, hand height offset, weight over toe, bend].
 // The last column is the turn after contact, in hand units. Move clocks
 // still come from combat: even the slowest wind-up lands at .36.
 const signature=(pull,pace,drive,attack,skill,ult,follow)=>({pull:pull/100,pace,drive,attack,skill,ult,follow});
 const legends=[
  signature(17,1,20,[10,0,20,12],[18,-21,24,15],[-6,-46,26,1],29),
  signature(17,1,20,[0,0,1,6],[6,8,12,14],[-9,-9,6,2],-18),
  signature(17,1,20,[0,0,3,6],[6,2,8,14],[-9,-22,7,1],-16),
  signature(17,1,20,[6,0,6,6],[10,16,12,11],[-6,-28,8,0],-24),
  signature(17,1,18,[4,-6,6,6],[9,21,11,11],[-6,-25,6,2],24),
  signature(17,1,20,[6,0,6,6],[11,12,12,12],[-6,-28,14,0],28)
 ];
 function choreograph(m,o,action){
  m.skinId=o.skinId||o.skin||'original';m.action=action;
  const s=legends[m.i],{k,t,i}=m;
  const wild=!!o.evo,rate=s.pace*(wild?1.13:1),swing=s.follow/48;
  m.awakened=wild;m.rate=rate;m.swing=swing;m.aim=0;m.after=0;m.pulse=0;
  m.breath=sin(t*2.52*rate+.7*i);
  m.flow=sin(t*1.8*rate+.4*i)*swing;
  if(m.planted){
   const ult=action==='ult',assist=action==='support',basic=action==='attack';
   const [lean,height,advance,bend]=assist?s.skill:s[action];
   const a=s.pull+(ult?.02:basic?-.025:0)-(wild?.012:0);
   const tail=basic?.69:assist?.88:ult?.86:.77;
   const hold=.4+(ult?.075:0)+(.24-s.pull)*.33;
   const pull=m.wind=beat(k,0,a,.36);
   const push=m.snap=smooth((k-a)/(.36-a))*(1-smooth((k-hold)/(tail-hold)));
   const after=m.settle=m.after=beat(k,hold,tail-.08,1);
   const pulse=m.pulse=beat(k,.34,.42,.6);
   const rise=basic&&m.step===2,cross=basic&&m.step===1;
   const force=wild?1.16:1;
   m.act=Math.max(push,pull,after);
   m.axis=-(s.drive*.52+3)*pull+(assist?-9:advance+(cross?5:0))*force*push-(wild?7:4)*after;
   m.sink=(6+s.drive*.28+(ult||rise?10:0))*pull+(assist?4:rise?-3:bend)*push+(swing*4+6)*after;
   m.tilt=((assist?-9:rise?-5:lean)*force*push-(lean<0?-7:7)*pull+(swing*6-2)*after)/57.3;
   const pitch=assist?-32+swing*11:height+(i&&cross?16:i&&rise?-25:0);
   m.aim=pitch*push*force+(ult||cross?1:.65)*s.follow*after-(pitch<0?-18:17)*pull;
   m.stance=(assist?-8:ult?10:2)+(s.drive-18)*.55;
  }else if(m.striding){
   const power=m.run*(action==='walk'?.45:1);
   m.tilt+=(s.drive-19)*power*.009+(wild?.05:0)*power;
   m.sink+=(rate-1)*power*12*cos(m.phase*2*TAU);
   m.axis+=power*3*swing;
  }else if(m.dash){
   const lunge=beat(k,0,.39,.99);
   m.tilt=(s.drive+(wild?5:0))*(.48+.52*lunge)/57.3;
   m.sink=(6+s.drive*.69)*lunge;m.axis=s.drive*lunge;
   m.aim=s.follow*lunge;
  }else if(m.hit){
   m.tilt-=.14*rate*m.hit-.1*beat(k,.27,.67,1);
   m.axis-=s.drive*.5*m.hit;m.aim=s.follow*m.hit;
  }else if(m.air||m.land){
   m.tilt+=swing*(m.air*.2*cos(k*Math.PI)+m.land*.09);
   m.sink+=m.land*(s.drive-19)*.72;
   m.aim=s.follow*m.air*sin(k*Math.PI);
  }else if(action==='evolve'){
   const rise=beat(k,.15,.48,.94);
   m.aim=-48*rate*rise;m.tilt+=swing*.1*rise;
   m.sink=21*beat(k,0,.14,.37)-13*rate*rise;
  }
 }
 function leg(c,r,m,j){
  const a=r.legs[j], [hx,hy,kx,ky,ax,ay,lo,hi]=a, fac=r.unit;
  const base=(hy-r.y)/fac,thick=(518-ay)/fac;
  let b;
  if(m.striding)b=stepFoot(m,j,base,(ax-lo)/fac,(hi-ax)/fac,thick);
  else if(m.planted){
   b=brace(m,j,base,thick);
   b[4]+=(j?1:-1)*m.stance;b[2]+=(j?1:-1)*m.stance*.57;
  }
  else{
   const side=j?1:-1,hop=beat(m.k,0,.5,1)*m.air,bend=m.air*.25+hop*.75+m.dash*.65;
   const x=m.axis+side*18,y=base+m.sink,X=side*(31+(j?45:74)*bend+21*m.land)+(m.dash?-45:0),Y=400-thick-bend*(j?22:52);
   b=[x,y,(x+X)*.5+15+24*bend+16*m.land,(y+Y)*.5-(j?22:-8)*bend,X,Y,bend*(j?-.15:.85)];
  }
  if(m.striding&&m.run<.58){
   const rest=[(hx-r.bx)/fac,base,(kx-r.bx)/fac,(ky-r.y)/fac,(ax-r.bx)/fac,(ay-r.y)/fac];
   const amount=smooth(m.run/.58);
   for(let i=0;i<6;i++)b[i]=mix(rest[i],b[i],amount);
  }
  const [x,y,u,v,X,Y,toe]=b.map((value,idx)=>idx===6?value:value*fac+(idx%2?r.y:r.bx));
  const p=r.p;
  backing(c,x,y,u,v,47,r.trouser);backing(c,u,v,X,Y,42,r.trouser);
  link(c,p.thigh[j],hx,hy,kx,ky,x,y,u,v);
  link(c,p.shins[j],kx,ky,ax,ay,u,v,X,Y);
  part(c,p.shoe[j],ax,ay,toe,X,Y);
  if(m.striding&&r.name!=='quai'){
   // Reconnect the bent seam and hide the hard crop through the fold.
   const fold=Math.abs(X-2*u+x)/fac;
   c.save();c.translate(u,v);c.rotate(-.3*Math.atan2(X-u,Y-v));
   line(c,7,10,28,4,3.2,'#201713');
   line(c,11,7,23,3,1.5,r.name==='linh'?'#666444':'#85603d');
   if(fold>16)line(c,17,5,27,-4,2.5,'#251917');
   c.restore();
  }
 }
 function arm(c,r,m,j){
  const p=r.p,[sx,sy]=r.shoulder,[ex,ey]=r.elbow,[wx,wy]=r.wrist;
  const f=r.unit;
  let [x,y,u,v,X,Y]=armPose(m,j,0,(sy-r.y)/f).map((v,i)=>v*f+((i%2)?r.y:r.bx));
  const striking=m.step===1?!j:j;
  if(m.planted){
   if(striking){
    // Open the elbow at contact, then let the wrist complete the arc.
    const short=m.action==='support'?36:Math.max(0,Math.abs(m.aim)-27)*.32;
    X+=f*((m.evo?8:0)-short)*m.snap;
    Y+=f*m.aim;v+=f*(m.aim*.52+10*m.swing*m.after);u-=f*short*.34*m.snap;
   }else{
    const guard=m.action==='support'||m.action==='ult';
    X+=f*(guard?56:13)*m.snap;Y-=f*((guard?37:13)*m.snap+12*m.swing*m.wind);
    u+=f*(guard?39:11)*m.snap;v-=f*(guard?23:10)*m.snap;
   }
  }else if(m.striding){
   // Match the ink at rest before opening the elbows. Without this
   // the first few centimetres of travel already show a fighting guard.
   const weight=smooth(m.run/.69);
   x=mix(j?r.bx+56:sx,x,weight);y=mix(sy,y,weight);
   u=mix(j?r.bx+66:ex,u,weight);v=mix(ey,v,weight);
   X=mix(j?r.bx+71:wx,X,weight);Y=mix(wy,Y,weight);
   const swing=m.run*(m.rate-.95)*f;
   u+=(u-x)*swing*.22;X+=(X-x)*swing*.21;Y-=28*swing;
  }else if(m.dash){
   const k=(j?1:-1);u=x+47*k;v=y+35+m.aim*.33;X=u+k*53;Y=v-8+m.aim*.44;
  }else if(!m.air){
   Y+=f*(m.aim*(j?1:.47)+m.land*33-27*m.hit);
   v+=f*(m.aim*.5+m.land*19-15*m.hit);u-=f*11*m.hit;
  }
  if(m.air){
   const lift=sin(m.k*Math.PI);
   u=x+(j?40:-57)*lift;v=y+53-22*lift;
   X=u+(j?52:-20);Y=v+(j?-39:42)-16*lift+m.aim*.36;
  }
  const tone=r.trim?.cloth||(m.evo?'#413330':'#53492f');
  backing(c,x,y,r.bx+(j?19:-19),y+15,m.striding?38:51,tone);
  backing(c,x,y,u,v,45,tone);backing(c,u,v,X,Y,37,tone);
  link(c,p.upper,sx,sy,ex,ey,x,y,u,v);link(c,p.lower,ex,ey,wx,wy,u,v,X,Y);
  const a=Math.atan2(Y-v,X-u)-Math.atan2(wy-ey,wx-ex);
  part(c,p.fist,wx,wy,a,X,Y);
  if(m.evo&&m.snap>.4&&striking){
   c.save();c.translate(X,Y);c.rotate(a);
   for(let k=-1;k<2;k++){
    clip(c,[k*12,33,k*12+6,59,k*12+9,74,k*12+13,58,k*12+9,28]);
    c.fillStyle='#d3c4a3';c.fill();c.lineWidth=2;c.strokeStyle='#271e1b';c.stroke();
   }c.restore()
  }
 }
 function ranged(c,r,m){
  const p=r.p,{wind,snap,run,phase,act,t}=m;
  const focus=cap(wind*.84+snap+m.settle*.46),fired=act*beat(m.k,.29,.36,.55);
  const pace=run*(m.move==='walk'?.49:1),sway=pace*cos(TAU*phase+.15);
  const wave=pace*m.rate*sin(TAU*phase-.6)-1.4*m.air*sin(TAU*m.k)+m.land;
  const angle=m.aim*.007-m.tilt*.6,sweep=m.swing*m.after;
  if(m.i===1){
   const kick=m.pulse*(m.awakened?1.35:1);
   // Dũng steadies the lens against the drop through his knees.
   const dx=9*snap+11*wind-24*kick+13*sweep-7*sway,
    dy=-83*focus+wave*6+m.aim*.59-9*kick-11*pace-(m.striding?.55*m.sink:0);
   const X=660+dx,Y=272+dy;
   backing(c,666,224,X,Y,40,r.trim?.cloth||'#915c34');
   link(c,p.sleeve,669,220,661,269,666,220,X,Y);
   c.save();c.translate(661+dx,271+dy);c.rotate(.042*wave+angle-.045*pace-.11*kick-.07*wind);c.translate(-661,-271);
   part(c,p.lens);shimmer(c,2,t,.8);glint(c,801,265,fired*2,'#e4f7e2');c.restore()
  }else{
   const release=m.planted?smooth((m.k-.352)/.067):0;
   // Tilt the bow forward for shin clearance. The free arm travels
   // opposite her near knee, trailing at the point of heel strike.
   const d=focus*36,dy=wave*8-84*focus+m.aim*.58-29*pace+7*sway,
    dx=34*focus+10*m.pulse+20*pace+11*sway;
   const X=1077+dx,Y=311+dy;
   backing(c,1036,212,X,Y,31,'#b68a63');
   const sleeve=focus*.15+.35;
   const sx=mix(1036,X,sleeve),sy=mix(212,Y,sleeve);
   link(c,p.cuff,948,247,949,281,1036,212,sx,sy);
   for(let l=0;l<5;l++){
    const place=mix(sleeve,.99,l/5),u=mix(1036,X,place),v=mix(212,Y,place);
    line(c,u-1,v+6,u+4,v-2,1,'#7b502d');
   }
   const a=-.09*wave+angle-.15*m.pulse+.1*sweep-.19*pace,C=cos(a),S=sin(a);
   part(c,p.bow,1080,311,a,1080+dx,311+dy);
   const topX=X+12*C+124*S,topY=Y+12*S-124*C;
   const tipX=X-25*C-91*S,tipY=Y-25*S+91*C;
   const tx=1013-d-19*m.pulse-64*sway-19*pace,
    ty=326-103*focus+wave*4-.23*m.aim-42*pace+27*sway;
   const e=938-25*focus-9*m.pulse-40*sway-9*pace,
    b=287-37*focus-9*m.pulse-19*sway*sway;
   // Release the string independently. The drawing hand stays at the cheek.
   const tension=focus*(1-release);
   const handX=mix(topX*.45+tipX*.55,tx,tension)+4*m.pulse*sin(90*m.k);
   const handY=mix(topY*.45+tipY*.55,ty,tension);
   for(const [width,color] of [[5,'#201812'],[2,'#d3b888']]){
    line(c,topX,topY,handX,handY,width,color);
    line(c,handX,handY,tipX,tipY,width,color);
   }
   backing(c,952,217,e,b,39,'#d1b28d');
   link(c,p.sleeve,955,214,939,284,955,214,e,b);
   backing(c,e,b,tx,ty,30,'#b58664');
   link(c,p.forearm,943,297,1011,322,e,b,tx,ty);
   if(focus>.18&&release<1){
    c.save();c.globalAlpha*=cap((focus-.18)*2)*(1-release);
    c.translate(handX,handY);c.rotate(Math.atan2(Y-handY,X-handX));
    const reach=Math.hypot(X-handX,Y-handY)+65+107*release;
    line(c,-7,0,reach,0,4,r.trim?.light||'#93bed2');
    clip(c,[reach-7,-10,reach+18,0,reach-7,11,reach-5,0]);c.fillStyle='#dfedff';c.fill();
    glint(c,reach+4,0,fired*1.2,'#c6efff');c.restore()
   }
   shimmer(c,3,t,.8);
  }
 }
 function torso(c,r,m){
  const p=r.p,x=r.bx,y=r.by,f=r.unit,[nx,ny]=r.neck;
  const cadence=m.phase*TAU,pace=m.run*(m.move==='walk'?.42:1);
  const load=pace*cos(2*cadence-2.1);
  c.save();c.translate(x+f*m.axis,y+f*m.sink);c.rotate(m.tilt);c.translate(-x,-y);
  r.trim?.back(c,m);
  if(p.flap)part(c,p.flap,x-66,ny+26,.076*sin(m.t*4.4*m.rate)+pace*(.42+.16*sin(2*cadence-1.9))+.25*m.dash+.26*m.air*sin(m.k*Math.PI)+.23*m.pulse-.12*m.wind);
  if(p.pack)part(c,p.pack,x-38,214,.08*pace*sin(cadence-.36)+.045*load+.018*sin(m.t*3.07*m.rate)+.1*m.pulse-.06*m.after);
  if(!m.i)arm(c,r,m,1);
  backing(c,x,y-84,x,y-15,80,r.lining);
  backing(c,x-20,y-14,x+20,y-12,54,r.trouser);
  if(p.lens||p.bow)backing(c,x-28,217,x-32,301,49,r.lining);
  if(m.striding&&r.name==='linh'){
   // Chest facing stays behind the white sleeve when her hand swings.
   backing(c,1022,255,1010,320,44,'#293434');
   line(c,1025,292,1020,331,5,'#141412');
   line(c,962,326,1020,330,7,'#141412');
  }
  part(c,p.collar);
  c.save();c.translate(nx,ny-4*load);c.rotate(-.59*m.tilt+.031*load+.023*m.breath+m.hit*.11+.0018*m.aim);c.translate(-nx,-ny);
  part(c,p.head);r.trim?.hat(c,m);if(m.evo)shimmer(c,1,m.t,1);c.restore();
  if(!m.i)arm(c,r,m,0);else ranged(c,r,m);
  c.restore();
 }
 function draw(c,o){
  const n=o.i+1,r=forms[n],im=r.im;
  if(!r.p)return false;
  const height=o.height||[75,75*175/172,70,72][n],face=o.face||1;
  const still=o.still;
  const move=o.move||'idle',portrait=still&&o.poseOnly&&move!=='idle';
  const t=portrait?1.4:o.time||0,k=portrait?.36:cap(o.progress||0),step=portrait?0:o.step||0;
  c.save();
  try{
   c.globalAlpha*=o.alpha??1;
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
   const s=height/(518-r.y);
   c.scale(s*face,s);c.translate(-r.bx,-518);
   if(still&&!portrait||move==='idle'){
    const rest={t:still?0:t,i:o.i,evo:n===1,run:0,phase:0,snap:0,wind:0,dash:0,hit:0,k:0,act:0};
    choreograph(rest,o,'idle');
    if(!still){
     c.translate(r.bx,518);c.transform(1,0,.009*rest.flow,1+.008*rest.breath,0,0);c.translate(-r.bx,-518);
    }
    r.trim?.back(c,rest);
    if(!still&&r.p.flap)part(c,r.p.flap,r.bx-75,r.neck[1]+26,.015+.083*sin(t*3.3*rest.rate+n));
    if(!still&&r.p.rest)part(c,r.p.rest);else c.drawImage(im,r.x,r.y);
    r.trim?.hat(c,rest);
    if(!still)shimmer(c,n,t,1);
    return true;
   }
   const attack=['attack','skill','ult','support'].includes(move),phase=portrait?.27:((o.cycle||0)%1+1)%1;
   const dash=+(move==='dash'),air=+(move==='jump'),hit=move==='hit'?beat(k,-.09,.19,1):0;
   const land=move==='land'?beat(k,-.07,.23,.96):0,charge=move==='evolve'?beat(k,0,.4,1):0;
   const isRun=move==='run'||move==='walk';
   const m={step,i:o.i,evo:n===1,stride:o.stride,move:attack?'attack':move,run:isRun?cap(o.run??1):0,phase,t,k,
    wind:0,snap:0,settle:0,act:0,hit,land,air,dash,travel:(o.span||height*.94)*416/height,
    axis:21*dash-18*hit,sink:21*dash+28*land+13*hit+6*air,tilt:.34*dash+.16*land-.21*hit-.12*charge+.04*air};
   // In the fitting room and viewfinder the user can request a different
   // still pose. Do not advance the gait clock or unfreeze the rest of play.
   if(portrait){
    if(isRun)Object.assign(m,{striding:true,run:1,axis:3,sink:-6,tilt:.15});
    if(attack)Object.assign(m,{planted:true,snap:1,act:1,axis:m.i?-5:20,sink:6,tilt:m.i?.015:.202});
   }else pose(m);
   choreograph(m,o,move);
   if(charge)c.translate(0,-43*charge*r.unit);
   leg(c,r,m,1);leg(c,r,m,0);torso(c,r,m);
   return true;
  }finally{c.restore()}
 }

 // Floor supports sampled from the artwork at 16 intervals, relative to actor height.
 const supports=[
   [0,.013,.028,.041,.056,.069,.084,.097,.109,.119,.128,.138,.172,.219,.266,.309,.356],
   [0,.013,.025,.037,.053,.063,.075,.087,.097,.109,.119,.125,.153,.191,.231,.272,.316],
   [0,.013,.025,.041,.053,.066,.081,.091,.103,.113,.122,.131,.141,.147,.206,.269,.334],
 ];
 return function renderCrew(c,images,i,height,face,time,move,p,still){
   const r=forms[i+1],im=image(images,r.name);
   if(!im?.naturalWidth)return false;
   if(r.im!==im){
     r.im=im;
     r.unit=(518-r.y)/400;
     prepare(r);
   }
   const cycle=time*(i===1?1.86:i===2?1.91:1.78);
   const heavy=move==='heavy',dead=move==='dead';
   if(dead){
     const q=still?1:ease(p);
     // Roll on the hip instead of tipping the boots through the floor.
     const f=Math.min(15,Math.floor(q*16)),row=supports[i];
     const support=still?[.347,.300,.313][i]:lerp(row[f],row[f+1],q*16-f);
     c.translate(face*height*.40*q*q,-height*support);
     c.rotate(-face*1.45*q);
   }
   return draw(c,{i,evo:i===0,height,face,time,cycle,still,
       step:heavy?2:1,poseOnly:still,progress:dead?.2:p,
       move:dead||move==='hurt'?'hit':heavy?'ult':move});
 };
 })();
 const beast=(()=>{
 const {sin,cos,min,max,PI}=Math;
 const frames={
   idle:[.433,.993,1],run:[.44,.993,.94],wind:[.408,.994,1.067],
   attack:[.308,.991,.902],hit:[.518,.994,1.042],down:[.425,.975,.841]
 };
 // The guard is a seven-taloned animal. Each expression is drawn as a
 // separate cel. Cut joints from those cels just once at natural resolution.
 function strip(image,points){
   const cv=document.createElement('canvas');
   cv.width=image.naturalWidth||image.width;cv.height=image.naturalHeight||image.height;cv.v10Inked=true;
   const c=cv.getContext('2d');
   c.beginPath();for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
   c.closePath();c.clip();c.drawImage(image,0,0);return cv;
 }
 function separate(src,outline){
   const limb=strip(src,outline),body=document.createElement('canvas');
   body.width=src.width;body.height=src.height;body.v10Inked=true;
   const g=body.getContext('2d');g.drawImage(src,0,0);
   g.globalCompositeOperation='destination-out';g.drawImage(limb,0,0);
   return {limb,body};
 }
 function pivot(c,im,x,y,angle,X=x,Y=y){
   c.save();c.translate(X,Y);c.rotate(angle);c.drawImage(im,-x,-y);c.restore()
 }
 let gait,head,swipe,lift,rest;
 function parts(){
   const im=frames.run.im;
   const sprint=strip(im,[0,0,541,0,541,321,398,321,363,282,353,257,315,245,292,250,286,238,275,238,258,269,237,273,183,315,125,319,102,300,0,300]);
   return {
    ...separate(sprint,[0,53,104,51,148,66,151,126,132,154,120,232,0,241]),
    thigh:strip(im,[223,257,290,232,323,239,371,266,368,287,328,326,272,307,269,289,223,278]),
    shin:strip(im,[282,280,313,277,360,290,357,346,327,363,284,358,279,328]),
    foot:strip(im,[280,344,326,330,348,339,410,339,410,388,270,388]),
   };
 }
 function joint(c,x,y,X,Y,r){
   c.save();c.strokeStyle='#100e0c';c.lineWidth=r;c.lineCap='round';
   c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.restore()
 }
 function run(c,cycle){
   gait??=parts();
   const phase=cycle%1,hop=6*cos(phase*4*PI);
   // Two-link solve. Movement is driven by distance covered, so a planted
   // claw stays on its patch of floor as the guard changes speed.
   function leg(near){
     const p=(phase+(near?.5:0))%1,air=p<.5?0:sin((p-.5)*2*PI);
     const hip=near?217:255,base=255+hop;
     const dx=(p<.5?1-4*p:-cos((p-.5)*2*PI))*83,dy=381-air*68-base;
     const reach=min(161,Math.hypot(dx,dy)),axis=Math.atan2(dx,dy);
     const bend=Math.acos(reach/162),top=axis+bend,bottom=axis-bend;
     const kx=hip+81*sin(top),ky=base+81*cos(top);
     const ax=kx+81*sin(bottom),ay=ky+81*cos(bottom);
     c.save();
     joint(c,hip,base,kx,ky,56);joint(c,kx,ky,ax,ay,48);
     pivot(c,gait.thigh,260,255,1.14-top,hip,base);
     pivot(c,gait.shin,326,288,-.32-bottom,kx,ky);
     pivot(c,gait.foot,310,346,.10+.45*air*cos((p-.5)*2*PI),ax,ay);
     c.restore()
   }
   leg(false);leg(true);
   c.save();c.translate(0,hop);
   c.drawImage(gait.body,0,0);
   joint(c,150,99,123,108,48);
   pivot(c,gait.limb,141,103,-.12*sin(phase*PI*2));
   c.restore()
 }
 // Eyes remain part of the print. The little brass slit brightens only as
 // the claw starts to lift. No wash over the arena or HUD.
 function eye(c,x,y,angle,a){
   if(a<.01)return;
   c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(angle);
   c.strokeStyle='#ffdb62';c.lineWidth=3;c.lineCap='round';
   c.beginPath();c.moveTo(-6,0);c.lineTo(6,0);c.stroke();
   c.fillStyle='#fff7bc';c.fillRect(-2,-2,4,4);c.restore();
 }
 function draw(c,{height=245,face=1,move='idle',time=0,progress=0,still=false,cycle=time*1.9,rage=false}={}){
   const frame=frames[move]||frames.idle;
   const [ox,oy,ratio]=frame,im=frame.im;
   if(!im)return false
   const k=max(0,min(1,progress)),t=still?0:time,unit=height*ratio/im.naturalHeight;
   const x=ox*im.naturalWidth,y=oy*im.naturalHeight;
   c.save();c.scale(face*unit,unit);c.translate(-x,-y);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
   if(still)c.drawImage(im,0,0);
   else if(move==='run'){run(c,cycle)}
   else if(move==='idle'){
     head??=separate(im,[202,34,245,20,356,21,368,147,336,191,296,197,245,169,238,134,228,111]);
     const breath=sin(t*(rage?4.4:2.45));
     rest??=separate(head.body,[0,110,50,107,96,134,71,178,117,229,166,247,167,365,155,402,111,391,60,352,37,298,26,255,0,232]);
     c.drawImage(rest.body,0,0);joint(c,71,158,58,185,47);
     pivot(c,rest.limb,71,143,.025*sin(t*2.2-.49));
     joint(c,231,94,247,112,53);
     pivot(c,head.limb,232,115,.032*breath,232+1.4*breath,115+3.1*breath);
   }else if(move==='wind'){
     lift??=separate(im,[0,0,320,0,320,97,166,93,172,141,164,174,127,187,81,151,0,121]);
     c.drawImage(lift.body,0,0);joint(c,134,172,122,147,55);
     pivot(c,lift.limb,126,152,-.16*(1-k)**2+.031*sin(PI*k));
     eye(c,289,171,.6,.34+.65*k);
   }else if(move==='attack'){
     swipe??=separate(im,[375,101,589,88,589,244,384,213,348,181,365,165,376,140]);
     c.drawImage(swipe.body,0,0);
     joint(c,366,150,396,143,38);
     pivot(c,swipe.limb,378,142,-.64*(1-min(k*4,1))**2+.38*max(0,(k-.32)/.68)**2);
   }else if(move==='hit')pivot(c,im,x,y,-.062*sin(k*PI));
   else c.drawImage(im,0,0);
   c.restore();return true;
 }

 return function renderBeast(c,images,height,face,time,action,p,still){
   if(frames.idle.im!==image(images,'idle')){
      for(const key of Object.keys(frames)){
        const im=image(images,key);
        if(!im?.naturalWidth)return false;
      }
      for(const key of Object.keys(frames))frames[key].im=image(images,key);
      gait=head=swipe=lift=rest=null;
   }
   let move=action,progress=p;
   if(action==='attack'||action==='heavy'){
     if(p<.40){ move='wind'; progress=p/.40 }
     else if(p<.91){ move='attack';progress=(p-.40)/.51 }
     else move='idle';
   }else if(action==='strike')move='attack';
   else if(action==='hurt')move='hit';
   else if(action==='dead')move='down';
   else if(action==='dash')move='run';
   if(action==='heavy'&&!still){
     // Drive the long claw into the floor after the lunge.
     const s=max(0,min(1,(p-.76)/.24));
     c.translate(face*height*.064*sin(PI*p)*(1-s),0);
   }
   // Keep only the authored soles on the line, below thin transparent edge pixels.
   const bottom={run:.004,idle:.004,wind:.002,attack:.008,hit:.004,down:.017}[move]||0;
   c.translate(0,-height*bottom);
   return draw(c,{height,face,move,time,progress,still,
     cycle:action==='dash'?p*1.2:time*1.68});
 };
 })();
 const actor={duy:0,dung:1,linh:2};
 function draw(ctx,images,who,x,y,h,dir,t=0,action='idle',p=0,reduce=false){
   if(!ctx||!images||!(h>0)||!(who==='beast'||Object.prototype.hasOwnProperty.call(actor,who)))return false;
   const time=Math.floor(t*24+1e-6)/24;
   const face=dir<0?-1:1;
   p=Math.min(1,Math.max(0,p||0));
   ctx.save();
   try{
     ctx.translate(x,y);
     if(who==='beast')return beast(ctx,images,h,face,time,action,p,reduce);
     return crew(ctx,images,actor[who],h,face,time,action,p,reduce);
   }finally{ctx.restore()}
 }
 window.MXCast=Object.freeze({files,draw});
})();

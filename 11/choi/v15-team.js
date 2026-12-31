// QUẬN 444 · four approved stamp drawings. All cuts share the original sole pivot.
// Distances and attack times come from the game. Nothing here changes HP or cadence.
(()=>{
 'use strict';
 const G=globalThis,TAU=2*Math.PI,{sin,cos}=Math,cap=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>(x=cap(x),x*x*(3-2*x)),mix=(x,y,a)=>x+(y-x)*a;
 const beat=(t,a,b,d)=>smooth((t-a)/(b-a))*smooth((d-t)/(d-b));
 const reduce=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 // x,y is the source origin in the artist's registration sheet, bx the belt centre.
 // Artwork extracted losslessly at native resolution, including thin antenna & bowstring.
 const forms=[
 {name:'duy',x:27,y:15,bx:159,by:327,neck:[155,151],trouser:'#574234',lining:'#4d472c',
  legs:[[136,344,116,417,117,462,73,154],[181,344,188,418,184,462,154,252]],
  head:[26,0,247,0,246,163,210,163,191,167,156,161,122,148,83,145,60,146],
  collar:[63,138,103,146,161,160,190,165,201,151,234,196,226,259,237,288,222,335,183,348,132,343,105,335,85,303,89,261,100,205,47,192],
  flap:[19,195,85,172,84,196,63,222,49,253,25,271],
  shoulder:[95,222],elbow:[86,276],wrist:[101,331],
  upper:[65,210,86,193,111,194,129,213,120,256,115,277,79,281,50,265],
  lower:[47,261,65,256,109,266,120,280,117,301,126,318,88,341,52,317],
  fist:[78,338,101,328,119,324,135,344,129,365,113,375,82,363],
  thigh:[[94,345,165,340,155,384,138,432,110,439,84,430,71,406],[166,342,214,329,219,361,222,404,210,432,179,436,156,426,150,413]],
  shins:[[85,396,151,404,155,438,141,470,93,472,74,430],[164,413,180,404,202,405,215,413,218,449,206,473,156,470,152,435]],
  shoe:[[92,442,141,445,141,471,155,486,155,519,71,519,70,474,88,463],[158,443,209,442,212,465,255,478,253,519,154,519,154,487]]},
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
 {name:'linh',x:875,y:26,bx:990,by:323,neck:[999,162],trouser:'#30332c',lining:'#253433',
  legs:[[969,336,951,417,947,464,903,985],[1010,335,1016,418,1011,465,985,1078]],
  head:[877,0,1093,0,1091,156,1079,162,1071,204,1059,204,1053,165,1038,173,1019,173,1015,186,986,176,979,158,968,164,940,157,928,151,911,126,901,121,888,130,866,113],
  collar:[958,185,984,162,1019,167,1042,186,1055,200,1064,228,1054,244,1051,299,1047,340,1009,344,949,332,941,263],
  pack:[869,129,898,130,902,121,918,130,940,151,979,159,976,184,955,206,937,226,925,266,904,226,871,176],
  // Dây được vẽ riêng. Chỉ giữ thân cung và bàn tay, theo sát mép trong của hai cánh.
  bow:[1077,165,1093,160,1137,192,1137,424,1040,424,1040,405,1056,399,1070,384,1078,367,1078,342,1067,329,1069,309,1073,296,1088,290,1091,262,1100,225,1095,209,1091,193,1077,187],
  sleeve:[913,277,919,240,939,200,960,190,979,203,987,221,978,248,982,277,978,291,960,285,938,292,931,304,916,296],
  forearm:[930,295,951,284,965,283,1001,304,1022,310,1030,324,1015,342,993,330,941,311],
  thigh:[[950,325,1009,328,999,377,978,422,944,439,924,431,918,410,932,397,925,379,932,349],[1006,326,1042,328,1040,361,1031,410,1023,423,1008,430,985,411]],
  shins:[[924,398,974,404,984,420,981,438,971,453,920,457,918,433],[1000,395,1027,401,1033,408,1043,437,1030,455,991,456,988,433]],
  shoe:[[921,450,969,450,970,479,985,493,984,518,905,518,902,480],[991,450,1030,449,1035,466,1079,487,1082,518,988,518]]}
 ];
 const clip=(c,pts)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let j=2;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1]);c.closePath()};
 function cut(r,poly){
  const a=poly.filter((_,i)=>!(i&1)),b=poly.filter((_,i)=>i&1);
  const x=Math.min(...a),y=Math.min(...b),cv=document.createElement('canvas');
  const k=r.k||1,w=Math.max(...a)-x,h=Math.max(...b)-y;cv.width=w*k;cv.height=h*k;cv.v10Inked=true;
  const g=cv.getContext('2d');g.scale(k,k);g.translate(-x,-y);clip(g,poly);g.clip();g.drawImage(r.im,r.x,r.y,r.im.naturalWidth/k,r.im.naturalHeight/k);
  return {cv,x,y,w,h,k};
 }
 function prepare(r){
  const p={};for(const key of ['head','collar','flap','upper','lower','fist','pack','lens','sleeve','bow','forearm']){
   if(key==='head'&&r.name==='linh'){
    // Keep the chin and neck on the original image. A discarded cutout
    // canvas must never leave the archer's collar with an empty head.
    const mask=p.faceMask=new Path2D();
    for(let i=0;i<r.head.length;i+=2)mask.lineTo(r.head[i]-r.x,r.head[i+1]-r.y);
    mask.closePath();
   }else if(r[key])p[key]=cut(r,r[key]);
  }
  for(const key of ['thigh','shins','shoe'])p[key]=r[key].map(q=>cut(r,q));
  // Under the source hands, draw only the occluded strip of garment. Otherwise
  // the still shutter hand would appear a second time when the camera is raised.
  function mend(part,shape,color,texture){
   const c=part.cv.getContext('2d');c.save();c.setTransform(part.k,0,0,part.k,-part.x*part.k,-part.y*part.k);
   clip(c,shape);c.clip();c.clearRect(part.x,part.y,part.w,part.h);
   if(color){
    c.fillStyle=color;c.fillRect(part.x,part.y,part.w,part.h);
    if(texture)texture(c);
   }
   c.restore();
  }
  // The two trailing scarves turn behind the shoulder even at rest. Keep an
  // intact copy for still mode and remove the loose ends from the moving cel.
  if(p.flap){
   const X=r.x+r.im.naturalWidth/(r.k||1),Y=r.y+r.im.naturalHeight/(r.k||1);
   p.rest=cut(r,[r.x,r.y,X,r.y,X,Y,r.x,Y]);
   mend(p.rest,r.name==='duy'?[19,195,75,180,70,201,55,222,42,258,25,271]:
    [289,160,364,147,377,162,350,205,342,226,325,287,294,291],null);
  }
  if(r.name==='duy'){
   mend(p.thigh[0],[99,345,140,343,135,368,91,373],'#452f22',c=>{
    line(c,88,363,136,356,5,'#20160f');line(c,99,358,131,350,2,'#896448');
   });
   mend(p.thigh[1],[209,335,240,337,240,371,215,373],null);
   mend(p.collar,[58,272,111,275,115,342,66,350],null);
   mend(p.collar,[57,213,113,221,108,267,93,299,47,293],null);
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
   p.cuff=cut(r,[927,255,944,246,973,253,981,275,976,291,953,286,931,297,918,287]);
   // Dùng đúng vải của từng trang phục để lấp phần áo bị cánh tay che trong tranh đứng.
   mend(p.collar,[935,190,963,193,983,213,982,251,982,285,1007,303,1027,310,1031,331,1016,344,935,339],r.lining,c=>{
    const k=r.k||1;
    for(let x=939;x<1030;x+=19)for(let y=196;y<342;y+=17){
     c.drawImage(r.im,(996-r.x)*k,(231-r.y)*k,19*k,17*k,x,y,19,17);
    }
    backing(c,947,308,1037,241,17,'#62412d');
    line(c,948,304,1030,244,2,'#8f5b3c');
    backing(c,941,298,1033,297,21,'#543626');
    line(c,941,292,1031,292,2,'#976744');
    for(let j=0;j<4;j++)line(c,953+j*13,298,955+j*13,298,3,'#20150f');
    line(c,948,328,1021,339,6,'#171110');
    line(c,944,268,951,329,7,'#171110');
   });
   mend(p.collar,[935,180,960,180,945,228,941,268,948,330,937,344],null);
   mend(p.pack,[941,215,960,197,958,260,935,249],null);
  }
  // A pocket, belt and buckle overlap both trousers on the flat drawing.
  // Keep only the hem that ought to travel with each leg. Otherwise an
  // adjacent strip of cotton appears in the air at the top of the knee.
  const trouser=r.trouser;
  function weave(j,shape,tiles,edge){
   const part=p.thigh[j],c=part.cv.getContext('2d');c.save();c.setTransform(part.k,0,0,part.k,-part.x*part.k,-part.y*part.k);
   clip(c,shape);c.clip();c.clearRect(part.x,part.y,part.w,part.h);clip(c,r.thigh[j]);c.clip();
   c.fillStyle=trouser;c.fillRect(part.x,part.y,part.w,part.h);
   for(const [a,b,w,h,x,y] of tiles){const q=r.k||1;c.drawImage(r.im,(a-r.x)*q,(b-r.y)*q,w*q,h*q,x,y,w*1.05,h*1.05)};
   for(let i=0;i<edge.length-2;i+=2)line(c,edge[i],edge[i+1],edge[i+2],edge[i+3],9,'#17100c');
   c.restore();
  }
  if(r.name==='duy'){
   // 13.2: chỗ bàn tay che ống quần được vá bằng chính vải trong tranh, nằm gọn trong ống, có viền mực. Trước là một mảng màu phẳng.
   weave(0,[64,335,144,335,125,370,89,377],[[168,372,38,46,62,330],[168,372,38,46,98,330]],[96,343,86,371]);
   weave(1,[200,329,235,329,235,375,217,378,207,364],[[168,376,30,40,198,340]],[214,331,219,378]);
   // Sợi mực mảnh và mẩu da còn sót ở mép áo sau khi tách tay ra.
   mend(p.collar,[30,213,57,213,60,290,93,299,92,304,111,337,116,350,30,350],null);
   mend(p.thigh[1],[142,370,155,364,161,410,159,444,140,444],null);
   mend(p.shoe[1],[145,469,158,469,158,522,145,522],null);
  }
  if(r.name==='quai'){
   weave(0,[364,329,420,321,399,374,367,377],[[384,378,40,40,362,322],[384,378,40,40,398,322]],[398,346,366,381]);
   weave(1,[501,308,530,308,526,377,494,375],[[466,372,36,44,494,318]],[511,316,506,377]);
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
   weave(0,[965,315,1026,318,1016,345,970,337],[[965,363,36,21,970,323]],[948,322,981,325]);
   weave(1,[986,314,1047,320,1045,363,1022,347,978,350],[[1009,350,20,26,999,323],[1016,352,21,36,1019,323]],[1040,361,1042,326]);
  }
  r.p=p;
 }
 // Transform separated parts about their authored joints. Use an orthonormal width
 // across each bone, so a compressed step will not fatten a sleeve or trouser leg.
 function link(c,p,x,y,u,v,X,Y,U,V){
  const dx=u-x,dy=v-y,dx2=U-X,dy2=V-Y,d=dx*dx+dy*dy,e=1/Math.sqrt(d*(dx2*dx2+dy2*dy2)||1);
  c.save();c.transform(dx2*dx/d+dy2*dy*e,dy2*dx/d-dx2*dy*e,dx2*dy/d-dy2*dx*e,dy2*dy/d+dx2*dx*e,X,Y);
  c.drawImage(p.cv,p.x-x,p.y-y,p.w,p.h);c.restore();
 }
 function part(c,p,x=0,y=0,angle=0,X=x,Y=y){
  if(!angle&&x===X&&y===Y){c.drawImage(p.cv,p.x,p.y,p.w,p.h);return}
  c.save();c.translate(X,Y);c.rotate(angle);c.drawImage(p.cv,p.x-x,p.y-y,p.w,p.h);c.restore();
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
 const scores={
  'lan-go-cua':signature(18,1.14,21,[12,10,25,12],[-7,-36,13,4],[19,24,28,18],-31),
  'hip-hop':signature(17,1.36,23,[8,18,27,16],[-5,-41,15,0],[18,24,32,21],-47),
  'hac-hoa':signature(22,.88,29,[15,-18,16,12],[21,19,26,21],[6,-50,35,-3],39),
  'qua-tai':signature(24,1.16,19,[11,2,22,17],[4,34,31,20],[23,-22,34,25],-27),
  'anh-hung':signature(18,.8,17,[6,-12,22,5],[2,-44,11,1],[-6,-58,21,-4],27),
  'bao-luc-va-nghe-thuat':signature(21,1.21,25,[16,7,25,11],[-4,-56,24,3],[22,27,35,18],-56),
  'ben-cang':signature(19,.76,21,[7,26,13,13],[18,16,34,16],[-8,-46,27,2],42),
  'xuan-ve':signature(15,1.12,13,[5,-26,13,5],[-9,-37,20,1],[12,-45,28,6],-36),
  'thien-menh-anh-hung':signature(23,.71,16,[4,-5,24,3],[12,-38,22,11],[-11,-64,16,-5],51),
  'khong-ngay-tro-ve':signature(25,.94,31,[17,18,21,17],[9,-9,34,21],[24,-39,36,24],44),
  'dung-may':signature(24,1.04,22,[4,0,6,7],[-7,-9,12,9],[9,6,15,24],-15),
  'dung-hao':signature(15,.8,15,[-6,5,9,4],[6,14,4,15],[-12,-13,13,-3],23),
  'dung-long':signature(20,1.18,25,[8,11,14,14],[-10,-16,6,2],[13,5,20,18],-29),
  'linh-bang':signature(23,.84,15,[1,-3,7,6],[-6,-14,5,2],[7,-12,12,15],13),
  'linh-hoa':signature(19,1.14,25,[7,9,11,11],[-12,-22,12,-2],[11,5,22,18],-30),
  'linh-loi':signature(25,1.26,28,[10,4,16,14],[4,18,18,16],[-9,-27,15,0],22),
  'linh-hoang':signature(21,.72,13,[-4,-8,3,2],[-9,-26,10,0],[-15,-40,6,-6],36),
  'trang-non':signature(16,.91,18,[-7,3,5,4],[9,-8,15,12],[-5,-32,15,2],-23),
  'thien-dieu-xuan-ve':signature(15,.9,15,[3,-15,7,4],[-9,-38,10,1],[10,26,18,15],-36),
  'en-sieu-thanh':signature(24,1.33,30,[12,5,20,13],[18,24,26,15],[-5,-27,30,0],37),
  'tiet-thanh-minh':signature(22,.73,14,[6,-13,8,5],[11,16,13,10],[-7,-39,9,-3],33),
  'bach-kim':signature(23,.87,26,[11,3,12,7],[-8,-22,11,1],[16,19,24,15],-39)
 };
 const legends=[
  signature(17,1,20,[10,0,20,12],[18,-21,24,15],[-6,-46,26,1],29),
  signature(17,1,20,[0,0,1,6],[6,8,12,14],[-9,-9,6,2],-18),
  signature(17,1,20,[0,0,3,6],[6,2,8,14],[-9,-22,7,1],-16),
  signature(17,1,20,[6,0,6,6],[10,16,12,11],[-6,-28,8,0],-24),
  signature(17,1,18,[4,-6,6,6],[9,21,11,11],[-6,-25,6,2],24),
  signature(17,1,20,[6,0,6,6],[11,12,12,12],[-6,-28,14,0],28)
 ];
 // 13.5 · Nối dáng: đổi động tác thì giữ phần chênh với dáng đang có rồi cho tan nhanh (đòn đánh tan trong khoảng
 // 50 ms), nên không nhảy hình mà nút bấm vẫn ăn ngay. Chỉ đụng hình vẽ, không đụng thời điểm trúng đòn.
 const joints=new WeakMap(),SCALAR=['axis','sink','tilt','aim','wind','snap','settle','act','after','pulse','stance','run'];
 const families={idle:'di',walk:'di',run:'di'};
 function hold(m,o,action){
  const key=o.actor20;m.join=null;
  if(!key||typeof key!=='object'||o.still||o.poseOnly&&!o.time)return;
  let s=joints.get(key);const t=m.t,id=(families[action]||action+':'+(m.step||0))+'/'+m.i+(m.evo?'+':'')+m.skinId;
  if(!s||t<s.t||t-s.t>.125||s.who!==m.i+(m.evo?'+':'')){joints.set(key,s={t,id,k:m.k,who:m.i+(m.evo?'+':''),age:9,tau:.05,ch:new Map(),fresh:true});m.join=s;s.w=0;s.turn=false;return}
  if(t>s.t){
   s.age+=t-s.t;s.turn=s.id!==id||m.k<s.k-.35&&!families[action];
   if(s.turn){s.age=0;s.tau=action==='attack'||action==='hit'?.02:m.dash?.018:families[action]?.055:.032}
   s.t=t;s.id=id;s.k=m.k;s.w=s.age<s.tau*6?Math.exp(-s.age/s.tau):0;s.seen=new Set();
  }
  m.join=s;
 }
 // Một kênh là một dãy số (khớp chân, khớp tay, thân). Trả dãy đã nối.
 function join(m,name,list){
  const s=m.join;if(!s)return list;
  let c=s.ch.get(name);if(!c)s.ch.set(name,c={prev:null,off:[]});
  if(!s.seen||s.seen.has(name))return s.w&&c.prev?list.map((v,i)=>v+(c.off[i]||0)*s.w):(c.prev||(c.prev=list.slice()),list);
  s.seen.add(name);
  if(s.turn)c.off=c.prev?list.map((v,i)=>c.prev[i]-v):[];
  const out=s.w?list.map((v,i)=>v+(c.off[i]||0)*s.w):list;
  c.prev=out.slice();return out;
 }
 function choreograph(m,o,action){
  direct(m,o,action);hold(m,o,action);
  if(!m.join)return;
  const out=join(m,'than',SCALAR.map(q=>m[q]||0));
  SCALAR.forEach((q,i)=>{if(out[i]||m[q]!==undefined)m[q]=out[i]});
 }
 function direct(m,o,action){
  m.skinId=o.skinId||o.skin||'original';m.action=action;
  const s=scores[m.skinId]||legends[m.i],{k,t,i}=m;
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
   if(!i)m.tilt+=power*(action==='walk'?.05:.105); // 13.2: Duy chúi người theo đà chạy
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
  if(m.sit){
   // 13.6: ngồi và quỳ bằng đúng chân trong tranh, gập ở gối.
   const x=m.axis+(j?15:-13),y=base+m.sink;
   b=m.sit==='quy'?[x,y,x+(j?56:44),y-(j?26:16),x+(j?84:62),400-thick,0]:[x,y,x+(j?66:58),y+(j?3:9),x+(j?70:61),400-thick,0];
  }else if(m.striding)b=G.V10Motion.stepFoot(m,j,base,(ax-lo)/fac,(hi-ax)/fac,thick);
  else if(m.planted){
   b=G.V10Motion.brace(m,j,base,thick);
   b[4]+=(j?1:-1)*m.stance;b[2]+=(j?1:-1)*m.stance*.57;
  }
  else{
   const side=j?1:-1,hop=beat(m.k,0,.5,1)*m.air,bend=m.air*.25+hop*.75+m.dash*.65;
   const x=m.axis+side*18,y=base+m.sink,X=side*(31+(j?45:74)*bend+21*m.land)+(m.dash?-45:0),Y=400-thick-bend*(j?22:52);
   b=[x,y,(x+X)*.5+15+24*bend+16*m.land,(y+Y)*.5-(j?22:-8)*bend,X,Y,bend*(j?-.15:.85)];
  }
  if(m.striding&&m.run<.58&&!m.sit){
   const rest=[(hx-r.bx)/fac,base,(kx-r.bx)/fac,(ky-r.y)/fac,(ax-r.bx)/fac,(ay-r.y)/fac];
   const amount=smooth(m.run/.58);
   for(let i=0;i<6;i++)b[i]=mix(rest[i],b[i],amount);
  }
  b=join(m,'chan'+j,b);
  const [x,y,u,v,X,Y,toe]=b.map((value,idx)=>idx===6?value:value*fac+(idx%2?r.y:r.bx));
  const p=r.p;
  backing(c,x,y,u,v,47,r.trouser);backing(c,u,v,X,Y,42,r.trouser);
  link(c,p.thigh[j],hx,hy,kx,ky,x,y,u,v);
  link(c,p.shins[j],kx,ky,ax,ay,u,v,X,Y);
  part(c,p.shoe[j],ax,ay,toe,X,Y);
  if(m.striding&&r.name!=='quai'&&r.name!=='linh'){
   // Linh already has folds in the trouser cut. A second stroke projects past the knee.
   const fold=Math.abs(X-2*u+x)/fac;
   c.save();c.translate(u,v);c.rotate(-.3*Math.atan2(X-u,Y-v));
   line(c,7,10,28,4,3.2,'#201713');
   line(c,11,7,23,3,1.5,'#85603d');
   if(fold>16)line(c,17,5,27,-4,2.5,'#251917');
   c.restore();
  }
 }
 function arm(c,r,m,j){
  const p=r.p,[sx,sy]=r.shoulder,[ex,ey]=r.elbow,[wx,wy]=r.wrist;
  const f=r.unit;
  let [x,y,u,v,X,Y]=G.V10Motion.armPose(m,j,0,(sy-r.y)/f).map((v,i)=>v*f+((i%2)?r.y:r.bx));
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
  if(m.sit&&m.i===0){ // tay gác lên đùi
   u=x+(j?4:2)*f;v=y+56*f;X=r.bx+(j?64:26)*f;Y=r.y+(j?246:252)*f;
  }
  [x,y,u,v,X,Y]=join(m,'tay'+j,[x,y,u,v,X,Y]);
  if(m.originalDuy&&m.planted&&m.action==='attack'){
   // Basic Original fists use the lengths of the artist's actual bones.
   // Hip turn and shoulder follow-through carry the punch; neither sleeve
   // telescopes. Keep the same combat clock, step, and target/reach.
   const base=r.bx+(j?1:-1)*44*f,limit=(striking?(j?12:17):14)*f;
   const shift=Math.max(-limit,Math.min(limit,x-base))-(x-base);
   x+=shift;u+=shift;X+=shift;
   const a=Math.max(1,Math.hypot(u-x,v-y)),maxUpper=Math.hypot(ex-sx,ey-sy)*(m.evo?1.05:1.09);
   const first=Math.min(1,maxUpper/a),oldU=u,oldV=v;
   u=x+(u-x)*first;v=y+(v-y)*first;
   X+=u-oldU;Y+=v-oldV;
   const b=Math.max(1,Math.hypot(X-u,Y-v)),maxLower=Math.hypot(wx-ex,wy-ey)*1.10;
   const last=Math.min(1,maxLower/b);
   X=u+(X-u)*last;Y=v+(Y-v)*last;
  }
  const tone=r.trim?.cloth||(m.evo?'#413330':'#53492f');
  // 13.6: lúc chạy và ngồi, miếng lót vai thò ra thành đốm xanh trên ngực áo; kéo vào dưới ống tay.
  backing(c,x,y,r.bx+(j?19:m.striding?-52:-19),y+(m.striding&&!j?9:15),m.striding?38:51,tone);
  backing(c,x,y,u,v,45,tone);backing(c,u,v,X,Y,37,tone);
  link(c,p.upper,sx,sy,ex,ey,x,y,u,v);link(c,p.lower,ex,ey,wx,wy,u,v,X,Y);
  const a=Math.atan2(Y-v,X-u)-Math.atan2(wy-ey,wx-ex);
  if(r.trim?.stick)r.trim.stick(c,X,Y,a,m,j);
  part(c,p.fist,wx,wy,a,X,Y);
  if(m.evo&&m.snap>.4&&striking){
   c.save();c.translate(X,Y);c.rotate(a);
   for(let k=-1;k<2;k++){
    clip(c,[k*12,33,k*12+6,59,k*12+9,74,k*12+13,58,k*12+9,28]);
    c.fillStyle='#d3c4a3';c.fill();c.lineWidth=2;c.strokeStyle='#271e1b';c.stroke();
   }c.restore()
  }
 }
 // The upgrade rides on the existing lens and leather strap. The camera,
 // sleeve and viewfinder share the very same recoil in the field and the lab.
 function optics(c,t,flash){
  c.save();c.translate(800,267);
  const circle=(x,y,w,h,col)=>{
   c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fillStyle=col;c.fill()
  };
  const dark='#160f0d',copper='#ac6a38',edge='#f3be6e',glass='#79ded2';
  backing(c,-15,-25,-15,-55,12,copper);
  c.fillStyle=dark;c.fillRect(-35,-79,62,37);
  c.fillStyle=copper;c.fillRect(-31,-75,54,29);
  c.fillStyle='#1b342f';c.fillRect(-27,-72,46,23);
  for(let x=-22;x<16;x+=9)line(c,x,-68,x,-55,4,glass);
  for(let j=0;j<4;j++){
   const x=2+10*j;
   circle(x,0,25,31,dark);circle(x+1,0,21,27,j===1?'#49352d':copper);
   line(c,x-3,-23,x+1,-24,3,edge)
  }
  circle(35,0,22,28,dark);circle(36,0,17,23,glass);circle(36,0,13,19,'#163533');
  circle(38,0,9,14,'#10151a');circle(40,-7,4,6,'#fff3c3');
  glint(c,40,-6,.28+.12*sin(t*3)+1.6*flash,'#ebffff');
  c.restore()
 }
 function rangedPose(m){
  const focus=cap(m.wind*.84+m.snap+m.settle*.46),fired=m.act*beat(m.k,.29,.36,.55);
  const pace=m.run*(m.move==='walk'?.49:1),sway=pace*cos(TAU*m.phase+.15);
  const wave=pace*m.rate*sin(TAU*m.phase-.6)-1.4*m.air*sin(TAU*m.k)+m.land;
  const X=1077+34*focus+10*m.pulse+20*pace+11*sway,Y=311+wave*8-84*focus+m.aim*.58-29*pace+7*sway;
  return {focus,fired,pace,sway,wave,X,Y};
 }
 function ranged(c,r,m,pose){
  const p=r.p,{wind,snap,t}=m,{focus,fired,pace,sway,wave}=pose;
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
   part(c,p.lens);
   if(m.camera)optics(c,t,fired);
   else{shimmer(c,2,t,.8);glint(c,801,265,fired*2,'#e4f7e2')}
   c.restore()
  }else{
   const release=m.planted?smooth((m.k-.352)/.067):0;
   // Tilt the bow forward for shin clearance. The free arm travels
   // opposite her near knee, trailing at the point of heel strike.
   const d=focus*36,{X,Y}=pose;
   const a=-.062*wave+angle-.15*m.pulse+.1*sweep-.14*pace,C=cos(a),S=sin(a);
   part(c,p.bow,1077,311,a,X,Y);
   const topX=X+13*C+121*S,topY=Y+13*S-121*C;
   const tipX=X-25*C-94*S,tipY=Y-25*S+94*C;
   const tx=1013-d-19*m.pulse-43*sway-16*pace,
    ty=326-103*focus+wave*4-.23*m.aim-34*pace+19*sway;
   const e=938-25*focus-9*m.pulse-29*sway-8*pace,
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
 // Record the bottom of the native head cutting polygon after all rotations
 // so a low guard, crouch or turn never stretches the head/visor/lure.
 function keepHead(c,r,meta){
  if(!meta||!r.head)return;
  const q=c.getTransform();let bottom=-Infinity;
  for(let j=0;j<r.head.length;j+=2)bottom=Math.max(bottom,q.b*r.head[j]+q.d*r.head[j+1]+q.f);
  meta.headBottom=bottom;
 }
 function torso(c,r,m,meta){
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
  if(p.lens)backing(c,x-28,217,x-32,301,49,r.lining);
  const pose=m.i&&rangedPose(m);
  // Tay cầm cung ở sau ngực, chỉ bàn tay và cung ở trước. Dùng chung điểm nắm với dây.
  if(p.bow){
   const {X,Y,focus}=pose,elbowX=mix(1036,X,.58)-7*(1-focus),elbowY=mix(216,Y,.58)+6;
   backing(c,1036,216,elbowX,elbowY,36,'#d1b28d');
   backing(c,elbowX,elbowY,X,Y,29,'#c59068');
   link(c,p.cuff,949,251,949,285,1036,216,elbowX,elbowY);
   for(let l=0;l<4;l++){
    const place=.18+l*.09,u=mix(elbowX,X,place),v=mix(elbowY,Y,place);
    line(c,u-2,v+4,u+2,v-3,1,'#7b502d');
   }
  }
  part(c,p.collar);
  r.trim?.belt?.(c,m);
  c.save();c.translate(nx,p.faceMask?ny:ny-4*load);c.rotate(-.59*m.tilt+.031*load+.023*m.breath+m.hit*.11+.0018*m.aim);c.translate(-nx,-ny);
  keepHead(c,r,meta);
  if(p.faceMask){
   c.save();c.translate(r.x,r.y);c.clip(p.faceMask);c.drawImage(r.im,0,0,r.im.naturalWidth/(r.k||1),r.im.naturalHeight/(r.k||1));c.restore();
  }else part(c,p.head);
  r.trim?.hat(c,m);if(m.evo)shimmer(c,1,m.t,1);c.restore();
  if(!m.i)arm(c,r,m,0);else ranged(c,r,m,pose);
  c.restore();
 }
 const valid=o=>o&&[0,1,2].includes(o.i)&&(o.i!==2||!o.evo)&&(o.skin??'original')==='original';
 const formIndex=o=>o.i?o.i+1:+!!o.evo;
 // Mặt buồn cho cảnh truyện: cùng bản vẽ, chỉ đổi chân mày, mí mắt và miệng. Hỏng tranh thì dùng mặt cũ.
 const sadForms={};
 function sad(n){
  if(n===1)return null;let r=sadForms[n];
  if(!r&&forms[n].p){r=sadForms[n]={...forms[n],p:null};const im=r.im=new Image();G.Q30Img(im,'v10-private/team15/'+r.name+'-buon.png?v=1360').then(ok=>{if(ok)prepare(r)})}
  return r?.p?r:null;
 }
 const net=new Map();
 function sac(r,buon){
  const co=net.get(r);if(co)return co;
  const im=G.Q40Net('v10-private/team15/'+r.name+(buon?'-buon':'')+'.png');if(!im)return r;
  const to={...r,im,p:null,k:im.naturalWidth/r.im.naturalWidth};prepare(to);net.set(r,to);return to;
 }
 function drawNative(c,o,variant,meta){
  const mood=o?.mood;
  if(!variant&&!valid(o))return !!(o?.skin&&o.skin!=='original'&&G.Q16Skins?.draw(c,o));
  o=G.Q16FX?.poseInput?.(o)||o;
  o=G.Q20Clock?.sample(o)||o;
  const n=formIndex(o);let r=variant||mood==='buon'&&sad(n)||forms[n];
  // 13.3: người được phóng to trong cảnh truyện thì vẽ bằng bản nét gấp ba.
  if(!variant&&r.p&&G.Q40Net){const q=c.getTransform();if((o.height||75)*Math.hypot(q.c,q.d)>560)r=sac(r,mood==='buon'&&r!==forms[n])}
  const im=r.im;
  if(!r.p||!G.V10Motion)return false;
  const camera=n===2&&o.evo&&!variant;
  const height=o.height||(camera?84:[75,75*175/172,70,72][n]),face=o.face||1;
  const still=o.still||G.Q4J?.state?.reduce||reduce?.matches;
  // Vừa dứt một động tác: còn vẽ bằng khớp cho tới khi tan hết phần chênh rồi mới về hình đứng yên.
  const tail=joints.get(o.actor20),easing=!still&&!o.poseOnly&&tail&&(tail.id.slice(0,2)!=='di'||tail.w>.02)&&o.time-tail.t<.125;
  const move=o.move||'idle',portrait=still&&o.poseOnly&&move!=='idle';
  if(meta)meta.move=move;
  const t=portrait?1.4:o.time||0,k=portrait?.36:cap(o.progress||0),step=portrait?0:o.step||0;
  c.save();
  try{
   c.globalAlpha*=o.alpha??1;
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
   const s=height/(518-r.y);
   c.scale(s*face,s);c.translate(-r.bx,-518);
   // Khi thoại, giữ nguyên tranh Linh và nhịp thở. Trong trận, nối khớp liên tục từ đứng sang chạy và ngắm.
   if((still&&!portrait||move==='idle'&&(o.i!==2||o.poseOnly)&&!easing)&&!o.sit){
    const rest={t:still?0:t,i:o.i,evo:n===1,run:0,phase:0,snap:0,wind:0,dash:0,hit:0,k:0,act:0};
    choreograph(rest,o,'idle');
    if(!still){
     c.translate(r.bx,518);c.transform(1,0,.009*rest.flow,1+.008*rest.breath,0,0);c.translate(-r.bx,-518);
    }
    r.trim?.back(c,rest);
    if(!still&&r.p.flap)part(c,r.p.flap,r.bx-75,r.neck[1]+26,.015+.083*sin(t*3.3*rest.rate+n));
    if(r.trim?.stick){r.trim.stick(c,101,331,0,rest,0);r.trim.stick(c,230,331,0,rest,1)}
    keepHead(c,r,meta);
    if(!still&&r.p.rest)part(c,r.p.rest);else c.drawImage(im,r.x,r.y,im.naturalWidth/(r.k||1),im.naturalHeight/(r.k||1));
    r.trim?.belt?.(c,rest);
    r.trim?.hat(c,rest);
    if(camera)optics(c,rest.t,0);else if(!still)shimmer(c,n,t,1);
    return true;
   }
   const attack=['attack','skill','ult','support'].includes(move),phase=portrait?.27:((o.cycle||0)%1+1)%1;
   const dash=+(move==='dash'),air=+(move==='jump'),hit=move==='hit'?beat(k,-.09,.19,1):0;
   const land=move==='land'?beat(k,-.07,.23,.96):0,charge=move==='evolve'?beat(k,0,.4,1):0;
   const isRun=move==='run'||move==='walk';
   const m={step,camera,i:o.i,evo:n===1,originalDuy:!!meta,stride:o.stride,move:attack?'attack':move,run:isRun?cap(o.run??1):0,phase,t,k,
    wind:0,snap:0,settle:0,act:0,hit,land,air,dash,travel:(o.span||height*.94)*416/height,
    axis:21*dash-18*hit,sink:21*dash+28*land+13*hit+6*air,tilt:.34*dash+.16*land-.21*hit-.12*charge+.04*air};
   // In the fitting room and viewfinder the user can request a different
   // still pose. Do not advance the gait clock or unfreeze the rest of play.
   if(portrait){
    if(isRun)Object.assign(m,{striding:true,run:1,axis:3,sink:-6,tilt:.15});
    if(attack)Object.assign(m,{planted:true,snap:1,act:1,axis:m.i?-5:20,sink:6,tilt:m.i?.015:.202});
   }else G.V10Motion.pose(m);
   // Start the first stride on the same body and bow as the last idle frame.
   if((o.i===2||easing&&move==='idle')&&!still&&(move==='idle'||isRun)){
    m.striding=true;
    m.sink-=2.4*sin(t*2.52+1.4)*(1-m.run);
   }
   if(o.sit)Object.assign(m,{striding:true,run:0});
   choreograph(m,o,move);
   if(o.sit){m.sit=o.sit;m.sink=(o.sit==='quy'?88:66)*(n===1?1.04:1);m.axis=0;m.tilt=o.sit==='quy'?.1:.02}
   if(charge)c.translate(0,-43*charge*r.unit);
   const gait=G.Q20Clock?.bowGait(o);
   let lower=m;
   if(gait&&!still){
    // Legs follow the resolved path. Keep the draw hand on the nock and
    // let the shoulder absorb part of the step while the arrow is aimed.
    lower={...m,move:gait,run:cap(o.run),planted:false,wind:0,snap:0,settle:0,stance:0};
    G.V10Motion.pose(lower);
    m.sink=lower.sink+.24*m.sink;
    m.axis=lower.axis+.48*m.axis;
    m.tilt+=.32*lower.tilt;
    lower.sink=m.sink;lower.axis=m.axis;
   }
   leg(c,r,lower,1);leg(c,r,lower,0);torso(c,r,m,meta);
   return true;
  }finally{c.restore()}
 }
 // Original-only proportion pass. This is the approved native-sprite proof:
 // widen the cloth, shoulder and leg silhouette below the head seam, without
 // changing head pixels, soles, world scale, costume assets, or animation time.
 // The bounded pair of canvases is reused. Only rows through the body need
 // remapping; copy head and boots in one blit each, then compose the full actor.
 const bodyProfiles=[
  [[0,0],[.33,0],[.42,.08],[.57,.09],[.67,.05],[.76,.055],[.86,.04],[.92,0],[1,0]],
  [[0,0],[.33,0],[.41,.11],[.55,.12],[.65,.085],[.75,.08],[.86,.055],[.92,0],[1,0]]
 ];
 const bodyBufferSets=[];let lastPose='';
 function bodyAmount(p,curve){
  for(let j=1;j<curve.length;j++)if(p<=curve[j][0]){
   const [x,y]=curve[j-1],[X,Y]=curve[j];return mix(y,Y,smooth((p-x)/(X-x)));
  }
  return 0;
 }
 function draw(c,o,variant){
  if(variant||o?.i!==0||(o.skin??'original')!=='original'||o.costume||!forms[formIndex(o)]?.p)
   return drawNative(c,o,variant);
  const h=o.height||(o.evo?75*175/172:75);
  if(!Number.isFinite(h)||h<=0)return drawNative(c,o,variant);
  // Respect the destination's physical pixel density but bound story/wardrobe
  // scratch allocations. Never use a scaled height in the native gait math.
  const q=c.getTransform(),density=Math.min(3,Math.max(1,Math.hypot(q.a,q.b),Math.hypot(q.c,q.d)));
  const pxH=Math.min(720,Math.max(1,Math.ceil(h*density))),scale=pxH/h;
  const ox=Math.ceil(pxH*1.18),oy=Math.ceil(pxH*1.48),w=Math.ceil(pxH*3.05),hh=Math.ceil(pxH*1.82);
  // Keep a separate small pair for live play so a story/wardrobe portrait
  // cannot force repeated canvas reallocations when the camera returns.
  const slot=+(pxH>220),bodyBuffers=bodyBufferSets[slot]??(bodyBufferSets[slot]=[document.createElement('canvas'),document.createElement('canvas')]);
  const [a,b]=bodyBuffers;
  for(const cv of bodyBuffers){
   cv.v10Inked=true;
   if(cv.width<w||cv.height<hh){cv.width=Math.max(cv.width,w);cv.height=Math.max(cv.height,hh)}
  }
  // The wet-street reflection asks for the same pose again in the same frame.
  // Small live figures only: close-ups may receive sharper art between calls.
  let same='';
  if(h<=260&&!o.actor20&&o.time!=null){
   same=slot+'|'+pxH;for(const k in o){const v=o[k];if(k==='alpha'||k==='face')continue;if(v&&typeof v==='object'||typeof v==='function'){same='';break}same+='|'+k+v}
   if(same&&lastPose===same){paste();return true}
  }
  lastPose='';
  function paste(){
   c.save();try{
    c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
    c.scale((o.face||1)<0?-1:1,1);c.drawImage(b,0,0,w,hh,-ox/scale,-oy/scale,w/scale,hh/scale);
   }finally{c.restore()}
  }
  const ac=a.getContext('2d'),bc=b.getContext('2d'),top=oy-pxH,meta={};
  ac.setTransform(1,0,0,1,0,0);ac.clearRect(0,0,w,hh);
  ac.save();ac.setTransform(scale,0,0,scale,ox,oy);
  let ok;try{ok=drawNative(ac,{...o,height:h,face:1,alpha:1},undefined,meta)}finally{ac.restore()}
  if(!ok)return false;
  bc.setTransform(1,0,0,1,0,0);bc.clearRect(0,0,w,hh);
  bc.imageSmoothingEnabled=true;
  const seam=Math.max(top+.33*pxH,meta.headBottom??top),first=Math.min(hh,Math.ceil(seam)),end=Math.max(first,Math.min(hh,Math.ceil(top+.92*pxH)));
  if(first>0)bc.drawImage(a,0,0,w,first,0,0,w,first);
  const curve=bodyProfiles[+!!o.evo];
  // A live 75-unit sprite needs no hundreds of sub-pixel blits on phones.
  // Photo/wardrobe close-ups retain exact one-row proof resolution.
  // 14.7.8: the street hero stands about 140 units tall. At one row per blit he
  // alone cost several hundred draws a frame, most of the walk's budget.
  const strip=h<=260?Math.max(1,Math.round(pxH/40)):1;
  for(let y=first;y<end;y+=strip){
   const bh=Math.min(strip,end-y),p=(y+bh*.5-top)/pxH;
   let k=bodyAmount(p,curve);
   if(seam>top+.33*pxH)k*=smooth((y-seam)/Math.max(1,pxH*.055));
   if(k<.0001){bc.drawImage(a,0,y,w,bh,0,y,w,bh);continue}
   // Stretch the transverse body only. The hand outside the torso band
   // is translated, not enlarged into a longer wrist or a bigger fist.
   const center=ox+(meta.move==='attack'?Math.max(0,1-Math.abs(p-.56)/.5)*pxH*16/290:0);
   const lo=Math.max(0,Math.round(center-pxH*.34)),hi=Math.min(w,Math.round(center+pxH*.34));
   const left=lo-k*(center-lo),right=hi+k*(hi-center);
   if(lo)bc.drawImage(a,0,y,lo,bh,left-lo,y,lo,bh);
   bc.drawImage(a,lo,y,hi-lo,bh,left,y,right-left,bh);
   if(hi<w)bc.drawImage(a,hi,y,w-hi,bh,right,y,w-hi,bh);
  }
  if(end<hh)bc.drawImage(a,0,end,w,hh-end,0,end,w,hh-end);
  paste();lastPose=same;
  return true;
 }
 const jobs=forms.map(r=>new Promise(resolve=>{
  const im=r.im=new Image();r.unit=(518-r.y)/400;
  im.fetchPriority='high';
  G.Q30Img(im,'v10-private/team15/'+r.name+'.png').then(ok=>{if(ok)prepare(r);resolve(ok)});
 }));
 // A costume changes cloth and regalia, never the authored joint positions.
 function tailor(n,trim){
  const base=forms[n];
  if(!base?.p)return;
  const im=trim.dye(base.im,n);
  im.naturalWidth=im.width;im.naturalHeight=im.height;
  const r={...base,im,trim,lining:trim.cloth};
  prepare(r);
  return (c,o)=>draw(c,o,r);
 }
 G.Q15Team=Object.freeze({draw,valid,tailor,choreograph,join,ready:Promise.all(jobs),available:o=>valid(o)&&!!forms[formIndex(o)]?.p});
})();

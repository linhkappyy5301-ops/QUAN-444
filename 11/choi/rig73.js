// QUẬN 444 • Xuân Về • a single mirrored 2.5D view with NB3 stride curves.
// Coordinates in this file refer to a 400-unit-high copy of each source cel.
// Cache only cut pieces. Foot positions, joints and weapon pivots are continuous.
(()=>{
 'use strict';
 const G=globalThis,quietMode=G.matchMedia?.('(prefers-reduced-motion:reduce)'),T=Math.PI*2, lim=v=>Math.max(0,Math.min(1,v));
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
    knee:[211,302,217,295,239,295,249,301,250,318,244,326,216,326,211,322],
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
    hat:[46,24,196,26,218,94,198,139,182,150,155,150,138,144,125,145,77,141,47,129],
    body:[77,155,124,138,167,151,186,175,176,220,199,257,135,255,89,278,59,287,77,248,106,228,116,189],
    pack:[0,62,58,76,67,149,60,180,101,213,94,254,52,253,0,154],
    hand:[50,153,104,147,135,145,153,151,154,156,147,160,143,173,116,175,109,190,94,197,61,191],
    bow:[199,0,314,0,315,254,236,328,214,310,239,261,265,233,278,186,254,186,236,205,183,206,169,164,268,160,293,158,273,109,246,67,212,35]}},
  {key:'linh-evo',belt:[254,235],neck:[258,151],arm:[285,179],ink:'#24253e',fabric:'#536698',
   legs:[[216,259,176,328,152,378,112,235],[271,259,309,328,328,378,244,378]],hem:261,
   cuts:{
    hat:[179,47,266,45,296,87,306,107,299,131,288,150,264,150,255,146,239,142,211,141,200,149,184,146,177,137],
    body:[191,157,218,137,242,126,262,140,279,158,291,175,284,206,292,229,323,267,313,279,289,271,265,275,247,299,214,294,188,310,176,298,149,286,136,302,131,313,139,280,187,261,191,238,209,221,233,216,240,201,208,184],
    pack:[0,0,176,0,177,119,182,143,156,164,113,179,108,194,82,194,60,161,0,148],
    cloth:[0,217,93,196,114,197,153,181,172,176,204,176,214,198,194,234,174,259,113,285,70,363,0,354],
    hand:[163,153,179,142,199,147,207,154,226,154,244,146,258,148,265,153,258,170,237,170,220,174,208,173,190,181,164,180],
    bow:[320,0,449,0,445,143,419,144,419,155,430,155,448,222,379,322,326,322,337,259,348,234,374,200,402,180,404,176,368,181,346,196,295,185,275,173,279,161,348,158,359,161,393,158,403,157,408,154,408,144,395,144,392,141,373,120,368,84,337,68,328,50,313,40]}}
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
 // Moonstone. Keep the scarf and silver gorget on the chest, under both
 // the turning jaw and the moving string hand. Ink once, in cel coordinates.
 function moonMantle(p){
  const c=p.body.cv.getContext('2d');
  c.save();c.resetTransform();c.translate(-p.body.x,-p.body.y);
  const ink='#26253d',rim='#fff9e3';
  const panel=(path,a,b,w=2)=>{
   const d=new Path2D(path);
   if(a){c.fillStyle=a;c.fill(d)}
   if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke(d)}
  };
  c.lineJoin='round';c.lineCap='round';
  const satin=c.createLinearGradient(220,139,238,185);
  for(const [k,hue] of [[0,'#495479'],[.22,'#cae5ff'],[.46,'#758cbb'],[.58,'#526399'],[.82,'#c6d4ec'],[1,'#6b79a3']])satin.addColorStop(k,hue);
  // Stiff raised collar protects the joint even at the extreme of a dash.
  panel('M215 148 L213 132 Q226 137 239 131 L262 139 Q258 151 276 156 L284 177 L263 193 L225 177 Z','#323a61',ink,3);
  panel('M224 151 Q244 139 263 150 L277 161 L270 175 L228 164 Z','#485787');
  panel('M205 140 C220 138 245 156 263 154 L278 159 Q268 172 251 176 L224 193 L208 171 Q213 154 205 140 Z',satin,ink,3);
  panel('M208 143 Q228 151 249 154 L266 156 Q237 161 214 151 Z','#e8f6ff');
  panel('M215 156 Q236 171 264 160 Q251 172 220 170 Z','#3a507f');
  panel('M218 172 Q245 177 265 162 Q251 179 222 185 Z','#ecf5ff',ink,1.6);
  panel('M266 162 L285 174 Q285 184 278 192 L261 180 L247 190 L237 187 L249 176 Z',satin,ink);
  panel('M244 185 L261 174 L279 188 M227 185 L247 175',null,rim,2.2);
  panel('M265 158 L276 169 L267 186 L255 171 Z','#c6d9e4',ink,2.5);
  panel('M265 162 L272 170 L267 181 L259 171 Z','#3972b4','#fffcdf',1.8);
  panel('M265 162 L269 170 L260 171 Z M269 170 L267 181 L272 170 Z','#cdfcff');
  c.restore();
 }
 function prepare(r,im){
  if(r.im===im)return r.inked;
  const p={};for(const k in r.cuts){
   if(k==='hat'&&(r===data[4]||r===data[5])){
    // Both archer forms share the neck pivot with the torso. Read the
    // face from the source cel, even if temporary limb canvases are lost.
    const points=r.cuts.hat,mask=p.faceMask=new Path2D();
    for(let i=0;i<points.length;i+=2)mask.lineTo(points[i],points[i+1]);
    mask.closePath();
    // Downsample only the face region during the ink pass. Sending the
    // entire illustration through it would soften the eyes on phones.
    const xs=points.filter((_,i)=>!(i&1)),ys=points.filter((_,i)=>i&1);
    const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
    const scale=im.naturalHeight/400;
    p.faceRect=[x*scale,y*scale,w*scale,h*scale,x,y,w,h];
   }else p[k]=cut(im,r.cuts[k]);
  }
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
  if(r===data[5]){
   // Remove two folds of the static hanging train from the thigh cuts.
   // Stitch together only the roots of the large ice feathers. The
   // tiny satellite crystals are intentionally suspended in free air.
   const g=p.pack.cv.getContext('2d');g.save();
   g.translate(-p.pack.x,-p.pack.y);g.globalCompositeOperation='destination-over';
   line(g,154,133,183,151,11,'#cdeaff');
   line(g,131,124,179,146,8,'#9fc8ec');
   line(g,137,143,176,149,9,'#7091ca');
   line(g,146,139,183,156,25,'#486492');g.restore();
   p.upper0=cut(im,[187,282,213,279,246,284,214,312,180,333,159,320]);
   p.lower0=cut(im,[149,334,178,316,196,328,168,369,138,370]);
   p.sole0=cut(im,[126,359,163,354,179,377,182,401,116,401,112,373]);
   p.upper1=cut(im,[258,270,291,263,321,306,326,332,300,340,276,298]);
   p.lower1=cut(im,[292,333,328,321,360,362,344,378,310,381]);
   // Keep the translucent tails behind the knees as the legs scissor.
   p.train=cut(im,[229,288,253,279,285,297,281,331,252,341,210,353]);
   p.sleeve=cut(im,[161,147,190,142,207,150,205,169,197,180,171,183,161,166]);
   moonMantle(p);
  }
  if(r===data[1]&&assets['duy-attack']?.naturalWidth){
   p.claw=cut(assets['duy-attack'],[295,353,318,334,362,335,419,348,425,400,296,400]);
  }
  if(p.hand&&r===data[4]){
   // The reference cel has its own drawing hand and arrow over the collar.
   // Fill only the occluded fabric on the cached chest before posing the
   // independent arm. Both archer forms share this shoulder landmark.
   const c=p.body.cv.getContext('2d');
   c.save();c.resetTransform();c.translate(-p.body.x,-p.body.y);
   polygon(c,[77,154,118,138,154,139,184,157,190,178,175,190,154,201,119,182,100,183,89,177],r.ink);
   polygon(c,[86,156,120,142,154,143,177,157,183,175,166,195,122,179,93,174],'#514050');
   polygon(c,[118,144,158,145,174,158,167,178,156,191,139,170],'#fff3e7');
   polygon(c,[129,144,156,145,161,158,156,173,141,159],'#df9268');
   line(c,115,149,124,183,4,'#322637');
   line(c,167,157,178,176,3,'#38273a');
   c.restore();
  }
  if(p.knee){
   // Dũng's rolled sleeve and leather straps are static on the chest.
   const c=p.body.cv.getContext('2d');
   c.save();c.resetTransform();c.translate(-p.body.x,-p.body.y);
   polygon(c,[109,168,152,146,207,162,208,203,200,225,130,230,100,204],'#211820');
   polygon(c,[111,167,161,156,203,167,201,219,129,224,106,209],'#423041');
   line(c,168,178,168,217,6,'#1b141d');
   line(c,182,177,185,219,4,'#8b582d');
   // Hide the painted sleeve on the source chest behind the live arm.
   polygon(c,[109,164,130,151,155,169,180,181,197,177,205,200,170,218,150,211,111,191],'#231824');
   line(c,118,183,144,162,25,'#493441');
   line(c,121,205,158,176,9,'#805036');
   line(c,159,177,190,174,5,'#ad793e');
   c.restore();
  }
  r.im=im;return r.inked=p;
 }
 function paint(c,p,x=0,y=0,a=0,u=x,v=y,sx=1,sy=1){
  if(!a&&sx===1&&sy===1){c.drawImage(p.cv,p.x-x+u,p.y-y+v);return}
  c.save();c.translate(u,v);if(a)c.rotate(a);if(sx!==1||sy!==1)c.scale(sx,sy);
  c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 // Fit a piece to the target bone in one affine operation. The transverse
 // axis stays a unit vector so folds do not widen as a leg straightens.
 function link(c,p,x,y,X,Y,a,b,A,B){
  const u=X-x,v=Y-y,dx=A-a,dy=B-b,len2=u*u+v*v;
  const across=1/Math.sqrt(len2*(dx*dx+dy*dy)||1);
  c.save();
  c.transform(dx*u/len2+dy*v*across,dy*u/len2-dx*v*across,
              dx*v/len2-dy*u*across,dy*v/len2+dx*u*across,a,b);
  c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 function leg(c,r,p,j,f,m){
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
  if(m.striding&&j===0&&m.i===0){
   // A planted idle pose turns the near shoe outwards. Use the matching
   // forward-facing boot on both steps when the character moves in profile.
   const far=r.legs[1];
   paint(c,p.sole1,far[4],far[5],tilt,X,Y,.94,1);
  }else paint(c,p['sole'+j],ax,ay,tilt,X,Y);
 }
 // Measured heel extents, toe extents and tread depths at the ankle pivot.
 // The oblique ground is evaluated at the active support point as the boot rolls.
 const treads=[
  [[31,31,27],[26,52,25]],[[31,30,28],[30,42,25]],
  [[38,26,29],[25,55,27]],[[35,33,28],[29,58,29]],
  [[26,23,25],[17,53,23]],[[24,29,22],[18,46,22]]
 ];
 function feet(r,m,j){
  const {i,evo,s,run,phase,land,air,dash,launch,hit,sink,axis,stance}=m;
  const [,hy,,ky,,ay]=r.legs[j],side=j?1:-1;
  const x=axis+side*19,y=hy+sink;
  const [heel,tip,thick]=treads[2*i+(+evo)][j];
  if(m.striding&&i===2&&evo){
   // Tiên Nữ F already flies above the floor in her source pose. Point
   // her nearer ankle back, leading with the far knee in the glide.
   const d=run*(m.move==='walk'?.66:1),lift=d*Math.sin(T*phase-.6);
   const u=side*49-(j?14:27)*d,v=(j?327:334)-(j?35:7)*d+8*lift;
   const X=side*68-(j?42:75)*d-7*lift,Y=375-(j?32:43)*d+7*lift;
   return [axis+side*24,hy+sink,u,v,X,Y,(j?.42:.94)*d-.1*lift];
  }
  if(m.striding){
   const tread=i===0?treads[+evo][1]:[heel,tip,thick];
   return G.V10Motion.stepFoot(m,j,hy,...tread);
  }
  if(m.planted)return G.V10Motion.brace(m,j,hy,thick);
  let X=side*(32+stance*(i?45:33)),Y=400-thick;
  if(i===0)X+=side*(23*m.act+29*m.heavy)+14*m.rush;
  let toe=0,bend=0;
  if(run){
   const leg=j?s.l:s.r,stride=(phase+(j?.5:0))%1;
   const cur=Math.sin(stride*T),swing=Math.cos(stride*T);
   // Linear support travel follows the same span as the world-space player.
   // The airborne ankle returns along a cubic curve, as in the reference run.
   const support=(.25-stride)*m.travel;
   const cycle=m.travel*(soft((stride-.5)*2)-.5)*.5;
   const forward=stride<.5?support:cycle;
   const depth=leg.ankle[1]+side*1.3416;
   // A foot stays at ground height from contact to passing. Lift the
   // other boot independently. The knee leads the ankle on its return.
   const lift=cur>=0?0:Math.max(0,(-depth-1.4)*8.8)*soft(-cur*3);
   X=mix(X,forward+side*11,run);
   Y-=run*lift;
   bend=(leg.knee[0]-(leg.hip[0]+leg.ankle[0])*.5)*6.4*run;
   toe=run*(.425*Math.max(0,-cur)-.145*Math.max(0,swing)+.21*beat(stride,.31,.51,.68));
   const pivot=toe<0?-heel:tip;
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
   X=mix(X,side*(28+(21+32*tuck))-(dash*33+air*14),stride);
   Y-=tuck*(j?44:53)+air*apex*(j?27:3);
   bend+=tuck*(j?54:29);
   if(air&&j)bend+=20*apex;
   toe+=tuck*(j?-.22:.63);
  }
  const flex=Math.max(0,sink)*.8+land*15+hit*8;
  const u=(x+X)*.5+bend+flex*(j?1:1-.72*m.heavy);
  const v=(y+Y)*.5+(ky-(hy+ay)*.5)*.52-(X-x)*.2*(1-m.heavy)-air*(j?34:6)*beat(m.k,0,.46,.93);
  return [x,y,u,v,X,Y,toe];
 }
 function arm(c,m,p,r,j){
  const {evo,run,phase,t,air,dash,wind,snap,settle,step,land,hit,charge,act}=m;
  const [sx,sy]=r.arm,[ex,ey]=r.elbow,[wx,wy]=r.wrist;
  const side=j?1:-1,limb=j?m.s?.l:m.s?.r;
  const {rise,rush,rake,heavy}=m;
  const hand=m.move==='ult'?0:step===1&&m.move==='attack'?0:1;
  const swing=Math.cos(T*phase)*side,reach=(j===hand?1:0);
  const jab=reach*snap,fight=act*.85;
  let x=r.belt[0]+side*48+(j?4:63)*jab,y=sy+side*3;
  let a=x+side*13+(limb?.upper||0)*6*run;
  let b=y+46+3*Math.sin(t*3+side)-run*(14+10*Math.abs(swing));
  let A=a+side*2+(limb?.lower||0)*6.5*run;
  let B=b+(evo?41:48)-run*(45+32*swing);
  a+=(side*(air*45+dash*61)-19*wind+74*jab+9*settle-16*hit);
  b-=43*jab+17*charge+26*air+12*dash;
  A+=(side*(air*50+dash*86)-18*wind+155*jab+31*fight-27*hit+15*settle);
  B+=(step===2?-146:step===1?-67:-90)*jab-58*fight-26*wind-68*charge-58*air-53*dash-33*hit;
  if(reach&&heavy>0){
   // Distinct finishing paths. The third punch leads with the elbow before
   // rising above eye level. Rush is a straight drive. V rakes downward.
   const boost=rise+rush+rake;
   const ax=x+(rise*73+rush*81+rake*74)/boost;
   const ay=y+(-rise*44-rush*34+rake*13)/boost;
   const fx=x+(rise*108+rush*156+rake*146)/boost;
   const fy=y+(-rise*141-rush*74+rake*14)/boost;
   a=mix(a,ax,heavy);b=mix(b,ay,heavy);
   A=mix(A,fx,heavy);B=mix(B,fy,heavy);
  }else if(!reach&&heavy>0){
   a-=34*heavy;A-=42*heavy;B+=26*heavy;
  }
  // Clamp the reach of each bone before fitting the glove. A long swing
  // is driven by the shoulder and hips rather than growing the fist.
  const first=Math.min(1,((evo?55:64)+reach*heavy*22)/Math.max(1,Math.hypot(a-x,b-y)));
  a=x+(a-x)*first;b=y+(b-y)*first;
  const last=Math.min(1,((evo?54:61)+reach*heavy*20)/Math.max(1,Math.hypot(A-a,B-b)));
  A=a+(A-a)*last;B=b+(B-b)*last;
  if(m.striding||m.planted)[x,y,a,b,A,B]=G.V10Motion.armPose(m,j,r.belt[0],sy);
  line(c,x,y,a,b,36,r.fabric);line(c,a,b,A,B,32,r.ink);
  line(c,a,b,A,B,22,r.fabric);
  link(c,p.upper,sx,sy,ex,ey,x,y,a,b);
  link(c,p.lower,ex,ey,wx,wy,a,b,A,B);
  {
   const scale=1+.19*jab;
   const ang=Math.atan2(a-A,B-b);
   oval(c,A,B,17*scale,17*scale,r.ink);
   if(evo&&p.claw&&jab>.19){
    const d=.32+.46*soft((jab-.19)/.58);
    paint(c,p.claw,335,351,ang+.65,A,B,d,d);
   }else paint(c,p.fist,wx,wy,.77*ang,A,B,scale,scale);
   if(jab>.22&&heavy){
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
  const {i,evo,run,t,phase,land,air,hit,dash,wind,snap,settle,act,charge,move,k}=m;
  const [x,y]=r.arm,angle=.028*Math.sin(t*3.3)+.1*run*Math.sin(phase*T-.25);
  const select=move==='ult',skill=move==='skill'||move==='support';
  c.save();
  c.translate(x,y);
  const focus=act*beat(k,0,.27,.81),discharge=act*beat(k,.29,.36,.55);
  const pace=m.striding?run*(move==='walk'?.5:1):0;
  const pitch=angle-pace*(i===1?.16:.35)+(i===1?(evo?.26:.39):.48)*(1-focus)+.12*wind-.18*snap+.14*settle+.4*dash+.21*land-.37*charge-.41*air-.32*hit-(select?.6:skill?.15:0)*act;
  c.rotate(pitch);c.translate(-x,-y);
  if(i===1){
   line(c,x,y,x+49,y+9,evo?28:21,r.fabric);
   const lx=evo?315+7*wind-9*snap:315,ly=155;
   paint(c,p.gun,x,y,0,x+7*wind-9*snap,y);
   const w=11;
   if(evo){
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
   if(!evo){
    oval(c,lx,ly,w,w*1.63,'#141323');
    oval(c,lx,ly,w*.76,w*1.36,'#31a39d');
    oval(c,lx+2,ly,w*.64,w*1.13,'#112e39');
    oval(c,lx+4,ly-6,3,7,'#dffff2');
   }
   if(discharge){
    c.save();c.globalAlpha*=discharge;
    polygon(c,[lx-27,ly,lx-6,ly-8,lx+3,ly-52,lx+9,ly-9,lx+63,ly,lx+8,ly+7,lx,ly+47,lx-6,ly+7],'#fffcc6');
    oval(c,lx,ly,w*1.4,w*1.8,'#fff');c.restore();
   }
  }else{
   if(evo){
    // The bow hand pivots independently of the wing plate. Retain the
    // upper sleeve that lies behind both so a sharp bank cannot detach it.
    line(c,282,168,327,177,25,'#252638');line(c,282,168,327,177,20,'#a4b6d6');
    line(c,282,160,323,169,3,'#f7f4ed');
   }
   const [a,b,u,v,X,Y,H]=evo?[325,47,341,269,410,169,252]:[217,31,220,294,286,169,139];
   const id=m.move==='support'?0:G.Q444Next?.state?.crystal||0,hue=gems[id];
   // Convert the drawing hand to bow space before pinning the nock.
   // Both string segments release against the same contact frame.
   const pull=act*(soft(k/.26)-soft((k-.33)/.097));
   const handPitch=.83*(1-focus)-.14*wind-.23*snap+.15*dash+.06*run*Math.cos(T*phase);
   const ux=H-57+Math.cos(handPitch)*57-12*snap-x;
   const uy=(evo?160:163)+Math.sin(handPitch)*57-y;
   const aimX=x+(ux*Math.cos(pitch)+uy*Math.sin(pitch));
   const aimY=y-ux*Math.sin(pitch)+uy*Math.cos(pitch);
   const nock=mix(a-4,aimX,pull)+snap*7*Math.sin(43*k),notch=mix(Y-11,aimY,pull);
   for(const [sx,sy] of [[a,b],[u,v]]){
    line(c,sx,sy,nock,notch,4,'#231629');line(c,sx,sy,nock,notch,1.6,hue);
   }
   if(evo){
    // A sliver of ink on the handle holds the lower limb to the fist
    // through the extreme end of the wing beat.
    line(c,419,141,413,165,14,'#27314e');
    line(c,419,140,412,165,8,'#bac5e2');
    line(c,416,144,411,162,2,'#faffff');
    line(c,412,154,411,189,10,'#27314e');
    line(c,411,156,409,189,4,'#7385b8');
   }
   paint(c,p.bow);
   if(evo){
    // Silver ferrule and moonstone sit over the old baked-in arrow.
    polygon(c,[403,141,432,140,425,148,412,155],r.ink);
    polygon(c,[407,142,429,141,421,148,414,151],'#becdeb');
    line(c,410,143,422,145,2,'#fffade');
    if(discharge>.02){
     c.save();c.globalAlpha*=discharge;
     polygon(c,[419,110,423,130,439,134,422,137,419,149,416,137,397,133,416,130],hue);
     oval(c,419,133,6,6,'#fff');c.restore();
    }
   }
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
   if(evo){
    // Anchor the sleeve as the elbow drops after release.
    paint(c,p.sleeve,212,164,.2*snap,211-5*snap,165);
   }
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
 // The exposure meter follows the shutter without changing ammo.
 function filmPack74(c,p,m){
  c.save();c.translate(96,190-5*m.run*Math.cos(T*m.phase));
  c.rotate(.045*Math.sin(m.t*3)-.105*m.run);c.translate(-96,-190);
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
  const {i,evo,axis,sink,t,phase,run,charge,land,air,dash,hit,act,snap,tilt}=m;
  const [x,y]=r.belt,[a,b]=r.neck;
  c.save();c.translate(axis,y+sink);c.rotate(tilt);c.translate(-x,-y);
  const flutter=.13*(1-.83*run)*Math.sin(t*5-.8)+run*(.16+.13*Math.cos(T*phase-1.3))+dash*.63+.35*charge;
  if(p.cloth)paint(c,p.cloth,x-66,y-47,flutter);
  if(p.knee)filmPack74(c,p,m);
  else if(p.pack)paint(c,p.pack,x-67,y-74,i===2&&evo?-.1*(1-run)*Math.sin(t*7)+run*.25*Math.sin(T*phase+.3)+.32*charge:.045*Math.sin(t*3)-.105*run,x-67,y-74-5*run*Math.cos(T*phase));
  if(i===0)arm(c,m,p,r,1);
  if(!p.train)oval(c,x,y-35,52,49,r.fabric);
  paint(c,p.body);
  c.save();c.translate(a,b);c.rotate(-.6*tilt+.023*Math.sin(t*2.8-.56)+.08*hit-.07*charge);
  if(p.faceMask){
   c.translate(-a,-b-(p.train?4:0));c.clip(p.faceMask);
   c.drawImage(r.im,...p.faceRect);
  }else{
   c.translate(-a,-b-2*Math.sin(t*3)+4*land);
   paint(c,p.hat);
  }
  if(p.knee){
   const cx=236,pulse=Math.max(snap,charge);
   opticGlow74(c,cx,99,28+9*pulse,.32+.36*pulse);
   if(pulse>.04)line(c,cx-22*pulse,99,cx+22*pulse,99,2.5,'#cbffff');
  }
  c.restore();
  if(i===0)arm(c,m,p,r,0);else gear(c,m,p,r);
  c.restore();
 }
 function draw(c,o){
  // The archer keeps her dedicated winged form. The photographer stays on the team drawing.
  // Their visual move follows the equipped skill even in their base look.
  o=G.Q16FX?.poseInput?.(o)||o;
  o=G.Q20Clock?.sample(o)||o;
  if(G.Q16Skins?.draw(c,o))return true;
  if(o.i>=3&&G.Q16Cast?.draw(c,o))return true;
  if(G.Q15Team?.draw(c,o))return true;
  if(o.i>=3)return !!G.Q72Art?.rig?.(c,o);
  if(o.i===1&&G.Q15Team)return false;
  const quiet=!!(o.still||G.Q4J?.state?.reduce||quietMode?.matches);
  if(quiet)o={...o,time:0,run:0,move:o.poseOnly?o.move:'idle',progress:.38,cycle:.22};
  const {i,evo=false,move='idle',time:t=0,cycle=0,step=0,face=1,alpha=1,skin='original'}=o;
  if(!G.nb3Pose||typeof assets==='undefined'||!data[2*i+(+!!evo)]||skin!=='original')return false;
  const r=data[2*i+(+!!evo)];
  // Reuse the same lowered-camera / lowered-bow cel as the street and roster.
  // Never cut this cel at the combat pose's joints.
  const rest=G.V10Private && !evo && (i===1||i===2) && move==='idle' &&
    !o.run && typeof atlases57!=='undefined' && atlases57[i]?.rest;
  const relaxed=rest?.complete && rest.naturalWidth && rest.naturalHeight;
  const im=relaxed?rest:assets[r.key];
  if(!im?.naturalWidth||im.complete===false||!im.naturalHeight||typeof document==='undefined')return false;
  const h=o.height||(evo?(i===2?82:84):[75,70,72][i]);
  // Pose in the same articulated stance through the whole start/stop.
  // Keep the source illustration for the still and low-motion views.
  const animatedBase=evo&&(i===1||i===2)&&!quiet;
  if(move==='idle'&&!o.run&&!animatedBase){
   const w=h*im.naturalWidth/im.naturalHeight;
   const lift=i===2&&evo?(19+7*Math.sin(t*5.4))*h/400:0;
   c.save();c.globalAlpha*=alpha;c.imageSmoothingEnabled=true;
   const origin=relaxed?w*(i===2?.48:.54):r.belt[0]*h/400;
   c.scale(face,1);
   c.drawImage(im,-origin,-h-lift,w,h);
   c.restore();return true;
  }
  const p=prepare(r,im);
  const k=lim(o.progress||0);
  const isRun=move==='run'||move==='walk',run=o.run??(+isRun),phase=cycle-Math.floor(cycle);
  const s=run?G.nb3Pose(move==='walk'?'walk':'run',phase*8):null;
  const attack=['attack','skill','ult','support'].includes(move),act=attack?beat(k,0,.23,1):0;
  const wind=attack?beat(k,0,.16,.335):0,snap=attack?beat(k,.18,.36,.67):0,settle=attack?beat(k,.45,.68,1):0;
  const dash=move==='dash'?.65+.35*beat(k,0,.36,1):0,air=+(move==='jump'),launch=air*(1-soft(k)),fall=air*soft(k);
  const land=move==='land'?beat(k,-.08,.21,.94):0,hit=move==='hit'?beat(k,-.13,.22,1):0;
  const charge=move==='evolve'?beat(k,0,.41,1):0;
  const heavy=i===0&&attack&&(step===2||move!=='attack')?beat(k,.14,.36,.79):0;
  const rise=move==='attack'?heavy:0,rake=move==='ult'?heavy:0,rush=heavy-rise-rake;
  const tilt=(run*((move==='walk'?.074:.187)+.035*Math.cos(T*phase*2))+.35*dash+.18*land+.16*fall-.11*launch-.245*hit-.13*charge-.145*wind+(i===0?(step===2?-.08:.14):-.12)*snap+.35*rush+.54*rake-.05*rise+.05*settle+.014*Math.sin(t*2.75));
  const axis=(run*4+dash*18-hit*19-9*wind+(i===0?28:-8)*snap+23*rise+37*rush+26*rake);
  const sink=(run?run*(-6*s.bob+3):0)+(1-run)*3*Math.sin(3*t)+dash*23+air*9+land*29+hit*13+wind*13+settle*4+(step===2?-11:3)*snap+50*rush+68*rake+17*wind*(i===0)-12*rise;
  const stance=lim(.16+act*.87+land*.71+hit*.3+charge*.6);
  const lift=charge*43+(i===2&&evo?19+7*Math.sin(t*5.4):0);
  const travel=(o.span||[66,60,70][i])*400*1.04/h;
  const m={i,evo,t,k,s,stride:o.stride,rise,rush,rake,heavy,phase,run,travel,land,air,dash,launch,fall,hit,sink,axis,stance,step,charge,tilt,wind,snap,settle,move,act};
  c.save();c.globalAlpha*=alpha;c.imageSmoothingEnabled=true;
  c.scale(h/400*face,h/400);c.translate(0,-400-lift);
  G.V10Motion?.pose(m);
  if(animatedBase&&(move==='idle'||isRun)){
   m.striding=true;
   const drift=1-m.run;
   if(i===2){
    m.sink=m.run*(-11+6*Math.sin(phase*T-1.57));
    m.tilt=m.run*(.102-.042*Math.sin(phase*T));
   }
   if(drift){
    m.sink=m.sink*m.run+drift*2.6*Math.sin(t*2.18);
    m.tilt=m.tilt*m.run+drift*.012*Math.sin(t*2.18-.62);
   }
  }
  if(p.train)paint(c,p.train,248,285,.07*Math.sin(t*4)+run*.34+dash*.48,m.axis-6,285+m.sink);
  leg(c,r,p,1,feet(r,m,1),m);leg(c,r,p,0,feet(r,m,0),m);
  torso(c,r,p,m);c.restore();return true;
 }
 function render(c,o,q,a){
  const {i,evo,g,t,face,alpha,attack,step,stroke,dash,fx,called,isPlayer,assist,timing}=a;
  const skin=(i===2?G.Q444Skins?.currentLinh:i===1?G.Q444Skins?.currentDung:G.Q444Skins?.current)||'original';
  if(skin!=='original'&&!G.Q16Skins)return false;
  const cast=fx&&['skill','support','ult','evolve'].includes(fx.kind);
  const hurt=isPlayer&&t-g.hurt<.29,land=t-g.land<.17;
  const rushHit=i===0&&fx?.kind==='ult'&&fx.duration===.33;
  const move=hurt?'hit':dash?'dash':rushHit?'skill':cast?fx.kind:called?'support':attack?'attack':g.air?'jump':land?'land':g.stride?(g.fast?'run':'walk'):'idle';
  const time=G.Q4J?.state?.clock??t;
  let k=hurt?(t-g.hurt)/.29:dash?1-(o.dash||0)/.2:cast?fx.age/fx.duration:attack?stroke:g.air?.5-(o.vz||0)/505:land?(t-g.land)/.17:0;
  const run=g.stride;
  // Reconstruct the inter-frame pose at display rate. Do not lead the
  // actual damage event during startup, hit-stop or a queued second hit.
  if(timing&&move==='attack'){
   if(timing.windup!=null)k=.31*timing.windup;
   else if(o.attack>0&&timing.duration>timing.startup)k=.35+.65*lim(1-o.attack/(timing.duration-timing.startup));
  }
  c.save();c.translate(q[0],q[1]);
  const opt76={actor20:o,i,evo,skin,move,time,cycle:(g.cycle+.75)%1,progress:k,step,run,face,span:g.span,alpha:assist?alpha*lim((o.max-o.t)/.22):alpha};
  const ok=G.Q76Light?G.Q76Light(c,draw,opt76,isPlayer):draw(c,opt76);
  c.restore();return ok;
 }
 G.Q73Rig={draw,render};
})();

// Quận 444 • Trạm thở. One working lung at the edge of the district.
// Its signal lights follow the physical quay. No frame loop, combat RNG, or save.
(()=>{
 'use strict';
 const G=globalThis;
 if(!G.V10Private||!G.V10World||G.Q13Street)return;
 const {sin,cos,PI,floor,abs,round,max,min}=Math,TAU=PI*2;
 const ink='#0e1010',rim='#b58951',copper='#865124',gold='#f4ce88',rust='#8b291a';
 const stats={bakes:0,painted:0,visible:0,faults:0,exhales:0,impulses:0};
 const hash=(a,b)=>{let x=Math.imul(a+17,1352747)^Math.imul(b+93,15373711);x=Math.imul(x^(x>>>15),0x45d9f3b);return ((x^(x>>>13))>>>0)/4294967296};
 const ease=x=>{x=min(1,max(0,x));return x*x*(3-2*x)};
 const canvas=(w,h)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv};
 const rect=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 function path(g,p,f,w=0,s=ink){
  if(typeof p==='string')p=new Path2D(p);
  if(f){g.fillStyle=f;g.fill(p)}
  if(w){g.lineWidth=w;g.strokeStyle=s;g.stroke(p)}
 }
 function dot(c,x,y,r,col,ry=r){
  c.beginPath();c.ellipse(x,y,r,ry,0,0,TAU);c.fillStyle=col;c.fill();
 }
 function line(c,x,y,u,v,w,col=ink){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 function lens(c,x,y,w,h,col,a){
  if(a<=.004)return;
  let plate=lights.get(col);
  if(!plate){
   plate=canvas(96,96);const g=plate.getContext('2d'),f=g.createRadialGradient(48,48,0,48,48,48);
   f.addColorStop(0,col);f.addColorStop(.36,col+'70');f.addColorStop(.76,col+'16');f.addColorStop(1,col+'00');
   rect(g,0,0,96,96,f);lights.set(col,plate)
  }
  const o=c.globalAlpha;c.globalAlpha*=a;c.drawImage(plate,x-w,y-h,w*2,h*2);c.globalAlpha=o
 }
 const lights=new Map(),walkers=new Map();
 function metal(g,x,y,u,v,...a){
  const t=g.createLinearGradient(x,y,u,v);a.forEach((f,i)=>t.addColorStop(i/(a.length-1),f));return t
 }
 function tube(g,s,w){
  g.save();
  path(g,s,null,w+3.4,'#0f0909');path(g,s,null,w,'#4e1a0f');
  g.translate(0,-w*.15);path(g,s,null,w*.56,rust);
  g.translate(0,-w*.13);path(g,s,null,w*.21,'#ca6133');
  g.setLineDash([18,2,5,8]);path(g,s,null,.87,'#ffbe6d90');g.restore()
 }
 function plate(g,x,y,w,h){
  rect(g,x-1.5,y-2,w+3,h+4,'#090c10');
  rect(g,x,y,w,h,metal(g,x,y,x,y+h,'#b48b50','#694429','#281e19','#1e1913'));
  line(g,x+1,y,x+w-1,y,1,'#f6cd87');
  for(let q=x+3;q<x+w-1;q+=13){dot(g,q,y+h*.5,1.65,ink);dot(g,q-.35,y+h*.47,1,rim)}
 }
 function texture(g,w,h,n){
  g.save();g.globalCompositeOperation='source-atop';
  for(let i=0;i<n;i++)rect(g,hash(i,11)*w,hash(28,i)*h,i%5===0?5:1.3,1,i%3?'#0808084f':'#fdd18254');
  for(let j=-h;j<w;j+=4)line(g,j,h,j+h,0,1,'#160d0a3a');
  for(let j=0;j<h;j+=4)rect(g,0,j,w,1,'#1b0d0950');
  g.restore()
 }
 function tooth(){
  const cv=canvas(96,66),g=cv.getContext('2d');g.lineJoin='round';
  const s='M2 55 Q56 51 87 4 Q86 41 50 53 Q28 61 3 62Z';
  path(g,s,metal(g,0,44,12,69,'#734a2d','#e8bc71','#91643c','#402318'),2.2);
  path(g,'M7 56 Q58 51 84 11',null,1.35,'#ffdf92');
  path(g,'M70 41 Q80 31 85 16',null,.95,'#ffce71');
  for(let j=0;j<11;j++){const x=12+j*4,y=57-.004*x*x;line(g,x,y+4,x+4,y+1,.87,'#392219b0')}
  texture(g,96,66,386);return cv
 }
 function makePlant(){
  // Elevation built in the same ink scale as the rear district. Separate
  // mechanically hinged leaves, glass, moving worker and front rail.
  const shell=canvas(268,298),face=canvas(268,298),blade=tooth(),axle=canvas(82,82);
  const g=shell.getContext('2d'),f=face.getContext('2d'),h=axle.getContext('2d');
  g.lineJoin=f.lineJoin='round';g.translate(134,246);f.translate(134,246);
  const mirror=(g,fn)=>{for(let d of [-1,1]){g.save();g.scale(d,1);fn(d);g.restore()}};
  // An open iron plinth. The two fallen shadows of the braces go below
  // water level. Its cap meets the low rail just behind the worker.
  path(g,'M-116 -34 L-107 4 L-103 18 L96 17 L117 5 L113 -41Z',metal(g,0,-26,0,18,'#3f4233','#132425','#080f12'),2);
  for(let j=-4;j<=4;j++){
   const q=j*22;
   rect(g,q-9,-7,18,17,'#0c1010');rect(g,q-8,-7,16,10,'#6c4218');
   line(g,q-8,-5,q+6,-5,2.2,'#f28325');line(g,q-7,-3,q+6,10,2.5,'#241c15');
  }
  // Four cast feet disappear below the quay.
  for(let x of [-96,-57,33,86]){
   rect(g,x,-17,11,40,ink);rect(g,x+3,-13,2,30,rim);plate(g,x-2,-2,15,5);
   line(g,x-1,16,x+18,-8,4);line(g,x,14,x+17,-8,1,rim);
   plate(g,x-2,12,15,4);dot(g,x+6,22,17,'#060e12bd',3);line(g,x-4,22,x+12,22,1,'#806446');
  }
  mirror(g,d=>{
   const y=d===-1?-223:-194,ox=d===1?69:72;
   path(g,'M46 -26 L36 -145 L63 -184 L95 -167 L114 -50 L92 -25Z','#282420',3);
   const brass=metal(g,ox-11,0,ox+11,0,'#392d22','#b19858','#55513a','#222623','#131819');
   rect(g,ox-13,y,26,154,ink);rect(g,ox-11,y,22,154,brass);
   for(let j=0;j<4;j++)plate(g,ox-15,y+31*j,30,6);
   dot(g,ox,y,15,rim,4.5);dot(g,ox,y,11,ink,3);
   for(let j=0;j<3;j++)tube(g,'M15 '+(-161+j*12)+' Q21 '+(-228+j*9)+' 55 '+(-188+j*12)+' Q111 -151 94 -77',9);
   // Two enameled return pipes with short risers and valve housings.
   const barrel=metal(g,99,0,123,0,'#18241f','#91935c','#505931','#232e22','#132421');
   rect(g,96,-154,29,112,ink);rect(g,98,-152,25,106,barrel);
   dot(g,110,-151,13,rim,4);dot(g,110,-152,11,ink,2);
   for(let i=0;i<3;i++)plate(g,96,-146+i*27,30,5);
   tube(g,'M89 -66 Q103 -119 110 -117 L110 -152',9);
   tube(g,'M90 -28 Q107 -15 124 -48 L124 -106 Q124 -124 108 -123',9);
   for(let i=0;i<2;i++)plate(g,118,-89+i*14,13,4);
   tube(g,'M74 -82 Q94 -21 120 -56 L124 -68',10);
   for(let j=0;j<3;j++){
    const x=24+j*18;
    rect(g,x,-110+5*j,10,80,metal(g,x,0,x+10,0,rim,ink));
   }
   path(g,'M7 -41 Q62 -30 95 -83 L113 -68 L87 -28 L14 -24Z','#2e3026',2);
  });
  dot(g,0,-120,74,ink,79);dot(g,0,-120,70,'#5b482a',74);dot(g,0,-119,68,'#1e2b26',72);
  mirror(g,()=>{
   path(g,'M6 -61 Q64 -91 53 -141 L35 -185 L7 -162Z','#0c1415',2);
   path(g,'M9 -67 Q65 -95 47 -144 L35 -178 L10 -160Z',metal(g,0,-90,45,-139,'#3c4826','#829c32','#a8c755','#364d29'),2);
   for(let j=0;j<12;j++)line(g,11,-80-j*7,j<9?46:33,-96-j*7,1.1,'#23281896');
   for(let j=0;j<4;j++)path(g,'M8 '+(-92-j*18)+' Q37 '+(-77-j*18)+' 50 '+(-110-j*18),null,1.5,'#b8c257');
  });
  rect(f,-6,-172,12,118,'#261b14');
  for(let n=0;n<7;n++)plate(f,-9,-161+n*14,18,10);
  plate(f,-30,-179,60,7);
  for(let j=-2;j<=2;j++){plate(f,-13,-210+11*(j+2),26,6)}
  for(let x of [-74,74]){dot(f,x,-77,40,ink);dot(f,x,-77,37,rim);dot(f,x,-77,34,'#221f1a')}
  h.translate(41,41);
  for(let j=0;j<15;j++){
   rect(h,-3,-36,6,7,rim);rect(h,-2,-36,4,2,'#deb777');
   if(j%3===0){line(h,0,0,0,-29,7,copper);line(h,-2,-4,-2,-28,1,gold)}
   h.rotate(TAU/15)
  }
  for(let r of [31,29,26]){h.beginPath();h.arc(0,0,r,0,TAU);h.strokeStyle=r===31?gold:r===29?copper:rim;h.lineWidth=r===29?4:1;h.stroke()}
  dot(h,0,0,14,ink);dot(h,0,0,11,rim);dot(h,0,0,9,'#402b20');dot(h,-2,-2,5,copper);
  for(let j=0;j<8;j++){dot(h,0,-28,1.6,ink);dot(h,.2,-28.6,.8,gold);h.rotate(TAU/8)}
  // Service hatch, filament slits and ventilation grate behind the person.
  path(g,'M-53 -27 L-48 -65 L-28 -78 L29 -78 L53 -65 L63 -27Z','#302e20',2);
  rect(g,-46,-70,93,43,metal(g,0,-73,0,-31,'#573319','#ef9335','#744021','#6b3d1d'));
  for(let x=-45;x<48;x+=6)line(g,x,-70,x,-29,1.7,ink);
  for(let y=-70;y< -29;y+=11)line(g,-47,y,47,y,1.8,ink);
  plate(g,-48,-77,97,6);
  // Catwalk returns into both pump housings. Thin railing always sits
  // between the tiny person and the water. End lamps cast through the grate.
  plate(g,-109,-32,218,17);
  line(f,-111,-51,113,-51,3);line(f,-111,-52,113,-52,.8,rim);
  line(f,-110,-42,113,-42,1.5);
  for(let j=-4;j<=4;j++){rect(f,j*27-2,-54,4,30,ink);rect(f,j*27-1,-54,1,27,rim)}
  for(const x of [-109,108]){
   line(f,x,-71,x,-31,5);line(f,x-1,-67,x-1,-30,1.4,rim);plate(f,x-7,-73,14,3);
   rect(f,x-4,-69,8,9,'#f69329');rect(f,x-1,-69,3,8,'#fff7b0')
  }
  plate(f,-123,-27,246,11);plate(f,-95,-11,190,7);
  for(let x=-3;x<=3;x++){
   rect(f,x*19-6,-17,12,4,'#ae5928');rect(f,x*19-4,-16,8,1.8,'#ffce59')
  }
  for(const c of [g,f,h]){c.resetTransform();texture(c,c.canvas.width,c.canvas.height,c===h?320:4600)}
  return {shell,face,blade,axle}
 }
 let machine,record,impact;
 function worker(c,t,still){
  if(!G.V10Residents)return;
  // A person crosses in 4.3 seconds and waits at the valves as they vent.
  const phase=still?.168:(t+1.36)/13.2%1,turn=phase>.5,walk=(phase%.5)*2;
  const d=turn?-1:1,x=(min(1,walk/.657)-.5)*138*d;
  const i=walk<.657&&!still?floor((t*7/TAU%1)*8):8;
  if(!walkers.has(i)){
   const cv=canvas(54,72);G.V10Residents.draw(cv.getContext('2d'),27,71,64,11,i*TAU/56,i!==8,1);walkers.set(i,cv)
  }
  c.save();c.translate(x,-28);c.scale(d,1);dot(c,0,0,12,'#05070599',3);
  lens(c,0,-36,23,24,'#fdb754',.52);
  c.drawImage(walkers.get(i),-18,-47,36,47);
  const sway=walk<.657?sin(7*t+11):0;
  lens(c,11+sway*3,-14,12,13,'#ffab33',.75);rect(c,10+sway*3,-17,3,4,'#fff9c0');
  c.restore()
 }
 function pump(c,x,y,k,s,t,charge,relief,flash){
  if(!machine)machine=makePlant();
  const {shell,face,blade,axle}=machine;
  stats.visible++;
  c.save();
  c.transform(k,-.083*k,0,k,x,y);
  const air=charge*.89+flash*.11;
  const tint=s.palette.name==='ice'?'#b1e9b2':s.palette.name==='foundry'?'#ff9854':'#d0ed65';
  // Pump mirrors in the water. The wake slides laterally, not with camera drift.
  lens(c,0,19,162,51,'#030810',.89);
  dot(c,0,19,119,'#06121999',9);
  lens(c,0,29,121,60,'#c47521',.21);
  for(let j=0;j<11;j++){
   const y=j*4,f=1-j/11,dx=sin(j*4.1+3*t)*3;
   c.globalAlpha=.46*f;
   c.drawImage(shell,20,256-y*1.7,231,4,-115+dx,20+y,231,4);
  }
  c.globalAlpha=1;
  for(let j=0;j<21;j++){
   const q=hash(j,42);
   rect(c,-76+q*148+sin(j+t*3)*3,21+j*2.8,6+hash(j,48)*21,1.5,j%2?'#dda85a55':'#d2a14137')
  }
  c.drawImage(shell,-134,-246);
  lens(c,0,-59,64,35,'#fda337',.38);
  for(const d of [-1,1]){
   lens(c,d*61,-128,120,84,'#9ab459',.052);
   lens(c,d*39,-110,41,37,tint,.27+air*.29);
  }
  c.globalCompositeOperation='lighter';lens(c,0,-119,80,80,tint,.24+.57*air);c.globalCompositeOperation='source-over';
  for(let d of [-1,1]){
   c.save();c.scale(d,1);
   for(let j=4;j>=0;j--){
    c.save();c.translate(2,-83-j*15);c.rotate((j-1.8)*.043-air*(.24-j*.024));
    c.scale(1-j*.071,1-j*.043);c.drawImage(blade,0,-57);c.restore()
   }
   c.restore()
  }
  c.drawImage(face,0,0,268,214,-134,-246,268,214);
  for(let d of [-1,1]){
   c.save();c.translate(74*d,-77);c.rotate(d*(.44*t+.23*air));c.drawImage(axle,-41,-41);c.restore();
  }
  worker(c,t,s.reduce);
  // Crop to the rail. Redrawing the wheels here would cover the worker.
  c.drawImage(face,0,214,268,84,-134,-32,268,84);
  line(c,-109,-42,110,-42,1.2,ink);line(c,-109,-51,110,-51,2,ink);
  line(c,-109,-52,110,-52,1.1,rim);
  for(let x=-108;x<=108;x+=27)line(c,x,-53,x,-29,2,ink);
  lens(c,-18,18,125,16,'#142229',.57);
  c.globalCompositeOperation='lighter';
  for(let d of [-1,1]){
   lens(c,108*d,-65,33,34,'#ff932e',.7+.22*air);
   // Relief valves empty in two quiet puffs, then go dark.
   if(relief>0)for(let i=0;i<4;i++){
    const q=relief-i*.13;
    if(q<=0||q>1)continue;
    lens(c,d*(71+sin(t+i)*q*16),-(d===1?194:223)-q*54,11+25*q,12+13*q,'#e1e2b9',sin(q*PI)*.25)
   }
  }
  lens(c,0,-11,78,18,'#ff9122',.31+.22*air);
  c.restore()
 }
 // Wet stones. Bake the cool blocks of shadow, shop light fractures and
 // contact darkening into world space, never over the action or warnings.
 function pave(s,r,props){
  const w=round(r.x1-r.x0),h=round((r.y1-r.y0)*.58),cv=canvas(w,h),g=cv.getContext('2d');
  const cold=s.palette.name==='ice',fire=s.palette.name==='foundry',under=s.palette.name==='drain';
  const accent=fire?'#ff7335':under?'#98c686':cold?'#7cdae4':'#71b3d1',amber=fire?'#ff6f2e':'#ffb04a';
  const night=s.light==='night',phase=s.light==='afternoon';
  const shadow=night?'#0711277c':phase?'#1f10156c':'#0922305d';
  rect(g,0,0,w,h,metal(g,0,0,0,h,shadow,'#0d15231a',shadow));
  for(let j=0;j<9;j++){
   const x=hash(j,46)*w,u=38+hash(j,12)*112;
   const a=new Path2D();a.moveTo(x,0);a.lineTo(x+u,0);a.lineTo(x+u-h*.86,h);a.lineTo(x-h*.86,h);a.closePath();
   path(g,a,j%2?'#08101b36':'#04171f20');
  }
  // Soft broken mirrors under real sources. The edges trail toward the
  // viewer, keeping the pavement beneath the player quiet.
  const lights=[];
  function reflection(x,y,w,h,color,opacity){
   g.globalAlpha=opacity;
   lens(g,x-7,y+h*.44,w*1.6,h*.74,color,.34);
   for(let i=0;i<h*.8;i++){
    const u=i/h,v=hash(i,x+12),xx=x+sin(i*.82)*u*24-i*.31,w2=w*(.23+v*.77);
    g.globalAlpha=(1-u)*opacity*hash(i,y+8)*.62;
    rect(g,xx-w2/2,y+i*1.25,w2,.6+hash(x,i)*2.5,color);
    if(v>.61)rect(g,xx-3,y+i*1.25,5+hash(i,44)*6,1.5,'#ffdfa9');
   }
   g.globalAlpha=1
  }
  for(let j=0;j<14;j++){
   const x=hash(j,101)*w,y=hash(j,711)*h;
   lens(g,x,y,120,49,'#040b14',.43);
   for(let i=0;i<21;i++){
    const l=sin(i/21*PI)*(22+hash(j,i)*60);
    rect(g,x-l*.5+hash(i,j)*29,y+i*1.3,l,hash(j,i)*2,i%3?'#030b1350':accent+'38')
   }
  }
  for(const b of props){
   if((b.kind==='wallL'||b.kind==='wallF'||b.lw||b.sgActor))continue;
   const u=b.x-r.x0,v=(b.y-r.y0+b.d)*.58;
   if(b.kind==='lamp'||b.kind==='demLight'){
    lights.push([b.x,b.y,b.h||65]);
    reflection(u+5,v,45,169,amber,.87)
   }else if((b.w||0)>82&&(b.h||0)>32){
    const span=b.w;
    lens(g,u+span*.5,v,span*.86,52,'#020810',.67);
    reflection(u+span*.29,v+2,26,88,accent,.63);
    reflection(u+span*.68,v+3,33,76,amber,.49);
   }
  }
  for(let j=0;j<4;j++)reflection((.13+.241*j)*w,0,61,119,j%2?amber:accent,.62);
  // A cut of moonlight from the far bank.
  const wedge=new Path2D('M18 0 L318 0 L0 381 L0 201Z');
  path(g,wedge,metal(g,135,0,0,349,accent+'43',accent+'16',amber+'14'));
  for(let j=0;j<4;j++){
   const x=86+j*38;line(g,x-114,171,x,0,1.3,accent+'42');
  }
  for(let j=0;j<6;j++)reflection(22,13+j*57,17,56,j%2?amber:accent,.74);
  g.globalAlpha=.44;
  for(let j=0;j<h;j+=3)for(let x=0;x<w;x+=7)if(hash(j,x)>.66)rect(g,x+j%2,j,1.45,.91,j%2?'#01060d66':'#fdd28838');
  stats.bakes++;return {cv,lights}
 }
 function begin(c,s,r,project,props){
  if(!record||record.r!==r||record.id!==s.id||record.light!==s.light){
   G.Q37Nha?.(record?.cv);
   record={r,id:s.id,light:s.light,...pave(s,r,props),origin:areaTime,last:0};impact=null
  }
  const t=s.reduce?0:max(0,areaTime-record.origin),phase=t%6.6;
  const air=s.reduce?.52:ease(phase/2.56)*(1-ease((phase-2.56)/1.47));
  const stress=impact&&impact.room===r&&!s.reduce?impact.power*max(0,1-(t-impact.start)*1.14):0;
  const exhale=phase<2.56?0:(phase-2.56)/1.42;
  const {x0,y0,x1,y1}=r,a=project(x0,y0),b=project(x1,y0),d=project(x0,y1),k=record.cv;
  c.save();
  c.transform((b[0]-a[0])/k.width,(b[1]-a[1])/k.width,(d[0]-a[0])/k.height,(d[1]-a[1])/k.height,...a);
  c.imageSmoothingEnabled=false;c.drawImage(k,0,0);
  c.restore();
  const tall=VH>VW*1.26,scale=tall?.75:min(1,max(.774,(VH-88)/538));
  const [x,y]=tall?project(x0+78,y1+297,-35):project(x0-147,y0+122,-25);
  const on=x>-132*scale&&x<VW+132*scale&&y>-20&&y<VH+208*scale;
  if(on){
   pump(c,x,y,scale,s,t,air,exhale,stress);
   if(phase>=2.56&&record.last<2.56&&mode==='play'&&!s.reduce){
    stats.exhales++;
    G.dispatchEvent(new CustomEvent('q13:breath',{detail:{x:max(-1,min(1,x*2/VW-1)),power:ease((x+95)/140)}}))
   }
  }
  record.last=phase;
  c.globalCompositeOperation='lighter';
  // Acetylene pools. Energy moves along the rail rather than flashing the frame.
  const tone=s.palette.name==='drain'?'#97cf98':'#ef983b';
  for(let j=0;j<8;j++){
   const [u,v]=project(x0+(j+.35)*(x1-x0)/8,y0);
   if(u< -129||u>VW+129||v>VH+45||v< -60)continue;
   const lag=abs(phase-2.58-j*.23),power=(1-ease(lag/.86))*.24+stress*.28;
   lens(c,u,v-14,95,65,tone,power+.035)
  }
  const pulse=.23+.19*air+.22*stress;
  lens(c,a[0]+20,a[1]+160,122,133,'#ffa452',pulse);
  for(let [x,y,z] of record.lights){
   const [u,v]=project(x,y);if(u< -92||u>VW+92||v>VH+61||v< -80)continue;
   lens(c,u,v,83,38,tone,pulse*.71);
   lens(c,u,v-z*.55,69,110,tone,pulse*.45)
  }
  stats.painted++
 }
 G.addEventListener('q13:hit',e=>{
  if(!record||typeof areaTime!=='number'||G.V10World.current?.reduce)return;
  impact={room:record.r,start:areaTime-record.origin,power:max(0,min(1,Number(e.detail?.power)||0))};
  stats.impulses++
 });
 function paint(c,s,room,project,props){
  if(stats.faults||typeof areaTime!=='number'||!s||!room||G.QClose99?.active)return;
  c.save();
  try{begin(c,s,room,project,props)}
  catch(e){stats.faults++;console.warn('Quận 444 • Tắt trạm thở',e)}
  finally{c.restore()}
 }
 // Bãi xe vô chủ • unwrap the existing parking artwork onto the front
 // plane of the actual 2.5D lot. A concrete ramp replaces the airborne bikes.
 // The lot renderer still owns culling, cutaway and all collision dimensions.
 function rehouse(){
  const K=G.Q4KHOI,P=G.Q90Block;
  if(!K?.SG3D||!P||K.OFF)return;
  const bank=new Map();
  for(const id of ['bai-xe','chot-bao-ve']){
   const old=K.SG3D[id],lot=id==='bai-xe';
   K.SG3D[id]=function(b,t){
    const im=G.Q4SG.img(b.sgArt);
    if(!im||!P.art())return old(b,t);
    const {x,y,w,d,h}=b,key=[id,w,h,d,ID].join('/');
    let cached=bank.get(key);
    if(!cached){
     const ox=27,oy=h+58,cv=canvas(w+125,oy+round(d*.74)+40),g=cv.getContext('2d');
     const {block,panel,v}=P.mesh(g,[ox,oy]);
     const wall=P.clad(0,'#41433e60','#101a21ce'),cap=P.clad(4,'#59646a60','#392e1ba1');
     block(0,0,0,w,d,h,wall,ink,cap);
     for(let u=1;u<d-1;u+=14)block(0,u,h,w,1.4,1,ink,'#251713','#846845');
     panel([0,d,h],[w,d,h],[0,d,0],(c,W,H)=>{
      if(lot){
       // Source eaves run uphill and paving runs downhill. Straighten both
       // before assigning them to the camera's measured oblique basis.
       for(let j=0;j<243;j++){
        const u=j/243,sy=46-33*u,sh=277+42*u;
        c.drawImage(im,9+j,sy,1.45,sh,u*W,0,W/243+.74,H);
       }
       rect(c,0,0,W,H,metal(c,0,0,0,H,'#3316084e','#1a231f4d','#06131b53'));
       for(let n=0;n<2;n++){
        const a=(.32+.44*n)*W;
        lens(c,a,H*.45,45,27,'#74d2c7',.24);
        lens(c,a,H*.18,39,31,'#6dbde4',.22)
       }
       lens(c,W*.35,H*.85,41,62,'#f99230',.36);
       tube(c,'M4 -2 L4 119 Q4 133 16 133 L32 133 Q39 133 39 144 L39 262',5);
       c.fillStyle='#261912';c.fillRect(76,147,99,17);
       c.textAlign='center';c.textBaseline='middle';c.font=G.V10Ink.titleFont(12);
       G.V10Ink.title(c,'GIỮ XE 24/7',125,155,89,false)
      }else{
       c.drawImage(im,25,50,178,220,0,0,W,H);
       rect(c,0,0,W,H,'#24171143');
       rect(c,2,3,W-4,30,'#581d11');
       c.textAlign='center';c.textBaseline='middle';c.font=G.V10Ink.titleFont(14);
       G.V10Ink.title(c,'GIỮ XE',W*.5,17,W-10,false);
       lens(c,W/2,H*.45,39,29,'#9ed7c9',.32)
      }
     });
     block(-4,-4,h,w+10,d+10,5,ink,'#5a4025',cap);
     block(-4,d+5,h+3,w+9,1,1,ink,rim,rim);
     if(lot){
      // Tank on the roof, with a pair of old amber vents.
      for(let j=0;j<2;j++){
       const ax=10+j*34;
       block(ax,10,h+4,28,20,23,ink,wall,cap);
       for(let i=0;i<5;i++)block(ax+3,30,h+6+i*4,22,1,1,ink,ink,rim);
      }
      for(let j=0;j<3;j++)block(-1,0,82*j+22,3,d,7,ink,rust,copper)
     }else{
      block(w+5,d-14,0,9,9,46,ink,rust,gold);
      block(w+6,d-15,37,42,4,4,ink,'#ca4122',rim);
      for(let a=0;a<4;a++)block(w+8+a*10,d-10,37,5,1,4,ink,'#f6c985',gold);
      const lamp=v(w-6,d+1,h);
      lens(g,...lamp,32,47,'#ff8b29',.65);rect(g,lamp[0]-2,lamp[1],5,7,'#fff5ac')
     }
     texture(g,cv.width,cv.height,1650);
     cached={cv,ox,oy};if(bank.size>10)bank.clear();bank.set(key,cached)
    }
    const [u,v]=pr(x,y);
    ctx.drawImage(cached.cv,u-cached.ox,v-cached.oy);
   }
  }
 }
 rehouse();
 G.Q13Street=Object.freeze({paint,get stats(){return {...stats}}});
})();

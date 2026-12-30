// Lab B — world coordinates, 64 units/metre. Front walls cut away.
(()=>{
 'use strict';
 const {sin,cos,PI,hypot}=Math,ink='#181511',gold='#d7b17b',brass='#96704b',mint='#a6c5aa',teal='#395c54';
 // Neutral grain derived only from a small untouched painted floor tile
 // in the approved drain plate. No other room composition is reused.
 const paper=new Image();paper.decoding='async';paper.src='assets/lab-paper444.webp';
 // New authored scenic plate uses the same 1380×800 projection as the cache.
 const workshop=new Image();workshop.decoding='async';workshop.src='assets/lab-workshop444.webp';
 const papers=new WeakMap();
 function pat(c){if(!paper.complete||!paper.naturalWidth)return null;if(!papers.has(c))papers.set(c,c.createPattern(paper,'repeat'));return papers.get(c)}
 function wear(c,pts){
  let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
  for(const [x,y] of pts){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)}
  if((maxX-minX)*(maxY-minY)<1650)return;
  const tile=pat(c);if(!tile)return;
  c.save();c.globalCompositeOperation='soft-light';c.globalAlpha*=.70;c.fillStyle=tile;c.fill();c.restore()
 }
 const stations=[
  [-424,-191,54,55,'Bơm ngọt',147],[-202,-191,97,65,'Vòm râm',153],
  [53,-201,94,65,'Bãi sáng',165],[410,130,51,57,'Bơm lợ',147],
  [324,-181,89,82,'Bể ươm',232],[-372,169,90,57,'Kho · Quầy',126],
  [8,284,72,18,'Cửa ra',48]];
 const P=(x,z,h=0)=>[x+.35*z,.49*z-.115*x-h];
 const inverse=(x,y)=>{const z=(y+.115*x)/.53025;return [x-.35*z,z]};
 const clip=(v,a,b)=>Math.max(a,Math.min(b,v));
 const inside=(x,z)=>Math.abs(x)<=495&&Math.abs(z)<=297&&!stations.some(([u,v,a,b],i)=>i<6&&Math.abs(x-u)<a+17&&Math.abs(z-v)<b+16);
 function path(x,z,tx,tz){
  const points=[[x,z],[tx,tz]],valid=(a,b)=>{
   const n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/1);
   for(let i=1;i<=n;i++)if(!inside(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;
   return true;
  };
  if(valid(...points))return [points[1]];
  for(const [u,v,a,b] of stations.slice(0,6))for(const j of [-1,1])for(const k of [-1,1]){
   const p=[u+j*(a+23),v+k*(b+22)];if(inside(...p))points.push(p);
  }
  const costs=points.map(()=>Infinity),parent=[],seen=new Set();costs[0]=0;
  while(true){
   let best=-1,d=Infinity;
   costs.forEach((a,i)=>{if(a<d&&!seen.has(i)){best=i;d=a}});
   if(best===-1)return [];
   if(best===1){const result=[];for(let j=1;j;j=parent[j])result.unshift(points[j]);return result}
   seen.add(best);const p=points[best];
   points.forEach((q,i)=>{const cost=d+hypot(p[0]-q[0],p[1]-q[1]);if(cost<costs[i]&&valid(p,q)){costs[i]=cost;parent[i]=best}});
  }
 }
 function pen(c){
  function poly(color,pts,edge=ink,n=2){
   c.beginPath();for(const p of pts)c.lineTo(...p);c.closePath();c.fillStyle=color;c.fill();wear(c,pts);if(edge){c.lineWidth=n;c.strokeStyle=edge;c.stroke()}
  }
  function line(color,n,...points){c.beginPath();for(const p of points)c.lineTo(...p);c.strokeStyle=color;c.lineWidth=n;c.stroke()}
  function oval(x,y,a,b,col,rim){
   c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fillStyle=col;c.fill();if(typeof col==='string'&&col.length===7&&a*b>600)wear(c,[[x-a,y-b],[x+a,y+b]]);if(rim){c.strokeStyle=rim;c.lineWidth=2;c.stroke()}
  }
  function glow(x,y,r,color){
   const f=c.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,color);f.addColorStop(1,color.slice(0,7)+'00');oval(x,y,r,r,f)
  }
  function text(str,x,y,size,col=gold){
   c.save();c.textAlign='center';c.font='bold '+size+'px ButDe444, sans-serif';c.lineWidth=4;c.strokeStyle=ink;c.strokeText(str,x,y);c.fillStyle=col;c.fillText(str,x,y);c.restore()
  }
  function tube(points,n=14,base='#844329'){
   line(ink,n+5,...points);line(base,n,...points);line('#e0a765',n*.16,...points.map(([x,y])=>[x-2,y-2]));
  }
  function block(x,z,a,b,h,col,side,face){
   const pt=(j,k,y)=>P(x+a*j,z+b*k,y);
   poly(side,[pt(1,-1,0),pt(1,1,0),pt(1,1,h),pt(1,-1,h)]);
   poly(face,[pt(-1,1,0),pt(1,1,0),pt(1,1,h),pt(-1,1,h)]);
   poly(col,[pt(-1,-1,h),pt(1,-1,h),pt(1,1,h),pt(-1,1,h)]);
   line('#f4c0779c',1.6,pt(-1,1,h),pt(1,1,h));
  }
  function dial(x,y,r,angle){
   oval(x,y,r+5,r+5,'#7e4b31',ink);oval(x,y,r,r,'#dac388',ink);
   for(let j=0;j<12;j++){const a=j*.47-1;line(ink,1.5,[x+cos(a)*r*.79,y+sin(a)*r*.79],[x+cos(a)*r,y+sin(a)*r])}
   line('#942d18',3,[x,y],[x+r*.8*cos(angle),y+r*.8*sin(angle)]);oval(x,y,3,3,ink);
  }
  return {poly,line,oval,glow,text,tube,block,dial};
 }
 function door(c,t){
  // The outdoor laboratory entrance belongs to the same authored gate
  // family as the city and hunt exits. Preserve its world anchor and
  // the existing interaction region owned by ben-pho99.
  if(globalThis.Q16Gates?.paper(c,'lab',.72,t,184)){
   globalThis.Q16Gates.plaque(c,0,-190,'VƯỜN 444 · VÀO',.96,156);return;
  }
  const {poly,line,glow,text,tube,oval}=pen(c);
  oval(0,0,100,19,'#0b0b10bf');
  for(const side of [-1,1]){
   tube([[side*65,-26],[side*80,-26],[side*80,-120],[side*64,-132]],10);
   poly('#654528',[[side*52,-44],[side*87,-44],[side*87,0],[side*51,0]]);
   for(let j=0;j<4;j++)line(ink,3,[side*58,-10-j*8],[side*80,-11-j*8]);
   oval(side*76,-93,15,15,'#895738',ink);oval(side*76,-93,9,9,mint,ink);
   glow(side*76,-93,25,'#9affc485');
  }
  oval(0,-164,35,35,'#895631',ink);oval(0,-164,29,29,'#143931',gold);
  oval(0,-178,17,9,mint,ink);oval(0,-178,4,9,ink);
  poly('#214239',[[-62,0],[-62,-148],[-41,-178],[40,-178],[62,-148],[62,0]]);
  tube([[-54,0],[-54,-140],[-34,-158],[34,-158],[54,-140],[54,0]],10);
  c.fillStyle='#061717';c.fillRect(-45,-137,90,137);
  for(let i=0;i<6;i++){
   line('#345952',2,[-44,-18*i],[-28,-10-18*i]);
   line('#765136',4,[-38,-6-i*6],[37,-6-i*6]);
   for(const side of [-1,1])oval(side*55,-8-23*i,3,3,gold,ink);
  }
  for(let i=0;i<4;i++)line('#a36332',4,[-57-i*3,i*3],[57+i*3,i*3]);
  glow(0,-85,77,'#59ffbb70');line(mint,4,[-40,-133],[40,-133]);text('VƯỜN 444',0,-151,18);
  text('⌄',0,-50+sin(t*2)*4,40,mint);line(gold,5,[-50,-4],[50,-4]);
 }
 function backdrop(c){
  if(workshop.complete&&workshop.naturalWidth){c.drawImage(workshop,-690,-530,1380,800);return;}
  const {poly,line,oval,glow,text,tube,block,dial}=pen(c);
  let seed=444;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Iron-grid cutaway with mechanical clerestory, oxidised copper and worn tiles.
  c.fillStyle='#111916';c.fillRect(-900,-600,1800,1200);
  for(let j=0;j<8;j++){
   const x=-715+j*195;line('#101d1c',28,[x,-540],[x+270,432]);
  }
  block(0,0,534,340,0,'#293431','#142020','#101716');
  for(let j=0;j<10;j++)for(let i=0;i<14;i++){
   const x=-525+i*75,z=-330+j*66;
   poly(['#4f5141','#40483b','#585647','#42493d','#4c5144'][Math.floor(rnd()*5)],
    [P(x,z),P(x+75,z),P(x+75,z+66),P(x,z+66)],'#1b2623',1.6);
   line('#acaf784d',1,P(x+2,z+3),P(x+72,z+3));
   if(rnd()<.34)line('#171d1c88',1.5,P(x+35,z),P(x+25,z+14),P(x+37,z+20),P(x+22,z+40));
  }
  for(const z of [-102,39,211]){
   line(ink,14,P(-520,z),P(520,z));line('#876444',10,P(-520,z),P(520,z));
   for(let x=-520;x<520;x+=8)line('#1c2324',4,P(x,z-7),P(x+6,z+7));
  }
  for(let x=-490;x<490;x+=38)line('#cea63699',3,P(x,-30),P(x+19,-30));
  for(const x of [-237,245]){
   const p=P(x,66);c.save();c.translate(...p);c.transform(1,-.115,.35,.49,0,0);
   oval(0,0,72,72,'#2b3433','#1b221c');oval(0,0,61,61,'#373931','#8d8056');
   for(let a=-48;a<=48;a+=12){const k=Math.sqrt(2900-a*a);line('#151f1e',6,[-k,a],[k,a])}c.restore();
  }
  // Original municipal waterside specimen workshop, not a generic sealed lab.
  // Rear surfaces remain behind every station and use the same projection.
  const wall=(x,h)=>P(x,-330,h);
  poly('#3a3d31',[wall(-530,0),wall(530,0),wall(530,276),wall(-530,276)]);
  let panelX=-530;
  for(const [i,width] of [78,126,98,142,86,121,93,134,83,99].entries()){
   const x=panelX;panelX+=width;
   poly(['#564c38','#433e33','#414940','#5b5141'][i%4],[wall(x,0),wall(x+width,0),wall(x+width,273),wall(x,273)],'#20241f',2);
   for(let k=12;k<width-7;k+=19)line('#222c275d',1.3,wall(x+k,30),wall(x+k+3,251));
   for(const z of [13,256])oval(...wall(x+width-8,z),3.1,2.6,'#a18b62','#26251a');
  }
  for(const x of [-527,527]){
   const edge=x<0?160:325;
   poly(x<0?'#3e4033':'#263e3b',[P(x,-334),P(x,edge),P(x,edge,55),P(x,-126,234),P(x,-334,272)]);
   for(let z=-328;z<edge;z+=53)line('#0c1617',5,P(x,z),P(x,z,z< -120?236:50));
   tube([P(x,-330,250),P(x,-135,225),P(x,edge,54)],15);
  }
  // The large off-centre opening overlooks a surreal dock of our own design.
  // A cut-paper silhouette suspended over the river is an environmental detail,
  // not a new named creature or a gameplay object.
  c.save();const [wx,wy]=wall(294,180);c.translate(wx,wy);c.transform(1,-.115,0,1,0,0);
  poly('#503b2d',[[-214,-88],[198,-88],[206,80],[-214,80]],ink,5);
  c.save();c.beginPath();c.moveTo(-197,-73);c.lineTo(185,-73);c.lineTo(190,62);c.lineTo(-198,62);c.closePath();c.clip();
  const sky=c.createLinearGradient(0,-78,0,68);sky.addColorStop(0,'#2c4347');sky.addColorStop(.58,'#6d8173');sky.addColorStop(1,'#66745b');c.fillStyle=sky;c.fillRect(-200,-80,394,154);
  oval(121,-35,29,29,'#e9b77c85');
  for(let j=0;j<11;j++){
   const q=-203+j*38,ww=19+(j*31)%28,hh=16+(j*47)%66;
   poly(j%2?'#354946':'#455951',[[q,20],[q,20-hh],[q+ww*.22,-hh+10],[q+ww*.66,20-hh],[q+ww,20-hh+9],[q+ww,20]],null);
   for(let k=0;k<3;k++)line('#b4b38574',1,[q+5,-hh+28+k*11],[q+ww-5,-hh+29+k*11]);
  }
  poly('#304e4e',[[-198,16],[190,13],[190,68],[-198,66]],null);
  for(let j=0;j<54;j++){
   const x=-197+rnd()*390,y=22+rnd()*42;line(j%3?'#9aab8a55':'#d8bc7b99',1+rnd()*1.2,[x,y],[x+5+rnd()*28,y+(rnd()-.5)*2]);
  }
  // Suspended, improbable municipal fishing buoy; ribs and mooring chains.
  poly('#182c2c',[[-118,-37],[-157,-47],[-147,-30],[-166,-13],[-122,-16],[-88,-2],[-25,-15],[-4,-30],[-31,-49],[-94,-51]],'#d1ac6c',1.6);
  for(let j=0;j<6;j++)line('#a1aa7a85',1.1,[-119+j*17,-41],[-108+j*15,-13-(j%2)*5]);
  oval(-34,-30,4,3,'#8fca82');line('#182624',2,[-91,-4],[-87,19],[-82,29]);line('#182624',1.5,[-51,-13],[-45,12],[-41,18]);
  for(const x of [-196,-120,52,187]){line('#1e2220',6,[x,-78],[x,64]);line('#c8a472',1.5,[x+2,-75],[x+2,63])}
  line('#292b24',8,[-198,13],[189,13]);line('#ae925c',1.5,[-196,9],[187,9]);
  for(let j=0;j<7;j++)line('#e9e2b055',1.4,[-190+j*53,-63],[-151+j*53,-26]);
  c.restore();line('#ae8956',8,[-214,77],[204,77]);line('#1f2521',2,[-213,72],[202,72]);c.restore();
  // Left wall: salvaged photo slips, hose clamps, mismatched control cabinet.
  c.save();c.translate(...wall(-372,167));c.transform(1,-.115,0,1,0,0);
  poly('#31291e',[[-130,-81],[104,-76],[108,77],[-130,78]],ink,4);
  poly('#9a7850',[[-118,-68],[91,-64],[92,62],[-118,66]],'#32261a',2);
  for(const [x,y,w,h,rot] of [[-80,-49,53,68,-.12],[-15,-36,57,72,.08],[59,-44,45,60,-.06]]){
   c.save();c.translate(x,y);c.rotate(rot);poly('#d9c399',[[0,0],[w-2,1],[w,h-4],[-1,h]],'#472e20',1.5);
   poly('#243530',[[5,7],[w-6,7],[w-6,39],[5,39]],null);
   poly('#769284',[[9,28],[w*.42,13],[w*.66,23],[w-9,15],[w-10,35],[13,35]],null);
   for(let k=0;k<4;k++)line('#514232',1,[6,46+k*5],[w-6-(k%2)*10,46+k*5]);
   oval(w*.48,-2,3,3,'#c5804d',ink);c.restore();
  }
  line('#3e2c20',6,[-120,68],[103,67]);
  c.restore();
  // Irregular routes: large pipes come around the window, not across it.
  tube([wall(-527,40),wall(-211,40),wall(-211,69),wall(521,69)],15,'#ab7446');
  tube([wall(-528,77),wall(-42,77),wall(-42,18),wall(522,18)],11,'#3b7770');
  for(const x of [-525,-160,518]){tube([wall(x,0),wall(x,276)],25,'#3d4640');for(let j=0;j<3;j++)line(ink,5,wall(x-16,32+84*j),wall(x+16,32+84*j));}
  tube([wall(-532,272),wall(525,272)],23,'#6c472a');
  // Lettering physically attached to the cabinet, with a single strong amber lamp.
  c.save();c.translate(...wall(-69,176));c.transform(1,-.115,0,1,0,0);
  poly('#703720',[[-146,-52],[133,-48],[144,44],[-145,51]],'#211912',4);
  line('#c49457',2,[-138,-42],[125,-39]);line('#c49457',2,[-137,41],[135,35]);
  text('VƯỜN  444',-2,2,38,'#f5d899');text('BẾN HÀM CÁ  /  ƯƠM DỊ THỂ',0,26,13,'#d4b589');c.restore();
  const [lx,ly]=wall(-91,246);line(ink,8,[lx,ly-24],[lx,ly]);
  poly('#ad6635',[[lx-35,ly+12],[lx-17,ly-7],[lx+18,ly-7],[lx+36,ly+12]],ink,3);line('#ffe1a1',6,[lx-29,ly+13],[lx+30,ly+13]);glow(lx,ly+32,119,'#d7a07158');
  dial(...wall(-237,153),24,-.7);
  const [rx,ry]=wall(481,224);line('#131c1a',5,[rx,ry-18],[rx,ry]);oval(rx,ry,11,11,'#718d79',ink);glow(rx,ry,44,'#abf0bb26');
  for(let j=0;j<3;j++){
   const x=-519+j*19;
   tube([wall(x,220-j*20),P(x,-148,196-j*20),P(x,56,40-j*10),P(x,284,24)],9);
  }
  // A long window reflection grounds the room; warm spill marks the working side.
  c.save();c.translate(...P(238,20));c.scale(1,.48);glow(0,0,330,'#6eaaa342');c.restore();
  c.save();c.translate(...P(-123,-115));c.scale(1,.44);glow(0,0,255,'#e0a35039');c.restore();
  for(let j=0;j<18;j++){
   const x=-490+rnd()*980,z=-300+rnd()*550;line('#cbbd7a2d',1.2,P(x,z),P(x+6+rnd()*13,z+10));
  }
  for(const [x,z] of stations.slice(0,6)){
   const [a,b]=P(x,z);
   c.save();c.translate(a,b);c.scale(1,.44);glow(0,0,176,'#05090ccd');c.restore();
  }
  poly('#292720',[P(-535,332),P(530,332),P(530,332,-38),P(-535,332,-38)]);
  for(let x=-528;x<528;x+=43)line('#9d6e3f',8,P(x,331,-5),P(x+21,331,-31));
  for(let i=0;i<3;i++)block(7,318+i*27,90,15,8-i*8,'#554c38','#302a22','#272322');
  for(let j=0;j<1650;j++){
   const x=rnd()*1260-630,y=rnd()*700-478;
   c.fillStyle=j%3?'#0f080834':'#f5c87c29';c.fillRect(x,y,1+rnd()*4,1+rnd()*1.3);
  }
 }
 function mount(d,o){
  const cv=d.querySelector('.beds444'),c=cv.getContext('2d'),cache=document.createElement('canvas');
  const {poly,line,oval,glow,text,tube,block,dial}=pen(c);
  const human={x:o.street?10:-424,z:o.street?211:-85,face:1,cycle:0},pet={x:306,z:-151};let otherPet=null;
  const mask=!!(o.lead===0||o.lead==null);
  const keys=new Set(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let walk=[],running=false,active=true,frame,last=0,q=0,near=-1,job=-2,zoom=false;
  let w=0,h=0,s=1,cx=0,cy=0,r=1;
  const sites=stations.map(([x,z,a,b,name],i)=>{
   const m=document.createElement('button');m.dataset.site=i;m.className='stationB';m.setAttribute('aria-label',name);m.title=name;
   m.onclick=()=>visit(i);d.querySelector('.route444').append(m);return m;
  });
  const visit=i=>{
   const [x,z,,b]=stations[i];keys.clear();
   walk=path(human.x,human.z,x+(i===5?122:i===3?-82:0),z+([3,5].includes(i)?0:i===6?-b-38:b+38));
   o.clear();
  };
  const move=(x,z)=>{keys.clear();walk=path(human.x,human.z,clip(x,-490,490),clip(z,-292,292));o.clear()};
  cv.onpointerdown=e=>{
   let u=e.clientX,v=e.clientY;
   if(tall&&v<lensTop+lensH){u=detailX+(u-w/2)/lensScale;v=detailY+(v-lensTop-lensH/2)/lensScale}
   const hit=sites.findIndex(m=>{const b=m.getBoundingClientRect();return u>=b.left&&u<=b.right&&v>=b.top&&v<=b.bottom});
   if(hit>=0)visit(hit);else move(...inverse((u-cx)/s,(v-cy)/s));
  };
  const reset=()=>{keys.clear();walk=[]};
  const key=e=>{
   if(!active||e.ctrlKey||e.metaKey||e.altKey)return;
   const k=e.key.toLowerCase();
   if(!['a','d','s','w','arrowup','arrowdown','arrowleft','arrowright','q','f','e','escape'].includes(k))return;
   e.preventDefault();e.stopImmediatePropagation();
   if(e.type==='keyup'){keys.delete(k);return}
   if(e.repeat)return;
   if(k==='escape')o.exit();
   else if(k==='q')o.seed();
   else if(k==='e'||k==='f')o.use(k==='f');
   else{walk=[];keys.add(k);o.clear()}
  };
  window.addEventListener('keydown',key,true);window.addEventListener('keyup',key,true);window.addEventListener('blur',reset);
  const focus=d.querySelector('[data-ben=focus]');
  focus.onclick=()=>{zoom=!zoom;focus.textContent=zoom?'Toàn phòng':'Nhìn gần';w=0};
  if(!paper.complete)paper.addEventListener('load',()=>{if(active)w=0},{once:true});
  if(!workshop.complete)workshop.addEventListener('load',()=>{if(active)w=0},{once:true});
  let tall=false,detailY=0,detailX=0,lensScale=1,lensTop=0,lensH=0;
  function resize(){
   w=d.clientWidth;h=d.clientHeight;tall=h>w*1.25&&!zoom;r=tall?Math.min(3.25,1420/w):Math.min(devicePixelRatio||1,2,1850/w);
   cv.width=Math.round(w*r);cv.height=Math.round(h*r);
   const height=h-(h<500?84:125);
   s=Math.min(w/1340,height/756);
   if(zoom)s=Math.max(s*1.42,Math.min(w/495,height/425));
   const k=Math.min(1.7,Math.max(.8,s*r));
   cache.width=1380*k;cache.height=800*k;const g=cache.getContext('2d');
   g.setTransform(k,0,0,k,690*k,530*k);g.lineJoin='round';backdrop(g);
   c.setTransform(r,0,0,r,0,0);c.lineJoin='round';
  }
  function advance(dt){
   const axis=(a,b)=>+(keys.has(a)||keys.has(b));
   let dx=axis('d','arrowright')-axis('a','arrowleft'),dz=axis('s','arrowdown')-axis('w','arrowup');
   const p=walk[0];
   if(p){dx=p[0]-human.x;dz=p[1]-human.z}
   const dist=hypot(dx,dz),stride=Math.min(p?dist:Infinity,dt*265)/(dist||1);
   const ox=human.x,oz=human.z;
   if(inside(ox+dx*stride,oz+dz*stride)){human.x+=dx*stride;human.z+=dz*stride}
   else if(!p){
    if(inside(ox+dx*stride,oz))human.x+=dx*stride;
    if(inside(human.x,oz+dz*stride))human.z+=dz*stride;
   }else walk=[];
   if(p&&dist<=dt*265+.05)walk.shift();
   const amount=hypot(ox-human.x,oz-human.z);running=amount>.01;
   if(Math.abs(dx)>.01)human.face=Math.sign(dx);
   human.cycle=(human.cycle+amount/122)%1;
   const followed=o.state().garden.follow;
   if(followed){
    const target=job>q?[stations[1][0],stations[1][1]]:[human.x-human.face*62,human.z+10];
    const f=Math.min(1,dt*395/(hypot(target[0]-pet.x,target[1]-pet.z)||1));
    pet.x+=(target[0]-pet.x)*f;pet.z+=(target[1]-pet.z)*f;
   }else{pet.x=324;pet.z=-181}
  }
  function machine(i,t){
   const [x,z,a,b,name]=stations[i],state=o.state(),g=state.garden;
   const [u,v]=P(x,z);c.save();c.translate(u,v);
   if(i===6){text('↓  RA',0,4,16,'#f7c171');c.restore();return}
   oval(0,0,a*1.22,b*.64,'#030b0dc9');
   block(0,0,a,b,15,'#604935','#282825','#353029');
   if(i===1||i===2){
    const plant=g.plots[i-1],tint=i===1?'#89aa91':'#d8a35f';
    block(0,0,a-5,b-5,53,'#644937','#26282a','#4b3831');
    block(0,0,a-9,b-8,60,'#836343','#261e1a','#a36437');
    poly('#241d21',[P(-79,-44,61),P(79,-44,61),P(79,44,61),P(-79,44,61)]);
    for(let j=-72;j<75;j+=12)line('#71533c',3,P(j,-42,62),P(j,42,62));
    if(plant?.stage)for(let j=-30;j<=30;j+=15)line(tint+'6e',2,P(-76,j,62),P(76,j,62));
    for(const side of [-1,1]){
     const a=side*85;
     tube([P(a,-48,55),P(a,-48,154),P(a-side*14,-48,167)],7,'#56705c');
     oval(...P(a,45,38),5,5,gold,ink);
    }
    if(i===1){
     poly('#2c4b45',[P(-95,-58,172),P(95,-58,172),P(95,6,153),P(-95,6,153)]);
     for(let j=-92;j<94;j+=17){
      line('#8d9a69',2,P(j,-55,172),P(j,6,153));
      const p=P(j,6,153);line('#324331',3,p,[p[0]+sin(t+j)*3,p[1]+11+j%9]);
      oval(p[0]+sin(t+j)*3,p[1]+11+j%9,2,4,mint);
     }
    }else{
     tube([P(-82,-48,157),P(82,-48,157)],9);
     for(const j of [-50,34]){
      const [x,y]=P(j,-48,155);poly('#82412c',[[x-20,y+18],[x-9,y],[x+9,y],[x+20,y+18]]);
      poly('#ffab4027',[[x-16,y+18],[x+16,y+18],[x+64,y+122],[x-43,y+122]],null);
      line('#ffea99',4,[x-16,y+18],[x+16,y+18]);glow(x,y+31,42,'#cd9a5a44');
     }
    }
    if(plant){
     for(const [a,b] of [[-60,-26],[-6,-31],[46,-24],[-52,17],[10,20],[66,22]]){
      c.save();c.translate(...P(a,b,64));const sz=.62+.15*sin(a*13+b);c.scale(sz,sz);c.rotate(.13*sin(a));o.grow(plant.kind,plant.stage,0,t+a);c.restore();
     }
     if(plant.stage>=2)for(let j=0;j<12;j++)oval(sin(j*34)*72,-59-(t*17+j*17)%87,1.5,1.8,mint);
    }
    line(ink,9,P(-92,54,60),P(92,54,60));line(brass,5,P(-92,54,60),P(92,54,60));
    for(const j of [-65,-49,52,68])line('#151f20',5,P(j,60,20),P(j,60,42));
   }else if(i===4){
    // Laminated glass cylinder, iron foot, light cone and pressure gauge.
    glow(0,-102,122,'#6b998536');
    tube([[-61,-37],[-94,-54],[-94,-187],[-52,-218],[41,-218],[87,-188],[87,-57]],13);
    oval(0,-20,84,31,'#252623',ink);
    const g1=c.createLinearGradient(-72,0,72,0);
    ['#1a302d','#3d6456','#7d9e82','#365a50','#142d29'].forEach((v,k)=>g1.addColorStop(k/4,v));
    c.fillStyle=g1;c.fillRect(-68,-176,136,143);oval(0,-33,68,24,g1);
    oval(0,-174,68,23,'#7a9b80',ink);
    for(let j=0;j<12;j++)oval(sin(j*23.45+t*.36)*56,-24-(t*15+37*j)%140,1+j%3,1+j%3,'#b0c8ad64');
    if(!g.follow&&state.pet){const n=[0,.65,1.12,1.68][state.pet];o.fish(15*sin(t),-93+sin(2*t)*11,n,cos(t)>0?1:-1)}
    else if(!state.pet){
     c.save();c.translate(11*sin(t),-104+6*sin(t*1.8));c.globalAlpha=.68;
     poly('#092526',[[-36,0],[-55,-22],[-52,17],[-32,7],[-16,14],[13,15],[44,3],[27,-14],[-12,-28],[-5,-12]],null);
     oval(24,-3,3,3,mint);c.restore();
    }
    for(const j of [-55,-44,55])line('#efffcf66',j===-55?8:3,[j,-163],[j,-34]);
    for(const y of [-180,-31]){
     oval(0,y,78,26,'#244039',ink);oval(0,y-7,75,20,y===-31?'#1b5b54':'#845432',ink);
     line('#b78245',4,[-68,y+6],[-36,y+14],[34,y+14],[68,y+6]);
     for(let j=-60;j<=60;j+=20)oval(j,y+14-j*j*.002,2,2,gold);
    }
    dial(0,-201,21,-.6+sin(t)*.47);glow(0,-88,55,'#9cb99829');
   }else if(i===5){
    block(0,0,86,55,74,'#9b6e46','#443430','#5d3f2c');
    for(let j=-68;j<80;j+=34){
     line(ink,2,P(j,56,18),P(j,56,68));oval(...P(j+11,56,56),3,3,gold);
     const [x,y]=P(j,-12,78);
     c.fillStyle=j%3?'#276760':'#a45929';c.fillRect(x,y-34,22,33);
     oval(x+11,y-34,13,5,'#b8874f',ink);line(ink,2,[x,y-31],[x,y]);line(ink,2,[x+22,y-32],[x+22,y]);
     c.fillStyle='#c69e5e';c.fillRect(x+1,y-20,20,10);line(ink,1,[x+8,y-14],[x+18,y-14]);oval(x+11,y,11,3,'#142019');
     line('#d3dfaf',2,[x+4,y-27],[x+4,y-8]);
    }
    tube([[-99,-70],[-99,-116],[60,-134],[60,-92]],6);
    line(gold,3,[-84,-110],[41,-124]);glow(-18,-116,70,'#ffae4861');
   }else{
    const tint=i?'#d9ac70':'#8bb49e';
    block(0,0,40,43,85,'#545344','#342d29','#35413b');
    tube([[-30,-20],[-30,-128],[20,-128],[35,-112],[35,-71]],20);
    dial(-36,-93,19,-1.6+.6*sin(t*2));
    oval(6,-56,31,31,'#281c1c',ink);oval(6,-56,25,25,'#202728','#bd6133');
    for(let j=0;j<6;j++){const a=j*PI/3+t*.6;line('#ad5a35',5,[6,-56],[6+25*cos(a),-56+25*sin(a)])}
    oval(6,-56,7,7,gold,ink);
    glow(38,-60,33,tint+'82');oval(36,-70+t*48%36,3,5,tint);
   }
   if(i===1||i===2||i===5){
    for(let j=0;j<21;j++){
     const x=(j*31%149)-58,y=(j*11%23)-33;
     line('#2711124d',1,[x,y-.115*x],[x+3+j%16,y-.115*x-.7]);
    }
    for(const sign of [-1,1])for(let j=0;j<3;j++)oval(sign*73+20,-10-j*13-sign*8,2,2,'#f2c06c',ink);
   }
   // Hand-worked rivets and worn edges, keyed to each station silhouette.
   if(i!==6){
    for(const [side,k] of [[-1,0],[1,1]]){
     const bx=side*a*.78;const [u,v]=P(bx,b*.77,16);
     oval(u,v,3.1,2.7,'#34271b',ink);oval(u-.55,v-.75,1.35,1.1,'#d0a66c');
     line('#d8ba7655',1.6,P(bx,b*.72,16),P(bx+side*8,b*.72,16));
    }
    if(i===4){for(let j=0;j<5;j++)line('#d5b47764',1.1,[-65+j*23,-159+(j%2)*3],[-55+j*23,-166+(j%2)*3]);}
    else if(i===0||i===3){for(let j=0;j<4;j++)line('#d2ac6b62',1.25,[-12+j*7,-31-j%2*4],[-8+j*7,-34-j%2*4]);}
   }
   const ly=i===5?-8:i===4?1:10;
   c.save();c.translate(14,ly);c.rotate(-.112);
   poly(near===i?'#684322':'#161d1a',[[-55,-12],[55,-12],[55,11],[-55,11]],near===i?gold:'#90714a',1.6);
   text(name,0,5,15,near===i?'#fff6bf':'#ecc994');c.restore();c.restore();
  }

  function tick(now){
   if(!active)return;
   frame=requestAnimationFrame(tick);
   const dt=Math.min(.12,Math.max(0,(now-(last||now))*.001));last=now;
   if(document.hidden)return;
   if(w!==d.clientWidth||h!==d.clientHeight)resize();
   for(let left=dt;left>0;left-=.02)advance(Math.min(.02,left));
   q+=dt;
   const t=reduce?0:q;
   near=walk.length||running?-1:stations.findIndex(([x,z,a,b],i)=>Math.abs(x-human.x)<a+44&&Math.abs(z-human.z)<b+64);
   o.ui(near,q);
   const [x,y]=P(human.x,human.z);
   cx=w/2-(zoom?clip(x,-Math.max(0,655-w/s/2),Math.max(0,655-w/s/2))*s:0);
   cy=h/2+(h<500?-13:-20)+s*(zoom?45-y:108);
   if(tall){
    cy=h-139-s*221;
    lensTop=57;lensH=cy-485*s-lensTop-18;
    lensScale=Math.min(w/(504*s),lensH/(358*s));
    detailX=clip(cx+x*s,w*.5/lensScale,w-w*.5/lensScale);
    detailY=clip(cy+(y-76)*s,cy-496*s+lensH*.5/lensScale,cy+238*s-lensH*.5/lensScale);
   }
   c.fillStyle='#071011';c.fillRect(0,0,w,h);c.save();c.translate(cx,cy);c.scale(s,s);
   c.drawImage(cache,-690,-530,1380,800);
   // Water runs in glass conduits along the rear gutter and returns via the brine pump.
   for(const [a,b,z,col] of [[-416,317,-118,'#88ffd6'],[-400,412,220,'#f8b05b']]){
    line(ink,10,P(a,z),P(b,z));line(teal,6,P(a,z),P(b,z));
    for(let j=0;j<17;j++){const x=a+(t*62+51*j)%(b-a-16);line(col,2,P(x,z),P(x+15,z))}
   }
   if(walk.length)oval(...P(...walk.at(-1)),21,9,'#e3c97638',gold);
   const queue=stations.map(([x,z,a,b,name,ht],i)=>{
    const [u,v]=P(x,z),m=sites[i];m.classList.toggle('near',i===near);
    const mw=Math.max(34,2*a*s),mh=Math.max(33,ht*s);
    const bx=cx+u*s-mw/2,by=cy+v*s-mh+14*s;
    const next=[bx,by,mw,mh].map(n=>n.toFixed(2)+'px');
    if(m.style.left!==next[0]||m.style.top!==next[1]||m.style.width!==next[2])Object.assign(m.style,{left:next[0],top:next[1],width:next[2],height:next[3]});
    return {depth:z+b,draw:()=>{c.save();if(i!==6&&human.z<z&&Math.abs(x+.35*z-human.x-.35*human.z)<a+36&&z-human.z<260)c.globalAlpha=.42;machine(i,t);c.restore()}};
   });
   queue.push({depth:human.z,draw:()=>{
    c.save();c.translate(x,y);oval(0,0,39,10,'#00090992');
    glow(0,-56,43,'#ceb37a25');oval(0,1,36,8,'#051515b0');
    const i=o.lead??0;
    const drawn=Q73Rig.draw(c,{i,skin:mask?'original':([null,G.Q444Skins?.currentDung,G.Q444Skins?.currentLinh][i]||'original'),evo:mask,face:human.face,
     height:[112,107,106,110,105,110][i]||110,move:running?'run':'idle',cycle:human.cycle,run:+running,time:t,still:reduce,actor20:human});
    if(!drawn)cv.dataset.missing='1';
    c.restore();
   }});
   const pets=window.QPetFollow444,id=pets?.selected();
   if(id&&id!=='ca-bong-kinh'){
    const gap=id==='long-mach-con'?155:58,opts=[{x:human.x-human.face*gap,y:human.z+10},{x:human.x+human.face*gap,y:human.z+10}];
    otherPet=pets.trail(otherPet,id,{x:human.x,y:human.z,dir:human.face},opts,1/60,q=>inside(q.x,q.y)&&(id!=='long-mach-con'||inside(q.x-65,q.y)&&inside(q.x+65,q.y)));
    if(otherPet){const a=otherPet,[u,v]=P(a.x,a.y);queue.push({depth:a.y,draw:()=>pets.draw(c,id,u,v,112,a.dir,a.moving,t,reduce)})}
   }else otherPet=null;
   queue.sort((a,b)=>a.depth-b.depth).forEach(v=>v.draw());
   if(o.state().garden.follow){
    const [a,b]=P(pet.x,pet.z,66+sin(t*3)*6);o.fish(a,b,1.05,pet.x<human.x?1:-1);
    if(job>q)for(let j=0;j<7;j++)oval(a+sin(j*11)*20,b+8+(q*67+j*9)%49,2,4,mint);
   }
   // Interior is not an outdoor particle field; illumination belongs to the fixtures.
   c.restore();
   if(tall&&lensH>25){
    const a=w/lensScale,b=lensH/lensScale;
    c.drawImage(cv,(detailX-a/2)*r,(detailY-b/2)*r,a*r,b*r,0,lensTop,w,lensH);
    line(brass,2,[5,lensTop+lensH],[w-5,lensTop+lensH]);
    c.strokeStyle='#ffcd7b95';c.lineWidth=1;c.strokeRect(detailX-a/2,detailY-b/2,a,b);
   }
   const status=[Math.round(human.x),Math.round(human.z),near,mask?'quai':o.lead].join(',');
   if(cv.dataset.pose!==status)cv.dataset.pose=status;
  }
  Promise.all([Q15Team.ready,Q16Skins.ready]).then(()=>{if(active)frame=requestAnimationFrame(tick)});
  return {water:()=>{job=q+2},stop:()=>{active=false;cancelAnimationFrame(frame);window.removeEventListener('keydown',key,true);window.removeEventListener('keyup',key,true);window.removeEventListener('blur',reset)}};
 }
 window.QPhongB=Object.freeze({mount,door,stations,inside,path});
})();

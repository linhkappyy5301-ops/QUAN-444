// Quận 444 • Cửa ròng rọc. Foot origin is the actual exit, even in 2.5D.
// The world retains its own collision, sorting, camera, readiness and reward checks.
(()=>{
 'use strict';
 const G=globalThis,ink='#110e0b',paper='#f3dfb2',brass='#b17b46',red='#a03620';
 const {PI,cos,sin,abs,min,max}=Math,tau=PI*2;
 const cap=x=>max(0,min(1,x)),smooth=x=>(x=cap(x),x*x*(3-2*x));
 const cache=new Map();
 // The shared approved gate atlas is already used by the Mắt Xanh stage
 // and its cutscene. Preserve those authored pixels and the native ratio.
 const gateArt=new Image();gateArt.decoding='async';gateArt.fetchPriority='high';gateArt.src='mx/stage/floodgate.webp';
 const paperReady=()=>!!(gateArt.complete&&gateArt.naturalWidth);
 // Each stamp is etched once, never regenerated as noise on a live frame.
 function stamp(key,draw){
  if(cache.has(key))return cache.get(key);
  const b=document.createElement('canvas');b.width=400;b.height=416;
  const c=b.getContext('2d');c.scale(2,2);c.translate(100,176);
  c.lineJoin='round';c.lineCap='round';
  draw(c);
  c.globalCompositeOperation='source-atop';
  let seed=264;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(let i=0;i<3250;i++){
   const x=rand()*188-94,y=rand()*192-162;
   c.fillStyle=i%4?'#100b0760':'#ffd3834d';
   c.fillRect(x,y,.38+rand()*1.63,.6+rand()*.73);
   if(i%12===0)stroke(c,'M'+x+' '+y+'l-3 4',c.fillStyle,.59)
  }
  cache.set(key,b);return b
 }
 const blit=(c,b)=>c.drawImage(b,-100,-176,200,208);
 function stroke(c,d,color,w=1){c.lineWidth=w;c.strokeStyle=color;c.stroke(typeof d==='string'?new Path2D(d):d)}
 function shape(c,d,color,w=1.6){
  const p=typeof d==='string'?new Path2D(d):d;
  c.fillStyle=color;c.fill(p);if(w)stroke(c,p,ink,w)
 }
 function oval(c,x,y,w,h,color,edge=0){
  const p=new Path2D();p.ellipse(x,y,w,h,0,0,tau);shape(c,p,color,edge)
 }
 function wash(c,x,y,X,Y,...colors){
  const g=c.createLinearGradient(x,y,X,Y);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 function glow(c,x,y,r,tint){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,'#ffa13100');
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function pair(c,fn){for(const d of [-1,1]){c.save();c.scale(d,1);fn(d);c.restore()}}
 function tube(c,d,w=10,rust=false){
  const p=new Path2D(d);
  stroke(c,p,ink,w+3);stroke(c,p,rust?'#4a1d13':'#443124',w);
  c.save();c.translate(-w*.17,-w*.17);
  stroke(c,p,rust?'#a23c20':'#926137',w*.55);
  c.translate(-.28,-.58);stroke(c,p,rust?'#e7813d':'#e8ae6a',.98);c.restore()
 }
 function pin(c,x,y,r=2){
  oval(c,x,y,r,r,'#8d5a30',1.2);oval(c,x-.5,y-.65,r*.62,r*.39,paper)
 }
 function wheel(c,x,y,k,a){
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(a);
  const stampWheel=stamp('wheel',g=>{
   oval(g,0,0,16,16,'#6a4126',2);
   oval(g,0,0,13.5,13.5,'#d79a4f',1.3);
   oval(g,0,0,11.9,11.9,'#251c15',1.4);
   for(let i=0;i<8;i++){
    g.rotate(PI/4);
    stroke(g,'M0 -12L0 -3','#ba733b',2.15);
    pin(g,0,-14,1.55)
   }
   oval(g,0,0,7,7,red,1.55);pin(g,0,0,4.4);
   stroke(g,'M-2 1L2 -1',ink,1.5);
  });
  c.drawImage(stampWheel,164,316,72,72,-18,-18,36,36);c.restore()
 }
 const mouths={
  iron:'M-42 1L-42 -99L42 -99L42 1Z',
  drain:'M-42 1V-47A42 42 0 0 1 42 -47V1Z',
  port:'M-42 1L-41 -54Q-41 -91 0 -116Q41 -91 41 -54L42 1Z',
  rift:'M-42 1L-40 -33L-44 -65L-16 -92L-12 -105L7 -128L11 -99L40 -72L36 -49L44 -30L42 1Z'
 };
 const apertures=Object.fromEntries(Object.entries(mouths).map(([k,d])=>[k,new Path2D(d)]));
 function beyond(c,kind){
  const sea=kind==='port',cellar=kind==='drain',split=kind==='rift';
  shape(c,apertures[kind],wash(c,0,-119,0,2,...(
   sea?['#291c1a','#bd4e29','#ffc662','#623e24']:
   cellar?['#0e110f','#14251c','#899e47','#121613']:
   split?['#392c39','#955771','#ffbc85','#452632']:
   ['#100f0a','#743622','#ffb34e','#643017'])));
  c.save();c.clip(apertures[kind]);
  if(cellar){
   for(let j=0;j<4;j++){
    c.save();c.translate(0,-23+j*2);c.scale(.9-j*.15,.91-j*.16);
    stroke(c,mouths.drain,'#12170e',7);c.translate(-1,-2);stroke(c,mouths.drain,'#98603c',1.7);c.restore()
   }
  }else{
   oval(c,split?6:0,-58,sea?17:11,sea?17:11,'#ffe3a5');
   pair(c,()=>{
    for(let j=0;j<5;j++){
     const x=14+6*j,y=-51-(j%2)*17;
     c.fillStyle='#31251c';c.fillRect(x,y,7,16-y);
     c.fillRect(x+2,y-j*3,2,j*3);c.fillStyle=brass;c.fillRect(x+1,y+3,1.6,6)
    }
    if(!sea)stroke(c,'M5 -96Q16 -61 48 -87 M7 -92Q24 -48 51 -84',ink,1.4)
   })
  }
  c.fillStyle=sea?'#3a4033':'#30281d';c.fillRect(-48,-38,96,38);
  for(let i=0;i<67;i++){
   c.fillStyle=cellar?'#b0c27e90':'#fcb350af';
   c.fillRect(30*sin(7*i)-3,-36+i%33,3+7*cos(i),1)
  }
  if(!sea){
   shape(c,'M-7 -38H7L44 0H-44Z',cellar?'#535335':'#774727');
   for(let i=1;i<=7;i++){
    const y=-38+i*i*.76;
    stroke(c,'M'+(-y-43)+' '+y+'H'+(43+y),cellar?'#c5b561':'#eca962',1.45);
    stroke(c,'M'+(-y-45)+' '+(y+2)+'H'+(45+y),ink,2)
   }
  }
  c.restore()
 }
 // A rain canopy, a sluice, a keel and a torn seam. Never a floating ring.
 function rim(c,kind){
  const sea=kind==='port',cellar=kind==='drain',split=kind==='rift';
  const d=mouths[kind];
  stroke(c,d,ink,22);stroke(c,d,cellar?'#893c22':'#745337',16);
  stroke(c,d,'#38291d',10);stroke(c,d,brass,5);stroke(c,d,ink,2.5);
  pair(c,()=>{
   if(cellar){
    tube(c,'M82 -10V-86Q82 -100 68 -100H41L26 -119H-1',15,true);
    tube(c,'M69 -15V-74Q69 -86 61 -86H55',9);
    for(const y of [-76,-63,-26])tube(c,'M72 '+y+'h19',5);
    tube(c,'M52 -109v18',5);
    for(let j=0;j<9;j++){
     c.save();c.translate(0,-47);c.rotate(.1745*j);
     shape(c,'M-5 -60L6 -60L4 -43L-4 -43Z',j%2?'#774023':'#945333',1.3);
     stroke(c,'M-3 -57L3 -57','#eda55d',1.2);c.restore()
    }
    tube(c,'M62 -4V-62',9,true);
    stroke(c,'M8 -111Q30 -93 65 -109Q81 -117 83 -132 M8 -113Q30 -90 65 -107',ink,1.7)
   }else if(sea||split){
    for(let i=0;i<3;i++){
     c.save();c.translate(i*7,-i*21);
     shape(c,split?'M42 -19L75 -45L77 -65L87 -77L54 -59L58 -65L34 -44Z':'M43 -27Q75 -64 68 -92Q54 -65 32 -57L40 -47Q29 -33 43 -27',split?'#593641':'#9c7245',2.9);
     stroke(c,split?'M48 -34L75 -54L82 -70':'M41 -51Q62 -64 66 -82',paper,1.8);
     stroke(c,split?'M47 -31L71 -45':'M42 -47Q53 -50 63 -69',ink,2);c.restore()
    }
    tube(c,split?'M54 -7L54 -43L61 -67L18 -109L5 -139':'M54 -4Q71 -84 6 -128',8);
    for(let j=1;j<8;j++)pin(c,sea?54-j*j*.74:j<4?50:92-j*10,-j*15.4);
    if(sea){
     stroke(c,'M5 -116Q58 -65 77 -128 M5 -115Q58 -55 77 -128',ink,1.6);
     shape(c,'M62 -99L71 -104L66 -84L64 -92L61 -87Z',red,1)
    }
   }else{
    tube(c,'M61 -4V-108',13);
    tube(c,'M73 -3V-75L63 -86',7,true);
    shape(c,'M-1 -131L33 -118Q60 -105 89 -120L74 -103L57 -96L-1 -103Z','#354136',2.5);
    for(let j=0;j<10;j++){
     const x=j*7;stroke(c,'M'+x+' '+(-130+min(x*.42,17))+'l9 '+(26-j*1.45),'#b98b51',1)
    }
    tube(c,'M-1 -103Q80 -85 89 -120',5);
    stroke(c,'M10 -112Q84 -66 78 -76V-46 M3 -109Q78 -63 83 -98',ink,1.5);
    for(let j=0;j<4;j++)tube(c,'M49 '+(-19-j*19)+'h20',4)
   }
   shape(c,'M39 3V-13L47 -20H65L73 -13V6L62 8Z','#533522',2.1);
   tube(c,'M40 -9H72',5);pin(c,60,-9);
  });
  // The same keyed hub on each working machine.
  shape(c,'M-24 -124L0 -141L24 -124L18 -106H-18Z','#633517',2.1);
  stroke(c,'M-20 -124L0 -137L20 -124','#e3a75a',1.5);
  tube(c,'M-40 1H40',4.2)
 }
 function door(c,kind){
  const drain=kind==='drain',wing=kind==='port',split=kind==='rift';
  if(!drain)shape(c,'M-49 -138H49V3H-49Z',wash(c,-45,0,45,0,'#171a13',split?'#51333b':'#464133','#1a1d14'));
  pair(c,()=>{
   if(split){
    for(let i=0;i<5;i++){
     c.save();c.translate(0,-21*i);
     shape(c,'M46 -1L2 -3L23 -12L4 -16L43 -22Z','#7e4d41',2);
     stroke(c,'M14 -6L44 -12L24 -11','#ec9a56',1.5);c.restore()
    }
   }else{
    for(let i=0;i<4;i++)tube(c,'M'+(6+i*11)+' -135v135',drain?5.3:7,drain);
    for(const y of [-87,-45,-14]){
     tube(c,'M-1 '+y+'H46',7);pin(c,19,y);pin(c,35,y)
    }
    if(!drain)tube(c,wing?'M3 -100Q3 -46 43 -14':'M1 -87L42 -14M42 -87L1 -14',5);
   }
  })
 }
 function lantern(c,x,y,ready,t){
  const lit=ready?'#c6ef88':'#ffac44';
  glow(c,x,y,20,ready?'#c2ec7188':'#ff73227d');
  shape(c,'M'+(x-6)+' '+(y-8)+'l6 -5 6 5 -2 15 -4 3 -4 -3Z',lit,2);
  stroke(c,'M'+x+' '+(y-5)+'v10','#fff5cb',2.6);
  stroke(c,'M'+(x-5)+' '+(y-6)+'h10m-9 11h8',ink,1.6);
  glow(c,x,y,12+2*sin(t*3),'#ffe68588')
 }
 function paperGate(c,kind,f,t,height=162){
  if(!paperReady())return false;
  const n=gateArt.naturalWidth/1000,q=height/327;
  f=cap(f);const tint={iron:'68,42,27',drain:'31,56,44',port:'83,53,35',rift:'65,44,62',lab:'30,64,53'}[kind]||'68,42,27';
  c.save();c.scale(q,q);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  try{
   // Same transparent cell and foot origin as the authored cinematic;
   // no stretching, no additional generated gate.
   c.drawImage(gateArt,22*n,8*n,343*n,327*n,-171,-327,343,327);
   // Identify each district on the existing painted crest, not a new
   // oversized badge. Tint is clipped to metal and preserves its grain.
   const emblem={iron:['SẮT','166,99,66'],drain:['CỐNG','66,124,91'],port:['BẾN','177,139,74'],rift:['RÁCH','114,87,128'],lab:['ƯƠM','71,133,112']}[kind]||['SẮT','166,99,66'];
   c.save();c.beginPath();c.moveTo(-38,-279);c.lineTo(7,-306);c.lineTo(43,-278);c.lineTo(31,-251);c.lineTo(-28,-251);c.closePath();c.clip();
   c.fillStyle='rgba('+emblem[1]+',.38)';c.fillRect(-40,-307,85,59);
   c.font='bold 24px ButDe444, sans-serif';c.textAlign='center';c.textBaseline='middle';
   c.lineWidth=3;c.strokeStyle='#1b160e';c.strokeText(emblem[0],5,-267,64);c.fillStyle='#e6d2a7';c.fillText(emblem[0],5,-267,64);c.restore();
   c.save();c.beginPath();c.moveTo(-62,-40);c.lineTo(-62,-160);
   c.quadraticCurveTo(-55,-225,0,-250);c.quadraticCurveTo(55,-225,62,-160);
   c.lineTo(62,-40);c.closePath();c.clip();
   // Color only the interior of the aperture, never the approved arch.
   c.fillStyle='rgba('+tint+','+(.075+.64*(1-f))+')';c.fillRect(-64,-253,128,214);
   if(f<1){
    const bh=226,bw=17*bh/177;
    for(let j=-2;j<=2;j++){
     const down=kind==='drain'||kind==='lab',side=j<0?-1:1;
     const x=j*27+(down?0:side*72*f);
     const y=-262-(down?225*f:0);
     // Single authored slat, same native aspect ratio on both axes.
     c.drawImage(gateArt,876*n,148*n,17*n,177*n,x-bw/2,y,bw,bh);
    }
   }
   c.restore();
   return true
  }finally{c.restore()}
 }
 function draw(c,kind,f,t){
  if(paperGate(c,kind,f,t))return;
  // Safe legacy fallback only until the authorized shared atlas decodes.
  const path=apertures[kind],ready=f>.94;
  c.save();c.lineJoin='round';c.lineCap='round';
  oval(c,0,4,90,15,'#100d0ac4');
  for(let j=0;j<3;j++)stroke(c,'M-55 '+(j*5)+'l10 4h90l10 -4','#7e5434',2);
  const scenery=stamp(kind+'a',g=>beyond(g,kind)),grille=stamp(kind+'b',g=>door(g,kind));
  blit(c,scenery);
  c.save();c.clip(path);
  if(kind==='port'&&f>0){
   c.save();c.translate(6*sin(.9*t),-26+1.4*sin(2.1*t));
   shape(c,'M-14 -4L0 0L14 -4L9 4H-9Z','#ffe1a2',1);
   shape(c,'M-7 -2L0 -10L7 -2L0 0Z','#fff6cf',1);c.restore()
  }
  c.fillStyle='rgba(12,8,5,'+(.76*(1-f))+')';c.fillRect(-48,-136,96,140);
  if(f<1){
   if(kind==='drain')c.drawImage(grille,-100,-176-104*f,200,208);
   else for(const dir of [-1,1]){
    c.save();c.translate(dir*48*f,0);c.beginPath();c.rect(dir===1?0:-50,-148,50,159);c.clip();
    blit(c,grille);c.restore()
   }
   if(f<.5){
    c.save();c.globalAlpha*=1-2*f;
    wheel(c,0,-49,1,6*f);
    stroke(c,'M-42 -75L41 -22M-42 -22L41 -75',ink,5);
    c.setLineDash([2,4]);stroke(c,'M-42 -75L41 -22M-42 -22L41 -75','#facb80',3);
    c.restore()
   }
  }
  c.restore();
  blit(c,stamp(kind+'c',g=>rim(g,kind)));
  wheel(c,0,-120,.94,f*4.97);
  for(const d of [-1,1])lantern(c,d*(kind==='iron'?76:57),kind==='iron'?-59:-51,ready,t+d);
  if(f>0){
   c.globalAlpha*=f;
   c.save();c.scale(1,.24);glow(c,0,24,78,kind==='drain'?'#abc05388':'#fdac4688');c.restore();
   for(let i=0;i<12;i++){
    const a=(i*.61+t*.33)%1,x=31*sin(i*3.7+a*1.4);
    c.fillStyle=i%3?'#ffd377':'#f3dfb2';c.fillRect(x,-5-a*70,1.5,i%3?1.6:3)
   }
  }
  c.restore()
 }
 function plaque(c,x,y,text,k=1,maxWidth=167){
  if(c===ctx&&G.Q38Sang?.hoan(()=>plaque(c,x,y,text,k,maxWidth)))return;
  // Đang đánh sát cổng thì biển tên cổng lui lại, nhường chỗ cho người và quái.
  const vuong=c===ctx&&typeof mode==='string'&&mode==='play'&&enemies.some(e=>!e.dead&&dist(e,player)<220)&&(()=>{const p=pr(player.x,player.y,player.z||0);return Math.abs(p[0]-x)<120&&Math.abs(p[1]-60-y)<130})();
  if(vuong){c.save();c.globalAlpha*=.3;try{return plaque0(c,x,y,text,k,maxWidth)}finally{c.restore()}}
  return plaque0(c,x,y,text,k,maxWidth);
 }
 function plaque0(c,x,y,text,k=1,maxWidth=167){
  c.save();c.translate(x,y);c.scale(k,k);
  c.font='16px ButDe444, sans-serif';c.textBaseline='middle';c.textAlign='center';
  const w=min(maxWidth,c.measureText(text).width+30)*.5;
  c.scale(w/80,1);
  shape(c,'M-80 -7L-75 -12L77 -11L80 6L74 12L-77 11Z','#15120dec',1.6);
  stroke(c,'M-76 -6L-73 -10L74 -9M-73 9L72 10L77 5',brass,1.2);
  c.scale(80/w,1);
  pin(c,-w+7,0,1.8);pin(c,w-7,0,1.8);
  c.fillStyle=paper;c.fillText(text,0,1,w*2-24);c.restore()
 }
 let room,kindAt,unlock;
 function battle(t,quiet,rift=false){
  const {x,y}=EXIT,[u,v]=pr(x,y),final=q4Final(),down=Q4.spec?.down&&!final,ready=!!ldReady();
  const kind=rift?'rift':final?'port':down?'drain':'iron';
  const behind=o=>{
    if(!o||o.dead||o.got||depth(o.x,o.y)>depth(x,y))return false;
    const [a,b]=pr(o.x,o.y,o.z||0);
    return abs(a-u-8)<107&&b>v-160
  };
  const fade=behind(player)||behind(boss)||enemies.some(behind)||summons.some(behind)||
   crystals.some(behind)||specimens.some(behind)||heals.some(behind);
  if(room!==Q4.R||kindAt!==kind){room=Q4.R;kindAt=kind;unlock=ready?t-1:null}
  if(!ready)unlock=null;else if(unlock===null)unlock=t;
  const f=!ready?0:quiet?1:smooth((t-unlock)/.68);
  if(u<-140||v<-60||u>VW+140||v>VH+195)return;
  ctx.save();ctx.translate(u+8,v);
  if(fade)ctx.globalAlpha*=.19;
  ctx.save();ctx.scale(.91,.91);draw(ctx,kind,f,quiet?0:t);ctx.restore();
  // Keep the full inscription in frame as a narrow phone approaches.
  const dx=u>=0&&u<=VW?max(86-u-8,min(VW-86-u-8,0)):0;
  plaque(ctx,dx,-162,(final?'CỔNG THOÁT':down?'XUỐNG CỐNG B3':'ẢI '+(Q4.idx+2))+(ready?' · MỞ':' · KHÓA'));
  ctx.restore()
 }
 G.Q16Gates={draw,battle,plaque,wheel,paper:paperGate,paperReady};
})();

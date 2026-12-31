// Phố Khối · camera-space vistas, projected street materials and depth lighting.
// Static pavement generated once per room. No game RNG, path or hitbox changes.
(() => {
 'use strict';
 const G=globalThis;
 if(!G.Q4SG||typeof Q4==='undefined')return;
 const vista=i=>'assets/hem/district-'+i+'.webp?v=1402';
 const calm=()=>G.Q4J?.state?.reduce;
 const scene=()=>stage?1:['phao81','lo81'].includes(Q4.spec?.theme)?0:(Q4.spec?.theme==='mai81'||Q4.spec?.dem&&Q4.spec.chapter===2||Q4.spec?.theme==='kenh'||Q4.zone===3)?2:0;
 let floor=null,plan=null;
 Q4.onEnter.push(()=>{
  G.Q81Scenery?.vista?.(Q4.spec?.theme)||G.Q4SG.img(vista(scene()));
  floor=null; plan=null;
 });
 // A long lens for the far bank. The street itself keeps the original XYZ projection.
 function horizon(t){
  const R=Q4.R, i=scene(), still=calm(),pic=G.Q81Scenery?.vista?.(Q4.spec?.theme)||G.Q4SG.img(vista(i));
  if(!pic)return false;
  const port=VH>VW;
  const frontY=pr(ixCam,R.y0,0)[1];
  const cut=Math.round(clamp(frontY+20,port?VH*.21:126,VH*.67));
  const h=Math.max(cut,Math.round(VW*.23),port?300:180);
  const w=Math.round(h*(pic.naturalWidth||pic.width)/(pic.naturalHeight||pic.height));
  const shift=clamp((ixCam-R.x0)/(R.x1-R.x0),0,1);
  const fraction=i===2?.23+shift*.57:.25+.47*shift;
  const sx=Math.round((VW-w)*fraction),top=Math.min(0,Math.round((cut-h)*.76));
  ctx.save();
  ctx.fillStyle=['#0b171e','#06141c','#433546'][i];ctx.fillRect(0,0,VW,VH);
  ctx.drawImage(pic,sx,top,w,h);
  const dusk=ctx.createLinearGradient(0,0,0,top+h);
  dusk.addColorStop(0,i===1?'#03101b69':'#05091836');
  dusk.addColorStop(.8,'#05081200');dusk.addColorStop(1,['#0b171e','#06141c','#433546'][i]);
  ctx.fillStyle=dusk;ctx.fillRect(0,0,VW,top+h+1);
  if(i===2&&!still){
   // Moving specks in the sun, projected in the sky layer only.
   for(let n=0;n<5;n++){
    let x=(VW+70)-((t*12+n*18)%(VW+100)), y=h*.37+top+Math.sin(.4*t+n)*6+n*3;
    ctx.fillStyle='#533742be';ctx.fillRect(x,y,3,1);
    let flap=Math.round(Math.sin(7*t+n)*1.5);ctx.fillRect(x-2,y+flap,2,1);ctx.fillRect(x+3,y+flap,2,1);
   }
  }
  // Extend the dock, rather than the traversable floor, beyond the side rails.
  const l=R.x0,r=R.x1,b=R.y0,d=R.y1;
  const ink=['#0a161d','#081720','#342735'][i], edge=['#265163','#264960','#9f6850'][i];
  for(const x of [l-760,r]){
   ground(x,b,760,d-b+560,ink);
   for(let j=0;j<64;j++){
    const px=x+hash(j,40)*665, py=b+hash(j,16)*(d-b+330);
    if(!inView(px,py,85))continue;
    ground(px,py,6+hash(j,9)*70,1.5,(j%3?edge:'#eba865')+(i===2?'52':'30'));
   }
  }
  ground(l,d,r-l,650,ink);
  ctx.restore();
  // Keep the dense apartment layers on procedural neighborhood missions.
  if(!Q4.spec?.dem && i===0&&!G.Q81Scenery?.has?.(Q4.spec?.theme))q4Backdrop(t);
  return true;
 }
 function rail(){
  if(G.Q94Ward?.raised())return true;
  const R=Q4.R, i=scene(), y=R.y0, left=R.x0, W=R.x1-left;
  if(!Q4.spec?.dem&&i!==2&&!G.Q81Scenery?.has(Q4.spec?.theme))return false;
  const metal=i===2?'#453025':'#282822',edge=i===2?'#bb8750':'#7d7860';
  front(left,y,0,W,10,metal,'#100c0c');
  for(const z of [16,28]){
   front(left,y,z,W,4,metal,'#100d0c');front(left,y,z+3,W,1,edge);
  }
  for(let x=left;x<R.x1;x+=54){
   if(!inView(x,y,110))continue;
   const rise=35+Math.floor(x/54)%3*2;
   box3(x,y-4,0,6,5,rise,metal,'#100d0c',edge);
   front(x-1,y+1,rise-7,8,3,edge,'#0e0d0a');
   if(x+54<=R.x1){
    q4Wire([x+4,y+1,rise-4],[x+55,y+1,29],'#120f0d',12+(x%5));
    for(let k=0;k<4;k++)q4Line([x+9+k*4,y+2,2],[x+15+k*4,y+2,9],'#100d0bc9',1)
   }
   if(!i&&(x-left)%270===0){
    box3(x,y,4,5,5,146,'#202430','#10141c','#4b4651');
    front(x-17,y+5,121,41,5,'#262339','#100f17');
    for(let j=0;j<3;j++)q4Wire([x,y,127+j*8],[x+270,y,127+j*8],'#070f19',14+j*8);
   }
   if(i===1&&(x-left)%162===0){
    box3(x,y,0,12,6,114,'#223548','#101927','#547787');
    front(x-4,y+6,88,25,4,'#c7f3ff');
    const a=pr(x+8,y+6,90);light(a[0],a[1],35,'#7dceff9f');
   }
  }
  return true;
 }
 function pavement(R,idx){
  const w=R.x1-R.x0,h=R.y1-R.y0;
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');if(!g||typeof g.fillRect!=='function')return null;
  const city=idx===0, cellar=idx===1;
  let seed=1444+idx;
  function r(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const rect=(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(x|0,y|0,a|0,b|0)};
  const band=cellar?115:139,mid=h*.50;
  rect(0,0,w,h,['#1d2d3e','#122333','#714d50'][idx]);
  // The two aisles of the tunnel use square slabs. Outside, a road with brick kerbs.
  for(let y=0;y<h;y+=cellar?44:24){
   const walk=cellar||Math.abs(mid-y)>band;
   if(!walk)continue;
   const step=cellar?44:49;
   for(let x=(y%48?-22:0);x<w;x+=step){
    let tone=cellar?'#7aaaaf':city?'#a89b99':'#f1bb8b';
    rect(x,y,step-1,cellar?43:23,tone+Math.floor((cellar?12:28)+r()*22).toString(16).padStart(2,'0'));
    rect(x,y,step-2,1,'#f9d5b21c');
    if(r()<.27)rect(x+r()*20,y+6+r()*9,9+r()*8,2,'#0b121737');
   }
  }
  if(!cellar)for(let dir of [-1,1]){
   let y=mid+dir*band;
   rect(0,y-7,w,14,'#0a122489');
   rect(0,y-2,w,2,'#eed9b450');
   for(let x=0;x<w;x+=38)rect(x,y-6,36,5,x%190<76?'#cf67485e':'#a7afb260');
   for(let x=40;x<w;x+=232){
    rect(x,y+dir*12,49,17,'#0e1925b3');
    for(let a=1;a<49;a+=5)rect(x+a,y+dir*12,2,16,'#c8c2bc58');
   }
  }
  // Fine, broken lines across the direction of rain give each reflection a pixel edge.
  for(let k=0;k<10200;k++)rect(r()*w,r()*h,1+r()*6,1+r()*2,k%2?'#04051526':'#b3b6c412');
  for(let k=0;k<32;k++){
   let x=r()*w,y=r()*h;
   for(let a=0;a<18;a++){
    let width=12+Math.sin(Math.PI*a/18)*64*r();
    rect(x-width*.5+r()*14,y+a*2,width,2,a%5?'#0815283a':'#abd7d924');
   }
  }
  for(let x=39;x<w;x+=155){
   let y=120+r()*(h-240);
   for(let j=0;j<20;j++){const dx=2+r()*6;rect(x+j*4,y,dx,2,'#03051151');y+=r()*5-2}
  }
  return c;
 }
 function street(t){
  if(!Q4.spec?.dem)return false;
  const R=Q4.R,i=scene();
  if(plan!==Q4.spec){floor=pavement(R,i);plan=Q4.spec}
  if(!floor)return false;
  const p=pr(R.x0,R.y0);
  ctx.save();ctx.transform(IX*IZOOM,-IY*ID*IZOOM,IY*IZOOM,IX*ID*IZOOM,p[0],p[1]);
  ctx.drawImage(floor,0,0);ctx.restore();
  return true;
 }
 G.Q4Street={horizon,street,rail,scene,vista};
})();

// Light pools are drawn before danger markers. The source and its cone are
// drawn in the depth queue, so stepping past a lamp never hides a health bar.
(() => {
 'use strict';
 const S=globalThis.Q4Street;if(!S)return;
 const warm=['#ffc270','#88dcff','#ffdb8d'];
 const reduced=()=>!!(globalThis.Q4J?.state?.reduce||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.body?.classList.contains('ui57-still'));
 const touch=()=>typeof U4!=='undefined'&&U4.touch;
 // The six lamp colours and the shop/tunnel lights are constant across rooms.
 // Reusing their alpha masks avoids gradient construction on every frame.
 const masks=new Map();
 function spot(x,y,rx,ry,col){
  if(x+rx<0||x-rx>VW||y+ry<0||y-ry>VH)return;
  let source=masks.get(col);
  if(!source){
   source=document.createElement('canvas');source.width=source.height=128;
   const c=source.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);
   g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
   c.fillStyle=g;c.fillRect(0,0,128,128);masks.set(col,source);
  }
  const smooth=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;
  ctx.drawImage(source,x-rx,y-ry,2*rx,2*ry);ctx.imageSmoothingEnabled=smooth;
 }
 S.lights=function(t){
  const i=S.scene(), col=warm[i], R=Q4.R, isNight=i!==2;
  const moving=!reduced(),mobile=touch();
  if(!moving)t=0;
  ctx.save();ctx.imageSmoothingEnabled=true;
  for(const b of buildings){
   if(!inView(b.x,b.y,340))continue;
   const y=b.y+b.d;
   if(b.kind==='demLight'||b.kind==='lamp'){
    const x=b.x+(b.kind==='demLight'?35:0);
    const [u,v]=pr(x,y,0);
    spot(u,v,62,27,col+'30');spot(u,v,32,14,col+'40');
    if(b.kind==='demLight'){
     for(let n=0;n<10;n+=mobile?2:1){
      const w=hash(n,b.x)*8+2;
      const dy=5+2.4*n;
      const px=u+Math.sin(n*.33+t*.85)*1.2;
      ctx.fillStyle=col+(n%4?'24':'36');ctx.fillRect(px-w*.5,v+dy,w,.7);
     }
     const dx=player.x-x,dy=player.y-y,D=Math.hypot(dx,dy);
     if(D<156&&D>5&&player.ground){
      const o=pr(player.x,player.y),tail=pr(player.x+dx*.48,player.y+dy*.48);
      ctx.save();ctx.translate(...o);ctx.rotate(Math.atan2(tail[1]-o[1],tail[0]-o[0]));
      const len=clamp(D*.44,10,54);ctx.fillStyle='rgba(5,10,18,'+(.54-D*.0033)+')';
      ctx.beginPath();ctx.ellipse(len*.64,0,len*.72,8,0,0,6.29);ctx.fill();ctx.restore();
     }
    }
   }else if(b.solid!==false&&b.w>36&&b.h>28){
    let x=b.x,w=b.w;
    const reach=clamp(b.h*(isNight?.33:.75),12,R.y1-y+8);
    const dx=isNight?-reach*.34:reach*.68;
    poly([[x,y,0],[x+w,y,0],[x+w+dx,y+reach,0],[x+dx,y+reach,0]],i===2?'#421f475a':'#01051943');
    if(b.shop){
     let a=pr(x+w*.52,y,1);
     spot(...a,48,25,'#ffa55024');
    }
   }
  }
  if(Q4.spec?.dem&&i===1){
   // Shafts from a broken grille above the waterway.
   for(let k=0;k<7;k++){
    let x=R.x0+54+k*153;
    if(!inView(x,316,240))continue;
    poly([[x,193,0],[x+49,193,0],[x+132,536,0],[x+42,536,0]],'#82d4ff0e');
    let q=pr(x+55,346,0);spot(...q,115,96,'#5cbaff23');
   }
  }
  ctx.restore();
 };
 S.cone=function(b,t){
  const i=S.scene(), col=warm[i],base=pr(b.x+35,b.y+4),top=pr(b.x+35,b.y+4,i===0?71:99);
  const g=ctx.createLinearGradient(0,top[1],0,base[1]);
  g.addColorStop(0,col+'32');g.addColorStop(.45,col+'12');g.addColorStop(1,col+'00');
  ctx.save();ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(top[0]-6,top[1]);ctx.lineTo(top[0]+6,top[1]);
  ctx.ellipse(...base,25,9,0,0,Math.PI);ctx.closePath();ctx.fill();
  ctx.fillStyle=col+'a8';
  if(!reduced())for(let k=0;k<(touch()?6:12);k++){
   const f=(hash(k,b.x)+t*.21)%1;
   ctx.fillRect(top[0]+(hash(k,b.y)-.5)*(10+78*f)+Math.sin(k+t)*3,top[1]+f*(base[1]-top[1]),1.5,1.5);
  }
  ctx.restore();
 };
 // Stable drop coordinates persist when switching from touch to a keyboard.
 const drops=Array.from({length:110},(_,j)=>[hash(j,33),hash(j,52),.84+hash(j,13)*.41]);
 S.weather=function(t){
  if(!ldAccepted||!Q4.spec)return;
  const i=S.scene(), port=VH>VW;
  ctx.save();
  if(i===2&&!globalThis.Q73Quay?.grade){
   const ray=ctx.createLinearGradient(0,0,VW*.58,VH*.63);
   ray.addColorStop(0,'#ffb46f59');ray.addColorStop(1,'#ffb46f00');
   ctx.fillStyle=ray;ctx.fillRect(0,0,VW,VH);
  }
  if(!reduced()&&Q4.spec?.theme!=='lo81'){
   ctx.fillStyle=['#b5dbef54','#abe3ed65','#ffe1a3bc'][i];
   const n=i===0?(touch()?(port?44:68):port?60:110):touch()?20:32;
   const vx=i===0?-48:12,vy=i===0?240:i===1?41:-14;
   for(let j=0;j<n;j++){
    const [a,b,f]=drops[j];
    const x=((VW*a+vx*t*f-ixCam*.21)%VW+VW)%VW;
    const y=((VH*b+vy*t*f-iyCam*.15)%VH+VH)%VH;
    ctx.fillRect(x|0,y|0,i===0?1:2,i===0?6:2);
   }
  }
  // Out-of-focus wire at the lip of the quay. Keep the interaction area open.
  if(Q4.spec.dem&&i!==1){
   const q=pr(ixCam,Q4.R.y1,0);
   if(q[1]<VH+160&&q[1]>VH*.57){
    const from=q[1]+90;
    for(let n=0;n<3;n++){
     ctx.beginPath();ctx.strokeStyle='#080f18ce';ctx.lineWidth=n===0?5:2;
     ctx.moveTo(-40,from+n*18);ctx.quadraticCurveTo(VW*.51,from+75+n*52,VW+42,from-VW*.09+n*13);ctx.stroke();
    }
   }
  }
  ctx.restore();
 };
})();

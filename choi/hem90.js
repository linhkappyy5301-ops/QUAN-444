// Quận 444 • Sau cơn mưa. World units, same orthographic basis as pr().
// A mesh is flattened once per lot, never per frame. Gameplay owns the lot.
(()=>{
 'use strict';
 const G=globalThis,src='assets/ngo90.webp',A=IX*IZOOM,B=IY*IZOOM,C=IZ*IZOOM;
 const art=()=>G.Q4SG?.img(src),live=()=>player&&Q4.spec&&!G.Q444StreetHub?.active&&(ldAccepted||G.Q59Tap?.active);
 const still=()=>G.Q4J?.state?.reduce||media?.matches,media=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
 const r=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const pts=(g,ps,col,stroke=0)=>{g.beginPath();for(const p of ps)g.lineTo(...p);
  if(stroke){g.lineWidth=stroke;g.strokeStyle=col;g.stroke()}else{g.closePath();g.fillStyle=col;g.fill()}};
 function grad(g,w,h,top,bot){let l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,top);l.addColorStop(1,bot);r(g,0,0,w,h,l)}
 const lamps=new Map();
 function glow(g,x,y,w,h,c,a=1){
  let n=lamps.get(c);
  if(!n){
   n=canvas(160,160);const pen=n.getContext('2d'),k=pen.createRadialGradient(80,80,0,80,80,80);
   for(const [i,m] of [[0,'ff'],[.16,'bf'],[.49,'52'],[.77,'10'],[1,'00']])k.addColorStop(i,c+m);
   r(pen,0,0,160,160,k);lamps.set(c,n);
  }
  let q=g.globalAlpha;g.globalAlpha*=a;g.drawImage(n,x-w,y-h,w*2,h*2);g.globalAlpha=q;
 }
 // Strict UV insets avoid bleeding across the 3 × 3 material sheet.
 const tiles=[];
 function tile(k){
  if(tiles[k])return tiles[k];
  const im=art();if(!im)return null;
  const w=im.naturalWidth/3,h=im.naturalHeight/3,n=canvas(272,272),g=n.getContext('2d');
  g.imageSmoothingQuality='high';
  g.drawImage(im,w*(k%3)+4,h*Math.floor(k/3)+4,w-8,h-8,0,0,n.width,n.height);
  return tiles[k]=n;
 }
 function repeat(g,id,x,y,w,h,size,a){
  const im=tile(id);if(!im||w<=0||h<=0)return;
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.globalAlpha*=a;
  for(let j=0;j*size<h;j++)for(let i=0;i*size<w;i++){
   g.save();g.translate(x+(i+i%2)*size,y+(j+j%2)*size);
   g.scale(i%2?-1:1,j%2?-1:1);g.drawImage(im,0,0,size+.7,size+.7);g.restore()
  }g.restore()
 }
 function floor(g,w,h,id){
  if(!live()||!art()||G.Q81Atlas?.maps[id])return;
  const market=['cho','bat','kho'].includes(id),port=['kho','bat','cau'].includes(id);
  const y=h/2-121;
  g.save();
  repeat(g,6,0,0,w,h,217,.75);
  if(!stage){
   repeat(g,port?7:market?6:8,0,y,w,242,port?182:market?281:238,port?.81:.9);
   for(const s of [-1,1]){
    const v=h/2+128*s;
    r(g,0,v-8,w,16,'#080c13c0');
    for(let x=0;x<w;x+=44){
     const warm=hash(x,s)>.77;
     r(g,x,v-6,43,10,warm?'#8d563b':'#525354');r(g,x,v-6,43,2,warm?'#c98e5f':'#b6b59d88');
     r(g,x,v+3,43,4,'#221c26');
     if(port)for(let n=0;n<2;n++)r(g,x+8+n*27,v-3,2,3,'#120c12');
    }
   }
  }
  r(g,0,0,w,h,stage?'#071a29a8':port?'#32182954':market?'#28112266':'#06162a68');
  if(!stage&&!port&&!market){
   for(let x=4;x<w;x+=132){
    for(let j=0;j<2;j++)r(g,x,h/2+j*6,72,2.3,'#d5ad6452');
    for(let m=0;m<20;m++)r(g,x+hash(x,m)*65,h/2+hash(m,x)*8,6,2,'#14192699')
   }
  }
  // Fallen petals, fragments and moss gather at kerbs, never in long rows.
  for(let n=0;n<95;n++){
   let x=hash(n,82)*w,v=hash(n,81)>.5?h-14:9;
   if(n%3)v=h/2+(n%2?-1:1)*139;
   glow(g,x,v,48,18,'#080c14',.45);
   for(let j=0;j<9;j++)r(g,x+hash(n*10+j,12)*33-17,v+hash(j,n)*16-8,2+hash(n,j)*4,1.7,
    (stage?['#82b7a455','#19252288','#97fbd225']:['#ffb4748c','#a8483785','#88814488','#15160daa'])[j%3])
  }
  g.restore()
 }
 function ink(g,R,at){
  if(!live()||!art())return;
  let w=R.x1-R.x0,h=R.y1-R.y0;
  const id=Q4.spec.theme,market=['cho','bat','lan88','cho81'].includes(id),cold=stage||id==='da88'||id==='lanh';
  g.save();g.transform(A,-B*ID,B,A*ID,...at(0,0));g.beginPath();g.rect(0,0,w,h);g.clip();
  const l=g.createLinearGradient(0,0,0,h);
  for(const [v,a] of [[0,'c2'],[.21,'12'],[.4,'00'],[.72,'00'],[1,'91']])l.addColorStop(v,'#060d19'+a);
  r(g,0,0,w,h,l);
  for(const b of buildings){
   if(!b.w||!b.d||!b.h||b.solid===false||b.lw||b.sgActor)continue;
   const x=b.x-R.x0,y=b.y-R.y0+b.d,sh=Math.min(114,(G.Q4KHOI?.visualHeight(b)||b.h)*.51);
   const d=x>w*.7?-sh*.53:sh*.53;
   pts(g,[[x,y-b.d],[x+b.w,y-b.d],[x+b.w+d,y-b.d+sh],[x+b.w+d,y+sh],[x+d,y+sh],[x,y]],'#02051362');
   glow(g,x+b.w/2,y+4,b.w*.9+10,38,'#010410',.83);
  }
  const tones=cold?['#33c5c6','#a78cf2']:market?['#ff923a','#e84022']:['#ffb456','#429d96'];
  g.globalCompositeOperation='lighter';
  for(let x=31,j=0;x<w;x+=202,j++){
   const c=tones[j%2];
   glow(g,x,45,154,204,c,.30);glow(g,x,12,65,139,c,.34);
   for(let i=0;i<38;i++)r(g,x+hash(i,x)*28-18,hash(x,i)*115,2+hash(i,j)*16,1.6,c+'40');
  }
  for(let x=68;x<w;x+=252)glow(g,x,h,88,112,tones[0],.2);
  g.restore()
 }
 // Each parallelogram carries the basis vectors of the corresponding plane.
 // In particular the roof slopes and the return wall are not screen rectangles.
 function mesh(g,origin){
  const v=(x,y,z)=>[origin[0]+x*A+y*B,origin[1]+(y*A-x*B)*ID-z*C];
  function panel(p,u,d,draw){
   const [x,y]=v(...p),[a,b]=v(...u),[c,e]=v(...d);
   const w=Math.hypot(...u.map((r,i)=>r-p[i])),h=Math.hypot(...d.map((r,i)=>r-p[i]));
   if(!w||!h)return;
   g.save();g.transform((a-x)/w,(b-y)/w,(c-x)/h,(e-y)/h,x,y);
   if(typeof draw==='string')r(g,-.32,-.32,w+.64,h+.64,draw);else draw(g,w,h);
   g.restore()
  }
  function block(x,y,z,w,d,h,c,f,t){
   panel([x,y,z+h],[x,y+d,z+h],[x,y,z],c);
   panel([x,y+d,z+h],[x+w,y+d,z+h],[x,y+d,z],f);
   panel([x,y,z+h],[x+w,y,z+h],[x,y+d,z+h],t);
  }
  return {v,panel,block};
 }
 function clad(k,a,b){
  return (g,w,h)=>{
   g.drawImage(tile(k),-.4,-.4,w+.8,h+.8);grad(g,w,h,a,b);
  }
 }
 const black='#0a0d16',bronze='#524035',rust='#9f5837',edge='#d59a5c';
 function house(b,far=false){
  const {w,d,h,kind}=b,salt=Math.floor(b.x+b.y),metal=['warehouse','pump','stall','cabinet','container','shed'].includes(kind);
  const tall=h>195,sign=b.ho?.sign||b.sign||({pump:'BƠM B3',cabinet:'CAO THẾ',com:'CƠM TẤM CÔ TƯ',photo:'ẢNH MÀU',pawn:'CẦM ĐỒ',chungcu:'CHUNG CƯ 444',warehouse:'KHO VẬN',hall:'CHỢ ĐÊM',stall:'HÀNG XÉN'})[kind];
  const tin=metal||salt%4===1,flat=kind==='container'||kind==='cabinet'||kind==='pump';
  const peak=flat?0:Math.min(43,d*.29);
  const left=16,top=Math.ceil((h+peak)*C+w*B*ID+25),width=Math.ceil(A*w+B*d+48),height=Math.ceil(top+d*A*ID+24);
  const k=far?.85:1.45,n=canvas(width*k,height*k),g=n.getContext('2d');g.scale(k,k);
  const {block,panel,v}=mesh(g,[left,top]);
  const wood=clad(5,'#12222e63','#141522ac'),side=clad(metal?4:5,'#0e1523b0','#020711ec');
  block(0,0,0,w,d,h,side,wood,'#221d1c');
  for(let a=3;a<d;a+=44)block(-2,a,0,3,4,h,black,'#684433','#957860');
  for(let a=0;a<h;a+=106)block(-3,1,a,5,d,4,black,bronze,'#68625b');
  const base=tall?Math.min(122,h*.45):h;
  const units=kind==='hall'||kind==='chungcu'||kind==='warehouse'?2:1;
  for(let j=0;j<units;j++){
   const x=3+w*j/units,u=w/units-6;
   const id=metal||kind==='pawn'||kind==='shut'||kind==='house'&&salt%3===0?2:kind==='house'&&salt%4===2?1:0;
   panel([x,d+1,base],[x+u,d+1,base],[x,d+1,2],clad(id,'#120f1d65','#061c3428'));
   if(id===2){
    for(let i=0;i<=2;i++)block(x+i*(u-4)/2,d+1,0,4,3,base,black,'#3b3937','#9b7550');
    if(kind==='container')for(const t of [.12,.4,.6,.88])block(x+u*t,d+4,5,3,3,base-11,black,'#a08264',edge);
   }
   if(tall){
    const levels=h>325?2:1,step=(h-base)/levels;
    for(let a=0;a<levels;a++){
     const z=base+step*a;
     panel([x,d,z+step],[x+u,d,z+step],[x,d,z],clad(1,'#07121c56',a%2?'#1d222285':'#0e101c24'));
     block(x-2,d,z,u+4,13,5,black,bronze,'#997554');
     for(let f=0;f<=u;f+=12)block(x+f,d+11,z,1.5,2,24,black,'#17161a',bronze);
     block(x-1,d+11,z+23,u+3,2,3,black,bronze,edge);
    }
   }
  }
  block(-1,d,0,w+2,5,5,black,'#262427','#ac764b');
  if(!flat){
   for(const end of [0,d-1])block(-3,end,0,6,5,h,black,bronze,rust);
   const pk=h+peak;
   pts(g,[v(-1,-1,h),v(-1,d/2,pk),v(-1,d+1,h)],'#171720');
   panel([-6,-7,h], [w+6,-7,h],[-6,d/2,pk],clad(tin?4:3,'#0b1928c0','#09121d83'));
   panel([-6,d/2,pk],[w+6,d/2,pk],[-6,d+8,h],clad(tin?4:3,'#21122666','#1212229c'));
   for(const x of [-6,w+5])pts(g,[v(x,-8,h+1),v(x,d/2,pk+2),v(x,d+9,h+1)],x<0?bronze:rust,3);
   block(-7,d*.5-3,pk-1,w+14,7,5,black,tin?bronze:rust,tin?'#a98664':'#e89953');
   block(-6,d+7,h-5,w+12,5,6,black,black,bronze);
   if(!metal){
    // Separate sloping canvas sunshade and scalloped valance.
    const z=base-4;
    panel([0,d+2,z],[w,d+2,z],[0,d+21,z-9],(c,w,h)=>{
     r(c,0,0,w,h,'#152e2c');for(let a=0;a<w;a+=10)r(c,a,0,5,h,salt%2?'#923426':'#b38755');
     grad(c,w,h,'#100e15aa','#16151d14')
    });
    block(-1,d+19,z-14,w+2,4,6,black,'#411d19','#d59248');
    for(const x of [9,w-10]){
     const p=v(x,d+19,z-23);
     g.fillStyle='#c43d22';g.beginPath();g.ellipse(p[0],p[1],5,8,0,0,Math.PI*2);g.fill();
     r(g,p[0]-2,p[1]-6,4,11,'#ffc255');r(g,p[0],p[1]+8,1,5,edge);
     glow(g,...p,30,32,'#ff7320',.53);r(g,p[0]-1,p[1]-2,2,5,'#fff5b2')
    }
   }
  }else{
   panel([0,0,h],[w,0,h],[0,d,h],clad(4,'#14192b78','#20172ca3'));
   if(kind==='pump'||kind==='cabinet'){
    for(const f of [.22,.67]){
     block(f*w,5,h,w*.18,d*.44,12,black,bronze,'#754735');
     for(let a=2;a<w*.18;a+=4)block(f*w+a,6,h+12,2,d*.4,1,black,black,'#241c1b')
    }
   }
  }
  if(sign&&!far){
   const text=String(sign),sw=Math.min(w-6,Math.max(73,text.length*9.6+18)),x=(w-sw)*.5;
   const z=flat?h*.59:base-29;
   panel([x,d+(flat?6:22),z+19],[x+sw,d+(flat?6:22),z+19],[x,d+(flat?6:22),z],(c,w,h)=>{
    r(c,-2,-2,w+4,h+4,black);r(c,0,0,w,h,'#bc9565');r(c,1,1,w-2,h-2,metal?'#142129':'#491e18');
    c.textAlign='center';c.textBaseline='middle';c.font='bold 12px sans-serif';c.fillStyle='#ffe2ac';c.fillText(text,w/2,h/2+.7,w-5)
   })
  }
  if(far){g.globalCompositeOperation='source-atop';r(g,0,0,width,height,'#09213555')}
  return {n,left,top,width,height};
 }
 const cache=new WeakMap();
 const kinds=['house','chungcu','pawn','photo','warehouse','container','hall','stall','pump','cabinet'];
 function lot(b,t){
  if(!live()||!art()||!kinds.includes(b.kind)||G.Q81Scenery?.has(Q4.spec.theme)&&b.kind!=='house')return false;
  let m=cache.get(b);
  if(!m){
   m=house({...b,h:G.Q4KHOI?.visualHeight(b)||b.h});cache.set(b,m);
  }
  const [x,y]=pr(b.x,b.y),left=x-m.left,top=y-m.top;
  const hidden=G.Q802Quay?.occludes(b),fade=hidden?.13:q4Fade({...b,h:G.Q4KHOI.visualHeight(b)})?.38:1;
  ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=fade;
  ctx.drawImage(m.n,left,top,m.width,m.height);
  ctx.restore();return true;
 }
 art();
 G.Q90Block=Object.freeze({mesh,house,tile,clad,art,floor,ink,repeat,lot,glow,pts,live,still,canvas});
})();

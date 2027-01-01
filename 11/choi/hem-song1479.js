// Hẻm sống · chuyện nhỏ bên đường Quận 4: chim sẻ nhặt gạo, thau ốc, chồng ghế nhựa,
// vũng nước triều, diều giấy báo, xe kẹo kéo. Chạm vào thì có phản ứng, rồi thôi.
// Không thưởng, không lưu, không chữ, không tiếng. Tư liệu: docs/QUAN-4-TU-LIEU.md
(()=>{
 'use strict';
 const G=globalThis,S=G.QStreet99;
 if(!S||G.QHem1479)return;
 const {sin,cos,PI,min,max,abs,hypot,floor}=Math,TAU=PI*2;
 const clamp=(v,a=0,b=1)=>max(a,min(b,v)),ease=u=>(u=clamp(u),u*u*(3-2*u)),hump=u=>sin(PI*clamp(u));
 const INK='#150d08',PX=2.4,parts=new Map();
 let draws=0,c=null,hits=[],W=1,H=1,key='',live=[],now=0,still=false;

 // ---- Mực: viền dày không đều, mảng tối dồn về phải dưới, gạch bóng thuôn đầu.
 function ink(g,d,fill,o={}){
  const p=typeof d==='string'?new Path2D(d):d,w=o.w??3.6;
  g.lineJoin=g.lineCap='round';g.strokeStyle=INK;
  g.lineWidth=w;g.stroke(p);
  g.save();g.translate(.7,.8);g.lineWidth=w*.8;g.stroke(p);g.restore();
  g.fillStyle=fill;g.fill(p);
  g.save();g.clip(p);
  g.save();g.translate(-2,-2.2);g.lineWidth=o.sw??6;g.strokeStyle=o.shade||'#1d0f0a66';g.stroke(p);g.restore();
  if(o.hi!==0){g.save();g.translate(1.3,1.4);g.lineWidth=1.3;g.strokeStyle=o.hi||'#ffe3a688';g.stroke(p);g.restore()}
  if(o.hatch)for(const [x,y,len,a,n,gap] of o.hatch)for(let i=0;i<n;i++){
   const k=len*(.66+.34*abs(sin(i*2.3+x)));
   g.save();g.translate(x+i*gap,y+sin(i*3.1)*1.2);g.rotate(a);g.fillStyle='#150d0899';
   g.beginPath();g.moveTo(0,-.75);g.lineTo(k,0);g.lineTo(0,.75);g.fill();g.restore();
  }
  g.restore();
 }
 const cut=(g,d,col,w)=>{g.lineJoin=g.lineCap='round';g.lineWidth=w;g.strokeStyle=col;g.stroke(new Path2D(d))};
 const el=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${a*2} 0a${a} ${b} 0 1 0 ${-a*2} 0Z`;
 // Một mảnh vẽ đúng một lần; gốc (ox,oy) là khớp xoay.
 function part(id,w,h,ox,oy,paint){
  let p=parts.get(id);
  if(!p){
   const im=document.createElement('canvas');im.width=Math.ceil(w*PX);im.height=Math.ceil(h*PX);
   const g=im.getContext('2d');g.setTransform(PX,0,0,PX,ox*PX,oy*PX);paint(g);
   parts.set(id,p={im,w:im.width/PX,h:im.height/PX,ox,oy});
  }
  return p;
 }
 function put(p,x,y,r=0,sx=1,sy=sx,a=1){
  c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy);if(a<1)c.globalAlpha*=a;
  c.drawImage(p.im,-p.ox,-p.oy,p.w,p.h);c.restore();draws++;
 }
 const blot=(x,y,w,h=w*.22)=>put(part('bong',64,16,32,8,g=>{
  g.scale(1,.25);const a=g.createRadialGradient(0,0,3,0,0,31);a.addColorStop(0,'#070402d0');a.addColorStop(.6,'#07040290');a.addColorStop(1,'#07040200');
  g.fillStyle=a;g.fillRect(-32,-32,64,64);
 }),x,y,0,w/32,h/8);
 const drop=()=>part('giot',9,12,4.5,7,g=>ink(g,'M0 -5C2 -1 3 0 3 2a3 3 0 0 1-6 0C-3 0-2-1 0-5Z','#8fc9bb',{w:1.9,sw:2}));
 const splash=(u,x,y,n,r,up)=>{if(u<=0||u>=1)return;for(let i=0;i<n;i++){
  const a=(i+.5)/n*PI,f=1+.35*sin(i*5.1);put(drop(),x+cos(a)*r*f*u,y-up*f*sin(PI*min(1,u*1.05))*(.55+.45*sin(a)),0,.95-.4*u);
 }};

 // ---- 1. Thau ốc: động vào là rụt hết, rồi từng con thò mắt ra dò.
 const shells=['#b5532b','#d09a4c','#5f7d66'];
 const shell=i=>part('voc'+i,34,30,17,22,g=>{
  ink(g,'M-13 3C-16-9-7-19 4-17C14-15 16-4 11 2C8 6-9 7-13 3Z',shells[i],{w:3.2,sw:6,hatch:[[-8,-2,9,1.1,5,3.4]]});
  cut(g,'M10 0C13-8 7-14 0-12.500C-7-11-8-2-2-.6C3 .6 6-4 2-7C0-8.400-3-7-2-5',INK,1.9);
  cut(g,'M-10-3C-10-10-5-14 0-14.500','#ffe2a5aa',1.3);
 });
 const snail=()=>part('than',26,26,6,20,g=>{
  cut(g,'M9-3C10-9 9-12 8-15M12-3C14-8 15-10 16-13',INK,3.8);cut(g,'M9-3C10-9 9-12 8-15M12-3C14-8 15-10 16-13','#d8b070',1.6);
  ink(g,'M-4 3C0-4 6-6 12-5C16-4 16 1 13 3Z','#d8b070',{w:2.8,sw:3});
  for(const [x,y] of [[8,-15.5],[16.3,-13.5]]){g.fillStyle=INK;g.beginPath();g.arc(x,y,2.7,0,TAU);g.fill();g.fillStyle='#fff0c5';g.beginPath();g.arc(x+.3,y-.3,1.5,0,TAU);g.fill();g.fillStyle=INK;g.fillRect(x+.3,y-.7,1.1,1.3)}
 });
 const basinBack=()=>part('thau1',96,38,48,20,g=>{
  ink(g,el(0,0,41,11),'#3d4a42',{w:4.4,shade:'#0d141299'});
  const q=[[-29,1,0],[-17,-3,1],[-4,-4,2],[10,-3,0],[23,-2,1],[31,2,2],[-22,4,2],[-9,3,0],[4,3,1],[17,4,2]];
  for(const [x,y,i] of q){g.save();g.translate(x,y);g.scale(.62,.55);const s=shell(i);g.drawImage(s.im,-s.ox,-s.oy,s.w,s.h);g.restore()}
 });
 const basinFront=()=>part('thau2',96,52,48,8,g=>{
  ink(g,'M-41 0C-38 20-33 27-25 29C-9 33 11 33 26 29C34 26 39 18 41 0C30 9 14 11.500 0 11.500C-15 11.500-31 9-41 0Z','#71857a',{w:4.4,sw:12,shade:'#2b332c99',hatch:[[-30,14,12,1.35,6,3.6],[14,17,12,1.5,7,3.3]]});
  cut(g,'M-41 1C-31 10-15 12.500 0 12.500C14 12.500 30 10 41 1',INK,5);cut(g,'M-40.500 .5C-31 9.300-15 11.800 0 11.800C14 11.800 30 9.300 40.500 .5','#c3502c',2.4);
  cut(g,'M-32 17C-18 24 14 25 30 18','#2b332c99',1.5);
  cut(g,'M-30 11L-27 21M-24 14L-22 20','#f4e9c6aa',1.8);
  ink(g,'M-31 30L31 30L34 39L-35 39Z','#7a4a28',{w:3.6,hatch:[[-26,35,13,0,5,12]]});
 });
 function oc(e,u,t){
  const on=u>=0,hop=on?hump(u/.12):0,shy=e.shy;
  blot(0,1,45);
  c.save();c.translate(0,-hop*7);c.scale(1+hop*.03,1-hop*.05);
  put(basinBack(),0,-38);
  const S3=[[-25,-43,-1,0,.9],[3,-47,1,1,1],[27,-42,1,2,.86]];
  S3.forEach(([x,y,d,i,k],n)=>{
   const back=.34+n*.15;let out=on?(u<.07?1-u/.07:ease((u-back)/.13)):1;
   out=min(out,1-shy);
   const look=on&&u>back+.1?sin((u-back)*26)*.13:sin(t*.8+n*2.1)*.07;
   if(out>.02)put(snail(),x+d*(2+7*out),y+1,look*d,d*k*(.5+.5*out),k*(.35+.65*out));
   put(shell(i),x,y+3-(on?hump((u-.03*n)/.13)*9:0),on?sin(u*40+n)*.22*(1-clamp(u*5)):0,d*-k,k);
  });
  put(basinFront(),0,-38);c.restore();
  if(on)splash(u/.28,0,-44,7,44,34);
 }

 // ---- 2. Chồng ghế nhựa: nảy rời từng cái, cái trên cùng lộn một vòng rồi đáp lại.
 const stools=['#b8321f','#22707a','#c98a2b'];
 const stool=i=>part('ghe'+i,58,50,29,42,g=>{
  const f=stools[i],o={w:3.5,sw:7};
  ink(g,'M-16-27L-10-27L-12-2L-19-2ZM10-27L16-27L20-2L13-2Z','#3a1d12',{w:3,hi:0});
  ink(g,'M-20-31L20-31L25 4L17 4L12-19Q0-25-12-19L-17 4L-25 4Z',f,{...o,hatch:[[-20,-13,13,1.66,2,3.2],[14,-20,20,1.42,3,2.8]]});
  ink(g,'M-22-35Q0-40 22-35L23-29Q0-25-23-29Z',f,{w:3.5,sw:4,hi:'#ffe6b2bb'});
  cut(g,'M-4-34L4-34',INK,2.6);cut(g,'M-11-16Q0-21 11-16','#150d0888',1.5);
  cut(g,'M-20-10L-21-1','#ffe3a699',1.5);
 });
 function ghe(e,u,t){
  blot(4,1,37);blot(39,4,22);
  put(stool(1),38,3,e.shy*.05*sin(t*18),.86);
  const on=u>=0,n=5;
  for(let i=0;i<n;i++){
   const top=i===n-1,f=on?hump((u-.02*(n-i))/(top?.5:.32)):0,sway=on?sin(u*22+i*.5)*.045*i*(1-clamp(u)):sin(t*1.1)*.004*i;
   put(stool([0,1,0,2,0][i]),sway*34,-i*9-f*(top?58:i*8),top&&on?ease((u-.02)/.46)*TAU+sway:sway,1);
  }
 }

 // ---- 3. Chim sẻ: tới gần thì bay dạt, chạm thì nhảy đổi chỗ.
 const bird=()=>part('se',36,30,16,24,g=>{
  cut(g,'M-1-3L-2 3M3-3L4 3',INK,1.8);
  ink(g,'M-15-9L-7-13L-6-8L-14-5Z','#4a2b1a',{w:2.4,sw:2});
  ink(g,'M-9-9C-8-16 0-18 5-17C7-21 14-20 14-15C14-5 7-1 0-1C-6-1-9-4-9-9Z','#c69b66',{w:2.8,sw:5});
  ink(g,'M5-17.500C7-21 13-20.500 13.500-16C10-15 7-15 5-17.500Z','#8d3f20',{w:1.6,sw:2});
  ink(g,'M13.500-16L18.500-13.500L13.500-12.500Z','#4b4035',{w:1.8,sw:1});
  g.fillStyle=INK;g.beginPath();g.arc(10.4,-14.6,1.5,0,TAU);g.fill();g.fillRect(7.5,-12,3.5,3);
 });
 const fold=()=>part('canh1',24,16,18,6,g=>ink(g,'M2-3C-2-6-9-4-15 3C-8 6 0 5 3 1Z','#7a4325',{w:2.4,sw:3,hatch:[[-10,2,7,-.3,3,4]]}));
 const wing=()=>part('canh2',26,34,13,30,g=>{ink(g,'M-4 0C-11-9-11-20-5-27C0-22 7-12 6 0Z','#7a4325',{w:2.5,sw:4});cut(g,'M-4-5L-6-19M1-4L-1-15','#e2b47b99',1.4)});
 const rice=()=>part('gao',92,22,46,11,g=>{for(let i=0;i<30;i++){const x=40*sin(i*2.4)*Math.sqrt((i+1)/30),y=9*cos(i*2.4)*Math.sqrt((i+1)/30);g.save();g.translate(x,y);g.rotate(i);g.fillStyle=INK;g.fillRect(-1.9,-1.2,4.2,2.6);g.fillStyle='#f4e5bb';g.fillRect(-1.4,-.7,2.9,1.3);g.restore()}});
 const nest=[[-34,-3],[-13,7],[9,-6],[29,5],[44,-4]];
 function chim(e,u,t){
  put(rice(),4,0);
  const away=e.shy;
  nest.map((p,i)=>[p,i]).sort((a,b)=>a[0][1]-b[0][1]).forEach(([p,i])=>{
   const q=nest[(i+2)%5],v=u>=0?clamp((u-i*.03)/.5):0,lift=hump(v)*(34+i*7);
   // Hạ cánh ở chỗ mới, rồi nhảy từng bước về chỗ cũ trong phần cuối.
   const mixv=u<0?0:u<.7?ease(v):1-ease((u-.72)/.26),walkHop=u>.72?abs(sin(u*60+i))*3:0;
   const fl=ease((away*1.5-i*.1)),dir=(i%2?-1:1)*(u>=0&&u<.7?sign(q[0]-p[0]):1);
   const x=p[0]+(q[0]-p[0])*mixv+fl*(i%2?-1:1)*(90+i*26),y=p[1]+(q[1]-p[1])*mixv-lift-walkHop-fl*(210+i*34);
   if(fl>.98)return;
   const air=lift>1.5||fl>.01,ph=t*1.3+i*1.7,peck=air||still?0:max(0,sin(ph*2.2))*max(0,sin(ph*.63))*1.0;
   const hop=air||still?0:max(0,sin(ph*.9)-.93)*40;
   if(!air)blot(x,y+1,11,2.5);
   const a=fl>.7?1-(fl-.7)/.28:1,d=air&&fl>.01?(i%2?-1:1):dir;
   c.save();c.translate(x,y-hop);c.scale(d*.92,.92);if(a<1)c.globalAlpha*=clamp(a);
   if(air){const f=sin(t*34+i);put(wing(),-1,-13,-.35,1,f*.9);put(bird(),0,0,-.18);put(wing(),1,-12,-.12,1,f)}
   else{put(bird(),0,0,peck*.62);put(fold(),2-peck*2,-9+peck*1.5,peck*.62)}
   c.restore();
  });
 }
 const sign=x=>x<0?-1:1;

 // ---- 4. Vũng triều: rằm và mùng một nước lên cao hơn. Chạm thì cá lia thia phóng qua.
 // Tuổi trăng tính từ ngày máy, chỉ để vẽ vũng nước to hay nhỏ.
 const moon=(d=Date.now())=>((d/864e5-10962.76)%29.530588+29.530588)%29.530588;
 const tide=d=>{const a=moon(d),q=min(a,abs(a-14.765),29.53-a);return 1-.34*ease((q-1)/5)};
 const water=()=>part('vung',200,60,100,30,g=>{
  const d='M-88 2C-80-9-61-8-47-15C-28-23-6-16 12-19C35-24 51-14 66-12C85-9 92 1 78 8C66 15 48 12 33 18C12 24-9 17-28 19C-51 22-61 13-74 11C-85 9-92 6-88 2Z';
  const wet=g.createRadialGradient(0,0,6,0,0,92);wet.addColorStop(0,'#1d4a4be8');wet.addColorStop(.7,'#12302fe0');wet.addColorStop(1,'#0c1c1bd0');
  cut(g,d,'#0a0f0c55',9);cut(g,d,'#0a0f0c88',4);g.fillStyle=wet;g.fill(new Path2D(d));
  g.save();g.clip(new Path2D(d));g.translate(0,1.800);cut(g,d,'#a9d8c077',1.5);g.restore();
  g.save();g.clip(new Path2D(d));
  for(let i=0;i<22;i++){const x=-70+i*6.7,y=-11+(i*7.3)%24,l=7+(i*5)%17;g.fillStyle=i%4===0?'#f0a347aa':i%3?'#4f8d8499':'#0a1e1f';g.beginPath();g.moveTo(x-l,y);g.quadraticCurveTo(x,y-1.5,x+l,y);g.quadraticCurveTo(x,y+1.1,x-l,y);g.fill()}
  g.restore();
  // Nắp cống: nước trào lên từ đây.
  ink(g,'M34-13L64-9L58 3L26-1Z','#5a4a3a',{w:3.2,sw:4});
  for(let i=0;i<5;i++)cut(g,`M${37+i*5}-${10.5-i*.7}L${31.5+i*5} ${-2.5+i*.7}`,INK,2.5);
 });
 const sandal=()=>part('dep',64,36,32,20,g=>{
  ink(g,'M-26 4C-28-5-16-9-5-5C6-2 20-9 26 0C28 9 14 12 2 9C-9 7-24 13-26 4Z','#d9b36e',{w:3.6,sw:5});
  cut(g,'M-20 2C-16-2-10-2-6 0','#8a5f2f99',1.6);
  ink(g,'M-1-4C2-17 20-17 24-3C22 5 8 8 2 7C7 3 6-1-1-4Z','#e6c98c',{w:3.3,sw:4});
  g.fillStyle=INK;for(let i=0;i<8;i++){g.beginPath();g.arc(7+(i%4)*3.9+(i>3?1.5:0),-8.500+floor(i/4)*4.800,1.35,0,TAU);g.fill()}
 });
 const fish=()=>part('liathia',54,44,25,22,g=>{
  ink(g,'M-7-1C-14-15-25-17-23-7C-26-3-25 4-22 8C-20 17-12 13-6 3Z','#1f8087',{w:3,sw:5,hatch:[[-20,-6,13,.3,1,1],[-21,0,14,0,1,1],[-20,7,13,-.35,1,1]]});
  ink(g,'M-6-4C-5-17 6-19 9-13L7-4ZM-5 4C-5 15 4 19 8 11L7 3Z','#c23a24',{w:2.8,sw:4});
  ink(g,'M-10 0C-4-8 8-9 18-1C10 8-3 8-10 0Z','#2b9a98',{w:3,sw:5});
  cut(g,'M-4-1q3-3 5 0M2 1q3-3 5 0','#bfe8d2aa',1.2);
  g.fillStyle='#fff0c5';g.beginPath();g.arc(12,-1.6,2.3,0,TAU);g.fill();g.fillStyle=INK;g.beginPath();g.arc(12.6,-1.6,1.3,0,TAU);g.fill();
 });
 const ring=(x,y,r,a)=>{c.beginPath();c.ellipse(x,y,r,r*.24,0,0,TAU);c.strokeStyle='rgba(174,222,205,'+a+')';c.lineWidth=1.6;c.stroke();draws++};
 function trieu(e,u,t){
  const k=e.size,on=u>=0;
  put(water(),0,0,0,k*(1+.02*sin(t*.7)),k*(1+.03*sin(t*.7)));
  for(let i=0;i<2;i++){const f=still?.4+i*.3:(t*.22+i*.5)%1;ring(43*k,-4*k,(5+20*f)*k,.5*(1-f))}
  const sx=-28*k+(still?0:sin(t*.31)*9),spin=on?ease(u/.8)*TAU:0;
  put(sandal(),sx,(still?0:sin(t*1.3)*1.2)-(on?hump(u/.25)*10:0),sin(t*.4)*.12+spin,.72,.62);
  if(e.shy>.02)for(let i=0;i<2;i++){const f=(t*1.1+i*.5)%1;ring(e.hx,e.hz*.4,(8+26*f),.7*e.shy*(1-f))}
  if(on){
   const f=clamp((u-.05)/.5),x=(-46+96*f)*k,y=-hump(f)*78;
   splash((u-.04)/.24,-46*k,-2,5,22,26);splash((u-.53)/.26,50*k,-2,6,26,30);
   if(f>0&&f<1)put(fish(),x,y,-1.05+2.1*f,1.05);
   for(let i=0;i<2;i++){const r=clamp((u-.52-i*.09)/.36);if(r>0&&r<1)ring(50*k,0,8+38*r,.8*(1-r))}
  }
 }

 // ---- 5. Diều giấy báo cột vào cọc bến: chạm thì lượn một vòng.
 const kite=()=>part('dieu',66,80,33,36,g=>{
  const d='M0-33C12-22 21-12 29-3C18 13 8 27 0 41C-9 27-19 13-29-3C-20-13-11-23 0-33Z';
  ink(g,d,'#e6d2a0',{w:3.8,sw:7});
  g.save();g.clip(new Path2D(d));
  g.fillStyle='#b93c22';g.fillRect(-32,-36,32,33);g.fillStyle='#257079';g.fillRect(0,-3,34,48);
  // Chữ báo chỉ là vạch mực, không đọc được.
  for(let i=0;i<8;i++){g.fillStyle='#3a271abb';const y=-25+i*3.3;if(y<-5)g.fillRect(4,y,18+(i%3)*4,1.3);g.fillRect(-24+i,2+i*3.6,21-(i%2)*6,1.3)}
  g.restore();
  cut(g,'M0-31L0 39M-27-3L27-3',INK,2.4);cut(g,'M-.6-30L-.6 38','#c08b4b',1);cut(g,d,INK,2.6);
  cut(g,'M-25-5C-15-17-9-23-2-29','#ffe6b2aa',1.3);
 });
 const bow=i=>part('no'+(i%2),20,14,10,7,g=>ink(g,'M0 0L-8-5L-7 5ZM0 0L8-5L7 5Z',i%2?'#257079':'#c8862c',{w:2.4,sw:2}));
 function dieu(e,u,t){
  const on=u>=0,a=on?ease(u/.85)*TAU:0,r=36;
  const kx=e.kx+sin(t*.62)*17+(on?sin(a)*r:0),ky=e.ky+sin(t*.97)*8-(on?(1-cos(a))*r*.9:0);
  const rot=.24+sin(t*.8)*.1+a*(on?1:0),sag=26+6*sin(t*1.1);
  c.lineCap='round';c.beginPath();c.moveTo(0,-54);c.quadraticCurveTo(kx*.55+sag*.4,ky*.35+sag,kx,ky);
  c.strokeStyle='#150d08cc';c.lineWidth=2.4;c.stroke();c.strokeStyle='#e6cf9a';c.lineWidth=.9;c.stroke();draws+=2;
  // Đuôi: dải giấy uốn theo gió, nơ nhỏ buộc cách quãng.
  const q=[];for(let i=0;i<=8;i++){const d=40+i*11,w=sin(t*3.1-i*.75)*(1.5+i*1.5)+(on?sin(u*18-i*.6)*i*1.6:0),th=rot*(1-i*.035);q.push([kx-sin(th)*d+cos(th)*w,ky+cos(th)*d+sin(th)*w])}
  c.beginPath();q.forEach(([x,y])=>c.lineTo(x,y));c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=4.2;c.stroke();c.strokeStyle='#e6d2a0';c.lineWidth=2;c.stroke();draws+=2;
  for(const i of [2,5,8])put(bow(i),q[i][0],q[i][1],rot+sin(t*3-i)*.4);
  put(kite(),kx,ky,rot);
  e.at=[kx,ky];
 }

 // ---- 6. Xe kẹo kéo: loa to, dây đèn, thỏi kẹo. Chạm thì dừng lại kéo kẹo.
 const wheel=()=>part('banh',46,46,23,23,g=>{
  ink(g,el(0,0,18),'#2a1d14',{w:4,hi:0});ink(g,el(0,0,12.5),'#8a6a40',{w:2.2,sw:3});g.fillStyle=INK;
  for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);g.beginPath();g.moveTo(1.6,2);g.lineTo(3.8,10);g.lineTo(-3.8,10);g.lineTo(-1.6,2);g.fill();g.restore()}
  ink(g,el(0,0,3.4),'#d3a351',{w:2,sw:1});
 });
 const cart=()=>part('xe',150,112,62,104,g=>{
  cut(g,'M-44-44L-57-60',INK,6.4);cut(g,'M-44-44L-57-60','#a5793f',2.6);
  ink(g,'M58-16L64-16L66 1L59 1Z','#6b4527',{w:3});
  ink(g,'M-46-50L70-50L66-16L-40-16Z','#9c3a22',{w:4.2,sw:9,hatch:[[-36,-24,15,-1.4,9,4],[30,-22,18,-1.4,9,3.8]]});
  for(let i=0;i<4;i++)ink(g,`M${-37+i*12}-45L${-30+i*12}-45L${-32+i*12}-22L${-37+i*12}-22Z`,'#e3bd72',{w:1.8,sw:2});
  // Thùng loa
  ink(g,'M12-102L70-104L72-49L10-49Z','#3b332a',{w:4.4,sw:9,shade:'#0e0a0899',hatch:[[14,-56,13,-1.5,4,2.8]]});
  ink(g,'M13-100L24-101L23-91L12-91Z','#8a6a40',{w:1.8,sw:1});ink(g,'M60-102L69-103L70-93L60-93Z','#8a6a40',{w:1.8,sw:1});
  // Kệ kẹo bên trái
  ink(g,'M-49-58L11-58L11-49L-49-49Z','#c98a3a',{w:3.6,sw:3,hatch:[[-44,-53,12,0,5,11]]});
  ink(g,'M-46-88L-41-88L-40-58L-46-58Z','#6b4527',{w:3});
 });
 const cone=()=>part('mang',56,56,28,28,g=>{
  ink(g,el(0,0,20),'#b58a46',{w:3.8,sw:5});ink(g,el(0,0,15.5),'#1f1813',{w:2.4,hi:0});
  cut(g,el(0,0,11.5),'#5c4a38',1.5);ink(g,el(0,0,6),'#8d3f20',{w:2.4,sw:3});
  g.fillStyle=INK;for(let i=0;i<6;i++){g.beginPath();g.arc(17.8*cos(i*PI/3),17.8*sin(i*PI/3),1.3,0,TAU);g.fill()}
 });
 const candy=()=>part('keo',46,22,4,11,g=>{
  ink(g,'M0-5C10-8 28-7 38-5C42-3 42 4 38 6C26 8 10 7 0 6Z','#f1dfb6',{w:3.2,sw:4,shade:'#a8713c77'});
  for(let i=0;i<8;i++){g.fillStyle='#a4602e';g.beginPath();g.ellipse(4+i*4.5,(i%3-1)*3,1.9,1.2,i,0,TAU);g.fill()}
  cut(g,'M4-3C14-5 26-5 35-3','#fff8df',1.4);
 });
 const stick=()=>part('que',10,24,5,12,g=>ink(g,'M-2-9L2-9L2.500 9L-2.500 9Z','#a5793f',{w:2.6,sw:2}));
 const bulb=i=>part('den'+i,14,14,7,7,g=>{g.fillStyle=i?'#ffb34a55':'#8fd3c055';g.beginPath();g.arc(0,0,6.5,0,TAU);g.fill();ink(g,el(0,0,2.9),i?'#ffc667':'#a6e0cc',{w:1.8,sw:1})});
 const seller=(f,going)=>part('nguoi'+(going?f:'x'),92,122,46,114,g=>G.V10Residents.draw(g,0,0,106,24,f*PI/28,going,1));
 function keo(e,u,t){
  const on=u>=0,go=!on&&!still,boom=on?max(0,sin(u*34))*(1-u):0;
  c.save();c.scale(e.dir,1);
  blot(12,2,70,11);
  if(G.V10Residents?.draw){put(seller(go?floor((t*7/TAU%1)*8):0,go),-72,0)}
  c.save();c.translate(0,(go?abs(sin(t*7))*-1:0)-boom*2.5);
  put(cart(),0,0);
  const beat=still?0:max(0,sin(t*6))*.035;
  put(cone(),41,-77,0,1+beat+boom*.2);
  for(let i=0;i<5;i++)put(bulb((i+(still?0:floor(t*2.5)))%2),-40+i*13,-92+hump(i/4)*9-2*(i===4),0,1);
  // Kẹo: kéo dài ra rồi co lại.
  const pull=on?(u<.55?ease(u/.5):1-ease((u-.55)/.16)+.22*sin((u-.71)*40)*(1-u)*(u>.71?1:0)):0,lift=on?-.5*clamp(pull):-.06;
  put(candy(),-39,-67,lift,.95+pull*1.25,1-.42*clamp(pull));
  const d=40*(.95+pull*1.25);put(stick(),-39+cos(lift)*d,-67+sin(lift)*d,lift+.2);
  c.restore();
  put(wheel(),14,-17,go?e.x*e.dir/17:0);
  c.restore();
  if(on)for(let i=0;i<3;i++){const f=(u*3.2+i/3)%1,x=(64+22*f)*e.dir,y=-78;c.beginPath();c.arc(x-12*e.dir,y,10+20*f,e.dir>0?-.7:PI-.7,e.dir>0?.7:PI+.7);c.strokeStyle='rgba(255,214,139,'+.75*(1-f)*(1-u)+')';c.lineWidth=2.6;c.stroke();draws++}
 }

 // ---- Chuyện nào, ở đâu, buổi nào. Một khu tối đa ba chuyện, cách nhau hơn nửa màn hình.
 // [vẽ, x, z, giây phản ứng, nửa rộng, cao vùng chạm]
 const KIND={oc:[oc,2.9,46,70],ghe:[ghe,1.9,42,92],chim:[chim,3.4,62,34],trieu:[trieu,2.3,84,30],dieu:[dieu,2.5,38,44],keo:[keo,3.2,84,112]};
 const PLAN=[
  {day:[['chim',-390,58],['ghe',160,-128],['oc',520,-112]],night:[['keo',60,-196],['oc',-330,-96],['trieu',330,118]]},
  {day:[['dieu',651,-325],['chim',-210,70]],night:[['trieu',-130,96],['ghe',300,-150]]},
  {day:[],night:[['trieu',-90,90],['oc',470,-110]]},
  {day:[['oc',-300,-110],['ghe',560,-130],['chim',120,70]],night:[['keo',60,-196],['ghe',560,-130],['trieu',-260,110]]},
  {day:[['chim',-330,70],['ghe',330,-130]],night:[['trieu',20,104],['oc',560,-110]]}
 ];
 function place(g){
  // Né người, quầy, biển và lối đi: dời dần sang hai bên, không có chỗ thì bỏ.
  const cu=live,khu=g.zone+'/'+!!g.day;live=[];
  const busy=[...(g.npcs||[]),...(g.spots||[]).filter(s=>s.marker!=='lot')];
  for(const [id,x0,z] of PLAN[g.zone]?.[g.day?'day':'night']||[]){
   const [draw,sec,wide,high]=KIND[id];let x=null;
   if(id==='keo')x=x0;else for(const d of id==='dieu'?[0,-434,217,-868]:[0,70,-70,140,-140,210,-210]){
    const q=x0+d;if(abs(q)>820)continue;
    if(busy.every(b=>abs(b.x-q)>wide+(abs(b.z-z)<150?74:34))&&live.every(b=>b.id==='keo'||abs(b.x-q)>330)){x=q;break}
   }
   if(x==null)continue;
   live.push({id,draw,sec,wide,high,x,z,home:x,shy:0,hit:-99,dir:1,khu,size:id==='trieu'?tide():1,kx:58,ky:-236,hx:0,hz:0});
   // Danh sách người hay việc đổi thì xe vẫn đi tiếp từ chỗ cũ.
   const e=live[live.length-1],o=cu.find(o=>o.id===id&&o.khu===khu);
   if(o&&(id==='keo'||o.x===e.x))Object.assign(e,{x:o.x,dir:o.dir,hit:o.hit,shy:o.shy,wait:o.wait});
  }
  // Dáng người đẩy xe chỉ giữ khi khu này có xe.
  if(!live.some(e=>e.id==='keo'))for(const [k,p] of parts)if(k.startsWith('nguoi')){p.im.width=0;parts.delete(k)}
 }
 // Gọi mỗi khung từ ben-pho99.js: thêm vật vào danh sách xếp lớp trước/sau của phố.
 function join(list,g,s){
  hits=[];draws=0;W=s.W;H=s.H;now=g.clock;still=!!s.reduce;
  const k=[g.zone,g.day?1:0,(g.npcs||[]).length,(g.spots||[]).length].join();
  if(k!==key){key=k;place(g)}
  const dt=min(.1,max(0,s.dt||0)),h=g.hero;
  for(const e of live){
   const u=(now-e.hit)/e.sec,busy=u>=0&&u<1;
   if(e.id==='keo'&&!still){
    if(!busy)e.x+=e.dir*31*dt;
    if(e.x>1340){e.x=1340;e.dir=-1}else if(e.x<-1340){e.x=-1340;e.dir=1}
   }
   // Người đi ngang: chim bay, ốc rụt, nước gợn. Chim quay lại chậm hơn lúc bay.
   const d=hypot(h.x-e.x,(h.z-e.z)*1.2),near=h.running&&!still&&d<(e.id==='chim'?118:86)?1:0;
   if(e.id==='chim'&&near)e.wait=now+4;
   const want=e.id==='chim'?+(now<(e.wait||0)):near;
   e.shy+=clamp(want-e.shy,-dt*(e.id==='chim'?.55:1.4),dt*(e.id==='chim'?1.1:6));
   e.hx=clamp(h.x-e.x,-60,60);e.hz=clamp(h.z-e.z,-40,40);
   const p=s.project(e.x,e.z),r=(e.id==='dieu'?190:130)*p.k;
   if(p.x<-r||p.x>W+r)continue;
   list.push({hem:paint,e,x:e.x,z:e.id==='trieu'||e.id==='chim'?e.z-46:e.z,at:p});
  }
 }
 function paint(ctx,a,t){
  const e=a.e,p=a.at;let u=(now-e.hit)/e.sec;
  if(!(u>=0&&u<1))u=-1;else if(still)u=.3; // giảm chuyển động: đổi một dáng rồi trở lại
  c=ctx;c.save();c.translate(p.x,p.y);c.scale(p.k,p.k);
  try{e.draw(e,u,t)}finally{c.restore()}
  const o=e.id==='dieu'?e.at:[0,0];
  hits.push({e,x:p.x+o[0]*p.k,y:p.y+(o[1]-(e.id==='dieu'?-e.high*.5:0))*p.k,w:max(30,e.wide*p.k*(e.id==='trieu'?e.size:1)),h:max(44,e.high*p.k)});
 }
 function poke(x,y){
  for(let i=hits.length-1;i>=0;i--){const q=hits[i];
   if(abs(x-q.x)<q.w&&y<q.y+16&&y>q.y-q.h){const u=(now-q.e.hit)/q.e.sec;if(!(u>=0&&u<.6))q.e.hit=now;return q.e.id}}
  return null;
 }
 // Biển hiệu và người dân luôn được ưu tiên; chỉ chỗ trống mới tới lượt mình.
 const aim=S.aim;
 S.aim=function(canvas,ex,ey){
  const r=aim.apply(this,arguments);
  if(!r||r.spot||!hits.length)return r;
  const b=canvas.getBoundingClientRect();
  return poke(W*(ex-b.left)/b.width,H*(ey-b.top)/b.height)?null:r;
 };
 G.QHem1479=Object.freeze({join,tide,moon,get stats(){return {draws,parts:parts.size,pixels:[...parts.values()].reduce((n,p)=>n+p.im.width*p.im.height,0),shown:hits.map(q=>({id:q.e.id,x:q.x,y:q.y,w:q.w,h:q.h,W,H,busy:now-q.e.hit<q.e.sec})),live:live.map(e=>({id:e.id,x:e.x,z:e.z}))}}});
})();

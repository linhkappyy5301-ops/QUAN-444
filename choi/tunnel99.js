/* QUẬN 444 • Cống triều. A repeatable, hand-shaded background for a side-on stage.
   All geometry is baked once on a 1:1 pixel grid. No external requests. */
(() => {
 'use strict';
 const W=768,H=240,C=W/2, tide=187, pi=Math.PI, sin=Math.sin, cos=Math.cos, floor=Math.floor;
 const clip=x=>x<0?0:x>1?1:x;
 let seed=44423;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
 const rand=n=>floor(rnd()*n);
 const n=Float32Array.from({length:65536},rnd), noise=(x,y)=>n[((x|0)+((y|0)<<8))&65535];
 const rgb=(r,g,b)=>(Math.min(255,Math.max(0,r))<<16)|(Math.min(255,Math.max(0,g))<<8)|Math.min(255,Math.max(0,b));
 const mix=(a,b,g)=>rgb((a>>16)+((b>>16)-(a>>16))*g,(a>>8&255)+((b>>8&255)-(a>>8&255))*g,(a&255)+((b&255)-(a&255))*g);
 const light=(c,r,g,b)=>rgb((c>>16)+r,(c>>8&255)+g,(c&255)+b);
 const gain=(c,s)=>rgb((c>>16)*s,(c>>8&255)*s,(c&255)*s);
 let pix;
 function plane(height,fn){
  const el=document.createElement('canvas');el.width=W;el.height=height;
  const c=el.getContext('2d',{willReadFrequently:true}),im=c.createImageData(W,height),p=im.data;
  pix=new Uint32Array(W*height);
  fn();
  for(let i=0;i<pix.length;i++){
   const v=pix[i],j=i*4;p[j]=v>>16;p[j+1]=(v>>8)&255;p[j+2]=v&255;p[j+3]=v?255:0;
  }
  c.putImageData(im,0,0);pix=null;return el;
 }
 function dot(x,y,color){if(y>=0&&y<H)pix[(x+W*2|0)%W+(y|0)*W]=color}
 function rect(x,y,w,h,col){
  const l=Math.round(x),r=Math.round(x+w);
  for(let j=Math.max(0,Math.round(y));j<Math.min(H,Math.round(y+h));j++){
   if(l>=0&&r<=W)pix.fill(col,j*W+l,j*W+r);else for(let i=l;i<r;i++)dot(i,j,col);
  }
 }
 function line(x,y,u,v,color,thick=1){
  const steps=Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y)))||1;
  for(let i=0;i<=steps;i++){
   const q=i/steps,a=x+(u-x)*q,b=y+(v-y)*q;
   if(thick>1)rect(a-thick/2,b-thick/2,thick,thick,color);else dot(a,b,color)
  }
 }
 function curve(x,y,u,v,sag,color,thick=1){
  const steps=Math.max(Math.ceil(Math.abs(u-x)),Math.ceil(Math.abs(y-v)))||1;
  for(let j=0;j<=steps;j++){
   let a=j/steps;rect(x+(u-x)*a,y+a*(v-y+4*(1-a)*sag),thick,thick,color)
  }
 }
 function ring(x,y,r,s,col,thick=1){
  for(let l=0;l<r*8;l++)rect(x+r*sin(pi*l/r/4)-thick/2,y+s*cos(pi*l/r/4)-thick/2,thick,thick,col)
 }
 function glow(x,y,w,h,r,g,b){
  for(let j=Math.max(0,y-h);j<Math.min(H,y+h);j++)for(let i=x-w;i<x+w;i++){
   const d=(i-x)*(i-x)/(w*w)+(j-y)*(j-y)/(h*h);if(d>1)continue;
   let f=1-d;f=f*f*f*(.95+.07*noise(i,j));const k=(i+W)%W+j*W;
   if(pix[k])pix[k]=light(pix[k],f*r,f*g,f*b)
  }
 }
 function masonry(){
  for(let y=0;y<tide;y++)for(let x=0;x<W;x++){
   const dx=x-C,dy=Math.min(y-139,0),a=Math.abs(dx),d=Math.sqrt(dx*dx+dy*dy), grain=noise(x,y),rough=noise(x/3,y/3);
   const pit=noise(x/6,y/5),run=noise(x,61),moss=run+pit*.53+rough*.2+y/800;
   let color;
   if(d<86){
    let q=clip((d-57)/29),g=clip((141-y)/125);
    color=mix(0x56c8c1,0x00627d,g);color=mix(color,0x051c32,q*q*.72);
    const cloud=(noise(x/7,y/4)*.3+noise(x/14,y/7)*.26+grain*.12+rough*.15-.42)*32;
    color=light(color,cloud*.6,cloud,cloud);
   }else{
    const seamX=(x+floor(y/12)%2*16)%32,seamY=y%12;
    const block=noise((x+floor(y/12)%2*16)/32,y/12);
    let v=13+grain*6+pit*6+rough*11+block*10;
    if(seamY===11||seamX===31)v*=.48+rough*.4;
    if(seamY===0&&grain>.37)v+=5;
    let tint=clip((125-a)/31);
    if(d<112){
     const r=d+rough*1.7-1.15;
     const along=y<139?(Math.atan2(dx,-dy)+pi/2)*98:dy+y-139;
     let f=(along+432)%16;
     v=29+grain*8+rough*12+noise(along/16,1)*15;
     if(f<1.4||r<88||r>111)v*=.42;
     else if(f>14.8||r<89.5||r>107&&r<109)v+=23;
     if(r<99)v*=.76;
     if(r>100&&r<102)v*=.7;
     if(r<=88)v+=38;
     tint=clip((111-r)/21);
    }
    if(d>111&&d<119)v*=.5+(d-111)*.051;
    v*=.58+.42*clip((y-12)/82);
    if(moss>1.37&&y>44+noise(x/4,0)*44)v*=.65;
    color=rgb(v*(.54+.12*run),v*(.78+tint*.26),v*(.90+tint*.33));
    if(moss>1.46)color=mix(color,0x3c5537,.39*rough);
    if(a<153&&grain>.984)color=light(color,14,25,27);
   }
   pix[y*W+x]=color;
  }
 }
 function river(){
  // Distant warehouses, tower lights and a truss bridge seen through the outlet.
  for(let i=0;i<42;i++){
   const x=C-61+rand(116),w=4+rand(10),y=122+rand(18);
   rect(x,y,w,147-y,0x399ca6);rect(x+3,y-5,1,6,0x37959e);
   for(let j=0;j<5;j++)dot(x+rand(w),y+rand(16),0xc2ddd1);
  }
  for(let i=0;i<27;i++){
   const x=C-59+rand(114),w=4+rand(13),y=123+rand(22);
   rect(x,y,w,158-y,0x1e7687);rect(x+2,y-3,2,3,0x21687c);
   for(let j=0;j<15;j++)dot(x+rand(w),y+rand(12),rnd()<.5?0x79ddd1:0xfb9c4f)
  }
  for(let y=95;y<150;y++){
   let w=4+(y-95)*.09;rect(C+22-w,y,w*2,1,y%3===0?0x3999a3:0x247886);
   if(y%5===0)rect(C+22-w,y,2,1,0xffc865)
  }
  rect(C+22,88,1,7,0x1a657c);rect(C+18,94,9,1,0x96eae4);rect(C+22,104,16,2,0x175874);rect(C+23,106,11,1,0x207384);dot(C+22,88,0xff733d);
  for(let q=0;q<11;q++){let x=C-74+14*q;line(x,143,x+7,134,0x115467);line(x+7,134,x+14,143,0x115467);dot(x+7,134,0xffc060)}
  rect(C-72,143,144,4,0x125364);rect(C-76,146,152,2,0x1b6271);
  for(let x=C-65;x<C+70;x+=21){rect(x,146,4,17,0x114556);rect(x,145,2,6,0x18627a)}
  for(let y=157;y<tide;y++)for(let x=C-85;x<C+86;x++){
   const r=noise(x/3,y)*.7+noise(x,y)*.3;
   dot(x,y,mix(0x0f4557,0x4ac3c0,r*r))
  }
  for(let i=0;i<120;i++)rect(C+rand(113)-56,156+rand(13),1+rand(3),1,rnd()<.5?0xffab56:0x75e4df);
  // The bands inside the opening are concentric concrete ribs.
  for(let y=52;y<tide;y++)for(let x=C-86;x<=C+86;x++){
   let a=x-C;let d=Math.hypot(a,Math.min(y-139,0));
   if(d>=86)continue;
   let r=86-d;
   if(r>30)continue;
   let b=r%11,shade=(1-clip(r/34))*.82;
   let v=0x082739;
   if(b<2.5) v=0x000f23;
   else if(b<4)v=0x228798;
   if(r<1.5)v=0x061527;
   let j=y*W+x;pix[j]=mix(pix[j],v,shade)
  }
  // Behind the bent bars a directional cyan shaft cuts through the vapor.
  for(let i=0;i<4;i++){
   let x=C-61+i*36;
   if(i===2)x+=6;
   rect(x,79-((i==1||i==2)?21:0),3,108,0x072d41);rect(x+3,79-((i==1||i==2)?21:0),1,108,0x3c9193)
  }
  rect(C-68,96,137,3,0x083f53);rect(C-66,99,133,1,0x458e93);
  for(let j=0;j<8;j++){
   const x0=C+[-22,-8,9,12,17,25,36,48][j];
   for(let y=75;y<tide;y++){
    let p=clip((y-75)/111),x1=floor(x0-p*(53+j*4)),w=[5,7,13,8,9,4,5,11][j]+13*p;
    for(let x=x1;x<x1+w;x++){
     let k=x+y*W,q=clip(1-Math.abs((x-x1)/w-.5)*1.9)*sin(pi*p)*(.52+.32*noise(j*5,9))*[.32,.44,.62,.97,.85,.6,.36,.16][j];
     pix[k]=light(pix[k],58*q,77*q,62*q)
    }
   }
  }
  glow(C+15,81,65,36,37,70,62);glow(C-9,142,111,55,10,33,29);
  for(let i=0;i<4;i++){
   let x=C-61+i*36+(i===2?6:0),y=140-Math.sqrt(86*86-(x-C)**2);
   rect(x,y,3,tide-y,0x092838);rect(x+3,y,1,tide-y,0x376977);
   for(let j=0;j<24;j++){
    let yy=y+rand(100);
    rect(x+3,yy,1,rand(4)+1,j%4===0?0xb79b6d:0x3f91a1)
   }
   rect(x-1,94,6,6,0x12272d);rect(x,95,3,1,0x728780);
  }
  glow(C-36,150,42,35,19,38,38);glow(C+22,99,28,19,32,34,31);
  for(let k=0;k<60;k++){
   let x=C+rand(58)-49,y=103+rand(55);
   if(Math.abs((x-C)+y*.65-74)<10)dot(x,y,rnd()<.5?0xb7ffe9:0xffd496)
  }
 }
 function rivet(x,y){
  rect(x-1,y-1,3,4,0x08101d);rect(x-1,y-1,2,2,0x4d4848);rect(x-1,y-1,2,1,0xb5956e)
 }
 function tube(x,y,length,r,vertical,rust=false){
  // Curved brushed pipe. A damp blue highlight runs along its upper edge.
  let base=rust?0x79341f:0x264552;
  function band(t,d,w,h,col){vertical?rect(x+d,y+t,h,w,col):rect(x+t,y+d,w,h,col)}
  band(0,-r-1,length,r*2+4,0x050b17);
  for(let d=-r;d<=r;d++){
   let z=(d+r)/(2*r);
   let pow=.23+.64*clip(1-z*1.28)+.44*Math.exp(-((z-.23)**2)*71);
   let tone=gain(base,pow);
   if(z<.06)tone=mix(tone,0x407989,.45);
   if(z>.84)tone=mix(tone,rust?0xf17333:0xb87e57,.14);
   if(z>.08&&z<.17)tone=light(tone,15,24,26);
   band(0,d,length,1,tone);
   for(let j=0;j<length/13;j++){
    let a=rand(length);
    band(a,d,Math.min(length-a,rand(6)+1),1,rnd()<.36?mix(tone,0x984724,.23+rnd()*.25):gain(tone,.57+rnd()*.48))
   }
  }
  for(let j=0;j<length*.28;j++){
   let d=rand(2*r+1)-r,t=rand(length);
   band(t,d,rand(3)+1,1,d<0&&rnd()<.4?0x739797:0x512b25)
  }
  for(let i=9;i<length;i+=49+rand(63)){
   band(i-1,-r-3,8,2*r+7,0x040e1c);
   band(i,-r-2,5,r*2+4,0x26333e);band(i,-r,1,r*2,0x836249);
   band(i+3,-r-2,1,r*2+4,0x574843);band(i,-r+1,5,2,0x74979a);band(i,-r,5,1,0x2a5665);
   band(i+1,0,2,2,0x0d1623);band(i+1,0,2,1,0xaa7857);
  }
 }
 function hatch(x){
  for(let y=55;y<tide;y++)for(let i=-62;i<=62;i++){
   let r=Math.hypot(i,Math.min(y-124,0)),ns=noise(i,y);
   if(r>62)continue;
   let col=r<46?0x06101f:r<51?0x17323b:r<53?0x101a21:r<59?0x3c342f:0x060c19;
   if((r<46&&Math.abs(i)%8<2))col=0x182834;
   if(r>51&&r<58)col=mix(col,0x743922,.4*ns);
   if((r>59&&r<60)||(r>45&&r<46))col=0x44626c;
   dot(x+i,y,gain(col,.7+ns*.6))
  }
  for(let i=0;i<18;i++)rivet(x+55*cos(pi*i/17)|0,124-55*sin(pi*i/17)|0);
  for(let y=122;y<182;y+=20){rect(x-45,y,90,5,0x090d15);rect(x-45,y,90,1,0x35414c)}
  for(let i=-4;i<5;i++){let v=x+i*8;rect(v-1,162,2,2,0xb33b25);dot(v,162,0xfa7648)}
  glow(x,163,62,32,50,13,4)
 }
 function wheel(x,y,r){
  for(let j=0;j<2;j++){
   ring(x,y+2-j*2,r,r, j?0xa3381d:0x1b1013,4);
   for(let i=0;i<5;i++)line(x,y+2-j*2,x+r*cos(i*pi*.4),y+(2-j*2)+r*sin(i*pi*.4),j?0x8c2f1c:0x180f1b,2);
  }
  for(let i=0;i<r*2;i++)dot(x+cos(i/r)*r,y-sin(i/r)*r-1,0xfa8244);
  ring(x,y,4,4,0x461310,3);rivet(x,y)
 }
 function pillar(x){
  rect(x-16,18,33,173,0x070e18);rect(x-14,25,29,161,0x172837);
  for(let i=-13;i<=13;i++){
   let col=Math.abs(i)>10?0x46575a:Math.abs(i)>8?0x090f18:0x12202c;
   if(i===13)col=0x62432f;
   rect(x+i,35,1,148,col);
   for(let j=0;j<9;j++)rect(x+i,37+rand(130),1,2+rand(9),rnd()<.75?gain(col,.57):0x513226)
  }
  for(let h of [55,114,164]){
   rect(x-16,h,33,7,0x0b1018);rect(x-16,h,33,4,0x34414a);rect(x-16,h,33,1,0x617275);
   rivet(x-10,h+2);rivet(x+10,h+2)
  }
  for(let i=0;i<18;i++){
   let h=128+i;rect(x-8,h,17,1,0x1b2025);
   for(let j=-8;j<=8;j++)if((i+j+8)%9<4&&rnd()>.22)dot(x+j,h,0xb38133);
  }
 }
 function lamp(x,y){
  glow(x,y,57,62,76,25,2);
  rect(x-8,y-13,16,26,0x130f0d);rect(x-6,y-11,12,21,0xc74c1c);rect(x-4,y-10,8,19,0xffb54a);
  rect(x-2,y-8,5,16,0xfff6be);
  for(let i of [-7,-4,3,6])rect(x+i,y-11,1,23,0x4f301b);
  for(let i of [-10,-5,5,9])rect(x-7,y+i,14,1,0x7c3d1d);
  rect(x-10,y-13,20,3,0x343034);rect(x-9,y-14,18,1,0x85755a);
  rect(x-10,y+11,20,3,0x281c19);rect(x-8,y+11,17,1,0xfb8530);
  glow(x,y,32,36,130,59,2);glow(x,y,13,15,116,98,43);
  for(let j=0;j<12;j++)dot(x-14+rand(28),y+11+rand(15),0xe09244)
 }
 function flow(x,y,w){
  for(let i=-w;i<w;i++){
   let u=noise(x+i,y);
   if(u>.74)continue;
   for(let j=y;j<tide;j++){
    let k=x+i+j*W,m=clip((noise(x+i,j)-.48)*u+.19);
    pix[k]=mix(pix[k],0x68c9ca,m)
   }
  }
  for(let i=0;i<135;i++){
   let dx=(rnd()-.5)*44,dy=rnd()**2*10*(1-Math.abs(dx)/22);
   rect(x+dx,tide-dy-1,1+rand(3),1,mix(0x0d424f,0xb2efdf,rnd()*.8))
  }
 }
 function water(){
  for(let y=tide;y<H;y++){
   let f=(y-tide)/(H-tide),off=rand(8)-4,sy=Math.max(0,tide-1-floor(f*139+noise(2,y)*4));
   for(let x=0;x<W;x++){
    let r=noise(x/5,y),v=noise(x,y/3);
    let a=floor(x+off+(r-.5)*(10+f*35));
    let source=pix[sy*W+(a+W)%W],spec=clip(.92*r+v*.23+noise(x/9,y)*.18-.37);
    let p=mix(0x061220,source,spec*(.84-f*.55));
    let amp=(r>.79&&noise(x/3,y)>.64?14:4)*v;
    dot(x,y,light(p,amp*.34,amp,amp));
   }
  }
  for(let i=0;i<380;i++){
   let x=rand(W),y=tide+rand(H-tide),w=1+rand(11);
   rect(x,y,w,1,noise(x,y)<.58?0x051521:0x0f2937)
  }
  for(let side of [-1,1])for(let off of [135,316]){
   const x=C+side*off;
   for(let i=0;i<75;i++){
    let y=rand(52);rect(x+rand(22+y)-11-y*.5,tide+y,1+rand(7),1,gain(0xff9e3b,(.13+rnd()*.76)*(1-y*.012)))
   }
  }
 }
 function walls(){
  masonry();river();
  for(let s of [-1,1]){
   const hatchX=C+s*234,edge=C+s*340;
   hatch(hatchX);
   tube(s<0?-4:C+148,64,244,8,false,true);
   tube(s<0?-4:C+142,77,248,4,false);
   tube(s<0?-4:C+259,159,135,14,false);
   tube(s<0?-4:C+266,138,130,6,false,true);
   tube(edge,27,125,16,true,true);tube(edge-s*29,26,162,8,true);
   tube(hatchX+s*49,33,134,7,true);
   tube(hatchX-s*57,35,157,13,true,true);
   tube(hatchX-s*78,59,123,6,true);
   wheel(hatchX-s*57,117,14);if(s>0)wheel(edge,110,20);
   else{
    // Soot-black iron door and brass-bolted strips break up the pipe rhythm.
    rect(edge-15,71,31,57,0x29363a);rect(edge-13,73,27,52,0x061623);
    for(let j=0;j<8;j++){
     rect(edge-11,75+j*6,23,4,0x263138);rect(edge-10,75+j*6,20,1,0x524238)
    }
    for(let d of [-12,12]){rivet(edge+d,73);rivet(edge+d,125)}
   }
   pillar(C+s*135);lamp(C+s*135,95);lamp(C+s*316,102);
   // Incomplete ladders and loose steel cables.
   for(let j of [-4,4]){let xx=C+s*112+j;rect(xx,39,2,131,0x172330);rect(xx,45,1,124,0x57625f)}
   for(let i=49;i<170;i+=9)rect(C+s*112-4,i,10,2,0x445966);
   for(let i=0;i<5;i++)curve(C+s*146,43+i*3,C+s*305,36+i*3,33+rand(20),0x050c17,1+rand(2));
   for(let i=0;i<35;i++){
    const xx=C+s*(93+rand(26));let yy=40+rand(13);
    for(let j=0,m=rand(48)+6;j<m;j++){
     let lx=xx+sin(j*.2+xx)*2;
     rect(lx,yy+j,1+rand(3),1,rnd()<.65?0x112927:0x244134)
    }
   }
   flow(hatchX-s*78,178,6);
   rect(hatchX-8,70,16,11,0x160e17);rect(hatchX-5,73,10,5,0xe42b16);
   rect(hatchX-4,74,8,2,0xffbf79);glow(hatchX,75,43,31,141,13,2)
  }
  for(let i=0;i<6;i++)curve(C-98,18-i*3,C+116,41-i*2,33-i*4,0x061122,1+rand(2));
  // Water line muck, wet weeds and highlights beneath the gates.
  for(let i=0;i<245;i++){
   let x=rand(W);if(Math.abs(x-C)<63)continue;
   let dy=rand(8);rect(x,187-dy,2+rand(4),dy,rnd()<.71?0x091522:0x18312a)
  }
  water()
 }
 function ceiling(){
  tube(-18,7,W+36,21,false,true);
  tube(-24,31,W+48,9,false);
  tube(-20,48,284,5,false,true);tube(W-256,48,286,5,false,true);
  for(let j=0;j<7;j++){
   let x=j*117-30;
   rect(x-10,0,18,41,0x090e15);rect(x-9,0,15,38,0x24272b);
   rect(x-10,0,2,42,0x515455);
   for(let d=3;d<39;d+=14)rivet(x-1,d);
   for(let u=0;u<4;u++)curve(x,3+u*2,x+117,1+u*2,14+rand(18),0x080f1a,1+rand(2));
   for(let l=0;l<8;l++){
    let rx=x-12+rand(24),yy=36+rand(5);
    rect(rx,yy,1,rand(12),0x133337)
   }
  }
  for(let x of [49,201,459,635]){
   let dy=54+rand(23);
   for(let y=0;y<dy;y+=4){
    ring(x,y,2,3,0x0a151c);dot(x-1,y,0x875136)
   }
   rect(x-4,dy,9,3,0x141a20);rect(x-3,dy+3,6,5,0xa32613);
   rect(x-2,dy+3,3,2,0xfe7640);rect(x-3,dy+8,7,2,0x2d1a1a)
  }
 }
 let back,near,mist;
 const drops=Array.from({length:45},()=>[rand(W),40+rand(17),rnd()*1.44,rnd()]);
 const flecks=Array.from({length:88},()=>[rand(W),rand(50),rnd(),rnd()]);
 function drawFloodTunnel(c,w,h,t,scrollX,floorY,reduce){
  floorY=Math.min(h,floorY||h*.62);if(!(floorY>0&&w>0))return;
  if(!back){
   back=plane(H,walls);near=plane(98,ceiling);
   mist=document.createElement('canvas');mist.width=120;mist.height=46;
   let m=mist.getContext('2d'),g=m.createRadialGradient(60,23,0,60,23,22);
   g.addColorStop(0,'rgba(126,238,226,.33)');g.addColorStop(1,'rgba(124,232,232,0)');
   m.fillStyle=g;m.translate(60,23);m.scale(2.4,1);m.fillRect(-24,-23,48,46)
  }
  t=reduce?0:(t||0);scrollX=scrollX||0;
  let scale=floorY/H,L=w/scale;
  c.save();c.beginPath();c.rect(0,0,w,floorY);c.clip();c.imageSmoothingEnabled=false;c.scale(scale,scale);
  const origin=s=>Math.round(((L/2-C-scrollX*s/scale)%W+W)%W)-W;
  const a=origin(.28),b=origin(.46);
  for(let x=a;x<L;x+=W)if(x+W>0){
   if(x>0)c.drawImage(back,0,0,2,H,x-1,0,2,H);
   c.drawImage(back,x,0)
  }
  for(let x=b;x<L;x+=W)if(x+W>0)c.drawImage(near,x,0);
  for(let x=a;x<L;x+=W){
   for(let s of [-1,1]){
    for(let offset of [135,316]){
     const xx=x+C+s*offset;if(xx<-45||xx>L+45)continue;
     let q=.13+.06*sin(t*5+xx*.07)+.036*sin(t*7.3);
     c.fillStyle='rgba(255,201,115,'+q+')';c.fillRect(xx-4,offset===135?87:94,9,16);
     for(let j=0;j<11;j++){
      let yp=tide+((j*17+floor(t*7))%49);
      c.fillStyle='rgba(255,159,66,'+(.32+.25*sin(t*4.5+j*7))+')';c.fillRect(floor(xx+sin(j*34+t*2)*14),yp,2+((j*17)%8),1)
     }
    }
    let xp=x+C+s*156;
    if(xp>-60&&xp<L+60){
     c.fillStyle='#8de9db9c';
     for(let i=0;i<14;i++){
      let q=(t*1.66+.419*i)%1;
      c.fillRect(floor(xp+q*sin(i*4.5)*15),floor(tide-sin(pi*q)*((i%6)*2.3+1)),1+(i%2),1)
     }
     c.globalAlpha=.84+.16*sin(t*1.4);c.drawImage(mist,floor(xp-45+sin(t)*5),151,87,49);
     c.globalAlpha=.46;c.drawImage(mist,floor(xp-55+sin(t*1.5)*8),floor(144+cos(t)*7),103,59);c.globalAlpha=1
    }
    let xx=x+C+s*234;
    if(xx>-35&&xx<L+35){
     c.fillStyle='rgba(255,65,28,'+(.44+.40*sin(t*4.2))+')';c.fillRect(xx-5,73,10,5);
    }
   }
   c.fillStyle='#b9ffff69';
   if(!reduce)for(let i=0;i<14;i++){
    let p=(i*.317+t*.148)%1,sx=x+C-53+floor(p*77+sin(t*1.7+i*3)*6),sy=floor(158-74*p)+floor(cos(t+i)*4);
    if(sx>0&&sx<L)c.fillRect(sx,sy,1,1)
   }
   for(const [pos,y,v,r] of flecks){
    const xx=x+pos;if(xx<0||xx>L)continue;
    if(Math.abs(pos-C)<82)c.fillRect(floor(xx+sin(t*2+v*7)*4),tide+y,1+floor(r*9),1);
    else if(r<.32)c.fillRect(floor(xx+sin(t+v*11)*4),floor(60+((140+v*130-t*9)%130+130)%130),1,1)
   }
  }
  if(!reduce)for(let x=b;x<L;x+=W)for(const [pos,y,v,r] of drops){
   const xx=x+pos;if(xx<0||xx>L)continue;
   let p=(t*(.53+r*.47)+v)%1;
   if(p<.6){c.fillStyle='#bdfefa80';c.fillRect(xx,floor(y+145*p*p/.36),1,1+floor(5*p))}
   else if(p<.84){let q=(p-.6)*4;c.fillStyle='rgba(168,236,247,'+(.51-q*.47)+')';c.fillRect(xx-5*q|0,y+145,1+floor(10*q),1)}
  }
  c.restore()
 }
 window.drawFloodTunnel=drawFloodTunnel;
})();

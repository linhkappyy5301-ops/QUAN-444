/* QUẬN 444 · Máu và Sắt. Decoration is painted onto existing scenery,
   before weather warnings, telegraphs, actors, markers and the HUD. */
(() => {
 'use strict';
 const G=globalThis;
 if(G.V10World||typeof document==='undefined')return;
 const {sin,PI,round,min,max}=Math;
 const settings={
  // Shadow ink, bounce light, glass, ironwork, horizon
  alley:   ['#deba77','#f6ae54','#bad775','#90422c','#a23c25'],
  drain:   ['#90cc91','#b0d857','#ff9556','#893021','#1e4a31'],
  bazaar:  ['#ffbc86','#ff9d4d','#c0e365','#952e1d','#bd411d'],
  tide:    ['#add4b9','#ffb66d','#73ddad','#934431','#845132'],
  ice:     ['#9bcfea','#94ceee','#b1ffee','#476468','#294e70'],
  foundry: ['#ffab78','#ff742f','#ffdb77','#ab3016','#bf3914'],
  dawn:    ['#ebcca4','#fcd586','#b7d588','#894527','#bb6234'],
  rain:    ['#a5cfc0','#aaddca','#ffc476','#794229','#375467'],
  eclipse: ['#a8a3bc','#97b5cf','#99c699','#785356','#563753'],
  orchard: ['#96c492','#b6d465','#eb9651','#693e29','#356346']
 };
 const tones=Object.fromEntries(Object.entries(settings).map(([name,[ink,bounce,glass,rust,sky]])=>
  [name,Object.freeze({name,ink,bounce,glass,rust,sky})]));
 const groups={
  ice:'lanh da88', drain:'ong bom loc xa nap demEcho sg_troi-duoi-chan do99_fish randen',
  bazaar:'cho bat kho cho81 lan88 tet cuixuong sg_hem-khoi-444',foundry:'lo lo81 saobang',
  tide:'kenh ray cont cau ca can phao81 demCable sg_ben-kenh sg_bai-xe-vo-chu savemysoul',
  rain:'doc taivisao rap88',eclipse:'thanchet',orchard:'do99_king vndna',dawn:'mai81 bong88 xacthienthan'
 };
 const families=new Map(Object.entries(groups).flatMap(([k,v])=>v.split(' ').map(id=>[id,k])));
 function palette(id,zone=0){
  const key=String(id).replace(/^bai_(\w+)_\d+$/,'$1');
  return tones[families.get(key)||['alley','drain','bazaar','tide'][zone]]||tones.alley;
 }
 const media=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const reduced=()=>!!(media?.matches||G.Q4J?.state?.reduce||document.body?.classList.contains('ui57-still'));
 const stats={rooms:0,street:0,low:0,faults:0};
 let current=null;
 const hash=(i,j)=>{let x=Math.imul(i+11,345997)+Math.imul(j+18,951577);x=Math.imul(x^(x>>>13),0x45d9f3b);return ((x^(x>>>17))>>>0)/4294967296};
 function tile(w,h){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;
 }
 const rect=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const path=(c,x,y,u,v,w,color)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=w;c.strokeStyle=color;c.stroke();
 };
 function fog(c,x,y,w,h,color,strength){
  const o=c.globalAlpha;c.globalAlpha*=strength;
  let m=lights.get(color);
  if(!m){
   m=tile(72,72);const b=m.getContext('2d'),g=b.createRadialGradient(36,36,0,36,36,36);
   g.addColorStop(0,color);g.addColorStop(.43,color+'62');g.addColorStop(1,color+'00');
   rect(b,0,0,72,72,g);lights.set(color,m);
  }
  c.drawImage(m,x-w,y-h,w*2,h*2);c.globalAlpha=o;
 }
 let grit;
 const lights=new Map(),patterns=new WeakMap();
 function speck(c){
  let p=patterns.get(c);if(p)return p;
  if(!grit){
   grit=tile(192,192);const g=grit.getContext('2d');
   const b=g.createImageData(192,192),a=b.data;
   for(let i=0;i<a.length;i+=4){
    const v=hash(i,47),x=(i/4)%192,y=(i/768)|0;
    const bright=v>.64;
    a[i]=bright?226:10;a[i+1]=bright?204:11;a[i+2]=bright?138:9;
    a[i+3]=round((bright?19:34)*hash(i,93)+((x+y)%7===0?12:0));
   }
   g.putImageData(b,0,0);
   for(let i=0;i<76;i++)rect(g,hash(i,12)*190,hash(i,54)*192,1+hash(7,i)*9,1,i%3?'#110d0840':'#ddc78b22');
  }
  p=c.createPattern(grit,'repeat');patterns.set(c,p);return p;
 }
 // The calendar has two slots. Late sun belongs to later rooms of a
 // daytime contract. It never advances a turn, reads wall time, or saves.
 const phase=(day,late=false)=>day?(late?'afternoon':'morning'):'night';
 const sky={
  morning:['#f59731','#ffce75','#b0521d'],
  afternoon:['#510d12','#df361b','#761c13'],
  night:['#020406','#182421','#050707']
 };
 let roomKey,slot;
 function clock(){
  if(roomKey!==Q4.R){
   roomKey=Q4.R;
   // The island has already reserved this hunt's slot on entry. The next
   // free slot belongs to the following activity, even in later rooms.
   const calendar=G.Q72Life?.read?.();
   slot=Math.max(0,(calendar?.slot||0)-(calendar?.run?1:0));
  }
  return phase(!Q4.spec.dem&&!(slot%2),Q4.idx>0);
 }
 const interior=p=>p===tones.drain||p===tones.foundry||p===tones.eclipse;
 function tonemap(c,w,h,p,light,authored=false){
  c.save();
  const indoor=interior(p),night=light==='night',cold=p===tones.ice;
  c.globalCompositeOperation='multiply';
  c.globalAlpha*=(indoor||cold?.67:night?.55:.48)*(authored?.48:1);
  rect(c,0,0,w,h,p.ink);
  c.globalCompositeOperation='source-over';c.globalAlpha=authored?.46:1;
  const a=c.createLinearGradient(0,0,0,h);
  a.addColorStop(0,indoor?p.sky+'8c':night?'#010505df':sky[light][0]+(cold?'20':'91'));
  a.addColorStop(.34,indoor||cold?p.sky+'27':sky[light][2]+'20');
  a.addColorStop(.70,p.glass+'05');a.addColorStop(1,'#050a0ab0');
  rect(c,0,0,w,h,a);c.restore();
 }
 function wash(c,x,y,w,h,colors){
  const gr=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((col,i)=>gr.addColorStop(i/(colors.length-1),col));
  rect(c,x,y,w,h,gr);
 }
 const frontWidth=1280,frontHeight=304,depth=496,headroom=200;
 let plate;
 // The skyline is a copperplate of this block, built once at room entry.
 // Wind, lamps and the exhaust at the chimney mouths run on scene time.
 function masonry(c,p,key,light){
  const w=frontWidth,h=frontHeight,indoor=interior(p),lift=indoor?0:headroom;
  const night=light==='night',late=light==='afternoon',rain=p===tones.rain;
  const market=p===tones.bazaar,port=p===tones.tide,ice=p===tones.ice;
  const hot=p===tones.foundry,cold=ice||rain;
  const ink='#181810',red='#743323',rim='#b58541',brass='#87602e',sun=hot?'#fc9734':ice?'#d4e9cf':'#f0bc65';
  const dark=cold?'#13252a':'#16231c',green=cold?'#39595b':'#43573a',roof=cold?'#708879':'#768054';
  const glass=hot?'#ff9435':indoor?'#b5d458':cold?'#9ac7ac':'#e9a942';
  const flues=[];
  let seed=key>>>0;
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const line=(x,y,u,v,col=ink,n=2)=>path(c,x,y,u,v,n,col);
  const box=(x,y,W,H,f)=>rect(c,x,y,W,H,f);
  function poly(a,f,s=ink,n=2){
   c.beginPath();c.moveTo(a[0],a[1]);
   for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
   c.closePath();c.fillStyle=f;c.fill();
   if(n){c.lineWidth=n;c.strokeStyle=s;c.stroke()}
  }
  function disc(x,y,a,b,f,s=ink,n=2){
   c.beginPath();c.ellipse(x,y,a,b,0,0,PI*2);c.fillStyle=f;c.fill();
   if(n){c.strokeStyle=s;c.lineWidth=n;c.stroke()}
  }
  function stroke(d,s,n){
   c.strokeStyle=s;c.lineWidth=n;c.stroke(new Path2D(d))
  }
  // Warm edge on cast brass, mostly buried in verdigris.
  function pipe(d,n,tone=red){
   stroke(d,ink,n+4);stroke(d,tone,n);
   c.save();c.translate(-1,-n*.21);stroke(d,rim,n*.18);c.restore()
  }
  function steam(x,y,R){
   flues.push({x,y:y+lift,R,phase:r()});
   for(let j=0;j<7;j++)disc(x+j*j*1.67,y-3-j*11,R*(.82+.28*j),11+j*2,'#2216152e',null,0)
  }
  function chimney(x,y,R,base){
   const n=base-y;
   poly([x-R,y,x+R,y,x+R*1.28,base,x-R*1.33,base],dark);
   box(x-R*.72,y+1,max(3,R*.4),n,green);
   line(x-R*.78,y+2,x-R,base,rim,1.5);
   for(const f of [.08,.33,.8]){
    const v=y+f*n;box(x-R-4,v,R*2+8,8,ink);
    box(x-R-3,v+1,R*2+6,4,brass);box(x-R,v+1,R*.6,2,sun)
   }
   disc(x,y,R+2,5,ink,brass,2);steam(x,y-3,R*.74);
  }
  function tank(x,y,R){
   disc(x,y,R,R*1.11,dark,ink,4);
   disc(x-R*.17,y,R*.75,R*.99,green,ink,1.4);
   box(x-R,y,2*R,h-y,dark);
   box(x-R+2,y,R*.4,h-y,green);
   for(let i=0;i<3;i++){
    const v=y+i*R*.7;
    box(x-R-4,v,2*R+8,8,ink);box(x-R,v,R*1.8,3,brass);
    for(let u=x-R+3;u<x+R;u+=9)box(u,v+3,1.8,1.8,rim)
   }
   for(let i=-2;i<=2;i++){
    const a=x+i*R*.32;line(a,y-4,a+4,y-R*(1-.073*i*i),ink,2)
   }
  }
  // Bone braces grow out of the side of the accumulator. Two angular lit
  // planes, tapering to the same tip, keep the ribs solid at small scale.
  function ribs(x,y,s){
   c.save();c.translate(x,y);c.scale(s,1);
   for(let i=0;i<5;i++){
    const u=94+i*4,v=-83+i*23;
    poly([4,i*18,45,i*18-4,78,v+47,u,v,92,v+53,68,v+83,32,i*18+18,4,i*18+15],'#917042',ink,3);
    poly([6,i*18+1,45,i*18-3,78,v+48,u,v,84,v+53,45,i*18+4,5,i*18+6],'#d6b578',ink,0);
    line(18,i*18+9,42,i*18+7,brass,2);
   }
   c.restore()
  }
  function station(x,y,s){
   c.save();c.translate(x,y);c.scale(s,1);
   for(let i=0;i<3;i++)line(0,-48,i*14-15,91,ink,i===1?3:2);
   const a=hot?'#bc471c':'#683620';
   poly([-17,88,-8,-15,6,-15,21,88],a);
   for(let i=0;i<6;i++){
    const z=78-i*16,b=16-i*1.85;line(-b,z,b-1,z-16,ink,3);line(b,z,-b+1,z-16,rim,1)
   }
   poly([-21,0,128,-54,123,-41,-25,17],red);
   for(let i=0;i<12;i++){
    const u=-19+i*12,v=-.36*(u+21);
    line(u,v,u+10,v+8,ink,3);line(u,v+12,u+11,v-3,rim,1)
   }
   line(-6,-37,127,-53,ink);line(115,-34,115,23,ink);line(110,-34,110,23,ink);
   poly([106,23,119,23,115,35,110,35],brass)
   c.restore()
  }
  function tenement(x,y,W,slant){
   const top=r()>.5?green:roof,panels=market?red:dark;
   const d=22,V=h+6-y;
   c.save();c.translate(x,y);
   poly([0,0,d,-19,d+W,slant-20,W,slant],top);
   poly([W,slant,W+d,slant-19,W+d,V,W,V],ink);
   poly([0,0,W,slant,W,V,0,V],panels);
   for(let i=4;i<W;i+=7)line(i,slant*i/W,i+18,slant*i/W-17,'#14190d80',1.5);
   for(let v=0;v<V+6;v+=41){
    line(-3,v,W+2,v+slant,ink,7);line(-2,v-2,W+2,v+slant-2,rim,1.4);
    for(let i=8;i<W-12;i+=17){
     const a=v+8+i*slant/W;
     box(i,a,13,23,ink);box(i+1,a+2,11,18,r()>.65?glass:green);
     line(i+6,a,i+6,a+20,ink,1.8);line(i,a+8,i+12,a+8,ink,1.4);
     if(r()>.84)box(i+1,a+2,4,5,sun)
    }
    for(let i=0;i<W;i+=9)line(i,v+26+slant*i/W,i,v+41+slant*i/W,ink,1.5);
    line(-1,v+27,W,v+27+slant,ink,2.6);
    line(-1,v+28,W,v+28+slant,brass,1)
   }
   c.restore()
  }
  c.save();c.translate(0,lift);c.lineJoin='round';c.lineCap='round';
  if(indoor){
   wash(c,0,0,w,h,hot?['#421512','#86331a','#271916']:['#182019','#365036','#16241e']);
   for(let i=0;i<6;i++){
    const x=100+i*220;
    disc(x,190,105,162,dark,ink,8);disc(x,190,89,141,ink,brass,5);
    disc(x,190,78,127,hot?'#9c3919':'#527844',dark,8);fog(c,x,172,125,161,glass,.37);
    for(let u=-3;u<=3;u++){
     const X=x+u*20,Y=66+u*u*6.4;
     line(X,Y,X,304,ink,8);line(X-2,Y,X-2,304,green,2)
    }
    line(x-74,149,x+74,149,ink,10);line(x-74,147,x+74,147,brass,2);
    pipe('M'+(x-94)+' 7v82q0 27 24 27h120q29 0 29 27v163',16,hot?'#69271b':'#4a4124')
   }
   for(const v of [13,43,255])pipe('M0 '+v+'H1280',v===255?37:19);
   const x=410+r()*318; tank(x,142,98);ribs(x,123,-1);ribs(x,123,1);
   chimney(x,17,21,224)
  }else{
   const skyTone=night?['#11121b','#243735','#525635','#383c29']:cold?['#202935','#484f50','#9c9c77','#53615c']:
    late?['#311316','#76221c','#bd5026','#854722']:['#371c19','#93331f','#dc7331','#bb8746'];
   wash(c,0,-lift,w,h+lift,skyTone);
   const x=275+hash(key,44)*700,y=115+(port?15:0);
   fog(c,x,y,179,222,night?'#c5d67a':'#fa922e',.46);
   disc(x,y,53,78,night?'#bfc784':cold?'#d8d796':'#efbc60',null,0);
   for(let j=0;j<82;j++){
    const u=60+r()*w,v=-67+r()*245;
    poly([u-136,v,u-43,v-5,u+8,v-4-r()*9,u+99,v+6,u+53,v+4,u-56,v+2],night?'#111d243d':'#5b221a42',null,0)
   }
   for(let j=0;j<86;j++){
    const u=r()*w,v=93+r()*116,W=8+r()*47;
    box(u,v,W,h-v,night?'#1c27253d':cold?'#343b3d55':'#552b2152');
    if(r()>.37)line(u+3,v,u+4,v-19-r()*52,'#32191192',1.7);
   }
   let u=-38;
   while(u<w){
    const W=42+r()*91,v=172+r()*51,off=r()*24-12;
    tenement(u,v,W,off);u+=W+8+r()*26
   }
   if(port){
    station(204,135,1);station(1010,131,-1);
    tank(557,193,53);chimney(598,96,15,255);chimney(685,62,20,238);
    pipe('M536 292V186Q536 143 572 143H662Q720 143 720 166V233',15)
   }else{
    const u=x>676?335:911;
    tank(u-73,199,67);tank(u+50,179,71);
    chimney(u-65,47,18,274);chimney(u+68,53,17,228);chimney(u+103,107,14,284);
    pipe('M'+(u-147)+' 286v-74q0 -89 98 -89h90q68 0 68 61v73',21);
    ribs(u,138,1);ribs(u,138,-1);
    pipe('M'+u+' 91c38 17 -18 93 2 155',19);
   }
   if(market)for(let i=0;i<7;i++){
    const x=i*193-28,y=178+r()*46;
    poly([x,y,x+83,y-47,x+160,y,x+173,y+25,x-17,y+31],dark);
    for(let j=0;j<8;j++){
     const u=x-16+j*23,f=j*.125;
     poly([x+83,y-45,u,y+28,u+23,y+27],j%2?'#96321c':'#c59c58',ink,1.7)
    }
    line(x+83,y-47,x+83,y-82);line(x+85,y-80,x+116,y-68,red,7)
   }
   if(ice)for(let j=0;j<300;j++){
    const x=r()*w,y=147+r()*150;
    poly([x,y,x+4,y-2,x+2,y+10+r()*24],'#9dc3be9a',null,0)
   }
  }
  if(market)for(let j=0;j<3;j++){
   const x=j*480-75,y=71+r()*34;
   stroke('M'+x+' '+y+'q240 129 480 0',ink,3);
   for(let i=1;i<8;i++){
    const f=i/8,v=y+258*f*(1-f),u=x+480*f;
    line(u,v,u,v+15);disc(u,v+29,10,16,i%3?'#b9361b':'#c99440');
    line(u-5,v+18,u-6,v+34,sun,2);line(u,v+46,u,v+54,brass,3)
   }
  }
  c.restore();
  // One fixed paper tooth, no drifting screen noise. The street never borrows
  // stray lettering or stretched shop fronts from the old atlas.
  c.fillStyle=speck(c);c.fillRect(0,0,w,h+lift);
  c.globalCompositeOperation='destination-in';
  const edge=c.createLinearGradient(0,0,w,0);
  for(const [k,col] of [[0,'#0000'],[.075,'#000'],[.925,'#000'],[1,'#0000']])edge.addColorStop(k,col);
  rect(c,0,0,w,h+lift,edge);
  wash(c,0,0,w,h+lift,['#0000','#000','#000','#000','#000','#000']);
  c.globalCompositeOperation='source-over';
  return flues
 }
 function exhaust(c,flues,t,low){
  const alpha=c.globalAlpha;
  const n=low?3:6;
  for(const f of flues){
   for(let i=0;i<n;i++){
    const age=(t*.43+i/n+f.phase)%1,R=f.R*(.4+age*.95);
    const x=f.x+age*(21+sin(t*1.3+i)*10)+age*age*47,y=f.y-96*age;
    c.globalAlpha=alpha*(1-age)*.3;c.fillStyle='#281b17';
    c.beginPath();c.ellipse(x,y,R,R*1.31,-.54,0,PI*2);c.fill();
   }
  }
  c.globalAlpha=alpha
 }
 function pavement(c,p,key,wall){
  const w=frontWidth,h=depth,ice=p===tones.ice,furnace=p===tones.foundry;
  // Reflect only painted forms on the terrace.
  if(wall){
   for(let j=0;j<80;j++){
    const f=j/80;
    c.globalAlpha=(1-f)*(ice?.17:.24);
    c.drawImage(wall,0,wall.height-4-f*240,w,3,-f*43+hash(j,key)*14,j*4,w,4);
   }
  }
  c.globalAlpha=1;
  wash(c,0,0,w,h,[p.sky+'44',p.ink+'13','#10181100','#120d1454']);
  for(let i=0;i<24;i++){
   const x=hash(i,key)*w,y=hash(77,i)*h,n=hash(key,i)*93+22;
   for(let k=0;k<18;k++){
    const f=sin(k/18*PI),z=f*(.4+hash(i,k)*.64)*n;
    rect(c,x-z*.5+hash(k,i)*8,y+k*1.8,z,2.1,k%7?'#04110e53':p.glass+'2d');
   }
  }
  // Fractures and mineral deposits cluster around the old room boundaries.
  for(let i=0;i<(ice?42:19);i++){
   let x=hash(i,key+85)*w,y=i%2?h:0;
   const sign=i%2?-1:1,dx=hash(key,i)-.5;
   for(let j=0;j<9;j++){
    const u=x+dx*35+hash(i,j)*29-14,v=y+sign*(5+hash(j,i)*17);
    path(c,x,y,u,v,2.5,ice?'#0728408c':'#0a09097e');
    path(c,x,y-1,u,v-1,1.3,ice?'#bae9f0ac':p.ink+'3a');
    if(j%3===1)path(c,u,v,u-11,v+sign*18,1.2,ice?'#f3ffff8c':'#05050693');
    x=u;y=v;
   }
  }
  for(let i=0;i<110;i++){
   const x=hash(i,key+84)*w,y=(i%2?h:0)+(i%2?-1:1)*hash(i,92)*36;
   const moss=ice?'#f2fff9':furnace?'#ff7823':p===tones.orchard?'#90be4b':'#8e9454';
   fog(c,x,y,42,ice?68:27,moss,ice?.24:.1);
   for(let j=0;j<10;j++)rect(c,x+hash(i,j)*44-23,y+hash(j,i)*36-16,2+j%9,1+j%4,
     j%3?moss+(ice?'66':'36'):'#0b171380');
  }
  c.globalAlpha=.82;rect(c,0,0,w,h,speck(c));
 }
 function surface(p,key,light,room,close){
  if(plate?.room===room&&plate.key===key&&plate.light===light&&plate.close===close)return plate;
  G.Q37Nha?.(plate?.wall,plate?.road);
  const wall=!close&&p!==tones.eclipse&&p!==tones.orchard?tile(frontWidth,frontHeight+(interior(p)?0:headroom)):null;
  const flues=wall?masonry(wall.getContext('2d'),p,key,light):[];
  const road=tile(frontWidth,depth);
  pavement(road.getContext('2d'),p,key,wall);
  return plate={key,room,light,wall,road,close,flues};
 }
 function paint(c,{id,zone,w,h,time,room,project,reduce=false,low=false,light='morning',close=false,props=[]}){
  const p=palette(id,zone),t=reduce?0:time||0;
  if(!current||current.id!==id||current.zone!==zone||current.low!==low||current.reduce!==reduce||current.light!==light)
   current=Object.freeze({id,zone,palette:p,low,reduce,light});
  const {x0,y0,x1,y1}=room,a=project(x0,y0),b=project(x1,y0),d=project(x0,y1);
  let key=444;
  for(let i=0;i<id.length;i++)key=(key*31+id.charCodeAt(i))|0;
  const {wall,road,flues}=surface(p,key,light,room,close);
  const ice=p===tones.ice,hot=p===tones.foundry,under=p===tones.drain;
  tonemap(c,w,h,p,light);
  if(wall&&max(a[1],b[1])>0){
   c.save();
   const slope=(b[1]-a[1])/(b[0]-a[0]),width=max(b[0]-a[0]+280,w*1.21);
   const height=min(320,max(168,width*(interior(p)?.197:.142)))*wall.height/frontHeight;
   c.transform(1,slope,0,1,a[0],a[1]);
   c.translate((b[0]-a[0]-width)/2,-height);
   c.scale(width/wall.width,height/wall.height);
   c.drawImage(wall,0,0);
   if(!reduce&&!document.hidden&&flues.length)exhaust(c,flues,Math.floor((typeof areaTime==='number'?areaTime:t)*24)/24,low);
   c.restore();
  }
  c.save();
  c.transform((b[0]-a[0])/frontWidth,(b[1]-a[1])/frontWidth,
   (d[0]-a[0])/depth,(d[1]-a[1])/depth,...a);
  c.globalAlpha=close?.53:.89;c.drawImage(road,0,0);
  c.restore();
  c.save();
  c.globalCompositeOperation='lighter';
  // Reflections belong to actual lights and shop fronts. Never repeat
  // free-standing objects, even if no scenery is present in an arena.
  for(const obj of props){
   if(!(obj.shop||obj.kind==='lamp'||obj.kind==='demLight'))continue;
   const x=obj.x+(obj.kind==='demLight'?35:obj.shop?obj.w/2:0),y=obj.y+(obj.d||0);
   const [u,v]=project(x,y);
   if(u< -90||u>w+90||v< -128||v>h)continue;
   const col=ice?p.glass:obj.shop?p.bounce:'#ffbb61',pulse=.8+.16*sin(t*2+x);
   fog(c,u,v+12,56,28,col,.24*pulse);
   for(let j=0;j<(low?6:16);j++){
    const k=hash(j,x),s=5+hash(x,j)*25;
    rect(c,u-s*.5+sin(j+t)*3,v+k*72,s,1.8,col+'39');
   }
  }
  for(let i=0;i<(low?3:6);i++){
   const f=hash(i,key+150),[x,y]=project(x0+f*(x1-x0),y0,5);
   if(x< -180||x>w+180||y< -90||y>h+130)continue;
   const pulse=.16+.044*sin(t*1.6+i);
   fog(c,x,y,145,51,p.bounce,pulse);
   if(!low||hot||under||ice)fog(c,x+sin(i+t*.36)*19,y-28,98,40,p.glass,.09);
  }
  if(ice||hot||under)for(let i=0;i<(low?19:54);i++){
   const f=(hash(i,4)+t*(ice?.155:.22))%1;
   const [u,v]=project(x0+(x1-x0)*hash(i,16),y0+(y1-y0)*hash(82,i),130*(ice?1-f:f));
   if(u<0||u>w||v<0||v>h)continue;
   c.globalAlpha=.58*sin(f*PI);
   rect(c,u+sin(i+f*6)*8,v,1.8,ice?2.4:1.5,hot?'#ffa94a':p.glass);
  }
  c.restore();
  G.Q13Street?.paint(c,current,room,project,props);
  stats.rooms++;if(low)stats.low++;
 }
 function hub(c,s){
  const {W:w,plane:h,area,zone=area,day}=s;
  const id=['hem','cau','do99_king','cho','lo81'][zone]||'hem',p=palette(id);
  c.save();
  try{
   c.beginPath();c.rect(0,0,w,h);c.clip();
   // A real approved backdrop plate is already coloured. Keep it visible
   // instead of applying the full generated-stage grade over the illustration.
   const authored=!!s.pics?.[area]?.width;tonemap(c,w,h,p,phase(day),authored);
   stats.street++;
  }finally{c.restore()}
 }
 let time=0,installed=false,disabled=false;
 let lastFrame=0,slow=0,lean=false;
 function lightBudget(){
  if(G.navigator?.maxTouchPoints||VW<680||(typeof enemies!=='undefined'&&enemies.length>9))return true;
  // Native render cadence only. Do not sample damage clocks or adjust the game loop.
  const now=G.performance?.now?.()||0,step=now-lastFrame;lastFrame=now;
  if(step>0&&step<500){
   slow=max(0,min(12,slow+(step>25?1:step<19?-.25:0)));
   if(slow>=7)lean=true;else if(slow<2)lean=false;
  }
  return lean;
 }
 function fault(e){
  disabled=true;stats.faults++;
  G.console?.warn?.('Q444 • Tắt lớp màu môi trường',e);
 }
 function layer(){
  if(disabled||!Q4?.R||!Q4.spec?.theme||!ctx.canvas?.width||typeof ctx.createPattern!=='function')return;
  const low=lightBudget();
  ctx.save();
  try{
   paint(ctx,{id:Q4.spec.theme,zone:Q4.zone,w:VW,h:VH,time,room:Q4.R,project:pr,reduce:reduced(),low,light:clock(),
    close:!!G.QClose99?.active,props:typeof buildings==='undefined'?[]:buildings});
  }catch(e){fault(e)}finally{ctx.restore()}
 }
 function install(){
  if(installed||typeof drawGround!=='function'||typeof pr!=='function'||typeof Q4==='undefined')return;
  const ground=drawGround,weather=G.Q81Weather,fx=G.Q59FX,street=G.QPho991;
  // At most one pass per frame. The close camera bypasses Q81Weather.
  let pending=false;
  const before=fn=>function(){
   if(pending){pending=false;layer()}
   return fn.apply(this,arguments);
  };
  drawGround=function(t){
   time=t;pending=true;
   try{return ground.apply(this,arguments)}finally{pending=false}
  };
  if(weather?.paint)weather.paint=before(weather.paint);
  if(fx?.floorImpact)fx.floorImpact=before(fx.floorImpact);
  if(street?.backdrop){
   const old=street.backdrop;
   street.backdrop=function(c,s){
    const painted=old.apply(this,arguments);
    if(painted&&!disabled&&c.canvas?.width&&typeof c.createPattern==='function'){
     try{hub(c,s)}catch(e){fault(e)}
    }
    return painted;
   };
  }
  installed=true;
 }
 G.V10World=Object.freeze({paint,hub,install,palette,phase,get installed(){return installed},
  get current(){return current},get stats(){return {...stats}}});
 install();
})();

// Distant cloudline / neighbourhood fronts / projected ground. Nothing in this
// module owns a clock, a map, a character position or a destination.
(()=>{
 'use strict';
 const G=globalThis;
 if(!G.V10Preview||!G.QPho991||G.V10Pho)return;
 const {min,max,floor,round,sin,cos,PI}=Math;
 const plates=new Map();
 let dusk=0,version=0,errors=0;
 const clamp=x=>max(0,min(1,x));
 function request(name){
  if(!G.V10Private)return;
  const local=name==='drain'?G.QDoArt?.tree:name==='market'?G.QDoArt?.market:null;
  if(local?.naturalWidth)return local;
  if(!plates.has(name)){
   if(plates.size>=2)plates.delete(plates.keys().next().value);
   const im=new Image(); im.decoding='async';
   im.onload=()=>version++;
   im.onerror=()=>{
    errors++;
    im.onerror=()=>{errors++;version++};
    im.src='net40/nho-'+name+'.webp?v=1402';
   };
   im.src='v10-private/'+name+'.webp?v=1402'; plates.set(name,im);
  }
  const im=plates.get(name);return im.complete&&im.naturalWidth?im:null;
 }
 function light(day,t,zone,reduced){
  // The game has two actual shifts. Fade on the day shift only, without
  // advancing the calendar, changing NPC routines or touching the save.
  dusk=day&&!reduced?round(clamp((t-48)/19)*32)/32:0;
  return version+'-'+dusk;
 }
 const fill=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 function wash(c,y,h,w,colors){
  const g=c.createLinearGradient(0,y,0,y+h);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));fill(c,0,y,w,h,g)
 }
 function shine(c,x,y,w,h,col){
  c.save();c.translate(x,y);c.scale(w,h);
  // Cùng một vòng sáng đơn vị cho mỗi màu: giữ lại thay vì tạo mới hàng chục lần mỗi khung.
  let g=sang.get(col);
  if(!g){g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');if(sang.size>63)sang.clear();sang.set(col,g)}
  fill(c,-1,-1,2,2,g);c.restore()
 }
 const sang=new Map();
 function paving(c,area,day,zone=area){
  const w=c.canvas.width,h=c.canvas.height;
  c.save();
  try{
   c.globalCompositeOperation='multiply';fill(c,0,0,w,h,day?(area?'#585c3b':'#456036'):'#859c69');
   c.globalCompositeOperation='source-over';
   let n=4401;
   const rnd=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;
   if(area===1){
    // Deep ink gaps, warped timber grain, iron nails and a painted fishbone.
    // Draw once on the ground atlas instead of painting over the actors.
    for(let y=0,row=0;y<h;y+=24,row++){
     const start=-(row*83%256);
     for(let x=start;x<w;x+=256){
      fill(c,x,y,256,24,rnd()>.43?'#64250033':'#140d0a42');
      fill(c,x,y,256,1.6,'#120d08bd');fill(c,x,y,2,24,'#100b09aa');
      fill(c,x+4,y+2,186+rnd()*58,1.2,'#f6b45768');
      for(let j=0;j<26;j++)fill(c,x+7+rnd()*165,y+2+rnd()*21,6+rnd()*75,.45+rnd(),j%5?'#160c0b62':'#ffbb6146');
      for(let a of [7,248])for(let z of [6,17]){
       fill(c,x+a,y+z,3.3,2.8,'#0a0908dd');fill(c,x+a,y+z,2.8,.9,'#ebac51be')
      }
      if(row%7===2&&x>0&&x<1397&&rnd()<.46){
       c.save();c.translate(x+130,y+12);c.scale(1,.85);
       c.strokeStyle='#e9c5808a';c.lineWidth=1.8;c.beginPath();
       c.moveTo(-29,-9);c.lineTo(-19,0);c.lineTo(-29,9);c.closePath();
       c.moveTo(-19,0);c.lineTo(15,0);c.lineTo(14,-9);c.lineTo(28,-4);
       c.lineTo(21,0);c.lineTo(28,5);c.lineTo(14,9);c.lineTo(15,0);
       for(let v=-12;v<=10;v+=6){c.moveTo(v-4,-7);c.lineTo(v,0);c.lineTo(v-4,7)}
       c.stroke();c.restore()
      }
     }
    }
   }
   G.Q14Paving?.wet(c,w,h,zone,day);
  }finally{c.restore()}
 }
 function bounce(c,{area,day,W,H,plane,camX,project}){
  c.save();
  try{
   c.beginPath();c.rect(0,plane,W,H-plane);c.clip();
   wash(c,plane,H-plane,W,[day?'#210e05bd':'#120d07b8',day?'#2633152a':'#55592e09','#06110d95']);
   const x=project(126,-300).x;
   if(day)shine(c,x,plane+50,W*.47,H*.55,dusk>.5?'#ce2e123a':'#ffd3451b');
   for(let j=-6;j<=6;j++){
    const p=project(j*261+129,-300);
    if(p.x< -105||p.x>W+105)continue;
    const colour=j%3===0?'#acc34a':j%2===0?'#f4521d':'#ffab38';
    shine(c,p.x,plane+9,114,164,colour+'38');
    for(let i=0;i<43;i++){
     const f=(i*.4923+j*3.9),k=sin(f*5.78);
     c.globalAlpha=(1-i/43)*(.10+.16*cos(i*1.72)**2);
     fill(c,p.x-14+k*(7+i*.38),plane+6+i*2.65+k*4,8+34*sin(f)**2,1+Math.abs(k),colour)
    }
    c.globalAlpha=1;
   }
  }finally{c.restore()}
 }
 const old=G.QPho991.backdrop;
 // Ink plates split at the curb. The near wall pans independently
 // of the pavement. Original local projection and all quest points stay put.
 const names=['pho',null,'drain','market','forge'];
 const label=txt=>txt;
 // Both the pier and the trip reflect the actual opposite bank. Break the
 // reflected print into horizontal bands, compressing distant ripples.
 function bank(c,img,x,w,y,h,bottom,sourceY,t,rows,viewport=w){
  c.save();
  // On wide screens continue only the quays. Keep the island and its eye
  // at the original aspect ratio, even when the sky is shallow.
  fill(c,0,0,viewport,y,'#130f0c');
  c.save();
  c.beginPath();c.rect(x-w*.39,0,w*1.78,y+1);c.clip();
  band(c,img,0,sourceY,x,y-h,w,h+1,viewport,false);
  c.restore();
  const water=bottom-y;
  fill(c,0,y,viewport,water,'#111911');
  c.save();c.translate(x,y);c.scale(1,-1);
  const opacity=c.globalAlpha;
  let top=0;
  for(let i=1;i<=rows;i++){
   const n=i/rows,k=n*n,end=Math.ceil(k*water),step=end-top;
   if(step<1)continue;
   const f=i*.91;
   const dx=(3+14*k)*(sin(f+t*1.47)+.67*sin(8.4*f-t*2.2));
   const distance=.85*sourceY;
   const py=sourceY-distance*k;
   c.globalAlpha=opacity*(.67-.37*k+.08*sin(f*3+t));
   c.drawImage(img,0,py,img.width,step*distance/water,dx,-end,w,step+.6);
   top=end;
  }
  c.restore();
  wash(c,y,water,viewport,['#2e37183b','#0b211d5a','#080c0cd1']);
  if(w<viewport){
   // Fall off into pier shadow at either edge of very wide views.
   const shade=c.createLinearGradient(x-w*.18,0,x+w*1.18,0);
   shade.addColorStop(0,'#0b0c09');shade.addColorStop(.2,'#0b0c0900');
   shade.addColorStop(.8,'#0b0c0900');shade.addColorStop(1,'#0b0c09');
   fill(c,0,0,viewport,bottom,shade)
  }
  c.restore()
 }
 // Riveted derrick one pier behind the ropes. Keep its hook off the eye.
 function crane(c,w,p,x){
  const k=min(p/345,w/1040,1.22);
  c.save();c.translate(w*.066-x*.031,p*.887);c.scale(k,k);
  c.lineJoin='round';c.lineCap='round';
  function bar(a,b,d,e,r){
   c.beginPath();c.moveTo(a,b);c.lineTo(d,e);
   c.lineWidth=r+4;c.strokeStyle='#0e0d09';c.stroke();
   c.lineWidth=r;c.strokeStyle='#653621';c.stroke();
   c.lineWidth=1.5;c.strokeStyle='#be8348';c.stroke()
  }
  fill(c,-186,-12,284,17,'#0d0c09');fill(c,-186,-11,283,2,'#a56834');
  for(let i=-74;i<92;i+=18)fill(c,i,-7,3,3,'#90663b');
  for(const i of [-36,0,36])fill(c,i-5,4,12,23,'#14100c');
  bar(-40,-12,0,-183,14);bar(40,-12,0,-183,14);
  bar(-28,-53,26,-95,5);bar(28,-53,-26,-95,5);
  bar(-32,-106,4,-212,4);bar(4,-212,176,-188,2);
  for(let j=0;j<6;j++){
   const a=28*j,b=-112-j*13;
   bar(a,b,a+28,b-33,4);bar(a+28,b-33,a+28,b-13,4)
  }
  bar(-38,-94,178,-177,9);bar(-14,-127,178,-197,8);
  fill(c,-45,-147,83,48,'#140f09');fill(c,-41,-143,75,37,'#602d1d');
  for(const i of [-33,-10,13]){
   fill(c,i,-139,16,19,'#d48937');fill(c,i+1,-137,11,16,'#eeb358');
   fill(c,i+6,-139,2,19,'#482a15');fill(c,i,-134,16,2,'#482a15');
   fill(c,i,-115,3,3,'#b37943')
  }
  bar(-47,-148,40,-148,5);bar(-49,-103,43,-103,6);
  // Hoist, cable and cargo are drawn once per live frame below, not baked
  // into this backdrop which is cached whenever the player stands still.
  fill(c,169,-195,18,6,'#160e0d');fill(c,172,-194,11,2,'#bc7136');
  shine(c,3,-213,28,28,'#fb612aa4');fill(c,0,-216,6,6,'#ffaf67');
  c.restore()
 }
 function wharf(c,{W:w,plane:p,camX:x,day,project,pics,low}){
  const line=p*.745;
  const width=min(max(w*1.12,line*2.83),line*1600/(677-178)),height=width*677/1600;
  const range=max(0,(width-w)*.5-32);
  const left=(w-width)*.5-min(range,max(-range,x*min(.08,.17*w/1080)));
  bank(c,pics[1],left,width,line,height,p+2,677,0,low?19:36,w);
  wash(c,0,line,w,day?['#3d29293d','#5f362111','#030f111e']:['#0a070a9a','#28040e45','#0f1a1809']);
  const mx=left+.523*width;
  shine(c,mx,line+25,46,56,'#87c42e36');
  for(let i=0;i<83;i++){
   const j=i*.239,k=sin(i*2.26);
   const y=line+(p-line)*(.09+.86*sin(j)**2);
   fill(c,mx+k*33,y,4+17*cos(j)**2,1.18,i%6?'#aec1555a':'#fff7ac96')
  }
  crane(c,w,p,x);
  // Mooring ropes sag with distance. Posts share the hero's projection.
  for(let i=-12;i<12;i++){
   const a=project(i*217,-325,54),b=project((i+1)*217,-325,54);
   if(b.x< -35||a.x>w+35)continue;
   const k=a.k,d=(b.x-a.x)/k;
   c.save();c.translate(a.x,p);c.scale(k,k);
   c.strokeStyle='#0d0b09';c.lineWidth=6;c.beginPath();c.moveTo(0,-52);
   c.quadraticCurveTo(d*.47,-14,d,-52);c.stroke();
   c.lineWidth=1.35;c.strokeStyle='#a9672c';c.stroke();
   fill(c,-11,-72,21,73,'#0c0c09');fill(c,-8,-69,14,69,'#493123');
   fill(c,-7,-68,2,65,'#9e6036');fill(c,-3,-51,3,37,'#251b0f');
   for(const z of [-70,-58,-54,-50,-13]){
    fill(c,-13,z,25,4,'#17130c');fill(c,-11,z,17,1.6,'#b48850')
   }
   if(i%3===0){
    // A pair of worn copper jaws protects each lamp from the tide.
    c.strokeStyle='#130e09';c.lineWidth=2;c.fillStyle='#865327';
    c.beginPath();c.moveTo(-14,-68);c.lineTo(-25,-79);c.lineTo(-29,-101);
    c.lineTo(-19,-93);c.lineTo(-20,-100);c.lineTo(-12,-94);c.lineTo(-10,-77);
    c.lineTo(7,-76);c.lineTo(19,-86);c.lineTo(25,-86);c.lineTo(14,-70);
    c.closePath();c.fill();c.stroke();
    fill(c,-21,-91,3,7,'#eca14b');fill(c,-17,-84,3,6,'#c27d39');
    c.beginPath();c.moveTo(-10,-94);c.lineTo(-21,-101);c.lineTo(-5,-111);
    c.lineTo(13,-110);c.lineTo(29,-95);c.lineTo(15,-98);c.lineTo(12,-93);
    c.lineTo(7,-99);c.lineTo(-8,-99);c.closePath();c.fill();c.stroke();
    fill(c,3,-107,5,3,'#fbc454');
    fill(c,-8,-100,15,31,'#090807');fill(c,-5,-96,10,22,'#ffb02b');fill(c,-3,-95,5,16,'#fff780');
    fill(c,-11,-102,21,4,'#22150f');fill(c,-5,-105,11,2,'#805121');
    shine(c,0,-86,79,77,'#ff942e69')
   }
   c.restore()
  }
 }
 // Alternate edges in world space. The turn must stay put while walking
 // through x=0, even if the leftmost visible tile has a negative index.
 function band(c,im,top,srcHeight,sx,y,span,height,w,pole){
  const ratio=im.naturalWidth/1600,inset=pole?20*ratio:0;
  for(let i=floor(-sx/span);sx+i*span<w;i++){
   const u=sx+i*span,flip=i%2!==0;
   c.save();c.translate(u+(flip?span:0),y);if(flip)c.scale(-1,1);
   c.drawImage(im,inset,top*ratio,im.naturalWidth-2*inset,srcHeight*ratio,-.5,0,span+1,height);c.restore();
  }
  if(!pole)return;
  for(let x=sx+Math.ceil((-200-sx)/span)*span;x<w+200;x+=span){
   c.save();c.translate(x,y+height);const k=height/425;c.scale(k,k);
   c.strokeStyle='#130f0c';c.lineWidth=2.6;
   for(let j=0;j<3;j++){
    const z=-349+j*21;c.beginPath();c.moveTo(-217,z-28+j*8);
    c.quadraticCurveTo(-126,z+48,1,z);c.quadraticCurveTo(82,z+42,178,z-15);
    c.lineTo(204,z-26);c.stroke();
   }
   c.rotate(-.017);fill(c,-8,-434,15,434,'#130e0b');fill(c,-5,-414,3,393,'#754121');
   for(const z of [-353,-330,-310,-246,-39,-24]){
    fill(c,-11,z,20,7,'#120e0a');fill(c,-9,z+1,14,2,'#925d32');
   }
   fill(c,-22,-256,41,5,'#19130c');fill(c,-18,-252,13,19,'#261408');
   fill(c,-16,-250,9,14,'#f7bc5c');shine(c,-12,-241,54,43,'#ff8a295e');c.restore()
  }
 }
 function scenery(c,id,p,h,fore){
  if(!G.V10Private)return false;
  if(id!==1||fore)return true;
  // Leave a shrine at exactly the original incense and action anchor.
  c.save();c.translate(p.x,p.y);c.scale(h/154,h/154);
  function bar(x,y,w,h,tint='#544128'){
   fill(c,x-1,y-1,w+2,h+2,'#080904');fill(c,x,y,w,h,tint);fill(c,x,y,w,1,'#ceb263');fill(c,x+1,y,1,h,'#826637')
  }
  function disc(x,y,r,col){
   c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill();c.strokeStyle='#100c06';c.stroke()
  }
  bar(-36,-8,72,8);bar(-30,-16,60,8);
  bar(-22,-105,44,88,'#191808');
  for(let i of [-1,1]){
   bar(i*26-4,-113,8,96,'#71321b');
   for(let j=0;j<5;j++)bar(i*26-6,-110+j*21,12,4);
   bar(i*31-3,-118,6,49);bar(i*31-4,-90,8,17,'#c65218')
  }
  disc(0,-100,30,'#77582d');disc(0,-100,25,'#382713');disc(0,-99,20,'#1c160d');
  for(let i=0;i<12;i++)disc(26*sin(i*PI/6),-100+26*cos(i*PI/6),1.65,'#cab259');
  bar(-39,-116,78,5);bar(-31,-123,62,6);bar(-19,-130,38,6);bar(-7,-136,14,6);
  disc(0,-98,11,'#ad6226');bar(-14,-93,28,4);disc(0,-86,3,'#ffad3f');
  bar(-28,-59,56,5);bar(-14,-66,28,6,'#8c3c18');bar(-17,-67,34,2,'#f4b24a');
  for(let i=-1;i<2;i++)bar(i*7-1,-78,2,12,'#ff9d26');
  shine(c,0,-70,57,67,'#ff600862');
  c.restore();return true
 }
 // People going about their business behind the interactable residents.
 // Small cached poses keep the crowd inexpensive on mobile.
 const walkers=new Map(),MAX_WALKERS=96;
 let haze;
 const ambientStats={zone:-1,draws:0,residents:0,machinery:0,steam:0};
 const ease=u=>(u=clamp(u),u*u*(3-2*u));
 function pedestrian(c,x,y,h,i,t,dir,reduce,walking=true,alpha=1){
  const frame=reduce?0:floor((t*7/(PI*2)%1)*12),key=[i,walking&&!reduce?1:0,frame].join('/');
  let cell=walkers.get(key);
  if(!cell){
   // Recycle one small sprite surface, never keep a canvas per person per zone.
   if(walkers.size>=MAX_WALKERS){
    const old=walkers.keys().next().value;cell=walkers.get(old);walkers.delete(old);
    cell.width=176;
   }else{cell=document.createElement('canvas');cell.width=176;cell.height=229}
   const g=cell.getContext('2d');g.setTransform(2.2,0,0,2.2,0,0);
   G.V10Residents.draw(g,40,101,95,i,frame*PI/42,walking&&!reduce,1);
   walkers.set(key,cell);
  }else{walkers.delete(key);walkers.set(key,cell)}
  c.save();c.translate(x,y);c.scale(dir,1);c.globalAlpha*=alpha;
  c.drawImage(cell,-.421*h,-1.06*h,.842*h,1.094*h);c.restore()
 }
 // Shared small plume. Its colour follows the district, the texture remains
 // the same worn print: no DOM overlay, no new image requests or gameplay RNG.
 function plume(c,p,phase,color,small){
  if(!haze){
   haze=document.createElement('canvas');haze.width=haze.height=64;
   const b=haze.getContext('2d'),g=b.createRadialGradient(31,35,3,32,32,30);
   g.addColorStop(0,'#f0d9ab99');g.addColorStop(.42,'#d8c9b04c');g.addColorStop(1,'#a3b8a600');
   b.fillStyle=g;b.fillRect(0,0,64,64);
  }
  for(let j=0;j<(small?3:5);j++){
   const u=(phase+j*.19)%1,k=p.k*(14+u*40),a=(1-u)*ease(u/.14);
   c.globalAlpha=.46*a;
   c.drawImage(haze,p.x+sin(u*6.2+phase)*18*p.k-k,p.y-(u*92+12)*p.k-k,k*2,k*2);
  }
  c.globalAlpha=1;
  const g=c.createLinearGradient(p.x,p.y-20*p.k,p.x,p.y+2*p.k);
  g.addColorStop(0,color+'00');g.addColorStop(1,color+'70');
  fill(c,p.x-3*p.k,p.y-20*p.k,6*p.k,22*p.k,g);
 }
 function hoist(c,s){
  const {W:w,plane:p,camX:x,t,reduce}=s;
  const k=min(p/345,w/1040,1.22);
  // Match the exact crane anchor in wharf(). Pause while a crate is being
  // handled, lift, travel up, lower and pause; do not move the factory itself.
  const u=reduce?0:(t%16)/16,load=u>.08&&u<.83;
  const motion=ease((u-.09)/.28)*(1-ease((u-.51)/.3));
  const top=-192,hook=-104-motion*48,sway=reduce?0:sin(2*PI*u)*4;
  c.save();c.translate(w*.066-x*.031,p*.887);c.scale(k,k);
  c.strokeStyle='#100c09';c.lineWidth=3;
  for(let q of [174,181]){
   c.beginPath();c.moveTo(q,top);c.lineTo(q+sway,hook);c.stroke();
   c.strokeStyle='#b07b45';c.lineWidth=1;c.stroke();c.lineWidth=3;c.strokeStyle='#100c09';
  }
  const a=178+sway;
  fill(c,a-9,hook-5,18,13,'#160e0d');fill(c,a-6,hook-3,11,6,'#bc7136');
  c.beginPath();c.moveTo(a,hook+8);c.bezierCurveTo(a,hook+19,a-22,hook+29,a+3,hook+26);
  c.lineTo(a+8,hook+17);c.lineWidth=5;c.strokeStyle='#100c09';c.stroke();
  if(load||reduce){
   c.beginPath();c.moveTo(a,hook+22);c.lineTo(a-19,hook+35);c.lineTo(a+19,hook+35);c.closePath();
   c.lineWidth=1.3;c.strokeStyle='#c09656';c.stroke();
   fill(c,a-20,hook+35,40,23,'#18100b');fill(c,a-18,hook+36,36,20,'#66472d');
   fill(c,a-18,hook+36,36,2,'#b18a55');
   for(let j=-16;j<16;j+=6)fill(c,a+j,hook+39,1,15,'#382511');
   for(let j of [-14,13]){fill(c,a+j,hook+35,3,23,'#2b2117');fill(c,a+j+1,hook+36,1,20,'#c19161')}
  }
  c.restore();ambientStats.machinery++;
  // Softly broken reflections move independently of cached island print.
  c.save();c.beginPath();c.rect(0,p*.745,w,p*.255);c.clip();
  for(let i=0;i<(s.low?8:16);i++){
   const y=p*.75+(i%4)*p*.053,xx=w*.5+(i*119-x*.15)%w;
   c.globalAlpha=.16+.09*sin(t*2+i);
   fill(c,xx+sin(t*.8+i)*10,y,16+(i%3)*9,1.1,'#c5c18a');
  }
  c.restore();
 }
 function spinningFan(c,s){
  const b=muralBox(s);
  // The fan is already printed at (1112,208) in market.webp. Repaint only
  // within its own dark hub; respect the same flipped tile and crop.
  const y=(208-b.top)*b.scale;
  if(y<0||y>s.plane)return;
  for(let i=floor(-b.start/b.span);b.start+i*b.span<s.W;i++){
   const flip=i%2!==0,xx=b.start+i*b.span+(flip?1580-1112:1112-20)*b.scale;
   const r=12*b.scale;if(xx+r<0||xx-r>s.W)continue;
   c.save();c.translate(xx,y);c.scale(flip?-b.scale:b.scale,b.scale);
   c.beginPath();c.arc(0,0,12,0,PI*2);c.clip();
   c.fillStyle='#25231a';c.fillRect(-13,-13,26,26);
   c.rotate(s.reduce?0:s.t*2.1);
   for(let j=0;j<6;j++){
    c.rotate(PI/3);c.fillStyle='#8f7750';
    c.beginPath();c.moveTo(2,-2);c.lineTo(11,-5);c.lineTo(10,1);c.lineTo(4,4);c.closePath();c.fill();
    c.fillStyle='#c09c65';c.fillRect(6,-3,5,1);
   }
   c.fillStyle='#2c2417';c.beginPath();c.arc(0,0,3.6,0,PI*2);c.fill();
   c.restore();ambientStats.machinery++;
  }
 }
 // At the quay the moving crowd shares the depth queue with the gate
 // and the player. Streets without an obstacle keep their original pass.
 function passer(c,s,x,z,height,id,dir,moving){
  const p=s.project(x,z),h=height*p.k;
  if(p.x< -h||p.x>s.W+h)return;
  function draw(){
   shine(c,p.x,p.y,17*p.k,4.5*p.k,'#070602d8');
   pedestrian(c,p.x,p.y,h,id,s.t,dir,s.reduce,moving);
  }
  if(s.actors)s.actors.push({kind:'walker',x,z,hem:draw});
  else draw();
  return true;
 }
 function localLife(c,s,small){
  const {project,zone,W:w,t,reduce}=s;
  if(!project||![1,3].includes(zone))return;
  if(zone===1)hoist(c,s);
  else if(request('market'))spinningFan(c,s);
  const sites=zone===1?
   [[-410,-274],[337,-280],[951,-280]]:
   [[-867,-266],[458,-270],[711,-260]];
  for(let i=0;i<sites.length;i++){
   if(small&&i===2)continue;
   const a=project(sites[i][0],sites[i][1],40);
   if(a.x< -60||a.x>w+60)continue;
   plume(c,a,(t*.19+i*.31)%1,zone===1?'#a5a98b':'#e1af66',small);ambientStats.steam++;
  }
  if(!G.V10Residents)return;
  // Service NPC positions and triggers remain unchanged. Background shifts
  // use the existing anonymous resident rigs, scaled by native projection.
  const routes=zone===1?
    [[s.labGate?-842:-462,-247,142,9,0],[-82,-250,95,5,3],[658,-235,145,22,7]]:
    [[-799,-246,115,10,0],[310,-246,78,1,5],[768,-236,108,20,9]];
  for(let i=0;i<routes.length;i++){
   const [home,z,span,id,offset]=routes[i],u=reduce?0:((t+offset)%18)/18;
   const out=ease((u-.12)/.23)*(1-ease((u-.58)/.22)),dir=u<.58?1:-1;
   const moving=!reduce&&(u>.12&&u<.35||u>.58&&u<.80);
   if(passer(c,s,home+span*out,z+9*out,i===1?91:106,id,dir,moving))ambientStats.residents++;
  }
 }
 function people(c,s){
  if(!G.V10Private)return;
  const {W:w,H:h,t,plane:p,camX:x,zoom,zone,reduce,low}=s;
  const small=low||w<660,k=min(1.5,max(.68,zoom*.94));
  ambientStats.zone=zone;ambientStats.draws++;ambientStats.residents=ambientStats.machinery=ambientStats.steam=0;
  c.save();
  try{
   localLife(c,s,small);
   for(let i=0;i<12;i++){
    const pos=w*.5+(263*i-1390-x)*.79;
    if(pos< -100||pos>w+100)continue;
    shine(c,pos,p+11,96,23,'#ecc34438');
    if(!small&&zone!==1&&zone!==3){
     const u=(t*.23+i*.271)%1;
     shine(c,pos+sin(u*6)*16,p-91*u,21+u*36,21+40*u,'#e2d8b116')
    }
   }
   if(!G.V10Residents)return;
   // Two sidewalk lanes, everybody whole and the same size as the named
   // residents. Equal gaps and one pace per lane: nobody merges into anybody.
   const n=(zone===1||zone===3?3:4)+min(small?1:3,Math.floor((s.level||0)/12));
   ambientStats.walkers=n;ambientStats.vehicles=s.vehicles||0;
   if(!s.project)return;
   const loop=2700;
   for(const [lane,z,dir,pace] of [[0,-272,1,27],[1,-246,-1,23]])for(let i=0;i<n;i++){
    const at=((i*loop/n+lane*loop/n*.46+(reduce?0:t*pace*dir))%loop+loop)%loop-loop/2;
    const track=s.labGate?s.labGate.lane(at,z,46,lane?116:72):z;
    passer(c,s,at,track,98+(i*7+lane*3)%4*3,(i*7+lane*11+zone*5)%36,dir,true);
   }
  }finally{c.restore()}
 }
 function muralBox(s){
  const {W:w,H:h,plane:p,camX:x,zone,zoom}=s;
  const cut=[619,622,566,552,622][zone]||620;
  const target=max(w*1.04,h*1.36)*(1+.24*(zoom-1));
  const height=max(cut-260,min(cut,(p+1)*1560/target));
  const tw=(p+1)*1560/height,start=(w-tw)*.5-x*.32;
  return {top:cut-height,height,span:tw,start,scale:(p+1)/height};
 }
 function groundArt(zone){return G.QStreetGround1459?.valid(zone)?request(names[zone]):null}
 function groundLights(s){
  const survey={0:[[300,550,.45],[899,555,.45],[72,365,1],[628,485,.9],[980,491,.9],[1268,286,.85,1]],3:[[168,403,.9],[574,405,.9],[645,167,.57],[814,257,.67],[995,206,.63],[1220,383,1,1],[1508,385,.82]],4:[[128,219,.82],[1276,376,1],[840,510,1.3]]};
  const b=muralBox(s),anchors=survey[s.zone]||[],out=[];
  for(let i=Math.floor(-b.start/b.span)-1;b.start+i*b.span<s.W+b.span;i++){
   const u=b.start+i*b.span,flip=i%2!==0;
   for(const [x,y,p,green] of anchors){
    if(y<b.top||y>b.top+b.height)continue;
    const f=(x-20)/1560;out.push({x:u+(flip?1-f:f)*b.span,scale:b.scale,power:p,green:!!green,seed:x+i*17});
   }
  }
  return out
 }
 function mural(c,s,front){
  const {W:w,H:h,plane:p,camX:x,zone,day,zoom}=s;
  // Anchor the curb to the floor, preserving landmarks between rows 260 and
  // 550. The live fan uses the same crop and mirrored tile geometry.
  const b=muralBox(s);
  band(c,front,b.top,b.height,b.start,0,b.span,p+1,w,true);
  if(zone!==2){
   if(day){
    c.globalAlpha=1-dusk;
    wash(c,0,p,w,['#49333230','#d9a5580b','#1d312719']);
    shine(c,w*.66-x*.08,p*.195,150,86,'#ffd44528');
    c.globalAlpha=dusk;
    wash(c,0,p,w,['#19243280','#832f2345','#31221d13','#1024234d']);
    shine(c,w*.66-x*.08,p*.22,180,67,'#e98d423a');
    c.globalAlpha=1;
   }else{
    wash(c,0,p,w,['#060914ac','#09111263','#10181133','#12231212','#12101000']);
   }
  }
 }
 G.QPho991.backdrop=function(c,s){
  const {day,zone,plane:p,W:w}=s;
  const front=zone!==1&&request(names[zone]);
  c.save();
  try{
   c.beginPath();c.rect(0,0,w,p+1);c.clip();
   if(zone===1&&s.pics?.[1]?.naturalWidth){wharf(c,s);return true}
   if(front){mural(c,s,front);return true}
   // Never show the market behind the foundry while its plate decodes.
   // The load counter invalidates the still frame, including reduced motion.
   if(G.V10Private){
    wash(c,0,p+1,w,['#191512','#34281b','#141e17']);
    return true;
   }
   const done=old.apply(this,arguments);
   if(done){
    c.globalCompositeOperation='multiply';fill(c,0,0,w,p,day?'#ffbc73':'#c09972');
    c.globalCompositeOperation='source-over';
    wash(c,0,p,w,day?[dusk>.5?'#c11915bb':'#fa6a1ae0','#d3281426','#310b0f4b']:['#020407db','#0008090c','#1015055e']);
   }
   return done
  }catch(e){errors++;return old.apply(this,arguments)}
  finally{c.restore()}
 };
 if(G.V10Private)request('pho');
 G.V10Pho=Object.freeze({tha(){G.Q37Nha?.(...walkers.values());walkers.clear()},light,paving,bounce,bank,groundArt,groundLights,stride:295*.218*2,figure:.86,people,scenery,name:label,get stats(){return {version,dusk,errors}},get ambient(){return {...ambientStats,cachedWalkers:walkers.size}}});
})();

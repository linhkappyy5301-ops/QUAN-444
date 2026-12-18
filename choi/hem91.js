// Tôn Đản, mưa khuya. Draw only in whole pixels, at the scale of the title sprites.
// One fixed street for each aspect ratio. The rain, steam and reflections share its coordinates.
(()=>{
 'use strict';
 const D=document,V=D.getElementById('quan91'),title=D.getElementById('titleScreen'),overlay=D.getElementById('overlay');
 if(!V?.getContext||!title||!overlay||!window.ResizeObserver)return;
 const C=V.getContext('2d'),S=D.createElement('canvas'),B=S.getContext('2d');
 if(!C||!B)return;
 const {round:r,sin,cos,abs,PI,max,min}=Math;
 const media=matchMedia('(prefers-reduced-motion:reduce)');
 let w,h=270,X,g=B,seed,prev=0,frame=0,time=0,stat=false,visible=false,ready=false;
 const night='#09151e',lamp='#fff4bf',iron='#18202a',red='#d95031';
 function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const num=a=>Math.floor(a*rng()),pick=a=>a[num(a.length)];
 function dot(x,y,c,a=1,b=1){g.fillStyle=c;g.fillRect(r(x),r(y),r(a),r(b))}
 function ln(x,y,u,v,c,s=1){
  const n=max(abs(u-x),abs(v-y),1);
  for(let j=0;j<=n;j++)dot(x+(u-x)*j/n,y+(v-y)*j/n,c,s,s)
 }
 function fade(x,y,a,b,colors,horiz=false){
  const l=g.createLinearGradient(x,y,horiz?x+a:x,horiz?y:y+b);
  colors.forEach((c,i)=>l.addColorStop(i/(colors.length-1),c));dot(x,y,l,a,b)
 }
 function light(x,y,a,c,k=1){
  g.save();g.translate(r(x),r(y));g.scale(1,k);
  const l=g.createRadialGradient(0,0,0,0,0,a);l.addColorStop(0,c);l.addColorStop(1,c.slice(0,7)+'00');
  dot(-a,-a,l,2*a,2*a);g.restore()
 }
 function text(s,x,y,a,size,col,face='Bang91'){
  g.font='700 '+size+'px '+face+',sans-serif';g.textAlign='center';g.textBaseline='alphabetic';
  g.fillStyle=col;g.fillText(s,r(x),r(y),a)
 }
 function wire(x,y,u,v,fall,c=night){
  const n=max(1,r(u-x));let last=y;
  for(let i=1;i<=n;i++){
   const p=i/n,Y=y+(v-y)*p+4*fall*p*(1-p);
   ln(x+i-1,last,x+i,Y,c);last=Y
  }
 }
 function wear(x,y,a,b,n,cols){
  for(let i=0;i<n;i++)dot(x+num(a),y+num(b),pick(cols),1+num(4),1+num(2))
 }
 function branch(x,y,a,b,n,flowers=false){
  for(let j=0;j<n;j++){
   const t=rng()*6.28,rad=Math.sqrt(rng()),u=x+a*rad*cos(t),v=y+b*rad*sin(t);
   const c=pick(v>y?['#102021','#152c26','#22382b']:['#1c3526','#365333','#627233','#485e2c']);
   dot(u,v,c,2+num(4),2);dot(u+1,v-1,c,2);
   if(flowers&&rng()<.23){dot(u,v,pick(['#ee693f','#e94853','#b72b44']),2);dot(u+1,v+1,'#8d3140',2)}
  }
 }
 function distance(){
  fade(0,0,w,h,['#102431','#276373','#83b0a5','#352e32']);
  for(let i=0;i<3;i++){
   const col=['#315565','#203b4a','#142c39'][i];
   for(let j=-6;j<w;){
    const width=8+num(24),y=27+i*33+num(52);
    dot(j,y,col,width,192-y);dot(j,y-1,'#132935',width);
    dot(j+3,y-5,col,width/2,6);dot(j+6,y-15,col,1,12);
    if(i<2)dot(j+6,y-16,'#ef7551',1,1);
    for(let a=j+2;a<j+width-3;a+=5)for(let b=y+4;b<185;b+=6){
     if(rng()<.59)dot(a,b,pick(['#eaae70','#42717b','#173244','#d77748','#569499']),2,3)
    }
    if(i===2){
     dot(j+1,y+28,'#112232',width-2,2);dot(j+width-3,y,'#121d28',2,95);
     if(rng()<.55)dot(j+2,y+10,'#ffc389',7,2)
    }
    j+=width+num(3)
   }
   fade(0,16,w,181,['#45687800','#46808435','#b5e9c381'])
  }
  // High rise, staggered floors and antenna.
  const q=X-62;
  for(let i=0;i<8;i++){
   const a=q+i,b=123-i*11,l=24-2*i;
   dot(a,b,'#204655',l,12);dot(a+2,b,'#3c6874',l-5,10);
   for(let j=0;j<11;j+=3)dot(a+1,b+j,j===3?'#72b2b3':'#264958',l,1)
  }
  dot(q+12,26,night,1,20);dot(q+12,25,'#ff7249',1,2);
  dot(q+9,56,'#182e37',20,2);ln(q+21,62,q+28,58,iron);
  light(q+15,169,72,'#6eede677');
  // Side streets diminish towards a single vanishing point behind the lamppost.
  for(let i=0;i<7;i++){
   const a=X-67-i*16,b=123-i*17,l=16+i*5;
   dot(a-l,b,'#152f38',l+1,201-b);dot(a-l,b,'#213845',l-3,184-b);
   for(let z=b;z<184;z+=22+i){
    dot(a-l-3,z,night,l+7,4);dot(a-l-1,z+4,'#2e4652',l,1);
    dot(a-l+4,z+7,'#090f19',l-9,11);
    dot(a-l+5,z+8,pick(['#552e28','#c27038','#af5235','#1a2e38']),l-13,8);
    dot(a-l+7,z+8,'#ffc46566',l-16,2);
    for(let k=0;k<l-9;k+=6)dot(a-l+4+k,z+8,night,1,11);
    dot(a-l,z+16,night,l,1)
   }
   dot(a,b+16,'#1f1c23',4+i,17+4*i);
   dot(a+1,b+17,pick(['#e75532','#a02a24','#248783']),2+i,14+4*i);
   for(let f=0;f<3;f++)dot(a+2,b+19+f*(4+i),lamp,i+1,2);
   if(i%2===1)branch(a-l+6,b,9,5,31)
  }
  fade(0,112,w,91,['#1f506600','#29868332','#b4e6d555']);
  for(const [a,b,k] of [[X-71,164,1],[X-52,173,1],[X-83,135,2]]){
   dot(a,b,'#23383a',k,190-b);ln(a,b,a+5*k,b-4*k,iron,k);
   dot(a+4*k,b-5*k,iron,6*k,k);dot(a+4*k,b-4*k,lamp,6*k,k);
   light(a+7*k,b-4*k,11*k,'#fe992daa')
  }
 }
 function upper(){
  // Plaster and fluted rolling shutter. The balcony plants spill past the canopy.
  dot(X+15,-5,'#18252c',290,211);
  fade(X+16,0,116,203,['#1f3940','#802e24','#783529','#382223','#192028'],true);
  wear(X+15,0,135,160,626,['#231a2659','#da865739','#0a18296c']);
  for(let j=0;j<3;j++){
   const x=X+26+j*35;
   dot(x,0,night,32,60);
   for(let k=0;k<3;k++){
    dot(x+2+k*10,0,j===1?'#fc974d':'#446261',8,55);
    fade(x+2+k*10,0,8,56,j===1?['#451d24','#c55420','#ffd46a']:['#112133','#305258','#122a35'])
   }
   for(let y=4;y<58;y+=22)dot(x,y,night,32,3)
  }
  dot(X+9,60,night,235,11);dot(X+10,62,'#42535c',229,2);
  dot(X+7,35,night,212,3);
  for(let j=0;j<135;j+=7)dot(X+10+j,36,night,2,25);
  for(let j=10;j<134;j+=26){
   dot(X+j,50,'#a45737',16,9);
   branch(X+j+10,48,17,12,80,j<43)
  }
  for(let j=0;j<9;j++){
   const x=X+6+num(20),y=43+num(47);
   ln(x,45,x-2,y,'#243527');branch(x-2,y,6,5,21,true)
  }
  const p=X+24;
  dot(p,94,night,118,110);dot(p+2,98,'#295158',85,103);
  for(let i=0;i<25;i++){
   dot(p+3,100+i*4,'#0f333c',84,2);
   dot(p+3,102+i*4,'#49605b',84);
   if(i%4===1)dot(p+num(76),102+i*4,'#a4764b',4)
  }
  fade(p,96,86,106,['#08232a','#0e1d29ba','#101f2a18','#211d2766','#0b1920b6']);
  for(let i=0;i<4;i++)dot(p-7+2*i,79,['#381c22','#926047','#592e29','#16232c'][i],2,122);
  dot(X+16,201,'#47302a',150,6);dot(X+17,202,'#a45939',148);
  // Corrugated awning and scalloped red valance.
  dot(X+4,87,night,220,12);
  for(let j=0;j<24;j++){
   const a=X+6+j*9;
   for(let i=0;i<15;i++)dot(a+(15-i)*.7,76+i,j%2?'#a24026':'#d18d4c',9);
   dot(a,91,j%2?'#893426':'#fdb35f',9,5);dot(a+1,96,j%2?'#672425':'#c77944',7,1);
   ln(a+9,76,a,90,'#231b2691')
  }
  dot(X+13,75,iron,183,3);
  // Painted box fascia.
  g.save();if(X+128>w){g.translate(X+30,0);g.scale(max(.60,(w-X-31)/98),1);g.translate(-X-30,0)}
  dot(X+30,51,night,98,27);
  dot(X+32,52,'#99382a',94,24);dot(X+33,53,'#e4864d',92);
  dot(X+33,74,'#632821',93);dot(X+32,55,'#ba5e30',1,17);
  text('CƠM TẤM',X+78,71,88,19,'#4b1d19');text('CƠM TẤM',X+78,70,88,19,'#ffe39c');
  wear(X+32,51,91,24,27,['#5923185e','#ffc77947']);g.restore()
 }
 function stand(){
  // Cô Tư's cart. The broth is still hot.
  const a=X+43,y=123;
  dot(a-3,y-4,night,70,5);dot(a-2,y-3,'#b7aa80',68,2);
  dot(a,y,night,64,73);
  for(let i=0;i<3;i++){
   fade(a+2+i*20,y+2,18,34,['#ac4623','#ffc864','#e98b3d','#863524']);
   ln(a+8+i*20,y+2,a+3+i*20,y+21,'#ffec9666',2);
   dot(a+1+i*20,y,'#867e54',1,39)
  }
  for(let i=0;i<5;i++){
   const u=a+27+i*7,b=y+num(5);dot(u,y+1,'#211b28',1,6);
   dot(u-1,b+6,'#81311a',4,10);dot(u,b+7,'#ca5730',3,5)
  }
  for(let y1 of [144,158]){
   dot(a+1,y1,night,63,2);
   for(let j=0;j<4;j++){
    const x=a+6+j*14;
    dot(x,y1-2,lamp,10,1);dot(x+1,y1-1,'#a69a6d',8);
    wear(x+2,y1-5,4,3,9,['#964128','#d75621','#586c27'])
   }
  }
  dot(a-4,160,night,71,36);dot(a-3,161,'#b29964',68,2);
  dot(a,165,'#af3622',61,26);dot(a+2,166,'#ec7138',57,23);dot(a+3,167,'#8a3329',55,21);
  text('CÔ TƯ',a+30,184,51,17,'#ffe3a2');dot(a+2,191,'#753623',60,2);
  for(let j of [a+5,a+55]){
   dot(j-3,194,night,9,10);dot(j-5,196,night,13,6);dot(j,197,'#725448',3,4)
  }
  // Pots, chopsticks and a stack of enamel plates.
  dot(a+2,y-15,'#211f2b',17,11);dot(a+3,y-14,'#b16845',14,9);
  dot(a+5,y-14,'#ffb75f',2,9);dot(a+1,y-16,'#e4904a',18,2);dot(a+7,y-18,iron,5,2);
  for(let j=0;j<3;j++)dot(a+44,y-6-2*j,'#ded9ae',13,1);
  for(let i=0;i<6;i++)ln(a+26,y-4,a+22+i*2,y-15-num(4),'#c57a38');
  dot(a+22,y-11,'#762526',8,7);dot(a+23,y-11,'#c44726',2,6);
  light(a+22,y+16,55,'#ffa3354c');light(a+17,y+9,27,'#ffeb754a');
 }
 function seat(a,y){
  dot(a,y,'#491a23',14,3);dot(a,y,'#e24628',13,2);dot(a+1,y,'#ff9263',10);
  for(let j=0;j<=1;j++){
   const b=a+2+j*8;
   ln(b,y+3,b+(j?2:-2),y+14,'#451a21',3);ln(b,y+2,b+(j?2:-2),y+13,'#a82622',2)
  }
  dot(a+2,y+6,'#892021',10,2)
 }
 function ground(){
  fade(0,187,w,83,['#1a4650','#224b4f','#22212c','#0a1721']);
  dot(0,188,'#20383c',w,2);dot(0,192,'#62a5a5',w);
  wear(0,190,w,80,1400,['#06162456','#0d192d87','#52818746']);
  for(const [x,c,b]of [[X-73,'#54dbdb',34],[X-42,'#ffcc59',9],[X+19,'#d87a3d',31],[X+66,'#f6913e',28],[X-132,'#fc5f48',34]]){
   g.globalAlpha=.45;
   for(let i=0;i<155;i++){
    const v=num(72);
    const a=b*(.3+v/100);
    g.globalAlpha=(1-v/70)*rng()*.66+.03;
    dot(x+num(a*2)-a,193+v,c,1+num(a*.65))
   }
   g.globalAlpha=1
  }
  for(let i=0;i<12;i++)ln(X-144+30*i,204,X-218+i*42,269,'#0c18239a');
  for(let y of [212,235,263]){
   dot(0,y,'#091523a9',w,2);
   for(let j=0;j<40;j++)dot(num(w),y+2,'#a9c4b031',num(10))
  }
  for(let i=0;i<42;i++)dot(0,193+num(74),'#0e1a292b',w)
 }
 function pole(){
  const a=X-40;
  fade(a,26,6,178,['#171f29','#192c35','#4f4842','#724732'],true);
  for(let y of [36,38,47,70,72,98,106,188])dot(a-1,y,night,8,2);
  for(let y of [41,67]){
   dot(a-9,y,night,27,3);
   for(let j=0;j<4;j++){dot(a-8+8*j,y-6,iron,2,6);dot(a-9+8*j,y-6,'#552a27',4,2)}
  }
  dot(a-4,94,iron,12,22);dot(a-3,95,'#415650',9,18);
  for(let i=0;i<8;i++)dot(a-1,98+i*2,'#283439',6);
  dot(a,132,'#d6ac77',5,13);dot(a+1,134,'#913b2c',3,3);dot(a+1,139,'#564437',3,2);
  for(let i=0;i<6;i++){
   const b=29+num(42);
   wire(a+1,b,X+176,4+num(51),21+num(28),'#081522');
   wire(a-215,num(56),a,b,38+num(19),'#0b1923');
   if(i<3)wire(a-104,86+num(15),a,b,20,'#172231')
  }
  for(let j=0;j<2;j++){
   ln(a,75+j*4,a+17,84,night,2);ln(a+15,83,a+28,83,night,2)
  }
  dot(a+16,84,night,17,3);dot(a+18,87,'#ffc56d',14,2);dot(a+19,88,lamp,12);
  for(let j=0;j<111;j++){
   const l=j*.38+4;dot(a+25-l,89+j,'#ffdf8820',l*2)
  }
  light(a+24,89,38,'#f6a536a6');light(a+24,89,16,'#ffdf7699');dot(a+18,88,'#fffede',14,2);
  light(a+34,209,57,'#ffd2786e',.27)
 }
 function poster(){
  const x=X-141;
  // Number plate affixed to a concrete post.
  dot(x,50,night,10,169);dot(x+6,50,'#4a4440',3,168);
  dot(x-23,88,night,56,31);dot(x-22,89,'#d5d6b9',54,29);
  dot(x-21,90,'#244868',52,27);dot(x-20,91,'#183954',50,25);
  text('HẺM',x+5,101,37,10,lamp);
  text('444',x+5,115,44,17,lamp,'Tem91');
  dot(x+6,135,'#bc986d',4,17);dot(x+8,157,'#83452e',2,14);
  for(let i=0;i<2;i++){
   wire(x+2,47+5*i,X+180,46+20*i,7+7*i);
   wire(0,23+4*i,x+3,58+7*i,26)
  }
  branch(x-5,33,48,38,420,true);
  branch(x-28,65,39,19,196,true)
 }
 function paint(){
  const bounds=V.getBoundingClientRect();if(bounds.height<1||bounds.width<1)return;
  w=Math.max(160,Math.min(1024,r(h*bounds.width/bounds.height)));
  V.width=S.width=w;V.height=S.height=h;
  C.imageSmoothingEnabled=B.imageSmoothingEnabled=false;
  const tall=matchMedia('(max-aspect-ratio:10/11)').matches;
  X=r(tall?max(w*.4,min(w*.49,w-110)):max(w*.64,min(w*.701,w-109)));g=B;seed=4245;
  distance();ground();pole();poster();upper();stand();
  seat(X+26,194);seat(X+79,198);
  branch(X+131,156,13,35,114);
  // The far edges of the scene are in shadow, well away from the focus.
  if(!tall)fade(0,0,r(w*.60),h,['#071219','#09161a','#09151bf5','#0a141bd5','#0c192063','#09192300'],true);
  fade(0,0,w,52,['#071322bb','#15192d00']);
  fade(0,210,w,60,['#06192300','#08162224','#08131cb3']);
  overlay.style.setProperty('--pho91','url("'+S.toDataURL()+'")');
  ready=true;draw(time)
 }
 const duy=new Image(),quai=new Image();
 function cat(a,b,t){
  const ink='#1a1820';dot(a,b-6,ink,8,7);dot(a-1,b-10,ink,8,5);
  dot(a,b-12,ink,2,4);dot(a+5,b-12,ink,2,4);
  if(t%5<4.74){dot(a,b-8,'#ffea9a');dot(a+4,b-8,'#ffea9a')}
  dot(a+1,b-5,'#cf9c67',2,5);dot(a,b,'#e9c496',2);
  for(let j=0;j<=7;j++)dot(a+7+j,b-1-j*j*(sin(t*2)*.04+.055),ink,2,2)
 }
 function draw(t){
  if(!ready)return;g=C;g.drawImage(S,0,0);seed=91;
  for(let i=0;i<17;i++){
   const f=(i/17+t*.2)%1;g.globalAlpha=sin(f*PI)*.39;
   dot(X+52+5*sin(t*1.8+f*9)-f*7,106-f*35,'#ffecb9',3+f*4,2)
  }
  g.globalAlpha=1;
  // Puddle: the human and his other form share the same baseline.
  if(quai.naturalWidth){
   for(let i=0;i<47;i++){
    const wave=r(sin(i*.98+t*3.1)+sin(i*.7-t*1.5)*1.4);
    g.globalAlpha=(.69+.14*sin(t*2-i*.4))*(i%5===1?.4:1);
    g.drawImage(quai,0,quai.naturalHeight*(.979-i/49),quai.naturalWidth,quai.naturalHeight/49,X-25+wave,220+i,54,1)
   }
   g.globalAlpha=1;light(X+4,253,15,'#de5944ac',.39);
   dot(X+4,253,'#fd3c27',4)
  }
  light(X,219,44,'#110c1ccd',.12);
  if(duy.naturalWidth){
   const offset=stat?0:r(.65*sin(t*2.5)),split=r(duy.naturalHeight*.61);
   g.drawImage(duy,0,0,duy.naturalWidth,split,X-21,126+offset,42,57-offset);
   g.drawImage(duy,0,split,duy.naturalWidth,duy.naturalHeight-split,X-21,183,42,37);
   if(!stat&&t%8>6.9&&t%8<7.38)light(X+9,147,8,'#ffde8a8d',.35)
  }
  cat(X+28,193,t);
  for(let j=0;j<84;j++){
   const speed=95+num(28),k=num(270),v=(k+speed*t)%270;
   const x=num(w)-v*.084;
   if(x>X+8&&v>88&&v<188&&j%5>1)continue;
   if(v<219)ln(x,v,x-1,v+3+num(6),j%5===1?'#aee2ea4a':'#c6f2f520');
   else if(v<243&&j%3===0){
    const a=(v-219)/24;g.globalAlpha=1-a;dot(x-a*6,217+j%29,'#bee5e980',a*12);
    dot(x-1-a*3,215+j%29,'#ffa37698',2);g.globalAlpha=1
   }
  }
 }
 function run(now){
  frame=0;if(!visible||stat)return;
  if(now-prev>=59){time+=min(.125,(now-prev)/1000);prev=now;draw(time)}
  frame=requestAnimationFrame(run)
 }
 function sync(){
  visible=!D.hidden&&!title.classList.contains('hidden')&&!overlay.classList.contains('hidden');
  stat=media.matches||D.body.classList.contains('ui57-still')||!!D.querySelector('dialog[open]');
  if(!visible||stat){
   cancelAnimationFrame(frame);frame=0;if(visible)draw(time);return
  }
  if(!frame){prev=performance.now();frame=requestAnimationFrame(run)}
 }
 duy.onload=quai.onload=()=>{if(visible)draw(time)};
 duy.src='assets/human-idle.png';quai.src='assets/duy-idle.png';
 new ResizeObserver(paint).observe(V);D.fonts.ready.then(paint);
 const obs=new MutationObserver(sync);
 for(const el of [title,overlay,D.body])obs.observe(el,{attributes:true,attributeFilter:['class']});
 obs.observe(D.documentElement,{attributes:true,subtree:true,attributeFilter:['open']});
 D.addEventListener('visibilitychange',sync);media.addEventListener?.('change',sync);
 paint();sync()
})();

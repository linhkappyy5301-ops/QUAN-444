// QUẬN 444 · ÂM BẢN. The hit cels use impact90's small LRU and game clock.
// The last impression lives only as long as the victory stamp. No second
// timer, combat wrapper, game RNG, full-frame colour filter or pixel reads.
(()=>{
 'use strict';
 const G=globalThis,J=G.Q4J?.state;
 if(!J||!G.Q90Impact||G.Q98Negative||!G.document)return;
 const {min,max,sin,cos,PI}=Math,tau=2*PI;
 const cap=x=>min(1,max(0,x)),out=x=>1-(1-cap(x))**3;
 const low=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const calm=()=>J.reduce||low?.matches;
 const film='#130f18',ember='#f05931',brass='#ffc561',paper='#fff7d0',mint='#73ead2';
 // Faceted chips. One short diagonal for a jab, a hooked wake on a heavy
 // stroke, and the split gold lancet with a stitched fracture on a critical.
 function contact(g,e,t,p,{poly,line,halo,star,fan,curl}){
  const hard=e.strong,crit=e.crit98,i=e.seq%3;
  const f=1-t,u=out(t*2.4),heat=cap(1.14-t*1.77),power=crit?1.36:hard?1:.63;
  const c=crit?brass:p[0],lit=crit?paper:p[2];
  g.translate(0,-e.lift*.92);g.rotate([-.32,.16,-.1][i]);
  halo(g,4,0,68*power,42*power,c,heat*.7);
  if(heat>0){
   const a=-power*(14+27*u)*heat,b=power*(32+44*u),w=(crit?12:hard?8:5)*heat;
   poly(g,film,a-6,5,3,-w-2,b*.46,-w*.64,b+5,-8,b*.38,3,0,w+2);
   poly(g,p[1],a,4,5,-w,b,-7,14,3,0,w);
   poly(g,c,a+4,4,4,-w*.74,b,-7,5,w*.58);
   poly(g,lit,a+7,3,1,-w*.37,b-6,-6,10,w*.27);
   if(crit){
    poly(g,ember,-27,3,-5,0,24,-26,5,1,-16,26);
    poly(g,paper,-16,26,1,-4,23,-25,5,3);
    for(let j=0;j<4;j++)line(g,paper,1.7,21+j*7,2-j*.7,25+j*7,-9-j*.7);
   }
  }
  if(crit||hard){
   const a=-2.54+u*2.71;
   curl(g,p,0,0,15+25*out(t),11+19*out(t),a-2.11,a,5*f,.28);
   fan(g,p,t,-6,1,-3,1.56,5,40,.19*i);
   for(let j=0;j<(crit?6:3);j++){
    const n=j*2.4+.5*i,r=(18+5*j)*out(t*1.32)+6;
    const x=r*cos(n),y=r*.81*sin(n)+t*t*23,d=(7+j%3)*f;
    poly(g,p[1],x-d,y,x,y-d*.44,x+d,y-3,x,y+d*.42);
    poly(g,c,x-d,y,x,y-d*.44,x+d,y-3,x,y);
   }
  }
  fan(g,p,t,4,0,-.44,2.62,crit?10:hard?8:5,57*power,.14*i);
  if(crit)star(g,[c],12,-2,21*heat,.38);
  else if(hard)star(g,p,8,-1,12*heat,.21);
 }
 // The original texture and feet pivot are the same ones used by the boss
 // renderer. Keep one small two-colour contact sheet, never a live actor.
 function develop(im){
  const iw=im?.naturalWidth||im?.width,ih=im?.naturalHeight||im?.height;
  if(!(iw>0&&ih>0))return null;
  const c=document.createElement('canvas'),h=174,w=min(300,Math.round(h*iw/ih));
  c.width=w*2;c.height=h;
  const b=c.getContext('2d');
  for(let n=0;n<2;n++){
   b.save();b.translate(n*w,0);
   b.beginPath();b.rect(0,0,w,h);b.clip();
   b.drawImage(im,0,0,w,h);
   if(!n){
    b.globalCompositeOperation='difference';
    b.fillStyle='#f4fbff';b.fillRect(0,0,w,h);
   }
   const tone=b.createLinearGradient(0,0,0,h);
   tone.addColorStop(0,n?'#fff3af':'#dafaea');tone.addColorStop(.46,n?'#ffb02f':'#45bbc0');
   tone.addColorStop(1,n?'#ba3227':'#204976');
   b.globalCompositeOperation='multiply';b.fillStyle=tone;b.fillRect(0,0,w,h);
   b.globalCompositeOperation='screen';b.fillStyle=n?'#64300b':'#081944';b.fillRect(0,0,w,h);
   b.globalCompositeOperation='destination-in';b.drawImage(im,0,0,w,h);
   // The sewer guardian is cropped flat along the floor of the source
   // texture. Feather the lower edge before separating the emulsion.
   const fog=b.createLinearGradient(0,h*.84,0,h);
   fog.addColorStop(0,'#fff');fog.addColorStop(1,'#fff0');
   b.fillStyle=fog;b.fillRect(0,0,w,h);
   b.globalCompositeOperation='source-atop';b.fillStyle='#0c051d50';
   for(let i=0;i<h;i+=4)b.fillRect(0,i,w,1);
   b.restore();
  }
  return c;
 }
 function seal(s,e){
  G.Q59Sound?.play('negative98',active);
  if(calm())return;
  const song=G.Q4B?.SONGS[e.song],tape=G.Q4DEM_MAPS?.[e.dem];
  const im=song?G.Q67Art?.frame(song.ai):tape?G.Q4SG?.img('assets/tape/monsters/'+tape.monster+'.webp'):assets.boss;
  const key=song?.ai||tape?.monster||e.boss997||'boss';
  const cel=!G.Q444Wanted?.active&&!e.ar&&G.Q14Beasts?.frame(key);
  const art=develop(cel||im);
  if(!art)return;
  const side=song?IX*(player.x-e.x)+IY*(player.y-e.y):player.x-e.x;
  const h=song?min(song.hgt,166):G.Q59Size?.height(tape?e:{type:'boss'})||149;
  s.negative98={art,flip:tape?e.dir||1:side<0?-1:1,z:e.z||0,h};
  // Place just-landed damage amounts beside the film. Keep the spacing
  // chosen by the label pool and leave other enemies' labels untouched.
  const [x]=pr(e.x,e.y);
  const nudge=(x<VW*.56?1:-1)*min(h*.63,VW*.22);
  for(const n of J.nums)if(!n.t&&n.z===(tape?48:118)&&n.y===e.y&&Math.abs(n.x-e.x)<8)n.dx+=nudge;
 }
 function line(g,c,w,x,y,X,Y){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke();
 }
 // Six shutter leaves. Etched scale marks and registration notches are
 // opaque at lock-on, then the camera opens and releases the impression.
 function iris(g,t,r,col){
  g.save();g.rotate(.29*out(t*4)+.21*t);
  const release=out((t-.43)*2.2);
  g.scale(r/100,r/100);
  for(let j=0;j<6;j++){
   g.rotate(PI/3);
   g.beginPath();g.arc(0,0,102,.02,1);g.lineTo(43,71);
   g.lineTo(81,-2);g.closePath();g.fillStyle='#061018ef';g.fill();
   g.beginPath();g.arc(0,0,100,.05,.96);
   g.strokeStyle='#36231e';g.lineWidth=6.5;g.stroke();
   g.beginPath();g.arc(0,0,104,.08,.74);
   g.strokeStyle='#0d090a';g.lineWidth=2;g.stroke();
   g.beginPath();g.arc(0,0,104,.08,.47);
   g.strokeStyle=ember;g.lineWidth=1.5;g.stroke();
   g.beginPath();g.arc(0,0,101,.03,.98);
   g.strokeStyle=col;g.lineWidth=1.35;g.stroke();
   line(g,col,1.4,81,-2,48,63);
   g.save();
   for(let k=0;k<6;k++){
    g.rotate(.149);g.fillStyle=k===2?paper:col;
    g.fillRect(91+(k%3)*2,-.7,k%3?4:8,1.3);
   }
   g.restore();
   const gap=release*20;
   line(g,film,5.6,104+gap,-2,117+gap,1);
   line(g,paper,1.5,106+gap,-2,117+gap,1);
   line(g,ember,2,107+gap,2,111+gap,4);
  }
  g.restore();
 }
 function light(g,x,y,size,color){
  if(size<.6)return;
  line(g,color,1.45,x-size,y,x+size,y);line(g,color,1.45,x,y-size*.72,x,y+size*.72);
  g.fillStyle=paper;g.fillRect(x-1.5,y-1.5,3,3);
 }
 function expose(s){
  const t=s.age,d=s.negative98;
  if(t>1.07||calm()||!inView(s.x,s.y,190))return true;
  const g=ctx,[x,foot]=pr(s.x,s.y,d.z),y=foot-d.h*.49;
  const a=cap((t-.17)/.19),lift=out((t-.45)*1.83),flare=out(t*4);
  const alpha=cap((1.07-t)*3.4),col=a<.43?mint:brass;
  const w=d.art.width/2,h=d.art.height,size=d.h*(1+flare*.12);
  const radius=size*max(.616,.466*w/h)+lift*35;
  g.save();
  try{
   g.translate(x,y);g.globalAlpha=alpha;
   const back=g.createRadialGradient(0,0,4,0,0,radius*1.9);
   back.addColorStop(0,a<.43?'#116974':'#ad4920');back.addColorStop(.43,'#100d19c9');back.addColorStop(1,'#06051200');
   g.fillStyle=back;g.fillRect(-2*radius,-2*radius,4*radius,4*radius);
   g.globalAlpha=alpha*(1-lift*.88);
   iris(g,t,radius,col);
   g.globalAlpha=alpha;
   // Expose one band at a time. Splits follow the original alpha channel.
   g.save();
   g.beginPath();g.arc(0,0,radius*.89+lift*90,0,tau);g.clip();
   g.scale(d.flip*size/h,size/h);
   g.imageSmoothingEnabled=true;
   if(t<.5){
    const wet=Math.round(a*h);
    if(wet<h)g.drawImage(d.art,0,wet,w,h-wet,-w/2,wet-h/2,w,h-wet);
    if(wet)g.drawImage(d.art,w,0,w,wet,-w/2,-h/2,w,wet);
    if(wet&&wet<h)line(g,paper,1.5,-w*.46,wet-h/2,w*.46,wet-h/2);
   }else for(let k=0;k<h;k+=6){
    const r=(k*13%37)/37,z=out((t-.5-.12*r)*2.6);
    g.globalAlpha=alpha*(1-z*.95);
    g.drawImage(d.art,w,k,w,6,-w/2+z*(r-.51)*86,k-h/2-z*(38+r*61),w,6.1);
   }
   g.restore();
   // A hooked, blood-red fracture seals across the film, its staples
   // catching light from left to right as the image develops.
   g.save();g.rotate(-.28);
   const L=radius*(.62+.5*flare),pin=cap((.83-t)*4.5);
   g.globalAlpha=alpha*pin;
   const burn=g.createLinearGradient(0,-16,0,16);
   burn.addColorStop(0,'#ff4a1400');burn.addColorStop(.5,'#ff5c26ae');burn.addColorStop(1,'#ff651500');
   g.fillStyle=burn;g.fillRect(-L,-16,L*2,32);
   line(g,film,7,-L,0,L,0);line(g,ember,4,-L,0,L,0);
   line(g,paper,1.2,-L,1,L,-1);
   for(let j=-5;j<=5;j++){
    const X=L*j/6,dir=j%2?4:-4;
    line(g,film,4.6,X-dir,-6,X+dir,6);line(g,brass,2,X-dir,-6,X+dir,6);
    g.fillStyle=paper;g.fillRect(X-dir-1,-7,2.2,2.2);
    const flicker=cap(1-Math.abs(a*10-5-j)*.6);
    light(g,X-dir,-6,10*flicker,paper);
   }
   g.restore();
   g.textAlign='center';g.textBaseline='middle';g.fillStyle=paper;
   g.font='800 19px "Q444 Ben Tau Punk", QUI, sans-serif';
   g.lineWidth=4;g.strokeStyle=film;
   g.globalAlpha=alpha*(1-lift);
   g.strokeText('444',0,radius*.87);g.fillText('444',0,radius*.87);
   for(let j=0;j<34;j++){
    const u=cap((t-.12-(j%6)*.046)*1.54);
    if(!u||u===1)continue;
    const a=j*2.4+.3,r=d.h*(.23+(.47+j%7*.056)*out(u));
    const X=r*cos(a),Y=r*sin(a)*.77-u*27+u*u*74;
    g.globalAlpha=alpha*sin(u*PI);
    if(j%7===0)light(g,X,Y,8*(1-u),brass);
    else{
     const q=3+j%5,v=sin(u*8+j)*q;
     g.beginPath();g.moveTo(X,Y-q);g.lineTo(X+v,Y+1);g.lineTo(X-1,Y+q);g.closePath();
     g.fillStyle=j%4?col:ember;g.fill();
     line(g,paper,1,X,Y-q,X+v,Y+1);
    }
   }
  }finally{g.restore()}
  return true;
 }
 G.Q98Negative=Object.freeze({contact,seal,expose});
})();

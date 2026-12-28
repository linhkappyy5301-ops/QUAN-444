// Đỉa Lò · the vent siphons stamina. It is scenery, never a wave member or a quest.
(()=>{
'use strict';
const G=globalThis,D=document,TAU=Math.PI*2,{sin,cos,min,max,round,hypot}=Math;
if(G.Q15Radar)return;
const ink='#0f0c09',gilt='#efc387',lamp='#ffe8ad',amber='#ffa740',aqua='#57e0bf';
const clamp=(x,a=0,b=1)=>max(a,min(x,b)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),mix=(x,y,q)=>x+(y-x)*q;
const media=G.matchMedia?.('(prefers-reduced-motion:reduce)'),still=()=>media?.matches||G.Q4J?.state?.reduce;
const cue=(f,d=.087,type='triangle',v=.033)=>{if(typeof sound==='function')sound(f,d,type,v)};
function pen(g){
 function path(a){g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])}
 function p(c,...a){path(a);g.closePath();g.fillStyle=c;g.fill();g.lineWidth=2.7;g.strokeStyle=ink;g.stroke()}
 function f(c,...a){path(a);g.closePath();g.fillStyle=c;g.fill()}
 function l(c,w,...a){path(a);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
 function r(c,x,y,w,h){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
 function e(c,x,y,w,h=w,d=0,b=ink){
  g.beginPath();g.ellipse(x,y,w,h,0,0,TAU);g.fillStyle=c;g.fill();if(d){g.lineWidth=d;g.strokeStyle=b;g.stroke()}
 }
 function wire(c,w,...a){g.beginPath();g.moveTo(a[0],a[1]);g.bezierCurveTo(...a.slice(2));g.lineWidth=w;g.strokeStyle=c;g.stroke()}
 function pin(x,y,s=4){e(ink,x,y,s+1);e('#b08757',x,y,s-.9);l(ink,1.5,x-1,y-2,x+2,y+1);r(gilt,x-2.5,y-2,2,2)}
 function halo(x,y,w,c){const z=g.createRadialGradient(x,y,0,x,y,w);z.addColorStop(0,c);z.addColorStop(1,c.slice(0,7)+'00');r(z,x-w,y-w,2*w,2*w)}
 return {p,f,l,r,e,wire,pin,halo}
}
// Every shell has a fixed ink texture. Its pivot follows a low-frequency contraction wave.
let shell;
function carapace(){
 if(shell)return shell;
 const cv=D.createElement('canvas');cv.width=474;cv.height=306;
 const g=cv.getContext('2d'),{p,f,l,r,e,wire,pin}=pen(g);
 g.lineJoin='round';g.translate(93,210);
 // Exhaust collector and hanging copper hoses.
 for(let i=0;i<6;i++){
  const t=i*7;
  for(const [col,w] of [[ink,13],['#673822',8],['#a36134',2]])wire(col,w,91+t,-57,152+t,103-t,149+t,54,240+t,-9);
 }
 for(let i=0;i<6;i++){
  g.save();g.translate(129+i*28,-37+sin(i)*6);g.rotate(.41+i*.14);
  p('#543d2a',-14,0,-22,48,-5,69,4,97,11,95,15,41,27,-4);
  l('#c89558',2,-12,12,-15,41,-2,58,6,85);
  for(let j=0;j<4;j++)l(ink,3,-12,18+j*7,5,10+j*7);
  g.restore()
 }
 for(let i=0;i<2;i++){
  g.save();g.translate(183+i*96,-60+i*37);g.rotate(i?.41:-.12);
  p('#462919',-20,7,-28,-85,16,-80,22,0);
  p('#59381f',-31,-76,-36,-96,21,-91,20,-76);
  l('#cd8b54',4,-29,-87,15,-82);l('#946442',3,-19,-74,-16,-44);
  for(let j=0;j<4;j++)l(ink,4,-18,-62+12*j,13,-58+12*j);
  g.restore()
 }
 for(let i=9;i>=0;i--){
  const x=75+i*28,y=-72+i*7.2-36*sin(.36*i);
  g.save();g.translate(x,y);g.rotate((i-3)*.15);const k=1.04-i*.060;g.scale(k,k);
  p('#59412f',-26,-51,29,-50,59,-15,54,11,18,58,1,76,-31,78,-41,-12);
  p('#796045',-30,-11,-13,-51,8,-55,57,-45,70,-20,37,-23,27,-7,15,19,-4,47,-16,60,-22,38);
  f('#ae8b59',-18,-29,-9,-48,3,-52,42,-44,7,-43,4,-36,-11,-25,-21,7);
  f('#463425',18,-43,50,-38,59,-26,37,-31,27,-21,5,23,14,-27);
  l(gilt,2.1,-22,2,-16,-34,4,-48,39,-43);
  l(ink,3,5,-26,-4,-8,-6,22,-16,44);
  for(let j=0;j<9;j++)l('#1d120d',1.7,7+j*2,-15-j*2,25+j*1.5,-19-j*2);
  for(let j=0;j<7;j++)l('#1a100d',2.6,2+4*j,48-j*5,12+4*j,52-j*5);
  pin(-5,31,4.5);pin(5,-32,4);
  if(i%2===1){
   p('#573125',-12,-54,-19,-82,16,-99,10,-78,37,-59,20,-51);
   l('#bf8c5a',2,-11,-69,4,-88,2,-77,20,-64)
  }
  g.restore()
 }
 // Paired hydraulic claws. A heavy ribbed support runs behind each knee.
 for(const [x,k] of [[249,.86],[130,1]]){
  g.save();g.translate(x,-52);g.scale(k,k);
  p('#563e2d',-15,-10,10,-25,61,-6,80,14,68,42,50,46,23,23,-12,25);
  l('#cea170',3,18,-17,59,-1,69,11);pin(14,7,9);
  p('#795035',44,23,69,23,77,39,56,96,35,116,19,89,28,52);
  p('#34271b',35,40,55,51,30,95,45,109,21,113,14,70);
  for(let j=0;j<6;j++)l('#281913',2.6,36-j*2,43+j*7,64-j*3,53+j*7);
  e('#664126',61,30,17,17,3);pin(61,30,10);
  for(let j=0;j<3;j++){
   p('#906848',-11+18*j,95,-7+18*j,109,-26+18*j,122,-17+18*j,100,19+18*j,85);
   l(gilt,2,-15+18*j,113,-11+18*j,101,13+18*j,89);
  }
  g.restore()
 }
 // Armoured nacelle rising from the main valve.
 p('#4f3929',-29,-26,-35,-62,-11,-106,28,-139,87,-151,133,-143,139,-106,117,-47,83,-12,31,19);
 p('#79543a',-36,-51,-13,-109,37,-143,92,-155,116,-136,114,-109,89,-88,49,-42,17,-27);
 f('#a57b4a',-27,-73,-13,-103,32,-134,74,-145,38,-119,19,-88,-10,-73);
 f('#382719',24,-93,47,-123,85,-146,101,-136,72,-116,51,-75,26,-55);
 l('#e2bc79',3,-30,-62,-11,-104,38,-137,77,-147);
 l(ink,4,-3,-68,13,-101,61,-143);
 for(let j=0;j<7;j++)l('#392416',2,-7+4*j,-105-j*2,10+3*j,-112-j*2);
 for(let j=0;j<6;j++)l('#d8a45d',1.4,64+4*j,-69,84+4*j,-100);
 p('#594130',72,-151,128,-154,106,-141,121,-128,112,-89,80,-57,90,-101);
 l(gilt,2.5,84,-147,104,-149,96,-140,112,-126);
 pin(80,-127,7);pin(103,-112,6);
 for(let j=0;j<7;j++){
  g.save();g.translate(87+j*2,1-j*10);g.rotate(-.33);
  p('#6e452c',-20,-5,30,-7,45,-5,43,3,23,6,-24,2);
  l('#b18a5e',1.7,-17,-3,33,-5);g.restore()
 }
 for(let i=0;i<2;i++){
  let x=55+i*8;
  for(let [v,w] of [[ink,9],['#713028',5],['#a25030',1.7]])wire(v,w,x,-78,113,-62,34,34,120+i*15,45+i*6);
 }
 // Seal face and broken iron petals.
 g.save();g.translate(4,-4);g.scale(.84,1);
 for(let j=0;j<16;j++){
  g.rotate(TAU/16);
  p('#553424',-9,-53,-29,-78,-11,-77,8,-66,4,-23);
  l('#d49254',1.5,-11,-56,-19,-72,-11,-71)
 }
 e('#876443',0,0,66,66,4);e('#503521',0,0,60,60,2);
 for(let j=0;j<18;j++){g.rotate(TAU/18);pin(0,-58,4)}
 e('#1a0f0b',0,0,52,52,4);e('#6b2317',0,0,43,43,3);e('#140908',0,0,36);
 g.restore();
 g.globalCompositeOperation='source-atop';
 let seed=37;const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(let i=0;i<5100;i++){
  const x=rnd()*452-86,y=rnd()*300-208;
  if(i%6===0)l('#140f0daf',1.25,x,y,x+5,y-rnd()*11);
  else r(i%4?'#100b0969':'#fed1825b',x,y,1+rnd()*3,1)
 }
 shell=cv;return shell
}
function beast(c,x,y,k,dir,time,charge,teal){
 const {l,wire,p,e,halo}=pen(c),t=still()?0:time;
 c.save();c.translate(x,y);c.scale(k*dir,k);c.lineJoin='round';
 // The siphon breathes from its fixed jaw. The short feelers twitch before lock.
 for(let j=0;j<4;j++){
  const tipX=-129+sin(t*3+j)*16+j*20,tipY=35+cos(t*4+j)*11+j*6;
  wire(ink,7,19*j,6,-12,46,-73,114,tipX,tipY);
  wire('#b67a45',2,19*j,7,-12,45,-72,113,tipX,tipY);
  e('#b89261',tipX,tipY,4,4,1)
 }
 c.save();c.rotate(.019*sin(t*3));c.drawImage(carapace(),-97,-206);c.restore();
 c.save();c.scale(.84,1);
 for(let j=0;j<2;j++){
  c.save();c.rotate((j===1?-1:1)*(.32*t+.2*charge));
  const n=j===0?20:12,b=j===0?48:32;
  for(let i=0;i<n;i++){
   c.rotate(TAU/n);
   const q=(i%3===0?18:13)-charge*4-j*3;
   p(j===0?'#e1bc80':'#a46039',-7,-b,7,-b,2,-b+q,-4,-b+q*.7);
   l('#52351e',1.6,-2,-b+2,-4,-b+6)
  }
  c.restore()
 }
 c.restore();
 const color=teal?aqua:amber;
 halo(0,0,36+charge*69,color+'99');e(color,0,0,4+charge*12);e(lamp,-3,-2,2+charge*8);
 for(let i=0;i<4;i++){
  const a=93+i*36,b=-81+sin(i*2)*9;
  e(ink,a,b,11,9,2);e('#674c2e',a,b,8,7,1.6);
  e(i/4<charge?color:'#1e1510',a,b,6,5);
  if(i/4<charge)halo(a,b,23,color+'88')
 }
 c.restore()
}
// Freeze a point in world space. Both the lab and the streets share this exact clock.
const track=1.72,fire=2.56,impact=3.08,fade=4.62;
const phase=s=>s.t>=impact?'result':s.t>=fire?'beam':s.t>=track?'locked':'track';
function tick(s,dt,p,resolve){
 const prev=s.t;s.t+=dt;
 if(prev<track){s.px=p.x;s.py=p.y}
 if(prev<track&&s.t>=track)cue(452,.115);
 if(prev<fire&&s.t>=fire)cue(111,.27,'sawtooth',.027);
 if(prev<impact&&s.t>=impact)resolve(s)
}
function ray(c,s,mx,my,tx,ty,R,flat,teal){
 const {l,f,e,halo}=pen(c),color=teal?aqua:amber;
 const charge=clamp((s.t-track)/(impact-track)),a=clamp((s.t-fire)/(impact-fire));
 const hit=s.t-impact,locked=s.t>=track,bolt=s.t>=fire;
 const dx=tx-mx,dy=ty-my,n=hypot(dx,dy)||1,X=dx/n,Y=dy/n,u=R*.018;
 c.save();c.lineCap='round';
 if(hit<0){
  c.save();c.translate(tx,ty);c.scale(1,flat);
  e(locked?color+'34':color+'16',0,0,R,R,u*2,color);
  c.strokeStyle=ink;c.lineWidth=1.4*u;c.beginPath();c.arc(0,0,R-3*u,0,TAU);c.stroke();
  c.strokeStyle=lamp;c.lineWidth=4*u;c.beginPath();c.arc(0,0,R+3*u,-TAU/4,-TAU/4+charge*TAU);c.stroke();
  for(let i=0;i<4;i++){
   c.rotate(TAU/4);l(ink,6*u,0,-R*1.2,0,-R*.73);l(lamp,3*u,0,-R*1.2,0,-R*.73);
   if(locked)f(color,-u*7,-R*.7,u*7,-R*.7,0,-R*.53)
  }
  c.restore();
  const h=(locked?9:4)*u;
  f(color+(locked?'35':'17'),mx-h*Y,my+h*X,tx+h*2*Y,ty-h*2*X,tx-h*2*Y,ty+h*2*X,mx+h*Y,my-h*X);
  if(!locked){c.setLineDash([8*u,6*u]);c.lineDashOffset=still()?0:-22*s.t*u}
  l('#2d160989',5*u,mx,my,tx,ty);l(locked?lamp:color,locked?2.8*u:1.5*u,mx,my,tx,ty);c.setLineDash([]);
  const q=bolt?a:0,x=mx+dx*q,y=my+dy*q,core=u*(bolt?13:4+7*charge);
  if(bolt){
   const z=min(n*a,96*u);
   f(color+'cb',x-9*Y*u,y+9*X*u,x-X*z,y-Y*z,x+9*Y*u,y-9*X*u);
   l(lamp,3*u,x-X*z,y-Y*z,x,y)
  }
  halo(x,y,core*3.9,color+'ce');e(color,x,y,core);e('#fff9c8',x,y,core*.7)
 }else if(hit<.62){
  c.globalAlpha*=1-hit/.62;
  const col=s.ok?aqua:'#f67b46',q=still()?0.42:hit/.62;
  e(col+'59',tx,ty,R*.9,R*.9*flat,3*u,col);
  for(let j=0;j<15;j++){
   const b=j*2.4,dist=R*(.24+q*(1.3+.34*sin(j)));
   const x=tx+cos(b)*dist,y=ty+sin(b)*dist*flat-13*u;
   l(j%2?lamp:col,3*u,x,y,x+14*u*cos(b),y+10*u*sin(b))
  }
 }
 c.restore()
}
function map(c,w,h,t,color,dots){
 const {r,l,e}=pen(c);
 c.save();c.scale(w/180,h/102);r('#0b0e0a',0,0,180,102);
 for(let i=0;i<180;i+=9){
  r(color+'15',i,0,1,102);if(i<=102)r(color+'15',0,i,180,1)
 }
 const grid=['11101111100111111','10001000111101001','10111011000101101','11101111111111001','00110000010100111','11111111111111101','10010010010101001','11110111110001111','00111000111111000'];
 for(let i=0;i<9;i++)for(let j=0;j<17;j++)if(grid[i][j]==='1'){
  const x=5+j*10,y=6+i*10;
  r(color+'23',x,y,9,9);r(color+'55',x,y,9,1);
  if(grid[i+1]?.[j]==='1')r(color+'39',x+3,y+5,3,7);
  if(grid[i][j+1]==='1')r(color+'4f',x+6,y+3,6,3)
 }
 const [x,y,b,d,tx,ty]=dots,X=6+x*165,Y=7+y*87,B=6+b*165,H=7+d*87;
 if(!still()){
  const k=(t*.31)%1;
  e('#00000000',X,Y,34*k,34*k,1.3,color+'96');
  r(color+'54',179*k,0,1,102)
 }
 l(color,2,B,H,6+tx*165,7+ty*87);
 r('#eb7040',B-4,H-4,9,9);r(ink,B-2,H-2,5,5);
 e('#160f0c',X,Y,5,5,2,lamp);r(lamp,X-1,Y-1,3,3);c.restore()
}
const sockets=[[.17,.22],[.83,.22],[.17,.76],[.83,.76]];
function body(c,w,h,t,port,power,index=0,evo=false){
 const {r,l,e,halo}=pen(c),x=w*.5,base=.88*h,height=min(h*.79,w*.77);
 c.save();r('#0e0f0b',0,0,w,h);
 for(let i=0;i<11;i++)r('#cca66e16',0,h*i/11,w,1);
 const shaft=h*.097;
 for(let j=0;j<4;j++){
  const sx=sockets[j][0]*w,sy=sockets[j][1]*h;
  const ux=x+(j%2?1:-1)*height*.12,uy=base-height*(j<2?.7:.24);
  const v=port===j?amber:aqua;
  l(ink,5,ux,uy,sx,uy,sx,sy);l(v+'bd',1.6,ux,uy,sx,uy,sx,sy);
  e(v,ux,uy,2.3);e(ink,sx,sy,shaft,shaft,1.8,v);
  if(port===j){halo(sx,sy,shaft*2.25,amber+'88');e(amber,sx,sy,shaft*.67)}
 }
 c.save();c.translate(x,base);
 G.Q15Team?.draw(c,{i:index,height,face:-1,evo,still:true,skin:'original'});c.restore();
 const yy=base-height+height*(still()?.48:(t*.75)%1);
 r(aqua+'66',x-height*.31,yy,height*.62,2);
 for(let j=0;j<14;j++)r(j<power*14?aqua:'#253330',w*(.086+j*.06),.939*h,w*.043,max(1,h*.027));
 c.restore()
}
function sceneAllowed(){
 const s=Q4.spec,c=ldContract;
 return !!(s&&c&&ldAccepted&&!ldRewarded&&!c.boss&&!c.do99&&!c.practice&&!c.arena999&&!q4StoryRoute(c)&&
  !s.practice&&!s.boss&&!s.special&&!s.dem&&!s.relay&&s.song==null&&!boss&&
  !G.Q14Story?.active&&!G.Q59Tap?.active&&!G.Q76Beat?.training&&!G.Q80Training?.active&&
  !G.Q444StreetHub?.active&&!G.Q64Meteor?.active&&!G.Q72Duo?.rushing&&
  !G.Q444LivingWorld?.state?.pending&&!G.Q72Life?.guidedHunt?.()&&
  player&&party[active]?.hp>0&&enemies.some(e=>!e.dead))
}
let scene=null,owner=null,clock=0;
const spent=new WeakSet();
function leave(){scene=null;owner=null;clock=0}
Q4.onEnter.push(leave);
function resolveLive(s){
 const far=hypot(player.x-s.px,player.y-s.py)>48;
 const hero=party[active],before=hero.energy;
 s.ok=!!(far||player.dash>0||player.inv>0||player.z>38||shield);
 hero.energy=clamp(before+(s.ok?8:-12),0,100);
 const delta=round(hero.energy-before);
 s.result=(s.ok?'Né được':'Bị hút')+(delta?'  '+(delta>0?'+':'−')+Math.abs(delta)+' EN':'');
 cue(s.ok?614:74,.27,s.ok?'triangle':'sawtooth');
}
const stepGame=update;
update=function(dt){
 const out=stepGame.apply(this,arguments);
 if(mode!=='play'||D.hidden||!player||G.Q14Story?.active)return out;
 if(owner!==ldContract){leave();owner=ldContract}
 if(!scene&&(!owner||spent.has(owner)||(G.Q14Story?.clears&&!G.Q14Story.rescued)))return out;
 if(!sceneAllowed()){scene=null;return out}
 if(U4.expanded)return out;
 clock+=dt;
 if(!scene&&clock>6.55){
  spent.add(owner);
  const [x]=pr(player.x,player.y);
  scene={t:0,px:player.x,py:player.y,dir:x<VW*.55?1:-1};
  cue(137,.28);cue(209,.26)
 }
 if(scene){
  tick(scene,dt,player,resolveLive);
  if(scene.t>fade)scene=null
 }
 return out
};
function paintLive(c,s){
 const [tx,ty]=pr(s.px,s.py);
 const dir=s.dir,k=clamp(min(VW/1560,VH/950),.315,.55);
 const mx=dir===1?VW-368*k:368*k,my=clamp(ty-97,VH*.37,VH*.55);
 const a=smooth(s.t/.45)*smooth((fade-s.t)/.48),T=s.t;
 c.save();c.globalAlpha*=a;
 const {e,r,halo}=pen(c);
 const off=still()?0:(1-a)*65;
 halo(mx+dir*130*k,my-45*k,210*k,'#100903df');
 beast(c,mx+off*dir,my,k,dir,T,clamp(T/fire),false);
 const rim=pr(s.px+48,s.py);
 ray(c,s,mx,my,tx,ty,clamp(hypot(tx-rim[0],ty-rim[1]),32,76),.55,false);
 const hint=s.result||(T<track?'ĐỈA LÒ':'Lướt né!');
 c.font=!s.result&&T<track?'20px ButDe444, sans-serif':'21px BangDo444, sans-serif';c.textBaseline='middle';c.textAlign='center';
 const hw=clamp(c.measureText(hint).width*.5+14,47,86),hx=clamp(mx+dir*96*k,hw+5,VW-hw-5),hy=my+89*k+16;
 r('#160f0cee',hx-hw,hy-14,hw*2,29);
 const v=s.ok?aqua:amber;
 r(v,hx-hw,hy+14,2*hw*clamp(T/impact),2);
 c.fillStyle=s.result?v:'#fff1d7';c.fillText(hint,hx,hy,hw*2-12);
 if(!s.result)for(let i=0;i<4;i++)e(i/4<T/impact?v:'#15140d',hx-18+i*12,hy+23,4,4,1,ink);
 c.restore()
}
const paintGame=draw;
draw=function(){
 const out=paintGame.apply(this,arguments);
 if(scene&&mode==='play'&&owner===ldContract&&!U4.expanded&&!G.Q14Story?.active)paintLive(ctx,scene);
 return out
};
// Practice room. No shared combat state; all inputs and timers die with the dialog.
let modal=null;
function open(index=0,onClose){
 if(modal||mode==='play'||scene&&mode!=='menu')return false;
 const sonar=Number(index)===1,root=D.createElement('dialog');
 const accent=sonar?aqua:amber;
 root.id='radar15';root.dataset.sonar=sonar?'1':'0';root.setAttribute('aria-label','Đỉa Lò');
 root.innerHTML=`<header><b>Đỉa Lò · ${sonar?'Dò mạch':'Né tia'}</b><span></span><button class="exit">Thoát</button></header>
 <div class="tank"><canvas aria-label="Sân tập né tia"></canvas><em role="status"></em><i></i></div>
 <aside>
 <div class="gauge"><b>${sonar?'Ổ cảm biến':'Mạch sống'}</b><div class="panel"><canvas aria-label="Bốn ổ cảm biến trên người QUÁI! lêDUY"></canvas>
 ${sonar?sockets.map(([x,y],j)=>'<button class="port" aria-label="Ổ '+(j+1)+'" style="left:'+100*x+'%;top:'+100*y+'%">'+(j+1)+'</button>').join(''):''}</div></div>
 <div class="gauge"><b>${sonar?'Sóng dội':'Vùng ngắm'}</b><div class="panel"><canvas aria-label="QUÁI! lêDUY màu trắng, Đỉa Lò màu đỏ"></canvas></div></div>
 </aside>
 <footer><span>${sonar?'Chạm ổ sáng hoặc bấm số tương ứng để ngắt tia.':'Khi tia liền nét, lướt khỏi vòng ngắm.'}</span><button class="action">${sonar?'Đổi bài':'Lướt · K'}</button></footer>`;
 const find=q=>root.querySelector(q),sight=find('.tank em'),meter=find('.tank i'),score=find('header span');
 const ports=[...root.querySelectorAll('.port')],panels=[...root.querySelectorAll('canvas')];
 const [stage,bio,scope]=panels.map(n=>n.getContext('2d',{alpha:false}));
 const floor=new Image();floor.src=sonar?'v10-private/drain.webp?v=1402':'v10-private/pho.webp?v=1402';
 const ctrl=new AbortController(),on=(el,k,f,o={})=>el.addEventListener(k,f,{...o,signal:ctrl.signal});
 let raf=0,last=0,t=0,start=0,end=0,dashAt=-1,wrong=-1,focus=0,hits=0,tries=0,power=.76;
 const p={x:.25,y:.74};
 let s={px:p.x,py:p.y,t:0,port:1},bak;
 function close(change=false){
  if(modal!==root)return;
  ctrl.abort();cancelAnimationFrame(raf);modal=null;
  if(root.open)root.close();root.remove();
  if(change===true)open(0,onClose);else onClose?.()
 }
 function reset(){
  s={px:p.x,py:p.y,t:0,port:[1,2,0,3][tries%4]};
  if(tries===4){tries=hits=0;power=.76}
 }
 function arrive(){
  s.ok=sonar?!!s.jammed:Math.abs(p.x-s.px)>.105||t-dashAt<.21;
  tries++;if(s.ok)hits++;
  power=clamp(power+(s.ok?.08:-.12));cue(s.ok?637:93,.24,s.ok?'triangle':'sawtooth');
  s.result=s.ok?(sonar?'Đã ngắt mạch!':'Né được!'):'Bị hút  −12 EN'
 }
 function slide(sign=0){
  if(sonar||t-dashAt<.59||s.t>=impact)return;
  dashAt=t;start=p.x;
  const move=sign||((p.x>.285)?-1:1);
  end=clamp(p.x+.241*move,.122,.472);cue(180,.14)
 }
 function pick(n){
  if(!sonar||s.jammed||s.t<track||s.t>=impact)return;
  if(n===s.port){s.jammed=true;cue(660,.19)}else{wrong=t;cue(105,.12)}
 }
 function resize(){
  for(let cv of panels){
   const b=cv.getBoundingClientRect(),d=min(1.6,G.devicePixelRatio||1,1450/max(b.width,b.height));
   cv.width=max(1,round(b.width*d));cv.height=max(1,round(b.height*d))
  }
  bak=null
 }
 function backdrop(w,h){
  const cv=D.createElement('canvas');cv.width=w;cv.height=h;
  const c=cv.getContext('2d'),{r,l,halo,e}=pen(c);
  r('#291b13',0,0,w,h);
  if(floor.naturalWidth){
   const k=max(w/floor.naturalWidth,h/floor.naturalHeight);
   c.drawImage(floor,(w-floor.naturalWidth*k)/2,(h-floor.naturalHeight*k)/2,k*floor.naturalWidth,k*floor.naturalHeight)
  }
  r(sonar?'#09191ad0':'#190d0a93',0,0,w,h);
  const shine=c.createLinearGradient(0,h*.54,0,h);
  shine.addColorStop(0,'#140b0600');shine.addColorStop(.45,'#31211591');shine.addColorStop(1,'#070604f9');
  r(shine,0,0,w,h);
  for(let i=0;i<24;i++){
   const x=w*i/23;
   l('#100b0880',2,x,h*.63,x*1.5-w*.25,h)
  }
  for(let i=0;i<6;i++){
   const y=h*(.692+i*i*.014);
   l(ink,2,0,y,w,y);l('#ffa9512e',1,0,y+2,w,y+2)
  }
  halo(w*.31,h*.61,w*.36,accent+'38');
  for(let j=0;j<5;j++){
   c.beginPath();c.moveTo(w,0);
   c.quadraticCurveTo(w*.6,h*(.24+.05*j),-12,-h*(.05+j*.075));
   c.strokeStyle='#100a08';c.lineWidth=1+j*.24;c.stroke()
  }
  for(let j=0;j<4;j++){
   const x=j%2?w-8:8,y=j<2?8:h-8;
   e('#a07542',x,y,4,4,2);l(ink,1.6,x-2,y-2,x+2,y+2)
  }
  return cv
 }
 function paint(){
  const c=stage,w=c.canvas.width,h=c.canvas.height,{r,e,l,halo}=pen(c);
  const quiet=still(),clock=quiet?0:t;
  if(!bak)bak=backdrop(w,h);
  c.drawImage(bak,0,0);
  const tall=w<h*1.2;
  const py=h*(tall?.764:.739),px=p.x*w;
  const k=min(w/(tall?740:895),h/485),mx=w-(tall?330:376)*k,my=h*(tall?.435:.56)+sin(clock*2)*5*k;
  const R=.105*w,hero=min(h*.4,w*.235),u=clamp((t-dashAt)/.3);
  if(sonar){
   for(let j=0;j<3;j++){
    const q=((clock*.61)+j/3)%1;
    e('#00000000',mx,my,h*.51*q,h*.51*q,1.4,aqua+'43');
   }
   for(let j=0;j<h;j+=5)r('#48817721',0,j,w,1)
  }
  for(let i=0;i<24;i++){
   const x=(w*1011+(i*417-clock*19)*k)%w,y=h-((i*317+clock*26)*k)%h;
   r(i%3?accent+'72':'#ffeca396',x,y,2*k,3*k)
  }
  e('#060508cf',mx+111*k,my+84*k,207*k,22*k);
  halo(mx+130*k,my-60*k,261*k,'#0e0b09cd');
  beast(c,mx,my,k,1,clock,s.jammed?0:clamp(s.t/fire),sonar);
  if(!s.jammed)ray(c,s,mx,my,s.px*w,py,R,.50,sonar);
  else{
   const cut=clamp((s.t-track)/1.4);
   e(aqua+'25',mx,my,k*(67+cut*33),k*(70+cut*33),2,aqua);
   l(aqua,2,mx-42*k,my-42*k,mx+42*k,my+42*k)
  }
  e('#0b0908df',px,py,hero*.39,hero*.074);halo(px,py-hero*.41,hero*.86,accent+'33');
  const slide=u<1&&dashAt>=0;
  if(slide&&!quiet){
   for(let j=0;j<6;j++)l(amber+'9e',k*2,(start*w+px)*.5,py-hero*(.13+j*.092),px,py-hero*(.2+j*.092))
  }
  c.save();c.translate(px,py);
  const hit=s.result&&!s.ok&&s.t-impact<.42;
  G.Q15Team?.draw(c,{i:0,height:hero,face:slide&&end<start?-1:1,move:slide?'dash':hit?'hit':'idle',time:t,
    progress:hit?clamp((s.t-impact)/.42):u,still:quiet,skin:'original'});
  c.restore();
  body(bio,bio.canvas.width,bio.canvas.height,t,focus,power);
  map(scope,scope.canvas.width,scope.canvas.height,t,accent,[p.x,.74,mx/w,my/h,s.px,.74]);
 }
 function ui(){
  const locked=s.t>=track&&s.t<impact;
  focus=locked&&!s.jammed?s.port:-1;
  for(let j=0;j<ports.length;j++)ports[j].toggleAttribute('data-hot',focus===j);
  const line=s.result||(s.jammed?'Đã khóa van':(t-wrong<.29?'Nhầm ổ!':locked?
    (sonar?'Ngắt ổ '+(s.port+1)+'!':'Lướt ngay!'):(sonar?'Chờ ổ sáng…':'Đang ngắm…')));
  if(sight.textContent!==line)sight.textContent=line;
  const show=(sonar?'Ngắt ':'Né ')+hits+' / 4';
  if(score.textContent!==show)score.textContent=show;
  if(root.dataset.round!==String(tries)){
   root.dataset.round=String(tries);
   find('.gauge b').textContent=(sonar?'Ổ cảm biến':'Mạch sống')+' · '+round(power*100)+' EN'
  }
  if(root.dataset.phase!==phase(s))root.dataset.phase=phase(s);
  meter.style.transform='scaleX('+clamp(s.t/impact)+')'
 }
 function frame(ms){
  if(modal!==root)return;
  try{
   const dt=last?clamp((ms-last)*.001,0,.13):0;last=ms;
   if(!D.hidden){
    t+=dt;
    if(dashAt>=0)p.x=mix(start,end,smooth((t-dashAt)/.25));
    if(s.t>=fade+.24)reset();
    tick(s,dt,p,arrive);ui();paint()
   }
   raf=requestAnimationFrame(frame)
  }catch(err){console.error('Đỉa Lò',err);close()}
 }
 function key(ev){
  if(ev.metaKey||ev.altKey||ev.ctrlKey||ev.key==='Tab')return;
  const k=ev.key.toLowerCase();
  if((k==='enter'||k===' ')&&D.activeElement?.tagName==='BUTTON'){ev.stopImmediatePropagation();return}
  ev.stopImmediatePropagation();ev.preventDefault();
  if(ev.repeat||ev.type==='keyup')return;
  if(k==='escape')close();
  else if(sonar&&/^[1-4]$/.test(k))pick(Number(k)-1);
  else if(['k',' ','shift','enter'].includes(k))slide();
  else if(['a','arrowleft','d','arrowright'].includes(k))slide(k==='a'||k==='arrowleft'?-1:1)
 }
 try{
  modal=root;(D.fullscreenElement||D.body).append(root);root.showModal();root.tabIndex=-1;root.focus({preventScroll:true});
  resize();on(G,'resize',resize);on(floor,'load',()=>{bak=null});
  on(root,'cancel',e=>{e.preventDefault();close()});on(root,'close',()=>close());
  on(G,'keydown',key,{capture:true});on(G,'keyup',key,{capture:true});
  on(find('.exit'),'click',()=>close());
  on(find('.action'),'click',()=>sonar?close(true):slide());
  on(find('.tank'),'click',()=>slide());
  ports.forEach((port,j)=>on(port,'click',()=>pick(j)));
  on(D,'visibilitychange',()=>{last=0});
  if(typeof audioStart==='function')audioStart();cue(118,.3);
  raf=requestAnimationFrame(frame);return true
 }catch(err){console.error(err);close();return false}
}
G.Q15Radar=Object.freeze({open,get active(){return !!modal},get event(){
 return scene?{phase:phase(scene),t:scene.t,result:scene.result}:null
}});
})();

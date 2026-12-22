/* QUẬN 444 · Trang phục Huyền thoại
   Original RGBA sheets, right-facing. Coordinates are in 1254 x 1254 atlas space.
   All motion is driven by the caller's clock. Exports no gameplay state. */
(function(G){
'use strict';
const PI=Math.PI,TAU=PI*2,{sin,cos}=Math, sat=v=>Math.min(1,Math.max(0,v)),
  smooth=x=>sat(x)*sat(x)*(3-2*sat(x)),pulse=(x,a,b,d)=>smooth((x-a)/(b-a))*smooth((d-x)/(d-b));
const sprites={},sheets={},pixel='#ffffec',jade='#45ffd2',pink='#ff3d9e',brass='#ffbc51';
const poses={
 // source, bounds x y width height, pivot, reference height
 idleT:[3,115,8,283,600,260,596,578], attackT:[3,465,90,650,495,796,569,563],
 blade:[3,1116,194,131,77,1181,234,54], sprint:[3,20,748,585,460,313,1198,560],
 bird:[3,615,665,605,480,1000,940,451],
 idleK:[4,74,25,416,540,306,551,516], attackK:[4,540,80,574,479,864,549,516],
 moth:[4,1080,106,160,132,1172,177,128], ritual:[4,21,574,681,599,358,1156,570],
 rider:[4,725,642,511,565,945,1191,535]
};
const masks={
 attackK:[540,80,1080,80,1080,163,1114,188,1114,559,540,559],
 moth:[1080,106,1240,106,1240,238,1115,238,1116,185,1080,159],
 coatT:[114,8,398,8,398,520,345,520,313,352,241,352,223,511,115,511],
 legT1:[242,344,279,357,261,434,250,491,251,599,152,599,152,516,222,491],
 legT2:[272,350,315,347,345,468,344,511,381,523,381,598,258,598,255,447],
 coatK:[74,25,490,25,490,468,374,468,372,419,266,415,215,512,74,565],
 legK1:[253,391,312,387,291,562,206,562,208,489],
 legK2:[304,385,356,394,381,478,407,495,418,559,300,559,286,448],
 wing:[776,670,1061,670,1071,864,1091,896,1118,947,1094,965,1054,948,986,976,773,953],
 birdBody:[615,969,934,964,991,967,1059,936,1069,891,1058,778,1220,777,1220,1145,615,1145],
 courier:[725,642,1236,642,1236,998,1030,1007,982,998,947,1086,894,1106,851,1099,861,1014,725,1006],
 trailing:[829,959,859,994,847,1081,891,1100,860,1127,871,1207,735,1207,747,1125],
 leading:[968,973,1024,954,1083,982,1057,1080,1148,1133,1148,1200,1003,1200,973,1093,995,1034]
};
function shape(c,p){c.beginPath();c.moveTo(p[0],p[1]);for(let n=2;n<p.length;n+=2)c.lineTo(p[n],p[n+1]);c.closePath()}
function crop(im,rect,mask){
 let [_,x,y,w,h]=rect;
 if(mask){
  let a=mask.filter((v,j)=>!(j%2)),b=mask.filter((v,j)=>j%2);
  x=Math.min(...a);y=Math.min(...b);w=Math.max(...a)-x;h=Math.max(...b)-y;
 }
 const bm=document.createElement('canvas');bm.width=w;bm.height=h;
 const g=bm.getContext('2d');g.translate(-x,-y);
 if(mask){shape(g,mask);g.clip()}g.drawImage(im,0,0);
 return {bm,x,y};
}
function build(i,im){
 for(const [id,p] of Object.entries(poses))if(p[0]===i)sprites[id]=crop(im,p,masks[id]);
 for(const id of i===3?['coatT','legT1','legT2','wing','birdBody']:['coatK','legK1','legK2','courier','trailing','leading'])
   sprites[id]=crop(im,[],masks[id]);
}
for(const [i,name] of [[3,'tori'],[4,'khang']]){
 const im=sheets[i]=new Image();im.onload=()=>{if(im.naturalWidth===1254&&im.naturalHeight===1254)build(i,im)};
 im.src=G.spring444Sources?.[i]||'assets/spring444/'+name+'.webp';
}
function place(c,id,rot=0,x=0,y=0){
 const a=sprites[id];if(rot){c.save();c.translate(x,y);c.rotate(rot);c.translate(-x,-y)}
 c.drawImage(a.bm,a.x,a.y);
 if(rot)c.restore();
}
function glow(c,x,y,r,color,intensity=1){
 if(!(intensity>.005&&r>0))return;
 c.save();c.globalAlpha*=sat(intensity);c.globalCompositeOperation='lighter';
 const grad=c.createRadialGradient(x,y,0,x,y,r);
 grad.addColorStop(0,color);grad.addColorStop(.26,color+'7d');grad.addColorStop(1,color+'00');
 c.fillStyle=grad;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
}
function glint(c,x,y,r,color){
 if(r<1)return;
 c.save();c.translate(x,y);c.fillStyle=color;
 shape(c,[0,-r,.13*r,-r*.12,r*1.65,0,.13*r,.12*r,0,r,-r*.13,.12*r,-r*1.65,0,-r*.13,-.12*r]);c.fill();c.restore();
}
function bolt(c,x,y,X,Y,n,amplitude,ink,weight){
 c.save();c.globalCompositeOperation='lighter';c.beginPath();c.moveTo(x,y);
 for(let j=1;j<=9;j++){
  const q=j/9,a=amplitude*sin(q*PI);
  c.lineTo(x+(X-x)*q+a*cos(j*31.62+n)*.44,y+(Y-y)*q+a*sin(j*41.82+n*16.31));
 }
 c.lineJoin='bevel';c.lineWidth=weight*3;c.strokeStyle=ink+'59';c.stroke();c.lineWidth=weight;c.strokeStyle=ink;c.stroke();c.restore();
}
function embers(c,x,y,time,r,color,count=8){
 c.save();
 for(let j=0;j<count;j++){
  const q=(time*.75+.618*j)%1,lift=q*r,px=x+sin(7*j+q*5)*r*(.18+q*.42),py=y-lift;
  c.globalAlpha=.86*sin(q*PI);c.fillStyle=j%3?color:pixel;
  const u=1.1+r*.037*(1-q);c.fillRect(px,py,u,u*1.6);
 }
 c.restore();
}
function flower(c,x,y,r,a=0,ink='#fff5ef'){
 c.save();c.translate(x,y);c.rotate(a);c.fillStyle=ink;
 for(let n=0;n<5;n++){
  c.rotate(TAU/5);shape(c,[0,0,-r*.46,-r*.61,-r*.27,-r,r*.14,-r*.97,r*.42,-r*.64]);c.fill()
 }
 c.fillStyle=brass;c.fillRect(-r*.32,-r*.34,r*.63,r*.63);c.restore();
}
// A perforated strip traces a previous flight path. The curve moves in the wake.
function film(c,x,y,length,width,t,dy,ink=jade){
 c.save();c.translate(x,y);
 const point=(d,h)=>[-length*d,(dy+width*1.5)*d+width*1.1*sin(d*6-t*4)*d+width*h*(1-.63*d)];
 const path=(d,e,a,b,color)=>{
  const p=[...point(d,a),...point(e,a),...point(e,b),...point(d,b)];shape(c,p);c.fillStyle=color;c.fill();
 };
 for(let j=0;j<36;j++){
  const d=j/36,e=d+.0285;
  c.save();c.globalAlpha*=(1-d*d);
  path(d,e,-.5,.5,'#103238');path(d,e,-.51,-.39,ink);path(d,e,.4,.53,brass);
  if((j+Math.floor(t*40))%3===0)path(d,e,-.27,.26,ink);
  c.restore()
 }
 c.restore()
}
function seal(c,x,y,r,t,power,ink=pink){
 if(power<=0)return;
 c.save();c.translate(x,y);c.scale(1,.296);c.rotate(t*.9);
 c.globalAlpha*=sat(power);
 for(let k=0;k<3;k++){
  c.beginPath();c.arc(0,0,r*[.78,.9,1][k],0,TAU);c.strokeStyle=[ink,'#ffcc81',ink][k];c.lineWidth=Math.max(1,r*(k?.012:.044));c.stroke();
 }
 for(let j=0;j<48;j++){
  c.rotate(TAU/48);c.fillStyle=j%4===0?'#fff1b2':ink;c.fillRect(-.013*r,r*.79,r*.027,j%4===0?r*.18:r*.06);
 }
 c.restore();
 for(let j=0;j<12;j++){
  const a=j*TAU/12+t*.32,l=r*(.89+.1*sin(j*114.4)),w=sin(3*t+j*5);
  flower(c,x+cos(a)*l,y+sin(a)*l*.31-r*.27*(1-w),r*power*(.04+.027*cos(a)),a+w,j%3?'#fff3de':ink)
 }
}
function burst(c,x,y,r,q,tea=false,amount=18){
 if(q<=0||q>=1)return;
 c.save();c.globalAlpha*=1-smooth((q-.57)/.43);
 const ink=tea?jade:pink;
 for(let j=0;j<amount;j++){
  const ang=j*2.4-1.48,v=r*(.64+.36*cos(77*j)),d=(1-(1-q)**2)*v,dx=cos(ang),dy=sin(ang);
  const px=x+dx*d,py=y+dy*d*.83+r*.56*q*q;
  c.save();c.translate(px,py);
  if(!tea&&j%3===0)flower(c,0,0,r*.04,ang+q*8,j%2?'#fff3de':pink);
  else{
   c.rotate(ang+q*q*1.8);
   const len=r*(.12+.08*Math.sin(j))*(1-q);
   c.fillStyle=[pixel,brass,ink,ink][j%4];shape(c,[-len,0,-len*.3,-.012*r,len*.6,0,-len*.4,.011*r]);c.fill()
  }c.restore();
 }
 c.restore();
}
function prop(c,id,x,y,H,face=1,alpha=1,angle=0,t=0){
 const key=id==='knife'?'blade':id==='rider.turned'||id==='rider.marked'?'rider':id;
 if(!['blade','moth','rider'].includes(key)||!sprites[key])return false;
 const p=poses[key],s=H/p[7];c.save();c.globalAlpha*=sat(alpha);
 c.translate(x,y);c.rotate(angle);c.scale(face*s,s);c.imageSmoothingEnabled=H<240;
 if(key==='moth')c.scale(.73+.27*cos(t*35),1);
 c.translate(-p[5],-p[6]);
 if(key==='rider'){
  const k=sin(t*8);
  place(c,'trailing',.18*k,873,964);place(c,'leading',-.14*k,1005,983);
  place(c,'courier',.032*cos(t*8),944,976);
  glow(c,1064,767,55,jade,.57);glow(c,832,858,110,pink,.26+.1*k);embers(c,1012,686,t,113,pink);
 }else{
  place(c,key);glow(c,p[5],p[6],key==='blade'?83:109,key==='blade'?jade:pink,.25);
 }
 c.restore();return true;
}
function stalk(c,teacher,stride,cycle,bob,lean){
 const k=sin(cycle*TAU),py=teacher?360:406,px=teacher?268:305,
   a=teacher?'T':'K';
 if(stride<.01&&Math.abs(lean)<.035){place(c,'idle'+a);return}
 for(let j=2;j>=1;j--){
  const d=(j===1?1:-1)*k;
  c.save();c.translate(0,Math.abs(27*k)*stride-37*stride*Math.max(0,d));
  place(c,'leg'+a+j,.52*d*stride,px+(j===1?-30:35),py);c.restore();
 }
 c.save();c.translate(0,bob);place(c,'coat'+a,lean,px,py);c.restore();
}
function arrow(c,t,push,still){
 const wing=still?0:(.5-.5*cos(t*14))*.72+push*.34;
 // Shoulder joint. The far wing leads the near one by a fraction of a beat.
 c.save();c.translate(0,12);place(c,'wing',.07-wing*.93,1087,938);c.restore();
 place(c,'birdBody');place(c,'wing',-wing,1087,938);
 glow(c,1162,920,65,jade,.35+push*.32);
 if(still)return;
 for(let j=0;j<2;j++){
  const y=1011+j*90,amp=17+push*30;
  bolt(c,958,y-j*62,550-push*246,y+amp*cos(t*15+j),Math.floor(19*t)+j*7,amp,jade,3+j);
 }
 glint(c,1095,940,25*sat(cos(t*8)),pixel);
}
function rig(c,o={}){
 const i=o.i,teacher=i===3;
 if((i!==3&&i!==4)||!sprites[teacher?'idleT':'idleK'])return false;
 const still=!!(o.still??G.Q4J?.state?.reduce),t=still?0:(o.time||0),evo=!!o.evo,fly=teacher&&evo,
   m=o.move||'idle',p=sat(o.progress||0),f=(o.face||o.dx||1)<0?-1:1,
   H=o.height||(fly?51:teacher?75:evo?84:78),
   shoot=m==='attack'||m==='support',cast=m==='skill'||m==='ult'||m==='evolve',
   rush=m==='dash'||m==='ult'&&teacher,wind=shoot||cast?pulse(p,0,.17,.33):0,
   loose=shoot||cast||rush?pulse(p,.19,.4,.96):0,
   strike=shoot&&!evo&&p>=.28&&p<.82, hiding=m==='cloak'||m==='skill'&&teacher&&p>.22,
   dive=teacher&&(hiding||rush||m==='evolve'&&p>.3),
   high=!teacher&&(evo||cast&&p>=.18||m==='dash'),
   id=fly?'bird':dive?'sprint':strike?(teacher?'attackT':'attackK'):high?'ritual':teacher?'idleT':'idleK',
   gait=!still&&(o.moving||m==='run'||m==='walk')?sat(o.run??1):0,cycle=o.cycle||0,
   hit=m==='hit'?pulse(p,-.05,.19,1):o.recoil||0,
   low=m==='land'?pulse(p,0,.25,1):0,jump=m==='jump'?sin(PI*p):0,
   bob=still?0:5*sin(t*3.6)+Math.abs(sin(cycle*TAU))*gait*10,
   a=poses[id],sc=H/a[7];
 c.save();c.globalAlpha*=sat(o.alpha??1);
 c.translate(0,fly?H*(-34+2.5*sin(t*6.3))/51:high?-H*(.071+.026*sin(t*4)):0);
 c.scale(f*sc,sc);c.imageSmoothingEnabled=H<246;
 if(!still)c.rotate((fly?-.05*sin(t*6)+loose*.11:high?.027*sin(t*4):0)-wind*.09-hit*.14+jump*.08+low*.09);
 if(!still&&!gait&&!high&&!fly&&id.startsWith("idle"))c.rotate(.009*sin(3.6*t));
 c.translate(-a[5],-a[6]);
 if(!still&&!o.noFX){
  if(teacher&&(fly||dive)){
   c.save();c.globalAlpha*=fly?.54:.78;
   film(c,fly?824:203,fly?989:949,fly?430:322,fly?34:42,t,fly?5:-35);
   c.restore();
  }
  if(high){
   seal(c,365,1196,303,t,.55+.35*loose);
   if(m==='ult'||m==='evolve')burst(c,380,1028,480,(p-.21)*1.32,false,29)
  }
  if(teacher&&cast)burst(c,a[5],a[6]-207,449,(p-.28)*1.38,true,19);
  if(strike&&p>=.29)burst(c,teacher?1085:1084,teacher?234:202,141,(p-.29)*1.8,teacher,12)
 }
 if((dive||fly)&&!still){
  const n=fly?3:4;
  for(let j=n;j>0;j--){
   c.save();c.translate(-j*(34+loose*46),j*4*sin(t*5));c.globalAlpha*=.19*(1-(j-1)/n);
   if(fly){place(c,'birdBody');place(c,'wing',-.21,1087,938)}else place(c,id);
   c.restore();
  }
 }
 if(fly)arrow(c,t,loose,still);
 else if(id==='idleT'||id==='idleK'){
  stalk(c,teacher,gait,cycle,bob,(o.lean||0)*f*.52+gait*.08);
  if(teacher){
   glow(c,155,466,82,jade,.32+.15*cos(t*5));glint(c,146,485,22*sat(sin(t*5)),pixel);
   if(!still&&gait<.1)glint(c,304,110,37*sat((cos(t*4-2)-.88)*9),pixel);
  }else{
   glow(c,431,408,112,pink,.47+.12*sin(t*15));glow(c,327,132,52,jade,.25);
   if(!still)embers(c,431,395,t,130,pink,7);
  }
 }else{
  if(hiding)c.globalAlpha*=.65;
  place(c,id);
  if(high){
   glow(c,515,738,146,pink,.6+.14*sin(t*19));glow(c,372,691,42,jade,.3);
   glint(c,395,816,23+10*sin(t*6),brass);
   if(!still){
    embers(c,515,724,t,180,pink,12);
    for(let j=0;j<3;j++){
     const b=j*TAU/3+t*3;
     prop(c,'moth',358+cos(b)*339,870+sin(b)*156+40*sin(t*5+j),54+14*sin(b),1,.95,cos(b)*.53,t+j);
    }
   }
  }else if(id==='attackK'){
   glow(c,782,429,95,pink,.62);glint(c,1090,191,51*loose,pink);
  }else if(id==='attackT'){
   glint(c,1094,236,45*loose,pixel);glow(c,1090,232,78,jade,.42*loose);
  }else if(!still){
   glow(c,541,861,49,jade,.68);
   bolt(c,381,903,15,887+38*sin(t*17),Math.floor(t*21),24,jade,4);
   glint(c,533,852,13+14*loose,pixel);
  }
 }
 c.restore();return true;
}
// The combat HUD and roster share four cached views of the actual atlas.
// Fetching from the same origin permits PNG export. Local file:// games may
// disallow readback, in which case the base portraits remain available.
const portraits=new Map();
function portrait(i,evo=false,asCanvas=false){
 if((i!==3&&i!==4)||!sprites[i===3?'idleT':'idleK'])return null;
 const key=i*2+Number(!!evo);
 if(portraits.has(key))return portraits.get(key)[asCanvas?'cv':'uri'];
 const [x,y,size]=i===3?(evo?[986,780,239]:[135,6,220]):(evo?[222,590,227]:[169,29,218]);
 const cv=document.createElement('canvas');cv.width=cv.height=144;
 const c=cv.getContext('2d');
 c.fillStyle=i===3?'#123935':'#28142a';c.fillRect(0,0,144,144);
 c.drawImage(sheets[i],x,y,size,size,0,0,144,144);
 let uri;
 try{uri=cv.toDataURL('image/png')}catch{uri=null}
 portraits.set(key,{cv,uri});return asCanvas?cv:uri;
}
G.Q444Spring={rig,prop,portrait,ready:i=>!!sprites[i===3?'idleT':i===4?'idleK':''],poses,glow,glint,bolt,flower,film,seal,burst};
})(globalThis);

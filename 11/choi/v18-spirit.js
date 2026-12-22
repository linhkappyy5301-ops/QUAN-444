// QUẬN 444 · 10.18 · Swallows, lantern moths and shed silver.
// Weapon identity comes from the equipped technique. The clothes and
// the body rig stay in the actor pass between these two effect planes.
(()=>{
'use strict';
const {min,max,cos,sin,PI,atan2,hypot,abs}=Math,TAU=PI*2;
const sat=x=>max(0,min(1,x)),ramp=(t,a,b)=>{const x=sat((t-a)/(b-a));return x*x*(3-2*x)};
const rand=j=>{const x=sin(j*125.3+113)*9371.8;return x-Math.floor(x)};
const spring='thien-dieu-xuan-ve',sonic='en-sieu-thanh',wake='tiet-thanh-minh',silver='bach-kim';
const ivory='#fffada',mint='#7bffdf',ocean='#137b70',gold='#eab253',red='#97322d';
const ink='#0d142b',blue='#2750ad',cyan='#55e7ff',snow='#f4ffff',grey='#67829d',metal='#bddeed';
const rose='#ff60b5',blush='#ffcacf',wine='#942159',purple='#360f3e',flame='#fff6a1';
const sheet=document.createElement('canvas'),g=sheet.getContext('2d');
const ratio=1.35,left=142,top=180,w=420,h=230;
sheet.width=Math.ceil(w*ratio);sheet.height=Math.ceil(h*ratio);sheet.v10Inked=true;
const paths=new Map();
const hatch=(()=>{
 const tile=document.createElement('canvas');tile.width=tile.height=48;
 const h=tile.getContext('2d');
 for(let j=0;j<48;j++)for(let i=0;i<48;i++){
  const n=rand(j*48+i);if(n<.28)continue;
  h.fillStyle=(i+j)%2?n<.84?'#1213221c':'#0911193f':'#fff6d423';h.fillRect(i,j,1,1)
 }
 return g.createPattern(tile,'repeat')
})();
function inked(p,col,edge,width=1.25){
 if(typeof p==='string'){
  if(!paths.has(p))paths.set(p,new Path2D(p));p=paths.get(p)
 }
 if(col){g.fillStyle=col;g.fill(p)}
 if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke(p)}
}
function line(p,col,width){inked(p,null,col,width)}
function at(x,y,r,sx,sy,fn){g.save();g.translate(x,y);g.rotate(r);g.scale(sx,sy);fn();g.restore()}
function glow(x,y,w,h,col,a=.7){
 g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(w,h);
 const l=g.createRadialGradient(0,0,.06,0,0,1);
 l.addColorStop(0,col);l.addColorStop(.33,col+'99');l.addColorStop(1,col+'00');
 g.fillStyle=l;g.fillRect(-1,-1,2,2);g.restore()
}
function spark(x,y,z,col){
 glow(x,y,z*13,z*11,col);
 at(x,y,-.16,z,z,()=>inked('M-19 0L-2 -1L0 -8L1 -2L16 0L1 1L0 8L-2 1Z',snow))
}
function ribbon(x,y,X,Y,arc,width,col,lit){
 // The thickness falls off at the tail, with a separate hot reflection.
 const u=(x+X)*.5,v=(y+Y)*.5+arc,p=new Path2D();
 p.moveTo(x,y);p.quadraticCurveTo(u,v-width,X,Y);p.quadraticCurveTo(u,v+width,x,y);
 inked(p,col);
 const glint=new Path2D();glint.moveTo(x,y);glint.quadraticCurveTo(u,v-width*.5,X,Y);
 line(glint,lit,max(.65,width*.16))
}
function flower(x,y,a,s,bright=false){
 at(x,y,a,s,s,()=>{
  for(let i=0;i<5;i++)at(0,0,TAU*i/5,1,1,()=>{
   inked('M0 0Q-7 -4 -4 -10L0 -9L2 -12Q8 -6 0 0Z',bright?blush:gold,bright?wine:red,.9);
   inked('M0 -1L-3 -8L1 -6L3 -10Z',bright?rose:ivory)
  });
  glow(0,0,5,5,flame);g.fillStyle=ivory;g.fillRect(-1,-1,3,2)
 })
}
// Each feather hinges around the shoulder, with the outermost
// primaries lagging by a few degrees on the upstroke.
function wing(jet,t,pos){
 const f=.78+.23*sin(t*17+pos);
 at(-9,0,.14*sin(t*19+pos),1,-pos*f,()=>{
  if(jet){
   inked('M-20 3L-60 -8L-98 -69L-44 -42L0 -14L12 -3Z',ink,cyan,1.8);
   inked('M-12 -6L-59 -13L-89 -62L-56 -40L-40 -25L-15 -19Z',blue);
   inked('M-20 -14L-53 -36L-92 -64L-59 -31L-67 -44L-40 -24L-46 -24Z',cyan);
   inked('M-30 -5L-76 -23L-59 -6L-40 -2Z',ink,blue);
   line('M-92 -64L-65 -29L-48 -22M-46 -10L-10 -5',snow,1.3)
  }else{
   for(let i=0;i<7;i++)at(2-i*3,2-i*.45,.97-i*.162+.08*sin(t*18+i*.25),.78+i*.034,1,()=>{
    inked('M5 7L-24 10Q-46 8 -66 -10L-40 -7L-45 -10Q-15 -9 4 -3Z',i%2?metal:ivory,ocean,1.8);
    inked('M-8 -2L-55 -8L-32 -2L-40 0L-13 7Z',i%2?ocean:mint);
    line('M1 2L-22 -3L-56 -7',snow,1.2)
   });
   inked('M8 6L-26 8L-44 -15L-26 -9L-29 -20L-10 -8L-14 -13L1 -8Z',ocean,gold,1.7);
   line('M3 -6L-14 -4L-33 -11M-9 -6L-31 -21',mint,1.5)
  }
 })
}
function swallow(jet,t,small=false){
 const light=jet?cyan:mint,trim=jet?blue:ocean;
 for(let j=-1;j<=1;j+=2){
  at(-13,j*4,.14*sin(t*16+j),1,j,()=>{
   inked('M0 4L-32 8L-67 19L-124 24L-70 10L-89 11L-31 -1Z',trim,light);
   line('M-111 22L-66 14L-78 16L-28 3',jet?snow:gold,1.7)
  });
  if(!small)wing(jet,t,j)
 }
 inked('M-53 -2L-24 -12L-31 -18L0 -13Q32 -22 43 -5L59 2L37 6L15 14L-20 9L-16 6Z',trim,ink,2.3);
 inked('M-25 -11L1 -9L-4 -13L28 -13L38 -5L21 -7L7 -2L-12 -6Z',light);
 inked('M-51 -1L-14 -5L-3 0L24 -8L45 -2L54 1L27 1L4 7L-10 6Z',ink);
 inked('M-14 6L15 3L24 6L45 3L24 9L12 12Z',jet?blue:ivory);
 inked('M16 -6L35 -3L26 0Z',jet?cyan:gold);
 line('M-5 -12L20 -15L34 -10M-22 -10L-9 -7M18 -4L26 -2',snow,1.4);
 if(!jet)line('M27 -7L12 -14L6 -21M16 -12L19 -23',gold,1.5);
 if(!small)spark(28,-3,.76,light)
}
function knife(x,y,r,s,jet){
 at(x,y,r,s,s,()=>{
  const col=jet?cyan:mint;
  inked('M-21 -2L8 -7L35 0L4 7L-21 2L-32 7L-26 0L-32 -8Z',jet?blue:ocean,ink,2);
  inked('M-15 -1L6 -6L35 0L2 5L10 0Z',col);
  line('M-14 -1L5 -4L32 0',snow,1.5);
  line('M-14 -3L-17 2L-22 -1',jet?cyan:gold,2)
 })
}
function birds(m){
 const {t,p,x,y,f,a,step,ult,skill,aid,dash,change,evo}=m;
 const jet=m.id===sonic,col=jet?cyan:mint,trim=jet?blue:ocean;
 const send=ramp(t,.13,.4),back=ramp(t,.48,.89);
 const aim=evo?-62:-47;
 if(a){
  const turn=!jet&&step===2?ramp(t,.53,.92):0;
  const u=28+(x-12)*(ramp(t,.07,.61)-turn),v=aim+[8,-12,-3][step];
  if(!f)ribbon(5,aim,u,v,[-12,8,20][step],8*p,trim,col);
  else{
   knife(u,v,(step-1)*.27+turn*PI,p*(step===2?.76:.61),jet);
   if(step===2)knife(u-23,v+8,.35-turn*PI,p*.48,jet);
   spark(u+18,v,.47*p,col)
  }
 }else if(dash||change){
  if(!f){
   for(let j=-1;j<=1;j++)ribbon(-107*p,j*15-44,5,aim,j*18*sin(t*14),5*p,trim,col);
   if(change){
    for(let j=-1;j<=1;j+=2)at(5,-60-.3*t,0,p,p,()=>wing(jet,t,j))
   }else at(-21,-39,.13,p*.52,p*.52,()=>swallow(jet,t))
  }else if(!jet)flower(-37,-18,t*7,p*.69)
 }else if(aid){
  if(!f){
   for(let i=0;i<5;i++){
    const q=ramp(t-i*.023,.08,.74),u=-37+i*28+q*64,v=jet?-103+i*14:-138+q*120;
    ribbon(u-56,v-(jet?5:90),u,v,jet?0:10,5,trim,col);
    if(jet)at(u,v,.08,p*.28,p*.28,()=>swallow(true,t+i));else knife(u,v,1.13,p*.63,false)
   }
  }
 }else if(skill){
  if(!f){
   const n=jet?7:11;
   for(let i=0;i<n;i++){
    const theta=i*TAU/n+t*7;
    const u=cos(theta)*38*p,v=-44+sin(theta)*41*p;
    if(jet)knife(u,v,theta+1.6,p*.37,true);else flower(u,v,theta,p*(i%2?.8:.49))
   }
   ribbon(17,aim,x,y,-31*p,8*p,trim,col)
  }else if(jet){
   for(let i=0;i<3;i++)at(x-12+i*9,y,.07,p*(.5+i*.13),p,()=>{
    inked('M-9 -28Q23 1 -9 30Q9 1 -9 -28Z',col);
    line('M-9 -28Q20 0 -9 30',snow,1.2)
   })
  }else{
   flower(x,y-21,t*7,p*1.32);knife(x,y,.42,p*.62,false)
  }
 }else if(ult&&jet){
  const u=2+x*send+18*back,v=aim+send*(y-aim);
  if(!f){
   glow(u,v,105,73,blue,.7);
   for(let j=-3;j<=3;j++)ribbon(-87,-48+j*13,u+24,v,j*4*sin(t*24),8*p,j%2?blue:cyan,snow);
   for(let j=-1;j<=1;j+=2)at(u-47,v+j*35,-j*.14,.31*p,.31*p,()=>swallow(true,t+.1*j));
   at(u-29,v,-.08,p*.95,p*.95,()=>swallow(true,t))
  }else{
   // A shock front and pressure rings viewed edge-on. Keep the trailing
   // aircraft clear through the transparent part of the cone.
   at(u+13,v,-.04,p,p,()=>{
    inked('M-89 -66Q6 -49 29 0Q4 58 -89 65L-58 52L-66 40Q11 20 22 0Q10 -30 -69 -42L-52 -46Z','#5cffff48');
    inked('M-73 -61L-33 -46L-49 -49L-17 -39L4 -26L-8 -35L11 -27L30 -1L14 16L22 12L9 26L-11 33L-4 34L-53 53Q3 24 17 0Q7 -24 -73 -61Z',cyan);
    line('M-62 -56Q5 -38 26 0Q9 32 -43 47',snow,2.1);
    for(let j=0;j<2;j++){
     const halo=new Path2D();
     halo.ellipse(-21-27*j,0,12+5*j,31+12*j,.04,-1.87+t*.3,1.46+t*.3);
     line(halo,cyan,3);line(halo,snow,1)
    }
   });
   spark(u+31,v,p*1.54,cyan)
  }
 }else if(ult){
  // Two curved flight paths meet and exchange height on the return.
  for(let i=-1;i<=1;i+=2){
   const u=11+(x+13)*(send-back);
   const v=aim+(y-aim)*send+i*(21+14*sin(t*TAU));
   if(!f){
    ribbon(-26,aim,u,v,i*40,12*p,trim,mint);
    for(let j=0;j<4;j++)flower(u-19*j,v+i*(14-j*4),j-t*8,p*(.64-j*.08))
   }
   if(f===(i===1)){
    const z=(i>0?.66:.74)*p;
    at(u,v,i*.19+.1*sin(12*t),z*(t>.62?-1:1),z,()=>swallow(false,t+i));
    knife(u+26-52*back,v,TAU*(t-.4),.58*p,false)
   }
  }
 }
}
// The lantern opens like the calyx of a flower. Its cage stays copper
// even under the white-hot centre. A single moth casts the large shadow.
function moth(t,large){
 for(let j=-1;j<=1;j+=2)at(0,0,j*.11*sin(25*t),j*(.73+.26*sin(t*28)),.94+.08*cos(t*18),()=>{
  inked('M1 -2Q30 -40 77 -38L67 -28L72 -30L60 -14L63 -17L55 -2Q38 8 33 8L51 11L43 17L47 23L34 24L36 28L17 30L8 22L9 11Z',purple,rose,2);
  inked('M9 -2Q25 -23 70 -35L58 -26L60 -26L45 -9L32 -1L48 -5L32 4L17 1L7 11Z',wine);
  inked('M7 -6L25 -20L61 -32L43 -25L55 -24L31 -19L19 -11Z',rose);
  inked('M12 7L17 24L26 26L40 23L25 21L39 15L20 12Z',rose);
  if(large){
   inked('M14 1Q35 -25 55 -17Q43 3 14 1Z',rose,blush);
   inked('M23 -2L34 -14L47 -15L38 -4Z',purple);
   inked('M32 -6L36 -12L39 -7Z',flame);
   line('M5 -4L28 -20L57 -28M6 11L18 27L32 26M12 13L36 19',blush,1.4);
   for(let i=0;i<6;i++){
    const u=60-6*i,v=-18+4.2*i;
    g.fillStyle=i%2?gold:rose;g.fillRect(u,v,2,2)
   }
  }
 });
 inked('M-3 -8L0 -12L3 -9L5 3L0 21L-4 5Z',gold,purple,2);
 line('M1 -7Q4 -22 17 -26M-1 -7Q-2 -23 -19 -28M0 -6L1 7',flame,1.4)
}
function lotus(t,z,big){
 for(let j=-3;j<=3;j++){
  const n=abs(j),h=.92-n*.12;
  at(j*4,n*2,j*.32*z,.6+.1*z,h,()=>{
   inked('M0 7Q-22 -12 -6 -28L0 -47L7 -28Q24 -15 0 7Z',wine,rose,1.5);
   inked('M0 7Q-15 -8 -4 -24L0 -42L5 -22Q13 -6 0 7Z',rose);
   line('M-1 5Q-13 -14 0 -41L3 -28M1 -4L4 -23',blush,1.7);
   if(big)spark(0,-38,.42+.13*sin(t*19+j),rose)
  })
 }
 glow(0,-9,26,19,rose);glow(0,-12,14,17,flame);
 line('M-10 -14L0 -3L12 -17M0 -3L1 -25',ivory,1.5)
}
function lamp(t){
 glow(0,0,62,74,rose,.71);
 line('M-8 -25Q-24 -52 0 -56Q23 -52 9 -25',purple,5);
 line('M-8 -25Q-21 -52 0 -55Q20 -52 9 -25',gold,1.7);
 inked('M-28 -25L-18 -32L-9 -32L-7 -41L6 -41L10 -32L18 -31L28 -24L22 -17L23 19L29 26L6 35L0 42L-7 35L-28 27L-22 18L-22 -19Z',purple,gold,2);
 inked('M-20 -17L0 -22L19 -17L20 20L0 24L-20 20Z',wine,rose,1.6);
 inked('M-17 -13L-9 -15L-8 16L-17 14ZM17 -14L10 -16L8 16L17 15ZM-6 -16L0 -17L7 -16L6 16L0 20L-6 16Z',rose);
 line('M-24 -21L0 -25L24 -21M-26 25L1 29L25 25M-17 -28L0 -32L18 -28',gold,2);
 line('M-17 -15L-18 13M-14 -28L0 -31M14 -27L21 -25M-16 26L-2 29',flame,1.1);
 inked('M-27 -25L-22 -29L-11 -31L-8 -35L8 -35L12 -31L21 -29L27 -25L5 -28L0 -30L-4 -28Z',wine,gold,1.3);
 line('M-21 -26L-13 -28L-6 -33L8 -33L13 -28L21 -26M-20 22L0 26L18 22',blush,1);
 for(let j=-1;j<=1;j+=2)at(0,0,0,j,1,()=>{
  line('M16 -13L12 -7L18 1L13 8L17 14M6 -20L7 -8L8 4L7 18',purple,1.8);
  line('M7 -18L8 -7L9 4L8 17M19 -16L21 16',gold,1);
  inked('M18 -18L26 -20L23 -8L20 -11Z',gold,wine,1.1);
  inked('M7 28L13 31L18 28L14 26Z',red,gold,1.1)
 });
 flower(0,-29,t*.4,.62,true);
 inked('M0 14L-8 8L-9 -3L-5 0L-1 -15L5 -5L5 -1L10 -4L8 7Z',ivory);
 glow(0,3,16,24,flame,.75);glow(0,3,8,10,snow,.65);
 for(let j=-1;j<=1;j++)at(13*j,33-abs(j)*3,.12*sin(t*12+j),1,1,()=>{
  line('M0 -3L0 9L-3 16M0 8L2 16',rose,1.5);
  g.fillStyle=gold;g.fillRect(-1,5,3,3)
 })
}
function lanterns(m){
 const {a,dash,skill,ult,aid,step,evo,x,y,t,p,f}=m;
 const u=evo?42:24,v=evo?-73:-38;
 const reach=ramp(t,.08,.38),bloom=ramp(t,.29,.54);
 if(a){
  const s=u+(x-u+16)*ramp(t,.03,.84),h=v+(y-v)*p;
  if(!f)ribbon(u,v,s,h,(step-1)*30,7*p,wine,rose);
  else for(let j=0;j<=step;j++){
   const k=p*(.34-.07*j);
   at(s-j*12,h+sin(t*15+j*3)*9,(step-1)*.36,k,k,()=>moth(t+j,true))
  }
 }else if(dash){
  if(!f)for(let j=0;j<6;j++){
   const q=j/5,s=.31-.15*q;
   ribbon(-100*q,2-j*12,4,-40,(j-3)*9,5*p,purple,rose);
   at(-103*q*p,-12-57*q+sin(t*9+j)*9,t*5,s*p,s*p,()=>moth(t+j,false))
  }
 }else if(skill||ult){
  const U=u+(x-u)*reach,V=v+(y-12-v)*reach-sin(reach*PI)*43;
  if(!f){
   glow(U,V,83*p,83*p,rose,.51);
   if(ult){
    const size=p*(.65+.42*bloom);
    at(U,V-26-16*bloom,-.13+.21*bloom,size,size,()=>moth(t,true))
   }else{
    // Three separate threads converge on the flame.
    for(let j=0;j<m.points.length;j++){
     const [tx,ty]=m.points[j],d=u+(tx-u)*reach,z=v+(ty-v)*reach;
     ribbon(u,v,d,z,j%2?21:-27,5*p,wine,rose);
     if(j)at(d,z,0,.38*p,.38*p,()=>lamp(t));
     at(d,z+17,.12*j,.21*p,.21*p,()=>moth(t+j,true))
    }
   }
   const l=p*(ult?.85-.63*bloom:.72);
   at(U,V,.13*sin(t*10),l,l,()=>lamp(t));
  }else if(ult){
   // A delayed bloom returns light toward Khang after the detonation.
   const recoil=ramp(t,.41,.84);
   if(recoil>0){
    ribbon(U,V,U+(u-U)*recoil,V+(v-V)*recoil,-61*recoil,11*p,rose,blush);
    at(u,v,.12,1,1,()=>spark(0,0,recoil,flame))
   }
   for(let j=0;j<m.points.length;j++){
    const [tx,ty]=m.points[j],d=u+(tx-u)*reach;
    const z=(.48+.54*bloom)*p*(j?.66:1.26);
    at(d,ty+41,(j-1)*.13,z,z,()=>lotus(t,.58+.95*bloom,true));
    if(t>.5)at(d,ty+23,0,z*.64,z*.64,()=>flower(0,0,t*8,.82,true))
   }
  }else spark(U,V,.77*p,rose)
 }else if(aid){
  if(!f)for(let j=0;j<5;j++){
   const xj=j*31-14,drop=5*sin(j*4+t*9);
   ribbon(xj,2,xj+4,-42+drop,11,4*p,wine,blush);
   at(xj,-43+drop,.13*sin(t*7+j),.32*p,.32*p,()=>lamp(t))
  }
 }else if(!f){
  at(0,-79,.1,p,p,()=>moth(t,true));
  glow(0,-40,61,72,rose,.63)
 }else at(0,3,0,p,p*.73,()=>lotus(t,1.44,true))
}
// Silver serpent. Solve the spine in local stage space and orient the
// overlapping scales along its tangent, so the light runs down every bend.
function cobra(t,open){
 inked('M-16 10Q-51 10 -48 -23L-65 -31L-55 -38Q-8 -57 12 -32L30 -24L39 -10L29 1L13 4L-6 16Z',grey,ink,2.6);
 inked('M-48 -18L-55 -30L-34 -41L-8 -40L9 -34L5 -28L-18 -31L-33 -28L-23 -27L-41 -17L-31 -13L-24 -1Z',metal);
 inked('M-36 -30L-12 -38L8 -31L10 -26L31 -19L37 -10L20 -10L-1 -5L5 -16L-20 -19L-36 -12Z',metal);
 inked('M-21 -21L-6 -16L20 -15L5 -8L-5 -8L-15 -15L-24 -16Z',ink);
 inked('M-8 -15L10 -13L1 -9L-5 -9Z',flame);
 line('M0 -14L1 -8M25 -13L32 -14M29 -11L35 -12',ink,1.9);
 line('M-54 -33L-32 -42L-8 -41L13 -32M-23 -23L-3 -18L16 -18M10 -25L30 -19',snow,1.9);
 inked('M-42 -17L-29 -25L-26 -15L-16 -10L-24 -5L-30 -7L-27 -1L-33 -3Z',grey,ink,1.5);
 line('M-45 -25L-39 -18L-40 -8M-36 -23L-33 -15L-27 -13M-41 -30L-33 -34',snow,1.55);
 for(let j=0;j<4;j++)at(-35+10*j,-30-3*sin(j),0,1,1,()=>{
  inked('M-6 0L-2 -5L5 -3L1 3Z',grey,metal,1);line('M-5 0L-2 -4L3 -3',snow,1)
 });
 inked('M-17 -7L27 -4L18 7L24 24L-4 17L-19 10Z','#27172a');
 at(-12,0,open*.52,1,.78,()=>{
  inked('M-5 2L39 4L44 8L24 18L10 19L0 14Z',metal,ink,2.5);
  inked('M-3 2L36 5L24 9L10 10Z',grey);line('M6 17L25 16L38 10',snow,1.6)
 });
 inked('M-15 -9L28 -6L36 -10L34 -5L28 -3L15 -1L4 -3L-9 0Z',grey,ink,1.4);
 for(let j=0;j<5;j++)at(-5+7*j,-3,0,.84,j===4?1:.36,()=>inked('M-3 0L4 0Q3 12 -6 19L-2 7Z',snow,ink,1));
 at(9,9,.14*sin(t*31),1,1,()=>line('M0 0Q11 8 23 3L38 9M24 3L37 -3','#e64573',1.66));
 spark(0,-11,.68,flame)
}
function serpent(t,z,x,y,X,Y,bend,n,head=true){
 const wave=sin(t*12)*7;
 let u=x,v=y;
 for(let j=1;j<=n;j++){
  const q=j/n,b=sin(PI*q),B=sin(TAU*q);
  const U=x+(X-x)*q+b*18+wave*B,V=y+(Y-y)*q+b*bend+wave*B;
  const angle=atan2(V-v,U-u),width=hypot(U-u,V-v),s=z*(.68+.48*q);
  at(u,v,angle,(width+4)/14,s,()=>{
   inked('M-2 -12L13 -14L16 -4L15 10L6 14L-3 9Z',grey,ink,1.65);
   inked('M-2 -11L11 -12L9 -7L14 -2L6 0L3 6L-1 2Z',metal);
   line('M-2 -9L8 -10L12 -3L7 1L13 5M8 -10L3 -6L6 -2',ink,1.16);
   line('M-2 -11L8 -12L12 -8M-1 7L6 10L13 7',snow,1.52);
   line('M-1 -3L4 -6L9 -3L4 2Z',ink,1);line('M4 2L7 -1',metal,1.1)
  });
  u=U;v=V;
 }
 if(head)at(X,Y,.13*sin(16*t),z,z,()=>cobra(t,1-ramp(t,.35,.48)*.97+ramp(t,.53,.69)*.88))
}
function scales(m){
 const {p,t,x,y,a,step,f,dash,aid,ult,change,skill,points}=m;
 if(a){
  const u=22+(x-11)*ramp(t,.04,.67),v=-54+11*(step-1);
  if(f){
   for(let j=0;j<(step===2?3:2);j++)at(u-11*j,v+9*j,-1.63+j*.1,p,p,()=>{
    inked('M-5 -13Q4 -6 5 1L-2 15L-15 23L-6 8Z',metal,ink,1.6);
    line('M-3 -10Q4 1 -10 17',snow,2)
   });
   if(step===2)glow(u,v,23,19,mint)
  }else ribbon(13,-52,u,v,-12,6*p,grey,snow);
 }else if(dash||change){
  if(!f){
   const X=dash?-107*p:-53*p;
   for(let j=0;j<3;j++){
    g.globalAlpha=.34+.28*j;
    serpent(t+j,p*.41,X,-54+24*j,11,-42,22*sin(j+t*9),10,false)
   }
   g.globalAlpha=1;
   if(change)serpent(t,p*.64,-16,0,27,-79,-16,15)
  }else if(change){
   for(let j=0;j<11;j++){
    const a=t*7+j*TAU/11;
    at(cos(a)*37*p,-55+42*sin(a),a,.83*p,.89*p,()=>{
     inked('M-11 -6L-6 -8L6 -7L15 -1L4 8L-5 8Z',metal,ink,1.6);
     inked('M-10 -5L8 0L-5 5Z',grey);line('M-9 -6L2 -5L10 -2',snow,1.2)
    })
   }
  }
 }else{
  const reach=ramp(t,.06,.38),wrap=ramp(t,.24,.56),squeeze=ramp(t,.47,.73);
  if(!f){
   if(skill){
    serpent(t,.74*p,-14,0,-13,-78,-14,15,false);
    glow(2,-51,45,63,metal,.53)
   }
   if(ult){
    for(let j=0;j<points.length;j++){
     const [u,v]=points[j];if(!j)continue;
     serpent(t+j,.39*p,8,-42,7+(u-7)*reach,v-14,-11*j,15)
    }
   }
   const tip=31+(x-40)*reach;
   serpent(t,(ult?.83:aid?.47:.63)*p,-13,-41,tip,y-(ult?35:14)*reach,-49*p,21);
  }else{
   const anchors=ult?points:[[x,y]];
   for(const [j,[u,v]] of anchors.entries()){
    const size=wrap*(j?.67:.93)*(1-.37*squeeze);
    if(size<.05)continue;
    // A stream of venom runs from each pair of fangs to the first
    // winding. Its path narrows as the silver bands are pulled tight.
    if(ult||aid){
     const k=j?.39:ult?.83:.47;
     const X=j?7+(u-7)*reach:31+(u-40)*reach;
     const Y=j?v-14:v-(ult?35:14)*reach;
     const anchor=new Path2D(),turn=wrap*(1-squeeze);
     anchor.moveTo(X+18*k*p,Y+7*k*p);
     anchor.bezierCurveTo(X+37*k*p,Y+27*k*p,u-61*turn,v-7*size,u+36*size,v-11*size);
     line(anchor,grey,4*p);line(anchor,snow,1.38*p);
     glow(u+36*size,v-11*size,15*wrap,11*wrap,cyan,.56);
    }
    at(u,v+5,-.18,size,size,()=>{
     if(ult||aid){
      for(let l=0;l<2;l++){
       for(let i=0;i<13;i++){
        const a=i*PI/12;
        at(-39*cos(a),l*17+10*sin(a)-8*cos(a),.38*cos(a),.79,.82,()=>{
         inked('M-9 -6L3 -9L10 -4L9 5L-2 9L-9 4Z',metal,ink,2);
         inked('M-8 -3L-1 -6L5 -1L-1 4Z',grey);line('M-6 -5L0 -7L7 -3M-6 5L3 6',snow,1.65)
        })
       }
      }
      line('M-37 10Q-47 15 -38 27M38 -9Q45 -1 38 9',grey,9);
      line('M-37 10Q-47 15 -38 27M38 -9Q45 -1 38 9',snow,1.75);
     }
     spark(-13,-4,p*1.16,cyan)
    })
   }
  }
 }
}
function flecks(m){
 const {id,t,f,a,p,ult,x,y,dash}=m;
 const n=a?5:ult?17:9,c=id===wake?blush:id===spring?gold:id===silver?metal:cyan;
 for(let j=0;j<n;j++){
  if(!!(j%3)===f)continue;
  const u=rand(j*8),v=rand(j+41),z=.5+u,phi=TAU*(v+t*.42);
  const X=dash?-84*u:p*(x*.6+cos(phi)*(a?26:83)),Y=y+sin(phi)*(a?15:53);
  at(X,Y,phi,z*p,z*p,()=>{
   if(id===wake&&j%2===1)at(0,0,phi,.09,.09,()=>moth(t+j,false));
   else inked('M-2 0L1 -1L6 -1L2 2Z',c)
  })
 }
}
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
function draw(ctx,o){
 const {id,kind='ult',layer='both'}=o;
 if(![spring,sonic,wake,silver].includes(id))return false;
 const t=(o.still||quiet.matches)?.39:sat(o.progress??.39);
 if(!t||t===1)return false;
 const p=.08+.92*ramp(t,.03,.35)-.23*ramp(t,.65,.98);
 const ult=kind==='ult',a=kind==='attack',skill=kind==='skill';
 const zoom=(o.height||75)/100,ox=o.x||0,oy=o.y||0;
 const targeted=(ult||skill)&&Number.isFinite(o.targetX)&&Number.isFinite(o.targetY)&&hypot(o.targetX-ox,o.targetY-oy)>9;
 const dir=targeted?Math.sign(o.targetX-ox)||1:o.face<0?-1:1;
 const x=targeted?(o.targetX-ox)/zoom*dir:ult?116:99,y=targeted?(o.targetY-oy)/zoom-41:-46;
 const points=[[x,y]];
 if(targeted&&o.chain?.length){
  for(const pt of o.chain){
   if(!Number.isFinite(pt.x)||!Number.isFinite(pt.y)||points.length>=3)continue;
   const u=(pt.x-ox)/zoom*dir,v=(pt.y-oy)/zoom-41;
   if(hypot(x-u,y-v)>12)points.push([u,v])
  }
 }else if(!targeted&&ult&&id===silver)points.push([x-56,y+12],[x+58,y+12]);
 else if(!targeted&&(ult||skill)&&id===wake)points.push([x-51,y-8],[x+51,y-8]);
 const view=max(1,...points.map(([u,v])=>max((u+84)/(w-left),(77-u)/left,(112-v)/top,(51+v)/(h-top))));
 const scale=ratio/view;
 const m={id,t,p,a,step:abs(o.step||0)%3,ult,skill,dash:kind==='dash',aid:kind==='support',change:kind==='evolve',evo:o.evo,x,y,points};
 const paint=id===wake?lanterns:id===silver?scales:birds;
 g.save();ctx.save();
 try{
  g.clearRect(0,0,sheet.width,sheet.height);
  g.translate(left*ratio,top*ratio);g.scale(scale,scale);g.lineJoin='round';g.lineCap='round';
  if(layer!=='front'){m.f=false;paint(m);flecks(m)}
  if(layer!=='back'){m.f=true;paint(m);flecks(m)}
  g.resetTransform();g.globalCompositeOperation='source-atop';g.globalAlpha=.66;
  g.fillStyle=hatch;g.fillRect(0,0,sheet.width,sheet.height);
  ctx.translate(ox,oy);ctx.scale(zoom*dir,zoom);
  ctx.imageSmoothingEnabled=zoom<scale*.84;
  ctx.globalAlpha*=ramp(t,0,.15)*(1-ramp(t,.66,.99));
  ctx.drawImage(sheet,-left*view,-top*view,w*view,h*view);
  return true
 }finally{ctx.restore();g.restore()}
}
window.Q18Spirit=Object.freeze({draw});
})();

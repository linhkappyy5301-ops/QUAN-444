// QUẬN 444: MÁU VÀ SẮT · 10.18. Three forces on Duy's 100-high stage.
// The sprite stays on the middle plane. Inks accumulate at the size of
// the old combat sprites and resolve to pixels before the fitting room zoom.
(()=>{
'use strict';
const {sin,cos,PI}=Math, tau=2*PI,clamp=n=>Math.min(1,Math.max(0,n));
const ease=(t,a,b)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
const noise=i=>{let x=sin(i*327.31+14.12)*9321.13;return x-Math.floor(x)};
const paths=new Map();
function path(d){if(typeof d!=='string')return d;if(!paths.has(d))paths.set(d,new Path2D(d));return paths.get(d)}
const surface=document.createElement('canvas'),c=surface.getContext('2d');
const W=400,H=226,X=144,Y=176,S=1.5;
surface.width=W*S;surface.height=H*S;surface.v10Inked=true;
// A stationary two-tone dither in sprite space keeps broad highlights
// legible even as the background flickers. Generate the tile once.
const dither=(()=>{
 const tile=document.createElement('canvas');tile.width=tile.height=64;
 const ctx=tile.getContext('2d');
 for(let i=0;i<64*64;i++){
  const x=i%64,y=i>>6,w=noise(i);
  if(w<.18)continue;
  ctx.fillStyle=(x+y)%2?w>.81?'#100d3052':'#130e1b23':w>.65?'#ffebc04d':'#ffffdc1c';
  ctx.fillRect(x,y,1,1)
 }
 return c.createPattern(tile,'repeat')
})();
function pen(d,col,w=0,edge){
 const p=path(d);
 if(col){c.fillStyle=col;c.fill(p)}
 if(w){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}
}
function line(d,col,w=1){pen(d,null,w,col)}
function at(x,y,a,w,h,fn){
 c.save();c.translate(x,y);c.rotate(a);c.scale(w,h);fn();c.restore()
}
function dot(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function glow(x,y,w,h,col,p=1){
 c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=p;
 const g=c.createRadialGradient(0,0,0,0,0,1);
 g.addColorStop(0,col);g.addColorStop(.45,col+'77');g.addColorStop(1,col+'00');
 dot(-1,-1,2,2,g);c.restore()
}
function grain(d,n,w,h,x,y,a,b){
 c.save();c.clip(path(d));
 for(let j=0;j<n;j++)dot(x+w*noise(j),y+h*noise(j+60),1+noise(j+1)*3,.87,j%3?a:b);
 c.restore()
}
function flare(x,y,s,col){
 glow(x,y,18*s,14*s,col,.8);
 at(x,y,-.09,s,s,()=>pen('M-21 0L-3 -1L-1 -3L1 -10L2 -2L26 0L3 1L0 10L-2 1Z','#fffde1'))
}
const indigo='#0b1128',pearl='#eafff9',brine='#117cbc',mist='#6effe0',deep='#102a54';
const pink='#fe548b',lilac='#8e235c',blush='#ffd6dc',ice='#fff9ee';
const gold='#ffc04e',copper='#924020',jade='#18955f',mint='#96ff94',shade='#093e3f';
function breakers(t,a,scale,dir){
 // Crest ripples against the direction of the tide.
 for(let j=0;j<8;j++){
  let h=noise(j+310),x=16*j,y=7*sin(j*1.6+t*18),size=scale*(.48+h);
  at(x,y,a+.5*sin(j+t*12),dir*size,size,()=>{
   pen('M-19 3Q-10 4 -6 -5Q-3 -13 6 -9L1 -8L6 -5L0 -5L-5 0L1 -1L-4 3Z',mist);
   line('M-10 -1Q-4 -10 3 -10L6 -7',pearl,1.1)
  })
 }
}
function brinePool(cx,t,r,m){
 glow(cx,0,r*1.3,r*.23,brine,.59);
 at(cx,-1,0,r,r*.2,()=>{
  const fill=c.createRadialGradient(0,0,.07,0,0,1);
  fill.addColorStop(0,indigo);fill.addColorStop(.42,deep);fill.addColorStop(.68,brine);fill.addColorStop(1,'#22345a00');
  dot(-1,-1,2,2,fill);
  for(let j=0;j<16;j++){
   let n=j/16,z=.22+.8*n;
   c.beginPath();c.arc(0,0,z,j*2.31-t*(7+n*5),j*2.31-t*(7+n*5)+2.55-1.5*noise(j));
   c.strokeStyle=j%3?j%2?mist:'#287db0':pearl;c.lineWidth=.012+.023*noise(j+5);c.stroke()
  }
 });
 if(m)at(cx-r*.85,-2,0,r/67,1,()=>breakers(t,0,.49,-1))
}
// The lower jaw moves independently. Front teeth overlap the prey only
// at contact, then sink under the foam in the recovery.
function leviathan(t,open){
 const body='M-76 45L-65 2L-78 -31L-54 -23L-64 -54L-38 -44L-20 -66L-14 -53L10 -59L30 -41Q56 -40 78 -24L92 -16L100 -6L94 0L71 -2L64 1L46 -1L35 3L12 -3L0 15L-8 43Z';
 for(let j=0;j<7;j++){
  const z=j*.79+12*t;
  at(-8-j*5,24-j*6,.17*sin(z),1,1,()=>{
   pen('M0 -9Q-47 -3 -61 -34Q-70 -48 -81 -35Q-68 -43 -64 -25Q-50 5 -6 3Z',j%2?deep:brine);
   line('M-6 -8Q-44 -4 -60 -30',mist,.9)
  })
 }
 pen(body,indigo,3,indigo);
 pen('M-57 25L-64 -16L-42 -3L-51 -41L-24 -35L-20 -53L-7 -39L10 -54L35 -35L69 -27L91 -13L64 -17L41 -14L15 -16L3 -6L-16 -19L-6 -4L-22 -9L-11 10Z',deep);
 pen('M-67 -44L-40 -41L-26 -31L-35 -45L-3 -29L-10 -41L9 -52L23 -40L17 -43L10 -38L25 -32L51 -35L74 -25L37 -30L24 -25L-3 -23L-12 -30L-14 -27Z',brine);
 pen('M-58 -45L-38 -43L-45 -47L-26 -42L-35 -45L-16 -38L-18 -54L-13 -48L-3 -51L-12 -44L2 -34L-18 -40L-9 -34Z',mist);
 for(let j=0;j<4;j++){
  at(-41+j*9,8-j*6,-.24,.64+j*.09,.89,()=>{
   pen('M0 -31L-8 -23L-9 3L-17 15L-16 -5L-12 -24Z',brine);
   line('M-8 -23L-10 -5L-15 10',mist,1.2)
  })
 }
 grain(body,245,169,82,-75,-55,'#8fffe046','#15102070');
 // Rows of backward facing scales run into the gill plates.
 for(let j=0;j<4;j++)for(let k=0;k<5;k++){
  const x=-26+7*k-3*j,y=-31+5*j-1.6*k;
  at(x,y,-.21,.58,.62,()=>{
   pen('M-6 1L-2 -2L5 -1L-1 3Z',j%2?brine:deep);
   line('M-6 2L-2 -2L3 -1',j%2?mist:'#58acd1',1.05)
  })
 }
 line('M-43 -42L-20 -35M-13 -45L9 -54L26 -36L42 -37L73 -25L93 -15',pearl,1.5);
 pen('M9 -21L33 -26L49 -17L26 -8L20 -12L12 -11Z',indigo);
 pen('M13 -23L43 -19L32 -13L24 -13Z',mist);
 pen('M9 -28L26 -27L42 -22L57 -23L37 -17L29 -20Z',brine);
 pen('M28 -22L33 -18L31 -12Z',indigo);
 line('M14 -26L39 -21L48 -22',pearl,1.4);
 glow(29,-17,21,9,mist,.65);
 pen('M61 -13L79 -15L71 -10L83 -9L65 -8Z',indigo);
 // Contact membrane and tendons.
 const gap=15+36*open;
 const g=new Path2D();g.moveTo(-3,-8);g.lineTo(83,-5);g.lineTo(71,gap);g.lineTo(29,gap*.8);g.lineTo(-10,20);g.closePath();
 pen(g,'#0c1225');
 glow(50,6+gap/2,44,17+gap/2,brine,.68);
 for(let j=0;j<4;j++)at(4*j,2*j,.06*j,1,.5+open*.39,()=>line('M22 -1L9 17L25 8',j===1?brine:deep,1));
 function fangs(side){
  for(let j=0;j<11;j++){
   const n=noise(j+side),x=14+j*7.45;
   at(x,-3+sin(j*1.3)*2,.06-.24*n,.8,.47+n*.42+(j===1||j===9?.48:0),()=>{
    pen('M-4 0L4 -1L1 8L-6 20L-3 9Z',j%2?pearl:'#b4ffed',1,deep);
    pen('M-4 0L1 1L-5 18Z','#4485ac');
   })
  }
 }
 at(4,0,0,1,1,()=>fangs(1));
 at(0,13,.41*open,1,1,()=>{
  pen('M-17 22L-8 -4L19 2L60 0L91 -2L95 4L76 13L56 12L43 18L18 20L-7 32Z',deep,3,indigo);
  pen('M-2 24L33 16L19 14L50 11L77 10L93 3L65 15L59 12L47 18L39 16L26 21Z',brine);
  line('M3 15L22 12L35 14L42 11L61 10L81 6L93 1',mist,1.3);
  at(0,0,0,.97,-.8,()=>fangs(4))
 });
 // A light on a bent dorsal spine, answering the hook on Duy's head.
 at(5,-48,.07*sin(t*13),1,1,()=>{
  line('M0 5Q35 -51 68 -4',deep,4);
  line('M0 4Q34 -49 68 -4',mist,1.5);
  glow(68,-4,20,20,mist);flare(68,-4,.7,mist)
 })
}
function ocean(m){
 const {t,p,a,d,f,ult,skill,aid,change,step,evo}=m;
 if(!f){
  brinePool(ult?70:skill?52:0,t,(a?42:d?61:ult?119:80)*p,!a);
  if(skill||ult){
   // A two-stage undertow. Pull the surface inward before the jaw appears.
   const cx=ult?84:57;
   for(let j=0;j<3;j++){
    at(cx,-3-8*j,0,p*(1-j*.16),.23+.04*j,()=>{
     for(let n=0;n<3;n++){
      const radius=74-9*j,theta=n*tau/3-10*t+j;
      c.beginPath();c.arc(0,0,radius,theta,theta+1.72);c.lineWidth=3+j;c.strokeStyle=j===1?brine:mist;c.stroke();
      c.beginPath();c.arc(0,0,radius-4,theta-.4,theta+1.2);c.lineWidth=1.9;c.strokeStyle=pearl;c.stroke()
     }
    })
   }
  }
  if(ult||change){
   const x=ult?28+44*p+43*m.fade:-28,y=(ult?-49:-71)*p;
   glow(x,y,112*p,88*p,brine,.52);
   const close=ease(t,.39,.57);
   at(x+close*8,y+17*close,(-.16-.32*(1-p)+.23*close),p*(ult?.96:.56),p*(ult?.96:.56),()=>leviathan(t,1-.94*close));
  }else if(aid||d){
   for(let j=0;j<4;j++)at(-9,-10-j*6,.1*j,1,1,()=>{
    pen('M0 -1Q-70 -1 -120 -42L-89 -18L-99 -19Q-69 1 0 5Z',j%2?brine:deep);
    line('M-1 -2Q-56 -3 -102 -30',mist,1.1)
   })
  }
 }else if(a||skill||aid){
  const s=a?.57+.08*step:aid?.72:1.03;
  if(a){
   at(23,-44,[.27,.18,-.26][step],p,p,()=>{
    pen('M0 2L24 -4L62 -3L77 -14Q58 9 24 4Z',brine);
    line('M2 -1L33 -3Q65 0 78 -14',mist,2.2);
    line('M3 1L32 -1L57 -3',pearl,1)
   })
  }
  at(19+13*p,a?-24:-6,a?[.19,-.05,-.31][step]:-.17,s*p,s*p,()=>{
   pen('M-31 8Q30 0 54 -24Q89 -95 138 -55L122 -58L132 -47L121 -41Q85 -42 78 -12L92 -19L72 5L2 9Z',deep,1.6,indigo);
   pen('M-12 4Q41 -8 55 -31L69 -54L64 -42Q97 -84 139 -55L123 -58L127 -43L116 -47Q108 -54 95 -43L104 -42Q80 -39 78 -18L70 -4L80 -8L50 2Z',brine);
   pen('M42 -16L61 -39L63 -51L65 -40Q104 -90 139 -55L122 -58L131 -49L122 -44L113 -48L122 -52L111 -55L96 -52L107 -49L91 -48L75 -37L85 -40L72 -26L64 -25L48 -11Z',mist);
   line('M40 -14L58 -31L70 -47Q109 -83 138 -54L118 -58L124 -49L111 -50',pearl,2);
   line('M14 3L42 -5L63 -19L59 -12L77 -31Q94 -45 100 -44',pearl,1.25);
   breakers(t,-.5,.54,1)
  })
 }else{
  at((ult?-23:-83),0,0,ult?1.54:1,1,()=>breakers(t,-.5,.84,-1));
  if(ult&&t>.4&&t<.72){
   const x=137+(t-.4)*117,k=ease(t,.41,.54)*(1-ease(t,.58,.72));
   flare(x,-39,k*1.49,mist)
  }
 }
}
function moon(){
 glow(0,0,1.7,1.7,pink,.6);
 const disc=new Path2D();disc.arc(0,0,1,0,tau);c.clip(disc);
 const g=c.createLinearGradient(-1,-1,.68,1);g.addColorStop(0,ice);g.addColorStop(.55,blush);g.addColorStop(1,pink);
 pen(disc,g);
 for(let j=0;j<82;j++){
  const u=noise(57+j)*2-1,v=noise(j)*2-1;
  const cr=new Path2D();cr.arc(u,v,.015+.14*noise(32+j),0,tau);pen(cr,j%3?'#e44b8821':'#fafff03a')
 }
 for(let j=0;j<9;j++)dot(noise(j)*2-1,noise(j*8)*2-1,.8,.012,'#fff5dd99');
 line(disc,ice,.064)
}
function sakura(){
 pen('M0 2Q-8 -5 -3 -11L1 -8L2 -12Q7 -8 4 -4L0 2Z',blush,.7,lilac);
 pen('M0 2Q0 -7 -3 -9L2 -7L2 -10L4 -7Z',pink)
}
function wolf(t,evo){
 // Flame mane undulates in three strips behind the jaw.
 for(let j=0;j<4;j++)at(0,-4+j*9,.16*sin(12*t+j),1-j*.09,1,()=>{
  pen('M8 -14Q-49 -7 -96 -34L-81 -15L-128 -30L-90 -5L-99 -2L-37 4L-44 11L-14 7L7 0Z',j%2?lilac:pink);
  line('M6 -10Q-47 -6 -96 -32L-76 -14L-122 -28',j%2?pink:blush,1.1)
 });
 function paw(){
  pen('M-16 0L13 -13L36 -1L45 -7L81 -9L96 -2L101 9L93 5L90 10L79 9L72 3L26 16L4 28L12 21L-24 26Z',lilac,2,'#ff7bae');
  pen('M-12 3L14 -10L29 -3L11 6L43 -4L75 -8L92 -3L97 4L85 -1L80 5L75 1L42 6L54 0L21 9L27 4L-12 18L-5 12Z',blush);
  line('M27 0L75 -8L94 -2M31 9L54 1L63 1',ice,2);
  for(let j=0;j<3;j++)at(94-j*6,j*2,.07,1,1,()=>pen('M-3 -2Q9 -5 13 10L5 4L-2 2Z',ice,1,lilac))
 }
 at(-13,12,-.05+.16*sin(13*t),.7,.67,paw);
 const face='M-38 19L-18 7L-51 11L-25 -4L-62 -17L-35 -20L-77 -49L-34 -41L-50 -61L-16 -49L-13 -74L18 -56L43 -46L53 -31L79 -23L73 -10L64 -5L45 -6L26 -10L38 8L51 7L59 12L35 20L21 13L25 23L9 15L-17 24L-9 15Z';
 pen(face,'#922354',3,pink);
 pen('M-37 16L-14 6L-43 7L-20 -6L-54 -16L-30 -19L-64 -45L-16 -30L-41 -55L-13 -45L-9 -68L20 -52L41 -43L49 -28L78 -22L68 -7L47 -7L20 -13L6 -8L-4 4L4 1L-7 12Z',blush);
 pen('M-12 -68L1 -41L-13 -44L-35 -36L-5 -25L-22 -25L-3 -12L-31 -6L-10 -4L-24 2L-5 -1L-1 -9L14 -12L8 -24L-2 -34L15 -42Z',pink);
 pen('M-6 -62L5 -53L7 -44L1 -47L3 -42L-4 -44Z',lilac);
 pen('M7 -45L32 -47L46 -31L61 -25L42 -25L36 -29L17 -28L0 -41L20 -35Z',ice);
 pen('M3 -34L24 -31L37 -23L49 -24L44 -19L31 -20L20 -26L12 -26Z','#631849');
 pen('M18 -30L34 -24L21 -26Z',ice);
 pen('M70 -24L81 -25L78 -14L72 -13L67 -17Z',lilac);
 line('M66 -22L80 -25M33 -19L52 -18L61 -13L71 -14M-48 -59L-15 -47M-34 -40L-48 -44L-25 -33',ice,2);
 line('M15 -21L6 -24L19 -14L8 -16L21 -9',lilac,1.8);
 pen('M21 -10L56 -7L72 -10L57 -3L42 -4L49 7L39 9Z','#411335');
 for(let j=0;j<6;j++)at(39+5*j,-6,0,1,j===4?1:.51,()=>pen('M-2 -1L2 -1L-2 9Z',ice));
 pen('M29 6L46 8L51 4L59 11L41 15Z',blush);
 grain(face,194,124,77,-55,-65,'#ff366825','#ffffff9e');
 // Bands of fur break the silhouette between the cheek and neck.
 for(let j=0;j<7;j++)at(-12-j*4,-10+j*4,.15*sin(17*t+j),.46+j*.057,.63,()=>{
  pen('M0 -5L-14 -2L-30 -6L-21 0L-39 -4L-16 4L-2 -1Z',j%2?blush:lilac);
  line('M-37 -5L-19 2L-10 0',j%2?ice:pink,1.1)
 });
 pen('M8 -28L16 -23L11 -21L27 -16L16 -14L20 -9L6 -15L11 -17L2 -22Z',lilac);
 line('M11 -23L8 -22L20 -17L14 -16',pink);
 if(evo){
  // The same crescent as the beast's cherry-steel helmet.
  pen('M8 -48Q32 -57 22 -80Q51 -59 25 -40L17 -37Z',gold,1.8,lilac);
  pen('M16 -46Q33 -53 27 -72Q43 -57 24 -44Z',copper);
  line('M12 -47Q32 -55 23 -78',ice,2);
  pen('M5 -40L14 -46L21 -40L16 -33Z',gold,1,lilac);
  pen('M9 -40L14 -43L18 -39L15 -36Z',pink)
 }
 flare(27,-27,.77,pink);
 at(-24,19,.03+.2*sin(9*t),1.22,1,paw)
}
function blossom(m){
 const {t,p,a,d,f,ult,skill,aid,change,step}=m;
 if(!f){
  const r=(ult?49:change?32:15)*p;
  if(ult||change||aid)at(ult?53:-30,ult?-101:-95,0,r,r,moon);
  if(ult){
   const x=19+49*p+29*ease(t,.31,.51)+46*m.fade;
   glow(x,-65,137,68,pink,.55);
   at(x,-59+10*sin(t*11),.19-.48*(1-p),p,p,()=>wolf(t,m.evo))
  }else if(d||skill||change){
   for(let j=0;j<8;j++)at(5,-21-7*j,.23*sin(t*10+j),p*(.53+noise(j)*.57),1,()=>{
    pen('M0 0Q-78 4 -135 -2L-75 2L-94 4L-12 6Z',j%2?pink:lilac);
    line('M-95 0L-19 2',blush,.75)
   })
  }
 }else if(!d){
  const L=a?.73:skill?1.24:1;
  const y=ult?-17:-47;
  const theta=a?[.52,-.36,-.94][step]:skill?-.28:ult?-.07:.18;
  at(ult?2:23,y,theta+(1-p)*.8-m.fade*.5,p*L,p*L,()=>{
   pen('M-41 23Q36 59 148 -27Q89 41 32 36Q-1 41 -41 23Z',lilac);
   pen('M-41 20Q35 58 148 -27Q81 39 12 34L26 32L-7 32Z',pink);
   line('M-41 19Q31 57 147 -27',blush,4);
   line('M-39 20Q44 57 147 -27',ice,2.5);
   line('M3 39Q86 46 136 -13M26 25L55 18L108 -7',blush,1);
   flare(91,7,.76,pink)
  });
  if(a||skill){
   // Katana hilt and spine follow the striking wrist.
   const angle=a?[.18,.45,-.77][step]:-.38;
   at(a?(step===2?34:23):33,a?(step===2?-62:-44):-48,angle+.71*(1-p),p*L,p*L,()=>{
    pen('M0 -2L26 -2L70 -5L88 -12L84 -6Q50 2 0 2Z',ice,1,pink);
    line('M-9 0L7 0M7 -5L7 5',lilac,4);line('M7 -5L7 5',gold,1.5)
   })
  }else if(ult||change){
   for(let j=0;j<3;j++)at(22+45*j,-8-j*j*5+3*sin(11*t+j),j+t*2,p*(.58+.17*j),p*(.58+.17*j),()=>{
    for(let i=0;i<5;i++)at(0,0,tau*i/5,1,1,sakura);
    glow(0,0,5,5,gold);dot(-1,-1,2,2,ice)
   })
  }
 }
}
function fist(evo){
 const bracer='M-22 -25L7 -18L50 -21L66 21L6 18L-22 22L-14 11L-29 7L-17 0L-25 -8L-14 -11Z';
 pen(bracer,shade,2,jade);
 pen('M-16 -20L4 -16L52 -20L47 -6L-9 -3L4 -9L-12 -10Z',jade);
 pen('M-12 -20L4 -15L45 -18L23 -15L4 -10Z',mint);
 for(let j=0;j<4;j++)at(15+j*8,0,.04,1,1,()=>{
  line('M-3 -15L1 -10L2 12L-1 17',indigo,3);
  line('M-3 -15L2 -10L3 12',gold,1)
 });
 if(evo){
  // Extend the visor's fins down the bracer.
  for(let j=0;j<3;j++)at(14+j*11,-14,-.1,.84,.7+j*.12,()=>{
   pen('M3 0L-22 -29L-19 -16L-31 -19L-5 5Z',jade,1.8,indigo);
   line('M3 -1L-22 -29L-17 -14',mint,1.6)
  })
 }
 grain(bracer,170,80,40,-24,-20,'#fff95947','#3fff91ab');
 pen('M-5 -22L9 -21L4 -13L6 12L12 19L-4 24L-8 12L-7 -12Z',gold,2,copper);
 pen('M-5 -12L6 -17L3 2L6 12L-4 17Z',copper);
 line('M-5 13L-6 -13L1 -19L6 -18',ice,2);
 pen('M43 -16L59 -27L86 -26L97 -17L98 9L80 25L62 22L48 15L43 2Z',copper,2,indigo);
 pen('M45 -13L57 -24L72 -25L77 -21L67 -10L55 -5L62 -4L50 7Z',gold);
 for(let j=3;j>=0;j--){
  const x=67+6*sin(j*1.6),y=-21+j*11.7;
  at(x,y,-.11,j===3?.8:1,1,()=>{
   pen('M-4 -5L9 -9L23 -7L29 -2L28 6L19 10L6 8L-5 2Z',copper,2,indigo);
   pen('M-3 -4L9 -8L22 -6L28 -2L23 3L7 3L-3 0Z',gold);
   pen('M4 -4L10 -7L20 -5L25 -3L13 -3L12 0Z',ice);
   line('M18 -5L22 1L22 6',copper,1.4);
   line('M3 3L21 4',jade,1);
   line('M22 -5L27 -3L23 1M5 -4L11 -6',ice,.84);
   line('M-1 -3L5 -1L8 4M10 -7L11 -3',copper,.94);
   line('M4 4L1 7M7 4L4 7M10 4L7 7M13 4L10 7',indigo,.74)
  })
 }
 pen('M40 7L52 1L66 5L75 13L74 21L67 25L55 19L44 20Z',copper,2,indigo);
 pen('M42 9L52 2L66 7L74 14L68 18L56 13L48 15Z',gold);
 line('M43 8L53 3L66 7L72 12',ice,1.5);
 line('M57 6L52 10L51 14',copper,1.7)
}
function hero(m){
 const {t,p,a,d,f,ult,skill,aid,change,step}=m;
 if(!f){
  const dir=skill||aid?1:-1;
  glow(ult?62:13,-46,ult?124:87,66,jade,.48);
  for(let j=0;j<(a?5:11);j++){
   const x=noise(j*2)*39,y=-46+noise(j+4)*39-j*(a?6:4)+4*sin(16*t+j);
   at(20+x*.38,y,-.07-.16*sin(j+2*t),p*(.56+noise(j)*.5)*-dir,1,()=>{
    pen('M6 0L-55 6L-46 2L-116 1L-37 -3L-8 -7Z',j%3?jade:gold);
    line('M-98 1L-17 -2L-9 -5',j%2?ice:mint,1.45)
   })
  }
 }
 if((a&&f)||(ult&&!f)){
  const s=a?.41+.08*step:1.22;
  const theta=a?[.13,-.21,-.6][step]:-.09;
  const x=(ult?23:27)+(ult?18:13)*p+14*ease(t,.31,.47)+19*m.fade;
  if(ult){
   at(12,-44,theta,p,p,()=>{
    pen('M0 -4L13 -11L5 -15L47 -21L56 16L-7 12L12 7Z',shade);
    pen('M-6 -4L16 -8L7 -14L37 -16L39 -4L23 -2Z',jade);
    line('M4 -4L18 -8L11 -13L37 -16M17 6L-4 9L44 13',mint,1.4);
   });
   glow(x+97,-55,62,48,gold,.69)
  }
  at(x,-45,theta+(1-p)*.21,p*s,p*s,()=>{
   for(let j=0;j<5;j++)at(92,-5,(j-2)*.52,1,1,()=>{
    pen('M0 0L38 -4L10 1L25 4L2 7Z',j%2?gold:mint)
   });
   fist(m.evo);flare(103,-13,.91,gold)
  })
 }else if(f&&!d&&!ult){
  // A ribbed lenticular shield seen edge-on as Duy catches the blow.
  const x=(change?25:aid?57:47)+7*ease(t,.26,.41),lean=skill?.14:.03;
  if(change){
   for(let n=0;n<2;n++)at(n?17:-17,-37,n?.41:-.55,(n?1:-1)*p,p,()=>{
    pen('M3 26L-2 3L16 -38L23 -53L36 -36L28 -13L13 3Z',shade,2,indigo);
    pen('M7 10L2 1L24 -47L32 -36L13 1Z',jade);
    for(let j=0;j<4;j++)at(10+j*5,-8-j*10,-.43,.9,.9,()=>{
     pen('M-6 -4L13 -1L5 4L-10 0Z',gold,1,copper);
     line('M-7 -4L8 -2',ice,1.2)
    });
    line('M20 -44L23 -53L36 -36L26 -10L12 4',mint,2)
   });
   return
  }
  at(x,-48,lean+(1-p)*.47,p*(aid?1.22:1),p,()=>{
   const rim='M-12 -57Q37 -58 37 -4Q34 33 -11 54L-23 40Q-8 0 -23 -41Z';
   pen(rim,shade,3,copper);line(rim,gold,1.8);
   for(let j=0;j<7;j++){
    const y=-43+13*j,u=27-15*(1-sin((j+.3)*PI/7));
    const panel=new Path2D();panel.moveTo(-16,y+4);panel.lineTo(u-3,y-8);panel.lineTo(u+3,y+2);panel.lineTo(-16,y+13);panel.closePath();
    pen(panel,j%2?jade:shade,1.4,j%2?mint:gold);
    line(new Path2D('M-13 '+(y+6)+'L'+(u-5)+' '+(y-5)),indigo,1.4);
    dot(-12,y+8,3,2,gold);
    dot(u-4,y,2,2,mint)
   }
   pen('M-12 -58Q41 -63 39 0Q33 37 -12 54Q40 10 22 -29Q14 -48 -12 -58Z',copper,1.5,gold);
   pen('M-9 -57Q35 -55 39 -11L31 -14L27 -11L20 -34Z',gold);
   grain(rim,160,62,110,-23,-56,'#fffd973d','#3cff915e');
   line('M-9 -57Q38 -55 39 -4Q37 28 -10 53',ice,2);
   line('M6 -65Q61 -28 40 18L27 36',mint,2);
   flare(39,-6,1.36,gold);
   if(skill&&t>.28)at(37,-6,0,p,p,()=>{
    for(let j=0;j<5;j++)at(0,0,(-.8+j*.4)*(1+m.fade),.37+noise(j)*.56,.6,()=>{
     pen('M4 2L37 -5L22 -2L69 -9L38 0L44 2Z',j%2?gold:mint);
     line('M5 0L51 -6',ice,.9)
    })
   })
  })
 }
}
function motes(m){
 const {t,p,a,f,d,ult,evo,id}=m;
 const flower=id==='xuan-ve',sea=id==='ben-cang';
 const n=(a?7:ult?23:12)+(evo?4:0);
 const phase=ease(t,.1,.75);
 for(let j=0;j<n;j++){
  if(!!(j%3)===f)continue;
  const r=noise(j+13),v=noise(j+29),phi=j*2.4+phase*1.7,z=(.41+.62*r)*(f?1:.77);
  let x=32+(ult?68:12)+cos(phi)*(a?35:86)*p,y=-42+sin(phi)*(a?22:56)*p;
  if(d){x=13-r*125*p;y=-v*71}
  else if(sea){
   x=(ult?65:38)+(v-.5)*(a?100:203)*p;
   y=1-(.2+r)*(a?51:98)*sin(PI*phase)
  }else if(!flower){
   x=(ult?155:52)+phase*(42+r*48)*cos(phi);
   y=-43+phase*(51+v*34)*sin(phi)
  }
  at(x,y,flower?phi+t*9:sea?.2+v*1.7:phi,z*p,z*(flower?.6+sin(j+t*18)*.54:1),()=>{
   if(flower)sakura();
   else if(sea){
    pen('M0 2L-2 -3L0 -9L2 -3Z',f?pearl:mist);dot(2,4,1,1,pearl)
   }else{
    pen('M-3 0L9 -2L17 -1L3 1Z',f?gold:mint);dot(4,-1,3,1,ice)
   }
  })
 }
}
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
function draw(ctx,o){
 const {id,kind='ult',layer='both'}=o;
 const t=(o.still||quiet.matches)?.39:clamp(o.progress??.39);
 if(!t||t===1)return false;
 const ult=kind==='ult',a=kind==='attack',d=kind==='dash';
 const fade=ease(t,ult?.54:.44,1);
 const p=.1+.9*ease(t,.035,a?.32:.37)-fade*.27;
 const m={id,t,p,fade,ult,a,d,step:Math.abs(o.step||0)%3,skill:kind==='skill',aid:kind==='support',change:kind==='evolve',evo:o.evo};
 const paint=id==='ben-cang'?ocean:id==='xuan-ve'?blossom:hero;
 const opacity=ease(t,0,.19)*(1-ease(t,ult?.59:.55,.99));
 c.save();ctx.save();
 try{
  c.clearRect(0,0,surface.width,surface.height);
  c.scale(S,S);c.translate(X,Y);c.lineJoin='round';c.lineCap='round';
  if(layer!=='front'){m.f=false;paint(m);motes(m)}
  if(layer!=='back'){m.f=true;paint(m);motes(m)}
  c.resetTransform();c.globalCompositeOperation='source-atop';c.globalAlpha=.51;dot(0,0,surface.width,surface.height,dither);
  const zoom=(o.height||75)/100;
  ctx.translate(o.x||0,o.y||0);ctx.scale((o.face<0?-1:1)*zoom,zoom);
  ctx.globalAlpha*=opacity*(a?.87:1);
  ctx.imageSmoothingEnabled=zoom<S*.83;
  ctx.drawImage(surface,-X,-Y,W,H);
  return true
 }finally{c.restore();ctx.restore()}
}
window.Q18Tide=Object.freeze({draw});
})();

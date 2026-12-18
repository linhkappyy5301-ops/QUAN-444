// Đêm Bến Cảng · tailor the two suits on the original animation's bone marks.
// Each cel is inked once. The pennant and lantern follow the visual clock.
(()=>{
'use strict';
const navy='#04112a',ink='#020919',blue='#1153d8',sea='#1389fc',sky='#66e5ff',white='#edffff',
 brass='#f6b751',shine='#fff0a5',bronze='#96512b',deep='#0c2d77';
const cache=new WeakMap(),tau=Math.PI*2;
function shape(c,d,color,stroke='',line=1){
 const path=new Path2D(d);
 if(color){c.fillStyle=color;c.fill(path)}
 if(stroke){c.lineJoin='round';c.lineCap='round';c.strokeStyle=stroke;c.lineWidth=line;c.stroke(path)}
}
function disk(c,x,y,r,t){
 c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=t;c.fill();
}
function arch(c,x,y,r,t,w){
 c.beginPath();c.arc(x,y,r,0,tau);c.lineWidth=w;c.strokeStyle=t;c.stroke();
}
function beam(c,x,y,r,opacity){
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'#cbffff');g.addColorStop(.3,'#27cbff');g.addColorStop(1,'#084aff00');
 c.save();c.globalAlpha*=opacity;c.globalCompositeOperation='lighter';disk(c,x,y,r,g);c.restore();
}
function start(c,x,y,a=0,s=1){c.save();c.translate(x,y);if(a)c.rotate(a);if(s!==1)c.scale(s,s)}
// Cap, nape, coat, epaulette, near bracer, belt clasp. Local to each atlas cell.
const docks=[
 [[71,1,.02],[61,89],[50,146],[47,111,-.25],[40,152,0],[89,155]],
 [[104,0,.09],[85,83],[75,132],[61,94,.27],[29,112,.8],[98,137]],
 [[76,0,.023],[60,92],[46,148],[43,110,-.15],[51,129,-2.17],[75,154]],
 [[134,0,.14],[100,83],[84,137],[80,94,.13],[52,111,.8],[114,145]],
 [[88,0,.12],[66,83],[49,139],[71,100,-.27],[108,122,-1.66],[86,144]],
 [[103,0,.15],[87,88],[73,142],[110,103,-.32],[132,120,-1.98],[111,148]],
 [[84,0,.11],[65,88],[61,148],[47,109,.23],[47,135,-1.85],[91,149]],
 [[86,0,.04],[66,92],[47,146],[45,111,.23],[45,132,-1.64],[87,150],[152,104,-1.62]],
 [[73,-1,-.12],[64,92],[53,147],[48,110,-.12],[54,134,-2.28],[100,156],[150,66,-2.52]]
];
// Eye, forehead ornament, lantern tip, round shoulder joint, bracers, knees.
const reefs=[
 [[183,115],[192,51,.22],[273,135],[108,181],[99,252,-.21],[239,248,-.26],[138,323,.34],[210,327,.21]],
 [[243,126],[254,56,.25],[335,145],[141,172],[69,222,.49],[257,233,-1.96],[202,291,-.9],[107,302,.83]],
 [[244,145],[255,69,.23],[347,165],[120,168],[62,188,-.28],[302,285,-.7],[102,280,.9]],
 [[215,125],[227,56,.24],[317,142],[117,165],[69,202,.38],[248,211,-2.03],[122,292,.53],[200,269,-.4]]
];
const steel=[[2,7,18],[7,16,39],[13,39,89],[19,68,154],[29,114,212],[80,176,241],[177,232,255],[237,253,255]];
const fire=[[5,19,55],[11,48,122],[11,78,221],[0,129,255],[22,194,255],[116,238,255],[213,255,255],[255,255,254]];
const velvet=[[3,9,21],[8,21,51],[14,47,112],[19,78,183],[20,130,241],[56,184,255],[163,239,255],[244,255,255]];
const soot=[[6,10,23],[12,21,41],[24,40,68],[40,65,101],[75,106,143],[103,152,193],[161,212,246],[212,247,255]];
const ramp=(p,i,pal,t)=>{
 const y=Math.min(6.99,Math.max(0,t)),a=y|0,f=y-a;
 for(let j=0;j<3;j++)p[i+j]=pal[a][j]+(pal[a+1][j]-pal[a][j])*f;
};
function dye(img,evo,k){
 const p=img.data,w=img.width,a=evo?reefs[k]:docks[k];
 for(let i=0;i<p.length;i+=4){
  if(p[i+3]<12)continue;
  const n=i>>2,x=n%w,y=Math.floor(n/w),r=p[i],g=p[i+1],b=p[i+2],v=.32*r+.55*g+.13*b;
  if(!evo){
   const neck=a[1],mid=a[5][1];
   if(g>r+4&&g>b+3){ramp(p,i,y>mid+28?soot:velvet,(v-8)/22);continue}
   if(y<neck[1]+29&&r>g*1.82&&r>b*1.46&&x<neck[0]+51&&(x<neck[0]-18||k===5&&x<neck[0]+10||y>neck[1]+.25*(x-neck[0])-11)){
    ramp(p,i,fire,r/36);continue;
   }
   if(y<neck[1]+5){
    if(Math.max(r,g,b)-Math.min(r,g,b)<16){
     p[i]=r*.8;p[i+1]=g*.92;p[i+2]=b*1.2;
    }
    continue;
   }
   if(v<25||r>b*1.5+5||r>g+24)continue;
   ramp(p,i,soot,v/27);
  }else{
   const dx=x-a[0][0],dy=y-a[0][1];
   // Preserve the faceted green faceplate, eye, and teeth.
   if(dx>-51&&dx<53&&dy>-67&&dy<65){
    if(g>b+3&&g>r*.70&&dy<32&&dy>.55*dx-58){
     p[i]=r*.72;p[i+1]=g*1.28;p[i+2]=b*.9+g*.4;continue;
    }
    if(dx*dx+dy*dy<138||dy>dx*.66+12&&dy<dx*.66+47&&dx<38&&r>127&&g>103)continue;
   }
   // Remove the old exhaust cores where the articulated fins attach.
   const sx=x-a[3][0],sy=y-a[3][1];
   if(sx<-57&&sy<22&&r>g*1.2&&r>b*1.5&&r>43&&g<201){p[i+3]=0;continue}
   if(r>b+30&&r>g+19)ramp(p,i,fire,(r*.71+g*.41-19)/37);
   else ramp(p,i,steel,(v-2)/31);
  }
 }
}
function anchorPin(c,x,y,s){
 start(c,x,y,0,s);
 shape(c,'M0 -6V9M-9 -1V3Q0 15 9 3V-1M-4 0H4M-9 0L-5 3M9 0L5 3','',bronze,4);
 shape(c,'M0 -7V9M-9 -1V3Q0 15 9 3V-1M-4 0H4M-9 0L-5 3M9 0L5 3','',shine,2);
 arch(c,0,-8,3,brass,2.4);c.restore();
}
// Double-tail signal flag. Slow flag motion is separate from running speed.
function pennant(c,k,time){
 const [x,y]=docks[k][1],wind=k===1||k>=3&&k<=6;
 const b=Math.sin(time*3.4)*6,d=Math.sin(time*3.4-1.8)*6;
 start(c,x,y,wind?.048:-.16,wind?1:.93);
 shape(c,`M13 1Q-17 -23 -45 -21 Q-69 ${-20+b} -87 ${-26+b}L-79 ${-14+b}Q-101 ${-14+d} -120 ${3+d}Q-88 ${-4+d} -70 ${5+b}Q-31 14 -4 4L13 23Z`,deep,ink,4);
 shape(c,`M-2 0Q-28 -22 -60 ${-19+b}L-82 ${-23+b}L-63 ${-9+b}Q-84 ${-12+d} -106 ${-2+d}Q-88 ${-2+d} -68 ${2+b}Q-44 -7 -39 -8L-12 3Z`,blue);
 shape(c,`M-5 -5Q-32 -23 -61 ${-18+b}L-83 ${-24+b}L-64 ${-13+b}L-66 ${-17+b}Q-38 ${-12+b} -5 -3M-68 ${-9+b}Q-87 ${-13+d} -106 ${-2+d}L-87 ${-6+d}Z`,sky);
 shape(c,`M-2 8Q-36 -9 -68 ${7+d}Q-89 ${18+b} -102 ${15+b}L-92 ${20+b}L-110 ${32+b} Q-82 ${34+b} -60 ${20+d}Q-30 1 -14 24Z`,sea,ink,4);
 shape(c,`M-7 8Q-35 -4 -67 ${8+d}L-91 ${21+b}L-76 ${17+b}Q-89 ${26+b} -102 ${29+b}L-83 ${27+b}Q-59 ${18+d} -40 11L-18 20Z`,blue);
 shape(c,`M-10 8 Q-39 -6 -63 ${7+d}Q-82 ${21+b} -97 ${16+b} L-82 ${22+b}Q-76 ${22+b} -62 ${13+d} Q-53 ${4+d} -43 7L-50 10Q-34 2 -10 8M-92 ${22+b}L-101 ${30+b}L-89 ${27+b}Z`,white);
 c.restore();
}
function coat(c,a,k){
 const [x,y]=a[2],flutter=k===1||k>=3&&k<=6;
 start(c,x,y,flutter?.42:0);
 shape(c,'M64 -14L73 16 83 52 69 41 65 59 41 36 14 22 1 69 -13 79 -21 55 -31 72 -55 76 -51 63 -82 59Q-35 33 -18 -12L4 -27Z',deep,ink,5);
 shape(c,'M4 -25L-32 36 -71 56 -46 58 -28 49 -26 60 -13 41 -5 61 14 14Z',blue);
 shape(c,'M-22 1Q-34 36 -69 56L-55 56 -32 40 -37 48 -21 34 -32 37 -10 -7Z',sea);
 shape(c,'M-66 56L-46 58 -48 66 -28 61 -18 49 -10 63M69 26L77 43','',brass,3);
 shape(c,'M-16 -11L-39 36 -62 51 -36 40 -18 21 -19 30 -2 -17Z',sky);
 shape(c,'M-17 52L-3 64 12 12 -6 22 -2 33Z',navy);
 c.restore();
}
function cap(c,a){
 start(c,...a[0]);
 shape(c,'M-40 33L-55 12 -45 -3 -12 -16 19 -19 48 -14 57 -5 53 10 31 29 -9 22Z',deep,ink,5);
 shape(c,'M-53 11L-42 -1 -12 -13 21 -17 47 -12 54 -5 35 1 4 2 -31 13Z',blue);
 shape(c,'M-50 11L-42 0 -9 -13 24 -16 36 -12 6 -9 -21 -1 -14 0 -39 8Z',sea);
 shape(c,'M-51 10L-43 -1 -12 -14 24 -17 46 -11 27 -12 -7 -11 -23 -3 -20 -1Z',sky);
 shape(c,'M-48 17L-36 31 9 17 0 10Z',navy);
 shape(c,'M-41 25Q3 -1 48 9L45 29Q5 19 -36 42Z',navy,ink,4);
 shape(c,'M-40 22Q5 -1 50 8L48 13Q9 4 -39 27Z',brass);
 shape(c,'M-27 35Q0 18 42 26L53 19 68 25Q71 32 55 36L10 31 -16 38Z',ink,ink,3);
 shape(c,'M-9 31L7 24 48 22 61 26 51 31 25 28 6 29 -7 34Z',deep);
 shape(c,'M-33 30Q-8 15 43 19L53 17M16 28Q43 37 63 28','',brass,2.7);
 shape(c,'M15 29L40 31 25 32Z',shine);
 disk(c,-29,30,5,bronze);disk(c,-30,29,3,shine);
 shape(c,'M7 7L-4 4 2 12 -5 11 7 20 26 20 38 7 30 9 35 1 23 6Z',brass,ink,2.5);
 disk(c,16,10,13,bronze);disk(c,16,9,12,shine);disk(c,16,9,10,deep);
 anchorPin(c,16,9,.78);
 shape(c,'M-51 11L-44 12 -34 11 -21 5 -33 15 -40 19ZM-40 19L-20 12 -25 16 -35 19ZM-6 -3L9 -9 25 -10 16 -8L12 -6Z',deep);
 shape(c,'M-4 -1L5 -4 2 -1 -5 1ZM25 -4L43 -7 48 -5 35 -5Z',sky);
 shape(c,'M8 20L21 19 17 22 13 23ZM-23 32L-16 28 -3 25 -18 31Z',bronze);
 for(let j=0;j<4;j++){disk(c,-21+j*6,26-j*1.8,1.5,shine)}
 c.restore();
}
function epaulette(c,x,y,a){
 start(c,x,y,a);
 shape(c,'M-17 5L-20 -5 -10 -16 5 -17 15 -12 19 4 9 17 -7 17 -20 7Z',navy,ink,3);
 shape(c,'M-21 -7L-11 -16 3 -17 15 -12 18 -5 4 -9 -8 -8 -20 0Z',sea);
 shape(c,'M-20 -9L-9 -16 3 -17 14 -13 1 -13 -10 -11Z',sky);
 shape(c,'M-20 -4L-9 -10 5 -11 18 -7 14 -3 6 -7 -6 -6 -17 1Z',brass);
 shape(c,'M-17 5L-6 13 10 12 19 3','',sea,2.5);
 shape(c,'M-13 6L-2 -4 9 4 2 2 7 7 0 4 -5 9Z',white);
 c.restore();
}
function gauntlet(c,x,y,a,s=1){
 start(c,x,y,a,s);
 shape(c,'M-15 -13L-9 -27 -6 -18 11 -16 15 -6 14 7 6 12 -12 10 -15 3Z',navy,ink,3);
 shape(c,'M-14 -13L-10 -21 -8 -11 7 -11 13 -8 11 4 -4 4 -10 1Z',blue);
 shape(c,'M-12 -12L-2 -6 9 -7 2 -2 -8 -4Z',sky);
 shape(c,'M-13 2L-1 6 12 4 12 9 0 10 -12 8Z',brass);
 shape(c,'M-13 4L-4 6 -4 8 -13 6Z',shine);
 shape(c,'M-14 -11L-12 -19 -11 -13 -2 -7 -8 -9ZM-11 -4L5 -1 11 -5 10 0 -3 2Z',deep);
 disk(c,6,7,1.8,shine);
 c.restore();
}
function human(c,a,k){
 cap(c,a);
 const [x,y]=a[1];
 start(c,x,y);
 shape(c,'M-30 2L-37 -15 -24 -11 -8 -2 9 7 30 13 39 12 32 25 19 22 3 14 -17 10Z',deep,ink,3);
 shape(c,'M-34 -11L-15 -4 7 7 32 13 37 11 29 21 8 15 -7 9 -23 3Z',sea);
 shape(c,'M-35 -12L-22 -10 2 3 14 7 32 12 14 10 4 6 -6 6 -2 5 -26 -5 -32 -5Z',white);
 c.restore();
 epaulette(c,...a[3]);gauntlet(c,...a[4]);
 if(a[6])gauntlet(c,...a[6]);
 start(c,...a[5]);
 shape(c,'M-13 -3L-6 -8 5 -8 13 -3 9 6 0 10 -11 5Z',brass,ink,2.5);
 shape(c,'M-9 -2L-5 -5 5 -5 9 -2 5 4 0 6 -7 3Z',navy);
 shape(c,'M-5 0L0 -5 5 0 0 5Z',sky);
 c.restore();
}
function sail(c,x,y,angle,s=1){
 start(c,x,y,angle,s);
 shape(c,'M28 13Q-43 1 -102 33L-92 18 -120 18 -102 5Q-111 -8 -151 -17Q-88 -28 -39 -17L-66 -37Q-11 -27 28 13Z',deep,ink,5);
 shape(c,'M18 8Q-50 -15 -132 -14L-96 2 -104 11 -75 7 -85 18 -52 7 -52 12Z',blue);
 shape(c,'M-110 -14Q-74 -15 -32 0L-84 -5 -66 0 -32 4 -91 7 -66 1Z',sea);
 shape(c,'M-140 -16Q-70 -25 -16 -8L-28 -10 -45 -23 -12 -12 20 5Q-39 -12 -99 -15L-81 -8 -116 -10Z',sky);
 shape(c,'M-137 -17L-99 -19 -74 -16 -93 -15 -83 -12 -113 -14ZM-64 -9L-50 -7 -57 -5 -70 -8ZM-97 14L-69 8 -81 16Z',white);
 shape(c,'M-63 14L-33 -4 -35 -16 -9 -9 6 3 -20 7Z',navy,ink,3);
 shape(c,'M-47 8L-29 -3 -28 -9 -1 0 -23 -2Z',brass);
 c.restore();
}
function crown(c,a){
 const [x,y,angle]=a[1];start(c,x,y,angle-.23);
 shape(c,'M11 -1L-5 -26 -24 -38 -11 -17 -32 -23 -68 -53 -66 -35 -89 -39 -80 -16 -129 -31 -107 -1 -152 -5 -120 26 -162 32 -119 58 -92 64 -56 78 -74 58 -60 50 -70 37 -64 25 -58 14 -26 4Z',deep,ink,4);
 shape(c,'M-12 -4L-62 -46 -38 -7 -49 -7 -82 -32 -61 7 -72 5 -117 -24 -78 19 -84 22 -138 0 -90 39 -91 42 -145 35 -76 64 -58 69 -73 51 -73 24 -60 2 -29 3Z',blue);
 shape(c,'M-132 37L-82 53 -72 61 -88 57ZM-133 1L-81 23 -75 42ZM-111 -20L-67 6 -75 23ZM-81 -30L-39 0 -63 3ZM-63 -45L-19 -8 -44 -9Z',sky);
 shape(c,'M-140 37L-98 47 -75 60 -99 55ZM-140 -1L-98 14 -81 30 -111 16ZM-117 -24L-78 1 -68 10 -94 -2ZM-84 -33L-62 -16 -47 -4 -66 -11ZM-65 -47L-50 -40 -21 -12 -39 -21Z',white);
 shape(c,'M-81 59L-87 39 -80 20 -66 2 -41 -9 -16 -9 1 -3 17 -4 1 20 -17 12 -37 10 -50 17 -56 41 -45 61Z',navy,ink,4);
 shape(c,'M-82 28Q-55 -22 -4 -4L-9 6 -47 9 -64 21 -68 48 -48 61 -77 55Z',blue);
 shape(c,'M-73 48Q-74 -3 -8 -2L7 3 -15 5 -43 6 -66 26ZM-80 26L-68 14 -78 36Z',brass);
 shape(c,'M-68 17L-48 3 -22 -1 -11 1 -48 6Z',shine);
 shape(c,'M-54 12L-42 7 -13 6 -1 16 11 56 9 86 0 105 -7 92 -2 62 -8 27 -22 17Z',navy,ink,3);
 shape(c,'M-31 12L-13 13 1 27 6 61 1 90 -2 70 0 54 -8 28Z',sky);
 shape(c,'M-25 5L-5 -17 16 -5 -4 4 -12 14Z',brass,ink,3);
 shape(c,'M-18 4L-4 -12 7 -6 -3 1 -12 8Z',white);
 shape(c,'M-131 37L-97 42 -83 52 -117 42ZM-104 18L-76 22 -86 23 -82 35ZM-79 -4L-64 10 -68 14 -90 -4ZM-54 -16L-45 -12 -43 -7 -66 -20ZM-48 -31L-31 -17 -44 -22Z',deep);
 shape(c,'M-109 6L-84 19 -93 19ZM-102 -11L-79 1 -82 3ZM-88 -32L-70 -23 -73 -21ZM-64 -47L-53 -41 -50 -38Z',sea);
 c.restore();
}
function shoulder(c,x,y){
 start(c,x,y);
 disk(c,0,0,39,ink);disk(c,0,0,35,deep);
 shape(c,'M-41 10L-42 -11 -33 -27 -14 -39 11 -40 33 -23 42 2 25 -13 -3 -22 -24 -12Z',blue,ink,4);
 shape(c,'M-36 -9L-27 -27 -9 -36 12 -35 23 -26 -9 -30 -17 -21 -21 -23Z',sky);
 for(let j=0;j<8;j++){c.rotate(tau/8);shape(c,'M-3 -30L-3 -38 0 -42 3 -38 3 -30Z',brass)}
 disk(c,0,0,30,ink);arch(c,0,0,28,brass,4);arch(c,0,0,22,sky,3);
 disk(c,0,0,18,deep);anchorPin(c,0,0,1.54);
 for(let n=0;n<8;n++){c.rotate(tau/8);disk(c,0,-28,1.8,shine);disk(c,-1,-39,1.3,shine)}
 shape(c,'M-20 -6L-13 -17 4 -21 -9 -15Z',sea);
 c.restore();
}
function armor(c,[x,y,t],mirror=false,s=1){
 start(c,x,y,t,s);if(mirror)c.scale(-1,1);
 shape(c,'M-24 8L-42 -31 -25 -25 -39 -52 -11 -32 13 -28 25 -14 22 10 5 4Z',navy,ink,4);
 shape(c,'M-37 -46L-18 -31 7 -27 23 -14 17 2 -1 -4 -23 4 -33 -22 -18 -16Z',blue);
 shape(c,'M-36 -47L-10 -26 11 -23 19 -13 -2 -16 -18 -22 -14 -13ZM-34 -24L-22 -16 -10 -11 -24 -8Z',sky);
 shape(c,'M-25 5L-11 -4 6 -7 22 0 18 5 -1 1 -19 8Z',brass);
 shape(c,'M-25 6L-10 -4 -5 -2 -22 7Z',shine);
 shape(c,'M-22 -10L-2 -16 13 -11 7 -8 -2 -11Z M-16 -25L0 -21 -3 -19Z',deep);
 shape(c,'M-17 -12L-6 -17 6 -14 -7 -15ZM-16 -27L0 -23 -6 -23Z',white);
 disk(c,8,0,2.5,shine);
 c.restore();
}
function knee(c,[x,y,t]){
 start(c,x,y,t);
 shape(c,'M-17 -23L5 -27 18 -13 12 9 -7 24 -22 6Z',deep,ink,4);
 shape(c,'M-16 -21L0 -26 14 -14 7 7 -1 12 -3 -6Z',blue);
 shape(c,'M-16 -20L-1 -25 12 -16 -3 -19 -12 -13Z',brass);
 shape(c,'M-22 -14L-6 0 12 -9 1 5 -6 17 -8 5Z',sky);
 shape(c,'M-19 -16L-9 -20 -4 -19 -13 -14 -8 -4ZM-7 2L7 -5 -4 3 -6 9Z',white);
 shape(c,'M-12 -13L4 -16 -3 -12 -2 -9 7 -7 -3 -4Z',deep);c.restore();
}
function leviathan(c,a){
 const [x,y]=a[3];
 sail(c,x-7,y-23,.45,.92);sail(c,x-4,y+3,-.09);sail(c,x-5,y+15,-.37,.8);
 crown(c,a);
 armor(c,a[4],false,a===reefs[2]?.73:.92);armor(c,a[5],true,.81);a.slice(6).forEach(m=>knee(c,m));
 shoulder(c,x,y);
 const [u,v]=a[2];
 start(c,u,v);
 shape(c,'M2 0Q36 -81 -34 -90Q16 -96 23 -45L21 -24 5 4Z',sea);
 shape(c,'M-8 -5L-5 -13 8 -12 13 -6 10 3 -7 7Z',brass,ink,3);
 shape(c,'M-7 -2L2 -6 10 -4 12 6 0 21 -13 9Z',blue,ink,3);
 shape(c,'M-8 3L0 -3 7 2 6 10 -2 17 -10 9Z',sky);
 shape(c,'M-1 -2L4 2 0 12 -4 11 -5 5Z',white);
 c.restore();
}
const padX=95,padY=36;
// Stamp the new regalia onto the same grain as the native inked sprites.
// Only touches the temporary costume canvas, never the shared art atlas.
function enamel(c,w,h,evo){
 const tex=c.getImageData(0,0,w,h),px=tex.data;
 const step=evo?3:2;
 for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){
  const offset=4*(x+y*w);
  if(px[offset+3]<200)continue;
  const mix=(Math.imul(x,6679)^Math.imul(y,19423))>>>3;
  const luma=.945+.1*((mix&15)/15);
  for(let j=0;j<step&&y+j<h;j++){
   let i=offset+4*w*j;
   for(let n=0;n<step&&n+x<w;n++,i+=4){
    const r=px[i],g=px[i+1],b=px[i+2];
    if((r>b&&r>g+13||b>r+31)&&px[i+3]>150){
     px[i]=r*luma;px[i+1]=g*luma;px[i+2]=b*luma;
    }
   }
  }
 }
 c.putImageData(tex,0,0);
}
function stamp(im,r,k,evo){
 const cel=document.createElement('canvas');
 const [,,w,h]=r;
 cel.width=w+2*padX;cel.height=h+padY+8;
 const c=cel.getContext('2d',{willReadFrequently:true});
 c.drawImage(im,...r,padX,padY,w,h);
 const img=c.getImageData(padX,padY,w,h);
 dye(img,evo,k);
 c.putImageData(img,padX,padY);
 c.translate(padX,padY);
 if(evo)leviathan(c,reefs[k]);
 else{
  human(c,docks[k],k);
  const backing=document.createElement('canvas');
  backing.width=cel.width;backing.height=cel.height;
  const under=backing.getContext('2d');
  under.translate(padX,padY);coat(under,docks[k],k);
  c.globalCompositeOperation='destination-over';c.drawImage(backing,-padX,-padY);
  backing.width=backing.height=1;
 }
 enamel(c,cel.width,cel.height,evo);
 return cel;
}
function paint(c,{im,r,k,evo,w,h,anchor,time,still}){
 let cells=cache.get(im);
 if(!cells){cells=[];cache.set(im,cells)}
 const t=still?0:Number.isFinite(time)?time:performance.now()/1000;
 k=(evo?reefs:docks)[k]?k:0;
 const cell=cells[k]??(cells[k]=stamp(im,r,k,evo));
 c.save();c.translate(-w*anchor,-h);c.scale(w/r[2],h/r[3]);
 if(!evo)pennant(c,k,t);
 c.drawImage(cell,-padX,-padY);
 if(evo){
  const [x,y]=reefs[k][2],a=still?.56:.52+.23*Math.cos(t*4.5);
  beam(c,x,y+6,30,a);
  const [u,v]=reefs[k][3];beam(c,u,v,24,.16*a);
 }
 c.restore();return true;
}
globalThis.Q83Port=Object.freeze({paint});
})();

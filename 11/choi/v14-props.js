// QUẬN 444 • Xe thồ, sạp nổi, cây và đò. Draw once into transparent stamps.
// The same drawings feed the resident stage, delivery grid and overhead blocks.
// Positions stay in the gameplay renderer so cover, depth and visibility still agree.
(()=>{
'use strict';
const G=globalThis,PI=Math.PI,cache=new Map();
const black='#100e0d',ink='#191413',rust='#963f27',wine='#552c20',wood='#694634',ochre='#996338',metal='#39362f',ash='#777260',olive='#575738',light='#b28a53',cream='#e3bf80',wax='#ffeab1',moss='#858455';
const styles=[[olive,moss],[rust,'#db7237'],['#3c5045','#739382'],[ochre,'#b78242']];
function cut(id,variant=0) {
 const key=id+'-'+variant;
 if(cache.has(key))return cache.get(key);
 let seed=871+variant*333;
 const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const cv=document.createElement('canvas'),g=cv.getContext('2d');
 const [paper,edge]=styles[variant%4];
 function sheet(w,h){
  cv.width=w*2;cv.height=h*2;g.scale(2,2);g.lineJoin='round';g.lineCap='round';
 }
 function paint(path,fill,w=3,c=black){
  if(fill){g.fillStyle=fill;g.fill(path)}
  if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(path)}
  if(w>=3&&fill){
   g.save();
   g.translate(-1.5,-1.3);g.strokeStyle='#e4ac6dce';g.lineWidth=.93;
   g.setLineDash([10,7,5,11,1,18]);g.stroke(path);
   g.translate(3.7,3.7);g.strokeStyle=black;g.lineWidth=1.05;
   g.setLineDash([7,4,13,4,3,8]);g.stroke(path);
   g.restore()
  }
  return path;
 }
 const P=(d,f,w,c)=>paint(new Path2D(d),f,w,c);
 const L=(d,c=black,w=2)=>P(d,null,w,c);
 const O=(x,y,a,b,f,w,c)=>{const p=new Path2D();p.ellipse(x,y,a,b,0,0,2*PI);return paint(p,f,w,c)};
 const path=(x,y,u,v)=>'M'+x+' '+y+'L'+u+' '+v;
 function local(x,y,sx,sy,theta,fn){
  g.save();g.translate(x,y);g.rotate(theta);g.scale(sx,sy);fn();g.restore();
 }
 // Dry nib across curved steel or a plane of wood. Two densities, lifted tails.
 function hatch(p,x,y,w,h,step=5,col='#100c09ad',rev=false){
  g.save();g.clip(p);g.beginPath();
  for(let a=x-h,j=0;a<x+w+h;a+=step*1.45,j++){
   if(j%7>3)continue;
   const t=.36+.17*(j%7),v=rev?1:-1;
   g.moveTo(a,y+h);g.lineTo(a-v*h*t*.46,y+h*(1-t))
  }
  g.lineWidth=step*.32;g.strokeStyle=col;g.stroke();g.restore();
 }
 function rivet(x,y,n=3){O(x,y,n,n,light,1.4);O(x+.4,y-.8,n*.38,n*.32,wax,0)}
 function rail(d,w=7,c=ochre){
  L(d,black,w+4);L(d,c,w);g.save();g.translate(-.65,-w*.24);L(d,cream,Math.max(.8,w*.2));g.restore()
 }
 function disk(x,y,R,wide=1){
  local(x,y,wide*R/30,R/30,-.1,()=>{
   O(3,1,30,30,black,5);O(0,0,30,30,metal,3);O(0,0,24,24,ink,2,ochre);
   for(let i=0;i<12;i++)local(0,0,1,1,i*PI/6,()=>{
    L('M-2 28l4-1',black,2);if(i%2)L('M0 0l5-20',ash,2);
   });
   L('M-27-9Q-19-32 3-27M12-25l6 3',cream,2);O(0,0,9,9,ochre,3);rivet(0,0,4);
  })
 }
 function wick(x,y,s=1){
  local(x,y,s,s,0,()=>{
   P('M-9-10L3-14L10-9L8 8L0 13L-9 10Z',ochre,3);
   P('M-7-6L5-8L6 6L-5 8Z','#ffa342',1.6);P('M-3-4L3-6L0 7L-4 4Z',wax,0);
   L('M-12-7L-2-15L11-11M-9 9L9 7',black,3)
  })
 }
 // The handlebar and lamp are the feeler. Keep two counter-rotating silhouettes,
 // a spoked rear wheel and a small iron roller under the chin.
 function hauler(){
  sheet(240,154);
  disk(61,111,34,.85);disk(185,113,26,.77);
  rail('M25 105L117 114L185 113L155 48',8);
  rail('M64 113L98 66L117 114L151 80L156 43',5);
  P('M51 78L82 44L117 75L159 65L163 99L142 111L76 106Z',ink,4);
  // Stepped cargo rack and strapped canister.
  P('M68 66L32 68L18 16L30 13L36 23L47 58L72 53Z',metal,4);
  rail('M36 55L24 16M53 59L49 34L43 20',4,ash);
  L('M12 18L33 12M15 24L30 21M36 20L50 15',black,5);
  const bin=P('M14 72L16 42L62 37L74 49L70 73L26 80Z',wood,4);
  hatch(bin,10,46,77,34,5);L('M17 42L61 38L74 49M28 53L49 51',light,3);
  L('M26 41L30 53L32 76M50 38L55 49L56 75M15 58L21 75',black,4);
  P('M28 87Q47 56 85 67L108 82L94 92Q63 66 28 99Z',paper,4);
  L('M36 81Q50 66 76 70',edge,3);
  P('M69 35Q76 30 93 39L121 43L109 56L73 53Z',wine,4);
  L('M73 36Q82 34 95 40L111 43',light,2);
  rail('M86 56L90 73',6);
  // Ribbed boiler and valve.
  const body=P('M82 75Q111 36 164 50L171 72Q150 118 111 109L96 89Z',paper,4.5);
  hatch(body,76,76,111,36,4.5);L('M91 70Q107 51 144 51M101 67L108 63',edge,4);
  for(let i=0;i<4;i++)local(102+i*13,62-i*2,1,1,0,()=>{
   P('M0 0Q4 16 18 32L12 29Q-3 18-4 4Z',light,2.6);L('M-1 4L4 16',cream,1.4);
  });
  P('M146 56L135 27L152 33L162 41L181 29L177 56L213 63L209 77L197 91L164 85Z',paper,4);
  L('M143 33L157 54L201 63',edge,3);
  P('M167 69L206 70L197 78L172 76Z',ink,2);L('M174 71L194 73',cream,1.7);
  rail('M158 50L153 24L143 22M168 43Q170 4 195 11Q212 12 214 34',4);
  L('M138 20L161 25',black,6);wick(213,37,.82);
  disk(103,100,16);L('M61 110L96 100M188 114L163 65',black,6);
  L('M63 108L97 98M186 114L162 66',light,2);
  rivet(70,80);rivet(166,59);rivet(188,113);
  if(variant===1){
   // Folded canopy and spools strapped high on the delivery model.
   const canopy=P('M7 24L56 8L91 18L76 30L48 25L20 38Z',wine,3);
   hatch(canopy,15,8,68,21,4);L('M15 24L46 15L59 14',cream,1.9);
   L('M71 25L60 42M19 35L25 47',black,5);
   disk(39,56,16,.96)
  }else if(variant===3){
   P('M54 42L53 20L82 18L88 36L84 43Z',olive,3);L('M62 20L67 41M74 21L79 39',black,3);
   L('M51 23L78 20',cream,1.6);
  }else if(variant===2){
   P('M61 48L75 15L87 18L72 58Z',ash,3);
   L('M57 44L72 31L84 33M53 50L74 42',black,3.2);rivet(73,31)
  }
 }
 function slattedGate(){
  sheet(232,130);
  for(const x of [39,185])local(x,62,1,1,x===39?.045:-.053,()=>{
   P('M-12 54L-6 22L-11-38L-5-54L10-39L8 32L19 48L11 57Z',wood,4);
   L('M-7-36L-3 29M5 32L12 46',light,3);L('M-18 57L22 53',black,5);
  })
  const plate=P('M17 49L39 44L39 40L208 16L220 23L214 63L203 60L18 95L8 88L12 57Z',wood,5);
  for(let i=0;i<7;i++)local(23+i*28,56-i*4,1,1,-.15,()=>{
   P('M-11 19L2-8L24-9L10 22L6 28L-13 28Z',i%2?'#c19e69':rust,1.5);
   L('M-6 18L4-4L15-6',i%2?cream:'#c05b32',2)
  })
  hatch(plate,8,21,228,95,7,'#150e0c71');L('M17 49L40 48L195 24M17 85L137 66M152 63L206 55',black,3);
  L('M26 93Q63 70 99 88T190 65',black,5);
  for(const [x,y] of [[37,57],[39,78],[182,37],[184,56]])rivet(x,y,4);
 }
 function tank(x,y,s=1,shade=paper){
  local(x,y,s,s,0,()=>{
   const p=P('M-30-75L-14-85L14-83L25-70L32-18L22-6L-10 0L-30-7Z',shade,5);
   hatch(p,-26,-65,44,70,4);hatch(p,-31,-63,29,70,7,'#100d0bc7',true);
   O(-3,-75,28,10,ash,4);O(-3,-76,21,6,metal,2);O(-11,-75,6,4,black,1);
   L('M-27-71Q-2-58 23-71M15-57L19-39',light,3);
   for(let y of [-59,-27,-13]){
    rail('M-32 '+y+'q27 10 62-4',4);rivet(5,y+2,3);
   }
  })
 }
 function chest(x,y,s=1){
  local(x,y,s,s,0,()=>{
   const q=P('M-49-54L18-63L43-51L45-11L-18 3L-48-6Z',wood,5);
   hatch(q,-42,-54,85,55,5);
   P('M-49-54L15-68L44-55L-22-41Z',ochre,4);
   L('M-40-54L7-63M-26-46L29-57M-21-40L-18 1M-44-37L-19-29L41-40M-43-20L-16-15L41-25',black,3);
   for(let i of [-9,32]){rail('M'+i+' '+(-43-i*.2)+'l2 38',6);rivet(i,-36-i*.2);rivet(i+2,-12-i*.2)}
   L('M-20-44L21-52M-37-49L-22-43',cream,2)
  })
 }
 function vat(){
  sheet(210,152);
  tank(112,119,1.22,metal);tank(58,142,1.16,paper);tank(162,128,1.05,wine);
  rail('M58 46Q46 11 84 22Q114 25 105 43',7);
  local(121,105,.76,.76,0,()=>disk(0,0,40));
 }
 function pipe(){
  sheet(225,114);
  const p=P('M41 36L175 13Q209 8 214 49Q217 75 178 84L52 103Z',metal,5);
  hatch(p,32,51,198,61);L('M72 39L190 19M83 43L134 35',ash,4);
  for(let i=0;i<3;i++)rail('M'+(77+i*48)+' '+(31-i*9)+'q28 29 3 68',6);
  O(46,71,33,37,ochre,4);O(46,70,24,26,black,6);L('M25 58Q30 39 49 42',cream,2);
  L('M8 72Q4 100 45 111M26 104L42 108',black,2)
 }
 function teahouse(bread){
  sheet(200,222);disk(60,185,29);disk(151,173,23,.8);
  // Cap folds curl up into spines.
  for(let x of [41,149])rail('M'+x+' 47l5 121',6);
  P('M39 83L144 74L159 129L43 142Z',ink,3);P('M73 87L142 79L145 128L75 132Z',light,3);
  L('M77 107L144 100M78 128L147 122',black,5);
  if(bread)for(let i=0;i<8;i++)local(81+16*(i%4),98+22*(i>>2)-i%4*2,1,1,.42,()=>{
   O(0,0,5.8,10,'#c77830',2);L('M-3-5L1-2M-4 0L1 3',wax,1.4)
  });else{
   for(const x of [95,124]){
    O(x,96,8,8,wine,3);P('M'+(x-12)+' 111l22-1l-4 12l-12 1Z',cream,3)
   }
  }
  rail('M61 99L48 77L47 60',4);O(54,116,15,15,metal,3);O(54,105,14,4,cream,3);
  const bar=P('M24 126L160 116L175 124L168 159L31 178Z',paper,5);hatch(bar,10,127,175,55);
  rail('M20 128L166 115',6);
  P('M68 141L138 132L145 149L76 160Z',light,3);
  L('M77 145L128 138M88 148L139 141M93 154L135 147',metal,2.2);
  disk(47,175,20);L('M174 155L186 98L168 96',black,6);
  const roof=P('M8 31L40 39L101 9L146 27L183 8L175 38L194 57L155 58L36 76L11 72L26 56Z',paper,5);
  hatch(roof,1,16,204,68,5);L('M29 52L93 16L134 31M43 59L168 39',edge,4);
  for(let i=0;i<6;i++)local(30+i*24,61-i*3,1,1,-.14,()=>{
   P('M-9-2L16-3L11 13L1 17L-11 14Z',i%2?light:rust,3);L('M-8 1L12 1',cream,1.8)
  });
  L('M163 47L172 82',black,3);wick(173,83,1);
 }
 function seat(x,y,s){
  local(x,y,s,s,0,()=>{
   P('M-28-23L-4-38L22-35L27-30L3-16Z',ochre,3);
   L('M-24-19L-22-10L-27 1M19-30L23-6M3-18L5 4M-24-10L3-4L20-16',black,5);
   L('M-14-24L17-32M-26-20L4-17',light,2)
  })
 }
 function table(){
  sheet(200,144);seat(49,95,1.13);seat(153,92,.92);
  L('M85 74L59 114M132 69L111 120M71 72L106 117M120 67L148 103',black,9);
  L('M111 115L132 69M100 105L73 69',ash,2);
  const p=P('M45 59L115 44L152 55L157 74L86 87L43 76Z',wood,4);
  hatch(p,46,43,116,49);L('M46 62L86 74L154 59M114 47L134 54M98 77L133 71',light,3);
  tank(81,60,.45);rail('M80 24L79 10M76 23L67 9M84 23L87 8',1.8);
  P('M94 50L120 48L117 63L102 64Z',cream,4);O(107,49,14,5,metal,3);L('M103 46L115 25M108 51L121 29',black,2);
  seat(35,127,1.15);seat(154,134,1.1)
 }
 function fruit(x,y,s){
  local(x,y,s,s,.23,()=>{
   P('M-12 3L-12-8L-6-13L-3-9L0-17L5-11L9-9L13-3L9 8L0 21L-7 13Z','#7d3520',2);
   P('M-7-6L-3 1L-1 13L4 0L7-6L2-2L-3-7Z','#d57b3d',0);
   L('M-6-6L-2 6M1 4L5-3',cream,1.3);
  })
 }
 function branch(x,y,s,f,theta,bloom){
  local(x,y,s*f,s,theta,()=>{
   const q=P('M-8 2Q-3-26 29-42L53-42L79-22L97-22L83-17L66-24L60-15L30-22L17-12L16-4L4-3Z',olive,3);
   hatch(q,-10,-46,90,52,4);
   L('M-6 2Q10-41 52-38L73-26',ash,2.4);
   for(let i=0;i<10;i++){
    const n=i/10;local(9+67*n,-34+61*(n-.52)**2,.6+.5*r(),.8+r()*.28,-.34+n*.8,()=>{
     const v=P('M-5 0Q3-8 25 24L29 30L16 23L16 27Q-2 14-5 0Z',r()>.5?olive:metal,2);
     hatch(v,-6,0,38,30,4);L('M-3 0L7 9L18 21',r()>.35?moss:ash,2);
     if(bloom&&i%4===0)fruit(16,27,.86)
    })
   }
   L('M8-20Q38-57 64-38L76-32M30-43L40-48L50-48',light,2.1)
  })
 }
 function tree(){
  sheet(336,256);
  const b=variant===1;
  const trunk=P('M75 240L115 217L141 193L159 167L155 125L136 86L173 106L186 59L202 75L188 126L196 168L183 202L218 216L258 241L208 230L177 215L165 221L172 235L182 248L160 238L144 220L118 238L109 231Z',wood,5);
  hatch(trunk,81,62,161,179,5);hatch(trunk,106,103,76,148,5,'#130e0ab9',true);
  L('M97 230L144 207L167 171L158 123M172 203L180 159L172 125M168 216L208 222',black,5);
  L('M106 225L139 204L155 184M168 192L181 160L171 107M191 214L219 220',light,2);
  L('M175 172Q238 115 242 75M162 182L101 129L81 79',black,12);
  L('M181 167L223 119L238 82M165 181L106 128L96 110',wood,5);
  for(const k of [-1,1]){
   const l=b?-k*.23:k*.16;
   branch(168+k*60,127,.88,k,l-.17,b);
   branch(168+k*52,90,.87,k,l+.09,b);
   branch(168+k*26,68,1.06,k,l+.07,b);
   branch(168+k*15,107,.92,k,l+.61,b);
   branch(168+k*76,119,.69,k,l+.85,b);
   branch(168+k*3,76,.8,k,l-.14,b);
  }
  local(169,152,1,1,0,()=>{
   P('M-21-16Q-1-8 21-18L21-6L-18 0Z',wine,3);
   L('M-17-14L7-13L18-17',light,2)
  });
 }
 function lamp(){
  sheet(146,240);
  const p=P('M12 227L21 185L32 182L30 100L16 49L23 20L29 37L58 11L39 49L45 96L41 171L52 179L55 194L62 231L39 235Z',metal,4);
  hatch(p,18,10,59,228,6);
  L('M29 57L37 119L34 186L28 216',ash,2);
  rail('M30 97Q63 92 73 61Q86 2 113 32L117 51',6);
  L('M31 61Q69 64 78 34M41 83L57 65L63 49M32 50L77 34',black,4);
  for(let i=0;i<3;i++)L('M18 '+(190+i*8)+'l32 -3',ochre,4);
  L('M29 42Q50 64 56 119Q62 166 32 184M32 55C9 95 71 127 36 161M38 64Q79 101 116 50',black,2);
  P('M81 63L99 53L111 37L122 41L139 59L135 64L118 60L109 68Z',paper,4);
  L('M86 62L106 51L116 43',light,2);wick(116,75,1.03)
 }
 function shrine(){
  sheet(204,232);
  const q=P('M19 217L31 157L38 74L168 67L183 207L191 219L82 229Z',wine,5);
  hatch(q,20,70,172,151,4);
  P('M61 74L142 69L156 172L62 178Z',black,4);
  for(let i=0;i<3;i++)wick(79+i*24,118+i%2*13,.81);
  for(let i=0;i<2;i++)rail('M'+(45+i*103)+' 60l8 117',7);
  for(let i=0;i<2;i++)rail('M25 '+(183+i*19)+'l150 -6',6);
  const p=P('M10 30L50 42L81 31L102 8L144 36L198 20L185 58L201 70L26 83L32 72Z',olive,5);
  hatch(p,7,18,194,69,6);L('M25 51L64 49L96 22M54 71L189 60',light,4)
 }
 function ship(){
  sheet(376,205);
  // The prow beam is located at (329,124) in this drawing. Existing indexed
  // samples read the hull and cabin in reverse for the canal reflection.
  P('M18 111L126 101L285 88L352 84L304 145L101 175Z',black,4);
  for(let i=0;i<3;i++)rail('M'+(55+i*96)+' '+(68-i*9)+'l9 88',6);
  rail('M44 111L289 84',4);
  local(133,119,.86,.86,0,()=>tank(0,0,.8,paper));
  chest(223,116,.82);chest(78,137,.5);
  const q=P('M11 41L35 53Q130 13 225 17L265 12L303 51Q179 47 61 81Z',wood,6);
  hatch(q,5,8,300,79,6);
  for(let i=0;i<10;i++){
   L('M'+(27+i*23)+' '+(49-i*4+.4*i*i)+'l31 32',black,3.4);
  }
  L('M33 53Q130 14 225 16L265 11M62 77L143 59',light,3);
  wick(51,84,1.2);wick(254,67,1.25);
  const h=P('M13 94L38 112L69 136Q220 144 307 101L361 61L344 105L354 103L294 161L227 187L136 197L43 181Z',paper,6);
  hatch(h,15,111,300,93,4);hatch(h,24,154,240,51,7,'#140f0cb7',true);
  L('M24 110L65 143Q255 150 341 88M28 154L62 177Q254 205 334 127',ochre,6);
  L('M72 146Q235 146 300 114M95 185L141 190L189 184M298 113L350 79',cream,2);
  for(let i=0;i<5;i++)rail('M'+(95+i*38)+' '+(141-i*i*1.24)+'l17 '+(43-i*1.2),4);
  P('M309 134L313 116L324 106L350 102L340 123L338 127Z',ink,4);
  wick(329,122,.85);L('M10 179L89 198L126 201M212 194L260 182M275 166L312 158',black,2.3)
 }
 function moor(){sheet(126,208);for(const i of [1,0]){
  const x=i?88:40;
  const a=P('M'+x+' 22l26 -5l4 166l-21 15l-26 -5l-9 -157Z',wood,5);
  hatch(a,x-25,16,58,192,5);O(x+1,25,28,11,ochre,4)
  for(let j=0;j<4;j++)rail('M'+(x-28)+' '+(57+j*9)+'l56 -6',4);
 }disk(70,117,39)}
 function plant(){sheet(210,196);
  for(let i=-2;i<=2;i++)branch(104,112,.78,i<0?-1:1,-1.22+Math.abs(i)*.6,false);
  const p=P('M52 100L155 93L141 165L112 181L72 172Z',paper,5);hatch(p,51,122,108,65,5);rail('M49 102L155 95',9);rail('M61 126L147 121',4)
 }
 // Bake the A-rank mutant into the ordinary 4×5 sheet at export time.
 // Hinge points stay independent. The jaw, feeler, wheels and arms each
 // lead the spring chassis at different times during the pounce.
 function ghoul(){
  sheet(192,192);
  seed=721;
  const row=variant>>2,k=variant&3,beat=[0,1,0,-1][k],run=row===1,drop=row===4?k/3:0;
  const swing=run?[.12,.44,.02,-.39][k]:.1*beat;
  const pounce=row===2?[0,-.7,1,.09][k]:0,hit=row===3?[1,.55,.18,0][k]:0;
  const lift=(run?Math.abs(beat)*-5:beat*2)-pounce*7+hit*4+drop*12;
  const chew=.035*beat+Math.max(0,pounce)*.22-hit*.05;
  const rotate=run?k*PI/24:0;
  function wheel(x,y,s){
   local(x,y,.8*s,s,0,()=>{
    disk(0,0,28);
    for(let j=0;j<3;j++)local(0,0,1,1,-rotate*3+j*PI*2/3,()=>{
     P('M-4-8L-2-21L4-16L8-9Z',rust,2);L('M-1-19L5-15',cream,1.6)
    })
   })
  }
  function arm(x,y,dir,theta,size){
   local(x,y,dir*size,size,theta,()=>{
    const nail=P('M0-5L37-22L42-18L37 14L31 0L24-5L6 9Z',rust,4);
    hatch(nail,8,-16,30,26,3);L('M12-6L33-18',cream,2);rivet(1,0,5);rivet(35,-12,4);
    local(35,-12,1,1,swing*.42,()=>{
     P('M-3 6L4 3L10 29L17 39L6 32L1 22L-1 32L2 44L-7 33L-9 18Z',ash,3);
     L('M2 7L5 18L10 29',cream,2);
    })
   })
  }
  wheel(146,145,.79);wheel(72,158,.95);
  arm(51,143,-1,swing*.74-.1,.81);
  local(96,137+lift,1,1-drop*.22,-.14*hit+.11*pounce+.34*drop,()=>{
   g.translate(-96,-137);
   rail('M71 152L107 107L147 144L111 155L71 152',5);
   P('M123 117L148 85L173 73L164 90L179 81L159 116Z',metal,3);
   L('M138 107L161 85M150 108L167 94',cream,1.7);
   const trunk=P('M52 103Q97 79 141 96L172 123L146 118L96 153L59 132Z',rust,4);
   hatch(trunk,70,112,89,41,3);L('M70 95L102 89L135 94M138 98L158 114',light,3);
   for(let i=0;i<4;i++)local(88+i*12,94+i*.8,1,1,.12,()=>{
    P('M-6-2Q-5 16-22 34L-18 35Q6 23 1 0Z',light,2);
    L('M-3 3L-6 15',cream,1.6)
   });
   P('M88 85L117 61L126 64L121 83L100 92Z',wine,4);
   L('M101 78L117 65',light,2);
   const ang=hit*.27-pounce*.21;
   local(64,117,1,1,ang,()=>{
    g.translate(-64,-117);
    P('M21 81L77 77L102 103L88 131L52 144L21 129L13 106Z',black,4);
    local(84,111,1,1,-chew,()=>{
     g.translate(-84,-111);
     P('M13 114L30 123L64 124L95 104L81 132L55 141L22 135Z',rust,4);
     for(let i=0;i<5;i++)local(27+i*12,123-i*.6,1,1,.1,()=>{
      P('M-6 4L-3-11L5 3Z',cream,2)
     })
     L('M28 130L51 134L73 129',light,2)
    });
    local(82,87,1,1,chew*.72,()=>{
     g.translate(-82,-87);
     for(let i=0;i<6;i++)local(25+i*11,99+i*.54,1,1,.05,()=>{
      P('M-6-3L-4 14L6 0Z',i%2?cream:wax,2);
     });
     const brow=P('M10 104L23 85L51 75L84 49L76 75L98 61L86 84L96 110L67 101L37 98Z',rust,4);
     hatch(brow,43,64,51,40,3.3);
     L('M14 99L26 86L48 78M61 73L76 59',light,2.5);
     P('M26 84L64 73L49 92L36 95Z',black,3);
     P('M32 85L57 79L43 90Z','#ff8a2c',0);
     rail('M65 73Q44 31 20 '+(71+beat*4),3.2);
     wick(18,73+beat*4,.78);
     rivet(81,94,4)
    })
   });
  });
  arm(108,138+lift,1,-.12-swing*.61-pounce*.37,.91);
 }
 switch(id){
  case 'ghoul':ghoul();break;
  case 'bike':hauler();break;
  case 'barrier':slattedGate();break;
  case 'juice':case 'cafe':case 'bread':teahouse(id==='bread');break;
  case 'drum':case 'barrel':sheet(84,110);tank(43,102);break;
  case 'fuel':vat();break;
  case 'grub':table();break;
  case 'seat':sheet(80,61);seat(40,51,1.18);break;
  case 'lamp':lamp();break;
  case 'tree':tree();break;
  case 'pipe':pipe();break;
  case 'ship':ship();break;
  case 'moor':moor();break;
  case 'shrine':shrine();break;
  case 'plant':plant();break;
  case 'trash':case 'pallet':case 'crates':sheet(138,111);chest(66,100,1.23);if(id==='trash')disk(95,74,30,.89);break;
  default:throw Error('Unknown street prop '+id)
 }
 // Fine tooth of the paper is cut into the fill once, never over gameplay.
 g.globalCompositeOperation='source-atop';
 for(let i=0;i<cv.width*cv.height/440;i++){
  const x=r()*cv.width/2,y=r()*cv.height/2;
  L(path(x,y,x+r()*4,y-1-r()*2),r()<.31?'#ffe2ae4f':'#120b0985',.35+r()*1.2)
 }
 cache.set(key,cv);
 return cv
}
function lantern(b){
 const [a,d]=pr(b.x+21,b.y+4,b.h<100?62:b.h-2),[u,v]=pr(b.x+2,b.y+3);
 const h=240*(v-d)/158,w=(a-u)*146/79;
 ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(cut('lamp',0),a-w*116/146,d-h*75/240,w,h);ctx.restore();
}
G.Q14Props=Object.freeze({cut,lantern,get stamps(){return cache.size}});
if(typeof Q4_DRAW==='undefined')return;
function stamp(id,v,x,y,w,sx=1,shadow=true){
 const im=cut(id,v),h=w*im.height/im.width;
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(sx,1);
 if(shadow){ctx.fillStyle='#0d0909a3';ctx.beginPath();ctx.ellipse(0,-h*.083,w*.47,h*.133,-.072,0,2*PI);ctx.fill()}
 ctx.imageSmoothingEnabled=true;ctx.drawImage(im,-w/2,-h,w,h);ctx.restore()
}
const defs={bike:['bike',60],barrier:['barrier',68],trash:['trash',40],barrel:['barrel',31],drum:['drum',30],crates:['crates',46],pipe:['pipe',79],pallet:['pallet',49],cafe:['cafe',83],juice:['juice',71]};
const quiet=G.matchMedia?.('(prefers-reduced-motion: reduce)');
function prop(id,w,b,t=0){
 const [x,y]=pr(b.x+b.w/2,b.y+b.d*.87);
 const seed=Math.abs((b.seed||0)+Math.round(b.x*.17+b.y*.33)),index=(seed^((b.seed||0)>>1)^((b.seed||0)&1))&3;
 const dir=id==='bike'&&index%2===1?-1:1;
 stamp(id,index,x,y,w*IZOOM,dir);
 if(id==='bike'&&w>74&&G.Q90Block?.glow){
  const u=x+dir*w*IZOOM*.387,v=y-w*IZOOM*.49;
  const t0=quiet?.matches||G.Q4J?.state?.reduce?0:t;
  const a=.41+.09*Math.sin(t0*2.2+seed);
  ctx.save();G.Q90Block.glow(ctx,u,v,15,14,'#ffaa45',a*ctx.globalAlpha);
  G.Q90Block.glow(ctx,u,y+3,8,12,'#ff9840',a*.28*ctx.globalAlpha);ctx.restore()
 }
}
for(const [key,[id,w]] of Object.entries(defs))Q4_DRAW[key]=(b,t)=>prop(id,w,b,t);
const sg=G.Q4KHOI?.SG3D;
if(sg){
 for(const [key,id,scale] of [['xe-may','bike',1.15],['thung-dau','fuel',1.21],['rao','barrier',1.05],['ban-ghe','grub',1.17],['banh-mi','bread',1.2]]){
  sg[key]=(b,t)=>prop(id,b.w*scale,b,t);
 }
}
q4Stool=(x,y)=>stamp('seat',0,...pr(x+6,y+8),24);
q4Bike=(x,y,col,t,z=0)=>{
 const [u,v]=pr(x+33,y+8,z);
 stamp('bike',Math.abs(Math.floor(x+y))%4,u,v,60*IZOOM,1,!z)
};
})();

// Quận 444 • 10.5 • Xương tàu, máu và sắt
// The 08 island's curved ribs, open pipes and copper conduits grow from the
// existing anatomical landmarks. Keep the original frame, pivot, zoom, state,
// hit flash and telegraphs. No pixel reads or extra work in the simulation.
(()=>{
 'use strict';
 const G=globalThis;
 if (!G.V10Private || G.V10Beasts || !G.Path2D) return;
 const {sin,PI,round,min,max}=Math,TAU=2*PI;
 const idle=matchMedia('(prefers-reduced-motion: reduce)');
 const still=()=>idle.matches||G.Q4J?.state?.reduce;
 const phone=matchMedia('(pointer:coarse), (max-width:800px)').matches;
 const stats={built:0,painted:0,river:0,faults:0};
 const painted=new WeakMap(),bad=new WeakSet(),stencils=new Map();
 const ink='#0d0b09',black='#12100e',bone='#f5da93',gold='#d28c3c',bronze='#854123',
       red='#731f10',wire='#d65525',green='#9cfa77',acid='#d3f45f',ember='#ff8135',jade='#68ecc3',
       hot='#ff4119',violet='#d09eff',metal='#41432d';
 function cv(w,h){
  const a=document.createElement('canvas');a.width=w;a.height=h;return a;
 }
 function path(c,d,f,s,l=1){
  let p=stencils.get(d);
  if(!p){p=new Path2D(d);stencils.set(d,p)}
  if(f){c.fillStyle=f;c.fill(p)}
  if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke(p)}
 }
 function oval(c,x,y,w,h,col,outline,l=1){
  c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fillStyle=col;c.fill();
  if(outline){c.strokeStyle=outline;c.lineWidth=l;c.stroke()}
 }
 function part(c,x,y,s,r,draw){
  c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);draw(c);c.restore();
 }
 // An eye can also be a glass pressure gauge. Cast iron, then a black
 // iris around a single sliver. The teeth on the lid echo the open harbour.
 function eye(c,x,y,s,r,col,roundEye=false){
  part(c,x,y,s,r,()=>{
   if(!roundEye)c.scale(1.19,.76);else c.scale(.94,.94);
   oval(c,0,0,11.2,10.7,bronze,ink,2.2);
   path(c,'M-10 3Q-12-7-4-10L3-10Q-7-7-10 3',bone);
   oval(c,0,0,8,8,black,metal,1.3);
   oval(c,0,0,6.35,6.35,col);
   const iris=c.createRadialGradient(-2,1,0,0,0,7);
   iris.addColorStop(0,'#ffe584a0');iris.addColorStop(.68,'#bf510500');iris.addColorStop(1,'#37260db5');
   oval(c,0,0,6.85,6.85,iris);
   path(c,'M0-7Q-5-1 0 7Q4-1 0-7',ink);
   path(c,'M-8-4L-6 0L-5-6M2-7L5-3L6-6M-4 6L-2 4L0 7',bone);
   oval(c,-3.1,-3.1,1.65,1.2,'#fff9cc');
   path(c,'M-10-5L-7-7M7 7L10 3',null,gold,1.6);
  });
 }
 // Scoop of furnace steel. A bevel and two changing hatch angles keep the
 // light side legible when these are reduced to a few pixels at play size.
 function rib(c){
  path(c,'M0 0C0 11 5 20 23 24L19 30C2 27-7 16 0 0Z','#b99455',ink,2.2);
  path(c,'M0 1Q1 20 21 24L18 26Q-1 21 0 1',bone);
  path(c,'M4 19L4 23M8 23L8 26M13 25L14 28M18 26L17 29',null,bronze,1.1);
 }
 function ribs(c,x,y,s,r,n=4,face=1){
  part(c,x,y,s,r,()=>{
   c.scale(face,1);
   path(c,'M2 8Q10 25 26 21L22 42L1 34Z','#211608be');
   for(let i=n-1;i>=0;i--)part(c,1+i*1.8,i*7,1-i*.082,-i*.05,rib);
   path(c,'M21 24L24 42M18 26L21 44',null,ink,2);
   path(c,'M20 25L23 41',null,red,1.6);
   oval(c,20,26,2.8,2.6,gold,ink,1.3);oval(c,20,26,1.5,1.5,metal);
  });
 }
 function stack(c,x,y,s,r,hue=ember){
  part(c,x,y,s,r,()=>{
   path(c,'M-6 0L-5-24L5-24L7 0L2 3L-4 3Z',metal,ink,2);
   path(c,'M-4-21L-4-3M-6-17L6-17M-6-8L6-8',null,'#91855b',1.5);
   path(c,'M1-22L3-3M-6-15L5-15M-6-6L6-6',null,ink,2.2);
   oval(c,0,-24,7,3.1,ink,gold,1.3);
   oval(c,-.4,-23,3.7,1.1,hue);
   path(c,'M-3-19L-4-14M2-12L4-2',null,bronze,1.4);
  });
 }
 function hose(c,d,s=3,col=red){
  s*=.68;
  path(c,d,null,ink,s+1.5);path(c,d,null,col,s);
  c.save();c.translate(0,-s*.28);path(c,d,null,wire,s*.32);
  c.setLineDash([.6,4,1,8]);path(c,d,null,'#140d08b8',s+1);
  c.restore();
 }
 function grille(c,x,y,s,r,col){
  part(c,x,y,s,r,()=>{
   path(c,'M-12-4L-8-12Q4-16 12-7L11 7L4 13L-7 10L-12 6Z',bronze,ink,2);
   path(c,'M-11-4L-7-10L2-12L9-7L-2-9Z',bone);
   oval(c,0,.4,9.5,9.6,black);
   oval(c,0,.4,7.2,7.2,col);
   path(c,'M-5-8L-4 8M0-9L1 10M5-8L6 8',null,ink,2.6);
   path(c,'M-1-9L0-4M4-8L5-3M-6-6L-5-3',null,metal,1.1);
  });
 }
 // Jaw shields, living copper, billowing webbing and cable hinges are
 // located in the actual cropped rectangles used by Q67Art and Q81Art.
 function sculpt(c,id){
  let joint;
  const hinge=(type,x,y,s,r,side=1,col=hot)=>{joint={type,x,y,s,r,side,col}};
  const E=(...a)=>eye(c,...a),R=(...a)=>ribs(c,...a),S=(...a)=>stack(c,...a),
        H=(...a)=>hose(c,...a),V=(...a)=>grille(c,...a);
  switch(id){
   case 'pounce':
    R(28,9,1.16,-.18);S(37,24,.82,-.54);S(29,31,.64,-.7);
    H('M28 33C1 8 19 68 46 53Q64 35 70 59',3.4);
    path(c,'M57 29Q66 26 72 37L90 48L74 48L66 54L74 68Q56 62 54 41Z',metal,ink,2);
    path(c,'M59 32L72 41L84 46L69 43Z',bone);
    E(76,49,.55,.3,hot);hinge('tusk',63,57,.78,.22);break;
   case 'spit':
    H('M38 49C-4 55 6 7 35 9Q47 7 49 23M21 53Q25 82 59 68',4);
    S(37,29,.78,.15,acid);E(27,44,1.07,-.32,acid,true);
    R(61,35,.77,.37,3,-1);hinge('siphon',68,42,.8,-.09,1,acid);break;
   case 'fly':
    R(31,28,.87,-.36,3);E(73,50,1.08,.25,hot,true);
    H('M22 31Q18 72 41 53Q51 44 58 58',2.2);hinge('sting',64,58,.79,-.39);break;
   case 'bat':
    path(c,'M7 8Q40 17 39 47L55 62L39 52Q36 35 7 8M71 54Q80 25 97 29Q77 34 76 57Z',bone,ink,1.8);
    H('M15 17Q58 14 37 60M64 58Q69 29 89 32',2.2);
    R(45,41,.59,.13,3);E(64,51,.56,-.16,hot);hinge('web',38,43,.74,-.33,-1);break;
   case 'crawler':
    H('M22 38Q46 4 87 36Q96 45 91 61',3.1);
    S(53,24,.77,.42);R(68,10,.98,.1,3,-1);E(26,23,.73,0,hot);hinge('tusk',32,36,.78,0,-1);break;
   case 'bo':
    R(30,12,1.12,-.17);S(48,29,.78,-.31);H('M12 40Q28 72 53 46T68 56',3);
    hinge('siphon',68,38,.75,.38);break;
   case 'cot':
    H('M24 14Q6 32 19 58T51 82M47 41Q22 47 40 63',3);
    V(36,45,.85,.05,ember);hinge('sting',63,59,.8,0);break;
   case 'gac':
    S(28,31,.85,-.25);H('M20 39C5 45 19 86 39 66T60 66',3.4);
    R(19,32,.85,-.05,4);V(42,60,.67,-.08,ember);hinge('tusk',63,47,.8,.3);break;
   case 'loc':
    R(53,11,.8,.38,3,-1);H('M78 32C53 4 24 29 32 54',2.6);
    E(79,30,.43,-.13,jade);hinge('siphon',71,36,.9,.3,1,jade);break;
   case 'hoa':
    S(29,34,.78,-.54);S(72,31,.77,.53);H('M17 53Q46 21 82 52',2.9);
    hinge('sting',60,64,.69,-.35);break;
   case 'bao':
    H('M16 44C15 26 59 44 79 28M66 25Q55 8 36 20',2.9);
    E(50,28,1.16,-.2,acid);hinge('sting',40,45,.87,.3,-1,acid);break;
   case 'song':
    H('M27 43C12 25 6 92 40 83L73 78',3.3);S(37,41,.82,-.12);
    E(59,58,.91,-.17,ember);hinge('siphon',72,47,.69,0);break;
   case 'meo':
    R(28,33,.82,-.26);H('M23 46Q44 22 60 43T84 59',3.1);
    E(88,58,.48,.2,violet);hinge('sting',31,48,.86,.8,-1,violet);break;
   case 'z0':case 'z1':case 'z2':case 'z3':{
    const i=+id[1],x=[48,46,47,46][i],y=[29,35,33,36][i];
    H('M31 36Q9 38 24 57T51 61',2.3);R(x-13,y-8,.64,-.23,3);
    V(x+3,y+4,.42,0,i===2?jade:acid);hinge('sting',31,31,.68,.58,-1,acid);break;
   }
   case 'foe-vo':
    R(66,4,.94,.05,4,-1);S(65,24,.73,.45);
    H('M33 35Q21 61 13 48T27 19L51 20',3.2);
    E(17,32,.62,-.12,hot);hinge('tusk',24,43,.86,.11,-1);break;
   case 'foe-kim':
    H('M38 32Q52 3 72 18T67 54',2.5);V(58,32,.72,-.24,ember);
    E(40,33,.52,0,hot,true);hinge('web',74,24,.63,.44);break;
   case 'foe-nhieu':
    H('M16 20Q39 41 61 21',3);E(38,15,.88,.02,violet);
    hinge('sting',37,33,1.12,-.32,1,violet);break;
   case 'foe-mai':
    R(65,8,.88,-.2,3,-1);H('M20 35C7 23 52 3 70 33T52 66',3.1);
    V(53,40,.72,.2,ember);hinge('tusk',27,43,.91,.12,-1);break;
   case 'rac81':R(22,22,.98,-.12);S(69,41,.91,.55);H('M15 50Q28 21 74 48',3.5);E(57,53,.63,-.18,ember);break;
   case 'hut81':R(26,20,1,-.15);H('M22 39C49 83 50 38 76 59',3.5);hinge('siphon',66,49,.7,.3,1,violet);break;
   case 'neo81':S(46,39,.88,-.17);V(52,46,.73,-.1,ember);H('M23 45Q28 78 52 47',3);break;
   case 'luoi81':R(65,19,.86,.37,4,-1);H('M40 32C76 76 5 48 25 83',2.9);hinge('sting',73,48,.83,-.22,1,jade);break;
   case 'dieu81':R(43,15,.77,-.41,3);E(72,35,.55,.34,hot);hinge('web',47,36,.68,-.16,-1);break;
   case 'loa81':S(31,31,.83,-.42);H('M30 25Q0 58 34 64T65 59',3.5);V(36,41,.69,0,ember);hinge('sting',36,53,.59,.07);break;
   case 'sac81':S(27,33,.9,-.18);H('M16 28Q18 74 60 66T67 33',3.1);V(46,34,.83,-.04,jade);break;
   case 'cau81':H('M34 38Q54 19 65 36Q80 69 45 67',3);hinge('sting',38,53,.86,.24,-1,violet);break;
   case 'xi81':S(35,32,.97,-.49);S(25,41,.74,-.62);R(36,14,1.08,-.2);V(58,55,.75,-.16,hot);break;
   case 'ren81':R(29,32,.83,-.29);H('M28 26C53 54 84 9 73 37Q69 59 55 54',3.5);V(51,65,.86,0,ember);break;
   // Faded shop lettering and old food carts are still recognisable under
   // the parasite. Leave the original steam, sparks and cast warnings alone.
   case 'ba-gac':S(68,38,1.11,.17);S(78,45,.74,.23);H('M70 40Q95 29 86 58Q75 76 65 52',3.5);V(63,49,.64,.1,ember);break;
   case 'banh-trang':R(85,9,.88,.19,4,-1);S(74,30,.81,.12);H('M26 36Q15 21 22 9M50 29Q62 38 81 33',2.4);break;
   case 'ca-phe':V(47,56,.71,-.12,hot);H('M63 29Q97 30 69 64T34 65',3.4);hinge('sting',38,55,.88,0,-1);break;
   case 'hu-tieu':E(52,18,.72,0,ember);H('M75 22C97 13 93 64 76 64T45 49',3.3);V(29,61,.52,0,ember);break;
   case 'kem-dao':S(75,45,1,.18);H('M70 16Q91 39 66 57T79 79',3.3);V(51,58,.7,-.03,jade);break;
   case 'lu-ga':S(31,29,.87,-.33);S(65,28,.66,.39);R(22,34,.88,-.16);V(60,55,.87,-.07,hot);break;
   case 'nuoc-mia':H('M16 39Q4 17 28 19T71 48',3.4);S(25,30,1,-.19);V(55,62,.6,-.07,acid);break;
   case 'nuoc-sam':S(76,26,.77,.16);E(53,43,.84,-.17,ember);H('M22 33Q32 73 58 63T75 24',2.6);break;
   case 'trieu-cuong':R(85,23,.99,.15,3,-1);S(71,34,.98,.35);H('M14 29Q33 7 57 22T86 63',3.3);break;
   case 'tru-dien':H('M17 24C58 38 81 3 80 38S45 37 44 69',3.9);E(44,45,.87,0,jade);hinge('sting',56,55,.84,-.44,1,jade);break;
   case 'm0':H('M33 31Q24 6 50 24T80 43',3.4);E(63,26,.73,.05,hot);break;
   case 'm1':S(72,39,1.06,.12);H('M24 28Q52 20 69 22T72 62',3);V(71,47,.58,0,ember);break;
   case 'm2':H('M16 47Q14 22 48 15M82 38Q95 78 46 81',3.2);E(48,48,1.76,-.08,hot,true);break;
   case 'm3':R(62,25,.84,.45,3,-1);H('M32 36Q17 11 37 8T68 45',2);E(29,39,.49,0,jade);break;
   case 'm4':H('M25 18C50 7 73 23 38 45T42 81',2);E(35,35,.48,-.2,hot);break;
   case 'm5':S(33,37,.89,-.53);S(67,37,.89,.53);E(52,49,1.06,-.12,hot,true);hinge('sting',55,61,.8,.18);break;
   case 'm6':R(29,38,.78,-.32);R(68,38,.78,.32,4,-1);V(51,51,.62,0,ember);break;
   case 'm7':S(62,37,.86,.39);R(86,18,.8,.36,3,-1);E(32,44,.79,.05,ember);break;
   case 'm8':H('M14 52C4 25 54 14 59 48S79 48 83 39',2.9);S(41,43,.68,-.16);break;
   case 'm9':R(30,11,.67,-.27);R(76,15,.69,.15,4,-1);H('M31 39C55 62 77 90 53 88',3.2);break;
   case 'm10':V(42,40,.72,-.17,jade);H('M48 12Q60 33 78 43T67 66',2.9);break;
   case 'm11':S(23,54,.98,-.34);H('M21 51Q53 16 76 56',3.1);V(50,68,.65,0,hot);break;
   case 'm12':R(29,17,.64,-.16);R(60,16,.68,.1,4,-1);E(43,40,.58,.04,hot);break;
   case 'm13':H('M20 42Q52 10 76 28T52 61',3);R(84,28,.85,.43,3,-1);V(60,55,.65,.3,ember);break;
   case 'm14':H('M37 57Q55 6 75 50T90 67',3.2);E(62,32,.6,.12,jade);break;
   // Sewer Mother and the ranked contracts. Keep the tail, shell, recovery
   // core, crystal silhouettes, chained pendulums and boss colours.
   case 'boss':
    S(63,25,.86,.37);S(73,35,.73,.53);R(87,21,1.15,.3,5,-1);
    H('M16 37C15-3 52 7 76 32S77 85 93 74M75 42C90 76 60 71 58 94',2.8);
    E(55,20,.83,-.08,hot,true);E(68,30,.47,.09,hot,true);
    hinge('siphon',74,61,.91,.56,1,ember);break;
   case 'mieu':
    S(69,37,1.13,.14);S(78,41,.72,.23);R(81,34,.92,.09,4,-1);
    H('M18 49Q3 84 28 79T47 55M49 51Q36 56 25 41',2.6);
    path(c,'M33 54L37 44L48 48L56 45L53 54L47 51L40 56Z',metal,ink,1.4);
    path(c,'M41 49L48 52L54 47L47 55L41 52L39 58Z',bone);
    V(16,74,.56,0,ember);V(78,75,.6,.2,ember);break;
   case 'nhan':
    H('M31 22C9 7 1 69 34 62S100 32 74 18M51 67C69 70 71 83 62 88',2.7);
    path(c,'M9 43C15 8 65 16 75 39Q42 15 9 43',bronze,ink,1.2);
    path(c,'M10 43Q21 16 60 29Q37 25 10 43',bone);
    E(30,43,1.31,-.24,violet,true);hinge('sting',45,65,.75,-.2,1,violet);break;
   case 'tre':
    R(58,11,.82,.31,4,-1);S(57,29,.81,.62,acid);
    H('M26 34Q27 10 56 22C88 37 78 52 69 57',2.5);
    E(22,31,.59,-.17,acid);hinge('siphon',18,39,.76,.1,-1,acid);break;
   case 'ret':
    H('M23 22C36 4 87 2 83 30S17 49 30 75Q38 90 63 80',2.5);
    for(const [x,y,r] of [[38,14,.25],[56,13,.65],[70,18,1],[78,29,1.58],[68,42,2.42],[51,49,2.8],[37,59,3.1]])
     part(c,x,y,.53,r,rib);
    V(75,26,.56,.1,hot);hinge('tusk',29,26,.61,.22,-1);break;
   case 'guong':
    R(35,17,.73,-.08,4);H('M43 22Q77 27 58 37T55 67',2.6);
    path(c,'M29 12L47 9L46 13L36 16Z',violet,ink,1.3);hinge('web',59,26,.68,.13,1,violet);break;
   case 'helix':
    R(14,13,.77,-.35);R(32,53,.67,.17,3);H('M21 9Q61 23 27 48T50 93',2.7);break;
   case 'hook':
    R(23,11,.88,-.31,4);H('M25 16Q8 41 43 47T32 84',2.4);
    hinge('sting',49,35,.93,-.51,1,jade);break;
   case 'snake':
    R(24,8,.89,-.37,5);H('M56 13C6 13 49 45 58 64S76 71 86 60',2.4);
    E(68,21,.37,.3,ember);break;
   case 'lion':
    R(15,39,.89,-.28);S(33,48,.92,-.49);H('M32 50Q66 91 73 58',2.8);
    E(72,31,.6,0,ember,true);break;
   case 'meteor':
    H('M27 29C49 12 75 23 84 46M13 55Q26 72 67 68',2.6);
    E(61,49,1.1,-.18,ember,true);break;
   case 'sos':
    H('M29 18C0 13-5 73 46 71S107 32 84 24',3.2);
    S(77,32,.72,.14);S(19,31,.59,-.14);hinge('sting',49,70,.78,-.15,1,jade);break;
   case 'angel':
    R(19,17,.97,-.22,5);H('M21 16Q11 56 53 42',2.5);
    V(81,37,.87,-.17,ember);break;
   case 'doom':
    R(69,32,.74,.1,3,-1);H('M27 39Q5 72 47 66T61 21',3.1);
    E(52,42,.85,0,hot,true);break;
   case 'reaper':
    R(45,31,.81,-.04);H('M59 36C33 27 21 71 14 74M68 35Q87 22 92 13',2.4);
    hinge('sting',50,48,.84,-.28);break;
   case 'ho-kim-giay':
    R(61,26,.83,.07,3,-1);S(68,43,.87,.53);H('M24 62Q47 31 65 56T87 62',2.6);break;
   case 'may-doi-no':
    S(50,42,.84,.05);S(44,37,.6,-.11);H('M28 48C27 10 79 21 77 54',2.7);E(61,59,.88,0,ember,true);break;
   case 'tay-troi':
    R(36,30,.84,-.11);H('M46 49Q75 57 75 25',2.8);E(43,46,.85,.04,hot);break;
   // 192 × 192 motion frames include transparent margin at each side.
   // The plates move with the same box as the moving cart.
   case 'banh-mi-rang':R(76,29,.79,.44,3,-1);S(60,44,.72,.33);break;
   case 'com-suon-quy':S(61,38,.73,.29);V(52,65,.59,0,ember);break;
   case 'cua-kim-sat':R(70,45,.64,.09,3,-1);S(42,56,.61,-.33);break;
   case 'ghe-mat-den':E(54,60,.54,-.06,hot);H('M28 59Q51 38 73 59',2.3);break;
   case 'ma-ao-mua':V(49,36,.45,-.18,hot);R(36,37,.73,-.1,3);break;
   case 'ma-lon':H('M29 45Q71 23 69 63',2.7);R(74,36,.67,.33,3,-1);break;
   case 'oc-mat-nguoi':S(63,42,.69,.15);E(62,53,.95,.12,ember,true);break;
   case 'pha-lau-song':S(31,41,.91,-.22);V(53,54,.63,-.1,ember);break;
   case 'than-bep-than':S(63,35,.8,.19);R(32,33,.8,-.09);break;
   case 'xe-may-quy':H('M33 42Q71 22 77 58',2.6);S(66,49,.71,.33);break;
  }
  return joint;
 }
 // Hinged pieces pivot independently. The tip lags the first knuckle by
 // roughly a quarter beat. A frozen cel always has an identical pose.
 function move(c,j,t){
  const {type,x,y,s,r,side,col}=j;
  const a=t*(type==='web'?9:4.5)+x*.12,b=sin(a),lag=sin(a-1.2);
  c.save();c.translate(x,y);c.scale(side*s,s);c.rotate(r+b*(type==='web'?.235:.108));
  if(type==='tusk'){
   path(c,'M-4-2L4-4C7 6 18 5 23-1C20 12 3 17-4-2Z',bronze,ink,1.7);
   path(c,'M2 2Q14 10 23-1Q16 13 2 2',bone);
   oval(c,0,0,3.9,3.9,metal,ink,1.5);oval(c,0,0,1.8,1.8,col);
  }else if(type==='web'){
   path(c,'M-2 4L10-11Q23-11 36-21Q29-4 34 5Q17-2 14 8L9 2Z','#471915',ink,1.6);
   path(c,'M-1 2L10-10L34-19L13-8L29 1L13-4L13 6L9-5Z',gold,ink,1.3);
   path(c,'M10-8L31-18',null,bone,1.3);
  }else if(type==='siphon'){
   hose(c,'M0 0Q8-28 22-15',2.6);
   c.translate(22,-15);c.rotate(lag*.37);
   hose(c,'M0 0Q6 4 5 13',2.3);
   oval(c,5,13,3.4,4.2,col,black,1.5);oval(c,4,12,1.2,2,bone);
  }else{
   hose(c,'M0 0Q-7 15 5 21',2.9);
   oval(c,5,21,3.1,3.1,metal,black,1.6);
   c.translate(5,21);c.rotate(lag*.35);
   path(c,'M0 0Q13 7 3 18Q5 10-3 3Z',gold,ink,1.6);
   oval(c,1,1,1.8,1.7,col);
  }
  c.restore();
 }
 // The hatching and patina are fixed to the plate. Bake once for each
 // source inside V10Cast's LRU; WeakMap lets it go with the original cel.
 const print=cv(84,84),p=print.getContext('2d');
 for(let x=-84;x<168;x+=7){
  p.strokeStyle='#13090467';p.lineWidth=1.7;
  p.beginPath();p.moveTo(x,0);p.lineTo(x-42,84);p.stroke();
 }
 for(let n=0;n<128;n++){
  p.fillStyle=n%3?'#120e0961':'#ecac6643';
  p.fillRect((n*17+n*n)%84,(n*23+round(n/6))%84,n%4+1,1);
 }
 function bake(src,desc){
  const boss=desc.kind==='boss',id=desc.key;
  const k=(boss?(phone?197:266):(phone?133:178))/max(src.width,src.height);
  const w=round(src.width*k),h=round(src.height*k);
  const plate=cv(w,h),c=plate.getContext('2d');
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  // Double register the old silhouette in amber and dense carbon.
  c.drawImage(src,0,0,w,h);
  // Drop near-transparent WebP background noise before expanding a silhouette.
  c.globalCompositeOperation='destination-in';c.drawImage(src,0,0,w,h);
  c.globalCompositeOperation='source-in';
  c.fillStyle='#140e0a';c.fillRect(0,0,w,h);
  c.globalCompositeOperation='source-over';
  const off=boss?1.55:1.47;
  c.drawImage(plate,0,off);c.drawImage(plate,-off,0);c.drawImage(plate,0,-off);
  c.globalCompositeOperation='source-atop';
  const edge=c.createLinearGradient(0,0,w*.4,h);
  edge.addColorStop(0,'#ffdb8ae9');edge.addColorStop(.56,'#e89a457a');edge.addColorStop(1,'#db72320d');
  c.fillStyle=edge;c.fillRect(0,0,w,h);c.drawImage(src,0,0,w,h);
  c.globalCompositeOperation='source-atop';
  const plateLight=c.createLinearGradient(0,0,w*.3,h);
  plateLight.addColorStop(0,'#e093333d');plateLight.addColorStop(.38,'#443d1823');
  plateLight.addColorStop(.8,'#0e150e34');plateLight.addColorStop(1,'#160a0a55');
  c.fillStyle=plateLight;c.fillRect(0,0,w,h);
  c.globalCompositeOperation='source-over';
  c.save();c.scale(w/100,h/100);c.lineJoin='round';c.lineCap='round';
  const joint=sculpt(c,id);c.restore();
  c.globalCompositeOperation='source-atop';c.globalAlpha=.59;
  c.fillStyle=c.createPattern(print,'repeat');c.fillRect(0,0,w,h);
  const item={plate,joint};painted.set(src,item);stats.built++;return item;
 }
 function paint(c,raw,src,desc,time,x,y,w,h){
  if(w<9||h<9||bad.has(src))return false;
  c.save();
  let done=false;
  try{
   const {plate,joint}=painted.get(src)||bake(src,desc);
   c.imageSmoothingEnabled=true;
   if(w<plate.width*.58)c.imageSmoothingQuality='medium';
   raw.call(c,plate,x,y,w,h);done=true;
   if(joint&&w>23&&h>25){
    c.translate(x,y);c.scale(w/100,h/100);c.lineJoin='round';c.lineCap='round';
    move(c,joint,(time==null||still())?0:Math.floor(time*24)/24);
   }
   stats.painted++;
  }catch(error){
   bad.add(src);
   if(!stats.faults++)console.warn('Q444 · Dùng hình dị thể gốc',error);
  }finally{c.restore()}
  return done;
 }
 // The two boat guardians are drawn by code rather than from atlases.
 // Register their metal parts to the existing 24 Hz head transforms. Draw
 // no replacement over a hit, stun, collapse or other gameplay signal.
 function river(){
  const river=G.QStreet99,base=river?.monster;
  if(typeof base!=='function')return;
  const last={};
  river.monster=function(c,id,x,y,h,dir=-1,t=0,action='idle',progress=0){
   if((id!=='king'&&id!=='fish')||!['idle','attack','cast'].includes(action))return base.apply(this,arguments);
   const king=id==='king',width=king?272:174,height=king?216:130;
   const scale=h/(height-48),frame=Math.floor(t*24)%48,a=frame*TAU/48;
   const wave=sin(a),u=round(progress*32)/32;
   // One retained buffer per guardian, keyed by the original animation
   // sample. Its natural-size draw uses the same 24 px bleed as ben-pho99.
   const art=last[id]||(last[id]={plate:cv(width,height)});
   if(art.frame!==frame||art.pose!==action||art.progress!==u){
    const d=art.plate.getContext('2d');
    d.clearRect(0,0,width,height);
    base.call(this,d,id,width/2,height-24,height-48,-1,t,action,progress);
    d.save();
    try{
     d.globalCompositeOperation='source-atop';
     const tone=d.createLinearGradient(0,0,0,height);
     tone.addColorStop(0,'#c08a3b42');tone.addColorStop(.5,'#6441193d');tone.addColorStop(1,'#10150b65');
     d.fillStyle=tone;d.fillRect(0,0,width,height);
     d.globalAlpha=.7;d.fillStyle=art.grain||(art.grain=d.createPattern(print,'repeat'));
     d.fillRect(0,0,width,height);
    }finally{d.restore()}
    art.frame=frame;art.pose=action;art.progress=u;
   }
   const ease=(i,j)=>{const f=min(1,max(0,(u-i)/(j-i)));return f*f*(3-2*f)};
   const atk=action==='attack',wind=atk?ease(0,.26)*(1-ease(.26,.47)):0;
   const bite=atk?ease(.28,.51)*(1-ease(.51,.93)):0,cast=action==='cast'?ease(0,.55)*(1-ease(.55,1)):0;
   function place(x,y,r,dx,dy){c.translate(x+dx,y+dy);c.rotate(r);c.translate(-x,-y)}
   c.save();
   try{
    c.translate(round(x),round(y));c.scale(dir>0?-scale:scale,scale);
    c.imageSmoothingEnabled=true;
    c.drawImage(art.plate,-width/2,24-height);
    c.translate(king?-112:-63,king?-168:-82);c.lineJoin='round';
    if(king){
     place(105,124,sin(a+.62)*.018-.045*bite,-bite*3,2*wave-cast*3);
     place(95,55,.039*wave-.18*bite+.1*wind+.13*cast,7*wind-17*bite+2*wave,2*wave+4*bite-4*cast);
     hose(c,'M30 45Q24 22 48 24C94 28 83 91 134 64',3.3);
     ribs(c,119,30,1.23,.32,4,-1);eye(c,67,45,.87,-.19,ember);
    }else{
     place(54,37,.055*wave+.14*wind-.18*bite,-8*bite+6*wind,3*wave-6*cast);
     ribs(c,71,19,.74,.34,3,-1);eye(c,30,34,.54,0,ember,true);
     hose(c,'M36 32Q42 53 69 45',2);
    }
    stats.river++;
   }finally{c.restore()}
  };
 }
 river();
 G.V10Beasts=Object.freeze({paint,get stats(){return {...stats}}});
})();

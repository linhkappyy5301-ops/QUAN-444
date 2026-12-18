// QUẬN 444 · Five illustrated monster helmets. Positions are relative to the
// illuminated eye on each original animation cel. Collision and movement stay
// with the actor. Only the five head tiles are cached, at source resolution.
(()=>{
'use strict';
const G=globalThis,PI=Math.PI,black='#0a070e',ice='#fff9ec';
const eye={
 'hac-hoa':[[177,108],[280,120],[277,130],[253,119]],
 'hip-hop':[[150,105],[214,116],[262,132],[209,118]],
 'qua-tai':[[182,115],[243,126],[244,145],[215,125]],
 'anh-hung':[[183,111],[272,117],[294,123],[254,112]]
};
eye['ben-cang']=eye['qua-tai'];
// Trace behind the stock collar, not through the raised fist or shoulder.
const seams={
 'hac-hoa':[
 [-126,21,-82,24,-44,27,-24,48,5,53,29,52,50,35],
 [-132,10,-92,15,-52,26,-17,49,4,61,30,62,54,39],
 [-152,-31,-118,-19,-85,7,-48,27,-18,59,10,64,24,64,55,45],
 [-138,12,-81,17,-48,29,-21,51,9,64,31,63,56,41]],
 'hip-hop':[
 [-122,15,-85,20,-46,27,-21,46,9,55,34,55,53,38],
 [-134,-5,-99,1,-81,18,-40,28,-11,54,22,60,50,43],
 [-137,-31,-103,-18,-78,7,-46,28,-9,58,18,66,52,47],
 [-134,-15,-94,1,-77,18,-47,25,-17,53,12,63,27,63,55,43]],
 'qua-tai':[
 [-127,7,-96,8,-77,18,-47,31,-17,56,14,65,39,56,62,36],
 [-139,-20,-108,-16,-67,14,-34,39,-13,58,19,68,32,65,62,33],
 [-150,-53,-119,-38,-83,-5,-41,22,-15,57,6,71,25,69,65,33],
 [-137,-20,-102,-13,-76,9,-39,31,-13,56,16,66,38,55,63,22]],
 'anh-hung':[
 [-144,34,-107,40,-58,40,-17,50,8,59,32,60,53,28],
 [-142,4,-101,5,-63,26,-29,40,7,62,29,65,56,38],
 [-149,-20,-102,-10,-64,21,-28,48,4,63,21,64,54,34],
 [-143,2,-106,3,-61,22,-29,41,5,62,29,65,53,30]],
 'ben-cang':[
 [-161,-2,-144,7,-110,21,-69,19,-43,27,-16,54,13,64,31,61,59,29],
 [-170,-39,-135,-18,-95,-7,-74,7,-39,35,-18,57,21,69,34,64,59,29],
 [-188,-55,-131,-37,-93,-15,-74,3,-45,20,-16,56,9,73,26,69,60,32],
 [-162,-27,-137,-16,-109,-5,-71,9,-38,28,-17,57,13,66,35,55,58,32]]
};
const beacons={
 'hac-hoa':[111,-9,'#ceff51'],'hip-hop':[105,1,'#ffba39'],
 'qua-tai':[115,-6,'#ff5924'],'anh-hung':[104,-9,'#ffda56'],'ben-cang':[115,3,'#7fffff']
};
const entries=new Map();
function halo(c,x,y,r,hue,a){
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=a;
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,hue);g.addColorStop(.25,hue+'a8');g.addColorStop(1,hue+'00');
 c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
}
function forge(id){
 const tile=document.createElement('canvas');
 tile.width=360;tile.height=236;
 const c=tile.getContext('2d',{willReadFrequently:true});
 c.translate(192,146);
 c.lineJoin='round';c.lineCap='round';
 const dark=id==='hac-hoa',rap=id==='hip-hop',hot=id==='qua-tai',hero=id==='anh-hung',sea=id==='ben-cang';
 const metal=sea?['#050d24','#062f72','#1160b2','#46beed','#d9fffe']:
    dark?['#100d19','#292131','#52434d','#ac95a8','#f7e0d7']:
    hot?['#170f1b','#392127','#695153','#a98e7c','#ffe1ad']:
    ['#36130b','#8f4413','#d58a22','#ffe074','#fff6bf'];
 const gold=['#381708','#86430e','#df8b23','#ffda64','#fffbe3'];
 const gem=sea?'#58efff':dark?'#eb2341':hot?'#ff431c':hero?'#fff4a8':'#ff9627';
 const [shade,base,mid,lit,white]=metal;
 function grad(x,y,u,v,...colors){
  const g=c.createLinearGradient(x,y,u,v);
  colors.forEach((col,j)=>g.addColorStop(j/(colors.length-1),col));return g;
 }
 function path(d,col,stroke,w=1){
  const p=new Path2D(d);
  if(col){c.fillStyle=col;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
 }
 const ink=(d,col,outline=black,w=4)=>path(d,col,outline,w);
 const line=(d,col,w=2)=>path(d,null,col,w);
 function dot(x,y,r,col,rim,w=1){
  c.beginPath();c.arc(x,y,r,0,PI*2);c.fillStyle=col;c.fill();
  if(rim){c.strokeStyle=rim;c.lineWidth=w;c.stroke()}
 }
 const alloy=grad(-21,-97,-47,36,white,lit,mid,base,mid,shade);
 const brass=grad(3,-91,-28,54,'#ffa91c',gold[4],gold[2],gold[1],gold[3],gold[1]);
 function plate(x,y,u,v,W,pal=metal){
  // Tapered, folded blades. The bevel runs right up to the silhouette.
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));c.scale(Math.hypot(u-x,v-y)/100,W/20);
  const [a,b,m,h,n]=pal;
  ink('M-8 -10L39 -9 100 0 46 9 -6 11Z',grad(0,-10,49,13,b,a,m,b),black,4);
  path('M-6 -8L37 -8 96 0 41 0 -4 5Z',b);
  path('M-5 8L45 7 99 0 35 -1 6 2Z',grad(0,1,73,10,m,h,m));
  path('M-2 9L47 8 96 1 44 5 5 6Z',n);
  path('M4 -7L39 -7 81 -2 39 -4 13 -3Z',m);
  path('M18 1L31 0 19 5 8 5Z',a);
  c.restore();
 }
 function bolt(x,y,r=3){
   dot(x,y,r,mid,black,2);dot(x-.6,y-1,r*.55,white);
   line('M'+(x-1.5)+' '+(y+1)+'l3 -2',base,1);
 }
 function duct(x,y,a,length,scale=1){
  c.save();c.translate(x,y);c.rotate(a);c.scale(scale,scale);
  ink('M8 -15L-31 -15 -49 -11 -50 13 -24 16 8 13Z',grad(0,-15,0,16,'#514553','#e6b699','#593e3a','#291420','#a04a25'));
  path('M0 -10L-39 -10 -38 -4 1 -5Z','#140d1a');path('M-5 -9L-36 -9 -34 -6 -4 -6Z','#ff6729');
  line('M-33 -13L-33 14M-20 -13L-20 14',black,3);
  ink('M-51 -14L-40 -12 -40 13 -52 15Z','#832e18',black,3);
  c.save();c.translate(-51,0);c.scale(length/70,1);
  path('M2 -9L-27 -16 -17 -8 -61 -11 -34 -4 -78 1 -40 4 -59 12 -15 9 -24 16 1 11Z','#b9180d');
  path('M1 -8L-21 -9 -12 -6 -56 1 -31 3 -44 7 -18 6 -6 10 1 7Z','#ff6214');
  path('M0 -5L-14 -4 -34 2 -14 1 -20 5 -3 5Z','#ffdd38');
  path('M0 -3L-20 0 -1 3Z','#fffde9');c.restore();
  halo(c,-52,0,27,'#ff5423',.48);c.restore();
 }
 // Every design sits on the same nape. Layer jaws over the articulated
 // collar to keep the head joined when the spine pitches down in an attack.
 ink('M-72 -13L-14 -24 32 27 24 62 9 71 -34 50 -64 23Z',grad(-29,6,-46,54,mid,shade,black));
 if(dark){
  plate(-51,12,-128,16,24);plate(-57,-4,-161,-32,29);plate(-51,-25,-133,-67,27);
  // Double sickle horns and a battered crimson lining.
  ink('M20 -29Q52 -61 37 -107L4 -81 -5 -34Z',base);
  path('M34 -99L8 -65 35 -74Z','#b41c2c');line('M38 -102L43 -70 36 -54',lit);
  ink('M-26 -25L-77 -53 -109 -124 -47 -103 -15 -77 4 -45Z',alloy);
  path('M-35 -49L-72 -63 -100 -116 -49 -94 -25 -67Z',shade);
  path('M-34 -57L-60 -68 -91 -106 -52 -87Z',grad(-88,-106,-46,-59,'#ff4250','#801325','#160e1b'));
  line('M-105 -120L-64 -103 -53 -96 -46 -96 -32 -86',white,2);
  path('M-116 -72L-85 -49 -77 -35 -109 -54 -94 -52Z','#ea2148');
  path('M-151 -19L-119 -10 -114 -5Z','#eb2640');
 }else if(rap){
  plate(-60,-16,-120,-25,27);plate(-56,1,-111,20,17);
  // Backwards bill clears the loudspeaker built into the puffer.
  ink('M-57 -51Q-126 -64 -156 -40L-121 -31 -53 -29Z',grad(-99,-56,-104,-28,'#ffc360','#e46510','#793209'));
  path('M-150 -40Q-111 -48 -68 -43L-59 -28 -109 -31Z','#341b1c');
  line('M-150 -41Q-111 -50 -65 -46','#ffb638',3);
 }else if(hot){
  duct(-65,-10,.04,43,.84);duct(-34,-52,.74,31,.92);duct(-53,-32,.36,54);
  plate(-29,-53,-54,-114,21);plate(15,-44,15,-111,22);
 }else if(hero){
  // A swept winged helm with five graduated quills.
  plate(24,-21,66,-101,25);
  const quills=[[-151,-108,31],[-154,-70,24],[-147,-40,23],[-125,-14,18],[-108,6,15]];
  quills.forEach(([a,b,w],i)=>plate(-44,-46+i*12,a,b,w));
  path('M-137 -96L-59 -40 -95 -53Z M-142 -65L-58 -29 -80 -32Z',ice);
 }else{
  // Sailfish fan. Ribs terminate in cold phosphor points.
  ink('M-17 -56L-54 -127 -65 -93 -114 -118 -101 -82 -161 -84 -130 -52 -174 -37 -125 -15 -154 -6 -73 17 -35 -3Z',grad(-61,-88,-120,-5,'#1b8cc4','#093474','#031a49'));
  path('M-23 -50L-55 -117 -54 -66 -103 -110 -74 -63 -151 -80 -89 -41 -161 -38 -80 -15 -128 -8 -64 5Z','#0d5a94');
  const rays=[[-54,-125],[-114,-116],[-158,-82],[-171,-37],[-146,-6]];
  rays.forEach(([u,v],j)=>{
   line('M-29 -22L'+u+' '+v,'#061935',6);
   line('M-35 -26L'+u+' '+v,j%2?'#1177cb':'#42d3f9',3);
   dot(u,v,2.5,'#f3ffff');
  });
  line('M-54 -124L-65 -93 -112 -116 -101 -82 -158 -83 -130 -52 -170 -37 -126 -15','#57dbff',2);
  for(let j=0;j<6;j++)dot(-89-j*6,-52+j*2,1.4,'#89edff');
 }
 // Cranium and cheek plane.
 const cranium=hot?'M-81 -31L-48 -71 15 -74 46 -40 56 4 32 47 -8 61 -68 19Z':
   sea?'M-87 -21Q-36 -107 33 -49L70 -8 43 34 17 57 -71 26Z':
   'M-82 -25Q-64 -87 13 -68L40 -51 55 -4 32 45 13 58 -51 32Z';
 ink(cranium,grad(-34,-85,-5,46,lit,mid,base,shade,mid,shade));
 path('M-77 -25L-54 -48 -26 -55 -44 -12 -27 36 -64 20Z',shade);
 // Forward window separated by a beveled median divider.
 const glass=grad(-20,-53,9,16,'#042516','#0b4726','#88c919','#457c01','#284805','#7ab115');
 const lens=hero?'M-51 -43L-6 -41 31 -18 43 -49 49 -6 34 23 23 28 -35 4Z':
  rap?'M-46 -29L11 -26 45 -18 53 4 36 24 -3 15 -31 5Z':
  hot?'M-51 -40L-20 -52 17 -43 52 -22 54 2 34 18 -31 7Z':
  sea?'M-43 -28Q-17 -51 6 -45L44 -26 61 -4 30 16 -28 5Z':
  'M-47 -38L-20 -55 26 -35 45 -49 49 -13 32 21 -15 11Z';
 ink(lens,glass,black,7);
 c.save();c.clip(new Path2D(lens));
 path('M-57 -58L-35 -58 37 11 31 18Z M-28 -53L-19 -56 38 -4 34 0Z M0 -42L5 -41 42 -6 37 -7Z','#ddff6f78');
 for(let j=0;j<16;j++)line('M-60 '+(j*5-53)+'l130 17','#06190445',1);
 path('M-44 -39L-15 -12 -1 -10 23 2 31 24 10 24 -4 13 -39 2Z','#163104a8');
 path('M38 -35L49 -23 63 6 31 22Z','#012718af');
 c.restore();
 line(lens,hero?gold[3]:sea?'#3bd6ff':'#898e50',1.7);
 if(!hero&&!rap){
  path(hot?'M17 -43L29 -35 41 -12 41 14 30 21 31 0Z':'M14 -40L25 -32 34 -10 34 18 29 23 28 0Z',alloy,black,2);
 }
 // Snout, gum line, individual teeth. Mouth profile is different on each mask.
 if(hero){
  ink('M-49 -1L25 21 47 2 39 35 20 63 4 62 -42 37Z',grad(-21,-5,-10,52,'#1a543a','#092e2d','#010e16'));
  path('M-42 8L24 28 39 15 34 32 23 42 -29 28Z','#070e18');
  for(let i=0;i<5;i++){
   const x=-28+i*10,y=13+i*3;
   ink('M'+x+' '+y+'l9 3 -1 11 -6 2Z',ice,'#ae6a23',1.5);
  }
  ink('M-55 -8L25 19 49 -2 42 14 28 30 -40 8Z',brass,black,3);
  ink('M-41 17L-23 25 -17 40 8 51 23 44 33 37 22 62 10 66 -37 42Z',brass,black,3);
  line('M-30 43L8 60 23 51',gold[3],2);
 }else{
  const long=dark||sea;
  c.save();
  if(dark)c.transform(1.1,-.025,.03,1,1,0);
  if(rap)c.transform(.99,0,-.11,.88,1,4);
  if(hot)c.transform(1.04,0,0,1.06,-2,0);
  ink('M-54 -6L-18 9 28 17 53 8 56 19 42 42 22 62 1 61 -31 42 -47 20Z',
    grad(0,2,-17,59,lit,base,shade,mid,shade));
  path('M-46 5L-7 15 25 23 52 13 47 31 23 54 6 52 -26 35Z','#140611');
  path('M-33 11L24 20 47 16 28 36 -2 37Z',hot?'#d0420f':sea?'#0b406a':'#6f111e');
  path('M-42 11L-9 18 25 24 49 16 44 34 23 51 -2 45 -29 32Z',black);
  path('M-21 36L-6 39 8 46 25 43 44 32 38 45 22 54 6 53Z',sea?'#076491':hot?'#8e1b09':'#861628');
  // Lower teeth sit behind the upper row.
  for(let j=0;j<7;j++){
   const x=-24+10*j,y=42+8*Math.sin((j-1)*.69)-.43*Math.max(0,-x),v=j===1||j===5?17:11;
   path('M'+x+' '+y+'l5 -'+v+' 4 '+(v+2)+'Z',rap?gold[2]:hot?'#ff8b3d':sea?'#8acae7':'#ceafb2',black,1.6);
  }
  for(let j=0;j<8;j++){
   const x=-35+j*10,y=13+(j<6?j*1.8:10-(j-5)*3),v=j===1||j===6?(long?26:19):j===5?16:11+j%2*3;
   const tooth='M'+x+' '+y+'l10 '+(j<5?2:-1)+' -3 '+v+' -5 -'+Math.max(3,v-6)+'Z';
   path(tooth,rap?brass:hot?'#ffac48':sea?'#b7f6ff':'#ffe7d0',black,2);
   path('M'+(x+3)+' '+(y+2)+'l5 1 -2 '+(v-3)+'Z',rap?gold[3]:ice);
  }
  path('M-35 32L1 53 20 57 39 42 27 59 11 63 -10 56Z',alloy);
  line('M-30 34L-9 49 14 59 24 56',lit,2);
  c.restore();
 }
 if(dark){
  // Knife-profile black muzzle, red hinge, white eyeliner cut into black steel.
  ink('M-79 -14L-40 -33 -15 -12 -39 -18 -24 13 -39 9 -23 36 -55 25 -87 6 -54 6Z',alloy);
  line('M-74 -12L-43 -27 -27 -15M-77 8L-45 21 -39 20',white);
  path('M-71 -10L-41 -21 -46 0 -33 18 -52 8 -49 -11Z','#c11033');
  ink('M-56 -41L-27 -64 11 -57 33 -33 4 -42 -17 -44 -35 -31Z',alloy,black,3);
  path('M-43 -43L-28 -58 -19 -56 -33 -38Z','#de203a');
  ink('M22 12L37 2 62 -2 70 6 59 16 39 21Z',alloy,black,3);
  path('M45 5L60 0 67 5 61 11 56 7 48 12Z',black);
  dot(-58,-8,8,shade,black,2);dot(-58,-8,4,'#ee253b');dot(-59,-9,1.5,ice);
  line('M-48 23L-20 46 -4 55','#ed1032',3);
  line('M-81 -106L-61 -92 -57 -83 -48 -82 -42 -75M-36 -47L-28 -57 -23 -55','#ff4d5e',1.7);
  line('M-65 -67L-57 -72 -46 -68 -36 -56 M-57 13L-39 25 -29 42',black,2);
  line('M-9 -58L-20 -48 -26 -47 M-75 -91L-62 -94 M-80 -96L-70 -99',white,1.7);
  for(let j=0;j<3;j++)bolt(-67+j*14,8+j*8);
  for(let j=0;j<3;j++)line('M'+(-32+j*7)+' '+(-20+j*6)+'l6 -1 -2 6 7 -3',lit,1.5);
  path('M29 11L45 7 38 12 44 14 32 18Z',shade);
  path('M-50 -17L-39 -12 -45 -7Z',white);
  plate(-51,17,-92,34,13);
 }else if(rap){
  const orange=grad(-76,-94,-45,-26,'#ffc654','#f76f0f','#bb3710','#6c210b');
  // Backward cap with a checked side panel and a brass buckle.
  ink('M-84 -34Q-82 -89 -29 -94Q14 -100 36 -64L44 -29 15 -33 -21 -35 -57 -24Z',orange);
  path('M-77 -51Q-64 -89 -21 -89L-41 -82 -54 -66 -60 -45Z','#ffae35');
  path('M-43 -40Q-33 -83 -7 -90L-18 -79 -26 -66 -28 -43Z','#72261c');
  line('M-78 -58Q-63 -95 -16 -91M-27 -47Q-19 -89 0 -86','#ffdf84',2);
  ink('M-18 -31L-13 -58Q2 -79 21 -60L30 -27Z','#231622',black,3);
  path('M-12 -35L-6 -52 0 -57 14 -52 24 -34Z','#473842');
  ink('M-43 -43L16 -42 43 -34 45 -23 -7 -28 -39 -28Z','#332532',black,3);
  path('M-21 -39L-9 -39 -9 -29 -21 -30ZM-9 -39L2 -38 2 -31 -9 -30Z',brass,black,1);
  for(let i=0;i<3;i++)dot(8+i*8,-34+i*1.5,2,gold[3]);
  dot(-22,-94,5,'#ff821e',black,2);
  line('M-132 -50L-125 -51M-119 -52L-111 -53M-105 -53L-96 -53','#ffdf7b',1.7);
  path('M-38 21L-29 16 -36 28 -28 25 -33 35 -44 31Z','#e97f26');
  // Large vinyl earcup, concentric records & brushed chrome edges.
  ink('M-86 -12Q-99 -73 -38 -89L-23 -85Q-63 -61 -59 -11Z','#18141f');
  line('M-84 -22Q-94 -68 -35 -87',gold[3],3);
  // A three-digit woven patch, drawn on the cap in atlas coordinates.
  c.save();c.translate(-48,-57);c.rotate(-.17);c.scale(.81,.81);
  ink('M-5 -9L32 -9 33 8 -5 8Z','#35171b','#ffbd66',1.4);
  for(let j=0;j<3;j++){
   c.translate(j?10:0,0);path('M0 -6L3 -6 3 -1 5 -1 5 -6 8 -6 8 6 5 6 5 2 0 2Z',gold[4]);
  }
  c.restore();

  dot(-60,-3,36,'#161119',black,3);dot(-60,-3,31,brass);dot(-60,-3,26,'#141520');
  for(let j=0;j<4;j++)dot(-60,-3,24-j*4,'#272332',j%2?'#0c0d16':'#554552',1.8);
  path('M-82 -10L-71 -22 -60 -4Z M-48 17L-41 8 -58 -2Z','#fff8d366');
  dot(-60,-3,10,'#ff8210',black,2);dot(-60,-3,4,'#ffeca1',black,1.6);
  for(let j=0;j<6;j++)dot(-60+29*Math.cos(j*PI/3),-3+29*Math.sin(j*PI/3),1.7,gold[4]);
  line('M-41 -23L-2 -19 32 -17 51 -14','#19121d',7);
  line('M-36 -25L-3 -21 36 -19',gold[3],2);
 }else if(hot){
  // A bolted respirator. Three exposed orange intake valves on the cheek.
  ink('M-81 -22L-65 -55 -27 -57 -41 -32 -33 -12 -15 9 -8 34 -24 46 -55 22 -65 8Z',alloy);
  ink('M-69 -23L-59 -41 -48 -40 -40 -11 -20 9 -20 25 -34 21 -59 4Z','#1b1016',black,3);
  for(let j=0;j<3;j++){
   const x=-63+j*10,y=-16+j*10;
   path('M'+x+' '+y+'l4 -7 13 16 -3 7Z','#ff3f0c');line('M'+x+' '+y+'l11 13','#ffd54f',2);
  }
  ink('M-46 -60L-22 -77 10 -70 37 -53 37 -32 4 -45 -38 -43Z',alloy);
  path('M-38 -56L-21 -68 10 -63 26 -50 -6 -58 -29 -52Z',gem);
  line('M-27 -61L-18 -64 4 -60','#ffc64c');
  ink('M-18 36L12 53 31 52 49 30 48 50 27 70 5 68 -22 52Z',alloy,black,3);
  line('M-12 46L9 60 26 60 40 47','#ff510d',4);
  ink('M31 11L52 1 61 3 58 20 46 26 37 22Z',alloy,black,3);
  path('M46 12L57 7 54 17 46 20Z','#130e17');
  dot(-64,-35,15,'#3b2631',black,3);
  dot(-64,-35,12,'#101022','#998683',2);
  dot(-64,-35,8,'#ff430f','#76140b',1.5);dot(-64,-35,4,'#ffe07d');
  line('M-56 -11L-60 -1 M-45 -2L-50 9 M-34 7L-39 19',black,3.7);
  line('M-34 -49L-16 -52 -9 -49 21 -45 M-63 7L-44 23 -31 34',lit);
  for(let j=0;j<3;j++){
   const x=3+j*5,y=-58+j*.6;
   line('M'+x+' '+y+'l-2 5',black,1.8);
  }
  line('M46 13L54 11M46 17L52 15','#ff4c18',1.6);
  for(const [x,y] of [[-39,-51],[-68,-21],[-16,47],[15,61],[52,7]])bolt(x,y,3.2);
 }else if(hero){
  // The V and the paired metallic feathers carry through from the cape clasps.
  ink('M-63 -55L-29 -92 -8 -112 7 -77 34 -61 33 -24 -8 -52 -36 -58Z','#0a4d3b');
  ink('M-72 -77L-21 -62 23 -34 37 -82 57 -77 30 -10 11 -25 -42 -45Z',brass);
  path('M-67 -74L-20 -58 28 -25 50 -76 27 -17 8 -31 -36 -50Z',ice);
  path('M-32 -63L-5 -110 6 -72 -7 -52Z',brass,black,3);
  path('M-24 -66L-6 -92 -3 -70 -9 -60Z','#f4ffbe');
  ink('M-71 -34L-36 -9 -15 12 -21 36 -54 25 -69 9 -49 9 -74 -6 -61 -7Z',brass);
  path('M-64 -24L-35 -6 -20 13 -46 1Z',white);
  line('M-59 16L-36 21 -21 30',gold[1],4);
  path('M-49 -38L-17 -45 -20 -40 -36 -38Z M-44 13L-32 19 -29 23 -38 21Z',gold[3]);
  line('M-76 -59L-52 -53 -11 -40 16 -23 M-29 28L-21 35 M-20 40L8 55','#6d330c',2);
  for(let j=0;j<3;j++)line('M'+(-30+j*6)+' '+(-50+j*2)+'l1 -5',gold[1],1.6);
  path('M-15 -75L-4 -83 -1 -65 -11 -62Z','#3fc777',gold[1],1.7);
  line('M-6 -80L-9 -68','#d2ffd6',2);
  dot(-52,-1,10,'#eab73f',black,2);dot(-52,-1,6,'#124b34');dot(-55,-3,2.6,white);
 }else{
  // Porthole and deep-sea mandibles.
  ink('M-70 -33L-39 -61 -9 -68 25 -58 48 -35 24 -36 -8 -46 -40 -31 -53 -10Z',alloy);
  path('M-62 -37L-31 -57 -4 -62 35 -44 6 -51 -34 -45Z',gold[3]);
  ink('M-80 -22L-44 -19 -9 12 -28 12 -4 35 -22 32 2 55 -33 43 -60 14Z',alloy);
  for(let j=0;j<3;j++)path('M'+(-54+6*j)+' '+(-16+13*j)+'l29 14 -6 -7Z','#a0fffc');
  ink('M19 14L48 -9 75 -5 84 4 70 12 41 17Z',alloy,black,3);
  path('M43 6L63 -3 76 0 72 3 54 3Z',white);
  // Brass hatch with a cross-braced inner lamp.
  dot(-63,-16,23,brass,black,4);dot(-63,-16,16,shade,black,2);dot(-63,-16,11,'#00bbde');dot(-63,-16,7,'#92ffff');
  line('M-75 -26L-52 -6M-54 -26L-73 -5',base,3);
  for(let j=0;j<8;j++)dot(-63+19*Math.cos(j*PI/4),-16+19*Math.sin(j*PI/4),1.8,j%2?gold[4]:gold[1]);
  line('M-128 -74L-97 -54 -75 -31M-89 -96L-71 -65 -57 -54M-54 -105L-51 -84 -42 -67','#02adff',3.5);
  line('M-89 -15L-88 -29 -86 -37 -72 -53 -66 -63 -53 -70 -49 -79 -40 -81','#093058',3);
  for(let j=0;j<6;j++)dot(-94+j*11,-44-Math.sin(j*.52)*20,2.6,'#9affff');
  line('M-62 -41L-32 -54 -21 -52 -11 -55M-54 5L-43 18 -24 28M42 11L71 5',lit,2);
  path('M-10 50L11 62 29 60 50 44 32 64 6 72Z','#60e8f3',black,3);
 }
 // A continuous metal stalk. Its lamp, wire, and hinge are all part of the crest.
 const [u,v,tint]=beacons[id];
 const d=dark?'M5 -54Q55 -123 106 -69L122 -44 111 -9':
  rap?'M19 -55Q69 -74 92 -51Q113 -39 105 1':
  hot?'M20 -54L51 -88 92 -79 118 -48 115 -6':
  hero?'M13 -56Q64 -130 103 -65Q111 -47 104 -9':
  'M2 -57Q18 -91 60 -86Q124 -82 115 3';
 line(d,black,14);line(d,base,10);line(d,rap?'#f08812':lit,6);
 c.save();c.translate(-1,-2);line(d,white,1.9);c.restore();
 if(hot)for(const [x,y] of [[51,-88],[92,-79],[118,-48]]){dot(x,y,8,mid,black,3);dot(x,y,4,'#ff531c');dot(x-1,y-1,2,white)}
 if(rap)line(d,'#26101c',2);
 dot(rap?19:hot?20:hero?13:sea?2:5,rap?-55:hot?-54:hero?-56:sea?-57:-54,7,alloy,black,2);
 c.save();c.translate(u,v);
 if(dark){
  path('M-8 -6L4 -12 10 -5 5 9 -3 13 -9 6Z','#2e3a09',black,4);
  path('M-3 -5L5 -2 0 8 -6 4Z',tint);
 }else if(rap){
  c.rotate(.31);ink('M-5 -17L5 -17 7 -1 -6 -1Z',brass,black,2);
  dot(0,4,12,'#463242',black,3);
  line('M-6 -2L8 9 M0 -6L11 5 M-10 4L2 14 M0 14L10 4 M-10 4L-1 -6 M-6 10L6 -2','#f7c458',2);
 }else if(hot){
  ink('M-10 -7L0 -14 10 -7 12 6 0 16 -11 7Z','#c22412',black,3);
  path('M-4 -6L3 -7 7 4 0 10 -6 5Z','#ffdf3d');
 }else if(hero){
  ink('M0 -18L6 -6 17 -1 6 5 0 18 -5 6 -17 -1 -6 -6Z',brass,black,3);
  path('M0 -11L3 -3 9 0 3 2 0 10 -2 3 -8 0 -2 -3Z',ice);
 }else{
  ink('M-9 -13L9 -13 14 -4 9 12 0 19 -10 12 -14 -4Z',brass,black,3);
  path('M-8 -7L6 -7 8 0 1 11 -6 8Z','#28ffff',base,2);
  line('M-9 -6L9 -6 M-7 10L8 10 M0 -7L0 12',base,2.6);
 }
 dot(-1,-2,2.5,ice);c.restore();
 dot(0,0,7,'#780b15','#3b0c0e',1.5);dot(0,0,5.5,'#fb1730');dot(0,0,2.8,'#fff8d8');
 // Pixel clusters at the scale of the source sprite, with stable metal grain.
 // Use a few high-contrast seam marks to read even in the 84-px combat silhouette.
 for(let j=0;j<3;j++)line('M'+(-14+7*j)+' '+(-12+j*3)+'l2 6','#f4ff9455',1.45);
 const tx=c.getImageData(0,0,tile.width,tile.height),p=tx.data;
 for(let y=0;y<tile.height;y+=2)for(let x=0;x<tile.width;x+=2){
  const j=(x+y*tile.width)*4,s=tile.width*4;
  const lum=.88+.24*((x*814217^y*235993)>>>3&31)/31;
  for(let a=0;a<4;a++){
   const sum=p[j+a]+p[j+4+a]+p[j+s+a]+p[j+s+4+a],q=sum*(a===3?.25:.25*lum);
   const result=a===3?(q>216?255:q<34?0:q):q;
   p[j+a]=p[j+a+4]=p[j+a+s]=p[j+a+s+4]=result;
  }
 }
 c.putImageData(tx,0,0);
 return tile;
}
function paint(c,id,{im,r,k,w,h,anchor,time,still},art){
 if(!Object.hasOwn(eye,id)||!G.document?.createElement||!G.Path2D||!c.clip)return false;
 if(!eye[id][k])k=0;
 const [x,y]=eye[id][k],seam=seams[id][k],t=still?0:time||0;
 if(!entries.has(id))entries.set(id,forge(id));
 c.save();
 try{
  c.translate(-w*anchor,-h);c.scale(w/r[2],h/r[3]);
  c.save();c.translate(x,y);
  c.beginPath();c.moveTo(-600,-320);c.lineTo(-166,-320);
  c.lineTo(seam[0]-6,-280);
  for(let j=0;j<seam.length;j+=2)c.lineTo(seam[j],seam[j+1]);
  if(id==='ben-cang')c.lineTo(77,69);
  c.lineTo(159,id==='ben-cang'?71:43);c.lineTo(159,-320);c.lineTo(550,-320);
  c.lineTo(550,560);c.lineTo(-600,560);c.closePath();c.clip();
  c.translate(-x,-y);
  if(art){
   c.translate(0,r[3]);
   art.paint(c,{im,r,k,evo:true,w:r[2],h:r[3],anchor:0,time:t,still});
  }else c.drawImage(im,...r,0,0,r[2],r[3]);
  c.restore();
  c.translate(x,y);
  // Helmet follows the collar. Pitch into the swipe and look up in the air.
  const lean=[0,.046,.087,-.061][k]||0;
  c.translate(-19,41);c.rotate(lean+(still?0:.011*Math.sin(3*t)));c.translate(19,-41);
  c.drawImage(entries.get(id),-192,-146);
  const [u,v,tint]=beacons[id],beat=still?.5:.5+.5*Math.sin(t*4.5);
  halo(c,0,0,12+beat*8,'#ff1620',.85);
  halo(c,u,v,18+beat*13,tint,.54+beat*.21);
  if(id==='qua-tai')halo(c,-111,-51,24+beat*5,'#ff4014',.41+beat*.35);
  if(id==='ben-cang')halo(c,-63,-16,19,'#47eaff',.4+.25*beat);
 }finally{c.restore()}
 return true;
}
function portrait(c,id,im,r,art){
 if(!Object.hasOwn(eye,id))return false;
 const [x,y]=eye[id][0],w=c.canvas.width;
 c.save();c.scale(w/306,w/306);c.translate(166-x,146-y+r[3]);
 try{return paint(c,id,{im,r,k:0,w:r[2],h:r[3],anchor:0,time:.34,still:true},art)}
 finally{c.restore()}
}
G.Q444Heads=Object.freeze({paint,portrait});
})();

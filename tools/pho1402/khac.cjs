// QUẬN 444 · bản khắc cho bốn khu. Hệ tọa độ chung với v10-pho và v10-world.
// node khac.cjs DIR [drain forge pho market] → SVG nguồn để kết xuất, không chạy trong game.
const fs=require('node:fs'),{join}=require('node:path'),[out,...areas]=process.argv.slice(2);
const K='#151316',dk='#211c1c',Cu='#b9663f',sun='#f4b665',cream='#ffdf9c',moss='#8a9561',ink='#110f13',lime='#cdf37c',jade='#4d9272',iron='#3d4b43',none='none';
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const P=(d,f=none,s=K,w=4)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const L=(d,s=K,w=3)=>P(d,none,s,w);
const R=(x,y,w,h,f=dk,s=none,b=0,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+b+'"/>';
const E=(x,y,rx,ry,f,s=none,b=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+b+'"/>';
const C=(x,y,r,f,s=none,w=0)=>E(x,y,r,r,f,s,w);
const G=(s,x=0,y=0,k=1,a=0,opacity=1)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+k+')" opacity="'+opacity+'">'+s+'</g>';
const M=(s,x,y,k=1,a=0)=>G(s,x,y,(-k)+' '+k,a);
const alpha=(s,a)=>'<g opacity="'+a+'">'+s+'</g>';
const url=a=>'url(#'+a+')',glow=(x,y,rx,ry=rx,tone='halo',a=.5)=>alpha(E(x,y,rx,ry,url(tone)),a);
const H=url('cut'),F=url('wood'),I=url('iron'),A=url('brass'),T=url('teal');
const ramp=(id,steps,xy='x2="0%" y2="100%"')=>'<linearGradient id="'+id+'" '+xy+'>'+steps.map((v,i)=>'<stop offset="'+i/(steps.length-1)+'" stop-color="'+v+'"/>').join('')+'</linearGradient>';
const pat=(id,w,h,d)=>'<pattern id="'+id+'" width="'+w+'" height="'+h+'" patternUnits="userSpaceOnUse">'+d+'</pattern>';
const wafer=pat('cut',14,17,L('M-2 5L4 -2 M-2 14L11 -2 M-2 20L16 -2 M3 19L16 3 M10 19L16 12',ink,1.2));
const marks=pat('wood',102,26,L('M0 7L21 6 34 9 64 8 68 6 102 7 M4 19Q40 16 71 20H91 M20 13L51 14 68 12 M74 4H91 M0 24H31 M71 24H102',ink,1.3)+L('M27 3L53 4 M70 10L87 9 M2 15L13 14',sun,1));
const wall=pat('brick',166,68,R(0,0,166,68,'#2a2524')+[[2,2,78],[84,2,80],[-42,36,83],[45,36,73],[122,36,85]].map(([x,y,w],j)=>G(
 P('M0 3L4 0H'+(w-4)+'L'+w+' 5v21l-4 4H3L0 27Z',['#604034','#53372e','#604034','#5c4537','#604034'][j],dk,2)+
 L('M2 11V4l4 -2h'+(w-17),'#956147',1.6)+L('M'+(w-2)+' 7v18l-3 3H9','#3a2924',3)+P('M2 25l17 -22h14L11 26Z',H,none),x,y)).join(''));
function defs(){
 let d=wafer+marks+wall;
 for(const [id,a] of Object.entries({iron:['#776143','#514738','#292828','#18191b'],teal:['#40544d','#203431','#162322','#0d1318'],brass:['#f0b668','#ad6a3c','#81402a','#4d2a25'],dark:['#11171a','#34433a','#202a27','#101318'],dusk:['#4c2625','#b34f2f','#e69a4d','#826343'],glass:['#ad562e','#ed9644','#ffe18a'],tiles:['#9f4930','#632c24','#341f1b'],water:['#57ad83','#164b44','#172728','#111619'],fire:['#561e21','#d74123','#f68229','#ffd05c'],road:['#262220','#41392a','#232322','#171718'],tank:['#172524','#586351','#425448','#273934','#141c1e']}))d+=ramp(id,a,id==='tank'?'x2="100%" y2="0%"':undefined);
 for(const [id,c] of Object.entries({halo:'#ff9c32',mist:'#81f59a',flare:'#ff4522',darken:'#110d13'}))d+='<radialGradient id="'+id+'"><stop stop-color="'+c+'"/><stop offset=".55" stop-color="'+c+'" stop-opacity=".38"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>';
 return '<defs>'+d+'</defs>'
}
const bolt=(x,y,r=5)=>C(x,y,r,'#9a6845',K,1.8)+E(x-1,y-r*.34,r*.6,r*.3,cream);
const ridge=(x,y,w,h,f=I)=>R(x,y,w,h,f,K,3,2)+L('M'+(x+4)+' '+(y+3)+'h'+(w-9),'#c18a58',1.5);
const hatch=(x,y,w,h,a=.52)=>alpha(R(x,y,w,h,H),a);
function cable(x,y,u,v,d,w=4){
 const s='M'+x+' '+y+'Q'+(u+x)/2+' '+((v+y)/2+d)+' '+u+' '+v;
 return L(s,ink,w+2)+L(s,'#574135',w*.45)
}
function tube(d,w=29,green=false){
 const a=green?['#1b2725','#4a6657','#7e946d','#b3b075']:['#391c1d','#85432d','#ba5c34','#df9050'];
 return L(d,ink,w+8)+L(d,a[0],w+1)+G(L(d,a[1],w*.75),-1,-w*.105)+G(L(d,a[2],w*.38),-1.5,-w*.19)+G(L(d,a[3],1.8),-1.5,-w*.26)
}
const cuff=(x,y,k=1,a=0)=>G(ridge(-10,-25,20,50,A)+R(-7,-18,14,36,H)+bolt(0,-14,3)+bolt(0,12,3),x,y,k,a);
function wheel(x,y,r,red=false){
 const tone=red?'#9f3928':'#b27843';
 return G(C(0,0,53,'#241a19',K,4)+C(0,0,44,'#101619',tone,6)+seq(8,i=>G(P('M-4 2L-3 -43H4L6 1',tone,K,2)+L('M0 -14L-1 -40',sun,1.8)+bolt(0,-48,2.7),0,0,1,i*45+15))+
 C(0,0,16,A,K,4)+C(0,0,7,'#452c24',K,2)+L('M-49 0A49 49 0 0 1 45 -20',sun,2),x,y,r/53)
}
function gear(x,y,r,angle=0){
 return G(seq(16,j=>G(P('M-8 -69L-6 -84L8 -84L10 -70',I,K,3),0,0,1,j*22.5))+C(0,0,69,A,K,5)+C(0,0,57,'#362622',dk,3)+wheel(0,0,56),x,y,r/84,angle)
}
function lantern(x,y,k=1,green=false){
 let col=green?'#91d76e':'#f5903c',light=green?'#e1ffc0':'#ffed96';
 return G(glow(0,2,102,120,green?'mist':'halo',.43)+L('M0 -29V-55',K,5)+P('M-23 -20L-16 -32H16L23 -20 17 24 11 31H-11L-17 24Z',A,ink,4)+
 P('M-18 -17H18L12 22H-12Z',col,K,2)+P('M-11 -14H9L6 18H-8Z',light,none)+
 L('M-9 -20L-7 23 M10 -19L8 23 M-20 -10H20 M-15 15H16',K,2.5)+ridge(-24,-25,48,7)+ridge(-17,21,34,6)+bolt(0,32,4)+glow(0,0,41,52,green?'mist':'halo',.22),x,y,k)
}
function drape(x,y,n,k=1){
 return G(L('M0 0v'+n,'#201a1b',2)+seq(Math.ceil(n/28),i=>G(R(-5,0,11,18,'none',K,6,5)+L('M-6 11V5Q-5 -1 3 1','#98734b',1.7)+L('M0 14v16',K,6)+L('M-1 16v11','#956444',1.7),0,28*i,1,i%2?-3:3)),x,y,k)
}
function post(x,y,h,w=22){
 return G(R(-w/2,-h,w,h,I,K,4)+R(-w*.35,-h+2,4,h-6,'#aa6542')+hatch(0,-h,w*.5,h)+[0,17,h-33,h-16].map(z=>ridge(-w*.77,z-h,w*1.54,10)).join(''),x,y)
}
function floorLine(y,lights){
 let d=R(0,y,1600,930-y,url('road'));
 let h=y;for(const [i,t] of [20,29,36,49,65,88,107].entries()){
  d+=L('M-5 '+h+'H1605',ink,4);
  for(let j=-1;j<15;j++){
   const x=(j+(i%2?.22:.81))*(144+12*i),w=143+12*i;
   d+=G(L('M0 0L'+((x-800)*.04)+' '+t,K,4)+L('M6 5H'+(w*.47),'#836548',2)+alpha(P('M3 8l42 1 18 4 20 -2 14 4 -92 -1Z',F,none),.54),x,h)
  }h+=t
 }
 for(const [x,w,col] of lights){
  d+=glow(x,y+50,w*1.35,240,col,.18)+seq(19,j=>G(R(-w*.5,0,w*(.92+.38*Math.cos(j*5)),j%3+1,col==='mist'?jade:col==='flare'?'#ed6630':sun),x+14*Math.sin(j*4.5),y+14+j*9,1,0,.38-j*.018));
 }
 return d+R(0,y-8,1600,17,ink)+seq(16,j=>G(ridge(1,0,98,14)+L('M8 5h53','#d3a56b',1.8),j*100,y-7));
}
const sky=fs.existsSync(join(__dirname,'chan-troi.webp'))?require('node:child_process').execFileSync('magick',[join(__dirname,'chan-troi.webp'),'png:-'],{maxBuffer:10000000}).toString('base64'):null;
function distance(y=0){
 return R(0,0,1600,620,url('dusk'))+(sky?'<image width="1600" height="640" y="'+y+'" preserveAspectRatio="xMidYMid slice" xlink:href="data:image/png;base64,'+sky+'"/>':'')
}
function gauge(x,y,k,a){
 return G(C(0,0,91,I,ink,7)+C(0,0,79,A,K,3)+C(0,0,68,'#cb9f66',K,7)+C(0,0,55,'#e8c180','#725038',2)+L('M39 -43Q55 -24 58 1','#a92e20',11)+
  seq(25,j=>G(L('M0 -61v'+(j%4===0?16:9),dk,j%4===0?4:2),0,0,1,j*10-120))+
  G(P('M-6 20L0 -58 6 20Z','#aa2c1d',K,2),0,0,1,a)+C(0,0,9,A,K,3)+
  L('M-25 31H25M-14 38H15',dk,3)+seq(8,j=>G(bolt(0,-80,5),0,0,1,22+j*45))+
  L('M-82 -24A86 86 0 0 1 47 -72',sun,3)+alpha(P('M-62 -5Q-50 -70 20 -61L-13 -34Z',cream,none),.38),x,y,k,-5)
}
// Bến Cửa Mang. Cửa xả như vòm miệng cá, nước qua ba mang đồng.
function drain(){
 let d=R(0,0,1600,625,T)+alpha(R(0,0,1600,620,url('brick')),.34)+hatch(0,0,1600,582,.47);
 const l=R(-8,0,93,580,url('tank'),ink,7)+[31,153,444,523].map(y=>ridge(-16,y,118,23)+bolt(60,y+10)).join('')+
  R(169,0,93,552,K,dk,8)+seq(14,i=>G(P('M0 0H81L73 16H-4Z',I,K,3)+L('M2 1H80',moss,2),177,93+i*29))+
  tube('M103 -28V181Q103 221 138 221H274Q345 221 345 280V485Q345 517 376 517H527',50,true)+
  [[103,103,90],[103,151,90],[171,221,0],[249,221,0],[345,392,90],[345,474,90],[437,517,0]].map(([x,y,a])=>cuff(x,y,1.57,a)).join('')+
  tube('M131 583V349Q131 313 171 313H432Q474 313 474 270V88',29)+cuff(176,313)+cuff(420,313)+cuff(131,395,1,90)+
  tube('M501 -16V71Q501 132 441 132H373Q319 132 319 80V-30',33)+cuff(416,132,1.1)+
  G(P('M-32 259L0 0 32 0 64 259Z',I,ink,6)+hatch(1,17,31,205)+ridge(-24,128,81,23)+ridge(-37,234,103,31)+bolt(12,142),332,291);
 d+=l+M(l,1600,0)+gear(325,331,96)+wheel(325,331,61,true)+
 tube('M-48 56H182Q273 56 273 123Q273 166 325 166H536Q578 166 604 108L652 -12',41)+
 tube('M933 -27V50Q933 112 1000 112H1454Q1496 112 1496 58V-9',44)+
 [[118,56],[198,56],[409,166],[508,166],[1086,112],[1245,112],[1402,112],[1496,20,90]].map(([x,y,a])=>cuff(x,y,1.4,a)).join('')+
 cable(0,-20,709,-24,222,6)+cable(933,-16,1648,-35,319,5)+cable(964,-25,1541,12,231,2);
 let a=R(-273,-200,546,326,ink,ink,8,112)+E(0,-14,300,276,T,ink,8)+glow(0,-80,230,243,'mist',.35);
 const arc='M-297 146V0A297 297 0 0 1 297 0V146';
 a+=seq(13,j=>{
  let x=(j-6)*42,y=-Math.sqrt(274**2-x*x);
  return R(x-10,y,19,155-y,url('tank'),ink,5,6)+L('M'+(x-4)+' '+(y+51)+'V126','#a0a26b',2)+ridge(x-15,53-(j%3)*19,30,15);
 })+L(arc,ink,91)+L(arc,I,80)+L(arc,'#a17c4e',65)+L(arc,'#60442f',59)+L(arc,H,53);
 const tooth=P('M-29 -325L-24 -270 -4 -230 14 -265 31 -324Z',A,K,5)+P('M-24 -319L-20 -272 -4 -238 -10 -293Z',sun,none)+bolt(0,-299,7);
 a+=seq(15,j=>G(tooth,0,0,j===7?'1 1.04':1,j*12-84))+
  P('M-113 -305L-60 -347 -43 -395 0 -361 42 -399 58 -349 111 -309 43 -273H-54Z',I,K,6)+wheel(0,-325,51,true);
 let gill=seq(3,i=>G(P('M3 -173Q-103 -143 -90 -8Q-76 63 -25 103Q-53 15 -33 -44L22 -107Z',I,K,7)+
  P('M-5 -158Q-130 -98 -40 72Q-95 -68 -4 -112Z','#71704b',none)+L('M-4 -158Q-119 -110 -56 34',sun,3)+
  P('M-7 -114Q-62 -38 -23 95L-41 47Q-89 -75 -7 -114Z',H,none)+bolt(-52,-83,7),-425+i*59,15-i*32,1-i*.03,5-i*4));
 a+=gill+M(gill,0,0)+R(-288,92,576,63,url('water'),ink,4)+glow(0,87,361,112,'mist',.56);
 const wave=P('M0 35Q21 38 49 18Q69 3 111 21Q75 -7 80 -37Q121 12 155 -13Q210 -54 183 -79Q247 -36 214 13Q237 -10 257 -5Q219 19 216 37Z','#589e76',ink,4)+
  P('M52 27Q80 17 129 31L98 1Q162 34 203 -48Q193 13 158 28Q170 36 207 8L196 37Z','#b0d791',none)+
  L('M66 43H189 M197 -63Q200 -41 177 -23 M241 34H273 M13 37H55',lime,3)+P('M82 -42Q46 -60 60 -78Q81 -76 82 -42Z',jade,K,3);
 a+=G(wave,-187,72)+M(wave,244,91,.62)+seq(12,i=>E(-220+(i*83)%433,26+42*Math.cos(i),i%3+2.5,i%4+4,jade,K,1.6))+P("M-258 113Q-216 91 -180 105Q-121 82 -74 104Q-10 121 49 93Q139 66 184 109L248 119H-256Z",jade,none)+L("M-170 110Q-125 87 -60 108 M14 111Q99 71 139 99 M153 103L181 113",lime,4)+seq(6,i=>L('M'+(i*64-219)+' '+(125+6*Math.sin(i*2))+'l26 1 9 -4h34',jade,3));
 d+=G(a,800,397)+wheel(318,305,84,true)+gauge(1271,296,.88,56)+lantern(207,178,1.08,true)+lantern(1393,178,1.08,true)+lantern(499,276,.83)+lantern(1101,276,.83)+
  drape(75,-5,623)+drape(1519,-10,706,.86)+
  seq(5,i=>G(R(0,0,320,50,dk,ink,4)+seq(15,j=>L('M'+(12+j*21)+' 0v40',iron,8))+ridge(0,-2,321,11)+ridge(0,40,321,13),320*i,518))+
  floorLine(566,[[190,107,'mist'],[482,75,'halo'],[804,374,'mist'],[1110,71,'halo'],[1402,106,'mist']]);
 return d;
}
function flames(x,y,k){
 return G(P('M0 0C-55 -46 15 -83 -9 -124Q27 -112 23 -78C40 -132 90 -115 57 -190Q146 -134 104 -68Q123 -98 137 -91Q115 -66 135 -46L126 0Z','#e64b20','#7d261d',3)+
  P('M6 0Q-13 -28 6 -80Q1 -51 36 -43Q22 -69 78 -128Q67 -101 92 -66Q111 -30 87 -19Q108 -44 120 -41L117 0Z','#ffac35',none)+
  P('M22 0Q9 -26 34 -31L48 -14Q68 -61 62 -81Q105 -51 70 0Z','#ffe79c',none),x,y,k)
}
function forge(){
 let d=R(0,0,1600,660,url('brick'))+hatch(0,0,1600,630,.44)+R(0,0,1600,198,T)+ridge(0,144,1600,29)+
 seq(12,i=>G(P('M0 -37H25L144 125H116Z',I,K,5)+bolt(31,20)+bolt(109,110)+ridge(0,119,144,13),i*140,25))+
  tube('M342 622V134Q342 75 397 75H609Q660 75 660 -10',53)+tube('M730 -40V132H1000Q1042 132 1042 82V-31',41,true)+
  [437,580].map(x=>cuff(x,75,1.72)).join('')+cuff(944,132,1.4)+
  cable(453,-36,1156,-25,301,8)+gear(1160,219,181)+gear(1361,108,76)+gear(573,182,111);
 const tank=R(-147,-311,294,353,url('tank'),ink,8,28)+P('M-146 -305Q-156 -427 0 -453Q152 -440 147 -305Z',url('tank'),K,7)+
  P('M-132 -344Q-112 -405 -24 -424Q-82 -390 -84 -356Z',moss,none)+alpha(P('M27 -433Q158 -413 142 -291V0H30Z',H,none),.56)+
  L('M-119 -320V-36 M73 -306V-8',K,3)+[-330,-306,-81,-38].map((v,i)=>ridge(-155,v,310,i%2?18:24,i%2?I:A)+seq(9,j=>bolt(-125+j*31,v+10,4))).join('')+
  tube('M-12 -588V-450',73)+cuff(-11,-468,2.32,90)+gauge(-18,-209,.81,-31)+R(81,-279,37,167,A,ink,6,18)+R(90,-264,18,136,url('fire'),K,3,11)+seq(5,j=>L('M90 '+(-244+j*21)+'h12',K,3));
 d+=G(tank,280,610)+G(tank,1424,623,.96)+tube('M-65 432H69Q114 432 114 486V646',37)+wheel(114,457,45,true)+
 tube('M364 649V520Q364 463 418 463H579V314Q579 219 664 219',31)+cuff(462,463)+wheel(520,460,49,true);
 let jaw=R(-180,-164,360,293,url('fire'),K,8,37)+E(0,-107,168,132,'#78251a')+glow(0,-69,330,295,'halo',.66)+
  flames(-164,96,.96)+flames(94,105,.73)+flames(-55,92,1.38)+flames(-114,90,.71)+flames(20,95,.95);
 const face=P('M-332 101L-316 -84 -256 -159 -263 -254 -212 -222 -175 -316 -96 -241 -19 -279 0 -161Q-157 -151 -189 -24L-201 126Z',I,K,9)+
  P('M-310 -60L-270 -83 -234 -123 -246 -176 -133 -213 -170 -285 -201 -195 -251 -235 -246 -148Z',A,K,4)+
  P('M-289 97L-274 -42 -230 -97 -228 108Z',H,K,3)+L('M-301 102L-280 -72 -197 -155','#805d40',4)+
  P('M-182 -179Q-266 -215 -327 -320Q-315 -182 -201 -136Z',A,ink,6)+L('M-312 -278Q-289 -210 -196 -177',sun,3)+
  P('M-235 -146L-141 -132 -205 -104Z','#ff9c30',ink,5)+P('M-217 -138L-173 -131 -203 -119Z',cream,none)+
  P("M-195 -91Q-67 -180 0 -161L0 -104Q-89 -108 -192 -43Z",A,ink,5)+seq(3,i=>G(P('M-27 -3H26L1 73Z',A,ink,5)+P('M-12 5L-1 68 14 6Z','#f1923d',none),-166+i*66,-72-i*20,1,i*9-26))+
  seq(4,i=>bolt(-263+i*3,68-i*34));
 jaw+=face+M(face,0,0)+gear(0,-239,101)+wheel(0,-239,53,true)+glow(0,47,355,190,'flare',.28)+
  seq(9,j=>G(P('M-6 83V3L0 -12 8 3V83Z',I,K,4)+L('M-5 3V71',Cu,2),-163+j*41,32+Math.sin(j*.79)*-9))+
  ridge(-218,88,436,22,A)+ridge(-266,109,532,30)+seq(12,j=>bolt(-220+40*j,124));
 d+=G(jaw,843,474)+post(1524,627,709,42)+post(79,622,646,46)+
  drape(454,-5,225,1.21)+drape(532,-2,222,1.21)+
  G(wheel(0,0,45)+P('M-21 -48H22L13 50H-11Z',A,K,5)+bolt(0,0,9)+L('M2 52C-53 61 -17 126 17 99L29 79',ink,19)+L('M2 52C-53 61 -17 126 17 99L29 79','#765335',10)+L('M1 52Q-29 65 -17 86',sun,3),493,256,1,6)+
  drape(1276,-11,363)+lantern(1277,380,1.12)+lantern(129,217,1.3)+
  floorLine(620,[[108,112,'halo'],[361,64,'flare'],[845,366,'flare'],[766,124,'halo'],[1260,106,'halo']]);
 return d;
}
// Khu dân cư. Mái tôn cắt xiên, cửa chớp, đồng hồ điện và quần áo phơi.
function zinc(x,y,w,h,green=false,lean=0){
 const a=green?'#626445':'#92412c',b=green?'#998852':'#c36a3c',n=Math.floor(w/20),s=w/n;
 return G(P('M0 0L'+w+' -6l29 '+h+' -'+(w+52)+' 14Z',a,K,5)+
  seq(n,j=>{let u=j*s,v=-22+(w+48)*j/n,top=-6*j/n,end=h+8-j*14/n+(j%3);
   let t='M'+u+' '+top+'L'+v+' '+end;
   return P(t+'l'+(s*.65)+' 1L'+(u+s*.58)+' '+top+'Z',j%3===2?H:b,dk,2.2)+L(t,K,3)+L('M'+(u+5)+' '+(top+6)+'L'+(v+4)+' '+(end-6),j%4===1?sun:a,2)
  })+L('M-23 '+(h+9)+'l'+(w+52)+' -14',ink,6)+L('M2 0l'+w+' -6',K,6)+L('M3 4l'+(w-4)+' -6',sun,2),x,y,1,lean)
}
function glass(x,y,w,h,on=true){
 const f=on?url('glass'):url('tank');
 return G(R(-7,-8,w+14,h+17,A,K,3)+R(0,0,w,h,dk,K,2)+
  seq(3,i=>G(R(4,3,w/3-7,h-6,f,K,1)+hatch(3,3,w/3-6,h*.33,.48)+P('M6 4h'+(w/3-11)+'l-'+(w/3-12)+' '+(h*.45)+'Z',H,none),i*w/3))+
  ridge(-3,h*.4,w+6,7)+ridge(-12,h+4,w+24,11)+
  (on?glow(w*.5,h*.5,w*1.1,h*1.15,'halo',.3):''),x,y)
}
function shutter(x,y,w,h,tint){
 let n=Math.floor(h/14);
 return G(R(-6,-6,w+12,h+14,tint,K,5)+R(0,0,w,h,ink,K,2)+
 seq(n,i=>G(P('M4 0H'+(w-4)+'l3 12H2Z',tint,K,2)+L('M5 1h'+(w-11),i%4?moss:sun,1.5),0,i*h/n))+bolt(-3,13,2.5)+bolt(-3,h-14,2.5),x,y)
}
function ac(x,y){
 return G(R(0,0,122,69,'#7c7055',K,5,6)+ridge(-6,-6,131,12)+C(33,35,25,dk,K,3)+
  seq(6,j=>G(P('M0 -3Q-24 -13 -8 -22L1 -21Z',iron,K,1),33,35,1,60*j))+C(33,35,7,I,ink,3)+
  seq(8,i=>L('M'+(14+i*5.5)+' 18v34','#988565',1.7))+seq(7,i=>L('M72 '+(14+i*6)+'h39',K,3))+
  L('M83 70L108 92H138',ink,6)+bolt(112,59,3),x,y)
}
function house(x,y,w,h,tint,lights,k=1,a=0){
 const floor=h-222,n=Math.floor(w/37);
 let d=R(0,0,w,h,tint,K,7)+alpha(R(0,0,w,h,F),.58)+
  seq(Math.floor(h/27),j=>L('M3 '+(24+j*27)+'h'+(w-5),K,1.7))+
  R(13,h-204,w-26,210,ink,K,4)+R(21,h-193,w-42,203,T)+hatch(22,h-192,w-44,161)+
  glass(42,h-159,w*.4,108,lights)+shutter(w*.59,h-171,w*.30,165,iron)+
  glass(w*.28,85,w*.44,91,!lights)+shutter(w*.075,78,w*.153,110,tint)+shutter(w*.77,78,w*.16,110,tint)+
  (floor>321?glass(w*.38,floor-111,w*.45,82,true)+ac(18,floor-112):ac(20,192))+
  post(7,h,h,21)+post(w-8,h,h,21)+G(alpha(R(-17,-116,w+34,110,dk),.32)+
   seq(n+1,j=>G(L('M0 0V-96',ink,7)+L('M1 -91V-6','#997348',2)+P('M0 -68L9 -47 0 -23 -10 -47Z',I,K,2)+bolt(0,-46,3),j*w/n))+
   ridge(-19,-104,w+38,13)+ridge(-17,-12,w+34,16)+P('M4 6H82L4 75Z M'+(w-5)+' 6h-81l81 71Z',I,K,5),0,floor)+
  zinc(6,floor-6,w-14,49,lights,1)+zinc(-6,-22,w+5,66,!lights,-1);
 return G(d,x,y,k,a)
}
function mast(x,y){
 return G(post(0,600-y,583-y,24)+[49,124].map(z=>G(ridge(-76,0,152,14)+seq(5,j=>G(R(-6,-23,12,23,I,K,3)+ridge(-10,-15,20,8,A),j*31-62)),0,z)).join('')+
  L('M-65 66L0 127 68 66',ink,9)+L('M-63 65L0 125 67 65',Cu,3)+R(-12,234,54,76,I,K,5)+wheel(16,263,19)+hatch(-8,281,45,25),x,y)
}
function shell(x,y,k){
 return G(drape(-52,-145,84)+drape(52,-145,84)+
 P('M-100 -14Q-78 -107 18 -90Q82 -83 94 -23L80 39 124 87 15 69Q-35 100 -87 47Z',dk,ink,7)+
 P('M-78 27Q-86 -35 -34 -62Q15 -85 53 -43Q84 -7 56 35Q37 65 -1 52Q-30 44 -19 16Q-13 2 6 6Q23 11 15 26Q16 15 6 17Q-9 21 4 34Q33 44 44 12C61 -27 9 -60 -27 -33Q-59 -10 -40 28Q-19 73 39 51L98 74L16 68Q-50 81 -78 27Z','#d3a263',K,2)+
 L('M-62 -30L-41 -19 M-31 -61L-21 -40M6 -63L4 -44M38 -52L24 -35 M61 -28L43 -15 M66 3L49 0 M54 30L39 21 M-69 36L-46 24 M-53 54L-34 43',K,4)+
 L('M-75 5C-74 -85 58 -98 67 -16',cream,2.3)+
 bolt(-61,-56)+bolt(61,-56)+P('M-90 -11L-117 -24 -94 8 -128 4 -86 33Z',A,ink,4)+E(-48,45,9,5,lime,dk,2),x,y,k,-6)
}
function laundry(x,y,w){
 return G(cable(0,1,w,2,117)+seq(6,i=>{
  const t=.12+.15*i,v=1+t*(1-t)*234,col=['#b49b6c','#526553','#9f402d','#988563','#4d5550','#b25a38'][i];
  const cloth=i%3!==2?'M-24 1L-11 0Q0 15 11 0H23L43 20 27 31 20 24 26 82 -24 80 -20 23 -29 31 -43 21Z':'M-25 0H29L34 102 11 108 3 48 -5 108 -28 103Z';
  return G(P(cloth,col,ink,3)+L('M-13 24L-17 68M11 11L15 44',dk,2)+hatch(-15,10,32,23,.48)+L('M-16 -5V7M16 -5V7',K,4),w*t,v,.85,Math.atan((117*2-468*t)/w)*57.3)
 }),x,y)
}
function pho(){
 let d=distance(-142)+house(-23,165,318,498,'#604334',true,.85,-2)+house(614,347,293,482,'#4b392f',false,.66,1)+
 house(833,321,298,567,'#594130',true,.62,-1)+
 cable(-10,50,910,170,162)+cable(74,56,1361,14,179,6)+cable(75,24,1470,12,320,3)+
 house(1152,46,351,634,'#454e3e',true,1,-2.1)+house(1375,168,323,530,'#75442d',false,1,2)+
 house(-46,56,356,634,'#654635',false,1,1.1)+house(489,96,294,567,'#435443',false,1,-2.5)+
 house(214,172,329,493,'#633933',true,1,2.8)+house(971,147,290,518,'#5c3a29',false,1,1.1)+
  mast(81,6)+mast(1335,21)+cable(-8,20,100,34,17,6)+cable(115,42,1335,56,230,5)+cable(105,47,1342,56,193,3)+
  cable(1333,59,1673,-24,120,4)+cable(1304,68,1661,22,82,3)+
  laundry(510,206,523)+
  G(ridge(-105,-12,226,17)+P('M-100 -7V67L5 0H-19L-80 36V0Z',I,K,4)+bolt(-86,17),344,254)+
  shell(354,379,.96)+
  tube('M-41 526H136Q167 526 167 483V381Q167 341 128 341H83',17,true)+
  drape(629,378,62)+lantern(629,490,.96)+drape(981,379,64)+lantern(981,495,.91)+
  pot(1167,439,.74,Cu)+pot(675,434,.64,iron)+drape(1270,169,55)+lantern(1270,283,1.09,true)+drape(72,251,52)+lantern(72,364,1.18)+floorLine(619,[[74,76,'halo'],[367,130,'halo'],[638,92,'halo'],[975,88,'halo'],[1307,119,'mist']]);
 return d
}
function pot(x,y,k,tint){
 return G(seq(8,i=>G(P('M0 -26Q-19 -81 31 -107Q19 -93 20 -71Q18 -49 0 -26Z',i%2?'#6a7e42':'#3d563a',K,3)+L('M2 -37Q2 -66 21 -96',moss,2),0,-1,1-i%3*.13,-62+i*15))+
 P('M-43 -52H43L29 0H-33Z',tint,ink,4)+hatch(-25,-50,55,42)+ridge(-48,-56,96,15,A)+L('M-29 -36L-23 -8',sun,3),x,y,k)
}
function jar(x,y,k,green){
 return G(P('M-20 -89V-67Q-57 -53 -34 -4Q0 5 34 -4Q57 -53 20 -67V-89Z',green?url('tank'):A,K,5)+
 P('M-25 -63Q-2 -84 31 -61L42 -32Q20 -58 -25 -43Z',H,none)+L('M-35 -24Q-39 -51 -17 -56',sun,3)+
 ridge(-25,-87,50,14)+L('M-35 -41Q0 -32 35 -41M-31 -18Q0 -12 31 -18',dk,3)+P('M-7 -39L8 -27 -7 -16 -14 -26Z',sun,K,2),x,y,k)
}
function sail(x,y,w,rev){
 const a=rev?'#8b8c55':'#aa4128',b=rev?'#434f36':'#5e251f';
 let d=R(1,-40,w,61,K)+ridge(-2,-42,w+4,16);
 const n=9,Lw=w/n;
 for(let j=0;j<n;j++){
  const X=i=>i*Lw,Y=i=>-25+Math.sin(i*Math.PI/n)*41,Z=i=>X(i)-29+59*i/n,B=i=>Y(i)+82+Math.sin(i*4)*4;
  let u=X(j),v=Y(j),p=Z(j),q=B(j);
  const path='M'+u+' '+v+'L'+X(j+1)+' '+Y(j+1)+' '+Z(j+1)+' '+B(j+1)+' '+p+' '+q+'Z';
  d+=P(path,j%2===0?a:'#c79159',ink,3)+alpha(P(path,F,none),.43)+
   P('M'+(u+5)+' '+(v+2)+'L'+(p+3)+' '+(q-3)+' '+(u+17)+' '+(v+1)+'Z',j%2?'#835537':b,none)+
   L('M'+(u+23)+' '+(v+7)+'L'+(p+16)+' '+(q-11),j%2?cream:'#d78c55',1.8)+
   P('M'+p+' '+q+'L'+Z(j+1)+' '+B(j+1)+'q3 37 -17 34l-7 6 -9 -6Q'+p+' '+(q+35)+' '+p+' '+q+'Z',j%2?'#a7683b':b,ink,3)+
   L('M'+(p+4)+' '+(q+5)+'L'+(Z(j+1)-4)+' '+(B(j+1)+5),sun,2)
 }
 return G(d,x,y)
}
function stand(x,y,w,g){
 let d=R(2,-314,w,309,T,ink,5)+seq(12,j=>G(R(0,0,w/12-2,283,'#46302a',K,3)+hatch(0,0,w/12-3,290),w/12*j,-290))+
  glass(w*.53,-240,w*.32,167,!g)+glass(36,-250,w*.28,139,true)+
  post(4,0,344,20)+post(w,0,341,24)+
  seq(6,j=>jar(46+(w-80)*j/5,-64,[1.07,.72,.92,1.12,.56,.74][g?j:5-j],(j%2==0)===g))+
  R(2,-69,w,86,I,K,6)+alpha(R(2,-71,w,77,F),.82)+ridge(-8,-84,w+20,18)+seq(8,j=>G(L('M0 0v50',K,4)+bolt(8,9,3),w/8*j,-63))+
  sail(0,-332,w,g)+pot(g?33:w-12,-85,.87,Cu);
 return G(d,x,y)
}
function skeleton(x,y,k){
 const head=P('M45 -48Q99 -48 134 1L99 16 120 22Q87 52 49 47Q75 2 45 -48Z',sun,K,5)+C(96,-10,9,ink)+C(94,-12,3,cream)+L('M81 -31Q34 27 87 37',K,4);
 return G(P('M-151 3L-129 -61 -34 -66 29 -79 122 -55 153 -4 137 51 39 63 -30 79 -123 63Z','#212522',ink,6)+
 P('M-151 3L-129 -61 -34 -66 29 -79 122 -55 153 -4 137 51 39 63 -30 79 -123 63Z',H,'#b07141',2)+
 P('M-134 -37Q-103 -44 -79 -4H58V7H-81Q-93 37 -136 41Q-116 4 -134 -37Z',sun,K,4)+
 seq(5,j=>G(P('M0 -33Q29 -12 29 0Q28 18 0 35L6 19 11 0Z',sun,K,3),-88+25*j,0,.68+j*.18))+
 head+L('M-113 -25L-93 -6M-115 23L-100 10',dk,3)+bolt(52,-61)+bolt(-61,-51),x,y,k,-6)
}
function market(){
 let d=distance(-110)+alpha(R(0,0,1600,570,url('dark')), .14)+
  house(-126,45,341,573,'#503627',false)+house(287,76,318,554,'#524634',true,.88,-1)+
  house(1256,49,346,619,'#694132',false,1,1.4)+house(988,169,274,495,'#4e553c',true,.81,2)+
  G(stand(0,0,372,true),760,552,.78)+stand(-45,554,329,true)+stand(315,554,345,false)+
  stand(1148,552,456,false)+mast(1096,-54)+
  tube('M1620 75H1381Q1335 75 1335 31V-28',24)+cuff(1456,75,.8)+
  cable(251,-28,1094,45,258,4)+cable(-45,-34,1102,68,293,7)+
  cable(531,41,1603,16,185,4)+cable(530,40,1625,4,100,2)+
  G(post(0,550,586,24)+ridge(-12,37,312,18)+P('M7 55V177L117 52H91L26 112V55Z',I,ink,5)+bolt(29,83),279,0)+
  drape(385,53,53)+drape(484,52,29)+skeleton(444,156,.97)+
  drape(646,54,67)+lantern(646,165,.97)+drape(815,97,112)+lantern(815,259,.82)+drape(994,87,77)+lantern(994,212,.83)+
   drape(167,339,22)+drape(572,335,29)+drape(1220,313,21)+drape(1507,323,30)+lantern(167,404,.93)+lantern(572,397,.74)+lantern(1220,383,1.08,true)+lantern(1507,382,.89)+
  pot(709,550,1.32,iron)+pot(455,551,.74,Cu)+pot(1120,552,1.26,Cu)+
  floorLine(552,[[181,109,'halo'],[454,132,'halo'],[650,102,'halo'],[813,86,'halo'],[1218,140,'mist'],[1411,105,'halo']]);
 return d;
}
for(const key of areas.length?areas:['drain','forge','market','pho']){
 const bg=({drain,forge,market,pho})[key]();
 fs.writeFileSync(join(out,key+'.svg'),'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1600" height="900" viewBox="0 0 1600 900" stroke-linecap="round" stroke-linejoin="round">'+defs()+bg+'</svg>');
}

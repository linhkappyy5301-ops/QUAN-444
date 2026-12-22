// Đêm Bến Cảng • Whitewater, spray and the deep-sea guardian.
// Local, right-facing, 100 units from the sole to the crown. No effects
// persist between draws, so pause, hit-stop and replays use the actor clock.
(()=>{
 'use strict';
 const ink='#061857',deep='#0f36bb',blue='#1264fa',surf='#00bdff',lit='#65f1ff',foam='#f1ffff',gold='#ffd764';
 const sin=Math.sin,cos=Math.cos,pi=Math.PI,cap=x=>x<0?0:x>1?1:x,frac=x=>x-Math.floor(x);
 const out=x=>1-(1-cap(x))**3;
 const pulse=(p,a,b,c,d)=>cap((p-a)/(b-a))*cap((d-p)/(d-c));
 const art=rows=>rows.map(([color,path])=>[color,new Path2D(path)]);
 function paint(c,art){for(let i=0;i<art.length;i++){c.fillStyle=art[i][0];c.fill(art[i][1])}}
 function dot(c,col,x,y,r){
  c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,pi*2);c.fill();
 }
 function line(c,col,x,y,w,d=1.6){
  c.fillStyle=col;c.beginPath();c.moveTo(x,y);
  c.lineTo(x+w*.76,y-d);c.lineTo(x+w,y);c.lineTo(x+w*.72,y+d*.45);c.fill();
 }
 function star(c,x,y,r){
  if(r<.8)return;
  c.fillStyle=foam;
  c.beginPath();c.moveTo(x-r,y);c.lineTo(x-r*.2,y-r*.15);c.lineTo(x,y-r*1.52);
  c.lineTo(x+r*.15,y-r*.15);c.lineTo(x+r,y);c.lineTo(x+.15*r,y+.18*r);
  c.lineTo(x,y+r*1.28);c.lineTo(x-r*.18,y+r*.15);c.fill();
 }
 // A teardrop points along its velocity, stretches during the fast part
 // of its trajectory and rounds out near the apex.
 function drop(c,x,y,vx,vy,r,light){
  if(r<.32)return;
  const v=Math.hypot(vx,vy)||1;
  if(r<1.2){c.fillStyle=light?foam:lit;c.fillRect(x-r,y-r,r*2,r*2);return}
  const a=vx/v,b=vy/v,w=r*.93,h=r*(.95+Math.min(v*.022,2.8));
  c.beginPath();c.moveTo(x-a*h,y-b*h);
  c.bezierCurveTo(x+a*r+b*w*1.8,y+b*r-a*w*1.8,x+a*r-b*w*1.8,y+b*r+a*w*1.8,x-a*h,y-b*h);
  c.fillStyle=light?lit:surf;c.fill();
  dot(c,foam,x+.2*a*r,y-.3*r,.52*r);
 }
 // Individual beds of spray (delay, velocity, gravity, radius).
 const seaSpray=[
  [0,28,-65,96,3.7],[.16,44,-50,83,2.5],[.09,17,-75,119,1.6],
  [.37,29,-46,95,3.3],[.47,64,-40,85,1.5],[.29,-17,-54,98,2.1],
  [.53,8,-80,110,2.3],[.58,26,-36,100,1.5],[.63,-38,-46,94,2.2],
  [.05,-31,-51,102,1.55],[.46,58,-53,89,1.7],[.69,43,-54,99,2.8]
 ];
 function spray(c,t,x,y,scale=1,count=9,wind=0,gravity=1){
  for(let j=0;j<count;j++){
   const [delay,vx,vy,g,r]=seaSpray[j],p=(t-delay)*1.44;
   if(p<=0||p>=1)continue;
   const u=vx+wind,fall=g*gravity;
   drop(c,x+scale*u*p,y+scale*(vy+fall*p)*p,u,vy+2*fall*p,r*scale*pulse(p,0,.08,.53,1),j%3!==0);
  }
 }
 // The hollow core of a breaking wave opens toward the player's direction.
 // Its torn foam lip and thin streaks pass over faster than the main body.
 const roller=art([
  [ink,'M5 0 C-20 -18 -80 -3 -77 -46 Q-75 -59 -59 -59 C-45 -58 -51 -43 -57 -48 Q-42 -33 -31 -51 L-32 -45 Q-18 -57 -37 -77 L-27 -72 Q-47 -100 -76 -87 L-67 -92 Q-99 -91 -104 -64 L-104 -72 Q-112 -48 -88 -28 L-98 -33 Q-82 -14 -83 -10 L-120 -5 Q-60 4 5 0'],
  [deep,'M5 0 C-31 -16 -84 -6 -79 -48 C-76 -65 -45 -69 -49 -49 Q-33 -44 -29 -64 L-31 -59 Q-30 -77 -59 -84 L-47 -85 Q-79 -96 -97 -68 L-94 -76 Q-110 -59 -88 -41 L-99 -46 Q-93 -30 -65 -18 L-84 -22 Q-73 -13 -33 -7 L-104 -4 Z'],
  [blue,'M-2 -1 C-72 -6 -97 -30 -94 -52 Q-89 -40 -82 -38 Q-90 -44 -87 -56 C-83 -80 -48 -82 -45 -59 Q-41 -49 -49 -45 Q-28 -43 -29 -65 L-36 -58 Q-29 -66 -45 -76 Q-67 -95 -90 -75 L-85 -83 Q-108 -68 -98 -45 L-105 -53 Q-91 -19 -64 -18 Q-57 -11 -2 -1 M-119 -5 Q-75 -3 -65 -10 L-32 -4 Z'],
  [surf,'M-6 -2 Q-60 -7 -84 -29 Q-66 -11 -52 -9 Q-78 -10 -97 -32 Q-81 -23 -85 -25 Q-109 -43 -100 -64 Q-98 -42 -83 -38 Q-89 -52 -81 -61 Q-74 -69 -65 -65 Q-88 -64 -85 -40 Q-70 -14 -41 -11 Z M-102 -66 Q-84 -91 -54 -85 Q-76 -84 -90 -70 L-83 -72 Q-100 -56 -92 -50 Z M-49 -66 Q-37 -64 -42 -48 Q-43 -44 -51 -44 Q-31 -38 -30 -59 L-35 -54 Q-31 -59 -30 -66 L-34 -62 C-32 -79 -60 -83 -71 -74 Q-49 -76 -46 -70 Z'],
  [lit,'M-35 -6 Q-87 -11 -97 -46 Q-81 -16 -35 -6 M-80 -42 Q-73 -19 -43 -16 Q-75 -22 -80 -42 M-92 -54 Q-90 -79 -66 -78 Q-90 -74 -92 -54 M-103 -61 Q-102 -84 -80 -85 Q-91 -83 -103 -61 M-64 -59 Q-55 -65 -44 -57 Q-46 -69 -68 -67 Q-74 -64 -64 -59'],
  [foam,'M-83 -39 Q-94 -56 -78 -65 Q-87 -57 -83 -39 M-77 -29 Q-56 -14 -37 -14 Q-68 -21 -77 -29 M-95 -47 Q-94 -48 -100 -55 Q-96 -44 -95 -47 M-104 -4 L-65 -7 L-40 -4 L-72 -5 Z']
 ]);
 const lip=art([
  [surf,'M-112 -63 Q-110 -85 -83 -91 L-87 -95 Q-78 -92 -65 -97 L-68 -93 C-42 -100 -31 -77 -26 -75 L-23 -79 Q-14 -66 -27 -56 Q-24 -71 -42 -65 L-40 -62 Q-37 -50 -55 -45 Q-46 -58 -58 -61 C-84 -68 -87 -47 -75 -40 C-98 -44 -94 -62 -80 -73 L-87 -72 Q-70 -85 -52 -80 Q-87 -93 -112 -63'],
  [lit,'M-106 -71 Q-96 -96 -68 -89 C-45 -101 -24 -69 -30 -67 Q-50 -80 -47 -66 Q-38 -59 -48 -51 Q-44 -69 -66 -64 L-73 -67 Q-87 -67 -85 -50 Q-95 -61 -78 -73 L-82 -72 Q-68 -78 -62 -76 C-39 -70 -59 -88 -67 -86 Q-90 -87 -106 -71 M-23 -62 Q-17 -70 -25 -77 Q-23 -73 -23 -62'],
  [foam,'M-92 -84 Q-86 -92 -77 -91 L-70 -89 C-57 -102 -32 -77 -37 -73 Q-43 -79 -50 -75 Q-53 -82 -59 -80 Q-59 -87 -69 -84 L-76 -86 Q-81 -83 -83 -86 Z M-88 -56 C-95 -67 -83 -66 -82 -72 Q-68 -81 -63 -74 C-52 -75 -46 -65 -47 -62 Q-58 -70 -64 -65 Q-67 -69 -74 -66 Q-81 -68 -81 -63 Q-90 -63 -88 -56 M-29 -65 Q-28 -74 -33 -77 Q-21 -73 -29 -65 M-48 -59 Q-45 -52 -52 -50 Z']
 ]);
 const sprayLine=art([
  [blue,'M-13 -2 Q47 -10 60 -29 Q55 -22 53 -21 Q62 -21 74 -46 Q73 -35 58 -24 L75 -34 Q63 -19 47 -17 L63 -15 Q47 -8 21 -5 L40 -4 Q10 1 -13 -2'],
  [surf,'M-18 -1 Q32 -3 64 -37 Q48 -16 33 -11 Q57 -16 76 -39 Q69 -25 51 -16 L71 -23 Q57 -8 18 -4 L37 -5 Q5 2 -18 -1'],
  [lit,'M-13 -1 Q57 -6 72 -34 Q62 -7 -13 -1 M46 -10 L75 -22 L65 -16 L69 -18 Q62 -12 46 -10'],
  [foam,'M-6 -2 Q49 -8 65 -31 Q58 -14 24 -6 L31 -5 Z M60 -16 Q63 -18 68 -23 L74 -26 L69 -21 L67 -18 Z M62 -25 Q73 -41 79 -43 Q74 -32 67 -31 Z']
 ]);
 function crest(c,t,v){
  c.save();c.transform(1,0,.17-.36*t,1,0,0);paint(c,roller);
  c.save();const stretch=sin(t*pi);
  c.translate(4*t,-3*stretch);c.transform(1,0,-.045*stretch,.95+.08*stretch,0,0);
  paint(c,lip);c.restore();
  spray(c,t,-69,-94,1.17,v?7:11,-15,.74);
  spray(c,t-.16,-36,-60,.79,5,2);
  // Foam tracks turn with the flow, leaving the inside edge cut away.
  for(let i=0;i<8;i++){
   const w=frac(i*.371+t*.93),a=pi*(.76+1.1*w),r=i&1?32:39;
   dot(c,i%3?foam:lit,-65+r*cos(a),-53+r*sin(a),(.97+i%3*.6)*sin(w*pi));
  }
  star(c,-52+13*t,-89+14*t*t,7*pulse(t,.17,.25,.34,.48));
  // Churn breaks off the back of the swell and travels with the slipstream.
  for(let i=0;i<(v?4:8);i++){
   const z=frac(t*1.5+i*.447),x=-105+12*(i%3)-z*22,y=-38-8*(i%6)+z*(53*z-39);
   drop(c,x,y,-62,86*z-37,(2.8+i%3*.5)*sin(pi*z),i%3);
  }
  c.restore();
 }
 // Three water blades sweep down and break into separate beads along their rims.
 function blade(c,x,y,r,w,from,to,flash){
  if(to<=from||w<.1)return;
  c.save();c.translate(x,y);c.rotate(from);
  const arc=to-from;
  function band(rad,width,col,slip){
   const a=arc*(1-slip),h=a/2,co=cos(a),si=sin(a);
   c.beginPath();c.arc(0,0,rad,0,a);
   c.bezierCurveTo(rad*co+si*rad*a*.28-width*co,rad*si-co*rad*a*.28-width*si,
    (rad-width)*cos(h)-rad*a*.14*sin(h),(rad-width)*sin(h)+rad*a*.14*cos(h),
    (rad-width*.56)*cos(h),(rad-width*.56)*sin(h));
   c.quadraticCurveTo(rad-width*.35,rad*a*.22,rad,0);
   c.fillStyle=col;c.fill();
  }
  band(r,w*1.3,deep,0);band(r,w,blue,.02);band(r,w*.62,surf,.04);band(r,w*.35,flash?foam:lit,.02);
  c.restore();
 }
 function slash(c,p,small){
  const count=small?1:3;
  for(let j=0;j<count;j++){
   const z=cap((p-.055*j)*1.16);
   const width=(small?7:(j===0?23:14-j))*pulse(z,.02,.2,.51,.88);
   if(width<.1)continue;
   const a=(small?-1.19:-1.96)+j*.09+out((z-.02)*1.32)*(small?2:2.68);
   const b=Math.max(small?-1.19:-2.28,a-(small?1.18:2.15)*pulse(z,.02,.23,.4,.86));
   const x=small?10:4,y=small?-42:-61,rx=small?56:98-17*j;
   c.save();c.translate(x,y);c.scale(1,small?.7:.76);
   blade(c,0,0,rx,width,b,a,z<.58);
   blade(c,0,0,rx+4,width*.17,b+.68,a-.04,false);
   const f=cap((z-.12)*1.54);
   if(!small){
    for(let k=0;k<8;k++){
     const angle=b+(a-b)*frac(k*.381+f*.6),r=rx+(k%3*4+2)*f;
     drop(c,cos(angle)*r,sin(angle)*r,-69*sin(angle),69*cos(angle),width*(k%3===0?.16:.09),k%2);
    }
    if(!j)star(c,cos(a)*rx,sin(a)*rx,10*pulse(z,.11,.23,.25,.41));
   }else spray(c,z-.12,54,-1,.45,5,-15);
   c.restore();
  }
  if(!small){
   spray(c,p-.16,94,-63,.89,8,-4,.82);
   spray(c,p-.34,76,-32,.81,6,19,.8);
  }
 }
 // The lantern fish grows out of the swell on transformation. Upper jaw,
 // lower jaw and lure have separate pivots and settle at different times.
 const leviathan=art([
  [ink,'M22 -1 Q-90 4 -120 -75 L-94 -57 L-118 -107 L-82 -91 L-96 -130 L-49 -117 L-52 -139 L-16 -133 Q44 -159 93 -112 L76 -99 L68 -82 L59 -98 L47 -85 L43 -98 L27 -91 Q-16 -96 -39 -50 Q-36 -21 22 -1'],
  [deep,'M16 -2 Q-83 -5 -114 -69 L-89 -50 Q-102 -70 -114 -102 L-78 -88 L-92 -125 L-48 -113 L-48 -134 L-9 -131 Q39 -153 88 -112 L60 -96 L39 -100 Q-10 -92 -40 -50 Q-41 -20 16 -2'],
  [blue,'M-8 -8 Q-85 -32 -83 -73 L-111 -100 L-61 -85 L-81 -97 L-90 -123 L-36 -105 L-48 -132 L-4 -127 C32 -150 77 -124 89 -113 Q35 -111 5 -90 Q-6 -96 -22 -79 Q-61 -48 -8 -8 M-103 -60 Q-86 -29 -49 -22 Q-87 -41 -103 -60'],
  [surf,'M-59 -27 L-92 -84 L-61 -65 Q-64 -89 -89 -122 L-45 -108 L-30 -112 L-46 -131 L-13 -116 Q36 -164 88 -112 L69 -114 L58 -108 Q-26 -112 -52 -53 L-41 -74 Q-68 -64 -59 -27 M-106 -95 L-73 -82 L-82 -76 Z M-116 -70 Q-61 -19 -23 -18 Q-79 -19 -116 -70'],
  [lit,'M-61 -73 L-84 -119 L-42 -101 L-74 -111 Z M-54 -61 Q-43 -90 -24 -89 L-12 -99 L-37 -94 Z M-22 -111 Q29 -174 85 -114 L67 -112 L66 -119 L52 -113 L61 -125 Q30 -148 -22 -111 M-54 -140 L-21 -127 L-30 -122 Z'],
  [deep,'M-66 -105 L-36 -86 L-31 -96 L-9 -98 L5 -110 L39 -106 L54 -115 L64 -109 L47 -102 L22 -104 L8 -92 L-17 -88 L-35 -72 L-31 -85 L-53 -75 Z'],
  [ink,'M-16 -126 Q9 -116 39 -121 Q35 -96 -16 -126 M79 -115 L87 -113 L74 -111 Z'],
  [foam,'M73 -102 L68 -84 L61 -104 L50 -91 L44 -103 L37 -94 L30 -103 L20 -96 L11 -99 L53 -107 L77 -109 Z M-28 -124 C-4 -128 -7 -138 9 -140 Q34 -147 52 -134 L43 -135 Q34 -139 29 -136 Q20 -141 10 -136 Q4 -136 -5 -127 Z M-73 -94 L-87 -120 L-56 -109 L-82 -115 Z M-24 -21 Q-72 -35 -45 -79 Q-60 -41 -24 -21'],
  [gold,'M2 -120 L35 -119 Q32 -105 2 -120'],
  [foam,'M17 -117 L32 -117 Q31 -111 17 -117']
 ]);
 const jaw=art([
  [deep,'M-99 -15 C-20 4 22 -36 83 -83 L79 -65 L65 -49 L22 -29 L30 -25 Q-49 8 -99 -15'],
  [blue,'M-74 -11 Q-2 -9 80 -80 L62 -56 L29 -36 L33 -31 Q-25 -3 -74 -11'],
  [surf,'M-51 -8 Q14 -16 71 -71 L72 -60 Q5 -14 -51 -8'],
  [foam,'M38 -44 L41 -54 L49 -54 L53 -64 L59 -64 L61 -73 L66 -71 L72 -83 L76 -76 L85 -88 Q74 -65 38 -44'],
  [lit,'M18 -22 L71 -55 L51 -39 L55 -37 Z']
 ]);
 function rise(c,p,compact){
  const grow=out(p*3.4),sink=cap((p-.55)*2.35)**2;
  c.save();
  c.translate(23*sink,0);c.scale(.65+.35*grow,.12+.88*grow-.62*sink);
  paint(c,leviathan);
  const flick=sin(pi*cap((p-.09)*2.12));
  const x=99+8*flick+12*sink,y=-93+10*flick+31*sink;
  c.beginPath();c.moveTo(43,-126);c.bezierCurveTo(82,-158,x+12,-124,x,y);
  c.strokeStyle=deep;c.lineWidth=5.5;c.stroke();
  c.strokeStyle=lit;c.lineWidth=2.6;c.stroke();c.lineWidth=1.2;c.strokeStyle=foam;c.stroke();
  dot(c,blue,x,y,8);dot(c,gold,x,y,6);dot(c,foam,x+1,y-1,3.6);
  star(c,x,y,14*pulse(p,.18,.26,.3,.57));star(c,25,-116,8*pulse(p,.27,.36,.38,.5));
  c.save();c.translate(-5,-28);c.rotate(.085+.17*flick-.32*sink);c.translate(5,28);
  paint(c,jaw);c.restore();
  spray(c,p-.09,-95,-109,.93,compact?5:10,-7,.84);
  spray(c,p-.21,77,-97,.86,6,6);
  spray(c,p-.29,27,-45,.77,6,2,.84);
  for(let j=0;j<(compact?7:14);j++){
   const t=frac(p+j*.382),a=t*2.67+2.14,r=1.08+sin(4*t+1)*.08;
   const u=104*r*cos(a),v=-60+72*r*sin(a),s=sin(pi*t)*(j%3+1)*1.23;
   drop(c,u,v,-70*sin(a),58*cos(a),s,j%2);
  }
  c.restore();
 }
 // Short irregular swash streaks attach to footfalls, never to the HUD.
 function wake(c,t,cycle,moving,evo,front,compact){
  if(!front){
   const v=sin(2*pi*t*.63),w=moving?.94:.5;
   c.save();c.translate(-6,-3);c.scale(-w,.48+.09*v);paint(c,sprayLine);c.restore();
   if(moving)spray(c,frac(cycle*2),-19,-6,.55,6,-85);
   for(let j=0;j<(compact?3:evo?7:5);j++){
    const a=frac(j*.42+t*.47),l=j%3===0?1:-1;
    const x=l*((evo?40:27)+8*sin(a*5+j)),y=-5-a*(68+6*j);
    const s=sin(a*pi);
    if(j&1)star(c,x,y,3.8*s**4);
    else{dot(c,lit,x,y,s*(1.6+j*.25));dot(c,blue,x-.28*s,y+.3*s,s*(1+j*.2))}
   }
  }else{
   const v=.5+.5*sin(t*2*pi*.65);
   line(c,surf,-30-v*5,2,53,2.8);line(c,foam,-10-v*7,2,27,1.65);
   if(!moving&&!compact){line(c,lit,13+4*v,.9,14-6*v);line(c,lit,-22+6*v,4,10+6*v,1)}
   star(c,13+v*8,1,3.5*v**4);
  }
 }
 function bow(c,p,z,x=6){
  c.save();c.translate(x,0);c.scale(z,z);
  c.transform(1,0,.24-.56*p,.65+.46*sin(pi*p),0,0);
  paint(c,sprayLine);spray(c,p,57,-23,.83,8,11,.84);
  c.restore();
 }
 function draw(c,part,o){
  const front=part==='front',action=o.action,still=o.still,p=still?.39:cap(o.p||0);
  const t=still?.6:Math.floor(o.time*24)/24;
  c.save();
  if(o.move!=='jump')wake(c,t,o.cycle,o.move==='run'&&!still,o.evo,front,o.compact);
  if(action==='idle'||!action||(!still&&(p<=0||p>=1))){c.restore();return}
  c.globalAlpha*=pulse(p,0,.12,.56,1)*(still?.74:1);
  if(o.preview)c.scale(action==='rush'?.62:action==='evolve'?.64:.69,action==='claw'||action==='evolve'?.86:.97);
  if(action==='rush'){
   if(!front){
    const s=out(p*4.7);
    c.scale(.32+.68*s,(.18+.82*s)*(1-.86*cap((p-.38)*1.75)**1.8));
    crest(c,p,o.compact);
    for(let i=0;i<(o.compact?3:7);i++){
     const a=frac(p*1.85+.37*i);
     line(c,i%2?lit:foam,-64-a*66,-13-i*9,50*sin(pi*a),1.1);
    }
   }else{
    c.translate(-5,-2);bow(c,p,.99*out(p*4.5),0);
    line(c,lit,-82+44*p,-5,89-49*p,2.4);
   }
  }else if(action==='claw'){
   if(front){if(p>.27)bow(c,p-.27,.9*out((p-.27)*4))}
   else{slash(c,p,false);c.scale(-.8,.67);bow(c,p,.82*out(p*4))}
  }else if(action==='evolve'){
   if(!front)rise(c,p,o.compact);
   else{
    c.scale(.38+.62*out(p*4),.4+.55*sin(pi*p));
    bow(c,p,1.13,-8);c.scale(-1,1);bow(c,p,.87,4);
   }
  }else if(action==='sample'){
   if(!front){c.scale(.69,.7*out(p*3.9));crest(c,p,true)}
   else bow(c,p,.68*out(p*4),1);
  }else if(action==='hit'&&front)slash(c,p,true);
  c.restore();
 }
 globalThis.Q83Sea=Object.freeze({draw});
})();

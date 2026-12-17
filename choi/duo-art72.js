'use strict';
// Sprites cut at their original atlas bounds. All poses face right.
// [pivot x, pivot y, reference height]. Grounded figures pivot between the
// soles. Flying figures and props pivot in the air at the supplied point.
(() => {
 const G=globalThis,frames={
  'thien.idle':[153,547,541], 'thien.throw':[208,527,541],
  'thien.vanish':[342,436,550], 'thien.swallow':[444,205,350],
  'khang.idle':[183,469,458], 'khang.release':[250,462,458],
  'khang.ritual':[295,520,467], 'rider.marked':[128,507,491],
  'rider.turned':[128,496,478], moth:[56,42,83], knife:[53,21,43]
 };
 const images=Object.create(null);
 for(const id of [...Object.keys(frames),'thien.face','thien.evo','khang.face','khang.evo']){
  const im=images[id]=new Image();
  im.decoding='async';im.fetchPriority='low';im.src='assets/duo72/'+id+'.webp';
  assets[id]=im;
 }
 Object.assign(Q444_SPRITE,{
  'thien.idle':[75],'thien.swallow':[51],'khang.idle':[78],'khang.ritual':[84]
 });
 // Reuse the street's distance-based gait sampler, surface sounds and splashes.
 stride59[3]={span:71,lift:2.6,pitch:.061,brake:.063,breath:3};
 stride59[4]={span:59,lift:2.1,pitch:.044,brake:.048,breath:2.5};
 const ready=id=>images[id]?.naturalWidth>0&&images[id].complete!==false;
 function place(c,id,x,y,H,face,alpha,angle){
  const [px,py,base]=frames[id],s=H/base;
  c.save();c.globalAlpha*=alpha;c.imageSmoothingEnabled=true;
  c.translate(x,y);if(angle)c.rotate(angle);
  c.scale(face<0?-s:s,s);c.translate(-px,-py);
 }
 function draw(c,id,x,y,H,face=1,alpha=1,angle=0){
  if(!frames[id]||!ready(id))return false;
  place(c,id,x,y,H,face,alpha,angle);
  c.drawImage(images[id],0,0);c.restore();
  return true;
 }
 const tau=Math.PI*2,cap=v=>Math.min(1,Math.max(0,v));
 function ease(p){p=cap(p);return p*p*(3-2*p)}
 function pulse(v,a,b,d){return ease((v-a)/(b-a))*(1-ease((v-b)/(d-b)))}
 function path(c,p){
  c.beginPath();c.moveTo(p[0],p[1]);
  for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
  c.closePath();
 }
 // Cache opaque cutouts at their native resolution. Only static landmark
 // lists go here. Transient poses never allocate a new sprite atlas.
 const fabric1=[44,183,113,139,155,167,155,302,92,392,59,340,83,299,58,288];
 const fabric2=[60,170,113,136,153,165,146,269,115,326,78,320,48,274];
 const fabric3=[0,177,181,179,264,203,302,322,207,472,110,499,0,470];
 const cache=new WeakMap();
 function slice(c,im,p){
  if(typeof document==='undefined'){
   c.save();path(c,p);c.clip();c.drawImage(im,0,0);c.restore();return;
  }
  let bit=cache.get(p);
  if(!bit||bit.im!==im){
   const xs=p.filter((v,i)=>!(i%2)),ys=p.filter((v,i)=>i%2);
   const x=Math.min(...xs),y=Math.min(...ys),canvas=document.createElement('canvas');
   canvas.width=Math.max(...xs)-x;canvas.height=Math.max(...ys)-y;
   const b=canvas.getContext('2d');b.translate(-x,-y);path(b,p);b.clip();b.drawImage(im,0,0);
   bit={x,y,canvas,im};cache.set(p,bit);
  }
  c.drawImage(bit.canvas,bit.x,bit.y);
 }
 function rotate(c,x,y,a){c.translate(x,y);c.rotate(a);c.translate(-x,-y)}
 function glow(c,x,y,r,opacity){
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=opacity;
  const flame=c.createRadialGradient(x,y,0,x,y,r);
  flame.addColorStop(0,'#ffe6a8');flame.addColorStop(.24,'#ff963d');
  flame.addColorStop(1,'rgba(255,94,8,0)');c.fillStyle=flame;
  c.fillRect(x-r,y-r,2*r,2*r);c.restore();
 }
 // The hips, knees, ankles and soles are landmarks on the original paintings.
 // Adjacent pieces overlap at the joint so the trousers can fold in profile.
 const suit=[
  [[130,351],[104,415],[89,489],545,
   [99,350,160,345,152,389,139,421,120,436,89,429,78,412,88,377],
   [80,408,102,395,128,400,141,414,123,491,60,491,63,447],
   [60,481,120,481,137,553,41,553]],
  [[180,351],[180,416],[182,487],537,
   [156,342,202,341,208,415,198,431,167,430,152,416,153,396],
   [154,417,165,403,195,399,209,413,217,486,155,494,146,450],
   [155,481,210,477,272,497,272,549,142,549,144,495]]
 ];
 const boots=[
  [[137,350],[138,386],[132,425],468,
   [118,350,165,348,165,389,156,399,120,399,112,385],
   [108,392,119,380,149,378,161,388,161,432,100,436],
   [104,414,160,415,171,477,85,477]],
  [[205,349],[208,384],[208,420],460,
   [179,348,228,344,237,382,227,394,188,395,176,388],
   [178,392,190,379,226,379,235,389,241,428,175,428],
   [181,411,237,410,277,431,277,468,169,468]]
 ];
 function bone(c,im,p,a,b,A,B){
  const x=b[0]-a[0],y=b[1]-a[1],u=B[0]-A[0],v=B[1]-A[1];
  c.save();c.translate(A[0],A[1]);c.rotate(Math.atan2(v,u));
  c.scale(Math.hypot(u,v)/Math.hypot(x,y),1);
  c.rotate(-Math.atan2(y,x));c.translate(-a[0],-a[1]);
  slice(c,im,p);c.restore();
 }
 function leg(c,im,part,hip,ankle,bend,roll,boot,mirror){
  const [a,b,d,,upper,lower]=part;
  const x=ankle[0]-hip[0],y=ankle[1]-hip[1],len=Math.max(1,Math.hypot(x,y));
  const mid=[hip[0]+x*.49+y*bend/len,hip[1]+y*.49-x*bend/len];
  bone(c,im,upper,a,b,hip,mid);bone(c,im,lower,b,d,mid,ankle);
  c.save();c.translate(...ankle);c.rotate(roll);
  if(mirror)c.scale(-1,1);
  c.translate(-boot[2][0],-boot[2][1]);slice(c,im,boot[6]);
  c.restore();
 }
 function paint(c,p,color,line){
  path(c,p);c.fillStyle=color;c.fill();
  if(line){c.lineWidth=3;c.strokeStyle=line;c.stroke()}
 }
 // Construct the back turn out of existing hair, sleeve, and hood textures.
 // Their far edge is shaded differently so the diagonal views retain depth.
 function reverse(c,lamp,x,y,depth){
  const im=images[lamp?'khang.idle':'thien.idle'];
  const side=cap((1+depth)*4);
  c.save();c.translate(x,y);
  if(lamp){
   // A second shoulder hides the chain when the wearer turns away.
   c.save();c.translate(12,0);c.scale(-1,1);c.translate(-173,-89);
   slice(c,im,fabric1);c.restore();
   c.save();c.translate(-150,-76);c.scale(1.33,1.04);
   slice(c,im,fabric2);c.restore();
   const edge=[-95,26,-85,-12,-59,-48,-30,-68,-4,-68,49,-57,79,-25,85,21,57,55,25,76,-9,65,-39,58,-61,44,-81,39];
   c.save();paint(c,edge,'#2e1c2b','#140f19');c.clip();
   c.drawImage(im,94,25,64,65,-99,-78,189,163);
   paint(c,[-93,14,-70,29,9,59,54,50,91,21,78,68,0,84,-88,55],'#1c112595');
   paint(c,[-57,48,-19,-23,42,-55,-8,-5],'#89597843');
   paint(c,[12,58,20,14,69,-29,29,25],'#2418297a');
   c.restore();
  }else{
   const seam=5+15*side;
   const material=c.createLinearGradient(-51,142,67,157);
   material.addColorStop(0,'#221f34');material.addColorStop(.48,'#3c3652');material.addColorStop(1,'#181722');
   paint(c,[-69,114,-31,87,-19,74,31,76,57,99,75,131,71,176,88,250,58,265,seam,257,-48,263,-66,236,-51,180],material,'#0f0e18');
   paint(c,[-36,89,-33,78,24,76,53,99,29,94,0,92],'#777091','#1b1826');
   paint(c,[-27,94,-18,84,24,86,48,99,15,95],'#171620');
   paint(c,[-55,136,-28,151,seam+8,156,-18,154,-53,142],'#574e69');
   paint(c,[seam-2,96,seam+1,115,seam+4,227,seam+12,256,seam,251],'#181522');
   paint(c,[seam+2,107,seam+6,146,25,194,seam+4,191],'#74668767');
   paint(c,[51,111,65,178,55,215,62,255,49,238,49,196],'#151321');
   // Back of the head. Keep the short locks and the bright highlights
   // from the crown. The ear remains just visible on a three-quarter turn.
   const edge=[-77,-9,-66,-45,-28,-69,38,-67,74,-45,79,-12,68,36,46,59,23,70,-16,65,-44,56,-61,30];
   c.save();paint(c,edge,'#17141f','#0d0a10');c.clip();
   c.drawImage(im,69,44,31,56,-84,-49,177,128);
   c.drawImage(im,56,15,151,39,-79,-68,159,72);c.drawImage(im,74,37,31,48,-70,-15,108,57);
   paint(c,[-89,-11,-48,33,-31,35,20,51,48,31,67,1,77,36,32,76,-45,66],'#0d0c1480');
   c.restore();
   if(side>.3)c.drawImage(im,79,116,24,31,47,14,23,31);
   else paint(c,[-27,47,-10,61,12,59,37,47,21,64,1,62,12,66,-25,63],'#100e17');
  }
  c.restore();
 }
 // Frontal view. Pair the long lens of the three-quarter portrait with its
 // reflection, preserving the asymmetric fringe and grin. The cowl's dark
 // opening is centered below the crown, in front of the shoulder mantle.
 const fringe=[0,0,270,0,270,76,204,93,192,68,179,59,158,73,162,65,130,69,104,78,96,100,50,117,0,127];
 const cheek=[70,66,172,64,172,177,121,178,88,152,67,140];
 const cowl=[193,13,277,16,277,162,198,172,193,155];
 function front(c,lamp,x,y){
  const im=images[lamp?'khang.idle':'thien.idle'];
  c.save();c.translate(x,y);
  if(lamp){
   c.save();c.translate(-173,-89);slice(c,im,hood);c.restore();
   for(const k of [-1,1]){
    c.save();c.scale(k*1.23,1);c.translate(-194,-89);slice(c,im,cowl);c.restore();
   }
  }else{
   for(const k of [-1,1]){
    c.save();c.scale(k*.86,1);c.translate(-171,-96);slice(c,im,cheek);c.restore();
   }
   c.save();c.translate(-135,-96);slice(c,im,fringe);c.restore();
   c.drawImage(im,136,132,54,23,-27,36,54,23);
  }
  c.restore();
 }
 // Pendulum is hung on the painted wrist, independently of the forearm.
 function lantern(c,im,anchor,fire,outline,angle,t,power){
  c.save();rotate(c,...anchor,angle);slice(c,im,outline);
  glow(c,...fire,123,.23+.05*Math.cos(15*t)+.04*Math.cos(27*t)+power*.32);c.restore();
 }
 function moth(c,x,y,size,t,angle){
  if(!ready('moth'))return;
  c.save();c.translate(x,y);c.rotate(angle);
  c.scale(size*(.48+.52*Math.abs(Math.cos(t*16))),size);
  c.drawImage(images.moth,-56,-42);c.restore();
 }
 const collar=[0,163,111,149,172,171,295,173,295,378,202,364,194,340,137,339,125,369,79,357,93,265,78,197,0,185];
 const head=[0,0,295,0,295,177,162,177,131,164,108,154,0,158];
 const sleeve=[57,190,84,190,103,211,109,246,86,293,45,294,37,284];
 const blade=[43,278,76,262,96,268,77,365,66,417,49,476,12,476,10,352];
 const mantle=[0,122,91,125,155,138,188,152,238,130,281,139,281,167,420,167,420,205,284,203,265,292,265,413,230,363,219,336,182,341,163,371,115,354,91,443,0,445];
 const hood=[0,0,281,0,281,147,242,142,204,165,116,146,0,133];
 const lowLamp=[281,200,329,205,380,309,381,366,268,368,267,260];
 const highLamp=[435,43,492,33,552,125,541,197,449,199,439,149];
 const raised=[211,0,398,0,399,105,418,144,436,177,494,258,441,351,457,434,413,434,398,391,369,405,366,359,308,431,314,365,264,359,209,457,137,505,0,496,0,185,177,185,215,193,223,164,228,149,213,145];
 const grasp=[380,132,407,46,431,8,460,0,497,0,495,39,438,49,438,137,408,166,386,161];
 const openPalm=[140,99,216,95,229,135,238,155,256,181,226,221,184,184,141,181];
 function ritual(c,im,t,wave,power,wind,back,depth,move){
  // Cape falls behind the far boot. Hand opens on the outgoing spell.
  c.save();rotate(c,279,209,.049*wave-.13*wind);
  slice(c,im,fabric3);c.restore();
  slice(c,im,raised);
  // Lift the brass ring from the elbow, then let the heavy lantern lag.
  // Gọi xác points the free palm down. Lên đèn hurls the flame upward.
  const calling=move==='ult',throwing=move==='attack'||move==='support';
  const reach=.064*wave+.21*wind+(throwing?.56:calling?.79:-.40)*power;
  c.save();rotate(c,404,129,reach);slice(c,im,grasp);
  lantern(c,im,[466,41],[489,123],highLamp,.14*Math.sin(3.6*t)+.27*wind-.29*power-reach*.48,t,power);c.restore();
  c.save();rotate(c,226,183,-.08*wave-.22*wind+(calling?-.84:.34)*power);slice(c,im,openPalm);c.restore();
  if(back)reverse(c,true,310,102,depth);
  else if(depth>.89)front(c,true,314,115);
  const swarm=[];
  for(let j=0;j<3;j++){
   const a=j*1.02+t*1.8;
   const homeX=575+47*Math.sin(a),homeY=91+j*125+39*Math.cos(a);
   const tx=calling?121-j*87:throwing?738-j*25:526+j*93;
   const ty=calling?417-j*87:throwing?60+j*86:15+29*j;
   const wing=power*(1-(calling?.031:.12)*j);
   swarm.push([homeX+(tx-homeX)*wing,homeY+(ty-homeY)*wing,1.13+j*.13,t+j*.43,.6*Math.sin(a)]);
  }
  if(power>.36&&(move==='skill'||calling)){
   // A single afterglow marks the path through the moth trio.
   // The amber trail rises above the lamp. Violet falls beside the cloak.
   const [[a,b],[u,v],[x,y]]=swarm;
   c.save();c.globalAlpha*=.67*ease((power-.36)/.64);
   c.beginPath();c.moveTo(a,b);
   c.quadraticCurveTo(2*u-(a+x)/2,2*v-(b+y)/2,x,y);
   c.strokeStyle=calling?'#a965ee85':'#fd820d85';c.lineWidth=14;c.stroke();
   c.strokeStyle=calling?'#e4a3ff':'#ffe869';c.lineWidth=4;c.stroke();c.restore();
  }
  for(const args of swarm)moth(c,...args);
 }
 function upright(c,teacher,im,t,wave,wind,power,recoil,back,depth,tilt,curl){
  const nod=-tilt*.52+.028*Math.sin(t*3-.46)+.085*recoil-.048*wind;
  if(teacher){
   slice(c,im,collar);
   c.save();rotate(c,136,157,nod);
   if(depth>.89)front(c,false,143,96);else slice(c,im,head);c.restore();
   // Knife-side upper arm counters the opposite leg. The cuff and blade
   // rotate about the elbow as one object, even at full wrist extension.
   c.save();rotate(c,79,214,.34*wave-.33*wind+.18*recoil);
   slice(c,im,sleeve);rotate(c,68,276,-curl-.54*wind);slice(c,im,blade);c.restore();
   if(back)reverse(c,false,136,96,depth);
   else{
    const glint=Math.max(0,1-Math.abs(t%5.8-2.2)*6);
    if(glint||wind){c.save();rotate(c,136,157,nod);glow(c,depth>.89?166:196,105,45,Math.max(glint,wind*.74));c.restore()}
   }
  }else{
   slice(c,im,mantle);c.save();rotate(c,168,146,nod*.72);
   if(depth>.89)front(c,true,173,89);else slice(c,im,hood);c.restore();
   if(back)reverse(c,true,173,89,depth);
   lantern(c,im,[304,203],[313,302],lowLamp,.17*wave+.075*Math.cos(t*3)-.28*wind+.31*power,t,power);
   moth(c,335+18*Math.sin(t*2.7),121+19*Math.cos(t*4.5),1,t,.18*Math.sin(8*t));
  }
 }
 const birdBody=[0,83,309,71,476,150,500,175,520,174,590,175,602,132,733,130,733,276,606,272,604,220,571,220,525,224,509,240,480,256,458,292,305,340,0,366];
 const wings=[
  [220,0,646,0,596,174,515,186,456,155,403,116,336,101],
  [538,211,586,214,606,217,603,295,531,410,263,410,382,319,434,306,458,270,501,240]
 ];
 function flight(c,h,face,alpha,t,x,y,wind,power,hit,move,p){
  const id='thien.swallow',im=images[id];
  if(!ready(id))return false;
  const dash=move==='dash'||move==='ult',go=dash?pulse(p,0,.24,1):power;
  const jump=move==='jump',land=move==='land'?pulse(p,0,.24,1):0;
  const ratio=h/51;
  // Bank into the ground-plane heading, shorten the recovery stroke and
  // sweep the primaries back into a tight dart during Xuyên ảnh.
  const beat=t*19+Math.sin(t*3),spread=.62+.39*Math.cos(beat);
  const climb=move==='evolve'?pulse(p,-.05,.47,1):0;
  const dive=move==='ult'?pulse(p,.14,.46,1):0;
  const vanish=move==='skill'?pulse(p,-.04,.4,1):0;
  const bank=Math.atan2(.62*y,Math.abs(x)+.025);
  const north=cap(-y);
  const lean=bank+.059*Math.sin(beat-.4)+.21*go-.23*wind-.28*hit+(jump?(p-.5)*.72:0)+.36*dive-.54*climb;
  place(c,id,ratio*face*x*(6*go-3*wind-3*hit),ratio*(-34-17*north+1.9*Math.sin(beat-.82)+1.2*Math.sin(5*t)+6*land+11*dive-9*climb),h,face,alpha*(1-.4*vanish),face*lean);
  // The bird's long forked tail recedes in perspective when flying north.
  // Foreshorten along its body axis; wings keep their full lateral span.
  c.translate(444,205);c.scale(1-.37*north-.17*cap(y),1);c.translate(-444,-205);
  for(let j=0;j<2;j++){
   const sign=j?1:-1;
   if(j)slice(c,im,birdBody);
   c.save();c.translate(555,204+sign*16);
   c.rotate(sign*(.36*(1-spread)+.20*go-.09*wind));
   c.scale(1-.13*Math.sin(beat-.72),Math.max(.28,spread*(1-.68*go)+.05*sign*Math.sin(beat-.5)));
   c.translate(-555,-204-sign*16);slice(c,im,wings[j]);c.restore();
  }
  if(go>.02)glow(c,658,207,104,go*.64);
  c.restore();return true;
 }
 // The smearing coat, heel and supporting palm belong to distinct layers.
 // Keep the palm planted as he compresses into the low start.
 const vanishLower=[0,243,203,241,272,221,329,216,384,244,461,220,550,264,568,374,504,404,416,420,310,452,0,452];
 const vanishUpper=[0,0,625,0,625,251,512,243,483,281,427,348,305,399,356,249,308,210,271,246,212,286,0,307];
 const vanishPalm=[435,265,501,230,478,338,530,445,384,445,407,333];
 function dive(c,id,im,face,h,alpha,crouch,reach){
  place(c,id,0,0,h,face,alpha,0);
  slice(c,im,vanishLower);
  c.save();rotate(c,347,247,.17*crouch-.13*reach);slice(c,im,vanishUpper);glow(c,557,148,65,crouch*.56);c.restore();
  c.save();rotate(c,465,274,-.19*reach);slice(c,im,vanishPalm);c.restore();
  c.restore();return true;
 }
 const throwBody=[0,0,518,0,518,137,365,163,300,197,282,273,320,312,320,332,186,331,153,366,0,368];
 const throwArm=[282,195,358,160,518,122,518,253,390,244,293,256,273,223];
 const releaseBody=[0,0,520,0,520,155,451,155,401,248,393,286,420,333,359,359,260,407,167,400,166,353,116,403,0,419];
 const fireLamp=[466,151,522,152,507,295,460,323,392,297,387,269];
 function release(c,im,teacher,p,power,t,depth){
  if(teacher){
   slice(c,im,throwBody);
   c.save();rotate(c,297,213,.36*depth-.26*power+.45*ease((p-.41)/.35));
   slice(c,im,throwArm);c.restore();
  }else{
   slice(c,im,releaseBody);
   lantern(c,im,[486,154],[450,238],fireLamp,.18-.36*power+.14*depth,t,power);
   // Each moth traces a different loop away from the flame and back.
   const arc=cap((p-.29)/.49)*tau;
   for(let j=0;j<3;j++){
    const radius=(1-Math.cos(arc))*.5;
    moth(c,483+(138+j*37)*radius,210+(j-1)*(12+79*radius)-68*Math.sin(arc),.85+j*.18,t+.4*j,.6*(j-1));
   }
  }
 }
 // Pair the source drawing's belt and shoe landmarks with the 8-view NB3
 // mannequin. Ankle motion stays in the street plane while knee flexion and
 // shoulder follow-through are independent of viewing depth.
 function rig(c,opt){
  const {i,evo=false,time:t=0,cycle=0,progress:p=0,move='idle',alpha=1}=opt;
  const teacher=i===3,fly=teacher&&evo,advancing=move==='walk'||move==='run'||!!opt.moving;
  const vx=opt.dx??opt.face??1,vy=opt.dy||0,d=Math.hypot(vx,vy)||1;
  const face=Math.abs(vx)<.001?1:Math.sign(vx),x=Math.abs(vx)/d,y=vy/d;
  const stride=advancing?cap(opt.run??1):0;
  const jump=move==='jump',land=move==='land'?pulse(p,0,.2,1):0;
  const hit=move==='hit'?pulse(p,-.08,.19,1):opt.recoil||0;
  const cast=move==='skill'||move==='ult'||move==='evolve';
  const shot=move==='attack'||move==='support';
  const dash=move==='dash',vanish=teacher&&(dash||cast&&p>.19||move==='cloak');
  const wind=shot||cast?pulse(p,-.04,.18,.36):0;
  const power=shot||cast||dash?pulse(p,.18,.395,.91):0;
  const strike=(shot&&!evo&&p>=.29&&p<.78)||(!teacher&&dash);
  const high=!teacher&&(evo||cast)&&!strike;
  const h=opt.height||(fly?51:teacher?75:evo?84:78);
  const pose=fly?'swallow':vanish?'vanish':strike?teacher?'throw':'release':high?'ritual':'idle';
  const id=(teacher?'thien.':'khang.')+pose;
  const base=teacher?'thien.idle':'khang.idle';
  const reduce=G.Q4J?.state?.reduce;
  const im=images[id];
  if(!ready(id)||!ready(base)||reduce)return draw(c,ready(id)?id:base,0,fly?-34*h/51:0,h,face,alpha);
  if(fly)return flight(c,h,face,alpha,t,x,y,wind,power,hit,move,p);
  const sprint=move==='run'||opt.sprint>.38;
  const gait=advancing?sprint?'run':'walk':'idle';
  const frame=advancing?cycle*8:t*3.2;
  const nb=G.nb3Pose?.(gait,frame,x,y);
  const wave=advancing?Math.cos(frame*tau/8)*stride:.11*Math.sin(3*t);
  if(vanish){
   const crouch=move==='cloak'?.35+.08*Math.sin(5*t):pulse(p,-.1,.35,1.1);
   return dive(c,id,im,face,h,alpha,crouch,dash?pulse(p,.18,.62,1):0);
  }
  const [px,py,scale]=frames[id],unit=scale/56;
  const belt=teacher?(strike?326:346):high?368:strike?321:337;
  const bob=(nb?.bob??0)*(advancing?stride:1);
  const jumpTuck=jump?Math.sin(Math.PI*p):0;
  const summon=!teacher&&move==='ult'?power:0;
  const raise=!teacher&&move==='skill'?power:0;
  const down=(summon*5.2-raise*1.8+land*3.9+hit*1.95+wind*1.15-bob*(advancing?1.22:.51)+power*.6)*unit;
  const shift=unit*((power*2.7-wind*1.9-2.4*hit)*Math.abs(x)+wave*(.55+.69*Math.abs(y)));
  const lean=.18*summon-.155*raise+(opt.lean??face*x*stride*(sprint?.123:.055))*face+.031*wave-.14*hit-.094*wind+.075*power+.147*land+
   (jump?.16*(.5-p):0)+(dash?.21:0);
  place(c,id,0,0,h,face,alpha,0);
  const parts=teacher?suit:boots,back=y<-.48;
  const turn=Math.abs(y);
  // Actors with shorter silhouettes keep their own stride width. The
  // rear foot passes behind the front foot, even through a moving cast.
  const flip=back&&turn>.86,side=j=>(!!j!==flip)?nb?.l:nb?.r;
  const travel=(opt.span||stride59[i].span)*scale*1.04/h;
  const near=(side(0)?.ankle[2]??1)>(side(1)?.ankle[2]??0)?0:1;
  for(const j of [1-near,near]){
   const part=parts[j],k=j?1:-1,s=side(j);
   const legScale=teacher?1:.78;
   // Both profile contacts use the same boot. The original near shoe was
   // painted facing the camera, making one of every two steps look short.
   const boot=turn>.89?parts[0]:advancing?parts[1]:part;
   const height=boot[3]-boot[2][1];
   const hip=[px+(part[0][0]-frames[base][0])+shift,belt+down];
   // Match the world-space stride during stance. In swing the projected
   // NB3 ankle rises independently, leading into the next heel contact.
   const phase=(cycle+(!!j!==flip?.5:0)+1)%1;
   const forward=travel*(phase<.5?.25-phase:(ease((phase-.5)*2)-.5)*.5);
   const cur=Math.sin(phase*tau),swing=Math.cos(phase*tau),support=1-ease(-cur*3);
   const fwd=forward*x+k*turn*unit*2.2;
   const lifted=s&&cur<0?Math.max(0,-s.ankle[1]-2.5+y*swing*3.6+k*-1.34*x):0;
   const up=(forward*y*(.57-.22*turn*turn)-(1-support)*unit*legScale*lifted)*stride;
   const rest=turn>.89?(teacher?46:38)*k:part[2][0]-frames[base][0];
   const spread=jump?(j?53:-42)*jumpTuck:dash?k*55:0;
   const brace=(strike?(teacher?78:70):high&&shot?32:0)*power;
   // Remove the painted idle splay in stride. On screen the legs share a
   // centreline in profile and separate into depth as the actor turns.
   const offset=rest*(1-stride)+stride*(fwd+k*unit*turn*2.6);
   const depth=-k*unit*x*stride*.72;
   const ankle=[px+offset+spread+brace*k+land*k*15,
    py-height+up+depth-(jump?(j?46:27)*jumpTuck:0)-(dash&&!j?23:0)];
   const bend=s&&advancing?(s.knee[0]-(s.ankle[0]+s.hip[0])*.5)*unit*legScale:0;
   // Roll around the heel on contact and around the toe at push-off.
   const roll=x*(.36*Math.max(0,-cur)-.145*Math.max(0,swing)+.22*pulse(phase,.31,.51,.69));
   const pivot=roll<0?-(teacher?35:33):boot===parts[1]?(teacher?81:60):(teacher?32:30);
   const sr=Math.sin(roll),cr=Math.cos(roll);
   ankle[0]+=stride*support*(pivot*(1-cr)+height*sr);
   ankle[1]+=stride*support*(height*(1-cr)-pivot*sr);
   leg(c,images[base],part,hip,ankle,bend*stride+27*land+28*jumpTuck+(j?20:2)*power,roll*stride+(jump?-.35*k*jumpTuck:0),boot,turn>.89&&j);
  }
  c.translate(shift,down);rotate(c,px,belt,lean);
  // A continuous seat covers the two moving hip joints beneath the hem.
  paint(c,[px-45,belt-22,px+43,belt-24,px+45,belt+8,px+3,belt+21,px-42,belt+11],
   teacher?'#352e35':'#211620');
  // Let shoulders square to the camera while the stance rotates underneath.
  c.translate(px,belt);c.scale((teacher?.94:.91)+turn*(teacher?.09:.11),1-.028*y);c.translate(-px,-belt);
  if(strike)release(c,im,teacher,p,power,t,y);
  else if(high)ritual(c,im,t,wave,power,wind,back,y,move);
  else{
   const curl=(sprint?.44:.22)*stride*(1-.41*wave)+.56*jumpTuck+.19*land;
   upright(c,teacher,im,t,wave,wind,power,hit,back,y,lean,curl);
  }
  c.restore();return true;
 }
 function walk(c,id,x,y,H,face=1,alpha=1,angle=0,t=0,cycle=null){
  if(id!=='thien.idle'&&id!=='khang.idle')return draw(c,id,x,y,H,face,alpha,angle);
  c.save();c.translate(x,y);
  const ok=rig(c,{i:id==='thien.idle'?3:4,move:cycle==null?'idle':'walk',height:H,face,alpha,lean:angle,time:t,cycle:cycle||0});
  c.restore();return ok;
 }
 function actor(c,i,o,t,q,moving,alpha,player,evo){
  const still=!!G.Q4J?.state?.reduce,duo=G.Q72Duo,fly=evo&&i===3;
  const fx=player&&G.Q59FX?.pose?.(i),timing=player&&G.Q444LivingWorld?.attackPose?.(o);
  const dash=player&&(o.dash>0||i===3&&duo?.rushing);
  const cloak=player&&i===3&&duo?.hidden?.();
  const assist=!player&&o.t<.41;
  const face=timing?.face||o.face||1;
  const g=sample59(i,o,t,moving&&!fly&&!assist,player,face,still,dash,!!timing||!!fx);
  if(!still&&player&&!fly&&t-g.prints[g.next].time<.245){
   c.save();shoeSpray57(g,t,alpha);c.restore();
  }
  let move=g.run?g.weight>.67?'run':'walk':'idle',p=0;
  if(dash){move='dash';p=o.dash>0?1-o.dash/.2:fx?.age/(fx?.duration||1)||.42}
  else if(timing){move='attack';p=timing.progress}
  else if(assist){move='support';p=o.t/.41}
  else if(fx&&fx.kind!=='dash'){move=fx.kind;p=fx.age/fx.duration}
  else if(t-g.hurt<.21){move='hit';p=(t-g.hurt)/.21}
  else if(g.air){move='jump';p=.5-(o.vz||0)/495}
  else if(t-g.land<.17){move='land';p=(t-g.land)/.17}
  else if(cloak&&!g.run&&!fly)move='cloak';
  const dx=g.sector==null?g.dx:Math.sin(g.sector*tau/8);
  const dy=g.sector==null?g.dy:Math.cos(g.sector*tau/8);
  const ax=timing?Math.abs(dx)*face:dx;
  c.save();c.translate(q[0],q[1]);
  const ok=rig(c,{i,evo,move,time:G.Q4J?.state?.clock??t,face,dx:ax,dy,moving:g.run,progress:cap(p),
   run:g.run?ease((t-g.started)/.095):0,span:g.span,
   alpha:cloak?.55*alpha:alpha,sprint:g.sprint,cycle:(g.cycle+.75)%1,lean:g.lean,recoil:pulse(t-g.hurt,-.01,.036,.21)});
  c.restore();return ok;
 }
 G.Q72Art={draw,walk,rig,actor,ready};
})();

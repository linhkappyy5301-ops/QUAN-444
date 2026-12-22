// Local transformation light, drawn in the actor's depth pass. Use the same
// committed event, clock and world projection as the combat cels in vfx59.
(()=>{
 'use strict';
 const G=globalThis,ink=G.Q60Ink,fx=G.Q59FX,juice=G.Q4J?.state;
 if(!ink||!fx||!juice||typeof actor57!=='function')return;
 const tau=Math.PI*2,cl=x=>Math.max(0,Math.min(1,x)),out=x=>1-(1-cl(x))**3;
 const fall=(t,a,b)=>1-cl((t-a)/(b-a));
 const poly=(c,col,...p)=>{
  c.beginPath();c.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
  c.closePath();c.fillStyle=col;c.fill();
 };
 function halo(c,x,y,w,h,rgb,alpha){
  if(alpha<.01||w<=0||h<=0)return;
  c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=alpha;
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,rgb);g.addColorStop(.43,rgb+'75');g.addColorStop(1,rgb+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 function ray(c,x,y,r,ink){
  poly(c,ink,x-r,y,x-.12*r,y-1,x,y-.44*r,x+.12*r,y-1,x+r,y,x+.1*r,y+1,x,y+.44*r,x-.12*r,y+1);
 }
 function disc(c,x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill();
 }
 function moon(c,t){
  const grow=out(t/.22),wane=out((t-.41)/.60),r=30+23*grow;
  c.save();c.translate(-9*grow,-38-32*grow-13*wane);
  halo(c,0,0,r*1.96,r*1.96,'#f73217',.95);
  const face=c.createLinearGradient(-20,-r,11,r);
  face.addColorStop(0,'#ffb359');face.addColorStop(.27,'#ff4d25');
  face.addColorStop(.72,'#ad1222');face.addColorStop(1,'#410d23');
  disc(c,0,0,r+1.3,'#ffad63');disc(c,0,0,r,face);
  c.save();c.clip();
  // Thin cloud bands slide beneath the red rim. The face and hooked lamp
  // in silhouette come from the actual character sprite painted over it.
  for(let i=0;i<8;i++){
   const x=(i*43%99)-60+t*(6+i),y=i*12-39;
   poly(c,i%2?'#73172c47':'#ffdb8542',x-48,y+3,x-4,y-2,x+38,y,x+9,y+2);
  }
  const cover=-r*(2.13-1.98*wane);
  disc(c,cover,6,r*1.04,'#170e22de');c.restore();
  c.save();c.rotate(-.43);
  for(let i=0;i<3;i++){
   const s=(i+1)*.4,rot=out((t-i*.034)/.46);
   c.lineWidth=i===0?1.75:.8;c.strokeStyle=i===0?'#ffcd87':'#ff6938';
   c.beginPath();c.arc(0,0,r+4+i*4,3.01+s+rot,3.18+s+rot*2.35);c.stroke();
  }
  c.restore();c.restore();
  for(let i=0;i<15;i++){
   const u=cl((t-.018*i)*1.41);
   if(!u||u>=1)continue;
   const x=(i%2?1:-1)*(18+i*31%37+u*26),y=-4-(54+i*17%92)*u+19*u*u;
   const h=(1-u)*(3+i%6);
   poly(c,i%3?'#ff7f32':'#ffdd91',x-1,y+h,x+.5,y,x+2,y-h,x+1,y+h*.3);
  }
 }
 function exposure(c,t,side,evo){
  if(t<0)return;
  const u=out(t/.31),dim=fall(t,.29,.78),bright=fall(t,0,.13);
  if(dim<=0)return;
  c.save();c.translate(side*(12+50*u),-34-38*u+42*t*t);
  c.rotate(side*(.05+.30*u+.28*t));c.globalAlpha*=dim*(.44+.46*u);
  const page=c.createLinearGradient(-19,-26,19,27);
  page.addColorStop(0,'#fffce1');page.addColorStop(1,'#bc7533');
  c.fillStyle='#1c1420';c.fillRect(-21,-27,42,55);
  c.fillStyle=page;c.fillRect(-20,-26,40,52);
  c.fillStyle='#262031';c.fillRect(-17,-23,34,40);
  c.save();c.beginPath();c.rect(-17,-23,34,40);c.clip();
  // Use the two forms of the worn camera outfit, regardless of the skill preset.
  c.save();c.translate(0,22);
  try{G.Q73Rig?.draw(c,{i:1,skin:G.Q16Skins?.current(1),evo,move:'idle',poseOnly:true,still:true,height:45,face:1})}
  finally{c.restore()}
  c.fillStyle='#ffb95b40';c.fillRect(-17,-23,34,40);
  c.globalAlpha*=bright;c.fillStyle='#fffcd6';c.fillRect(-17,-23,34,40);
  c.restore();
  c.fillStyle='#6b3f23';for(let i=0;i<3;i++)c.fillRect(-16+3*i,20,1.5,3);
  c.restore();
 }
 function camera(c,t){
  // Mechanical stops coincide with the slaps in foley59 (0 and 214 ms).
  const hit=Math.max(fall(t,0,.105),t>=.214?fall(t,.214,.325):0);
  const a=.17+out(t/.4)*.52,r=42+12*out(t/.16),hole=35-23*hit;
  c.save();c.translate(0,-43);halo(c,0,0,92,79,'#ffb638',.54+hit*.4);
  c.rotate(a);
  for(let j=0;j<8;j++){
   c.rotate(tau/8);
   poly(c,'#211a24e0',hole,0,r,-18,r,18,hole*.707,hole*.707);
   poly(c,'#9b582e',hole,0,r,-18,r,12,r-5,10);
   poly(c,'#ffe293',hole,0,r,-18,r,-16);
   c.beginPath();c.arc(0,0,r+6,.04,.72);c.strokeStyle='#ffc358';c.lineWidth=1.2;c.stroke();
  }
  c.restore();
  exposure(c,t,-1,false);exposure(c,t-.214,1,true);
  if(hit>0){halo(c,28,-49,56,26,'#ffdf87',hit);ray(c,28,-49,51*hit,'#fff8db')}
 }
 function shard(c,t,x,y,h,w,angle){
  if(t<=0||t>=.88)return;
  const u=out(t/.23),f=out((t-.38)/.50),z=h*(u-.43*f);
  c.save();c.translate(x,y-34*f);c.rotate(angle*(.64+.36*u)+f*.15);c.globalAlpha*=fall(t,.47,.88);
  const g=c.createLinearGradient(-w,0,w,-z);
  g.addColorStop(0,'#123b74e6');g.addColorStop(.57,'#4da9d7e3');g.addColorStop(1,'#d8ffff');
  poly(c,g,0,0,-w,-z*.57,-w*.68,-z*.83,0,-z,w,-z*.65,w*.72,-z*.33);
  poly(c,'#c7ffff8c',0,0,-w,-z*.57,-w*.68,-z*.83,-w*.23,-z*.59);
  poly(c,'#2553b6a4',0,0,-w*.23,-z*.59,w,-z*.65,w*.72,-z*.33);
  poly(c,'#b5caffd0',0,0,w*.72,-z*.33,w,-z*.65);
  poly(c,'#a2efff',-w*.68,-z*.83,0,-z,w,-z*.65,-w*.23,-z*.59);
  poly(c,'#edffff',-w*.68,-z*.83,0,-z,-w*.23,-z*.59);
  poly(c,'#ddfffa',-w,-z*.57,-w*.68,-z*.83,-w*.81,-z*.57,0,0);
  const shine=cl(1-Math.abs(t-.23)/.21);
  halo(c,0,-z,w*2,w*2,'#93eeff',shine);
  if(shine>.1)ray(c,0,-z,12*shine,'#f7ffff');
  c.restore();
 }
 function quartz(c,t){
  halo(c,-19,-52,84,82,'#46baff',.68*fall(t,.38,.79));
  // One group for each of the three glass transients. Unequal depths
  // and lengths keep the upper edge of Linh's bow unobstructed.
  shard(c,t,-9,-7,118,14,-.30);
  shard(c,t-.09,-14,-3,98,11,-.75);
  shard(c,t-.09,12,-5,88,10,.44);
  shard(c,t-.21,-19,-2,71,9,-1.05);
  shard(c,t-.21,22,1,60,8,.86);
 }
 // Hand-inked silhouettes at the same 24 fps as the three original cels.
 // Coordinates are local to the soles. Preserve the clear centre of the pose.
 function line(c,col,w,...p){
  c.beginPath();c.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
  c.lineWidth=w;c.strokeStyle=col;c.stroke();
 }
 function swallow(c,t){
  // The three whistles place a broken flight path, then the wings eclipse it.
  const lift=out(t/.33),bank=out((t-.47)/.48);
  c.save();c.translate(-5+bank*20,-34-lift*10-bank*12);
  c.scale(.55+.45*lift,.12+.88*lift-.76*bank);
  const gold='#ffc635',hot='#ffffbb',blue='#11244a';
  halo(c,-9,-3,111,65,'#2379ff',.68);
  poly(c,blue,-21,-15,4,-9,16,-18,12,-2,-12,13,-31,13);
  line(c,hot,2,-51,-17,-25,-8,-6,7,21,-11);
  poly(c,blue,-6,4,-56,-40,-117,-69,-79,-26,-88,-26,-43,5,-52,8,-22,15);
  poly(c,blue,-11,0,22,-42,84,-75,64,-48,70,-50,46,-22,54,-23,21,3);
  poly(c,gold,-14,-1,-60,-41,-117,-69,-70,-27,-92,-32,-47,-2,-63,-17,-42,-12,-72,-37);
  poly(c,gold,0,-1,21,-43,87,-77,54,-44,67,-50,34,-17,43,-36,30,-29,47,-50,26,-36);
  poly(c,'#5195ff',-18,2,-68,-28,-47,-9,-59,-12,-19,13);
  poly(c,'#5195ff',1,-2,33,-28,28,-11,51,-24,19,1);
  line(c,hot,2,-13,-3,-51,-34,-46,-30,-109,-66);
  line(c,hot,2,2,-7,24,-42,76,-70);
  // Notches leave dark gaps between individual feathers.
  line(c,'#fff7b9',1.4,-38,-19,-24,-7,-14,-4,-1,7);
  line(c,'#82e6ff',1.6,10,-6,18,-18,20,-13,38,-37);
  poly(c,blue,-91,-46,-75,-35,-87,-42,-83,-36);
  for(let i=0;i<3;i++){
   const a=t-[.04,.152,.281][i];if(a<0)continue;
   const x=[-90,58,-61][i],y=[-54,-57,-13][i];
   ray(c,x,y,3+15*fall(a,0,.24),hot);
  }
  c.restore();
  for(let j=0;j<2;j++){
   const x=-137-12*j+bank*63,y=-33+21*j;
   line(c,j?gold:hot,1.7,x,y,x+52,y-9,x+43,y-2,-13,-37+j*4);
  }
 }
 const beats=[.018,.096,.173,.242,.298,.34];
 function moth(c,t){
  // The brass latch opens, six wingbeats carry embers from the flame.
  const open=out(t/.32),fold=out((t-.54)/.47);
  c.save();c.translate(0,-46-17*open-11*fold);
  const amber='#ffba53',edge='#e39eff',night='#230f32';
  halo(c,0,0,124,80,'#9832ed',.83);
  c.lineWidth=1.5;c.strokeStyle=amber;
  c.beginPath();c.arc(0,0,22+32*open,-Math.PI*.94,-Math.PI*.06);c.stroke();
  ray(c,0,-22-32*open,11,'#fff7a5');
  for(const side of [-1,1]){
   c.save();c.scale(side*(.17+.83*open-.52*fold),1);c.rotate(-.11*open+.28*fold);
   line(c,amber,1.6,0,-10,18,-39,27,-44);
   poly(c,edge,3,-6,37,-33,76,-38,100,-31,87,-16,81,-17,77,-6,67,-6,59,5,47,8,60,17,54,34,43,37,34,57,36,36,15,25);
   poly(c,night,4,-5,38,-31,76,-36,96,-30,86,-18,79,-19,76,-8,65,-8,57,3,41,7,57,18,52,32,41,35,36,46,38,34,16,23);
   poly(c,'#753397',9,0,38,-29,72,-34,45,-16,82,-24,47,-2,30,2,51,22,27,18);
   line(c,'#c375d8',1.3,17,-8,47,-18,73,-20,88,-27);
   line(c,amber,1.2,54,3,66,-11,73,-10,78,-22);
   disc(c,52,-13,11,night);disc(c,52,-13,8.2,amber);disc(c,52,-13,5.4,'#5b1837');
   disc(c,53,-15,2.8,'#fffcab');disc(c,45,24,3.2,amber);
   c.restore();
  }
  for(let j=0;j<6;j++){
   const a=t-beats[j];if(a<0)continue;
   const x=(j%2?1:-1)*(19+out(a*1.7)*(80-8*j)),y=28-a*104-4*j;
   ray(c,x,y,3+6*fall(a,0,.65),'#ffdc71');
  }
  c.restore();
 }
 function river(c,t){
  // Vọng Âm's single leaning pylon reflected in a coil of black ink.
  const rise=out(t/.33),lunge=out((t-.24)/.35),falling=out((t-.59)/.44);
  c.save();c.translate(0,-19);c.scale(1,.15+.85*rise);
  const jade='#89ffdf',black='#071723';
  halo(c,0,-38,123,74,'#14b9b8',.68);
  for(let j=0;j<6;j++){
   const x=-97+13*j;
   line(c,'#73d9e0',1.2,x,-24-j, -25-j*2,-101+j*8,87-j*14,-36+j);
  }
  poly(c,black,-53,-22,-25,-117,-21,-117,-39,-22);
  line(c,jade,2,-49,-25,-24,-115,-41,-25);
  ray(c,-23,-115,9,'#ff8058');
  line(c,jade,2,-104,-22,-24,-29,88,-37);
  for(let i=0;i<8;i++)disc(c,-91+i*24,-26-i*2,1.65,'#ffe7a1');
  c.save();c.translate(0,falling*25);c.lineJoin='round';c.lineCap='round';
  const x=6+lunge*67,y=-42-35*lunge;
  c.beginPath();c.moveTo(-101,5);c.bezierCurveTo(47,40,133,-29,2,-16);
  c.bezierCurveTo(-88,-2,-83,-73,-46,-74);c.bezierCurveTo(-9,-77,x-42,y-25,x,y);
  for(const [w,col] of [[13,jade],[10,black]]){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  // A row of receding plates picks up the city lights.
  for(let i=0;i<7;i++){
   const a=i*.34;
   const u=-44-23*Math.sin(a),v=-47-25*Math.cos(a);
   line(c,'#369393',1.3,u-3*Math.sin(a),v-3*Math.cos(a),u+2,v+1);
  }
  poly(c,jade,x-23,y+4,x-11,y-13,x+14,y-11,x+23,y-2,x+1,y+1,x+15,y+10,x-8,y+7);
  poly(c,black,x-18,y+3,x-10,y-11,x+13,y-9,x+19,y-4,x-4,y,x+8,y+7,x-7,y+5);
  poly(c,'#fffbd8',x+9,y-3,x+14,y-3,x+10,y+4);
  ray(c,x+1,y-6,7,'#ffe781');
  c.restore();c.restore();
 }
 const motifs=[moon,camera,quartz,swallow,moth,river],colors=['#fe4a23','#ffc45d','#73d5ff','#ffcd4c','#bd69ee','#55ffe0'];
 const drawActor=actor57,other=ink.paint;
 // The light is composited behind the hero. Let any future characters
 // without a signature keep the fallback effect in the foreground pass.
 ink.paint=function(c,e,k){
  return e.kind==='evolve'&&motifs[e.i]?true:other.apply(this,arguments);
 };
 actor57=function(i,o,t,q,pose,h,moving,alpha,isPlayer){
  // The two ultimate costumes already paint a custom silhouette in this pass.
  if(isPlayer&&mode==='play'&&over>0&&!juice.reduce&&motifs[i]&&!(G.Q83&&fx.cosmetic?.(i))){
   const e=fx.evolution(i),own=i===2&&G.Q30He?.burst();
   if(e){
    const age=Math.floor(e.age*24+1e-6)/24;
    const opacity=fall(age,.58,.99);
    if(opacity>0){
     const [x,y]=pr(o.x,o.y);
     ctx.save();
     try{
      ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=opacity;
      halo(ctx,x,y+1,82,23,own?G.Q30He.color(colors[i]):colors[i],.64);
      ctx.translate(q[0],q[1]);ctx.scale(e.dir||1,1);
      (own||motifs[i])(ctx,age);
     }finally{ctx.restore()}
    }
   }
  }
  return drawActor.apply(this,arguments);
 };
})();

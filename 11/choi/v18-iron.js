// Quận 444 · Three machines driven entirely by the actor's local pose clock.
// Drawing units are hundredths of a standing Duy, anchored at the soles.
(()=>{
'use strict';
const {sin,cos,PI,abs,min,max,floor}=Math,TAU=2*PI;
const sat=u=>min(1,max(0,u)),out=u=>1-(1-sat(u))**3;
const rnd=i=>{let z=Math.imul(i+1777,0x1b873593);z=Math.imul(z^(z>>>13),0x85ebca6b);return ((z^(z>>>16))>>>0)/4294967296};
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const ink='#100e17',gold='#ffb533',cream='#fff2a8',red='#f02337',orange='#ff5314';
const paths=new Map(),echoes=new Map(),plates=new Map();
// A silhouette is sampled from the same skin and form as the caster. Never
// record the stage or a previous frame, even if a rival wears the same skin.
function shadow(evo,move,step){
 const id='hac-hoa',key=+evo+move+step;
 if(echoes.has(key))return echoes.get(key);
 const cv=document.createElement('canvas');cv.width=348;cv.height=244;cv.v10Inked=true;
 const g=cv.getContext('2d');
 g.save();g.translate(144,226);
 const ready=window.Q16Skins?.draw(g,{i:0,skin:id,evo,poseOnly:true,move,step,height:200,progress:.43,span:168,face:1,time:.24});
 g.restore();
 if(!ready)return null;
 g.globalCompositeOperation='source-atop';
 const grad=g.createLinearGradient(0,35,0,234);
 grad.addColorStop(0,'#1b0e1b92');grad.addColorStop(.53,'#0d0712b4');grad.addColorStop(1,'#8c001fe3');
 g.fillStyle=grad;g.fillRect(0,0,348,244);
 g.globalCompositeOperation='destination-out';
 for(let j=0;j<42;j++)g.fillRect(20,26+192*rnd(j),54+124*rnd(87+j),1+3*rnd(43+j));
 echoes.set(key,cv);return cv
}
function draw(c,o){
 const {id,kind='ult',step=0,evo=false}=o;
 if(!['hip-hop','qua-tai','hac-hoa'].includes(id)||!['attack','dash','skill','support','evolve','ult'].includes(kind))return false;
 const still=o.still||reduce.matches,t=still?.4:sat(o.progress??.4);
 if(!t||t===1)return false;
 const front=o.layer!=='back',back=o.layer!=='front',scale=(o.height||75)/100;
 const attack=kind==='attack',dash=kind==='dash',skill=kind==='skill',help=kind==='support',morph=kind==='evolve',ult=kind==='ult';
 const u=out((t-.06)/.42),fall=sat((t-.54)/.46),kick=sin(PI*sat((t-.17)/.37)),power=evo?1.09:1;
 const phase=t*TAU;
 function at(x,y,r,s,f,sy=s){
  c.save();c.translate(x,y);c.rotate(r);c.scale(s,sy);f();c.restore()
 }
 function fade(a,f){const v=c.globalAlpha;c.globalAlpha*=sat(a);f();c.globalAlpha=v}
 function poly(d,fill,edge,w=1.5){
  let p=paths.get(d);
  if(!p){p=new Path2D(d);paths.set(d,p)}
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p)}
 }
 function line(d,col,w){poly(d,null,col,w)}
 function stroke(col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()}
 function ring(r,a,b,col,w){c.beginPath();c.arc(0,0,r,a,b);stroke(col,w)}
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function glow(x,y,r,col,k=1){
  c.save();c.translate(x,y);c.scale(1,k);c.globalCompositeOperation='lighter';
  const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(.45,col+'64');g.addColorStop(1,col+'00');
  box(-r,-r,r*2,r*2,g);c.restore()
 }
 // Cache worn metal at a fixed pixel pitch. Only the hardware is baked.
 // Cones, wheels, rods, hot faces and steam keep their own motion clocks.
 function plate(key,w,h,paint){
  let im=plates.get(key);
  if(!im){
   im=document.createElement('canvas');im.width=w*2;im.height=h*2;im.v10Inked=true;
   const save=c;c=im.getContext('2d');c.translate(w,h);c.scale(2,2);c.lineJoin='bevel';
   paint();
   c.globalCompositeOperation='source-atop';
   for(let j=0;j<w*h/6;j++){
    const x=floor((rnd(j*4)-.5)*w),y=floor((rnd(j*4+1)-.5)*h);
    box(x,y,1.8*rnd(j*4+2),.72,j%4?'#200d1b78':'#ffdc9873')
   }
   c=save;plates.set(key,im)
  }
  c.drawImage(im,-w/2,-h/2,w,h)
 }
 // Ballistic fragments. Seed in local space so a frozen frame stays still.
 function spray(x,y,n,p,angle,spread,len,a,b,gravity=30){
  if(p<=0||p>=1)return;
  fade(1-p*p,()=>{
   for(let j=0;j<n;j++){
    const v=rnd(j+19),r=angle+spread*(rnd(j)-.5),d=(.16+.84*v)*len*out(p*.68);
    const dx=cos(r)*d,dy=sin(r)*d;
    const X=floor(x+dx),Y=floor(y+dy+gravity*p*p);
    c.beginPath();c.moveTo(X,Y);c.lineTo(X-dx*.22*(1-p),Y-dy*.22*(1-p));stroke(a,1+2*rnd(j+65));
    box(X,Y,1+v,1+v,b)
   }
  })
 }
 function jetLines(x,y,len,dy,col,num=10){
  for(let j=0;j<num;j++){
   const w=(.17+.72*rnd(j+31))*len;
   box(floor(x-len*((rnd(j)+t*1.3)%1)*.45),floor(y+(rnd(j+7)-.5)*dy),-w,1+(j%3===1),col)
  }
 }
 function vinyl(){
  dot(0,2,25,ink);dot(0,0,24.5,gold);dot(0,0,23,ink);
  for(let i=10;i<23;i+=2.4){
   ring(i,0,TAU,'#474053',.88);
   for(let j=0;j<2;j++){
    const r=j*PI+phase*1.7+i*.016;
    ring(i,r,r+.53,'#b1929c',1.5);ring(i,r+.71,r+.93,'#f9c671',1)
   }
  }
  dot(0,0,9.4,'#e14328');dot(0,0,7.4,gold);
  ring(5,phase*2,phase*2+3.2,'#af301c',3);dot(0,0,2.3,ink);
  ring(25,-.3+phase,1.4+phase,cream,1.7)
 }
 function cone(){
  dot(0,0,22,ink);dot(0,0,20,'#9c522f');dot(0,0,18,gold);dot(0,0,16,ink);
  const throb=sin(phase*3.1);
  dot(0,0,12+throb,'#4b4348');dot(0,1,10+throb,ink);
  ring(14+throb,3.3,5.5,'#ffdf9c',1.3);
  dot(0,0,7+1.7*throb,'#b14a22');dot(-.8,-1,5.5+1.7*throb,gold);
  ring(4+throb,3.1,4.9,cream,1.8);
  for(let j=0;j<6;j++)dot(19*cos(j*PI/3),19*sin(j*PI/3),.92,ink)
 }
 function boom(){
  plate('deck',138,106,()=>{
  line('M-35 -23V-36H34V-23',ink,8);line('M-35 -23V-36H34V-23','#a37b62',4);
  line('M-27 -37H19',cream,1.4);line('M23 -26L54 -50',ink,2.8);line('M24 -26L54 -50','#dfbd8e',1);
  poly('M-62 -24L-50 -31H57L65 -24V25L57 34H-53L-62 26Z','#884026',ink,3);
  box(-59,-24,119,51,ink);box(-57,-22,113,47,'#534046');
  line('M-61 18V-23H57M11 28H53',gold,2);
  for(let i=0;i<8;i++)box(i*6-25,-29,4,3,i<2?'#e5452e':'#d29e5f');
  for(const s of [-1,1]){
   for(const b of [-1,1]){
    dot(s*54,b*20,2.4,ink);dot(s*54,b*20,1.1,'#d5ab83');
    box(s*59,b*21,3,6,'#9b5438')
   }
   for(let i=0;i<11;i++)box(58*s,i*3-14,2,1.5,gold)
  }
  box(-10,-20,20,41,ink);
  box(-9,4,18,12,'#c58d69');box(-7,6,14,7,'#221720');
  dot(-4,9,2,cream);dot(4,9,2,cream)
  });
  for(const s of [-1,1])at(34*s,1,0,1,cone);
  for(let i=0;i<5;i++){
   let amp=2+floor(4*abs(sin(phase*2+i*.93)));
   for(let j=0;j<amp;j++)box(-9+4*i,-2-3*j,2.8,2,j>3?'#ff5426':gold)
  }
 }
 // Pressure travels out from the speaker cone. Offset its broken ridges
 // at the top and bottom so the hit reads as a plane moving in depth.
 function bass(x,y,p,sz){
  if(p<0||p>1)return;
  fade(1-p**2,()=>at(x+69*p,y,0,sz*(.37+out(p)*.68),()=>{
   glow(0,0,28,'#803018',2);
   for(let j=0;j<3;j++){
    c.beginPath();c.moveTo(-12*j,-58+8*j);c.bezierCurveTo(29-14*j,-35,31-14*j,34,3-12*j,58-9*j);
    stroke('#bc371c',6-j);stroke(j?gold:cream,3-j*.65)
   }
   for(let j=0;j<12;j++){
    const dy=j*7-37;
    box(25-dy*dy*.008,dy,4+9*rnd(j),2,gold)
   }
  }))
 }
 function music(){
  const beat=step===2,sg=step===1?-1:1;
  if(attack){
   const x=24+(beat?58:45)*u+12*fall,y=-45+(beat?0:sg*(15-29*u));
   if(back){glow(x,y,34,'#c75619');if(beat)bass(46,-44,t,.56)}
   if(front){
    at(x,y,beat?-.03:sg*-.56,power*(beat?1:.74)*(.5+.5*u),()=>{
     jetLines(-7,0,45,21,'#f68428ac',6);
     at(0,0,0,1,vinyl,.42+.33*kick)
    });
    spray(x+15,y,beat?18:10,(t-.13)/.86,-.46,2.65,42,gold,cream)
   }
   return
  }
  if(back){
   glow(10,-7,80,'#cc5421',.25);
   if(dash){
    jetLines(-6,-32,92,51,'#ff992d');
    if(evo)jetLines(-34,-40,74,29,'#fce495',6);
    for(let j=0;j<3;j++)at(-25-j*26-t*26,-11-18*j,.25-j*.18,.84-j*.13,vinyl,.32)
   }else if(skill){
    for(let j=2;j>=0;j--){
     const p=sat(t*1.12-.075*j);
     if(!p)continue;
     const x=13+(aimX+37)*sin(PI*p),y=-40+aimY*sin(PI*p)-sin(TAU*p)*(33-j*23);
     glow(x,y,30,'#913b1a');
     at(x,y,-.4+j*.32,power*(.72+.19*j)*out(p*5),()=>{jetLines(0,0,42,17,gold,6);vinyl()},.48+.34*kick)
    }
   }else if(ult){
    const x=21+51*u+12*fall;
    glow(x,-53,84,'#bb482b');jetLines(x,-40,86,60,'#e8962c');
    at(x,-55-7*kick,-.1+.16*fall,power*(.48+.35*u+.1*kick),boom);
    bass(x+29,-48,(t-.09)*1.91,.96);bass(x+28,-48,(t-.4)*2.1,.81)
   }else{
    for(const s of [-1,1])at(s*(26+30*u),morph?-51-24*u:-33,-s*.18,power*(.46+.45*u),()=>{
     glow(0,0,39,'#b03c24');cone()
    });
    if(morph)at(0,-110,.04,1.51*u,vinyl,.48*u);
    else at(53+53*t,-51-30*sin(PI*t),.83,1,()=>{
     line('M0 17Q-3 31 14 45T-2 73',ink,3);
     poly('M-6 -4L-4 19H4L6 -4Z','#413443',gold);dot(0,-8,10,ink);dot(0,-8,8,gold);
     for(let j=0;j<4;j++)box(-6,-13+3*j,12,1.5,'#9c4823')
    })
   }
  }
  if(front){
   const x=dash?-18:ult?88:skill?98:0;
   if(!dash&&!skill)for(let i=-12;i<=12;i++){
    const h=2+abs(sin(i+phase*3))*14;
    for(let j=0;j<h;j+=4)box(x+i*5,2-j,3.5,2.7,j>8?cream:gold)
   }
   if(ult)bass(x+18,-48,(t-.63)*2.7,.98);
   if(skill)bass(aimX,-44+aimY,(t-.46)*2.1,.7);
   spray(x,-5,19,t,-1.45,2.8,54,gold,cream)
  }
 }
 // Exhausts share one nozzle axis. Hot core closes before fuel haze and
 // ballistic cinders settle. Steam uses colder edges than soot.
 function smoke(x,y,n,r,steam=false,seed=0){
  for(let j=0;j<n;j++){
   const i=j+seed*83,p=(t*1.38+rnd(i))%1;
   const X=x+r*(rnd(i+21)-.51)*(.34+p),Y=y-p*r*(.72+rnd(i+7));
   const b=(.04+.23*p)*r;
   fade(.72*(1-p),()=>at(X,Y,p*1.45+rnd(i)*2,b,()=>{
    poly('M-.93 .25Q-1.45 -.21 -.85 -.67Q-.84 -1.42 -.04 -1.18Q.58 -1.58 .69 -.81Q1.36 -.55 .85 .13Q1.1 .86 .29 .76Q-.6 1.18 -.93 .25Z',steam?'#c3afa0':'#36202a');
    poly('M-.81 -.24Q-1.02 -.56 -.61 -.62Q-.6 -1.24 -.08 -.99Q.37 -1.42 .53 -.78Q.05 -.78 .12 -.26Q-.44 -.63 -.81 -.24Z',steam?'#ffe5b7':'#805042')
   }))
  }
 }
 function fire(x,y,r,s,seed=0){
  at(x,y,r,s,()=>{
   glow(-13,0,33,'#fd4010',.48);
   for(let j=0;j<8;j++){
    const len=20+33*rnd(j+5+seed*15)+10*cos(phase*5+j+seed);
    const Y=9*sin(j*4+.7),b=3+4*rnd(j+seed*13);
    c.beginPath();c.moveTo(2,Y-b);c.lineTo(-len*.51,Y-b*.7);c.lineTo(-len*.44,Y-b*1.5);
    c.lineTo(-len,Y+4*sin(phase*4+j));c.lineTo(-len*.33,Y+b);c.lineTo(0,Y+b);
    c.fillStyle=j<4?'#dc2313':orange;c.fill()
   }
   poly('M4 -7L-26 -9L-16 -5L-41 0L-28 1L-31 6L-19 4L-28 8L4 6Z',gold);
   poly('M1 -4L-15 -4L-12 -2L-24 0L0 4Z','#fff9c2')
  })
 }
 function piston(){
  plate('cylinder',78,34,()=>{
  poly('M-36 -15H-6L3 -11H22V11H3L-6 15H-36Z','#542b24',ink,3);
  box(-29,-10,28,19,'#271f23');box(-32,-9,30,5,'#955440');
  for(let j=0;j<5;j++){
   box(-30+6*j,-12,3,21,ink);box(-30+6*j,-11,2,18,orange);box(-30+6*j,-8,2,4,cream)
  }
  box(3,-9,17,17,'#80706a');box(3,-7,17,4,'#ffda8a');
  poly('M13 -14L24 -15L31 -9V9L24 15L13 14Z','#c95a27',ink,2.5);
  line('M17 -13L23 -13L28 -9V8L25 11',cream,2);box(15,-5,7,10,ink);dot(19,0,2,gold)
  })
 }
 function train(){
  // Staggered blast pipes, hot slats, three counterweighted wheels.
  plate('boiler',136,98,()=>{
  for(let j=0;j<3;j++)at(6-j*19,-24,-.14*j,1,()=>{
   poly('M-8 11L-7 -13L-10 -19H9L6 -13L8 11Z','#513028',ink,3);
   box(-7,-15,13,3,gold);box(-5,-10,3,15,orange)
  });
  poly('M-62 -17L-48 -28H25L39 -9V22H-60Z','#38272b',ink,4);
  box(-55,-25,73,5,'#a96235');box(-38,-22,62,2,'#ffd171');
  for(let j=0;j<7;j++){
   box(-48+10*j,-16,6,17,ink);box(-46+10*j,-15,3,13,orange);box(-46+10*j,-13,2,7,cream)
   dot(-45+10*j,-22,1.65,ink);dot(-45+10*j,-22,.83,gold)
  }
  line('M-55 -17V4H25M22 -24L27 -19',gold,1.65);
  });
  for(let j=0;j<3;j++)at(11-j*24,15,phase*2,1,()=>{
   dot(0,0,14,ink);dot(0,0,12,'#85402c');ring(10,0,TAU,orange,2);
   for(let i=0;i<6;i++)at(0,0,i*PI/3,1,()=>box(0,-10,2,11,ink));
   dot(0,0,4,gold)
  });
  box(-38+6*cos(phase*2),14+6*sin(phase*2),49,4,'#e69148');
  poly('M20 -26L33 -22L48 2L59 26L17 21L24 4Z','#883c29',ink,3);
  line('M23 -23L32 -20L46 5L55 23M23 20L26 8L45 10',gold,2.5);
  for(let j=0;j<4;j++)line(['M25 19L28 10','M32 20L34 11','M41 21L40 12','M50 22L46 13'][j],ink,3);
  dot(33,-6,10,ink);dot(33,-6,8,orange);dot(33,-6,5,cream);glow(36,-6,22,'#ff841e')
 }
 function engine(){
  if(back){
   glow(20,-5,100,'#de4214',.21);
   if(attack||dash||skill){
    const j=power*(dash?1.2:attack?.55:.83);
    smoke(-52,-19,9,48);
    for(let s=0;s<(attack?1:3);s++)fire(-12,-27-12*s,.14-s*.12,j*(.62+.5*u));
    jetLines(-20,-35,56,45,'#ee662c96')
   }
   if(skill){
    const x=4+(aimX-34)*u+67*sat((t-.34)/.66),y=-33+aimY*u;
    smoke(x-21,y-33,16,57);
    fire(x-42,y,0,1.32);at(x,y,-.08+.06*u,power*(.68+.32*u),train);
    glow(x+27,y,39,'#c43711');
    for(let j=0;j<4;j++)fire(x-29-j*17,y+30,PI/2-.52,.26+.16*rnd(j),j)
   }else if(help||morph){
    for(const s of [-1,1]){
     smoke(51*s,-12,9,48,true,s+2);
     at(s*(morph?47:61)*u,-28-(morph?43:8)*u,s*(morph?.53:1.34),power,()=>{
      fire(0,19,PI*.5,morph?1.18:.56);at(0,0,-PI*.5,morph?.92:.72,piston)
     })
    }
    if(morph)for(let j=0;j<2;j++)fire(-4,-53,PI/2+(j?-.23:.23),1.38*kick,j)
   }
   if(ult){
    glow(aimX,aimY-22,96,'#d43617',.68);
    for(let j=0;j<8;j++){
     const x=aimX-61+j*17,y=aimY+(j%3-1)*4,p=out((t-j*.022)*3.3);
     smoke(x,y-24,5,74,true,j);
     const tongue=(.48+.83*rnd(j+21))*(1+.29*cos(phase*3+j));
     fire(x,y,PI/2+.18*sin(phase+j),power*p*tongue*(1-.61*fall),j)
    }
    // Three pressure surges in the same rhythm as the field damage.
    for(const atTime of [.32,.58,.79]){
     const p=(t-atTime+.14)/.33;
     if(p<=0||p>=1)continue;
     for(const s of [-1,1]){
      fire(aimX+s*34*p,aimY-1,PI/2+s*.28,(1.61-.6*p)*sin(p*PI),s+7);
      spray(aimX+s*32,aimY-22,14,p,-1.5+s*.4,1.7,117,orange,cream)
     }
    }
   }
  }
  if(front){
   if(attack){
    const r=[-.43,.36,-.06][step],s=(step===2?1.04:.77)*power;
    at(24+(step===2?42:32)*u,-39+r*(u-.24)*32,r,s,()=>{
     fire(-9,0,0,.51);piston();glow(29,0,24,'#f04d14')
    });
    spray(77,-39,17,(t-.18)/.85,r,3,53,orange,cream)
   }else{
    const x=ult?aimX+21:skill?aimX+41*fall:dash?-15:0;
    if(skill||ult){
     jetLines(x+14,aimY-4,94,9,orange,9);
     for(let j=0;j<3;j++)spray(x-32*j,aimY-3,12,(t-.1*j)*1.3,-1.6,2.46,57,orange,cream)
    }else{
     for(const s of [-1,1])spray(x+19*s,-3,11,t,-1.54+s*.52,1.2,dash?46:89,orange,cream)
    }
   }
  }
 }
 function duplicate(x,y,move,s,a,rev=1,j=0){
  const im=shadow(evo,move,j);
  if(!im)return;
  fade(a,()=>at(x,y,0,s*rev,()=>{
   jetLines(-8,-44,63,49,'#53051b',11);
   c.drawImage(im,-72,-113,174,122);
   for(let k=0;k<6;k++)box(-40,-28-7*k,20+29*rnd(k+2),1,'#e22134aa')
  },s))
 }
 function cut(x,y,r,s,mirror=1){
  at(x,y,r,s,()=>{
   const d='M-51 16Q-1 24 51 -20Q33 1 7 10L24 5Q-11 24 -51 16Z';
   poly(d,'#27081a',ink,4);poly(d,red);
   line('M-31 17Q9 16 42 -12','#ffbd9a',1.75);
   line('M-9 23L9 17M-45 12L-19 11M21 -4L48 -21','#b71730',1);
   for(let i=0;i<6;i++)box(i*7-24,21-i,2,rnd(i)*9,'#930d24')
  },s*mirror)
 }
 function claws(x,y,r,s,p,reverse=1){
  if(p<=0||p>=1)return;
  fade(1-sat((p-.72)*4),()=>{
   glow(x,y,43*s,'#9b0924');
   for(let j=-1;j<2;j++){
    const b=out((p-.06*(1+j))*3.4);
    if(b)cut(x+j*3,y+j*12*s,r+j*.08,s*b*(j?.9:1.09),reverse)
   }
   spray(x+18,y,21,p,r-.53,3.9,58*s,red,'#ffb78a',38)
  })
 }
 function night(){
  const x=aimX,y=aimY-44;
  if(back){
   if(ult||skill){
    glow(x,y,66,'#59031a',.79);
    // Cross the target first, then send a counter-facing twin back through it.
    const first=out((t-.055)/.45),second=out((t-.34)/.43);
    if(ult)smoke(x,-8,18,77);
    duplicate(-30+(x+87)*first,(y+45)*first-9*sin(first*PI),'dash',.96,1-sat((t-.5)*4));
    if(second)duplicate(x+71-123*second,y+43-14*sin(second*PI),'attack',.96,second,-1,1);
    if(ult&&t>.46)duplicate(x-100+139*out((t-.46)*2.25),y+42,'attack',1.13,.91,1,2);
    jetLines(x+38,y,110,39,'#c70c3096',10);
    if(ult)for(let j=0;j<5;j++)cut(x-38+j*21,y+41-6*j,-1.29-j*.1,(.31+.25*rnd(j))*u)
   }else if(attack){
    duplicate((step===2?42:24)*u,-3,'attack',.96,.78,1,step)
   }else if(dash){
    for(let j=2;j>0;j--)duplicate(-j*36*u,-2*j,'dash',1-j*.07,1-j*.24)
   }else{
    for(const s of [-1,1]){
     const X=s*((morph?84:32)+(morph?-48:35)*u);
     duplicate(X,-12*(1-u),morph?'attack':'support',morph?1.12:.87,.88,s,1);
     smoke(X,-5,9,48)
    }
   }
  }
  if(front){
   if(attack)claws(48+14*u,-44,[-.44,.59,-.02][step],(step===2?.89:.68)*power,t,step===1?-1:1);
   else if(ult||skill){
    claws(x,y,-.53,power*.96,(t-.08)*1.57);
    claws(x,y-6,.58,power*(ult?1:.89),(t-.35)*1.57,-1);
    if(ult)claws(x+6,y,-.08,1.36,(t-.567)*2.31)
   }else if(dash){
    jetLines(-13,-15,91,18,'#dc132e',6);
    cut(-26,-18,-.13,.8*u);spray(-38,-15,11,t,PI,1.2,52,red,'#ffb192',10)
   }else for(const s of [-1,1]){
    claws(s*(morph?49:69),-27-(morph?46*u:0),s*1.27,morph?.84:.66,t,s)
   }
  }
 }
 const aimX=Number.isFinite(o.targetX)?(o.targetX-(o.x||0))*(o.face<0?-1:1)/scale:91;
 const aimY=Number.isFinite(o.targetY)?(o.targetY-(o.y||0))/scale:0;
 c.save();
 try{
  c.translate(o.x||0,o.y||0);c.scale(o.face<0?-scale:scale,scale);
  c.lineJoin='bevel';c.lineCap='butt';c.imageSmoothingEnabled=false;
  c.globalAlpha*=sat(t*11)*(1-fall*fall);
  if(id==='hip-hop')music();
  else if(id==='qua-tai')engine();
  else night();
  return true
 }finally{c.restore()}
}
window.Q18Iron=Object.freeze({draw});
})();

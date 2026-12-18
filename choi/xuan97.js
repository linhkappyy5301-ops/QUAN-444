// XUÂN VỀ • Cut the moon, scatter the blossom.
// Q83 supplies the actor's feet, facing and clock for both wardrobe and street.
// All placement is deterministic and consumes no physics ticks or game RNG.
(()=>{
 'use strict';
 const G=globalThis,pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos;
 const unit=x=>Math.min(1,Math.max(0,x)),frac=x=>x-Math.floor(x);
 const blush='#ff98c9',snow='#fff6ed',gold='#ffdf8d',rose='#ff458a';
 const stamps=new Map();
 function glow(c,x,y,w,h,color,a){
  if(a<=0)return;
  let m=stamps.get(color);
  if(!m){
   m=document.createElement('canvas');m.width=m.height=96;
   const g=m.getContext('2d'),f=g.createRadialGradient(48,48,0,48,48,48);
   f.addColorStop(0,color);f.addColorStop(.16,color+'ac');
   f.addColorStop(.45,color+'40');f.addColorStop(1,color+'00');
   g.fillStyle=f;g.fillRect(0,0,96,96);stamps.set(color,m)
  }
  const start=c.globalAlpha;c.globalAlpha*=a;
  c.drawImage(m,x-w,y-h,2*w,2*h);c.globalAlpha=start
 }
 function petal(c,x,y,r,a,t,color){
  c.save();c.translate(x,y);c.rotate(a);c.scale(r,r*(.23+.77*Math.abs(cos(t))));
  c.beginPath();c.moveTo(-1,0);c.bezierCurveTo(-.44,-.54,.67,-.93,1,-.22);
  c.lineTo(.66,.02);c.lineTo(1,.28);c.quadraticCurveTo(.5,.89,-1,0);
  c.fillStyle=color;c.fill();
  c.fillStyle=color===snow?blush:snow;c.beginPath();c.moveTo(-1,0);c.lineTo(.56,.03);
  c.lineTo(.07,.26);c.fill();c.restore()
 }
 function bloom(c,x,y,r,turn){
  c.save();c.translate(x,y);c.rotate(turn);
  for(let j=0;j<5;j++){
   c.rotate(tau/5);petal(c,r*.46,0,r*.54,0,0,j%2?snow:blush)
  }
  c.fillStyle=gold;c.beginPath();c.arc(0,0,r*.2,0,tau);c.fill();c.restore()
 }
 function spark(c,x,y,r,color){
  c.save();c.translate(x,y);c.beginPath();
  for(let j=0;j<8;j++){
   const u=r*(j%2?.17:1);c.lineTo(cos(j*pi/4)*u,sin(j*pi/4)*u*1.28)
  }
  c.fillStyle=color;c.fill();c.restore()
 }
 // A foreshortened crest reflected below each foot, with a break for the toe.
 function seal(c,r,t,alpha,loud){
  c.save();c.globalAlpha*=alpha;c.translate(0,-1);c.scale(1,.245);
  for(let j=0;j<2;j++){
   c.lineWidth=j?1.4:2.7;c.strokeStyle=j?gold:blush;
   for(let k=0;k<5;k++){
    const a=t*(j?-.52:.38)+k*tau/5;
    c.beginPath();c.arc(0,0,r+j*3.3,a,a+1.08);c.stroke();
    if(loud&&!j)bloom(c,r*cos(a),r*sin(a),5.7,a)
   }
  }
  c.restore()
 }
 // Sweep a tapered stroke along an actual quadratic blade trajectory.
 function slash(c,x,y,theta,length,bend,width,color){
  c.save(); c.translate(x,y); c.rotate(theta);
  const l=length*.5;
  for(const [w,tint] of [[width*1.55,'#b7105bb0'],[width,color],[width*.34,snow]]){
   c.fillStyle=tint;c.beginPath();c.moveTo(-l,0);
   c.quadraticCurveTo(0,bend-w,l,0);c.quadraticCurveTo(-l*.24,bend+w,-l,0);c.fill()
  }
  c.restore()
 }
 function moon(c,t,p,a){
  c.save();c.globalAlpha*=a;c.translate(0,-52);c.rotate(-.66+t*.08);
  const r=49+12*unit(p*3);
  // The crescent is the same ornament as the gold kabuto crest.
  c.beginPath();c.arc(0,0,r,.13,pi*1.58);
  c.bezierCurveTo(-r*1.15,-r*.61,-r*.57,r*1.13,r*.99,r*.13);
  c.fillStyle='#ffbace9c';c.fill();c.strokeStyle='#ffdf94';c.lineWidth=1.12;c.stroke();
  for(let j=0;j<5;j++){
   const a0=t*.58+j*tau/5;
   c.save();c.rotate(a0);
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(31,-47,87,-21,75,-9);c.lineTo(66,0);
   c.lineTo(75,9);c.bezierCurveTo(87,21,31,47,0,0);c.closePath();
   c.strokeStyle='#ffd7ea';c.lineWidth=1.1;c.stroke();c.fillStyle='#ed418336';c.fill();
   bloom(c,66,0,5.4,-a0);c.restore()
  }
  c.restore()
 }
 function draw(c,part,o){
  const back=part==='back',t=o.still?.74:o.time,p=unit(o.p||0),a=o.action;
  const evolve=a==='evolve',cut=a==='claw'||a==='sample',rush=a==='rush',hit=a==='hit';
  const loud=evolve||cut||rush,travel=o.move==='run'||rush;
  const burst=loud?sin(pi*p)**.65:hit?sin(pi*p):0;
  const many=!o.compact&&!o.still,base=c.globalAlpha;
  if(back){
   glow(c,0,-4,37+46*burst,6+12*burst,rose,.62);
   glow(c,0,-53,46+30*burst,55,blush,.17+.24*burst);
   if(o.move!=='jump')seal(c,(o.evo?35:26)+32*burst,t,.44+.49*burst,loud);
   if(loud&&!rush)moon(c,t,p,burst*(evolve?.91:.74));
   if(rush){
    c.globalAlpha=base*burst;
    for(let i=0;i<4;i++)slash(c,-54-i*5,-32-i*10,.05-i*.055,109+i*13,16-i*6,2.8,i%2?blush:gold)
   }
   c.globalAlpha=base
  }
  if(!back&&(cut||rush||hit)){
   const n=cut?3:1;
   for(let j=0;j<n;j++){
    const f=unit((p-.07*j)/(1-.07*j)),fade=sin(pi*f)**.65;
    if(fade<.01)continue;
    c.globalAlpha=base*fade;
    const x=hit?34:cut?36+j*13:20,y=hit?-49:-39-j*6;
    const tilt=hit?-.9+f*.45:rush?-.12:-1.13+j*.23+f*.57;
    slash(c,x,y,tilt,(hit?61:rush?184:135)*(.48+.52*fade),hit?18:rush?17:32,hit?3.6:6.8,j===1?gold:rose);
    glow(c,x+8,y,hit?22:42,13,rose,.49);
    spark(c,x+12,y-10,hit?4:8,j===1?blush:gold)
   }
  }
  c.globalAlpha=base;
  // Petals pass in front or behind the silhouette according to orbital depth.
  const n=(many?12:7)+(loud?(many?24:11):0);
  for(let j=0;j<n;j++){
   const pop=j>=(many?12:7);
   const phase=frac(j*.61803+t*(.26+(j%3)*.057));
   const angle=t*(.92+j%4*.31)+j*2.4;
   if((sin(angle)<0)!==back)continue;
   let x,y,vis;
   if(pop){
    const u=unit(p*1.23-j%6*.046),r=16+(.48+.52*frac(j*.47))*(1-(1-u)**2)*118;
    const heading=j*2.4+t*.38;
    x=r*cos(heading);y=-47+sin(heading)*r*.58+16*u*u;vis=sin(pi*u)
   }else{
    x=travel? -13-phase*69:cos(angle)*(28+j%4*5);
    y=-5-phase*(travel?52:92)+sin(angle*1.7)*7;vis=sin(pi*phase)
   }
   if(vis<=.05||(!back&&Math.abs(x)<18&&y<-51))continue;
   c.globalAlpha=base*vis;
   if(j%7===4)bloom(c,x,y,pop?6:3.8,angle);
   else petal(c,x,y,1.95+(j%3)*.83+(pop?.75:0),angle*2.1,angle*3,j%3===1?snow:j%3?rose:blush)
  }
  c.globalAlpha=base;
  if(!back&&o.evo&&o.move==='idle'&&!evolve){
   glow(c,4.4,-73,10,6,'#ff1220',.74);
   glow(c,26,-73,10,10,blush,.55+.27*sin(t*4.7));
   spark(c,26,-73,1.65+sin(t*4.7)*.64,snow)
  }
 }
 G.Q97Blossom=Object.freeze({draw});
})();

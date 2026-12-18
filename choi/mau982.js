// Bạo Lực Và Nghệ Thuật · the paint on the belt becomes a pair of
// volcanic and ionized hands. All coordinates relative to the soles.
// Driven by the existing 24 Hz pose clock, never by simulation RNG.
(()=>{
 'use strict';
 const {sin,cos,PI,min,max,round,floor}=Math,TAU=PI*2;
 const lava=['#270b18','#861428','#ff311c','#ff9533','#fff3b5'];
 const ion=['#010d23','#075874','#02d8d3','#53fff2','#e5ffff'];
 const sat=q=>min(1,max(0,q)),fract=q=>q-floor(q);
 const envelope=p=>sin(PI*sat(p))**.68;
 const glowMap=new Map();
 function glow(c,x,y,w,h,col,amount){
  if(amount<.01)return;
  let im=glowMap.get(col);
  if(!im){
   im=document.createElement('canvas');im.width=im.height=80;
   const g=im.getContext('2d'),f=g.createRadialGradient(40,40,0,40,40,40);
   f.addColorStop(0,col);f.addColorStop(.2,col+'92');f.addColorStop(.55,col+'41');f.addColorStop(1,col+'00');
   g.fillStyle=f;g.fillRect(0,0,80,80);glowMap.set(col,im)
  }
  const a=c.globalAlpha;
  c.globalAlpha=a*amount;c.drawImage(im,x-w,y-h,2*w,2*h);c.globalAlpha=a
 }
 function shard(c,col,x,y,dx,dy,w){
  const length=Math.hypot(dx,dy)||1,a=dy*w/length,b=-dx*w/length;
  c.fillStyle=col;c.beginPath();c.moveTo(x,y);
  c.lineTo(x+.31*dx+a,y+.31*dy+b);c.lineTo(x+dx,y+dy);
  c.lineTo(x+.55*dx-a*.72,y+.55*dy-b*.72);c.fill()
 }
 // Tapered, broken-edged stroke with a hot ridgeline.
 function brush(c,col,r,w,angle,sweep,turn=0){
  const n=18;
  c.save();c.rotate(angle);
  for(let j=0;j<3;j++){
   const b=j===0?1.18:j===1?.83:.26;
   c.fillStyle=col[j===0?0:j===1?2:4];c.beginPath();
   for(const side of [1,-1])for(let i=0;i<=n;i++){
    const k=side===1?i/n:1-i/n,a=sweep*k;
    const radius=r+turn*k+(side*b+(j===2?.18:0))*w*(.12+.88*k)*sin(k*PI)**.52+(i%3===1?.7:0);
    c.lineTo(round(cos(a)*radius),round(sin(a)*radius))
   }
   c.closePath();c.fill()
  }
  c.restore()
 }
 // Irregular squared tongues, tied to the same clock as the sprite.
 function jet(c,x,y,h,col,t,index){
  const drift=sin(t*11+index)*.16*h,bend=cos(t*7+index)*h*.18;
  c.save();c.translate(round(x),round(y));
  for(let i=0;i<3;i++){
   const w=h*(.17-i*.048),k=h*(1-i*.22);
   c.fillStyle=col[i+2];c.beginPath();c.moveTo(-w,0);
   c.lineTo(-w*1.1,-k*.31);c.lineTo(bend,-k*.6);
   c.lineTo(drift-w*.3,-k*.55);c.lineTo(drift,-k);
   c.lineTo(bend+w*.83,-k*.66);c.lineTo(w*.55,-k*.31);
   c.lineTo(w*1.3,-k*.46);c.lineTo(w*.8,-k*.1);c.lineTo(0,k*.12);c.fill()
  }
  c.restore()
 }
 function sparks(c,t,count,boost){
  for(let j=0;j<count;j++){
   const s=j%2?1:-1,col=s<0?lava:ion;
   const u=fract(t*(.64+.09*(j%5))+j*.618);
   const x=s*(23+j%6*4+sin(j+u*6)*6+boost*23*u),y=-9-u*(62+j%4*11+boost*49);
   const size=sin(u*PI)*(1.3+j%3*.7+boost);
   c.fillStyle=col[2+j%3];c.fillRect(round(x),round(y),size,size*(1.12+boost))
  }
 }
 // During overload a column fractures into two angular, skeletal scythes.
 function split(c,p,t,small){
  const k=envelope(p),rise=sat(p*3),lift=1-(1-rise)**3;
  if(k<.01)return;
  c.save();c.globalAlpha*=k;
  for(const s of [-1,1]){
   const col=s===1?ion:lava;
   c.save();c.scale(s,1);
   const open=44*lift+19*p;
   glow(c,open,-60,48,86,col[2],.65*k);
   const n=small?4:7;
   for(let j=0;j<n;j++){
    const x=14+j*49/n+16*p;
    jet(c,x,-3,(28+92*(1-j/n))*(.84+.13*sin(j*4+t*21))*k,col,t,j)
   }
   c.translate(open,-64-19*lift);c.rotate(-.78+.95*lift);
   shard(c,col[0],-39,59,44,-69,12);shard(c,col[2],-36,53,39,-59,6);
   shard(c,col[3],-19,25,22,-32,2);
   for(let j=0;j<3;j++){
    const x=-2+11*j,y=6+7*j;
    shard(c,col[0],x-10,y+14,8,-49,10);
    shard(c,col[2],x-8,y+10,6,-42,6.5);
    shard(c,col[3],x-10,y-11,9,-21,3);
    shard(c,col[4],x-3,y-30,-23,-18+j*2,3.8)
   }
   c.restore()
  }
  c.restore()
 }
 // A detached knuckle surges ahead of the rush, then crumbles into paint.
 function fist(c,p){
  const a=envelope(p),thrust=1-(1-sat((p-.05)*2.45))**3;
  if(a<.01)return;
  c.save();c.translate(13+75*thrust,-42-9*thrust);c.rotate(-.15);
  c.scale(.53+.6*a,.53+.6*a);c.globalAlpha*=a;
  for(let j=0;j<7;j++){
   const y=(j-3)*7,d=50+35*thrust+sin(j*13)*14;
   shard(c,j%3?ion[2]:lava[2],-d,y+10,d,1,4);
   shard(c,j%3?ion[4]:lava[4],-d*.9,y+8,d*.91,1,1.2)
  }
  glow(c,4,1,51,51,lava[2],.64);
  brush(c,ion,32,7,1-p*2,4.65);
  for(let j=0;j<4;j++){
   const x=13-Math.abs(j-1.25)*5,y=j*10-19;
   c.fillStyle=lava[0];c.fillRect(x-23,y-2,31,14);
   c.fillStyle=lava[2];c.fillRect(x-20,y,26,10);
   c.fillStyle=lava[3];c.fillRect(x-8,y,12,9);
   c.fillStyle=lava[4];c.fillRect(x-3,y+1,6,6);
   shard(c,lava[0],x-22,y+2,16,4,3);
   shard(c,lava[1],x-11,y+2,7,8,2.5);
   shard(c,lava[4],x+3,y+5,10-j*1.4,-2,2.8)
  }
  shard(c,lava[3],-23,10,24,13,7);shard(c,lava[4],-20,15,14,6,2);
  c.restore()
 }
 // The pair of ink arcs close like the jaws of the anglerfish.
 function bite(c,p,back){
  const a=envelope(p);if(a<.01)return;
  const snap=sat((p-.22)*3.8),shut=1-(1-snap)**2;
  c.save();c.globalAlpha*=a;c.translate(26+30*shut,-45-7*sin(p*PI));
  c.rotate(-.45+p*.28);c.scale(1.06,.84);
  for(const s of [-1,1]){
   const col=s===1?ion:lava;
   c.save();c.scale(1,s);
   if(back){
    brush(c,col,79,8,.13,3.66,-10);
    brush(c,col,85,2,.01,2.5,7);
    for(let j=0;j<6;j++){
     const u=PI*(.08+j*.128),cs=cos(u),sn=sin(u);
     shard(c,col[j%2+2],cs*69,sn*69,cs*18-sn*9,sn*18+cs*9,3)
    }
   }else{
    c.translate(0,(1-shut)*26);
    brush(c,col,34,9,-.19,2.83,0);
    brush(c,col,44,2,-.3,2.6,-5);
    for(let j=0;j<6;j++){
     const x=26-j*10+2*s,y=Math.sqrt(32*32-x*x);
     const l=(j===0||j===4?24:14)+3*sin(j*7);
     shard(c,col[1],x,y+6,-6,-l-7,6.7);
     shard(c,col[3],x,y+4,-6,-l-6,4.7);
     shard(c,col[4],x+1,y+2,-5,-l+1,2.8)
    }
   }
   c.restore()
  }
  if(!back&&p>.37){
   const flash=envelope((p-.37)/.63);
   c.scale(flash,flash);
   glow(c,0,0,52,33,ion[3],.6);
   shard(c,ion[3],-89,3,172,-6,4);
   shard(c,lava[4],-64,1,139,-3,1.6);
   shard(c,lava[4],3,-27,-7,59,3)
  }
  c.restore()
 }
 function draw(c,part,o){
  const back=part==='back',t=o.still?.38:o.time,p=sat(o.p),hit=o.action==='hit';
  const rise=o.action==='evolve',rush=o.action==='rush',claw=o.action==='claw'||o.action==='sample';
  const beast=o.evo,bold=rise||rush||claw,beat=bold?envelope(p):0;
  const light=.5+.5*sin(6*t),quiet=o.preview||o.still;
  if(back){
   if(o.move!=='jump'){
    glow(c,-15,-1,34+23*beat,7+6*beat,lava[2],.57);
    glow(c,16,-1,31+22*beat,6+5*beat,ion[2],.49);
    if(beast||bold){
     c.save();c.scale(1,.22);
     brush(c,ion,41+25*beat,3.2,t*1.7,2.9);
     brush(c,lava,41+25*beat,3.3,t*1.7+PI,2.9);
     c.restore()
    }
   }
   if(beast||bold){
    glow(c,-17,-42,53,62,lava[2],.37+beat*.32);
    glow(c,19,-44,53,58,ion[2],.34+beat*.32)
   }
   if(rise)split(c,p,t,o.compact||o.still);
   if(claw)bite(c,p,true);
   if(rush||o.move==='run'&&beast){
    const k=rush?beat:.28;
    for(let j=0;j<5;j++){
     const x=-31-(19+j*13)*k,y=-23-j*8;
     shard(c,j%2?lava[2]:ion[2],x,y,21+49*k,-3,k*3.3)
    }
   }
   return
  }
  // Quiet hand embers sit on the actual idle cel, never on a moving limb.
  if(o.move==='idle'&&!rise&&!claw){
   if(beast){
    glow(c,-24,-20,21,21,lava[2],.36+light*.24);
    glow(c,32,-24,17,19,ion[2],.61-light*.2);
    glow(c,43,-74,12,12,ion[3],.35+.36*light);
    glow(c,24,-72,9,6,lava[2],.52);
    for(let j=0;j<3;j++){
     jet(c,-31+j*4,-23-j%2*2,(10+j*2)*(1+.24*sin(t*13+j)),lava,t,j);
     jet(c,28+j*3,-27+j%2*2,(7+j)*(1+.32*cos(t*14+j)),ion,t,j+6)
    }
   }else{
    glow(c,-14,-39,8,14,lava[2],.54+light*.19);
    glow(c,17,-36,7,9,ion[2],.62)
   }
  }
  if(!o.still)sparks(c,t,beast||bold?(o.compact?9:16):4,beat);
  if(quiet&&o.still&&!o.reel&&!hit&&!bold)return;
  if(rush)fist(c,p);
  if(claw)bite(c,p,false);
  if(rise){
   c.save();c.globalAlpha*=beat;c.translate(1,-43);c.scale(1,.69);
   brush(c,ion,50+30*p,5,-2+p*4,2.4,-7);
   brush(c,lava,50+28*p,5,1.1+p*4,2.4,-7);c.restore()
  }
  if(hit){
   c.save();c.translate(13,-43);c.globalAlpha*=envelope(p);c.rotate(-.44+.94*p);
   brush(c,ion,44,4,-1.45,2.24,6);
   brush(c,lava,53,3,-1.24,1.96,6);c.restore()
  }
 }
 // Starts on the beast, then shows the human stance and both actual casts.
 // Rendering a preview never spends health, energy or a mission receipt.
 function reel(canvas,t,still,paint){
  const c=canvas.getContext('2d'),r=still?.33:t%6.6;
  const action=still?'idle':r<.9?'idle':r<2.16?'claw':r<2.86?'idle':r<3.55?'idle':r<4.6?'rush':r<4.91?'idle':r<6.27?'evolve':'idle';
  const p=action==='claw'?(r-.9)/1.26:action==='rush'?(r-3.55)/1.05:action==='evolve'?(r-4.91)/1.36:0;
  const evo=r<2.86||r>=5.14,move=(action==='claw'||action==='rush')&&p<.64?'attack':'idle';
  const slide=sat((r-.54)/.42)*(1-sat((r-2.12)/.68)),rise=sat((r-4.3)/.52)*(1-sat((r-6.08)/.52));
  const h=evo?197-43*slide-55*rise:170-28*rise;
  c.save();c.clearRect(0,0,canvas.width,canvas.height);c.scale(canvas.width/520,canvas.height/268);
  c.globalAlpha=still?1:sat(Math.abs(r-2.86)/.14);
  paint(c,0,'bao-luc-va-nghe-thuat',{evo,move,time:t,cycle:fract(t*1.88),action,p,still,reel:true,preview:false,compact:false},
   254-50*slide-(action==='rush'?49*envelope(p):0),232-22*slide,h,action==='claw'?2:0);
  c.restore()
 }
 globalThis.Q982Fury=Object.freeze({draw,reel})
})();

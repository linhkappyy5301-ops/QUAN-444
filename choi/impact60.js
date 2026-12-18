// NHỊP THÉP. Original procedural cels, drawn in projected space at the game event.
// No extra clock, no camera manipulation, no mutation of hitboxes or save data.
(()=>{
 'use strict';
 const TAU=Math.PI*2,cl=x=>Math.min(1,Math.max(0,x)),out=x=>1-(1-cl(x))**3;
 const ice=[['#a7efff','#447cb8','#f3ffff'],['#db99ff','#7234bf','#fff7ff'],['#74d5ff','#1c73c6','#fffad6']];
 function fill(c,ink,...xy){
  c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);
  c.closePath();c.fillStyle=ink;c.fill();
 }
 function line(c,col,w,x,y,u,v){
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
 }
 function star(c,x,y,r,p,angle=0){
  if(r<.2)return;
  c.save();c.translate(x,y);c.rotate(angle);
  fill(c,p[0],-r,0,-r*.18,-r*.12,0,-r*.82,r*.15,-r*.11,r,0,r*.13,r*.09,0,r*.83,-r*.17,r*.09);
  fill(c,p[2],-r*.76,0,-2,-2,0,-r*.55,2,-2,r*.76,0,2,2,0,r*.55,-2,2);
  c.restore();
 }
 // Vary angular velocity separately from thickness. The inner rim catches up
 // to the leading tip on the return and breaks into discrete ink flecks.
 function ribbon(c,p,x,y,rx,ry,angle,from,to,thick,k){
  if(k<0||k>=1)return;
  const a=from+(to-from)*out((k-.22)/.85),b=from+(to-from)*out(.16+k*1.85);
  c.save();c.translate(x,y);c.rotate(angle);
  for(let l=0;l<3;l++){
   c.beginPath();
   const width=thick*(1-k*.65)*[1,.71,.3][l];
   for(let j=0;j<=14;j++){
    const u=j/14,t=a+(b-a)*u,s=width*Math.sin(u*Math.PI)**.63*.28;
    const X=(rx+s)*Math.cos(t),Y=(ry+s)*Math.sin(t);
    if(!j)c.moveTo(X,Y);else c.lineTo(X,Y);
   }
   for(let j=13;j>0;j--){
    const u=j/14,t=a+(b-a)*u,s=width*Math.sin(u*Math.PI)**.68*(.37+u*.7);
    c.lineTo((rx-s)*Math.cos(t),(ry-s)*Math.sin(t));
   }
   c.closePath();
   if(l===0&&thick>=5){c.lineJoin='round';c.strokeStyle='#261023';c.lineWidth=3.6*(1-k);c.stroke()}
   c.fillStyle=p[[1,0,2][l]];c.fill();
  }
  if(k<.48)star(c,rx*Math.cos(b),ry*Math.sin(b),thick*(1-k*2),p,b);
  c.restore();
 }
 // Small pools of light are local to the cel, never a full-screen flash.
 function pool(c,p,x,y,w,h,a){
  if(a<=.01||!c.createRadialGradient)return;
  c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=a;
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,p[2]);g.addColorStop(.27,p[0]);g.addColorStop(1,p[0]+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 // Local +X follows the blow on the pavement. A short, broken reflection
 // opens on contact, then peels off in two unequal curls. Never close the
 // shape into a ring, which would resemble a hazard or a target marker.
 function floor(c,e,k){
  const p=globalThis.Q59FX?.cosmetic?.(e.i,e.crystal)||ice[e.crystal]||e.pal,open=out(.18+1.27*k),tail=out((k-.18)/.86);
  c.globalCompositeOperation='lighter';
  c.globalAlpha*=e.strong?1:.78;
  pool(c,p,9*open,0,56+30*open,31+20*open,.56*(1-k));
  pool(c,p,25*open,0,47+18*open,7+6*open,.55*(1-k)**2);
  c.globalAlpha*=(1-k*k)**2;
  for(let j=0;j<2;j++){
   c.save();
   c.scale(j?.71*open:open,j?-.84*open:open);
   if(j)c.globalAlpha*=.68;
   const x=-29+61*tail,y=5+20*tail,tip=62+12*k;
   pool(c,p,44,20,39,19,.46*(1-k));
   c.beginPath();c.moveTo(x,y);
   c.bezierCurveTo(x+22,29,tip-8,47,tip,16);
   c.quadraticCurveTo(tip+2,3,tip-14,6);
   c.quadraticCurveTo(tip-4,7,tip-6,14);
   c.bezierCurveTo(tip-14,34,x+22,19,x,y);
   c.fillStyle=p[0];c.fill();
   const v=y+9*(1-tail);
   c.beginPath();c.moveTo(x+12,v);
   c.bezierCurveTo(x+26,26,tip-1,42,tip-2,11);
   c.bezierCurveTo(tip-4,36,x+22,23,x+12,v);
   c.fillStyle=p[2];c.fill();
   // Fast pinpricks detach from the bright edge and skip down the street.
   for(let m=0;m<3;m++){
    const u=cl((k-m*.055-j*.08)*1.33);
    if(!u||u>=1)continue;
    const a=27+15*m+29*out(u),b=46-8*m-25*u*u,l=(m===1?9:5)*(1-u);
    fill(c,m===1?p[2]:p[0],a-l*2,b+u*l,a,b-2.2,a+l*.6,b-u*l,a,b+2.2);
   }
   c.restore();
  }
 }
 // Sparks retain their heading across cels. Gravity takes over as the streaks cool.
 function spray(c,p,k,x,y,angle,spread,n,reach){
  if(k<0||k>=1)return;
  c.save();c.translate(x,y);
  for(let j=0;j<n;j++){
   const a=angle+spread*((j*.618034+.12)%1-.5),speed=reach*(.56+.44*(j*5%9)/8),
   dx=Math.cos(a)*speed,dy=Math.sin(a)*speed,t=cl(k*1.25-j%3*.052),tail=cl(t-.18),
   X=dx*out(t),Y=dy*out(t)+26*t*t,u=dx*out(tail),v=dy*out(tail)+26*tail*tail,
   w=(1-t)*(j%3?1.2:2.2),wx=w*Math.sin(a),wy=w*Math.cos(a);
   if(t<=0||t>=1)continue;
   fill(c,p[j%3?0:2],u,v,X-wx,Y+wy,X+dx*.05,Y+dy*.05,X+wx,Y-wy);
   if(j%2===0){c.fillStyle=p[2];c.fillRect(X,Y,1.65,1.65)}
  }
  c.restore();
 }
 // The same pending strike that drives the pose also drives anticipation.
 // A cancel removes it immediately, even between two presentation frames.
 function windup(c,s,p){
  if(s.i!==0||!s.start)return;
  const k=cl((Math.floor(s.age*24+1e-5)+1)/s.start),x=14-11*k,y=[-43,-39,-28][s.step];
  c.save();c.scale(s.face||1,1);
  pool(c,p,x,y,9+13*k,5+10*k,.48*k);
  for(let j=-1;j<=1;j++){
   const u=-12-(1-k)*23,v=-3+j*2;
   fill(c,p[j?0:2],u-9+j*6,v-2,u+14,v,u-5,v);
   const a=x+8+(1-k)*24,b=y+j*(5+8*(1-k));
   fill(c,p[j?0:2],a+7,b+j*3,a-6,b,a+6,b+j*3+1.3);
  }
  if(k>.62)star(c,x,y,(s.step===2?11:7)*k,p,-.19);
  c.restore();
 }
 function blood(c,e,k){
  const p=e.pal,skill=e.kind!=='attack',step=skill?2:e.step||0;
  c.save();c.scale(e.dir||1,1);
  const r=out(2.9*k);
  if(!skill&&step===0){
   const x=30+26*r;
   pool(c,p,x,-44,33,20,.58*(1-k));
   for(let j=-1;j<=1;j++){
    const y=-44+j*5,dy=j*(7+13*k),a=23+34*out(k);
    fill(c,p[j?0:2],a,y+2,x+13-j*j*6,y+dy,a-4,y-1.6);
   }
   ribbon(c,p,25,-43,13+15*r,16+5*r,.12,1.59,-1.36,5,k);
   star(c,x,-44,11*(1-k),p,-.22);
   spray(c,p,k,31,-44,0,2.5,7,46);
  }else if(!skill&&step===1){
   // A low hook across the ribs. Keep the head clear on the back swing.
   pool(c,p,36+16*r,-40,44,19,.32*(1-k));
   ribbon(c,p,4,-31,72,20,.07,-1.4,1.62,15,k);
   ribbon(c,p,4,-31,79,26,.07,-1.15,1.26,3,k-.08);
   spray(c,p,k,32,-42,.16,1.84,9,56);
  }else if(!skill){
   // The uppercut travels from the hip through the fist, ending above the brow.
   pool(c,p,30,-43-21*r,34,47,.66*(1-k));
   ribbon(c,p,3,-42,42,48,-.26,1.35,-1.43,14,k);
   ribbon(c,p,1,-43,49,52,-.26,1.16,-1.25,4,k-.075);
   spray(c,p,k,31,-45,-1.17,1.53,11,65);
   spray(c,p,k,8,-4,-.73,1.19,6,39);
  }else{
   // Three separate cuts. Each cutting edge has its own displaced origin.
   const ult=e.kind==='ult',size=ult?1:.82;
   c.scale(size,size);pool(c,p,49,-45,64,58,.49*(1-k));
   for(let j=0;j<3;j++){
    const u=k-.062*j;
    ribbon(c,p,4+j*12,-45+j*4,60+j*3,65+j*2,-.38,1.58,-1.54,11,u);
   }
   if(ult)ribbon(c,p,1,-30,89,33,-.18,.57,-3.42,7,k-.19);
   spray(c,p,k,37,-28,-1.09,2.26,15,88);
   spray(c,p,k,-8,-1,-2.68,.82,8,56);
  }
  c.restore();
 }
 // The short tail points back to the striker. The long edge and flecks
 // carry through the target, with a second fracture on a heavy contact.
 function hit(c,e,k){
  const p=e.pal,heavy=e.strong,a=((e.seq||0)%5-2)*.115-.16;
  c.translate(0,-e.lift*.92);c.scale(e.dir||1,1);
  const snap=1-cl(k/(heavy?.42:.36));
  if(snap>0){
   const r=(heavy?30:19)*(.54+.46*snap);
   if(heavy)pool(c,p,0,0,r*1.4,r,.48*snap);
   c.save();c.rotate(a);c.scale(r,r);
   fill(c,p[1],-.64,.03,-.18,-.14,-.29,-.61,.07,-.18,1.38,-.04,.2,.16,.06,.55,-.1,.15);
   fill(c,p[0],-.54,.01,-.11,-.1,-.2,-.48,.07,-.12,1.23,-.04,.14,.11,.04,.44,-.07,.1);
   fill(c,p[2],-.46,0,-.025,-.09,1.08,-.04,.025,.09);
   if(heavy){
    fill(c,p[0],.23,-.21,.87,-.62,.45,-.2);
    fill(c,p[2],.21,.21,.7,.41,.38,.2);
   }
   c.restore();
  }
  spray(c,p,k,0,0,a-.15,heavy?2.4:1.95,heavy?7:4,heavy?62:40);
  if(heavy)spray(c,p,k,0,0,-2.87,1.68,2,29);
 }
 function shutter(c,e,k){
  const p=e.pal;
  if(e.kind==='attack'){
   c.translate(28*e.dir,-44);c.scale(e.dir,1);
   const r=4+21*out(k),flash=cl(1-k*2.4);
   pool(c,p,3,0,43,25,.76*flash);
   for(let j=-1;j<=1;j++)fill(c,p[j?0:2],4,j*2,7+r*1.4,j*r*.7,7,j*2+1.5);
   spray(c,p,k,2,0,-.26,2.96,7,39);
   if(flash>0)fill(c,p[2],-14,0,4,-2*flash,53*flash+4,0,4,2*flash);
   for(let j of [-1,1]){
    c.beginPath();c.arc(2,0,r,j*1.57-.67,j*1.57+.67);
    c.strokeStyle=p[0];c.lineWidth=1.5*(1-k);c.stroke();
   }
   star(c,2,0,16*(1-k),p);return;
  }
  const x=32*(1-out(k*2.4)),open=out(k*2.29);
  pool(c,p,0,0,78,17,.65*(1-k));
  c.translate(0,-37);
  // A split film gate and a single travelling light bar expose the ally.
  // The middle stays clear so the claw silhouette reads through the summon.
  for(let j of [-1,1]){
   c.save();c.translate(j*(10+47*open),x-6-21*k*k);c.rotate(j*(-.52+k*.84));
   c.globalAlpha*=.91*(1-cl((k-.54)*2.5));
   c.fillStyle='#151018';c.fillRect(-7,-39,14,79);
   for(let m=0;m<10;m++){
    c.fillStyle=p[0];c.fillRect(-6,7*m-36,2,4);c.fillRect(4,7*m-36,2,4);
   }
   for(let m=0;m<5;m++){
    c.fillStyle=m===Math.floor(k*10)%5?p[2]:p[1];c.fillRect(-3,m*14-36,6,12);
   }
   c.restore();
   spray(c,p,k-.12,j*20,18,-1.57+j*.92,1.56,7,71);
  }
  if(k<.57){
   const y=36-86*out(k/.57),w=12+50*open;
   pool(c,p,0,y,w*1.3,11,.87);
   fill(c,p[2],-w,y,1,y-1.55,w,y,0,y+1.55);
   star(c,-w+2,y,7,p);star(c,w-2,y,7,p);
  }
  if(k<.27){
   const a=out(k/.27),r=7+31*a;
   for(let j=0;j<6;j++){
    c.save();c.rotate(j*TAU/6-a*.98);
    c.globalAlpha*=1-a;
    fill(c,p[1],r,0,38,-19,38,8,r,4);
    line(c,p[2],1,r,0,38,-19);c.restore();
   }
   star(c,0,0,34*(1-k/.27),p,.17);
  }
  const r=25+21*open;
  for(let j=0;j<4;j++){
   c.rotate(Math.PI/2);
   line(c,p[0],2,r-12,r,r,r);line(c,p[0],2,r,r,r,r-12);
  }
 }
 function frost(c,e,k){
  const id=e.index||0,p=globalThis.Q59FX?.cosmetic?.(2,id)||ice[id];
  if(e.kind==='attack'){
   c.translate(26*e.dir,-43);c.scale(e.dir,1);
   pool(c,e.pal,9,0,37,23,.54*(1-k));
   for(let j of [-1,1]){
    ribbon(c,e.pal,-4,0,14+13*out(k),19+15*out(k),0,0,j*1.79,4,k);
    const a=1.9*k;
    star(c,Math.cos(a)*26*out(k),j*Math.sin(a)*27*out(k),7*(1-k),e.pal,a*.2);
   }
   spray(c,e.pal,k,6,0,-.11,2.06,8,46);return;
  }
  if(id===2){
   // The healing crystal curls upwards and sheds motes along the open rim.
   pool(c,p,0,-1,74,21,.6*(1-k));
   const a=out(k*3.5);
   c.translate(0,-31-11*k);
   ribbon(c,p,0,0,38,40,-.7,.81,5.36,11,k*.79);
   for(let j=0;j<9;j++){
    const t=(k+j*.382)%1,x=(38+7*Math.cos(t*5))*(j%2?1:-1)*a;
    star(c,x,43-91*t,6*Math.sin(Math.PI*t),p,k*.83);
   }
   return;
  }
  // Fan of cut-glass shards. The back row opens first, the front follows.
  const r=id===1?117:82,n=id===1?12:9;
  pool(c,p,0,-1,r*1.25,.47*r,.54*(1-k));
  for(let j=0;j<n;j++){
   const a=j*TAU/n,dx=Math.cos(a),dy=Math.sin(a),u=cl((k-.09*(1+dy))*1.26);
   if(u<=0||u>=1)continue;
   const x=dx*r*out(u*2.8),y=dy*r*.45*out(u*2.8),h=(34+((j*17)%26))*(dy<0?.25+.75*cl((Math.abs(x)-9)/21):1)*out(u*4)*(1-cl((u-.48)/.52)),w=h*.22;
   c.save();c.translate(x,y);c.rotate(dx*(id===1?.98:.38));
   fill(c,p[1],0,4,-w,-h*.5,1,-h,w,-h*.46);
   fill(c,p[0],-w,-h*.5,1,-h,-w*.2,-h*.28,0,4);
   fill(c,p[2],-w,-h*.5,1,-h,w,-h*.46,0,-h*.77);
   line(c,p[2],1,0,-h*.77,-w*.2,-h*.26);
   if(u>.42){
    const t=cl((u-.42)/.58),z=(7+13*t)*(1-t),v=-h*(1-t)-28-27*Math.sin(t*2.86);
    for(let m of [-1,1]){
     const d=m*(4+16*t),b=v+m*5+21*t*t;
     fill(c,p[m===1?0:2],d,b-z,d-z*.31,b,d+z*.16,b+z*.54,d+z*.28,b);
    }
   }
   if(u>.17&&u<.67)star(c,0,-h-6,7*(1-(u-.17)*2),p,a);
   c.restore();
  }
  if(k<.78){
   c.save();c.globalAlpha*=1-k/.78;c.scale(1,.45);
   c.lineWidth=2;c.strokeStyle=p[0];c.beginPath();c.arc(0,0,r*out(2.5*k),0,TAU);c.stroke();c.restore();
  }
 }
 // Launch accents end at the hand. Projectiles and summons move in world space.
 function knife(c,e,k){
  const p=e.pal;
  c.scale(e.dir||1,1);
  if(e.kind==='attack'){
   c.translate(38,-46);
   const length=30*out(k);
   pool(c,p,0,0,24,8,.47*(1-k));
   fill(c,p[0],-20,0,0,-1.7,5+length,0,0,1.7);
   star(c,4+length*.35,0,9*(1-k),p,.2+k);
  }else if(e.kind==='skill'){
   // A single reflection on the teacher’s glasses as he disappears.
   star(c,9,-46,11*(1-cl(k*2)),p,-.18);
   ribbon(c,p,0,-6,30,7,0,3.1,7.4,3,k);
  }else{
   for(const side of [-1,1]){
    const end=-18-36*out(k);
    fill(c,p[0],end,-31+side*13,-12,-31+side*3,6,-31,end*.57,-31+side*9);
    line(c,p[2],1,end*.78,-31+side*10,6,-31);
   }
  }
 }
 function lantern(c,e,k){
  const p=e.pal,release=e.kind==='attack',r=release?13:21;
  c.scale(e.dir||1,1);
  c.translate(release?27:17,release?-44:-58);
  pool(c,p,0,0,r*1.4,r*1.65,.55*(1-k));
  star(c,0,0,r*.65*(1-k),p,.12-k*.5);
  if(!release){
   c.strokeStyle=p[0];c.lineWidth=1.6*(1-k);
   c.beginPath();c.arc(0,0,4+r*out(k),0,TAU);c.stroke();
  }
  // Embers peel away from the flame, then dim as they rise.
  for(let j=0;j<(release?4:7);j++){
   const u=cl(k*1.35-.055*j),d=1-u;
   const x=Math.sin(j*2.4+3*u)*r*out(u),y=-(15+j*3)*u;
   fill(c,j%2?p[0]:'#ffd071',x,y-4*d,x+1.5*d,y,x,y+3*d,x-1.5*d,y);
  }
 }
 // Dacol's two silver fangs split at the muzzle, slip out of sight on
 // Mất Sóng and close in on Siết Bóng. ghost.js owns all target echoes.
 function fang(c,e,k){
  const shot=e.kind==='attack',bind=e.kind==='ult',p=e.pal;
  const t=cl(k*(shot?1.1:bind?1.55:2.1));
  if(t>=1)return;
  const u=out(t),gap=shot?2+8*u:bind?18-16*u:2+12*u;
  const w=shot?14:bind?22:26;
  c.scale(e.dir||1,1);
  c.translate(shot?22+10*u:0,shot||bind?-33:-9);
  if(!shot&&!bind)c.scale(1,.5);
  c.globalAlpha*=1-t*t;
  for(let j=-1;j<=1;j+=2){
   const y=j*gap,b=y+j*(shot?6:12);
   c.beginPath();c.moveTo(-w,y);
   c.quadraticCurveTo(w*.3,b,w,y-j*2);
   c.quadraticCurveTo(w*.42,b-j*11,-w,y);
   c.fillStyle=p[0];c.fill();
   c.lineWidth=1;c.strokeStyle=p[1];c.stroke();
   line(c,p[2],1,w*.3,y+j*1.45,w,y-j*2);
  }
  const glint=shot?8*(1-u):bind?12*Math.sin(t*Math.PI):0;
  if(glint>2)star(c,shot?6:0,0,glint,p,shot?.12:-.17);
 }
 function paint(c,e,k){
  if(!['attack','hit','skill','ult','claw'].includes(e.kind))return false;
  const u=Math.floor(k*e.duration*24+1e-6)/(e.duration*24);
  c.save();
  try{
   if(e.kind==='hit')hit(c,e,u);
   else if(e.i===0){
    if(e.kind==='skill'){
     // Afterimage from an accepted rush. Position derives from the real dash.
     const a=pr(e.x,e.y,e.z),b=pr(player.x,player.y,player.z||0);
     const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);
     if(d>1){c.rotate(Math.atan2(dy,dx));c.translate(0,-29);
      for(let j=-1;j<=1;j++)fill(c,e.pal[j?0:2],d*.17,j*12,d*.86,j*5,d,j*9,d*.6,j*10+2)}
     else star(c,0,-38,19*(1-u),e.pal);
    }else blood(c,e,u);
   }else if(e.i===1)shutter(c,e,u);
   else if(e.i===3)knife(c,e,u);
   else if(e.i===4)lantern(c,e,u);
   else if(e.i===5)fang(c,e,u);
   else frost(c,e,u);
   return true;
  }finally{c.restore()}
 }
 globalThis.Q60Ink={paint,windup,floor};
})();

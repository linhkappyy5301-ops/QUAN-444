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
   c.closePath();c.fillStyle=p[[1,0,2][l]];c.fill();
  }
  if(k<.48)star(c,rx*Math.cos(b),ry*Math.sin(b),thick*(1-k*2),p,b);
  c.restore();
 }
 function blood(c,e,k){
  const p=e.pal,skill=e.kind!=='attack',step=skill?2:e.step||0;
  c.save();c.scale(e.dir||1,1);
  if(!skill&&step===0){
   // Quick body straight, then the pressure cone dissipates.
   const a=18+36*out(k),b=37+48*out(.22+k*1.4);
   for(let j=-1;j<=1;j++){
    const y=-43+j*7,dy=j*(9+12*k);
    fill(c,p[j?0:2],a,y+2,b,y+dy,a-5,y-2);
   }
   ribbon(c,p,39,-42,16+15*k,19,.2,1.55,-1.36,6,k);
  }else if(!skill&&step===1){
   ribbon(c,p,9,-32,74,29,-.10,-2.3,1.22,17,k);
   ribbon(c,p,12,-28,76,32,-.10,-2.6,1.2,4,k-.09);
  }else{
   // Rising finisher and the three individual talons of Thiết Trảo.
   const n=skill?3:1,r=e.kind==='ult'?99:skill?74:61;
   for(let j=0;j<n;j++){
    const u=k-j*.065;
    ribbon(c,p,10+j*5,-36-j*3,r-j*5,r*.81,-.73+j*.18,2.01,-1.4,skill?12:20,u);
   }
   ribbon(c,p,8,-39,r+7,r*.85,-.73,1.87,-1.27,4,k-.10);
   if(e.kind==='ult')ribbon(c,p,-6,-37,93,32,.15,-.45,-4.14,11,k-.13);
   for(let j=0;j<8;j++){
    const x=(j-3)*8+34*k,y=-3-(10+((j*19)%45))*Math.sin(Math.PI*k);
    fill(c,j%3?p[0]:p[2],x,y,x+3,y-3,x+6,y-14*(1-k));
   }
  }
  c.restore();
 }
 function hit(c,e,k){
  const p=e.pal,n=e.strong?10:6;
  c.save();c.translate(0,-e.lift*.92);c.rotate(.42+e.seq*2.44);
  const r=(e.strong?42:26)*(1-k);
  if(k<.42){
   for(let j=0;j<4;j++){
    c.rotate(Math.PI/2);
    fill(c,p[1],0,-6,r*1.14,0,0,7);
   }
   star(c,0,0,r,p,.18);
  }
  for(let j=0;j<n;j++){
   c.rotate(TAU/n);
   const reach=(8+(e.strong?45:29)*out(k))*(.6+(j*7%5)*.1);
   const h=(j%2?12:21)*(1-k);
   fill(c,p[j%3===0?2:0],reach-h,0,reach,-2,reach+h*.42,0,reach,1.7);
   if(j%2===0)c.fillRect(reach+6,-3,2.5,2.5);
  }
  c.restore();
 }
 function shutter(c,e,k){
  const p=e.pal;
  if(e.kind==='attack'){
   c.translate(28*e.dir,-44);c.scale(e.dir,1);
   const r=4+21*out(k);
   for(let j=-1;j<=1;j++)fill(c,p[j?0:2],4,j*2,7+r*1.4,j*r*.7,7,j*2+1.5);
   star(c,2,0,16*(1-k),p);return;
  }
  const x=32*(1-out(k*2.4));
  c.translate(0,-37);
  // A contact sheet unfolds above the summoned creature. The photo gate opens
  // on the first exposure, leaving the ally completely visible when it fades.
  for(let j of [-1,1]){
   c.save();c.translate(j*(16+36*out(k*1.86)),x-6);c.rotate(j*(-.5+k*.49));
   c.globalAlpha*=.91*(1-cl((k-.5)*2));
   c.fillStyle='#151018';c.fillRect(-7,-39,14,79);
   for(let m=0;m<10;m++){
    c.fillStyle=p[0];c.fillRect(-6,7*m-36,2,4);c.fillRect(4,7*m-36,2,4);
   }
   c.fillStyle=p[1];for(let m=0;m<5;m++)c.fillRect(-3,m*14-36,6,12);
   c.restore();
  }
  if(k<.55)for(let j=0;j<7;j++){
   c.save();c.rotate(j*TAU/7+k*2);
   const a=4+33*out(k*2.2),b=35;
   fill(c,p[1],a,0,b,-16,b+3,11,a,6);
   line(c,p[2],1,a,0,b,-16);c.restore();
  }
  if(k<.42)star(c,0,0,41*(1-k/.42),p,.17);
  const r=25+21*out(k*2);
  for(let j=0;j<4;j++){
   c.rotate(Math.PI/2);
   line(c,p[0],2,r-12,r,r,r);line(c,p[0],2,r,r,r,r-12);
  }
 }
 function frost(c,e,k){
  const id=e.index||0,p=ice[id];
  if(e.kind==='attack'){
   c.translate(26*e.dir,-43);
   for(let j=0;j<4;j++){
    const a=j*1.57+1.2*k;
    star(c,Math.cos(a)*23*out(k),Math.sin(a)*19*out(k),8*(1-k),e.pal,a*.2);
   }return;
  }
  // Fan of cut-glass shards. The back row opens first, the front follows.
  const r=id===1?117:82,n=id===1?12:9;
  for(let j=0;j<n;j++){
   const a=j*TAU/n,dx=Math.cos(a),dy=Math.sin(a),u=cl((k-.09*(1+dy))*1.26);
   if(u<=0||u>=1)continue;
   const x=dx*r*out(u*2.8),y=dy*r*.45*out(u*2.8),h=(34+((j*17)%26))*out(u*4)*(1-cl((u-.48)/.52)),w=h*.22;
   c.save();c.translate(x,y);c.rotate(dx*(id===1?.98:.38));
   fill(c,p[1],0,4,-w,-h*.5,1,-h,w,-h*.46);
   fill(c,p[0],-w,-h*.5,1,-h,-w*.2,-h*.28,0,4);
   fill(c,p[2],-w,-h*.5,1,-h,w,-h*.46,0,-h*.77);
   line(c,p[2],1,0,-h*.77,-w*.2,-h*.26);
   if(u>.17&&u<.67)star(c,0,-h-6,7*(1-(u-.17)*2),p,a);
   c.restore();
  }
  if(k<.78){
   c.save();c.globalAlpha*=1-k/.78;c.scale(1,.45);
   c.lineWidth=2;c.strokeStyle=p[0];c.beginPath();c.arc(0,0,r*out(2.5*k),0,TAU);c.stroke();c.restore();
  }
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
   else if(e.i===2&&e.kind==='skill'&&e.index===2)return false;
   else frost(c,e,u);
   return true;
  }finally{c.restore()}
 }
 globalThis.Q60Ink={paint};
})();

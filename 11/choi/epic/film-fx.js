// An · film perforations follow the local tangent of an arcing strip.
// All distances are logical canvas pixels. The camera projects both ends each frame.
(()=>{
 'use strict';
 const G=window,{sin,cos,PI,hypot,min,max}=Math,TAU=2*PI;
 const dark='#0e1c31',sky='#35d6ec',cold='#a7fffa',bone='#fffee3',gold='#ffcc67',red='#ff5d43';
 const sat=x=>min(1,max(0,x)),out=t=>1-(1-sat(t))**3,smooth=t=>t*t*(3-2*t);
 const lightCache=new Map();
 function glow(c,x,y,r,tint,alpha){
  if(alpha<=0||r<=0)return;
  if(!lightCache.has(tint)){
   const cv=document.createElement('canvas');cv.width=cv.height=96;
   const a=cv.getContext('2d'),d=a.createRadialGradient(48,48,1,48,48,48);
   d.addColorStop(0,tint);d.addColorStop(.39,tint+'88');d.addColorStop(1,tint+'00');
   a.fillStyle=d;a.fillRect(0,0,96,96);lightCache.set(tint,cv);
  }
  c.save();c.globalAlpha*=alpha;c.globalCompositeOperation='lighter';
  c.drawImage(lightCache.get(tint),x-r,y-r,r*2,r*2);c.restore();
 }
 function stroke(c,color,w){
  c.strokeStyle=color;c.lineWidth=w;c.stroke();
 }
 function ray(c,x,y,endX,endY,col,w){
  c.beginPath();c.moveTo(x,y);c.lineTo(endX,endY);stroke(c,col,w);
 }
 function ring(c,x,y,r,h,col,w=1,a=0,b=TAU){
  c.beginPath();c.ellipse(x,y,r,h,0,a,b);stroke(c,col,w);
 }
 function shard(c,x,y,angle,len,w,col){
  const a=cos(angle),b=sin(angle);
  c.beginPath();c.moveTo(x-len*a*.12,y-len*b*.12);
  c.lineTo(x+b*w,y-a*w);c.lineTo(x+len*a,y+len*b);c.lineTo(x-b*w,y+a*w);
  c.closePath();c.fillStyle=col;c.fill();
 }
 function flash(c,x,y,p,tint,quiet,size=1){
  const k=out(p),r=size*(1-p);
  glow(c,x,y,47*size,tint,r*.63);
  const n=quiet?4:9;
  for(let j=0;j<n;j++){
   const a=TAU*j/n+.16*sin(j*5+2),d=4+(quiet?8:20+j%4*4)*k*size;
   const X=x+d*cos(a),Y=y+d*sin(a);
   const l=(9+17*(j%3===1)+j%5)*r;
   shard(c,X,Y,a,l+1,3*r,dark);
   shard(c,X,Y,a,l,1.9*r,j%3?tint:gold);
  }
  for(let j=0;j<4;j++)shard(c,x,y,j*PI/2-.25,(j%2?17:24)*r,4*r,bone);
 }
 function corners(c,x,y,w,h,col){
  for(const a of [-1,1])for(const b of [-1,1]){
   c.beginPath();c.moveTo(x+a*(w-11),y+b*h);c.lineTo(x+a*w,y+b*h);c.lineTo(x+a*w,y+b*(h-9));
   stroke(c,dark,4);stroke(c,col,1.8);
  }
 }
 function echo(c,form,frame,x,y,face,h,alpha){
  if(alpha<=0)return;
  c.save();c.globalAlpha*=sat(alpha);
  // Keep the authored close-up/afterimage zoom relative to the current body.
  const i=form==='uni'||form==='an'?8:9;
  G.QEpicDraw(c,form,frame,x,y,face,h*G.QEpicHeight(i,form==='an'||form==='spirit')/75);
  c.restore();
 }
 // A quadratic bow with a different normal at every sprocket. Panel spacing
 // responds to distance so short dashes still read as a length of film.
 function film(c,x,y,u,v,bow,t,half=10){
  const d=hypot(u-x,v-y);
  if(d<5)return;
  const steps=min(60,max(8,Math.ceil((d+Math.abs(bow)*1.4)/10)*2));
  c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
  function point(i,j,move=false){
   const f=i/steps,k=4*bow*(1-2*f),n=j/hypot(d,k);
   const a=f*d-n*k,b=4*bow*f*(1-f)+n*d;
   if(move)c.moveTo(a,b);else c.lineTo(a,b);
  }
  c.beginPath();
  for(let i=0;i<=steps;i++)point(i,half,!i);
  for(let i=steps;i>=0;i--)point(i,-half);
  c.closePath();c.fillStyle='#09263ce0';c.fill();stroke(c,'#051b32',5);stroke(c,sky,2.4);stroke(c,cold,.95);
  const shift=(t-Math.floor(t))*2;
  c.beginPath();
  for(let i=shift;i<steps;i+=2){point(i,-half*.65,true);point(i,half*.65)}
  for(const sign of [-1,1]){
   for(let i=0;i<=steps;i++)point(i,sign*half*.65,!i);
  }
  stroke(c,cold,1);
  c.beginPath();
  for(const sign of [-1,1])for(let i=shift/2;i<steps-.43;i++){
   point(i,sign*half*.82,true);point(i+.43,sign*half*.82);
  }
  c.lineCap='butt';stroke(c,bone,1.65);
  c.restore();
 }
 // Blade edges are sharp on the leading side, dry on the trailing side.
 function cut(c,x,y,p,face,strokeNo,span,quiet){
  const k=quiet?.54:out(p*1.8);
  c.save();c.translate(x,y);c.scale(face<0?-1:1,strokeNo===1?-1:1);
  c.rotate((strokeNo===2?.04:-.67)+(k-.7)*.37);
  const len=span*(.62+.49*k);
  const w=(quiet?9:14)*(1-p*.78);
  glow(c,0,0,span*.85,sky,.36*(1-p));
  c.beginPath();c.moveTo(-len,15);
  c.bezierCurveTo(-len*.55,-w-10,len*.4,-w*1.75,len,-5);
  c.bezierCurveTo(len*.38,-w*1.64,len*.13,w*.64,-len,15);
  c.closePath();c.fillStyle=sky;c.fill();stroke(c,dark,3.2);stroke(c,cold,1.35);
  c.beginPath();c.moveTo(-len,15);c.quadraticCurveTo(-len*.14,-w*2.24,len,-5);
  c.quadraticCurveTo(-len*.16,-w*1.5,-len,15);c.fillStyle=bone;c.fill();
  if(!quiet){
   for(let i=0;i<3;i++){
    c.beginPath();c.moveTo(-len*(.92-.095*i),24+3*i);
    c.quadraticCurveTo(-len*.16,2+3*i,len*(.55-.10*i),2+i*2);
    stroke(c,i===1?cold:sky,1.4-i*.34);
   }
  }
  c.restore();
 }
 function attack(c,f,x,y,u,v,p,quiet){
  const dir=f.face||1,no=f.stroke||0,size=f.small?.56:1;
  if(hypot(u-x,v-y)>69)shard(c,x,y-36,Math.atan2(v-y+4,u-x),hypot(u-x,v-y)*.94,4*(1-p),cold);
  cut(c,u,v-30,p,dir,no,(no===2?82:67)*size,quiet);
  if(!f.small)flash(c,u,v-30,p,sky,quiet,.87);
 }
 function jump(c,f,x,y,u,v,p,quiet){
  const face=f.face,k=out(p),dist=hypot(u-x,v-y);
  c.save();c.globalAlpha*=(1-.62*p);
  if(!quiet&&dist>46)echo(c,'an',f.stroke===0?2:3,x,y,face,75,.44*(1-p));
  if(dist>24)film(c,x,y-36,u,v-32,quiet?7:(f.stroke%2?-1:1)*min(53,dist*.28),k,8);
  c.restore();
  cut(c,u,v-31,p,face,f.stroke,63,quiet);
  corners(c,u,v-34,34+10*k,31+6*k,sky);
 }
 function retake(c,f,x,y,u,v,p,quiet){
  const d=hypot(u-x,v-y),q=out(p*1.4),a=quiet?0:-p*1.45;
  if(d>28){
   if(!quiet)for(let j=0;j<3;j++){
    const h=j/3;
    echo(c,'an',3-j,x+(u-x)*h,y+(v-y)*h,f.face,72,.42*(1-p));
   }
   film(c,x,y-33,u,v-30,quiet?8:min(40,d*.24),-q*2,9);
  }
  const radius=51+12*q;
  glow(c,u,v-35,81,sky,.26);
  ring(c,u,v,radius,radius*.31,dark,5);ring(c,u,v,radius,radius*.31,cold,2.5);
  corners(c,u,v-38,radius,radius-12,cold);
  for(let i=0;i<2;i++){
   const angle=a+i*PI;
   ring(c,u,v-38,radius*.9,radius*.9,sky,2.5,angle,angle+2);
   shard(c,u+radius*.9*cos(angle),v-38+radius*.9*sin(angle),angle-PI/2,14,5,cold);
  }
  for(let i=0;i<2;i++){
   const X=u-5+i*13,Y=v-88;
   c.beginPath();c.moveTo(X-10,Y);c.lineTo(X+2,Y-8);c.lineTo(X+2,Y+8);c.closePath();
   stroke(c,dark,3);c.fillStyle=gold;c.fill();
  }
 }
 function change(c,f,x,y,p,quiet){
  const d=f.face||1,arriving=f.form==='an',q=out(p*1.2);
  const tint=arriving?sky:red;
  const r=quiet?58:33+34*q;
  if(!quiet)echo(c,arriving?'uni':'an',arriving?4:5,x-d*q*44,y,d,76,.68*(1-p));
  glow(c,x,y-38,r*1.35,tint,.33);
  film(c,x-r,y-28,x+r,y-28,-r*.96,quiet?0:p*2,7);
  for(const side of [-1,1]){
   const X=x+side*(r-6),Y=y-43+side*sin(p*TAU)*10;
   G.QTarotCard(c,X,Y,.77,side*(.22+p*.3),side===1?1:0);
   shard(c,X,Y-10,Math.PI*1.5,27,2.6,cold);
  }
  ring(c,x,y,r,r*.32,tint,3);ring(c,x,y,r*.82,r*.26,bone,1);
 }
 function director(c,f,x,y,u,v,p,quiet){
  const a=f.age,dir=f.face||1,fromAn=f.form==='an',d=hypot(u-x,v-y);
  const h=smooth(sat((a-.29)/.28)),back=smooth(sat((a-1.05)/.29));
  const W=x+dir*(d<100?29:42),H=y-45;
  if(fromAn)echo(c,'uni',a<.19?1:a<.32?2:a<1.1?4:5,x-dir*52,y+1,dir,78,sat(a*11)*sat((1.5-a)*4));
  // U Nhi turns the Star into a doorway, then the strip unspools from the frame.
  if(a<.79){
   const open=out(a/.23)*sat((.79-a)/.3);
   glow(c,W,H,82,red,.5*open);
   corners(c,W,H,36*open,51*open,gold);
   G.QTarotCard(c,W,H,2.04*open,dir*(.25-.18*open),0);
   for(const b of [-1,1])G.QTarotCard(c,W+dir*b*38*open,H-40*open,.65*open,b*.72,b===1?2:1);
  }
  if(a>.18&&a<1.36){
   const stretch=out((a-.18)/.28),radius=min(102,45+d*.21);
   const left=x-dir*34,right=u+dir*25;
   const X=left+(right-left)*stretch,Y=y-38+(v-y)*stretch;
   c.save();c.globalAlpha*=sat((1.36-a)/.38);
   film(c,left,y-38,X,Y-4,-radius*(quiet?.5:1),quiet?0:a*2.5,10);
   if(!quiet)film(c,left,y-33,X,Y+16,34+radius*.2,-a*2.5,7);
   c.restore();
  }
  if(a>.27 && a<1.27){
   const t=h*(1-back);
   const X=x+(u-x-35*dir)*t,Y=y+(v-y)*t-(quiet?3:43)*sin(PI*t);
   const frame=a<.31?1:a<.46?3:a<1.03?4:5;
   if(!quiet&&d>70&&h<1)echo(c,'an',3,X-dir*29,Y+8,dir,80,.36);
   glow(c,X-dir*16,Y-36,63,sky,.29);
   echo(c,'an',frame,X,Y,dir,89,sat((1.27-a)*5)*sat((a-.27)*17));
  }
  if(a>.50&&a<1.46)corners(c,u,v-33,56,51,a<1.16?cold:gold);
  if(a>.9){
   const t=sat((a-1.16)/.41),scale=1.98*out((a-.9)/.24);
   if(t===0)G.QTarotCard(c,u,v-34,scale,-.13,2);
   else{
    // Two halves of the engraved card separate on the final damage tick.
    for(const side of [-1,1]){
     c.save();c.translate(u+side*t*68,v-34-t*24);c.rotate(side*t*.85-.13);
     c.beginPath();c.rect(side<0?-32:0,-45,32,90);c.clip();
     G.QTarotCard(c,0,0,scale,0,2);c.restore();
    }
    cut(c,u,v-35,t,dir,0,92,quiet);
    cut(c,u,v-35,t,dir,1,92,quiet);
    flash(c,u,v-35,t,gold,quiet,1.46);
   }
  }
 }
 function dodge(c,f,x,y,p,quiet){
  const d=f.face||1;
  if(!quiet)echo(c,f.form,f.form==='spirit'?0:2,x,y,d,75,.39*(1-p));
  for(let i=0;i<3;i++)shard(c,x-d*(17+i*4),y-14-i*16,d<0?PI:0,(44+10*i)*(1-p),2,f.tone);
 }
 G.QFilmFX=(c,f,x,y,u,v,p,r,quiet)=>{
  if(f.kind==='director')director(c,f,x,y,u,v,p,quiet);
  else if(f.kind==='slash')attack(c,f,x,y,u,v,p,quiet);
  else if(f.kind==='film')jump(c,f,x,y,u,v,p,quiet);
  else if(f.kind==='retake')retake(c,f,x,y,u,v,p,quiet);
  else if(f.kind==='gate')change(c,f,x,y,p,quiet);
  else if(f.kind==='dodge')dodge(c,f,x,y,p,quiet);
  else if(f.kind==='spark')flash(c,x,y-31,p,f.tone,quiet,.84);
 };
})();

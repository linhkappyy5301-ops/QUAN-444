// Giấc Mơ Có Thật · The eyes in the chest become the face of the pilot.
// Physical release and re-entry share a path, separately timed from the attack pose.
(()=>{
 'use strict';
 const G=window,{sin,cos,PI,min,max}=Math,tau=PI*2;
 const sat=t=>min(1,max(0,t)),ease=t=>{t=sat(t);return t*t*(3-2*t)};
 const ink='#241933',gold='#ffe253',mint='#77ffcf',white='#fffde6',purple='#dab1ff';
 function oval(c,x,y,r,h,col,edge,w=1){
  c.beginPath();c.ellipse(x,y,r,h,0,0,tau);
  if(col){c.fillStyle=col;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
 }
 function gel(c,y,h){
  const f=c.createLinearGradient(0,y,0,y+h);
  f.addColorStop(0,'#fff9ed');f.addColorStop(.24,'#dfbaff');f.addColorStop(.43,'#6855a2');
  f.addColorStop(.68,'#3ccab4');f.addColorStop(.85,'#afffce');f.addColorStop(1,'#4ba5ce');
  return f;
 }
 function fill(c,col,w=1.7){
  c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=ink;c.lineWidth=w;c.stroke();
 }
 function drop(c,x,y,len,r,tint){
  if(len<1||r<=0)return;
  c.beginPath();c.moveTo(x-r,y);
  c.bezierCurveTo(x+r*.53,y+len*.58,x-r*2.1,y+len,x,y+len+r*.42);
  c.bezierCurveTo(x+r*1.99,y+len,x-r*.34,y+len*.62,x+r,y);
  fill(c,tint,1.05);oval(c,x-.38*r,y+len-1.15*r,.34*r,.57*r,white);
 }
 function pool(c,t,time,quiet){
  if(t<=.015)return;
  c.save();
  c.scale(Math.sqrt(t),min(1,t*1.45));
  const w=quiet?0:time*3;
  c.globalAlpha*=.93;
  oval(c,0,3,59,11,'#25193aa0');
  c.beginPath();
  for(let i=0;i<=54;i++){
   const a=i*tau/54,k=1+.091*cos(a*7+w)+.078*sin(a*4-w);
   c.lineTo(cos(a)*k*57,sin(a)*k*11);
  }
  fill(c,gel(c,-10,23),2.2);
  oval(c,-2,0,40,6.4,'#2d4664ab',mint,1.1);
  for(let j=0;j<5;j++){
   const x=-41+j*21,y=5+sin(j*1.37+w)*2;
   oval(c,x,y,3+.9*sin(j),1.2,white);
  }
  if(!quiet)for(let j=0;j<4;j++){
   const a=w*.47+j*1.57;
   oval(c,cos(a)*64,sin(a)*9,3.7,2.2,j%2?mint:purple,ink,1);
  }
  c.restore();
 }
 G.QMolt=function(c,s,face,quiet,spirit){
  const live=s.form==='spirit',time=s.t;
  let p=live?1:0;
  if(s.shell){
   const m=s.shell;
   const k=sat((time-m.start)/m.life);
   p=m.out?k:1-k;
  }
  if(quiet)p=live?1:0;
  if(p<=0)return false;
  // All shell coordinates, including its cutout, use the same 76-unit body.
  const k=G.QEpicHeight(9)/76;
  c.save();c.scale(k,k);
  try{return shell(c,p,time,face,quiet,spirit)}finally{c.restore()}
 };
 function shell(c,p,time,face,quiet,spirit){
  pool(c,ease((p-.09)/.58),time,quiet);
  if(p>=1||!spirit?.naturalWidth)return false;
  const d=face<0?-1:1,b=9*d;
  const cast=ease((p-.12)/.62),open=ease((p-.11)/.45);
  const drain=ease((p-.21)/.6),lip=-82+85*drain;
  // A shrinking upper edge, split at the chest. Pearly lobes crest the two flanks.
  if(p<.81){
   const edge=x=>lip+37*open*Math.exp(-((x-b)**2)/185)+3*sin(.25*x+8*p);
   c.save();c.beginPath();c.moveTo(-52,4);
   for(let i=-52;i<=52;i+=2)c.lineTo(i,edge(i));
   c.lineTo(52,4);c.closePath();c.clip();
   G.QEpicDraw(c,'slime',p<.09?0:2,0,0,d,76);
   c.restore();
   if(p>.23)for(let j=-3;j<=3;j++){
    const x=j*11+b*.4,y=edge(x);
    const len=min(-y+2,13+7*sin(3*j+11*p));
    if(y>0||y< -61+Math.abs(x)*.55)continue;
    drop(c,x,y,len,3.7,gel(c,y,len+2));
   }
  }
  if(p<.39){
   const k=sin(PI*p/.39);
   oval(c,b,-34,11+10*k,13+10*k,'#9dfff92a',white,1.55);
   oval(c,b,-34,10*k,12*k,'#211930d9',mint,1);
   for(let j=0;j<4;j++)oval(c,b+sin(j*PI/2)*4,-35+cos(j*PI/2)*5,.95+k*.56,1.9+k,gold);
  }
  // The face is first aligned with the four lights inside the original slime.
  if(p>.14){
   const h=25+51*cast,dy=-34+h*.82-37*cast-6*sin(PI*cast),dx=(b-d*1.3)*(1-cast);
   c.save();
   c.globalAlpha*=ease((p-.14)/.13);
   G.QEpicDraw(c,'spirit',0,dx,dy,d,h);
   c.restore();
  }
  if(p>.17&&p<.96){
   const t=sat((p-.17)/.79),a=sin(PI*t);
   for(const side of [-1,1]){
    const X=b*(1-cast)+side*(9+27*cast),Y=-31-24*cast;
    // A filament briefly connects each shoulder to the puddle and then breaks.
    if(t<.68){
     const R=7*(1-t/.68)+.35,baseX=X+side*8;
     const neck=X+side*(3+2*sin(t*7)),mid=(Y+3)*.5;
     c.beginPath();c.moveTo(X-R,Y);
     c.bezierCurveTo(X-R*1.4,Y+8,neck-R*.32,mid-9,neck-R*.32,mid);
     c.bezierCurveTo(neck-R*.32,mid+9,baseX-R*.55,-1,baseX-R*1.7,2);
     c.quadraticCurveTo(baseX,5,baseX+R*1.65,2);
     c.bezierCurveTo(baseX+R*.65,0,neck+R*.32,mid+8,neck+R*.32,mid);
     c.bezierCurveTo(neck+R*.32,mid-9,X+R*1.4,Y+8,X+R,Y);
     fill(c,gel(c,Y,57),1.2);
     oval(c,X-R*.42,Y+3,.23*R,2.3,white);
    }
    for(let j=0;j<3;j++){
     const t1=sat((t-.1*j)/.79),X1=X+side*(j*5+4*t1),Y1=Y+(2-Y)*t1*t1;
     drop(c,X1,Y1,min(max(0,2-Y1),6+12*t1),a*(1.7+j*.8),j%2?purple:mint);
    }
   }
  }
  return true;
 }
})();

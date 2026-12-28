// Antigravity. Enemies keep their collision coordinates. Displacement is a
// projection of the timed stun so the floor marker and the slam stay aligned.
(()=>{
 'use strict';
 const {PI,cos,sin,min,max}=Math,T=PI*2;
 const cap=a=>max(0,min(1,a)),ease=t=>{t=cap(t);return t*t*(3-2*t)};
 const mint='#56ffe1',mag='#ff83dc',milk='#fffadb',ink='#1c1339';
 const lift=(age,quiet)=>ease((age-.12)/.55)*(1-ease((age-.91)/.17))*(quiet?12:65);
 window.QGravityLift=lift;
 window.QGravityFX=(c,f,x,y,u,v,p,r,quiet)=>{
  const a=f.age,spin=quiet?0:a,up=lift(a,quiet);
  const h=139+up*.57,top=y-h,m=ease(a/.21),w=r*(.52+.48*m);
  const depth=typeof ID==='number'?ID:.55;
  function oval(x,y,w,h,color,n,fill){
   c.beginPath();c.ellipse(x,y,w,h,0,0,T);
   if(fill){c.fillStyle=fill;c.fill()}
   if(n){c.strokeStyle=color;c.lineWidth=n;c.stroke()}
  }
  function line(x,y,u,v,col,w){
   c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()
  }
  function lozenge(x,y,s,h,col){
   c.beginPath();c.moveTo(x,y-h);c.lineTo(x+s,y);c.lineTo(x,y+h);c.lineTo(x-s,y);
   c.closePath();c.fillStyle=col;c.fill();
  }
  const crash=cap((a-1.08)/.49);
  c.save();c.globalAlpha*=(1-ease(crash*2))*m;
  const d=c.createLinearGradient(0,top,0,y);
  d.addColorStop(0,'#82fffe89');d.addColorStop(.48,'#9052fd28');d.addColorStop(1,'#fd78dc39');
  c.beginPath();c.moveTo(x-w*.48,top);c.lineTo(x-w,y);
  c.bezierCurveTo(x-w*.65,y+w*depth,x+w*.65,y+w*depth,x+w,y);
  c.lineTo(x+w*.48,top);c.fillStyle=d;c.fill();
  oval(x,y,w,w*depth,ink,4.5);oval(x,y,w,w*depth,mint,2);
  oval(x,top,w*.53,21,ink,5,'#1e113b');oval(x,top,w*.53,21,mint,2);
  oval(x,top,w*.42,15,mag,1.5,'#0e0c21');
  for(let j=0;j<3;j++){
   const t=spin*2.8+j*T/3;
   lozenge(x+cos(t)*26,top+sin(t)*4,4,9,'#ffdf63');
  }
  for(let j=0;j<14;j++){
   const t=j*T/14+spin*.9;
   const X=x+w*cos(t),Y=y+w*depth*sin(t);
   const U=x+w*.53*cos(t),V=top+21*sin(t);
   lozenge(U,V,2.7,4.7,j%2?mag:milk);
   if(Math.abs(cos(t))>.92)line(X,Y,U,V,j%2?mint:mag,2);
   if(!quiet){
    const k=(spin*.95+j*.3819)%1,dx=X+(U-X)*k,dy=Y+(V-Y)*k;
    line(dx,dy,dx+(U-X)*.095,dy+(V-Y)*.095,j%2?'#ffe6fa92':'#97fffccf',1.25);
    lozenge(dx,dy,2.5,3.8,j%3?mint:mag);
   }
  }
  if(a>.91){
   const k=ease((a-.91)/.17);
   oval(x,top+h*k,w*(.45+.55*k),16+depth*w*.49*k,mag,4);
   oval(x,top+h*k+2,w*(.45+.55*k),16+depth*w*.49*k,milk,1.6);
  }
  c.restore();
  if(crash<=0)return;
  const n=1-(1-crash)**3;
  oval(x,y,n*w,n*w*depth,mint,4*(1-crash)+.5);
  oval(x,y,n*w*.82,n*w*.82*depth,mag,3);
  for(let i=0;i<(quiet?6:18);i++){
   const ang=i*T/(quiet?6:18),k=n*(.52+.42*(i%3)/2);
   const dx=w*cos(ang),dy=w*depth*sin(ang);
   const fall=quiet?0:sin(PI*crash)*(13+i%5*13);
   line(x+dx*k*.6,y+dy*k*.6,x+dx*k,y+dy*k-fall,ink,4);
   line(x+dx*k*.6,y+dy*k*.6,x+dx*k,y+dy*k-fall,i%2?mint:mag,2.3);
   lozenge(x+dx*k,y+dy*k-fall,3,7,milk);
  }
 };
})();

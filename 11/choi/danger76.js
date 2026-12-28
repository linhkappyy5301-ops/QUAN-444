// Quận 444 · Ground warnings use the combat clock, even during hit stop.
// Keep simulation in world coordinates. Only the keyline and arrow are in pixels.
(()=>{
 'use strict';
 const ink='#1a0e1a',light='#fff3cd',tau=Math.PI*2,top=-Math.PI/2;
 const fraction=n=>Math.max(0,Math.min(1,n));
 // visible() includes stealth. Use the same continuous geometry as shots
 // for the final cover test, including thin and diagonal intersections.
 function reach(x,y,dx,dy){
  if(typeof sweepShots76==='undefined'||!sweepShots76.wall)return Infinity;
  return sweepShots76.wall(x,y,dx,dy);
 }
 function open(a,b){
  return visible(a,b)&&reach(a.x,a.y,b.x-a.x,b.y-a.y)>1;
 }
 function stroke(color,w,alpha=1){
  ctx.lineWidth=w;ctx.strokeStyle=color;ctx.globalAlpha=alpha;ctx.stroke();
 }
 function arrow(x,y,a,r,col=light){
  ctx.save();ctx.translate(x,y);ctx.rotate(a);
  ctx.beginPath();ctx.moveTo(-r,-r*.72);ctx.lineTo(0,0);ctx.lineTo(-r,r*.72);
  stroke(ink,4,.85);stroke(col,2);ctx.restore();
 }
 function point(x,y,a,L,r,col){
  const q=pr(x,y,1),p=pr(x+Math.cos(a)*L,y+Math.sin(a)*L,1);
  arrow(p[0],p[1],Math.atan2(p[1]-q[1],p[0]-q[0]),r,col);
 }
 // The outer boundary stays still. A bright sector fills clockwise from 12.
 function disc(x,y,r,col,progress,inner=0,hot=false,threat=true){
  const q=pr(x,y,1),k=fraction(progress);
  if(threat)globalThis.Q98Grip?.disc(x,y,r,inner,k);
  function arc(radius,end=tau){
   const a=radius*IZOOM;
   ctx.moveTo(q[0],q[1]-a*ID);ctx.ellipse(q[0],q[1],a,a*ID,0,top,top+end);
  }
  ctx.save();ctx.beginPath();arc(r);if(inner>0)arc(inner);
  ctx.globalAlpha=hot?.42:.08+.13*k;ctx.fillStyle=col;ctx.fill('evenodd');
  stroke(ink,4,.75);stroke(col,2,.8+.2*k);
  if(k>0){ctx.beginPath();arc(r,k*tau);stroke(light,hot?1.5:2.3)}
  ctx.restore();
 }
 // Draw the actual shot direction with an advancing tracer. Dashed section
 // remains ahead of the tracer while the attack can still be interrupted.
 function ray(x,y,a,L,col,progress,side=false){
  const vx=Math.cos(a)*L,vy=Math.sin(a)*L,limit=Math.min(1,reach(x,y,vx,vy));
  if(limit<=0)return;
  globalThis.Q98Grip?.ray(x,y,vx,vy,limit,progress);
  const p=pr(x,y,2),q=pr(x+vx*limit,y+vy*limit,2);
  const dx=q[0]-p[0],dy=q[1]-p[1],k=fraction(progress);
  ctx.save();ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);
  ctx.setLineDash([7,5]);stroke(ink,side?2.5:4,.58);stroke(col,side?1.2:2,side?.65:.88);
  if(!side){
   ctx.setLineDash([]);ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(p[0]+dx*k,p[1]+dy*k);
   stroke(ink,4,.78);stroke(col,2.2);arrow(p[0]+dx*k,p[1]+dy*k,Math.atan2(dy,dx),8);
  }
  ctx.restore();
 }
 function bossFan(b){
  const k=1-b.timer/.85,col='#ff604e';
  disc(b.x,b.y,125,col,k);
  for(let i=0;i<b.count76;i++)point(b.x,b.y,b.aim76+tau*i/b.count76,140,9,k>.75?light:col);
 }
 globalThis.Q76Danger=Object.freeze({open,point,disc,ray,bossFan});
})();

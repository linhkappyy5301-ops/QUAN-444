// Cá Đèn • reflected on the quay, guides on land. Drawn in the ground pass
// below feet, telegraphs and cover. No agents or mutations of the pathfinder.
(()=>{
 'use strict';
 const G=globalThis, P=G.Q90Block, {sin,cos,PI}=Math;
 const mint='#4df8d5',amber='#ffb749',ruby='#ff546b', gold='#ffda70';
 const colors=['#136267','#53f4d0','#fffaca','#ffb944','#bf4530','#133841','#e2fffd'];
 const clock=()=>G.Q4J.state.clock;
 let bloom=null,spent=false;
 Q4.onEnter.push(()=>{bloom=null;spent=false});
 const wake=c=>{
  if(spent||!ldAccepted||!P.live()||G.Q59Tap?.active||G.Q80Training?.active)return;
  spent=true;
  bloom={x:c.x,y:c.y,start:clock(),tint:c.type==='blood'?ruby:mint};
 };
 // Fin and tail phases are cached at native texel size. The white lamp,
 // diagonal scale plates and gold fork remain legible at phone density.
 const cells=[];
 function sprite(index){
  if(cells[index])return cells[index];
  const im=P.canvas(36,22),b=im.getContext('2d'),s=sin(index*PI/4);
  function r(x,y,w,h,k){b.fillStyle=colors[k];b.fillRect(x,Math.round(y),w,h)}
  for(let i=0;i<10;i++){
   let u=10-i,v=11+s*i*.43,d=Math.ceil(i*.37);
   r(u,v-d,1,2*d+1,i<3?1:4);
   r(u,v-d-1,1,2,3);r(u,v+d,1,2,3);
   if(i>6)b.clearRect(u,Math.round(v)-1,1,3+(i-7));
  }
  for(const m of [-1,1])for(let n=0;n<6;n++){
   r(14+n,11+m*(8-n*.55+s),1,2,n<2?2:3);r(14+n,12+m*(7-n*.55+s),1,2,0);
  }
  r(7,10+s,19,3,5);r(10,9,16,5,0);r(13,7,12,8,0);
  r(16,6,7,10,0);r(18,6,6,2,3);r(23,8,5,6,1);r(26,9,4,4,3);
  r(12,8,10,2,1);r(10,10,12,2,2);r(16,13,8,2,1);r(21,7,2,8,3);
  for(let i=12;i<=18;i+=3){r(i,9,1,3,0);r(i+1,12,1,2,0)}
  r(24,8,3,3,5);r(25,8,2,2,6);r(28,11,2,1,4);
  r(24,5,1,3,3);r(25,4,2,1,3);r(27,3,5,1,3);r(31,4,1,2,3);
  r(30,5,4,3,3);r(31,5,2,2,6);
  cells[index]=im;return im;
 }
 function fish(x,y,dir,scale,t,sheen,a){
  if(x< -70||x>VW+70||y< -70||y>VH+70||a<=0)return;
  ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.rotate(dir);
  ctx.scale(scale,cos(dir)<0?-scale:scale);
  P.glow(ctx,-3,0,44,21,sheen,.76);
  ctx.drawImage(sprite(Math.floor(t*18)&7),-18,-11);
  P.glow(ctx,13,-5,12,11,amber,.96);
  ctx.restore();
 }
 function wave(x,y,r,tint,a,phase){
  ctx.save();ctx.translate(x,y);ctx.rotate(-.084);ctx.scale(1,.48);
  ctx.globalAlpha*=a;ctx.lineWidth=1.8;ctx.strokeStyle=tint;
  ctx.beginPath();
  for(let i=0;i<4;i++){
   const k=i*PI/2+phase;
   ctx.moveTo(r*cos(k),r*sin(k));ctx.arc(0,0,r,k,k+1.28)
  }
  ctx.stroke();ctx.restore()
 }
 function harbour(t,calm){
  const R=Q4.R;
  if(!R||pr(R.x0,R.y1)[0]<-20||G.Q4Street?.scene?.()===2)return;
  const band=R.y1-R.y0;
  const tone=Q4.zone===1?'#6be0f4':Q4.zone===2?'#ff7851':amber;
  // A broken reflection follows the projected waterline. No new light on land.
  for(let i=0;i<4;i++){
   const p=i*2.51+Q4.zone*.71,[x,y]=pr(R.x0-13,(i+.23)*band/4+R.y0);
   if(y< -90||y>VH+90||x< -70)continue;
   const tick=t*1.21+p;
   P.glow(ctx,x-16,y,52,96,tone,.18+.04*sin(tick));
   for(let j=0;j<17;j++){
    const k=j*.059,v=(1-k)*(.6+.33*cos(tick*2+j*3.1)),len=3+13*v;
    ctx.globalAlpha=v*.51;
    ctx.fillStyle=j%4?tone:'#ffe6c8';
    ctx.fillRect(Math.floor(x-17+8*sin(3*p+j*5+tick)-len*.5),Math.floor(y+5*j-24+1.7*sin(j+tick)),len,1.3);
   }
   ctx.globalAlpha=1;
  }
  if(calm||VW<560)return;
  const lead=R.y1+60-((t*26+band*.16)%(band+180));
  for(let j=2;j>=0;j--){
   const f=t*1.12-j*.77,u=R.x0-95+sin(f)*13+j%2*21;
   const [x,y]=pr(u,lead+j*38);
   if(y< -30||y>VH+30)continue;
   fish(x,y,-1.72+.48*cos(f),j?.44:.7,t+j,mint,j?.42:.65);
  }
 }
 function current(t,calm){
  const age=bloom?t-bloom.start:10,burst=age>=0&&age<1.95;
  if(bloom&&!burst)bloom=null;
  const moving=U4.path?.length>0;
  if(!burst&&(!moving||calm))return;
  const path=moving?U4.path:U4.navPath,fade=burst?Math.min(1,age*6,(1.95-age)*2.5):0;
  if(burst){
   const [x,y]=pr(bloom.x,bloom.y,1);
   P.glow(ctx,x,y,128,62,bloom.tint,fade*.46);
   if(calm)return;
   for(let i=0;i<2;i++){
    const a=(age-i*.18)/1.28;
    if(a<0||a>=1)continue;
    wave(x,y,12+116*(1-(1-a)**2),i?mint:gold,.87*(1-a),a*1.7+i)
   }
   // The small school fans out from the *collected* shard in world space.
   for(let j=0;j<4;j++){
    let a=age-j*.055;
    if(a<0)continue;
    const d=j*PI*.5+a*1.76+.34,r=23+a*79;
    const [u,v]=pr(bloom.x+r*cos(d),bloom.y+r*sin(d),5+7*sin(a*3)**2);
    const [w,h]=pr(bloom.x+(r+2)*cos(d+.054),bloom.y+(r+2)*sin(d+.054),5+7*sin(a*3)**2);
    fish(u,v,Math.atan2(h-v,w-u),j%2?.85:1.22,t+j,j===0?gold:mint,fade);
    for(let k=1;k<7;k++){
     let f=d-k*.08,z=r-k*2.9;
     const [ax,ay]=pr(bloom.x+z*cos(f),bloom.y+z*sin(f),4);
     ctx.globalAlpha=fade*(7-k)*.104;ctx.fillStyle=k%2?'#bcfff1':gold;
     ctx.fillRect(Math.round(ax),Math.round(ay),k<3?3:2,2)
    }
    ctx.globalAlpha=1;
   }
  }
  if(!path?.length||(burst&&age<1.02))return;
  let gap=moving?76+11*sin(3*t):66+125*(age-1.02),prev=player;
  for(const p of path){
   const l=dist(p,prev);
   if(l>gap){
    if(p===path[path.length-1]&&l-gap<28)return;
    const [a,b]=pr(prev.x,prev.y),[c,d]=pr(p.x,p.y);
    const dir=Math.atan2(d-b,c-a),s=4*sin(6*t);
    fish(a+(c-a)*gap/l-s*sin(dir),b+(d-b)*gap/l+s*cos(dir),dir,1.07,t,mint,moving?.85:fade);
    break;
   }
   gap-=l;prev=p;
  }
 }
 function floor(){
  if(mode!=='play'||!P.live()||G.Q59Tap?.active||G.Q80Training?.active||G.Q97Boss?.actor)return;
  const t=clock(),calm=P.still();
  ctx.save();ctx.imageSmoothingEnabled=false;
  harbour(calm?0:t,calm);current(t,calm);
  ctx.restore();
 }
 G.Q98Song=Object.freeze({floor,wake});
})();

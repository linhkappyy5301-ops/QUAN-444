// Ba vết xước • ink the contact point in the actual world pass. No extra
// camera, animation clock, overlay element, simulation stop or game RNG.
(()=>{
 'use strict';
 const G=globalThis,J=G.Q4J.state,media=matchMedia('(prefers-reduced-motion:reduce)');
 const tau=2*Math.PI,{cos,sin,min,max}=Math;
 let shot=null,lock=0,run=0,last=-Infinity,owner=null;
 // Frenzy uses the existing 2.8-second kill streak. It does not change
 // the scoring multiplier, hit timing or the player's control of the party.
 const threshold=5;
 let reel=null;
 function reset(){reel=null;shot=null;lock=0;run=0;last=-Infinity;owner=null}
 Q4.onEnter.push(reset);
 function hurt(){reel=null;run=0;last=-Infinity;shot=null}
 const quiet=()=>J.reduce||media.matches||document.body.classList.contains('ui57-still');
 const ready=()=>mode==='play'&&player&&ldAccepted&&!ldRewarded&&Q4.spec&&!Q4.spec.practice&&
   !G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q69Entry?.active&&
   !G.Q97Boss?.actor&&!G.Q444StreetHub?.active&&!document.hidden;
 function onKill(){
  if(J.combo===1)reel=null;
  if(J.combo<3||J.combo>threshold||!ready()||quiet()||J.stamp?.large)return;
  if(!reel){
   if(navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||''))return;
   const clip=reel={age:0,started:false,image:null};
   G.Q84Film.load('transform').then(im=>{
    if(reel===clip)clip.image=im
   })
  }
  // Crossing the threshold is the only trigger. Even a single explosion
  // that takes the chain from 2 to 9 counts as just one entrance.
  if(J.combo===threshold)reel.started=true
 }
 function hit(target){
  if(!ready()||!target||target===boss&&target.dead||J.stamp?.large||quiet())return;
  if(owner!==player){run=0;last=-Infinity;shot=null;owner=player}
  // A spread, a piercing arrow or a crowd hit is one clean beat. A kill
  // chain uses the existing combo score, including kills on that same beat.
  const n=J.combo,chain=target.dead&&target!==boss&&n>=3&&(n===3||n===5||n%4===0);
  const beat=J.clock-last>=.085;
  if(beat){last=J.clock;run++}
  const clean=beat&&(run===3||run>3&&(run-3)%5===0);
  if(!chain&&!clean)return;
  // A crowd can cross two thresholds in one swing. Upgrade that impression
  // instead of flashing twice, and suppress consecutive effects.
  if(lock>0){
   if(chain&&shot&&shot.age<.055){shot.hot=true;shot.level=max(shot.level,n)}
   return
  }
  const big=target===boss,high=target.c80?.wing?target.z+20:target.type==='fly'?48:big?62:23;
  const [x,y]=pr(target.x,target.y,high),[a,b]=pr(player.x,player.y,28);
  if(x<0||x>VW||y<0||y>VH)return;
  const dir=(Math.abs(x-a)<6?player.face||1:Math.sign(x-a));
  shot={x:target.x,y:target.y,z:high,age:0,hot:chain,level:n,
   dir,tilt:max(-.52,min(.52,Math.atan2(y-b,Math.abs(x-a)+15)))-.18,big};
  lock=1.65;
 }
 function tick(dt){
  lock=max(0,lock-dt);
  if(reel&&(!J.combo||!ready()||quiet()||J.stamp?.large||
     reel.started&&(J.combo<threshold||(reel.age+=dt)>=1.2)))reel=null;
  if(shot&&((shot.age+=dt)>(shot.hot?.205:.177)||owner!==player||!ready()||quiet()))shot=null
 }
 // Each spike has its own vanishing point and a split trailing edge.
 function spike(x,y,u,v,w,colour){
  const length=Math.hypot(u,v)||1,nx=-v*w/length,ny=u*w/length;
  ctx.fillStyle=colour;ctx.beginPath();ctx.moveTo(x,y);
  ctx.lineTo(x+u+nx,y+v+ny);
  ctx.lineTo(x+u*.59+nx*.15,y+v*.59+ny*.15);
  ctx.lineTo(x+u-nx,y+v-ny);ctx.closePath();ctx.fill()
 }
 function frame(x,y,c,k){
  // Only the four margins are inked. The centre, touch keys and HP cues
  // are always visible. Rays are anchored to the strike on either aspect.
  const side=min(VW,VH);
  for(let i=0;i<36;i++){
   const f=(i*.618033989)%1,edge=i%4;
   const bx=edge<2?(edge?VW+4:-4):VW*f,by=edge>=2?(edge===2?-4:VH+4):VH*f;
   const dx=x-bx,dy=y-by,d=Math.hypot(dx,dy);
   const sharp=i%5===0,L=min(d*.5,side*(sharp?.30:.075+.098*f))*(1-k*.88);
   if(L<3)continue;
   const u=dx*L/d,v=dy*L/d;
   spike(bx+u,by+v,-u,-v,sharp?16:5,'#080a0e');
   spike(bx+u*.83,by+v*.83,-u*.83,-v*.83,sharp?5:1.8,i%3?c:'#fff5ca')
  }
 }
 function ink(s,k){
  const hit=s.hot?'#ff5132':'#b0ff47',back=s.hot?'#912018':'#008f76';
  const tint=s.hot?'#ffd469':'#74ffdf',paper='#fff8d6',black='#070916';
  const [x,y]=pr(s.x,s.y,s.z);
  const a=1-k,scale=(s.big?1.18:1)*(s.hot?1.2:1)*(VW<VH?.89:1);
  ctx.save();
  ctx.globalAlpha=.74*a*a;frame(x,y,hit,k);
  ctx.translate(x,y);ctx.scale(s.dir*scale,scale);ctx.rotate(s.tilt);
  const radius=31+57*(1-a*a);
  ctx.globalAlpha=min(1,a*1.9);
  // Two torn, offset brush strokes grip the hit, then split outward.
  for(let i=0;i<2;i++){
   ctx.save();ctx.rotate(.14+i*Math.PI+k*.75);
   for(let j=0;j<3;j++){
    const r=radius+j*3;
    ctx.beginPath();ctx.arc(0,0,r,.06*j,1.89+j*.29);
    ctx.arc(0,0,r-(j?3:11)*a,1.89+j*.29,.06*j,true);
    ctx.closePath();ctx.fillStyle=[black,hit,paper][j];ctx.fill()
   }
   ctx.restore()
  }
  for(let i=0;i<13;i++){
   const angle=i*tau/13+.12*sin(i*7),u=cos(angle),v=sin(angle);
   const near=radius*(.64+(i%3)*.13),size=21+(i*37%43);
   const l=near+size*(.7+k*.8);
   spike(u*l,v*l,-u*(l-near),-v*(l-near),9*a,black);
   spike(u*(l+3),v*(l+3),-u*(l-near),-v*(l-near),5*a,i%3?hit:paper);
   ctx.fillStyle=tint;ctx.fillRect(u*(l+12),v*(l+12),2+2*a,2+2*a)
  }
  // Three dry claw cuts recall the hand-painted 444 on the title.
  ctx.rotate(-.53);
  for(let i=-1;i<=1;i++){
   const h=(i===0?126:i>0?98:81)*(1+.16*k),w=(i?6:9)*a;
   const y=i*(13+10*k),x=i*9+24*k;
   spike(x+h,y-3,-h*1.47,3,w*1.42,black);
   spike(x-h*.88,y+6,h*1.22,-6,w,back);
   spike(x+h,y-4,-h*1.39,6,w*.73,hit);
   spike(x-h*.7,y+2,h*1.36,-4,w*.38,paper)
  }
  ctx.restore()
 }
 function paint(){
  if(!shot)return;
  if(J.stamp?.large||!ready()||quiet()){shot=null;return}
  ink(shot,min(1,shot.age/(shot.hot?.205:.177)))
 }
 // The original Quá Tải negative starts with six close-up frames.
 // Project just the fire sequence (frames 6–29) beside the streak counter.
 // Use the game canvas so pausing, screen scale and occlusion match play.
 function fire(x,y){
  if(!reel?.started||!reel.image||J.combo<threshold||quiet()||!ready()||J.stamp?.large)return;
  const t=reel.age,n=6+Math.floor(20*t);
  const w=min(VW*(VH>VW?.67:.31),VH*.35,322),h=w*208/576;
  const a=min(1,.24+10*t,(1.2-t)*6);
  const off=(1-a)*(1-a)*w*.26;
  ctx.save();
  // In landscape, the soundtrack and upgrades occupy the top corner.
  // Keep the fire to their left. In portrait it sits above the counter.
  if(VW>VH)ctx.translate(x-47-w+off*.4,y-h*.84);
  else ctx.translate(x+37-w+off,y-39-h);
  ctx.globalAlpha=a;
  const slit=(pad)=>{
   ctx.beginPath();ctx.moveTo(w*.088-pad,8-pad);ctx.lineTo(w+pad,-pad);
   ctx.lineTo(w*.94+pad,h-6+pad);ctx.lineTo(-pad,h+pad);ctx.closePath()
  };
  slit(5);ctx.fillStyle='#06080a';ctx.fill();
  slit(2);ctx.fillStyle='#ff6935';ctx.fill();
  ctx.save();slit(0);ctx.clip();ctx.imageSmoothingEnabled=true;
  ctx.drawImage(reel.image,n%6*576,Math.floor(n/6)*208,576,208,0,0,w,h);
  ctx.restore();
  for(let i=0;i<4;i++){
   const u=w*(.78+.045*i);
   spike(u,-2,-6,10,2.7,i<3?'#ff5a23':'#ffd889')
  }
  ctx.translate(0,h);ctx.rotate(-.062);
  spike(w*.55,-4,-w*.53,0,h*.19,'#13090b');
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
  ctx.font='800 '+Math.round(h*.24)+'px MauKho, sans-serif';
  ctx.strokeStyle='#1a0805';ctx.lineWidth=4;ctx.lineJoin='round';
  ctx.strokeText('QUÁ TẢI!',3,3,w*.49);
  ctx.fillStyle='#ff5821';ctx.fillText('QUÁ TẢI!',4,5,w*.49);
  ctx.fillStyle='#fff0c4';ctx.fillText('QUÁ TẢI!',3,3,w*.49);
  ctx.restore()
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden){shot=null;reel=null}});
 G.Q981Ink=Object.freeze({hit,hurt,tick,paint,reset,onKill,fire,
  get frenzy(){return J.combo>=threshold&&J.comboT>0},
  get state(){return {run,lock,fire:reel?.started&&reel.image?6+Math.floor(reel.age*20):null,frame:shot?(shot.hot?'chain':'clean'):null}}})
})();

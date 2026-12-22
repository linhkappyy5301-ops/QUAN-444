// District hazards share the native hit geometry, slow motion and warning renderer.
// A dropped frame never skips the windup. No extra rolls against the gameplay RNG.
(()=>{
 'use strict';
 const G=globalThis,book=G.Q4B;
 let wait=0,round=0,anchor,still=0,flank=0,reply=0;
 const names={chase:'Vệt săn',flood:'Triều ngược',cross:'Cắt chéo',signal:'Nhiễu sóng',embers:'Tàn lửa'};
 function cast(id,e,rank){
  const {x,y}=player,a=Math.atan2(y-e.y,x-e.x);
  const wind=1.32-rank*.045,dmg=13+rank;
  function strike(def){
   book.strike({room67:true,source:e,x,y,t:wind,dmg,col:'#ff915e',...def});
  }
  // Stop tracking at the start of the warning. Each pattern leaves an escape.
  const line=(angle,width,delay)=>strike({shape:'line',x:x-Math.cos(angle)*165,y:y-Math.sin(angle)*165,a:angle,w:width,L:330,delay});
  switch(id){
   case 'chase':line(a,52,0);break;
   case 'cross':line(a+.7,32,0);line(a-.7,32,.22);break;
   case 'flood':strike({shape:'ring',x:e.x,y:e.y,rr:28,w:13,vr:124,dur:1.65,col:'#67e4f0'});break;
   case 'signal':strike({shape:'fan',x:e.x,y:e.y,a,r:245,span:1.07,col:'#ff718d',los:true});break;
   case 'embers':
    for(const j of [0,1,-1])strike({x:x-j*78*Math.sin(a),y:y+j*78*Math.cos(a),delay:Math.abs(j)*.24,r:43,col:'#ff9557',pop:true});
    break;
  }
 }
 Q4.onEnter.push(s=>{round=still=0;anchor=null;reply=2;flank=2;wait=s.i===0?3.35:2.65});
 const base=update;
 update=function(dt){
  const s=Q4.spec;
  const ans=base.apply(this,arguments);
  if(mode!=='play'||!ldAccepted||ldRewarded||!s?.pattern||s!==Q4.spec||s.boss||s.practice||
    G.Q59Tap?.active||G.Q444StreetHub?.active||G.Q64Meteor?.active||document.hidden||!G.Q61.fighting())return ans;
  if(!anchor||dist(anchor,player)>20){anchor={x:player.x,y:player.y};still=0}
  still+=dt;flank-=dt;wait-=dt;reply-=dt;
  const pressure=q4Challenge();
  const rooted=pressure&&!s.dem&&still>(G.Q64Brains.alert ? .60 : .85)&&flank<=0;
  const ready=pressure&&!s.dem&&reply<=0&&G.Q64Brains.alert;
  if((wait>0&&!rooted&&!ready)||player.inv>.5||book.fx.some(f=>!f.done&&f.dmg))return ans;
  if(G.Q81AI?.busy()||G.Q81Weather?.warning())return ans;
  const r=LD_RANKS.indexOf(ldContract.rank);
  // Hold the firing lane, including a short distance behind the shooter.
  // Moving sideways beats the fixed line. A stun interrupts the windup.
  const lane=ready&&G.Q64Brains.intercept();
  if(lane){
   const {source,a,L}=lane;
   book.strike({room67:true,intercept69:true,source,x:source.x,y:source.y,
    shape:'line',a,L,w:56,t:.96-.015*r,dmg:18+r,col:'#ff696e',los:true});
   reply=3.15-.22*pressure.tier;flank=Math.max(flank,1.55);wait=Math.max(wait,1.5);
   return ans;
  }
  if(wait>0&&!rooted)return ans;
  const leader=enemies.filter(e=>!e.c80?.hold&&!e.dead&&!e.lwSpawn&&!e.stun&&!e.frozen&&dist(e,player)<(G.Q64Brains.alert?420:325)&&visible(e,player))
    .sort((a,b)=>dist(a,player)-dist(b,player))[0];
  if(!leader)return ans;
  // Give a stationary target a fixed impact circle. It never follows a dodge,
  // overlaps another ground warning or survives the end of combat.
  if(wait>0){
   book.strike({room67:true,camp68:true,source:leader,x:player.x,y:player.y,
    r:47,t:1.1,dmg:19+r,col:'#ff785f',los:true,src:leader});
   reply=Math.max(reply,1.4);flank=(G.Q64Brains.alert?2.55:3.35)-.24*pressure.tier;wait=Math.max(wait,1.55);
   return ans;
  }
  cast(s.pattern,leader,r);
  flank=Math.max(flank,1.95);reply=Math.max(reply,1.35);
  // Keep the opening grace period, every warning and enough space to reset.
  const interval=(s.song!=null?7.8:5.75)-r*.27-s.i*.25;
  round++;wait=Math.max(2.85,interval/(pressure?.tempo||1));
  return ans;
 };
 G.Q67Threat={get active(){return book.fx.some(f=>f.room67&&!f.done)},get count(){return round},names};
})();

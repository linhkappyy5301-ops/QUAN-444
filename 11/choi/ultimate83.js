// Cosmetic animation for signature outfits. World coordinates,
// combat clocks, random numbers, equipment, and hit resolution stay with the game.
(()=>{
 'use strict';
 const G=globalThis,events=new WeakMap(),lengths={hit:.33,rush:.81,claw:.71,crystal:1.32,sample:1.19,evolve:1.36};
 const clock=()=>G.Q4J?.state?.clock??0,skins=G.Q444Skins;
 const fury='bao-luc-va-nghe-thuat',sun='thien-menh-anh-hung',abyss='khong-ngay-tro-ve';
 const wearing=i=>i===0?(skins?.current===abyss||skins?.current===sun||skins?.current===fury||skins?.current==='ben-cang'||skins?.current==='xuan-ve'):i===2&&skins?.currentLinh==='trang-non';
 const reduced=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const low=()=>!!(G.Q4J?.state?.reduce||reduced?.matches);
 function trigger(o,i,action){
  if(!o||!wearing(i)||!Object.hasOwn(lengths,action))return;
  const at=clock(),last=events.get(o);
  // One apparition per player. Ordinary attacks never erase a spell in flight.
  if(last&&last.i===i&&action==='crystal'&&last.action==='crystal'&&at>=last.at&&at-last.at<.2)return;
  if(action==='hit'&&last&&last.i===i&&last.action!=='hit'&&at>=last.at&&at-last.at<last.span)return;
  const span=i===0&&skins?.current===sun&&action!=='hit'?Math.max(1.08,lengths[action]):lengths[action];
  events.set(o,{i,at,span,action});
 }
 const draw=(c,i,part,o)=>{
  c.save();
  try{
   if(i===0&&o.skin===abyss)return G.Q994Abyss?.draw(c,part,o);
   if(i===0&&o.skin===sun)return G.Q993Sun?.draw(c,part,o);
   if(i===0&&o.skin===fury)return G.Q982Fury?.draw(c,part,o);
   if(i===0&&o.skin==='xuan-ve')return G.Q97Blossom?.draw(c,part,o);
   // Leave headroom for the anglerfish lure in the bounded preview.
   if(o.reel&&i===0&&o.action==='evolve')c.scale(.94,.925);
   if(o.preview&&i===0&&o.move==='run')c.scale(.81,1);
   (i===2?G.Q83Maiden:G.Q83Sea)?.draw(c,part,o);
  }
  finally{c.restore()}
 };
 const actor=typeof actor57==='function'?actor57:null;
 if(actor)actor57=function(i,obj,t,q,pose,h,moving,alpha,isPlayer,ally){
  if(isPlayer&&G.Q16FX)return actor.apply(this,arguments);
  const assist=!isPlayer&&!ally&&obj?.max>0;
  if(!wearing(i)||!isPlayer&&!assist||!obj)return actor.apply(this,arguments);
  const event=events.get(obj),now=clock(),still=low();
  let p=event&&event.i===i?(now-event.at)/event.span:1;
  let action=p>=0&&p<1?event.action:'idle';
  if(assist){
   p=obj.t/1.3;action=p>=0&&p<1?(i===2?'crystal':'claw'):'idle';
  }
  if(action==='idle')p=0;
  if(still){if(action==='hit')action='idle';p=.39}
  const evo=i===0?pose.startsWith('duy-'):pose===chars[2].evo;
  const fx=G.Q59FX?.pose?.(i),dir=fx?.dir||obj.face||1;
  const o={skin:skins.current,evo,move:obj.ground===false?'jump':moving?'run':obj.attack>0?'attack':'idle',time:still?.34:Math.floor(now*24)/24,
   cycle:still?.12:(now*1.84)%1,action,p,still,compact:(typeof U4!=='undefined'&&!!U4.touch)||assist,preview:false};
  const scale=(i===2?evo?82:72:skins.duyHeight(evo))*.01;
  const layer=part=>{
   ctx.save();
   try{
    ctx.translate(q[0],q[1]);ctx.scale(dir<0?-scale:scale,scale);
    ctx.globalAlpha*=(alpha??1)*(assist?.8:1);
    draw(ctx,i,part,o);
   }finally{ctx.restore()}
  };
  layer('back');
  const result=actor.apply(this,arguments);
  layer('front');return result;
 };
 // Run the same two passes around the real character animation in the wardrobe.
 // A wide camera is used only by the dedicated skill reel, so it can show wakes.
 function paint(c,i,id,o,x,y,h,step=0){
  o.skin=id;
  c.save();c.translate(x,y);c.scale(h/100,h/100);
  draw(c,i,'back',o);
  const t=o.time,p=o.p,wind=o.move==='attack',swing=Math.min(1,p*1.62),e=o.evo;
  let ok=false;
  if((o.move==='run'||wind)&&!o.still&&G.V10Motion?.draw(c,{...o,i,step,progress:swing,height:100,skin:id})){
   ok=true;
  }else if(i===0&&G.Duy24){
   ok=G.Duy24.paint(c,{time:t,move:o.action==='evolve'&&(e||id!==abyss)?'evolve':o.move,progress:wind?swing:p,evo:e,cycle:o.cycle,
    step,face:1,skin:id,height:100});
  }else if(i===2&&wind&&G.linhCast24){
   ok=G.linhCast24(c,{kind:'skill',progress:swing,evo:e,height:100,time:t,skin:id});
  }
  if(!ok){
   const k=i===2?skins.linFrame(o.move,o.cycle):skins.frame(e,o.move,o.cycle,step,swing);
   if(i===2)skins.linInk(c,id,e,k,0,0,100,1,1,Infinity,t);
   else skins.ink(c,id,e,k,0,0,100,1,1,t);
  }
  draw(c,i,'front',o);c.restore();
 }
 function scene(canvas,i,id,evo,move,t,still){
  const g=canvas.getContext('2d'),phase=t%1,cycle=(t*1.92)%1,jump=move==='jump',s=move==='attack',linh=i===2;
  const attack=s&&(phase<.62||still),p=still?.37:Math.min(phase/.62,1);
  const action=attack?'hit':'idle';
  const lift=jump?21*Math.sin(Math.PI*phase):move==='run'&&!still?Math.abs(Math.sin(cycle*6.28))*6:0;
  const h=id===abyss?(evo?s?155:jump?169:move==='run'?177:193:s?155:164):id===sun?(s?157:move==='jump'?165:185):id===fury?(evo?s?153:169:168):linh?s?160:evo?175:169:evo?181:173;
  g.save();g.clearRect(0,0,canvas.width,canvas.height);g.scale(canvas.width/260,canvas.height/250);
  paint(g,i,id,{evo,move:s&&!attack?'idle':move,time:t,cycle,action,p,still,compact:false,preview:true},id===abyss?(evo?s?116:149:s?104:124):id===sun?(evo?138:126):id===fury?(s?108:130):linh?(s?111:133):141,221-lift,h,Math.floor(t)%3);
  g.restore();
 }
 function reel(canvas,i,id,t,still){
  const g=canvas.getContext('2d'),moon=i===2;
  // The wardrobe is a self-contained loop, never a simulated combat input.
  if(id===abyss&&G.Q994Abyss)return G.Q994Abyss.reel(canvas,t,still,paint);
  if(id===sun&&G.Q993Sun)return G.Q993Sun.reel(canvas,t,still,paint);
  if(id===fury&&G.Q982Fury)return G.Q982Fury.reel(canvas,t,still,paint);
  const r=still?(moon?3.74:id==='xuan-ve'?3.84:2.21):t%5.7;
  const phase=r<1.77?0:r<3.14?1:2;
  const p=phase===0?r/1.53:phase===1?(r-1.77)/1.37:(r-3.14)/1.71;
  const evo=r>=1.94,action=p>1?'idle':phase===1?'evolve':moon?'crystal':!phase?'rush':'claw';
  const wind=action!=='idle'&&action!=='evolve'&&p<.64;
  const h=moon?135:163;
  const shift=phase===0&&!moon?45*Math.sin(Math.PI*Math.min(1,p))**2:0;
  const x=moon?272:248+shift,y=moon?237:235;
  g.save();g.clearRect(0,0,canvas.width,canvas.height);g.scale(canvas.width/520,canvas.height/268);
  g.globalAlpha=Math.min(1,(5.7-r)/.27,1/4+r*5);
  const o={evo,move:wind?'attack':'idle',time:t,cycle:t*1.88%1,action,p:Math.min(1,p),still,reel:true,preview:false,compact:false};
  paint(g,i,id,o,x,y,h,phase===2?2:0);g.restore();
 }
 G.Q83=Object.freeze({trigger,scene,reel,low,reset:o=>events.delete(o)});
})();

// Bind the approved private 04 drawing at the native joint rig boundary only.
// No replacements of attackPose, gameplay clocks, progression, or outfit data.
(()=>{
 'use strict';
 const G=globalThis;
 if(!G.V10Private || !G.Q73Rig || !G.V10Make04)return;
 const rig=G.Q73Rig,duy=G.Duy24;
 const image=new Image(); image.decoding='async';
 G.V10Duy={ready:false};
 image.onload=()=>{
  const ref=G.V10Make04({'duy-idle':image});
  const original=()=> (G.Q444Skins?.current||'original')==='original';
  const draw=rig.draw,render=rig.render;
  const paint=duy?.paint;
  const scale=175/172;
  // The ordinary human is already the exact approved sprite in the main game.
  rig.render=function(c,o,q,a){
   if(a.i===0 && a.evo && original() && !G.Q15Team && ref.render(c,o,q,a))return true;
   return render.apply(this,arguments);
  };
  rig.draw=function(c,o){
   if(o.i===0 && o.evo && !G.Q15Team && (o.skin??G.Q444Skins?.current??'original')==='original'){
    const height=c.canvas.closest?.('#skin444')?180*scale:o.height;
    if(ref.draw(c,{...o,height}))return true;
   }
   return draw.apply(this,arguments);
  };
  if(paint)duy.paint=function(c,o){
   const skin=o.skin??G.Q444Skins?.current??'original';
   if(G.Q15Team?.draw(c,{...o,i:0,skin}))return true;
   if(o.evo&&skin==='original'){
    const height=c.canvas.closest?.('#skin444')?182*scale:o.height;
    if(ref.draw(c,{...o,i:0,height}))return true;
   }
   return paint.apply(this,arguments);
  };
  // The low-motion path bypasses the rig. Substitute the intact cel, at rest,
  // at the same foot anchor. Do not recolour/replace any selected outfit.
  if(typeof sprite==='function'){
   const prior=sprite;
   sprite=function(name,x,y,h,face=1,alpha=1,stretch=1){
    if(typeof name==='string' && /^duy-(idle|run|attack|jump|skill|dash)$/.test(name) &&
       original() && G.Q4J?.state?.reduce){
     ctx.save();
     try{ctx.translate(Math.round(x),Math.round(y));ctx.scale(stretch,1);
      if(ref.draw(ctx,{i:0,evo:true,move:'idle',face,alpha,height:h*75/84*scale}))return;
     }finally{ctx.restore()}
    }
    return prior.apply(this,arguments);
   };
  }
  // Static wardrobe fallback skips the rig when motion is disabled.
  const stillView=document.querySelector('#skinQuai444')?.getContext('2d');
  if(stillView){
   const blit=stillView.drawImage;
   stillView.drawImage=function(im,...args){
    if(args.length===4 && im?.src && /\/duy-(idle|run|attack|jump)\.png(?:[?#]|$)/.test(im.src)){
     if(ref.draw(this,{i:0,evo:true,height:182*scale,move:'idle'}))return;
    }
    return blit.call(this,im,...args);
   };
  }
  G.V10Duy={ready:true,scale,ref};
 };
 image.src='v10-private/quai04.png';
})();

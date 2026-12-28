// QUẬN 444 · 10.20. Simulation owns the root. Only the bones are exposed
// on a 24 Hz dope sheet. A stopped game clock also stops cloth and hands.
(()=>{
 'use strict';
 const G=globalThis,rate=24,live=120,stamp=Symbol('exposure20');
 const actors=new WeakMap(),preview=new Map();
 const frame=t=>Math.floor(t*rate+1e-7);
 const seconds=t=>frame(t)/rate;
 const unit=n=>n-Math.floor(n);
 const round=x=>Math.round(x*1e8)*1e-8;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const lerp=(a,b,k)=>a+(b-a)*k;
 const ease=v=>(v=clamp(v,0,1),v*v*(3-2*v));
 // Measure the baby, never the jaw. The fallback is for the standalone clock test.
 const infant=G.Q27Scale?.hong??33;
 const base=[75,70,72,73.275,74.1,75,infant,75*180/172],forms=[75*175/172,84,82,51*.977,84*74.1/78,86,infant,75*180/172];
 const height=(i,evo)=>(evo?forms:base)[i]||G.QEpicHeight?.(i,evo)||75;
 function channel(actor){
   let ref=actors.get(actor);
   if(!ref){ref={};actors.set(actor,ref)}
   return ref
 }
 // Contact occupies .325 of a run or .56 of a walk. Their footprints
 // must retreat by exactly the resolved travel during that interval.
 // Keep the reach short in depth, not the cadence (3/4 profile).
 function distance(actor,h,pace,lateral,wasRunning){
   const v=pace/h,fast=v>(wasRunning?.63:.795);
   const reach=fast?.34+.07*ease((v-1.25)/2.33):.175+.095*ease((v-.21)/.59);
   const span=h*reach/(fast?.325:.56);
   const ref=channel(actor);
   ref.fast=fast;
   ref.stride=reach*clamp(Math.abs(lateral),.44,1);
   return {span,fast}
 }
 function sample(o){
   if(!o||o.still)return o;
   if(o[stamp]&&o.move===o[stamp].move&&o.time===o[stamp].time){
     // A second wardrobe/skill wrapper may have applied raw progress
     // again. Preserve its other options but restore this exposure.
     return o.progress===o[stamp].progress?o:{...o,progress:o[stamp].progress};
   }
   const raw=Number.isFinite(o.time)?o.time:0, // 11.3: bodies move on every display frame. Cloth reels and film keep 24.
   tick=Math.floor(raw*live+1e-7), time=tick/live;
   const move=o.move, gait=move==='walk'||move==='run', key=o.actor20;
   const id=[o.i,o.skin??'original',+!!o.evo,move,o.step||0].join('/');
   let ref;
   if(key&&typeof key==='object')ref=channel(key);
   else{
     ref=preview.get(id);
     if(!ref){
       if(preview.size>=96)preview.delete(preview.keys().next().value);
       preview.set(id,ref={});
     }
   }
   // Callers can also request arbitrary exact frames (static contact
   // proofs, photo mode) with an explicit cycle and no running clock.
   const cycle=unit(o.cycle??raw*(move==='walk'?1:1.64));
   const progress=o.progress||0,run=o.run??+gait;
   const stride=o.stride??ref.stride??(move==='walk'?.22:.34);
   const prev=ref.prev, dt=prev?raw-prev.t:0;
   const connected=prev&&prev.id===id&&dt>=0&&dt<=.125;
   let pose;
   // A puddle, shadow or dodge echo can draw the very same input twice.
   const repeated=connected&&prev.cycle===cycle&&prev.progress===progress&&prev.run===run&&prev.stride===stride;
   if(connected&&ref.tick===tick&&(dt>0||repeated)){
     pose=ref.pose;
   }else{
     // Reconstruct the exact sample crossing, not the first display
     // timestamp after it. Unwrap .99 -> .01 on either travel direction.
     const a=connected&&dt>0&&time+1e-8>=prev.t?clamp((time-prev.t)/dt,0,1):1;
     let u=cycle,p=progress,r=run,s=stride;
     if(a<1){
       const d=cycle-prev.cycle;
       u=prev.cycle+(d-Math.round(d))*a;
       if(progress>=prev.progress-.04)p=lerp(prev.progress,progress,a);
       r=lerp(prev.run,run,a);s=lerp(prev.stride,stride,a);
     }
     pose=ref.pose={time,move,cycle:unit(round(u)),progress:round(p),run:round(r),stride:round(s)};
     ref.tick=tick;
   }
   ref.prev={t:raw,cycle,progress,run,stride,id};
   return {...o,...pose,[stamp]:pose}
 }
 // Only a travelling archer has a measured step. A firing pose displayed
 // in a card, cutscene or still preview must keep its drawn stance.
 function bowGait(o){
   if(o.i!==2||o.move!=='attack'||!o.actor20||o.still||o.poseOnly||!(o.run>0))return null;
   const fast=actors.get(o.actor20)?.fast;
   return fast===undefined?null:fast?'run':'walk'
 }
 G.Q20Clock=Object.freeze({rate,seconds,frame,sample,distance,height,bowGait});
})();

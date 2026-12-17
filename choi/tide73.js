// Bến Tôn Đản. One call per shift, one answering echo at a room threshold.
// Ride the existing score fader. No extra context, samples, timers or combat RNG.
(()=>{
 'use strict';
 const G=globalThis,D=document,M=G.Q4Music?._M,island=D.getElementById('life72');
 if(!M||!island||!G.MutationObserver)return;
 const still=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const enabled=()=>!mute&&!D.hidden&&!G.Q4J?.state.reduce&&!still?.matches&&G.Q444Score?.level()>0;
 const voices=new Set();
 let shift='',waiting=null;
 function quiet(){
  waiting?.();waiting=null;
  for(const n of voices){n.disconnect();n.stop()}
  voices.clear();
 }
 function cue(horn,hz,side,echo){
  const c=M.ctx;
  if(!enabled()||!M.master||c?.state!=='running'||!c.createOscillator)return false;
  quiet();
  const now=c.currentTime+.035;
  function tone(delay,pitch,amplitude,attack,release,pan){
   const a=c.createOscillator(),g=c.createGain(),p=c.createStereoPanner?.();
   const t=now+delay,end=t+attack+release;
   a.frequency.setValueAtTime(pitch*(horn?.965:1.03),t);
   a.frequency.exponentialRampToValueAtTime(pitch,t+attack);
   a.frequency.exponentialRampToValueAtTime(pitch*(horn?.977:.998),end);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amplitude,t+attack);
   if(horn)g.gain.linearRampToValueAtTime(amplitude*.76,t+attack+.22);
   g.gain.exponentialRampToValueAtTime(.00001,end);
   a.connect(g);
   if(p){
    p.pan.setValueAtTime(pan,t);p.pan.linearRampToValueAtTime(pan*.58,end);
    g.connect(p).connect(M.master);
   }else g.connect(M.master);
   a.onended=()=>{voices.delete(a);a.disconnect();g.disconnect();p?.disconnect()};
   voices.add(a);a.start(t);a.stop(end+.01);
  }
  if(horn){
   // Reeds open at slightly different times. The far bank answers across the water.
   tone(0,hz,.056,.19,1.47,side);
   tone(.042,hz*1.496,.038,.16,1.36,side);
   tone(.026,hz*2.002,.024,.14,1.02,side);
   tone(.018,hz*3.012,.012,.12,.81,side);
   tone(echo,hz*1.493,.017,.21,1.35,-side);
  }else{
   // A loose steel mooring ring. Its inharmonic partials die before the reflection.
   tone(0,hz,.052,.008,1.15,side);
   tone(0,hz*2.68,.014,.004,.29,side);
   tone(.043,hz*1.01,.023,.006,.76,side);
   tone(echo,hz*.992,.017,.023,1.16,-side);
  }
  return true;
 }
 function shore(){
  if(!island.open||mode!=='menu'||!island.querySelector('.l72isle')){quiet();return}
  if(!enabled()||!G.Q72Life||!M.ctx)return;
  const {week,slot}=G.Q72Life.read(),id=week+'/'+slot;
  if(shift===id)return;
  if(M.ctx.state==='suspended'&&!waiting){
   // iOS may finish unlocking the score after the dialog has appeared.
   const c=M.ctx;
   function ready(){waiting=null;if(c.state==='running')shore()}
   c.addEventListener?.('statechange',ready,{once:true});
   waiting=()=>c.removeEventListener?.('statechange',ready);
   return;
  }
  const day=(slot>>1)+week,night=slot%2;
  if(cue(!night,(night?444:148)*(1+(day%3-1)*.012),day%2?-.42:.42,.36))shift=id;
 }
 new MutationObserver(shore).observe(island,{childList:true,attributes:true,attributeFilter:['open']});
 Q4.onEnter.push((room,i)=>{
  if(!room||room.practice||!ldAccepted)return;
  // During deployment play() is called immediately after the first room is built.
  Promise.resolve().then(()=>{
   if(mode!=='play'||!ldAccepted||Q4.spec!==room)return;
   const water=room.zone===3||room.theme==='kenh';
   const drain=room.z===1;
   cue(water,water?137+i*1.5:drain?222+i*4:333+i*6,i%2?.38:-.38,drain?.24:.16);
  });
 });
 const hush=()=>{if(!enabled()||(mode!=='play'&&!island.open))quiet()};
 const changes=new MutationObserver(hush);
 changes.observe(D.getElementById('overlay'),{attributes:true,attributeFilter:['class']});
 changes.observe(D.getElementById('mute'),{childList:true});
 D.addEventListener('visibilitychange',hush);
 D.getElementById('scoreVolume63')?.addEventListener('input',hush);
 D.getElementById('toggle-still')?.addEventListener('change',hush);
 still?.addEventListener?.('change',hush);
 G.addEventListener('pagehide',quiet);
})();

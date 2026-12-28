// QUẬN 444 · priority belongs to a warning, then a confirmed contact.
// All times here are output-clock seconds. No extra context, timers, score
// writes or calls to game RNG. In a quiet room the authored level is unity.
(()=>{
 'use strict';
 const G=globalThis,D=G.document,S=G.Q59Sound;
 if(!S||!D||G.Q140Mix)return;
 let clock=null,actor,place,t0=-1,load=0,warning=-1,quietUntil=-1;
 let lastPulse=-Infinity,lastWarn=-Infinity;
 const pref=k=>D.body?.classList.contains('ui57-'+k);
 const playing=()=>typeof mode!=='undefined'&&mode==='play'&&!G.Q444StreetHub?.active;
 function reset(){
  actor=place=clock=null;load=0;t0=warning=quietUntil=-1;
  lastPulse=lastWarn=-Infinity;
 }
 // Smoothing uses elapsed audio time, even if the simulation freezes.
 function read(c){
  const p=typeof player!=='undefined'?player:null,r=G.Q4?.R,t=c.currentTime;
  if(c!==clock||t<t0||p!==actor||r!==place){
   clock=c;actor=p;place=r;load=0;t0=t;warning=quietUntil=-1;
  }
  if(t>t0){load*=Math.exp((t0-t)/.46);t0=t}
  return Math.min(1,Math.max(0,(load-1.5)/2.8))
 }
 // Called only for accepted cues. Grouping in foley59 runs first, so
 // hitting a pack in one instant contributes just one contact.
 function weight(c,key,hard){
  if(!playing())return 1;
  const heat=read(c),t=c.currentTime;
  if(key==='danger'){warning=t+.24;quietUntil=t+.46;return 1}
  if(key==='clear'||key==='boss'){quietUntil=t+.58;return 1}
  if(key==='step'||key==='land')return 1-.62*heat;
  if(key==='pickup')return 1-.34*heat;
  if(key==='hit'||key==='attack'||key==='support'||key==='skill'||key==='ult'||key==='evolve'){
   load=Math.min(7,load+(key==='attack'?.42:key==='hit'?1:1.45));
   if(key==='hit')return 1-(hard?.12:.36)*heat;
   if(key==='attack'||key==='support')return 1-.6*heat;
   return 1-.18*heat;
  }
  return 1
 }
 // Separate effects buses bypass the primary soft limiter. Keep the music,
 // play-along beat and story cues outside this adjustment.
 function side(c,role){
  if(!playing()||!c)return 1;
  const heat=read(c),t=c.currentTime,soft=pref('softCombat')?.52:1;
  const damp=role==='foot'?.65:role==='detail'?.56:.22;
  return soft*(1-heat*damp)*(t<warning?.38:t<quietUntil&&role==='foot'?.56:1);
 }
 function pulse(kind){
  if(!playing()||D.hidden||D.querySelector('dialog[open]')||
     typeof navigator.vibrate!=='function'||navigator.userActivation?.hasBeenActive===false)return;
  const now=performance.now(),danger=kind==='warning';
  if(danger)lastWarn=now;
  if(!pref(danger?'dangerBuzz':'responseBuzz'))return;
  if(!danger&&(now-lastWarn<280||now-lastPulse<(kind==='evade'?160:640)))return;
  const ms=danger?18:kind==='evade'?10:14;
  try{
   navigator.vibrate(danger?ms:(pref('still')||G.Q4J?.state?.reduce?7:ms));
   lastPulse=now
  }catch{/* optional platform feature */}
 }
 function cue(event,hero=0){
  if(event==='evade')pulse('evade');
  return S.play(event,hero)
 }
 // Pin acknowledgement happens only after the action and its save succeed.
 D.addEventListener('click',e=>{
  const b=e.target?.closest?.('#captain997[aria-pressed]');
  if(!b||b.disabled||D.hidden)return;
  const old=G.Q75?.pin?.();
  queueMicrotask(()=>{
   const current=G.Q75?.pin?.();
   if(current!==old&&!D.hidden)cue(current==null?'unpin':'pin')
  });
 },{capture:true,passive:true});
 const play=S.play;
 S.play=function(event,hero,options){
  // A recruit earns one welcome motif instead of overlapping the old bell.
  if(event==='bell'&&D.querySelector('dialog[open] #tuongTen30'))return play.call(this,'welcome',hero,options);
  if(event==='hit'&&options?.finish&&hero===active)pulse('finish');
  const sounded=play.apply(this,arguments);
  if(sounded&&(event==='danger'||event==='boss'||event==='ult'||event==='clear'))
   G.Q444StreetAudio?.accent?.(event);
  return sounded
 };
 G.addEventListener('blur',reset);
 D.addEventListener('visibilitychange',reset);
 G.Q140Mix=Object.freeze({cue,weight,side,pulse,reset});
})();

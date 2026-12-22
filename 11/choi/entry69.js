// One prologue per deployment. Delay the whole contract transaction, including
// wounds, timers and room hooks. Practice, walking the district and later rooms
// never call ldDeploy.
(()=>{
 'use strict';
 const G=globalThis,D=document,app=D.getElementById('app');
 if(!app||typeof ldDeploy!=='function'||!G.addEventListener||!D.addEventListener)return;
 const deploy=ldDeploy,held=new Set();
 let current=null;

 // Invoked by the existing window capture listener before it handles shortcuts.
 // A held skip/action key must be released before it can control the hero.
 function key(e){
  const code=e.code||e.key;
  if(!e.repeat)held.delete(code);
  if(!current&&!held.has(code))return false;
  e.preventDefault();e.stopImmediatePropagation();
  held.add(code);
  if(!e.repeat&&current){
   if(['Escape','Enter',' ','Space','Spacebar'].includes(e.key))skip(current);
   else if(e.key.toLowerCase()==='m')toggleMute();
  }
  return true;
 }
 G.addEventListener('keyup',e=>held.delete(e.code||e.key),true);
 G.Q69Entry={key,get active(){return !!current}};
 // Older mobile browsers can still deliver taps to an inert panel.
 if(!('inert' in app)){
  const block=e=>{if(current){e.preventDefault();e.stopImmediatePropagation()}};
  for(const type of ['pointerdown','click'])app.addEventListener?.(type,block,true);
 }

 function valid(r){
  return mode==='entry69'&&ldContract===r.contract&&chosen===r.hero&&!ldAccepted;
 }
 function finish(r){
  if(current!==r)return;
  if(r.raf!=null)G.cancelAnimationFrame(r.raf);
  const f=r.film;
  try{f?.stop?.()}catch(error){console.warn('Q69Film.stop',error)}
  if(f?.root?.isConnected)f.root.remove();
  const launch=valid(r);
  current=null;
  app.inert=r.inert;
  if(mode==='entry69')mode=r.before;
  clearKeys();
  if(launch){
   // Reset the game frame clock as well as the simulation clock. Skipping after
   // a background tab or a slow canvas should not spend a frame of protection.
   last=0;
   return r.launch();
  }
 }
 function skip(r){
  if(r===current&&!D.hidden)finish(r);
 }
 function tick(r,now){
  if(current!==r||r.paused||D.hidden)return;
  r.raf=null;
  if(!valid(r))return finish(r);
  if(r.stamp!==null)r.time+=Math.max(0,now-r.stamp)/1000;
  r.stamp=now;
  if(r.time>=r.film.duration)return finish(r);
  try{r.film.frame(r.time)}
  catch(error){console.warn('Q69Film.frame',error);return finish(r)}
  if(current===r)r.raf=G.requestAnimationFrame(r.step);
 }
 function pauseFrame(){
  const r=current;
  if(!r)return;
  r.paused=true;r.stamp=null;
  if(r.raf!=null)G.cancelAnimationFrame(r.raf);
  r.raf=null;
 }
 function resumeFrame(){
  if(current?.paused&&!D.hidden){
   current.paused=false;
   current.raf=G.requestAnimationFrame(current.step);
  }
 }
 D.addEventListener('visibilitychange',()=>D.hidden?pauseFrame():resumeFrame());
 // Switching windows on a desktop can leave the tab visible. Do not deploy
 // while the normal blur-to-pause handler is waiting for play mode.
 G.addEventListener('blur',pauseFrame);
 G.addEventListener('focus',resumeFrame);
 // Some mobile webviews resume touch before dispatching window.focus.
 D.addEventListener('pointerdown',resumeFrame,true);
 G.addEventListener('pagehide',pauseFrame);
 G.addEventListener('pageshow',resumeFrame);

 const introductions=new Set();
 ldDeploy=function(...args){
  if(current||G.Q59Tap?.active||G.Q444StreetHub?.active)return;
  if(!ldContract||ldAccepted||!D.defaultView||!G.Q69Film?.start||!G.requestAnimationFrame)
   return deploy.apply(this,args);
  const arrival=(G.Q72Life?.read?.().week||1)+'/'+chosen;
  if(G.Q27Skip?.direct(ldContract))introductions.add(arrival);
  if(introductions.has(arrival))return deploy.apply(this,args);
  const r=current={hero:chosen,contract:ldContract,before:mode,inert:app.inert,
   launch:()=>deploy.apply(this,args),time:0,stamp:null,raf:null,paused:false};
  mode='entry69';
  clearKeys();ldStopVoice();app.inert=true;
  try{
   // Keep mobile audio unlock inside the original click/key gesture.
   audioStart();
   const reduced=!!(G.Q4J?.state?.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
   const f=r.film=G.Q69Film.start({hero:r.hero,contract:r.contract,reduced});
   if(f?.root&&f.skip&&typeof f.frame==='function'&&Number.isFinite(f.duration)&&f.duration>0){
    introductions.add(arrival);
    f.skip.onclick=e=>{e?.stopPropagation();skip(r)};
    f.skip.focus({preventScroll:true});
    r.step=now=>tick(r,now);
    if(D.hidden)pauseFrame();
    else tick(r,G.performance.now());
    return;
   }
  }catch(error){console.warn('Q69Film.start',error)}
  return finish(r);
 };
})();

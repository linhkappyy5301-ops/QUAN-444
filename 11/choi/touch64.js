// Menus may zoom. Entering the map always restores the complete playfield.
(()=>{
 'use strict';
 if(typeof window==='undefined'||typeof document==='undefined')return;
 const w=window,d=document,v=w.visualViewport,root=d.documentElement;
 const meta=d.querySelector('meta[name="viewport"]'),original=meta?.content;
 const playing=()=>typeof mode!=='undefined'&&mode==='play'||!!globalThis.Q444StreetHub?.active;
 const editing=el=>el?.isContentEditable||el?.matches?.('input,textarea,select');
 const field='#game,#u4,#supportDock,#gamebar,#touch,#streetHub';
 let active=false,frame=0,timer,geometry='',limited=false;
 function release(){
  if(typeof clearKeys==='function')clearKeys();
  globalThis.Q444StreetHub?.releaseInput?.();
 }
 function sync(){
  frame=0;
  const play=playing()&&!editing(d.activeElement);
  if(play!==active){
   if(active)release();
   active=play;
   root.classList.toggle('q64-play',play);
  }
  // A zoom made in a dialog can survive a mode change with no resize event.
  // Restore the exact original viewport policy when leaving the map.
  // Do not rewrite the viewport meta on a normal tap: iOS recalculates the visual viewport, which jars the UI.
  const limit=play&&!!(v?.scale>1.01||limited);
  if(meta&&limit!==limited){
   limited=limit;
   meta.content=limit?original+',minimum-scale=1,maximum-scale=1':original;
  }
  if(play){
   if(w.scrollX||w.scrollY)w.scrollTo(0,0);
   // A focus change can scroll even overflow:hidden ancestors. Never touch
   // scrollTop on a dialog, inventory, mission list or other inner scroller.
   for(const el of [d.body,d.getElementById('app'),d.getElementById('viewport')]){
    if(el?.scrollTop)el.scrollTop=0;
    if(el?.scrollLeft)el.scrollLeft=0;
   }
  }
  // Safari and embedded browsers may ignore the viewport limits. Anchor the
  // entire scene, HUD included, to the visible rectangle in that case.
  const scale=play&&v?.scale>0?v.scale:1,fit=1/scale;
  const x=play?v?.offsetLeft||0:0,y=play?v?.offsetTop||0:0;
  const width=Math.round((v?.width||w.innerWidth)*scale),height=Math.round((v?.height||w.innerHeight)*scale);
  const next=play?[width,height,w.innerWidth,w.innerHeight,scale,x,y].join('/'):'';
  if(next===geometry)return;
  if(geometry&&play)release();
  geometry=next;
  root.classList.toggle('q64-refit',fit!==1||x!==0||y!==0);
  if(play){
   root.style.setProperty('--q64-fit',fit);
   root.style.setProperty('--q64-x',x+'px');
   root.style.setProperty('--q64-y',y+'px');
   root.style.setProperty('--q64-height',height+'px');
  }
  if(typeof U4V!=='undefined'){
   U4V.displayScale=fit;
   U4V.cx=U4V.box=U4V.edge=null;
   u4Mode();
  }
 }
 function schedule(){if(!frame)frame=w.requestAnimationFrame(sync)}
 function settle(){
  schedule();
  // iOS can report the old height for several frames after keyboard dismissal.
  clearTimeout(timer);timer=setTimeout(schedule,350);
 }
 function guard(e){
  if(!e.cancelable||!playing()||editing(e.target)||editing(d.activeElement))return;
  const el=e.target;
  if(e.type==='touchmove'&&e.touches.length<2){
   if(!el.closest?.(field)||el.closest('#u4more,#shDrawer,[role="dialog"]'))return;
  }
  if(e.type==='dblclick'&&!el.closest?.(field))return;
  e.preventDefault();
 }
 for(const type of ['touchmove','gesturestart','gesturechange','dblclick'])
  d.addEventListener(type,guard,{capture:true,passive:false});
 for(const ev of ['resize','scroll']){
  v?.addEventListener(ev,schedule,{passive:true});
  w.addEventListener(ev,schedule,{passive:true});
 }
 for(const ev of ['focusin','focusout','fullscreenchange','webkitfullscreenchange'])d.addEventListener(ev,settle);
 w.addEventListener('pageshow',settle);
 w.addEventListener('pagehide',release);
 w.addEventListener('orientationchange',()=>{release();settle()});
 d.addEventListener('visibilitychange',()=>d.hidden?release():settle());
 const modes=new MutationObserver(()=>{if(playing()!==active)schedule()});
 for(const id of ['u4','overlay']){
  const el=d.getElementById(id);
  if(el)modes.observe(el,{attributes:true,attributeFilter:['class']});
 }
 modes.observe(d.body,{childList:true}); // street hub enters and exits here
 sync();
})();

// Browser zoom and the game camera are independent. Never lock a zoomed page.
(()=>{
 'use strict';
 if(typeof window==='undefined'||typeof document==='undefined')return;
 const w=window,d=document,v=w.visualViewport,root=d.documentElement;
 const playing=()=>typeof mode!=='undefined'&&mode==='play'||!!globalThis.Q444StreetHub?.active;
 const enlarged=()=>!!v&&v.scale>1.01;
 let notice,wasZoomed=false;
 function release(){
  if(typeof clearKeys==='function')clearKeys();
  globalThis.Q444StreetHub?.releaseInput?.();
 }
 function sync(){
  const z=enlarged();
  root?.classList?.toggle('q64-zoomed',z);
  if(z&&!wasZoomed)release();
  wasZoomed=z;
  if(z&&playing()&&d.body){
   if(!notice){
    notice=d.createElement('div');notice.id='restore64';
    notice.textContent='Chụm hai ngón để thu nhỏ';
    d.body.appendChild(notice);
   }
   notice.style.transform='translate('+(v.offsetLeft+v.width/2)+'px,'+(v.offsetTop+14/v.scale)+'px) scale('+1/v.scale+') translateX(-50%)';
  }else if(notice){notice.remove();notice=null}
 }
 function guard(e){
  if(!playing()||enlarged()||!e.cancelable)return;
  if(e.type==='touchmove'&&e.touches.length<2)return;
  if(e.type==='dblclick'&&!e.target?.closest?.('#viewport,#streetHub,#u4,#supportDock,#gamebar,#touch'))return;
  e.preventDefault();
 }
 for(const type of ['touchmove','gesturestart','gesturechange','dblclick'])
  d.addEventListener?.(type,guard,{capture:true,passive:false});
 for(const ev of ['resize','scroll'])v?.addEventListener?.(ev,sync);
 w.addEventListener?.('pageshow',sync);
 w.addEventListener?.('pagehide',release);
 w.addEventListener?.('orientationchange',()=>{release();sync()});
 d.addEventListener?.('visibilitychange',()=>d.hidden?release():sync());
 // A menu zoom can carry into the street or a new contract without a resize.
 d.addEventListener?.('pointerup',()=>{if(enlarged())w.requestAnimationFrame?.(sync)},true);
 sync();
})();

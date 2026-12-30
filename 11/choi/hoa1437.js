// Thức tỉnh. Keep the original controls, keyboard shortcuts, captions and hit area.
// Only the HUD knows about this layer. Never call overload or write to the battle.
(()=>{
 'use strict';
 const G=globalThis,D=document,touch=D.getElementById('u4over'),desk=D.getElementById('transform');
 if(G.QHoa1437||!touch||!desk||typeof updateHUD!=='function')return;
 const media=G.matchMedia('(prefers-reduced-motion:reduce)');
 // Same gates as risks64, v25-hero and epic/combat. During an active shape
 // An and Giấc Mơ can also switch back, which is not a new full meter.
 function status(){
  if(mode!=='play'||!player||!party[active]||party[active].hp<=0||over>0||charge<100||combatHits<4||
    G.Q80Training?.active||G.Q76Beat?.training||G.Q444StreetHub?.active)return '';
  if(active===0){
   const eye=G.Q25Hero;
   if(eye?.active)return eye.echo||eye.dancing?'wait':'ready';
   const cost=G.Q59Tap?.active?0:G.Q64Risks?.tuning.transform||0;
   if(party[0].hp<cost+1)return 'low';
  }
  if(active===8||active===9){
   const s=G.QEpicFight?.state;
   if(player.dash>0||s?.lock>0||s?.shiftCD>0)return 'wait';
  }
  return 'ready';
 }
 const ready=()=>status()==='ready';
 G.QHoa1437=Object.freeze({ready});
 // The small drawing is a brass jaw with a living iris. Keep each character's
 // normal glyph for other transformations. The game still writes both labels.
 const eye='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 94 58" fill="#170f0a">'+
  '<path d="M3 3 26 10Q47 1 68 10L91 3 83 22 92 29 82 32 87 49 68 43 57 46 47 56 37 46 26 43 7 49 12 32 2 29 11 22Z" stroke="#ffb04f" stroke-width="2"/>'+
  '<path fill="#ea4b1c" d="M8 7 31 17 19 24ZM86 7 63 17 75 24ZM12 43 18 34 28 39ZM82 43 76 34 66 39Z"/>'+
  '<path fill="#fff8ca" d="M11 27Q45-9 83 27Q49 57 11 27"/>'+
  '<path fill="#aadc35" stroke="#302414" stroke-width="2" d="M35 14Q24 31 38 41L56 41Q69 31 59 14Q47 9 35 14Z"/>'+
  '<path d="M47 11Q32 27 47 43Q62 27 47 11ZM17 26 33 15 23 25ZM77 26 61 15 71 25Z"/>'+
  '<circle cx="52" cy="20" r="4" fill="#fff"/>'+
  '<path fill="#ffda8d" d="M21 36 30 40 24 44ZM31 41 40 43 35 48ZM42 44H52L47 52ZM54 43 63 41 59 48ZM64 40 73 36 70 44Z"/>'+
  '</svg>';
 const url=svg=>'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
 const mark=url(eye);
 for(const el of [touch,desk])el.style.setProperty('--eye1437',mark);
 const rim=D.createElement('i');rim.className='rim1437';rim.setAttribute('aria-hidden','true');touch.append(rim);
 const call=D.createElement('b');
 call.className='call1437';call.setAttribute('aria-hidden','true');call.textContent='HÓA QUÁI';
 touch.append(call);
 let last='';
 function sync(){
  const state=status(),still=media.matches||G.Q4J?.state.reduce||D.body.classList.contains('ui57-still');
  const key=state&&[state,active,still].join('/');
  if(key===last)return;
  last=key;
  if(state==='ready'){
   const glyph=active!==0&&G.QGlyph1392?.icon(active,'q');
   desk.style.setProperty('--eye1437',glyph?url(glyph.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('currentColor','#fff1bd')):mark);
  }
  for(const el of [touch,desk]){
   if(state)el.dataset.hoa1437=state;else delete el.dataset.hoa1437;
   el.toggleAttribute('data-eye1437',!!state&&active===0);
   el.toggleAttribute('data-still1437',!!state&&!!still);
  }
 }
 const render=updateHUD;
 updateHUD=function(){
  const result=render.apply(this,arguments);
  sync();
  return result;
 };
})();

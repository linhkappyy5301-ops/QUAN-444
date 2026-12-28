// 14.1 · The combat desk. Native meters and controls retain their own owners.
// Reflow top notices in a stable priority order; the compact view omits the
// song ticker when a combat report is present. No gameplay or audio changes.
(()=>{
 'use strict';
 const D=document,G=globalThis;
 const ids=['bossbar','lampRun993','beat792','tc999','hpLive1393','ldEffects','wire790','ldRadio','q444SongName'];
 const moved=new Map();
 const style=D.createElement('style');
 style.textContent=`
   #q444SongName.q141Hush{visibility:hidden!important;pointer-events:none!important}
   body.gon30 #app #viewport :is(#hpLive1393,#tc999,#lampRun993,#beat792,#ldEffects){
      font-variant-numeric:tabular-nums;
   }
   /* The damage receipt and speed bonus are two rows of one copper ledger;
      retain the original colours, every number, and high-contrast option. */
   body.gon30:not(.ui57-contrast) #app #viewport :is(#hpLive1393,#tc999){
      box-shadow:0 1px #846142!important;
      border-radius:0!important;
   }
 `;
 D.head.append(style);
 const GAP=6;
 const visible=e=>{
  if(!e?.isConnected||e.hidden||!e.getClientRects().length)return null;
  const s=getComputedStyle(e),r=e.getBoundingClientRect();
  if(!r.width||!r.height||s.visibility==='hidden'||s.display==='none'||(+s.opacity<.05))return null;
  return {s,r};
 };
 function restore(e){
  const m=moved.get(e);if(!m)return;
  e.style.marginTop=m.top;e.style.marginBottom=m.bottom;
  moved.delete(e);
 }
 function put(e,offset,css){
  if(!offset){restore(e);return}
  let m=moved.get(e);
  if(!m){
   m={top:e.style.marginTop,bottom:e.style.marginBottom,
     baseTop:parseFloat(css.marginTop)||0,baseBottom:parseFloat(css.marginBottom)||0,
     anchor:css.top==='auto'&&css.bottom!=='auto'?'bottom':'top',offset:0};
   moved.set(e,m);
  }
  if(m.offset===offset)return;
  // Preserve natural margins and transforms, including centre-aligned seals
  // nested in the quest content and native bottom-anchored dialogue.
  if(m.anchor==='bottom')e.style.marginBottom=m.baseBottom-offset+'px';
  else e.style.marginTop=m.baseTop+offset+'px';
  m.offset=offset;
 }
 function clear(){
  for(const e of moved.keys())restore(e);
  D.getElementById('q444SongName')?.classList.remove('q141Hush');
 }
 function overlaps(r,o,y=r.top){
  return r.left<o.right&&r.right>o.left&&y<o.bottom+GAP&&y+r.height>o.top-GAP;
 }
 function bounds(r,e,offset=0){
  return {el:e,left:r.left,right:r.right,top:r.top+offset,bottom:r.bottom+offset}
 }
 function tidy(){
  if(D.hidden||typeof mode!=='string'||mode!=='play'||D.body.classList.contains('lw-cinematic')){
   clear();return;
  }
  // Hide a cosmetic title in the compact combat view only when there's an
  // actual battle notification. Full view and music playback stay unchanged.
  const song=D.getElementById('q444SongName');
  if(song){
   const urgent=ids.slice(1,-1).some(id=>visible(D.getElementById(id)));
   song.classList.toggle('q141Hush',!!(G.Q30Gon?.on&&urgent));
  }
  for(const e of moved.keys())if(!e.isConnected||!visible(e))restore(e);
  const done=[];
  const H=innerHeight;
  // Separate rows from fixed vital/quest buttons, without moving those
  // controls or making a label compete with its own parent container.
  const fixed=['#u4stat','#u4top','#u4quest','#hud #party'];
  for(const q of fixed){
   const e=D.querySelector(q),v=visible(e);
   if(v&&v.r.top<H*.47&&v.r.height<H*.42)done.push(bounds(v.r,e));
  }
  for(const id of ids){
   const e=D.getElementById(id),v=visible(e);
   if(!v)continue;
   const {s,r}=v,was=moved.get(e)?.offset||0;
   if(r.top-was>H*.47){restore(e);continue}
   const top0=r.top-was;
   let top=top0;
   for(let n=0;n<done.length+1;n++){
    const hit=done.find(o=>!o.el.contains(e)&&!e.contains(o.el)&&overlaps(r,o,top));
    if(!hit)break;
    top=hit.bottom+GAP;
   }
   const offset=Math.max(0,Math.ceil(top-top0));
   put(e,offset,s);
   done.push(bounds(r,e,offset-was));
  }
 }
 G.addEventListener('resize',clear,{passive:true});
 D.addEventListener('visibilitychange',()=>{if(D.hidden)clear()});
 // One pre-existing, bounded pass every 180 ms; no animation loop.
 setInterval(tidy,180);
 G.Q32Xep=Object.freeze({tidy,clear,get shifted(){return moved.size}});
})();

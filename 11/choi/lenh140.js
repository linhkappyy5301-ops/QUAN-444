// QUẬN 444 · Witness the input at its own control. This layer never sends
// actions, edits costs, allocates targets or creates another timing window.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(!G.Q444Next||G.Q140Lenh)return;
 const style=D.createElement('style');
 style.textContent=`
 #app #viewport button[data-lenh140]:not(:focus-visible){
   outline:2px solid var(--lenh140,#ffc473)!important;outline-offset:-4px!important
 }
 #app #viewport button[data-lenh140="queued"]{--lenh140:#ffc473}
 #app #viewport button[data-lenh140="cast"]{--lenh140:#a4e3b7}
 #app #viewport button[data-lenh140="denied"]:not(:focus-visible){
   --lenh140:#ff8863;outline-style:dashed!important
 }
 #app #viewport #q4skills button[data-lenh140="queued"] small{
   color:#ffd89c!important
 }
 #app #viewport #q4skills button[data-lenh140="denied"] small{
   color:#ffab8e!important
 }
 body.u4touch #app #viewport #u4 #u4cluster button#u4over:not(.active):not(.ready) small,
 body.u4touch #app #viewport button#u4over:not(.active):not(.ready) small{
   font-size:10px!important;line-height:1.05!important;
   display:block!important;scale:.9 1;
   text-align:center!important;letter-spacing:0!important;white-space:nowrap;max-width:100%
 }`;
 D.head.append(style);
 const by=id=>D.getElementById(id);
 const ids={u:'q4skill0',i:'q4skill1',j:'u4attack'};
 const marks=new Map();
 const release=k=>{
  const b=marks.get(k)?.button;
  if(!b)return;
  delete b.dataset.lenh140;marks.delete(k);
 };
 function clear(){for(const k of marks.keys())release(k)}
 function signal(k,status){
  const button=by(ids[k]);
  if(!button||mode!=='play'||D.hidden||G.Q444StreetHub?.active||G.Q25Hero?.active)return;
  if(status==='queued'&&G.QEpicFight?.pending===k)return;
  button.dataset.lenh140=status;
  marks.set(k,{button,actor:player,id:active,until:performance.now()+(status==='cast'?150:235)});
 }
 function verdict(index,accepted){
  const k=index?'i':'u';
  if(G.QEpicFight?.pending===k){release(k);return}
  signal(k,accepted?'cast':'denied');
 }
 // The native dial and eye stay intact. Fit both requirements on the same
 // baseline. Keep the name, blood price, or remaining seconds once ready.
 function meter(){
   return Math.min(combatHits,4)+'/4 '+Math.min(100,Math.floor(charge))+'%';
 }
 const u=update;
 update=function(){
  const result=u.apply(this,arguments);
  if(marks.size){
   const now=performance.now();
   for(const [k,m] of marks){
    if(mode!=='play'||m.actor!==player||m.id!==active||now>=m.until)release(k);
   }
  }
  return result;
 };
 u4ReleaseInputs.push(clear);
 Q4.onEnter.push(clear);
 G.Q140Lenh=Object.freeze({signal,release,verdict,meter});
})();

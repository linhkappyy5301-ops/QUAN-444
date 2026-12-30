// Private transition between the original mission pin and the original board.
// One input starts inspection. Only deliberate confirmation opens an offer set.
(()=>{
 'use strict';
 const G=globalThis,D=G.document;
 if(!G.V10Private||!G.HTMLDialogElement?.prototype.showModal||!D?.body)return;
 const id=s=>D.getElementById(s), pin=()=>D.querySelector('#life72[open] .home86 button.mission72[data-life=mission]');
 // The stock hover tooltip persists over the native dialog on WebKit. Its text
 // remains on the original aria-label. Remove it before the pointer can dwell.
 const adapt=()=>{pin()?.removeAttribute("title")};
 const observer=new MutationObserver(()=>{if(id("life72")){observer.disconnect();new MutationObserver(adapt).observe(id("life72"),{childList:true,attributes:true,attributeFilter:["open"]});adapt()}});
 observer.observe(D.body,{childList:true});
 const eye=D.createElement('dialog');
 eye.id='eye104';eye.lang='vi';eye.setAttribute('aria-label','Chuẩn bị nhận kèo');
 eye.innerHTML=`<div id="detail104" aria-hidden="true"></div>
  <div class="edge104" aria-hidden="true"></div>
  <button type="button" id="leave104">‹ Về đảo</button>
  <section id="prep104" aria-labelledby="ready104" hidden>
    <header><h2 id="ready104">Chuẩn bị</h2></header>
    <div id="slots104"></div>
  </section>
  <button id="go104" type="button" disabled aria-label="Chọn kèo"><span>Chọn kèo →</span></button>`;
 D.body.append(eye);
 const detail=id('detail104'),back=id('leave104'),panel=id('prep104'),go=id('go104'),list=id('slots104');
 let phase='',next=0,replay=false;
 function fill(){
   eye.querySelector("#rift11eye")?.remove();if(G.Q25Campaign?.watched()){const b=D.createElement("button");b.id="rift11eye";b.type="button";b.textContent="Dị bản";b.style.cssText="position:absolute;bottom:max(18px,env(safe-area-inset-bottom));left:18px;z-index:5;padding:12px";b.onclick=()=>{stop();G.Q11.open()};eye.append(b)}
   const rows=G.V10Loadout.items();
   list.replaceChildren();
   for(const {label,detail,key} of rows){
     const b=D.createElement('button');b.type='button';b.dataset.kit=key;
     b.innerHTML='<span><b></b><small></small></span><i aria-hidden="true">›</i>';
     b.querySelector('b').textContent=label;
     b.querySelector('small').textContent=detail||'';
     b.title=detail||label;
     list.append(b);
   }
 }
 function stop(){
   clearTimeout(next);
   G.V10Sau?.stop();panel.inert=false;
   if(eye.open)eye.close();
   G.V10Camera.exit();
   panel.hidden=true;go.disabled=true;back.disabled=false;delete eye.dataset.phase;
   phase='';
 }
 function cancel(){
   if(!eye.open)return;
   if(phase==='dispatch'){G.V10Sau?.skip();return}
   stop();pin()?.focus({preventScroll:true});
 }
 function ready(key){
   if(!eye.open)return;
   phase=eye.dataset.phase='ready';panel.hidden=false;go.disabled=false;
   (key?list.querySelector('[data-kit="'+key+'"]')||go:go).focus({preventScroll:true});
 }
 function enter(key){
   if(!pin()||eye.open||!G.V10Loadout||!G.V10Camera)return false;
   try{
     const paper=pin().closest('.home86')?.querySelector('.harbour10 img');
     detail.style.filter=paper?getComputedStyle(paper).filter:'none';
     fill();phase=eye.dataset.phase='focus';eye.showModal();
     const camera=G.V10Camera, f=camera.enter(detail);
     const fast=camera.still();
     eye.classList.toggle('still104',!!fast);
     if(key){ready(key);return true}
     const map=G.V10Island.surface?.getBoundingClientRect();
     if(!fast&&map?.width&&f)camera.travel(map);
     next=setTimeout(()=>ready(''),fast?0:1540);
     return true;
   }catch(err){
     console.warn('Mắt Xanh',err);stop();return false;
   }
 }
 function board(){
   if(phase!=='ready'||!eye.open||go.disabled)return;
   phase=eye.dataset.phase='dispatch';go.disabled=true;back.disabled=true;panel.inert=true;
   const finish=()=>{
     if(phase!=='dispatch')return;
     stop();
     const original=pin();if(!original)return;
     replay=true;
     try{original.click()}finally{replay=false}
   };
   if(!G.V10Sau){finish();return}
   try{G.V10Sau.play(eye,finish,G.V10Camera.still())}
   catch(err){console.warn('Gọi Chú Sáu',err);finish()}
 }
 list.onclick=e=>{
   const b=e.target.closest('button[data-kit]');
   if(!b||phase!=='ready')return;
   const key=b.dataset.kit;
   stop();phase='submenu';
   const resume=()=>{
     if(phase!=='submenu')return;
     phase='';enter(key);
   };
   try{if(!G.V10Loadout.open(key,resume))resume()}
   catch(error){console.warn('Chuẩn bị',error);resume()}
 };
 G.V10Eye=Object.freeze({open:()=>enter('')});
 go.onclick=board;back.onclick=cancel;
 eye.oncancel=e=>{e.preventDefault();cancel()};
 eye.onclose=()=>{if(!eye.open&&phase&&phase!=='submenu')stop()};
 G.addEventListener('click',e=>{
   if(replay||phase||!e.target.closest?.('button.mission72')||!pin()?.contains(e.target))return;
   if(pin()?.closest('.home86')?.querySelector('[data-life=sau444]'))return;
   if(enter('')){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 G.addEventListener('keydown',e=>{
   if(!eye.open||G.Q15Radio?.active)return;
   e.stopImmediatePropagation();
   if(e.key==='Tab'||e.ctrlKey||e.altKey||e.metaKey)return;
   if(phase==='dispatch'){G.V10Sau?.key(e);return}
   if(e.key==='Escape'){e.preventDefault();cancel();return}
   if(e.repeat||phase!=='ready'){e.preventDefault();return}
   if(/^Arrow/.test(e.key)){
     e.preventDefault();
     const targets=[back,...list.children,go],ix=targets.indexOf(D.activeElement);
     const n=e.key==='ArrowLeft'?go:e.key==='ArrowRight'?list.firstElementChild:targets[(ix+targets.length+(e.key==='ArrowUp'?-1:1))%targets.length];
     n?.focus({preventScroll:true});return;
   }
   // Native Space and Enter activate the focused button only.
 },true);
})();

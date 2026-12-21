// Native, private, one-shot prologue. This only hands back the original start click.
(()=>{
 'use strict';
 const G=globalThis, beats=G.Opening444, D=G.document;
 if(!G.V10Private || !Array.isArray(beats) || !beats.length ||
    !D?.body || !G.HTMLDialogElement?.prototype.showModal || D.getElementById('prologue444'))return;
 const start=D.getElementById('start');
 if(!start)return;
 const box=D.createElement('dialog');
 box.id='prologue444';box.lang='vi';box.setAttribute('aria-labelledby','proTitle');
 box.innerHTML=`<div class="reel103">
 <div class="shot103" aria-hidden="true">
  <div class="ground103"></div><div class="ferry103"></div>
  <div class="exposure103">
    <img alt="" class="cam103" src="assets/motion/dung-idle.webp">
    <img alt="" class="main103" src="assets/human-idle.png">
    <img alt="" class="arch103" src="assets/motion/linh-idle.webp">
  </div>
  <div class="monitor103"></div><div class="grain103"></div>
 </div>
 <header><div><small>NGÀY THỨ 29</small><h2 id="proTitle">Đi lùi chút nữa</h2></div>
 <button type="button" id="proSkip">Bỏ qua</button></header>
 <section aria-live="polite" aria-atomic="true"><div><b id="proWho"></b><small id="proNum"></small></div>
 <p id="proWords"></p><button type="button" id="proNext"></button></section></div>`;
 D.body.append(box);
 const find=id=>box.querySelector('#'+id), next=find('proNext'), skip=find('proSkip');
 let index=-1,done=false;
 let sound;
 function frame(){
   const [shot,who,line]=beats[index];
   box.dataset.shot=shot;
   box.dataset.beat=String(index+1);
   box.dataset.speaker=who;
   find('proWho').textContent=who;
   find('proWords').textContent=line;
   find('proNum').textContent=(index+1).toString().padStart(2,'0')+' / '+beats.length;
   next.textContent=index===beats.length-1?'Đến đảo':'Tiếp';
   if(index===1 && typeof mute!=='undefined' && !mute){
    try{
     sound=new Audio('v10-private/shutter.wav');
     sound.volume=.48;sound.play().catch(()=>{});
    }catch{}
   }
 }
 function finish(){
   if(done||!box.open)return;
   done=true;
   if(sound)sound.pause();
   box.close();box.remove();
   G.removeEventListener('keydown',onKey,true);
   G.removeEventListener('click',onStart,true);
   start.click();
 }
 function advance(){
   if(done||!box.open)return;
   if(index===beats.length-1){finish();return}
   index++;frame();
 }
 function onKey(e){
   if(!box.open || e.key==='Tab')return;
   e.stopImmediatePropagation();
   if(!['Enter',' ','ArrowRight','Escape'].includes(e.key))return;
   e.preventDefault();if(e.repeat)return;
   if(e.key==='Escape'||(D.activeElement===skip&&e.key!=='ArrowRight'))finish();
   else advance();
 }
 function onStart(e){
   if(done||!start.contains(e.target))return;
   if(!box.open){
    try{index=0;frame();box.showModal();next.focus({preventScroll:true})}
    catch{done=true;if(box.open)box.close();return}
   }
   e.preventDefault();e.stopImmediatePropagation();
 }
 box.oncancel=e=>{e.preventDefault();finish()};
 next.onclick=advance;skip.onclick=finish;
 G.addEventListener('keydown',onKey,true);
 G.addEventListener('click',onStart,true);
})();

// Pin highlights and the dispatch desk. Keep the original island painting.
(()=>{
 'use strict';
 const doc=document,life=doc.getElementById('life72'),desk=doc.getElementById('dialog');
 if(!life||!desk||!doc.defaultView||!globalThis.MutationObserver)return;
 // Small enamel inlays, cut to remain legible on the narrowest phones.
 const inlay={
  mission:'<path fill="#602015" d="m4 4 5 1 21 21-4 4L5 9zm28 0-5 1L6 26l4 4L31 9z"/><path fill="#ffebbb" d="M3 3l6 2 16 16-4 4L5 9zm30 0-6 2L11 21l4 4L31 9z"/><path stroke="#dc7d37" d="M6 6l16 16m7-15L14 22"/><path stroke="#ffe288" stroke-width="3.1" d="M18 27l9-9M9 18l9 9M5 31l4-4m22 4-4-4"/><path fill="#ffaf4e" d="M18 3l2 4-2 4-2-4z"/>',
  goals:'<path fill="#263b22" stroke-width="2" d="M9 6H5v24h23V6h-4M12 4h9v5h-9z"/><path stroke-width="2.5" d="M2 21h9l4-7 5 11 3-6h10"/><path stroke="#fffbe2" d="M9 13h3M9 26h3"/>',
  book:'<path fill="#8f4120" d="M6 5h23v26H6z"/><path fill="#edc77a" d="M10 4h18v21H10z"/><path stroke="#4c241b" stroke-width="2" d="M14 10h10m-10 4h5"/><path fill="#983926" d="M23 18v12l-3-3-3 3V18z"/><path stroke-width="2.2" d="M4 10h5M4 18h5M4 25h5"/>',
  extras:'<path fill="#095044" stroke-width="2.2" d="M3 8h30v21H3z"/><path fill="#0b171a" d="M7 12h22v9H7z"/><path fill="#9afad2" d="M10 16.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0m12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/><path d="M9 29l2-5h14l2 5M17 16h2"/>'
 };
 let map,active,held;
 function point(pin){
  if(!map||!pin||!map.contains(pin)||pin===active)return;
  active?.removeAttribute('data-lit98');active=pin;pin.setAttribute('data-lit98','');
 }
 function indicate(e){
  if(!map)return;
  const pin=e.target.closest?.('.pier72');
  if(e.type==='focusin'){
   held=pin;point(pin||map.querySelector('.mission72'));
  }else if(e.type==='pointerout'){
   if(pin&&!pin.contains(e.relatedTarget))point(e.relatedTarget?.closest?.('.pier72')||held||map.querySelector('.mission72'));
  }else point(pin);
 }
 function island(){
  const next=life.open?life.querySelector('.home86 .map87'):null;
  if(next===map)return;
  map=next;active=held=null;
  if(!map)return;
  for(const b of map.querySelectorAll('.pier72')){
   const svg=b.querySelector('.disc72 svg'),shape=inlay[b.dataset.life];
   if(shape&&svg){svg.setAttribute('viewBox','0 0 36 36');svg.innerHTML=shape}
  }
  held=map.querySelector('.pier72:focus');
  point(held||map.querySelector('.mission72'));
 }
 for(const ev of ['focusin','pointerover','pointerout'])life.addEventListener(ev,indicate,{passive:true});
 new MutationObserver(island).observe(life,{childList:true,attributes:true,attributeFilter:['open']});
 island();

 // Carry the paper tab to the right file, even after a redraw. Do not infer
 // identities from ldOffers, which also contains jobs outside the visible hand.
 let stub=null,back=null;
 desk.addEventListener('click',e=>{
  const b=e.target.closest?.('button.mission60[data-kind87="hunt"]');
  if(b)stub={id:b.id,name:b.querySelector('.name60')?.textContent,code:b.querySelector('.tab71')?.textContent};
  if(e.target.closest?.('#db1')&&desk.querySelector(':scope > .scene60')&&stub?.code)back=stub;
 },true);
 function file(){
  const hero=desk.querySelector(':scope > .briefHero.scene60');
  if(!hero){
   if(back&&desk.classList.contains('ldBoard')){
    const b=doc.getElementById(back.id);
    if(b&&b.querySelector('.name60')?.textContent===back.name){
     b.dataset.read98='';
     if(doc.body.classList.contains('keyboard59'))b.focus({preventScroll:true});
    }
   }
   stub=back=null;return
  }
  if(hero.querySelector('.tag98'))return;
  const client=desk.querySelector('.sender60 img.ldPortrait');
  if(!client)return;
  const label=doc.createElement('span'),image=client.cloneNode(false);
  label.className='tag98';label.setAttribute('aria-hidden','true');
  image.removeAttribute('id');image.className='';image.alt='';label.append(image);
  if(stub?.code&&stub.name===desk.querySelector('h2')?.textContent)label.dataset.code=stub.code;
  hero.append(label);
 }
 new MutationObserver(file).observe(desk,{childList:true});
 file();
})();

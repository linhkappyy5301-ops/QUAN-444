// Mắt Đảo. Route the harbour signal in the painting's coordinates. The map,
// calendar and dispatch desk still own navigation and every game decision.
(()=>{
 'use strict';
 const doc=document,life=doc.getElementById('life72'),desk=doc.getElementById('dialog');
 if(!life||!desk||!doc.defaultView||!globalThis.MutationObserver||!doc.createElementNS)return;
 // Small enamel inlays, cut to remain legible on the narrowest phones.
 const inlay={
  mission:'<path fill="#602015" d="m4 4 5 1 21 21-4 4L5 9zm28 0-5 1L6 26l4 4L31 9z"/><path fill="#ffebbb" d="M3 3l6 2 16 16-4 4L5 9zm30 0-6 2L11 21l4 4L31 9z"/><path stroke="#dc7d37" d="M6 6l16 16m7-15L14 22"/><path stroke="#ffe288" stroke-width="3.1" d="M18 27l9-9M9 18l9 9M5 31l4-4m22 4-4-4"/><path fill="#ffaf4e" d="M18 3l2 4-2 4-2-4z"/>',
  goals:'<path fill="#263b22" stroke-width="2" d="M9 6H5v24h23V6h-4M12 4h9v5h-9z"/><path stroke-width="2.5" d="M2 21h9l4-7 5 11 3-6h10"/><path stroke="#fffbe2" d="M9 13h3M9 26h3"/>',
  book:'<path fill="#8f4120" d="M6 5h23v26H6z"/><path fill="#edc77a" d="M10 4h18v21H10z"/><path stroke="#4c241b" stroke-width="2" d="M14 10h10m-10 4h5"/><path fill="#983926" d="M23 18v12l-3-3-3 3V18z"/><path stroke-width="2.2" d="M4 10h5M4 18h5M4 25h5"/>',
  extras:'<path fill="#095044" stroke-width="2.2" d="M3 8h30v21H3z"/><path fill="#0b171a" d="M7 12h22v9H7z"/><path fill="#9afad2" d="M10 16.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0m12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/><path d="M9 29l2-5h14l2 5M17 16h2"/>'
 };
 const route={
  // The two northern approaches turn behind the market and across the bridge.
  goals:[[657,710],[634,672],[633,580],[545,470],[460,420],[416,351]],
  book:[[892,750],[944,672],[951,575],[990,532],[1008,466],[967,425],[1002,355],[1051,338]],
  date82:[[660,715],[588,718],[501,679],[430,640]],
  crew:[[660,715],[588,718],[501,679],[430,640]],
  extras:[[895,747],[970,720],[1058,690],[1132,653]],
  mission:[[714,741],[714,685],[750,647],[795,625],[800,576],[818,544]]
 };
 const eye='<svg class="eye98" viewBox="0 0 128 58" preserveAspectRatio="none" aria-hidden="true">'+
 '<defs><radialGradient id="iris98"><stop stop-color="#fcffdc"/><stop offset=".33" stop-color="#87ffac"/><stop offset=".68" stop-color="#04fb9b"/><stop offset="1" stop-color="#084733"/></radialGradient></defs>'+
 '<path fill="#021810" stroke="#298d57" stroke-width="2" d="M2 32Q61-25 126 32Q62 78 2 32Z"/>'+
 '<path fill="url(#iris98)" d="M7 32Q61-14 121 32Q64 69 7 32Z"/>'+
 '<g class="pupil98"><circle cx="64" cy="29" r="18" stroke="#044e36" stroke-width="3.6" stroke-dasharray="2 2"/><circle cx="64" cy="29" r="15" fill="#85ff957a" stroke="#f8ffb2" stroke-width="2.3"/><path fill="#06170d" d="M64 10Q74 27 64 49Q54 29 64 10Z"/><circle fill="#fffbe0" cx="70" cy="21" r="3.8"/></g>'+
 '<path stroke="#9affcb" stroke-width="2.4" d="M28 18Q63 0 95 17M43 46Q64 54 85 46"/></svg>';
 const line='<svg class="channel98" viewBox="0 0 1536 1024" preserveAspectRatio="none" aria-hidden="true">'+
  ['road98','track98','charge98'].map(c=>'<path class="'+c+'" pathLength="100" vector-effect="non-scaling-stroke"/>').join('')+'</svg>';
 let map,painter,active,held,glance;
 const sized=globalThis.ResizeObserver&&new ResizeObserver(()=>draw());
 function draw(){
  if(!active?.isConnected||!painter)return;
  const base=painter.getBoundingClientRect(),stop=active.querySelector('strong').getBoundingClientRect();
  if(!base.width||!base.height||!stop.width)return;
  const x=Math.round((stop.x+stop.width/2-base.x)*1536/base.width),y=Math.round((stop.bottom-5-base.y)*1024/base.height);
  const id=active.dataset.life;
  // On a cropped coastline, stop at the last open bend before the pin.
  const side=Math.sign(x-775);
  const path=(route[id]||[]).filter(([u,v])=>v>y+14&&(id==='mission'||(x-u)*side>-12));
  const points=[[775,837],[775,787],...path,[x,y]];
  const d='M'+points.map(pt=>pt.join(' ')).join('L');
  for(const curve of painter.querySelectorAll('.channel98 path'))curve.setAttribute('d',d);
  painter.style.setProperty('--pulse98',getComputedStyle(active).getPropertyValue('--pin98').trim()||'#ffdc7c');
  painter.style.setProperty('--look98',Math.round(Math.max(-1,Math.min(1,(x-775)/200))*15)+'px');
 }
 function point(pin){
  if(!map||!pin||!map.contains(pin)||pin===active)return;
  active?.removeAttribute('data-lit98');active=pin;pin.setAttribute('data-lit98','');draw();
 }
 function indicate(e){
  if(!map)return;
  const pin=e.target.closest?.('.pier72');
  // The gate notices a tap on the water without spending a turn or
  // intercepting the gesture. Give the gaze back to the route afterwards.
  if(e.type==='pointerdown'&&!pin&&e.target===map&&painter){
   const b=painter.getBoundingClientRect(),target=painter;
   if(!b.width)return;
   const gaze=Math.min(1,Math.max(-1,(e.clientX-b.x-b.width*.505)*5/b.width));
   target.style.setProperty('--look98',Math.round(gaze*18)+'px');
   clearTimeout(glance);
   glance=setTimeout(()=>{if(painter===target)draw()},900);
  }
  if(e.type==='focusin'){
   held=pin;point(pin||map.querySelector('.mission72'));
  }else if(e.type==='pointerout'){
   if(pin&&!pin.contains(e.relatedTarget))point(e.relatedTarget?.closest?.('.pier72')||held||map.querySelector('.mission72'));
  }else point(pin);
 }
 function island(){
  const next=life.open?life.querySelector('.home86 .map87'):null;
  if(next===map)return;
  clearTimeout(glance);sized?.disconnect();map=next;active=held=painter=null;
  if(!map)return;
  painter=map.querySelector('.terrain72');
  if(!painter)return;
  if(!painter.querySelector('.channel98')){
   painter.insertAdjacentHTML('beforeend',line+eye);
   for(const b of map.querySelectorAll('.pier72')){
    const svg=b.querySelector('.disc72 svg'),shape=inlay[b.dataset.life];
    if(shape&&svg){svg.setAttribute('viewBox','0 0 36 36');svg.innerHTML=shape}
   }
  }
  held=map.querySelector('.pier72:focus');
  point(held||map.querySelector('.mission72'));sized?.observe(map);
 }
 for(const ev of ['focusin','pointerover','pointerout','pointerdown'])life.addEventListener(ev,indicate,{passive:true});
 if(!sized)window.addEventListener('resize',draw,{passive:true});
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

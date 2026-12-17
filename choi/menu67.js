// Tôn Đản • small practical lights share the painted scene's coordinate system.
// The rain canvas, title buttons, key bindings and virtual pads remain native.
(()=>{
 'use strict';
 const by=id=>document.getElementById(id);
 const scene=by('titleScreen')?.querySelector?.('.scene58');
 if(scene?.ownerDocument && !scene.querySelector('.visor67')){
  scene.insertAdjacentHTML('beforeend',
   '<b class="visor67"></b><b class="stall67"></b><b class="lamp67"></b>'+
   '<b class="ripple67"></b><b class="ripple67 far67"></b>'+
   '<b class="lantern67"></b><b class="lantern67 rear67"></b>');

  // Wait for the painted street before lighting it. Keep this independent
  // of both game time and the rain loop. Returning to the menu stays quiet.
  const title=by('titleScreen'),street=new Image();
  street.onload=()=>{
   if(document.body.classList.contains('ui57-still')||
      globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
   scene.insertAdjacentHTML('beforeend',
    '<b class="wet72 shop72"></b><b class="wet72 sign72"></b><b class="wet72 tower72"></b>');
   title.classList.add('wake72');
   function settle(event){
    if(event.animationName!=='iris72')return;
    title.classList.remove('wake72');
    for(const light of scene.querySelectorAll('.wet72'))light.remove();
    for(const name of ['animationend','animationcancel'])scene.removeEventListener(name,settle);
   }
   for(const name of ['animationend','animationcancel'])scene.addEventListener(name,settle);
  };
  street.src='assets/hem/ton-dan.webp';
 }

 // Use solid silhouettes inside the thumb pads. The icon changes with the
 // leader in practice, without replacing a button or disturbing pointer capture.
 const marks={
  claw:'M2 21Q4 9 16 3Q9 10 7 17L2 21ZM9 21Q12 10 22 5L14 18L9 21ZM16 21L22 13L20 19Z',
  shutter:'M12 2L16 9H8L12 2ZM14 2Q20 4 22 10L18 12ZM22 12Q22 18 17 21L15 17ZM15 22H9L5 15H12ZM7 21Q2 18 2 12L5 10ZM2 10Q2 4 10 2L6 10Z',
  bow:'M4 2Q21 3 22 20L19 18Q19 7 6 5ZM4 5L6 17L18 20L8 20L4 18ZM7 15L16 6L15 4L22 2L20 9L18 8L9 17Z',
  knife:'M2 19L7 14L5 12L7 10L14 17L12 19L10 17L5 22ZM9 10L22 2Q21 11 14 15ZM13 11L14 12L20 5Z',
  fang:'M2 3L11 7L10 22L6 11ZM13 7L22 3L18 11L14 22Z',
  moth:'M11 12L6 5L7 4L12 10L17 4L18 5L13 12L12 22ZM10 12Q7 6 1 6Q1 15 7 15L4 18L7 21L11 16ZM14 12Q17 6 23 6Q23 15 17 15L20 18L17 21L13 16Z',
  dash:'M2 4L11 12L2 20L17 12ZM11 4L20 12L11 20L24 12ZM1 10H6L8 12L6 14H1L5 12Z',
  jump:'M2 14L12 2L22 14L14 10L12 19L10 10ZM3 18Q12 22 21 18L18 22H6Z',
  over:'M1 12L6 6L12 4L18 6L23 12L18 18L12 20L6 18ZM4 12Q12 1 20 12Q12 23 4 12ZM10 12L12 7L14 12L12 17Z',
  bag:'M3 7H8V3H16V7H21L23 11V21H1V11ZM10 5V7H14V5ZM10.5 9V12.5H7V15.5H10.5V19H13.5V15.5H17V12.5H13.5V9Z',
  bearing:'M1 3L23 12L1 21L6 12ZM6 9L16 12L6 15L9 12Z',
  scan:'M2 9V2H9V4H4V9ZM15 2H22V9H20V4H15ZM2 15H4V20H9V22H2ZM22 15V22H15V20H20V15ZM12 5L17 12L12 19L7 12ZM12 9L10 12L12 15L14 12Z',
  talk:'M2 3H22V18H11L5 22V18H2ZM4 5V16H7V18L10 16H20V5ZM7 9H9V12H7ZM11 9H13V12H11ZM15 9H17V12H15Z',
  gate:'M8 2H22V22H8V17H10V20H20V4H10V7H8ZM2 11H13L10 8L12 6L18 12L12 18L10 16L13 13H2Z'
 };
 const icon=(el,key)=>{
  if(!el?.ownerDocument||!marks[key]||el.dataset.mark67===key)return;
  el.dataset.mark67=key;
  el.innerHTML='<svg class="pad67" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="'+marks[key]+'"/></svg>';
 };
 for(const key of ['dash','jump','bag','over'])icon(by('u4'+key)?.querySelector('span'),key);
 for(const key of ['u4arrow','u4edge'])icon(by(key),'bearing');
 icon(by('scan'),'scan');
 // u4RenderHUD updates the original label every frame. Leave it intact and
 // switch the stencils only on changes of action.
 const act=by('u4act');
 if(act?.ownerDocument){
  act.setAttribute('aria-labelledby','u4actTxt');
  for(const key of ['scan','talk','gate']){
   const mark=document.createElement('span');
   mark.className='action67';icon(mark,key);act.prepend(mark);
  }
 }
 const partyEl=by('party');
 function leader(){
  const key=['claw','shutter','bow','knife','moth','fang'][active];
  icon(by('u4attack')?.querySelector('span'),key);
 }
 if(partyEl?.ownerDocument&&typeof MutationObserver!=='undefined'){
  new MutationObserver(leader).observe(partyEl,{childList:true});
  leader();
 }
 const pill=by('u4quest')?.querySelector('.u4pill');
 if(!pill?.ownerDocument)return;
 pill.setAttribute('aria-describedby','u4goal u4dist');
 // Physical progress markers sit on the existing objective's bottom seam.
 const rail=document.createElement('span');
 rail.className='route67';rail.setAttribute('aria-hidden','true');pill.appendChild(rail);
 function stages(s){
  rail.hidden=!s||s.practice||s.n<2;
  rail.innerHTML=rail.hidden?'':Array.from({length:s.n},(_,j)=>
    '<i class="'+(j<s.i?'past':j===s.i?'here':'next')+'"></i>').join('');
 }
 stages(null);
 if(typeof Q4!=='undefined')Q4.onEnter.push(stages);
})();

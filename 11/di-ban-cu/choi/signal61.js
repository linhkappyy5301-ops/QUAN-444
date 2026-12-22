// Tần số 04:44. The small invitation never takes focus. Opening it uses the
// same paused conversation screen as the district's other residents.
(()=>{
 'use strict';
 const G=globalThis;
 let panel;
 const artByName={
  'Chú Bảy':'chu-bay','Ông Bảy':'chu-bay','Bé Tí':'be-ti'
 };
 const portraits={'Tín Radio':'tin','Mai Kính Gỉ':'mai','Minh Lưu Trữ':'minh'};
 const effects={heal:'Hồi máu hoặc nhận khiên',charge:'Nạp năng lượng',guard:'Nhận khiên',scan:'Tăng tầm quét'};
 function portrait(beat){
  const pack=G.Q4SG,name=beat.who;
  if(beat.asset)return beat.asset;
  if(artByName[name])return pack?.ACT[artByName[name]]?.asset;
  if(portraits[name])return 'assets/npc-'+portraits[name]+'.webp';
  if(beat.kind==='beast'){
   if(name==='Mồm Cống'||name==='Người Giữ Tên')return assets.boss?.src;
   return pack?.PK.monsters.find(m=>m.name===name)?.asset;
  }
 }
 function fold(beat,expand){
  if(!panel){
   const host=document.getElementById('viewport');
   if(!host?.appendChild||!host.ownerDocument)return;
   panel=document.createElement('button');
   panel.type='button';panel.id='signal61';
   panel.setAttribute('aria-haspopup','dialog');
   panel.setAttribute('aria-keyshortcuts','Z C');
   panel.onpointerdown=e=>e.stopPropagation();
   host.appendChild(panel);
  }
  const title=(beat.kind==='event'?'Xem · ':'Trò chuyện · ')+beat.who;
  panel.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v14h-9l-5 4v-4H3Z M7 8h10M7 12h6"/></svg><span></span><kbd>Z</kbd>';
  panel.querySelector('span').textContent=title;
  panel.onclick=e=>{e.stopPropagation();expand()};
  panel.hidden=false;
 }
 function hide(){if(panel)panel.hidden=true}
 function display(beat,tag,text,buttons,note=''){
  const art=portrait(beat);
  const body='<section class="witness61">'+
   (art?'<img alt="">':'')+
   '<div>'+(note?'<small></small>':'')+'<p></p></div></section>';
  // Every speaker and button here comes from the local game script.
  ldModal(beat.who,tag,body,buttons,'encounter5');
  const root=$('dialog').querySelector('.witness61'),im=root.querySelector('img');
  if(im){im.onerror=()=>im.remove();im.src=art}
  if(note)root.querySelector('small').textContent=note;
  root.querySelector('p').textContent=text;
  $('dialog').scrollTop=0;
  $('db0').focus({preventScroll:true});
 }
 function show(beat,pick,back,echo){
  const buttons=beat.actions.map(({label,effect},i)=>[label+'<span class="benefit61">'+effects[effect]+'</span>',()=>pick(i)]);
  buttons.push(['ĐỂ SAU',back]);
  display(beat,'TẦN SỐ 04:44 · ẢI '+(Q4.idx+1),beat.line,buttons,echo);
 }
 function reply(beat,text,close){display(beat,'TẦN SỐ 04:44 · ẢI '+(Q4.idx+1),text,[['TIẾP TỤC',close]])}
 function resident(actor,text,close){display({who:actor.name,asset:actor.asset},Q4_THEMES[Q4.spec.theme].name,text,[['ĐI TIẾP',close]])}
 G.Signal61={show,hide,reply,fold,resident,get open(){return !!panel&&!panel.hidden}};
})();

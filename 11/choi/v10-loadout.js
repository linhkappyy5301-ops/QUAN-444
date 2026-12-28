// Eye preparation. Load before keys59 so nested costume details own Escape.
// Stock dialogs still own roster, sample and costume changes.
// Never call ldPrepare / ldBoard here. They require an actual contract.
(()=>{
 'use strict';
 const G=globalThis,D=G.document;
 if(!G.V10Private||!D?.body||G.V10Loadout)return;
 const by=id=>D.getElementById(id);
 const cast=['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'];
 const equippedGear=()=>LD.equipment.includes(ldGearChoice)?ldGearChoice:'medkit';
 const routes={team:'doi75',gear:'gear104',skills:'missions82',skins:'skin444'};
 let visiting=false;
 // keys59 targets the first dialog in DOM order. A legendary challenge
 // card appears after the wardrobe but must close first, one layer at a time.
 G.addEventListener('keydown',e=>{
  if(!visiting||!by('skin444')?.open)return;
  const top=D.querySelector('dialog:is(#lamps993,#lamps994,#lamps995)[open]');
  if(!top)return;
  e.stopImmediatePropagation();
  if(e.key==='Escape'){
   e.preventDefault();
   if(!e.repeat)top.close();
  }
 },true);
 function look(i){
  if(i>=8)return chars[i].role;
  if(i>=6)return i===6?'Áo mưa · Gốc':'Phỉ Thúy · Gốc';
  const s=G.Q444Skins;
  const names=[s.names,s.dungNames,s.linNames,s.thienNames,s.khangNames,s.dacolNames][i];
  const key=[s.current,s.currentDung,s.currentLinh,s.currentGuest(3),s.currentGuest(4),s.currentDacol][i];
  return (names[key]||names.original)[0];
 }
 function moves(i){
  const c=G.Q82Combat;
  return [0,1].filter(j=>!c.locked(i,j)).map(j=>{
   if(c.cycle(i,j))return i===1?'Triệu hồi':'Dùng tinh thể';
   return c.sample(i,j)?.short||c.base(i,j);
  }).join(' · ');
 }
 function items(){
  const i=G.Q75.main,team=[i,...G.Q75.supports(i)];
  return [
   {key:'team',label:'Đội hình',detail:team.length===1?'QUÁI! lêDUY · 1/3':team.map(h=>cast[h]).join(' · ')},
   {key:'gear',label:'Trang bị',detail:LD_GEARS[equippedGear()].name},
   {key:'skills',label:'Bộ chiêu',detail:moves(i)},
   {key:'skins',label:'Trang phục',detail:look(i)}
  ];
 }
 const css=D.createElement('style');
 css.textContent=`
 /* The mission book also has shortcuts which immediately launch a hunt.
    Keep only the two linked pages for this visit, leaving HQ untouched. */
 #missions82.prep104 nav{grid-template-columns:repeat(2,minmax(0,1fr))}
 #missions82.prep104 nav [data-pane]:not([data-pane=skills],[data-pane=hunt]),
 #missions82.prep104 :is([data-do=play],[data-do=target],[data-do=date],[data-do=team]){display:none!important}
 #gear104{box-sizing:border-box;margin:auto;max-height:94dvh;overflow:auto;padding:clamp(10px,3vw,24px);
   width:min(94vw,670px);max-width:none;color:var(--v10-paper,#fee9c4);background:var(--v10-niche,#111610);
   border:2px solid var(--v10-seam,#8e7048);box-shadow:0 10px 60px #000c;overscroll-behavior:contain}
 #gear104::backdrop{background:#040501c9}
 #gear104 header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
 #gear104 h2{font-size:clamp(22px,6vw,32px);margin:0;line-height:1;text-align:left;color:#f8c478}
 #gear104 section{display:grid;grid-template-columns:1fr 1fr;gap:6px}
 #gear104 button{min-width:0;min-height:44px;position:relative;background:var(--v10-bronze,#32251b);
   padding:10px 12px;border:1px solid #a68254;color:#fff0cf;font-size:18px;line-height:1.12;
   text-transform:none;letter-spacing:0;text-shadow:0 2px 2px #000;touch-action:manipulation}
 #gear104 button[data-gear104]{display:flex;align-items:start;flex-direction:column;text-align:left;gap:5px}
 #gear104 button b{font-size:clamp(18px,3vw,24px);line-height:1.1}
 #gear104 button small{font-size:clamp(14px,2.5vw,17px);color:#f2dbba}
 #gear104 button span{font-size:15px;margin-top:auto;color:#ffb684}
 #gear104 button[aria-pressed=true]{background:linear-gradient(125deg,#344224,#15190f);border-color:#c8dc71}
 #gear104 button[aria-pressed=true] span{color:#cbf883}
 #gear104 button:disabled{cursor:default;background:#221e18;color:#d8c5aa;border-color:#514536;opacity:1}
 #gear104 button:focus-visible{outline:2px solid #ffe4a6;outline-offset:1px}
 #gear104 button:enabled:hover{border-color:#f8cd82}
 @media(max-height:420px){#gear104{padding:8px}#gear104 header{margin-bottom:6px}
 #gear104 button{padding:6px 9px}#gear104 button[data-gear104]{gap:2px}}
 `;
 D.head.append(css);

 function gear(){
  const page=D.createElement('dialog');
  page.id='gear104';
  page.setAttribute('aria-labelledby','gearHeader104');
  page.innerHTML='<header><h2 id="gearHeader104">Chọn một món</h2><button id="back104" type="button">Trở lại</button></header><section></section>';
  for(const [id,g] of Object.entries(LD_GEARS)){
   const b=D.createElement('button'),owned=LD.equipment.includes(id),on=id===equippedGear();
   b.type='button';b.dataset.gear104=id;b.disabled=!owned;
   b.setAttribute('aria-pressed',String(on));
   for(const [tag,copy] of [['b',g.name],['small',g.desc],['span',on?'Đang mang':owned?'Mang theo':'Chưa sở hữu']]){
    const el=D.createElement(tag);el.textContent=copy;b.append(el);
   }
   b.onclick=()=>{
    if(!page.open||!LD.equipment.includes(id))return;
    ldGearChoice=id;
    page.close();
   };
   page.querySelector('section').append(b);
  }
  page.querySelector('#back104').onclick=()=>page.close();
  page.addEventListener('close',()=>page.remove(),{once:true});
  // keys59 routes Esc and arrows to the first open native dialog.
  D.body.prepend(page);page.showModal();
  page.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
 }
 function open(key,returnToEye){
  const map=by('life72');
  if(visiting||!Object.hasOwn(routes,key)||mode!=='menu'||!map?.open||
     !map.querySelector('.home86:not(.landing93)')||D.querySelector('dialog[open]:not(#life72)'))return false;
  visiting=true;
  // The skill book requires exclusive control. As in life72.visit92,
  // restore the calendar from its native API when leaving the book.
  const book=by('missions82'),title=by('title82'),previous=title?.textContent;
  const restore=()=>{
   if(key!=='skills')return;
   book.classList.remove('prep104');
   title.textContent=previous;
   if(mode==='menu'&&!map.open&&!D.querySelector('dialog[open]'))G.Q72Life.open(true);
  };
  let page;
  try{
   if(key==='team')G.Q75.openTeam();
   if(key==='gear')gear();
   if(key==='skins')G.Q444Skins.open(G.Q75.main);
   if(key==='skills'){
    map.querySelector('[data-life=exit]')?.click();
    book.classList.add('prep104');title.textContent='Bộ chiêu';
    G.Q82.open('skills',G.Q75.main);
   }
   page=by(routes[key]);
  }finally{
   if(!page?.open){visiting=false;restore()}
  }
  if(!page?.open)return false;
  function finish(){
   const nested=D.querySelector('dialog[open]:not(#life72)');
   if(nested){nested.addEventListener('close',finish,{once:true});return}
   visiting=false;restore();
   returnToEye?.();
  }
  page.addEventListener('close',finish,{once:true});
  return true;
 }
 G.V10Loadout=Object.freeze({open,items,get active(){return visiting}});
})();

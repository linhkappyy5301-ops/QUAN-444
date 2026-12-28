// Eye preparation. Load before keys59 so nested costume details own Escape.
// Stock dialogs still own roster, sample and costume changes.
// Never call ldPrepare / ldBoard here. They require an actual contract.
(()=>{
 'use strict';
 const G=globalThis,D=G.document;
 if(!G.V10Private||!D?.body||G.V10Loadout)return;
 const by=id=>D.getElementById(id);
 const cast=['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'];
 const routes={team:'doi75',skills:'missions82',skins:'skin444'};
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
 `;
 D.head.append(css);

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

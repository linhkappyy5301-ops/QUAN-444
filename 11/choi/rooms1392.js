// One index for the three character menus. The positions here are not save IDs.
const QRooms1392=(()=>{
 'use strict';
 const pages=[
  {id:0,title:'Xuân Về · Bộ ba',heroes:[0,1,2],image:'assets/xuan-ve.webp'},
  {id:7,title:'Xuân Về · An & Unhi',heroes:[8],image:'assets/xuan-ve.webp'},
  {id:1,title:'Chợ Mù',heroes:[6,3],image:'assets/ban71/z2a.webp'},
  {id:5,title:'Phỉ Thúy',heroes:[7],image:'assets/ban71/z0a.webp'},
  {id:6,title:'Bến tàu',heroes:[9],image:'mx/stage/quay.webp'},
  {id:2,title:'Cống Ngầm',heroes:[4],image:'assets/film69/b3.webp'},
  {id:3,title:'Quận 222',heroes:[5],image:'assets/ghost/thuthiem.webp'}
 ];
 // UI only. Keep the child smaller but readable in the directory, even on a phone.
 const scale=i=>i===6 ? .70 : i===1 ? 167/172 : (globalThis.QTiLe999?.RATIO[i] ?? 1);
 const pageOf=id=>pages.findIndex(p=>p.heroes.includes(id));
 function mount(root,prefix,suffix,panels,visit){
  const bar=document.createElement('nav');
  bar.className='turn1392';bar.setAttribute('aria-label','Chuyển khu vực');
  const arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3l9 9-9 9" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>';
  const button=k=>'<button type="button" id="'+prefix+k+suffix+'">'+arrow+'</button>';
  bar.innerHTML=button('Prev')+'<div class="place1392"><span aria-hidden="true"></span><select aria-label="Chọn khu vực" id="'+prefix+'Pick'+suffix+'"></select>'+
    '<i aria-hidden="true"></i><b aria-hidden="true"></b></div>'+button('Next');
  const [prev,next]=bar.querySelectorAll('button'),select=bar.querySelector('select');
  const name=bar.querySelector('span'),counter=bar.querySelector('b');
  let page=-1;
  const memory=new Map(),index=n=>(n+pages.length)%pages.length;
  panels.forEach((panel,n)=>{
   const p=pages[n];
   select.add(new Option(p.title,n));
   panel.classList.add('leaf1392');
   panel.setAttribute('aria-label',p.title);
   panel.style.setProperty('--party1392',p.heroes.length);
   panel.style.setProperty('--sky1392','url("'+p.image+(p.image.startsWith('assets/')?'?v=1402':'')+'")');
  });
  root.classList.add('book1392');
  panels[0].before(bar);
  function show(id){
   const n=pageOf(id);
   if(n<0)return;
   memory.set(n,id);
   if(n===page)return;
   page=n;
   panels.forEach((el,j)=>{el.hidden=j!==n;el.inert=j!==n});
   select.selectedIndex=n;
   name.textContent=pages[n].title;
   counter.textContent=(n+1)+' / '+pages.length;
   prev.setAttribute('aria-label','Trang trước · '+pages[index(n-1)].title);
   next.setAttribute('aria-label','Trang sau · '+pages[index(n+1)].title);
  }
  function turn(n){
   const ids=pages[n].heroes;
   visit(memory.get(n)??ids.find(i=>globalThis.Q75?.unlocked(i))??ids[0]);
  }
  prev.onclick=()=>turn(index(page-1));
  next.onclick=()=>turn(index(page+1));
  select.onchange=()=>turn(select.selectedIndex);
  // Pan vertically as usual. A swipe across a card must not also assign that card.
  let start=null,blockUntil=0;
  root.addEventListener('touchstart',e=>{
   start=e.touches.length===1&&!bar.contains(e.target)?e.touches[0]:null;
   blockUntil=0;
  },{passive:true});
  root.addEventListener('touchcancel',()=>{start=null});
  root.addEventListener('touchend',e=>{
   const a=start,b=e.changedTouches[0];start=null;
   if(!a||!b||a.identifier!==b.identifier)return;
   const dx=b.clientX-a.clientX,dy=b.clientY-a.clientY;
   if(Math.abs(dx)<46||Math.abs(dx)<1.6*Math.abs(dy))return;
   if(e.cancelable)e.preventDefault();
   blockUntil=performance.now()+400;
   turn(index(page+(dx<0?1:-1)));
  },{passive:false});
  root.addEventListener('click',e=>{
   if(e.detail&&performance.now()<blockUntil){e.preventDefault();e.stopImmediatePropagation()}
  },true);
  return show;
 }
 return {pages,scale,mount};
})();

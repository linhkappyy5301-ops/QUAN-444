// One index for the three character menus. The positions here are not save IDs.
const QRooms1392=(()=>{
 'use strict';
 const pages=[
  {id:0,title:'Xuân Về',heroes:[0,1,2],image:'assets/xuan-ve.webp'},
  {id:7,title:'Xuân Về · An & U Nhi',heroes:[8],image:'assets/xuan-ve.webp'},
  {id:1,title:'Chợ Mù',heroes:[6,3],image:'assets/ban71/z2a.webp'},
  {id:5,title:'Phỉ Thúy',heroes:[7],image:'assets/ban71/z0a.webp'},
  {id:6,title:'Bến tàu',heroes:[9],image:'mx/stage/quay.webp'},
  {id:2,title:'Cống Ngầm',heroes:[4],image:'assets/film69/b3.webp'},
  {id:3,title:'Quận 222',heroes:[5],image:'assets/ghost/thuthiem.webp'}
 ];
 // UI only. Keep the child smaller but readable in the directory, even on a phone.
 const scale=i=>i===6 ? 110/172 : (globalThis.QTiLe999?.RATIO[i] ?? 1);

 // The standing plates include the brim, loose hair or a tall accessory.
 // Estimate the crown on the actual human cels; the whole cel always scales
 // uniformly. A 4% margin is typical of the approved original trio.
 const crownInset={
  'dung-hao':.057,'dung-long':.04,'dung-may':.04,'rap-deo-vai':.065,
  'dieu-ca-nguoc-gio':.032,'linh-hoa':.056,'linh-loi':.064,
  'ben-cang':.066,'lan-go-cua':.054,'xuan-ve':.046
 };
 // Fit the room as a group. Lend empty space from a narrower coat to the
 // wings before reducing the common scale. The name strips stay clickable.
 function fitTrio(wing){
  const mates=Array.from(wing.querySelectorAll('button.mate57'),button=>{
   const id=Number(button.id.split('-')[1]);
   return {id,button,img:button.querySelector('img')};
  });
  if(mates.length!==3)return;
  let room=null;
  function place(){
   if(!room?.width||!room.height||wing.hidden)return;
   const tag=parseFloat(getComputedStyle(wing).getPropertyValue('--tag1392'))||32;
   const compact=matchMedia('(orientation:portrait) and (max-height:690px), (orientation:landscape) and (max-height:540px)').matches;
   const unit=.94*(room.height-tag-(compact?2:8));
   if(unit<=0)return;
   const ratios=mates.map(({id})=>{
    const inset=crownInset[globalThis.Q16Skins?.current(id)]??.04;
    return scale(id)*.96/(1-inset);
   });
   const spans=mates.map(({img},j)=>ratios[j]*(img.naturalWidth/ img.naturalHeight||.5)/.98);
   const width=room.width-1;
   const minWidth=Math.min(width/3,Math.max(68,width*.25));
   const tracks=k=>spans.map(w=>Math.max(minWidth,w*k));
   const fits=k=>tracks(k).reduce((sum,w)=>sum+w,0)<=width;
   let k=unit;
   if(!fits(k)){
    let hi=k;k=0;
    for(let j=0;j<12;j++){const mid=(k+hi)/2;if(fits(mid))k=mid;else hi=mid}
   }
   wing.style.setProperty('--trioTracks',tracks(k).map(n=>'minmax('+n.toFixed(2)+'px,1fr)').join(' '));
   mates.forEach(({button},j)=>button.style.setProperty('--trioHeight',(ratios[j]*k).toFixed(2)+'px'));
  }
  const resize=new ResizeObserver(([e])=>{
   if(!wing.isConnected){resize.disconnect();return}
   room=e.contentRect;place();
  });
  resize.observe(wing);
  // Both the source plate and its alpha-trimmed URL can arrive after entry.
  wing.addEventListener('load',place,true);
 }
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
  if(prefix==='hall')fitTrio(panels[0]);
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

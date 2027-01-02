// Fit the current viewport, including installations opened from the home screen.
(()=>{
 'use strict';
 const D=document,G=globalThis,by=id=>D.getElementById(id),html=D.documentElement;
 const standalone=matchMedia('(display-mode: standalone)'),fullWindow=matchMedia('(display-mode: fullscreen)');
 const settings=by('settings57');
 function refit(){
  html.classList.remove('q97-focus');
  html.classList.toggle('q97-fill',!!(D.fullscreenElement||D.webkitFullscreenElement||navigator.standalone||standalone.matches||fullWindow.matches));
 }
 for(const event of ['fullscreenchange','webkitfullscreenchange'])D.addEventListener(event,refit);
 for(const media of [standalone,fullWindow])media.addEventListener?.('change',refit);
 G.addEventListener('pageshow',refit);
 const oldView=by('full57');
 if(oldView){oldView.hidden=true;oldView.disabled=true}
 refit();
 // Đo sau khi hộp thoại dựng xong. Không thăm dò trong vòng lặp chiến đấu.
 const panel=by('dialog'),island=by('life72');
 const children=n=>Array.from(n?.children||[]);
 const over=n=>n.clientHeight>0&&(n.scrollHeight>n.clientHeight+2||n.scrollWidth>n.clientWidth+3);
 let seq=0,frame=0;
 const cache=new WeakMap();
 function reset(root){
  const prev=cache.get(root);
  if(prev){
   for(const [n,display,priority,zoom] of prev.saved.values()){
    n.style.setProperty('display',display,priority);n.style.zoom=zoom;
   }
   prev.nav?.remove();
  }
  root.removeAttribute('data-fit791');
  const ctx={saved:new Map(),nav:null};
  cache.set(root,ctx);
  return ctx;
 }
 function remember(ctx,n){
  if(!ctx.saved.has(n))ctx.saved.set(n,[n,n.style.getPropertyValue('display'),n.style.getPropertyPriority('display'),n.style.zoom]);
 }
 function scale(root,ctx,list,min=.78){
  if(!over(root)||!list.length)return;
  for(const n of list)remember(ctx,n);
  for(let z=.96;over(root);z-=.045){
   for(const n of list)n.style.zoom=Math.max(min,z).toFixed(3);
   if(z<=min)break;
  }
 }
 // Giữ nguyên nút và sự kiện gốc khi chia trang.
 function pages(root,ctx,items,where,limit=Infinity,lead=null){
  if(!items.length||!where)return;
  const nav=ctx.nav=D.createElement('nav');
  nav.className='turn791';nav.setAttribute('aria-label','Đổi trang');
  const key='part791-'+(++seq);
  nav.innerHTML='<button type="button" id="'+key+'a" aria-label="Trang trước">‹ Trước</button><output aria-live="polite"></output><button type="button" id="'+key+'b" aria-label="Trang sau">Sau ›</button>';
  where.after(nav);
  const [back,status,next]=nav.children;
  const list=lead?[lead,...items]:items;
  for(const n of list)remember(ctx,n);
  function visible(n,v){
   const [, ,d,p]=ctx.saved.get(n);
   n.style.setProperty('display',v?d:'none',v?p:'important');
  }
  let index=0;
  const groups=lead?[[lead]]:[];
  for(const n of list)visible(n,false);
  let batch=[];
  for(const item of items){
   visible(item,true);
   if(batch.length&&(batch.length>=limit||over(root))){
    groups.push(batch);
    for(const n of batch)visible(n,false);
    batch=[];
   }
   batch.push(item);
  }
  if(batch.length)groups.push(batch);
  const saved=where.dataset.page791;
  function go(i){
   index=Math.max(0,Math.min(i,groups.length-1));where.dataset.page791=index;
   const set=new Set(groups[index]);
   for(const n of list)visible(n,set.has(n));
   status.textContent=(index+1)+' / '+groups.length;
   back.disabled=index===0;next.disabled=index===groups.length-1;
   root.scrollTop=root.scrollLeft=0;
   scale(root,ctx,groups[index],.73);
   if(over(root))scale(root,ctx,children(root).filter(n=>!n.matches('button,nav')), .7);
   root.toggleAttribute('data-fit791',!over(root));
  }
  back.onclick=()=>go(index-1);next.onclick=()=>go(index+1);
  if(groups.length===1)nav.remove();
  go(Number(saved)||0);
 }
 function fit(root){
  if(!root?.isConnected)return;
  if(!root.clientWidth||root.matches('[hidden],.hidden')){
   if(cache.has(root)){reset(root);cache.delete(root)}
   return;
  }
  const ctx=reset(root);
  // HQ owns a scrollable responsive layout; preserve actual 44px targets.
  if(root===panel&&root.querySelector(':scope>#room57,:scope>#jobsDesk444'))return;
  // The compact result owns its responsive layout and detail disclosure.
  // Do not paginate or shrink it a second time (old text was unreadable on phones).
  if((root===panel&&root.querySelector(':scope>.receipt444V8'))||root.closest('.report143'))return;
  // The dossier list already owns its scrolling layout. Shrinking the cards after a new
  // deal caused a conspicuous second reflow (and reset the user's scroll position).
  if(root===panel&&root.classList.contains('ldBoard')&&!root.classList.contains('aux60'))return;
  const elems=children(root).filter(n=>n.clientHeight&&!n.matches('script,style'));
  const direct=elems.filter(n=>!n.matches('button,h2,.dialogtag,.actions75,.turn791'));
  let host,limit=Infinity,items,where,lead;
  if(root===panel){
   const card=root.querySelector('.q4cardGrid');
   const open=root.querySelector('.album788[open] .samples788,.music57[open] .b4row,.file60[open]');
   if(open)host=open;
   else if(card){
    host=card;limit=innerHeight<550?Math.max(1,Math.floor(root.clientWidth/300)):Math.max(2,Math.floor(root.clientWidth/165));
    if(over(root))lead=root.querySelector(':scope>.q4intro');
   }else if(root.querySelectorAll(':scope>.ldClient').length>1){
    items=elems.filter(n=>n.matches('.ldClient'));where=items.at(-1);
   }else if(root.querySelectorAll(':scope>.q4dossier').length){
    items=direct.filter(n=>!n.matches('.q4intro,.album788'));where=items.at(-1);
   }else host=root.querySelector('.q4deckList,.cards,.n4list,.ldEquip:not(.pack60)');
  }else if(root.id==='hd78guide'){
   host=root.querySelector('.body78>:is(ol,dl)');
  }else if(root.matches('#shStores,#shMissions,.n4list,.summary75,.a5memList')){
   items=elems;where=root.matches('#shStores,#shMissions')?root:elems.at(-1);
  }
  if(host){
   items=children(host).filter(n=>!n.matches('summary')&&n.clientHeight);
   where=host;
  }
  if(over(root)){
   if(items?.length>1&&over(root)&&root.scrollHeight/root.clientHeight<1.17)scale(root,ctx,direct,.86);
   if(items?.length>1&&over(root))pages(root,ctx,items,where,limit,lead);
   else if(!ctx.nav&&over(root)){
    scale(root,ctx,direct,.79);
    if(over(root)&&direct.length>1&&!root.matches('#life72 .l72panel,#settings57')&&!root.querySelector('#room57')){
     pages(root,ctx,direct,direct.at(-1));
    }else if(over(root))scale(root,ctx,elems,.65);
   }
  }
  root.scrollTop=root.scrollLeft=0;
  root.toggleAttribute('data-fit791',!over(root));
 }
 function layout(){
  frame=0;
  const life=island.querySelector('.l72panel');
  if(island.open&&life)fit(life);
  const roots=D.querySelectorAll('dialog[open]:not(#life72,#missions82,#tree992,#forge16,#show16,#zoom16,#mission991,#do99,#do99Evidence,#q14rush,#tuong30,#book18,#drill140,#firstHunt1458),#shStores,#shMissions,#shTalk,#u4quest.open #u4more,#a5perk .a5memList,#a5tape .a5endcard');
  for(const el of roots)fit(el);
  if(panel.clientWidth){
   fit(panel.querySelector('.summary75'));fit(panel);
  }
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(layout)}
 const observer=new MutationObserver(changes=>{
  for(const c of changes){
   if(c.type==='attributes'){schedule();return}
   if([...c.addedNodes,...c.removedNodes].some(n=>n.nodeType===1&&!n.matches('.turn791,.keyHint59,#wire790,#bond790,#print789'))){schedule();return}
  }
 });
 const opts={childList:true,attributes:true,attributeFilter:['open']};
 for(const el of [panel,...D.querySelectorAll('dialog')])observer.observe(el,opts);
 new MutationObserver(records=>{
  for(const c of records)for(const n of c.addedNodes){
   if(n.nodeType!==1||!n.matches('dialog,#streetHub,#a5tape,#a5perk'))continue;
   observer.observe(n,opts);schedule();
  }
 }).observe(D.body,{childList:true});
 D.addEventListener('toggle',schedule,true);
 D.addEventListener('click',e=>{
  if(e.target.closest?.('#streetHub,#u4quest,#settings57,#a5perk,#guide59,#boardMore60,#a5tape'))schedule();
 },true);
 G.addEventListener('resize',schedule);
 G.visualViewport?.addEventListener('resize',schedule);
 D.fonts?.ready.then(schedule);schedule();
})();

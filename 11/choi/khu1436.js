// A region is only a view of the roster. Saves, bindings and keys always use the original id.
(()=>{
 'use strict';
 const G=globalThis,D=document,items=new WeakMap();
 const names=['Duy','Dũng','Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','BRINGHEAVENTOYOU','An & U Nhi','Giấc Mơ Có Thật'];
 let picker;
 // A separate in-game panel keeps the district list out of the portrait strip.
 // Walk the visible rows only. No character or outfit changes until selection.
 function browse(s,move){
  if(picker?.open)return;
  const d=D.createElement('dialog'),host=s.bar.closest('dialog');
  d.id='khu1436';d.setAttribute('aria-labelledby','tenKhu1436');
  d.innerHTML='<header><h2 id="tenKhu1436">Chọn khu</h2><button type="button" aria-label="Đóng" aria-keyshortcuts="Escape">'+G.Q82Glyph('close')+'</button></header><div class="khuList1436"></div>';
  const rows=s.sets.map((a,k)=>{
   const b=D.createElement('button'),ids=a.heroes.filter(i=>s.buttons[i]);
   b.type='button';b.dataset.khu1436=k;b.setAttribute('aria-pressed',String(k===s.at));
   b.setAttribute('aria-keyshortcuts',String(k+1));
   b.innerHTML='<b>'+a.name+'</b><small>'+ids.map(i=>names[i]).join(' · ')+'</small>'+G.Q82Glyph(k===s.at?'check':'next');
   const page=QRooms1392.pages.find(r=>r.title===a.name);
   if(page)b.style.setProperty('--canh','url("'+page.image+'")');
   d.lastElementChild.appendChild(b);
   return b;
  });
  function close(next){
   if(!d.open)return;
   d.close();d.remove();picker=null;
   host?.removeEventListener('close',dismiss);
   if(!s.bar.isConnected||host&&!host.open)return;
   if(next!=null&&next!==s.at)move(next,0);
   else s.menu.focus({preventScroll:true});
  }
  function dismiss(){close()}
  d.oncancel=e=>{e.preventDefault();dismiss()};
  d.onclick=e=>{
   const b=e.target.closest('button');
   if(b)close(b.hasAttribute('data-khu1436')?+b.dataset.khu1436:null);
   else if(e.target===d){
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()
   }
  };
  d.onclose=()=>{if(picker===d){d.remove();picker=null;host?.removeEventListener('close',dismiss)}};
  host?.addEventListener('close',dismiss);
  picker=d;D.body.appendChild(d);d.showModal();rows[s.at].focus({preventScroll:true});
 }
 function show(root,buttons,selected,preview){
  if(!root||!buttons.length||!G.Q75)return;
  let s=items.get(root);
  if(!s){
   const sets=G.Q75.regions.filter(a=>a.heroes.some(i=>buttons[i]));
   if(sets.length<2)return;
   const bar=D.createElement('div');bar.className='vung1436';
   bar.innerHTML='<button type="button" class="chon1436" aria-haspopup="dialog" aria-keyshortcuts="Enter Space"><span></span></button>'+
    '<button type="button" aria-label="Khu trước" aria-keyshortcuts="PageUp">‹</button><button type="button" aria-label="Khu sau" aria-keyshortcuts="PageDown">›</button>';
   const menu=bar.firstElementChild;
   s={sets,bar,menu,buttons,at:0};
   function move(n,focus){
    const k=(n+sets.length)%sets.length;
    if(k===s.at)return;
    const list=sets[k].heroes.filter(i=>s.buttons[i]);
    if(s.preview)s.preview(list.find(i=>G.Q75.unlocked(i))??list[0]);
    else display(s,k);
    // Missions re-render their content on a change. Restore the same control.
    const next=bar.isConnected?bar:D.getElementById('missions82')?.querySelector('.vung1436');
    const target=next?.children[focus];
    (target?.offsetWidth?target:next?.firstElementChild)?.focus({preventScroll:true});
   }
   menu.onclick=()=>browse(s,move);
   bar.children[1].onclick=()=>move(s.at-1,1);bar.children[2].onclick=()=>move(s.at+1,2);
   root.prepend(bar);items.set(root,s);root.classList.add('ds1436');
   buttons.forEach((b,i)=>{if(b){b.classList.add('nguoi1436');b.dataset.nv1436=i}});
  }
  s.preview=preview;
  display(s,Math.max(0,s.sets.findIndex(a=>a.heroes.includes(selected))));
 }
 function display(s,index){
  s.at=index;
  const {name,heroes:ids}=s.sets[index];
  s.menu.firstElementChild.textContent=name;
  s.menu.setAttribute('aria-label','Chọn khu · '+name);
  s.buttons.forEach((b,i)=>{if(!b)return;b.hidden=!ids.includes(i);b.style.order=ids.indexOf(i)+1});
  s.bar.parentNode.dataset.so1436=ids.filter(i=>s.buttons[i]).length;
 }
 addEventListener('keydown',e=>{
  if(picker?.open){
   e.stopImmediatePropagation();
   if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return;
   e.preventDefault();
   const active=D.activeElement,rows=[...picker.querySelectorAll('[data-khu1436]')];
   const i=rows.indexOf(active),n=rows.length;
   if(e.key==='Escape'){if(!e.repeat)picker.querySelector('header button').click()}
   else if(e.key==='Enter'||e.key===' '){if(!e.repeat&&picker.contains(active))active.click()}
   else if(/^[1-6]$/.test(e.key)){if(!e.repeat)rows[+e.key-1]?.click()}
   else if(e.key==='Home'||e.key==='End')rows[e.key==='Home'?0:n-1].focus();
   else if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','PageUp','PageDown'].includes(e.key)){
    const vertical=e.key==='ArrowUp'||e.key==='ArrowDown';
    const stride=vertical&&rows[0].offsetTop===rows[1].offsetTop?2:1;
    const direction=['ArrowLeft','ArrowUp','PageUp'].includes(e.key)?-1:1;
    rows[i<0?(direction<0?n-1:0):(i+direction*stride+n)%n].focus()
   }
   return
  }
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(G.QThu1436?.key(e))return;
  if(e.target.closest?.('.hoc1436 select')){e.stopImmediatePropagation();return}
  if(e.target.closest?.('.vung1436')&&['Enter',' '].includes(e.key)){
   e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)e.target.closest('button')?.click();return
  }
  if(!['PageUp','PageDown'].includes(e.key))return;
  const open=D.activeElement?.closest('dialog[open]')||[...D.querySelectorAll('dialog[open]')].at(-1);
  const b=(open||D.getElementById('tap59bar'))?.querySelector('.vung1436 button[aria-keyshortcuts="'+e.key+'"]');
  if(b?.parentElement.offsetWidth){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)b.click()}
 },true);
 G.QKhu1436={show};
})();

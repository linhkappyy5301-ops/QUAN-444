// A region is only a view of the roster. Saves, bindings and keys always use the original id.
(()=>{
 'use strict';
 const G=globalThis,items=new WeakMap();
 function show(root,buttons,selected,preview){
  if(!root||!buttons.length||!G.Q75)return;
  let s=items.get(root);
  if(!s){
   const sets=G.Q75.regions.filter(a=>a.heroes.some(i=>buttons[i]));
   if(sets.length<2)return;
   const bar=document.createElement('div');bar.className='vung1436';
   bar.innerHTML='<select aria-label="Chọn khu">'+sets.map((a,i)=>'<option value="'+i+'">'+a.name+'</option>').join('')+'</select>'+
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
    const next=document.getElementById('missions82')?.querySelector('.vung1436');
    (bar.isConnected?bar:next)?.children[focus]?.focus({preventScroll:true});
   }
   menu.onchange=()=>move(+menu.value,0);
   bar.children[1].onclick=()=>move(s.at-1,1);bar.children[2].onclick=()=>move(s.at+1,2);
   root.prepend(bar);items.set(root,s);root.classList.add('ds1436');
   buttons.forEach((b,i)=>{if(b){b.classList.add('nguoi1436');b.dataset.nv1436=i}});
  }
  s.preview=preview;
  display(s,Math.max(0,s.sets.findIndex(a=>a.heroes.includes(selected))));
 }
 function display(s,index){
  s.at=index;s.menu.value=String(index);
  const ids=s.sets[index].heroes;
  s.buttons.forEach((b,i)=>{if(!b)return;b.hidden=!ids.includes(i);b.style.order=ids.indexOf(i)+1});
  s.bar.parentNode.dataset.so1436=ids.filter(i=>s.buttons[i]).length;
 }
 // Native select behaviour must win against the game's global key bindings.
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(G.QThu1436?.key(e))return;
  if(e.target.closest?.('.hoc1436 select')){e.stopImmediatePropagation();return}
  if(e.target.closest?.('.vung1436 select')){e.stopImmediatePropagation();return}
  if(!['PageUp','PageDown'].includes(e.key))return;
  const open=document.activeElement?.closest('dialog[open]')||[...document.querySelectorAll('dialog[open]')].at(-1);
  const b=(open||document.getElementById('tap59bar'))?.querySelector('.vung1436 button[aria-keyshortcuts="'+e.key+'"]');
  if(b?.offsetWidth){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)b.click()}
 },true);
 G.QKhu1436={show};
})();

// The three close-ups come from the story reel. Decode off the critical path.
// Native dialogs, title controls and the old rain layer keep their own events.
(()=>{
 'use strict';
 // The public link never contains the player's URL, query or profile.
 function sharing(title){
  const full=title.querySelector('#full57');
  if(!full||title.querySelector('#share98'))return;
  const url='https://linhkappyy5301-ops.github.io/QUAN-444/98/';
  const link=document.createElement('a'),status=document.createElement('span');
  link.id='share98';link.href=url;link.title='Chia sẻ Quận 444';
  link.setAttribute('role','button');
  link.setAttribute('aria-label','Chia sẻ Quận 444');
  link.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="6" cy="12" r="3"/><path d="M8.6 10.5 15.4 6.5M8.6 13.5 15.4 17.5"/></svg><span>Chia sẻ</span>';
  status.id='shareStatus98';status.setAttribute('role','status');
  full.before(link);title.append(status);
  let busy=false,timer;
  function manual(){
   const dialog=document.createElement('dialog');
   dialog.id='shareCopy98';dialog.className='tk77';
   dialog.setAttribute('aria-label','Chia sẻ Quận 444');
   dialog.innerHTML='<h2>Chia sẻ Quận 444</h2><label>Chọn và sao chép liên kết này<textarea readonly rows="3" autofocus></textarea></label><form method="dialog" class="tk77row"><button class="tk77go">Đóng</button></form>';
   const field=dialog.querySelector('textarea');
   field.value=url;field.onclick=()=>field.select();
   dialog.addEventListener('close',()=>dialog.remove(),{once:true});
   document.body.append(dialog);dialog.showModal();field.select();
  }
  link.addEventListener('click',async e=>{
   e.preventDefault();
   if(busy||document.querySelector('dialog[open]'))return;
   busy=true;clearTimeout(timer);status.textContent='';
   try{
    if(navigator.share){
     try{await navigator.share({title:'QUẬN 444',url});return}
     catch(error){if(error.name==='AbortError')return}
    }
    try{
     await navigator.clipboard.writeText(url);
     status.textContent='Đã sao chép liên kết';
     timer=setTimeout(()=>{status.textContent=''},2400);
    }catch{
     if(link.getClientRects().length&&!document.querySelector('dialog[open]'))manual();
    }
   }finally{busy=false}
  });
 }
 function mount(){
  const title=document.getElementById('titleScreen');
  if(!title)return;
  sharing(title);
  if(title.querySelector('.cast98')||navigator.connection?.saveData||
    matchMedia('(forced-colors: active)').matches)return;
  const atlas=new Image();
  atlas.decoding='async';
  atlas.fetchPriority='low';
  atlas.onload=()=>{
   const strip=document.createElement('div');
   strip.className='cast98';
   strip.setAttribute('aria-hidden','true');
   for(let i=0;i<3;i++)strip.append(document.createElement('i'));
   title.prepend(strip);
   document.body.classList.add('ink98');
  };
  atlas.src='assets/film69/eyes.webp';
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
 else mount();
})();

// Quận 444 · Xưởng Sắt. One workbench for the party, using the existing
// room selection, save transaction, costs and skill trees. No new save keys.
(()=>{
 'use strict';
 const G=globalThis,D=document,by=id=>D.getElementById(id);
 if(G.Q16Forge||!G.Q78Phong||!G.Q999||!G.QTree992)return;
 const room=G.Q78Phong,skill=G.Q999,team=G.Q75;
 const names=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','BRINGHEAVENTOYOU','An & U Nhi','Giấc Mơ Có Thật'];
 const icon=d=>'<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="'+d+'"/></svg>';
 const lock=icon('M6 13H9V8A7 7 0 0 1 23 8V13H26V28L6 29ZM12 13H20V8A4 4 0 0 0 12 8ZM14 18V24H18V18Z');
 const shell=D.createElement('dialog');
 shell.id='forge16';shell.setAttribute('aria-labelledby','forgeTitle16');
 shell.innerHTML=`
  <header><button type="button" id="back16" aria-keyshortcuts="Escape">${icon('M14 4L16 8L8 14L30 13L29 18H9L16 24L13 28L1 16Z')}Về đảo</button>
   <h2 id="forgeTitle16">Xưởng Sắt</h2>
   <div class="cash16">${icon('M3 11L14 4L28 10L21 17L9 18ZM3 14L10 20L21 19L28 13V18L21 23L10 24L3 19ZM3 21L10 26L21 25L28 20V24L21 29L10 30L3 26Z')}<b></b>
   ${icon('M10 2H22V6H10ZM11 7H21V10L25 13V27L21 30H10L7 27V13L11 10ZM11 15V24L14 26H18L21 24V15L17 18L15 16Z')}<span></span></div>
  </header>
  <div class="dock16">
   <section class="fire16"><div class="breath16"></div>
    <div class="embers16">${Array.from({length:12},(_,k)=>'<i style="--x:'+(33+((k*17)%38))+'%;--t:-'+(k*.47)+'s;--dx:'+((k*27)%59-30)+'px"></i>').join('')}</div>
    <img alt="" draggable="false"><canvas width="480" height="620" hidden aria-hidden="true"></canvas>
    <div class="smith17">
     <p id="advice17" aria-live="polite" aria-atomic="true"></p>
     <button type="button" id="ask17" aria-controls="advice17"><span>Hỏi Ba Kìm</span></button>
    </div>
   </section>
   <section class="slip16" aria-live="polite" aria-atomic="true">
    <div class="tag16"><h3></h3><strong></strong></div>
    <div class="billet16"></div>
    <button type="button" id="strike16"><span></span><small></small></button>
    <div class="ways16">
     <button type="button" data-path="skills" aria-haspopup="dialog">Nâng chiêu<small></small></button>
     <button type="button" data-path="tree" aria-haspopup="dialog">Nhánh luyện<small></small></button>
     <button type="button" data-path="book" aria-haspopup="dialog">Kho chiêu<small>Đổi bộ</small></button>
    </div>
    <p role="status"></p>
   </section>
  </div>
  <nav aria-label="Chọn người để rèn">${names.map((n,i)=>'<button type="button" data-i="'+i+'" aria-keyshortcuts="'+((i+1)%10)+'"><img alt="" draggable="false"><b>'+['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'][i]+'</b>'+lock+'</button>').join('')}</nav>`;
 D.body.append(shell);
 const q=s=>shell.querySelector(s),buttons=[...shell.querySelectorAll('[data-i]')];
 const stamp=q('#strike16'),figure=q('.fire16 img'),note=q('[role=status]');
 const advice=q('#advice17'),ask=q('#ask17');
 const tips=[
  'Mỗi người rèn lần đầu, cả đội thêm 3% máu!',
  'Nâng chiêu coi kỹ ô. Gõ lộn bác hổng đền à!',
  'Coi giá rồi hãy gõ lần hai nghen!',
  'Nhánh luyện có năm tầng. Leo từ từ, coi chừng hụt!'
 ];
 let nextTip=0;
 const focus=b=>b?.focus({preventScroll:true});
 const cost=(money,gems)=>[money>0&&G.QTien999.balance(money),gems>0&&gems+' tiêu bản'].filter(Boolean).join(' · ');
 let who=0,watch,confirmLevel=null;
 // Reuse the outfit already resolved by the room, including late-loading atlases.
 function stand(){
  watch?.disconnect();
  const canvas=q('.fire16 canvas'),skins=G.Q16Skins,id=skins?.current(who),i=who;
  q('.fire16').style.setProperty('--stand16',G.QTiLe999?.RATIO[who]??1);
  canvas.hidden=true;figure.hidden=false;
  if(skins&&id!=='original'&&team.unlocked(i)){
   const dress=()=>{
    if(!shell.open||who!==i||id!==skins.current(i))return false;
    const ready=skins.preview(canvas,id);
    canvas.hidden=!ready;figure.hidden=!!ready;
    return ready;
   };
   if(!dress())skins.ready.then(dress);
  }
  const im=by('talk57-'+who)?.querySelector('img');
  const sync=()=>{figure.src=im?.src||room.art(who)};
  sync();
  if(im){watch=new MutationObserver(sync);watch.observe(im,{attributes:true,attributeFilter:['src']})}
 }
 function display(message='',result=''){
  const i=who,locked=!team.unlocked(i),price=ldForgePrice(i),lv=price.level,max=lv>=room.MAX;
  const missing=cost(price.coins-LD.coins,price.crystals-LD.crystals);
  let link=q('.link23');
  if(!link){link=D.createElement('small');link.className='link23';q('[role=status]').after(link)}
  link.textContent='Cả đội +'+(3*skill.links())+'% máu'+(skill.links()<chars.length?' · Rèn người mới +3%':' · Đủ đội');
  q('.cash16 b').textContent=G.QTien999.balance(LD.coins);
  q('.cash16 span').textContent=LD.crystals+' tiêu bản';
  shell.classList.toggle('locked16',locked);
  q('.tag16 h3').textContent=names[i];
  shell.dataset.result=result;
  q('.tag16 strong').textContent=locked?'Chưa mở':(result==='saved'?'Đã lên cấp ':'Cấp rèn ')+lv+'/'+room.MAX;
  const bill=q('.billet16');
  stamp.disabled=locked||max||!!missing;
  q('.ways16').hidden=stamp.hidden=locked;
  if(locked){
   bill.textContent=team.condition(i);
   note.textContent=team.progress(i);
   return;
  }
  const row=(label,f)=>'<div><span>'+label+'</span><b>'+f(i,lv)+'</b>'+(max?'':'<i>→</i><strong>'+f(i,lv+1)+'</strong>')+'</div>';
  bill.innerHTML=row('Máu',skill.hpAt)+row('Công',skill.atkAt);
  if(stamp.disabled)confirmLevel=null;
  // Keep the actual hit target stable through both taps, including taps on the price.
  stamp.dataset.confirm=String(confirmLevel===lv);
  const label=max?'Đã rèn tối đa':confirmLevel===lv?'Xác nhận '+lv+' → '+(lv+1):
   result==='error'?'Thử lại':lv?'Nâng tiếp lên '+(lv+1):'Nâng chỉ số';
  stamp.querySelector('span').textContent=label;
  stamp.querySelector('small').textContent=max?'':cost(price.coins,price.crystals);
  q('[data-path=skills] small').textContent='Ô 1 · '+skill.level(i,0)+'/5'+(G.Q82.hasSecond(i)?'   Ô 2 · '+skill.level(i,1)+'/5':'   Ô 2 khóa');
  q('[data-path=tree] small').textContent=room.level(i)+'/5 tầng';
  note.textContent=message||(!max&&missing?'Thiếu '+missing:confirmLevel!==null?'Rèn '+names[i]+' từ cấp '+lv+' lên '+(lv+1)+'?':G.Q30Gon?.on?'':'Rèn và luyện chiêu không tốn lượt.');
  if(result==='saved'&&!max&&missing)stamp.querySelector('small').textContent='Thiếu '+missing;
 }
 function choose(i){
  advice.textContent='';
  who=i;confirmLevel=null;room.select(i);
  buttons.forEach((b,k)=>{
   const owned=team.unlocked(k);
   b.setAttribute('aria-pressed',String(i===k));
   b.setAttribute('aria-label',names[k]+(owned?'':' · Chưa mở'));
   b.classList.toggle('shut16',!owned);
  });
  stand();display();
 }
 function strike(){
  const lv=ldForgePrice(who).level;
  if(stamp.disabled||mode!=='hq')return;
  if(room.selected!==who)room.select(who);
  if(confirmLevel!==lv){confirmLevel=lv;display();focus(stamp);return}
  confirmLevel=null;
  // The HQ button behind showModal() is inert. Commit the quoted level directly.
  const price=ldForgePrice(who);
  if(LD.coins<price.coins||LD.crystals<price.crystals){display();return}
  if(!room.upgrade(who,lv)){display('Chưa rèn được. '+ldSaveNotice11(),'error');return}
  display('Đã rèn '+lv+' → '+LD.upgrades[who]+'/5 · −'+G.QTien999.balance(price.coins)+' · −'+price.crystals+' tiêu bản'+(G.Q25Volatile?' · Lưu tạm':''),'saved');
  shell.classList.remove('hit16');void shell.offsetWidth;shell.classList.add('hit16');
  if(stamp.disabled)focus(q('[data-path=skills]'));
 }
 function show(i,at){
  if(mode!=='hq'||D.querySelector('dialog[open]'))return;
  shell.classList.toggle('still16',!!G.Q4J?.state?.reduce);
  shell.classList.remove('hit16');
  buttons.forEach((b,k)=>{b.querySelector('img').src=portraitURL72(k)});
  shell.showModal();choose(i);focus(at||buttons[i]);
 }
 function leave(){
  confirmLevel=null;watch?.disconnect();shell.close();
 }
 // The native tree intentionally disallows stacked dialogs. Restore the
 // selected hunter only if the player did not leave for the recording studio.
 function train(tab){
  if(!team.unlocked(who))return;
  const tree=by('tree992'),back=q('[data-path="'+tab+'"]');
  leave();
  if(!room.train()){show(who,back);return}
  tree.addEventListener('close',()=>show(who,back),{once:true});
  queueMicrotask(()=>{
   const btn=tree.querySelector('[data-tab="'+tab+'"]');
   if(tree.open&&btn){btn.click();focus(btn)}
  });
 }
 function open(i=mode==='hq'?room.selected:team.main,page=''){
  if(shell.open||by('tree992')?.open)return false;
  if(by('life72')?.open)by('life72').querySelector('[data-life=hq]')?.click();
  else if(mode!=='hq'||!by('train78btn'))ldHQ();
  // Wait for the HQ observer to bind the actual purchase and training handlers.
  queueMicrotask(()=>{
   if(!by('train78btn'))return;
   show(i);
   if(shell.open&&page==='tree')train(page);
   else if(shell.open&&page==='stats'&&!stamp.disabled)focus(stamp);
  });
  return true;
 }
 function exit(){
  leave();by('hqHome')?.click();
  by('life72')?.querySelector('.pier72[data-life=forge]')?.focus({preventScroll:true});
 }
 shell.addEventListener('cancel',e=>{e.preventDefault();exit()});
 shell.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  if(b.id==='back16')exit();
  else if(b===ask){advice.textContent=tips[nextTip];nextTip=(nextTip+1)%tips.length}
  else if(b.dataset.i!==undefined)choose(+b.dataset.i);
  else if(b.dataset.path==='book')G.Q18Book.open(who);
  else if(b.dataset.path)train(b.dataset.path);
  // A fast second click is a valid confirmation. Further clicks from
  // that same sequence must not arm another purchase.
  else if(b===stamp&&(e.detail<2||confirmLevel!==null))strike();
 });
 // Only actions cancel a quote. A blur or a scroll between taps cannot re-arm it.
 shell.addEventListener('click',e=>{
  if(confirmLevel!==null&&e.target.closest('button')&&!stamp.contains(e.target)){
   confirmLevel=null;display()
  }
 },true);
 function key(e){
  if(!shell.open)return false;
  e.stopImmediatePropagation();
  const k=e.key,t=D.activeElement;
  if(e.altKey||e.metaKey||e.ctrlKey||k==='Tab')return true;
  e.preventDefault();
  if(k==='Escape'){if(!e.repeat){if(confirmLevel!==null){confirmLevel=null;display()}else exit()}}
  else if(k==='Enter'||k===' '){if(!e.repeat&&shell.contains(t)&&t.matches('button'))t.click()}
  else if(/^[0-9]$/.test(k)||k==='ArrowLeft'||k==='ArrowRight'){
   const i=/^\d$/.test(k)?(+k+9)%10:(who+(k==='ArrowLeft'?names.length-1:1))%names.length;
   choose(i);focus(buttons[i]);
  }else if(k==='ArrowUp'||k==='ArrowDown'){
   const list=[q('#back16'),ask,stamp,q('[data-path=skills]'),q('[data-path=tree]'),q('[data-path=book]'),buttons[who]].filter(b=>b.offsetWidth&&!b.disabled);
   focus(list[(list.indexOf(t)+(k==='ArrowUp'?-1:1)+list.length)%list.length]);
  }
  return true;
 }
 G.Q16Forge=Object.freeze({open,key});
})();

/* Quận 444 · Đi cùng người chơi từ đảo xuống sân, rồi về chọn việc.
 * The training room owns combat and the one-time reward. Only the lesson
 * checkpoint and the chosen task ID belong to this UI.
 */
(()=>{
 'use strict';
 const G=globalThis,D=document,$=id=>D.getElementById(id),isle=$('life72'),life=G.Q72Life;
 if(!life||!isle||!G.Q78Tour)return;
 const data=G.Q98Save.local,key='qt444-la-ban991',pinKey='qt444-uu-tien991';
 const get=k=>{try{return data.getItem(k)||''}catch{return ''}};
 const put=(k,v)=>{try{data.setItem(k,v)}catch{}};
 const people=['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol'];
 const icon='<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="16" cy="16" r="12"/><path d="M16 1v5m0 20v5M1 16h5m20 0h5"/><path fill="#ffb072" d="m22 9-4 9-8 5 4-9z"/><circle cx="16" cy="16" r="1.6" fill="#172022"/></svg>';
 const popup=D.createElement('dialog');
 popup.id='mission991';popup.setAttribute('aria-labelledby','missionTitle991');D.body.appendChild(popup);
 const safe=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 let phase=get(key),pinned=get(pinKey),mode991='intro',current=null,timer=0;
 function checkpoint(v){phase=v;put(key,v)}
 function skip(){checkpoint('done');mode991='intro'}
 function list(){
  const result=[...(G.QPlan991?.list()||[])],mine=G.QDan144?.task?.();
  // An explorer sees the next place to unlock first; the story waits below.
  if(mine){const at=result.findIndex(o=>o.id==='story');if(at>=0)result.push(...result.splice(at,1));result.unshift(mine)}
  if(!result.length)result.push({id:'go',title:'Săn dị thể',advice:'Mở bảng và chọn một kèo săn.',progress:'Đảo 444',action:'mission',cta:'Nhận kèo'});
  if(pinned&&!result.some(o=>o.id===pinned)){pinned='';put(pinKey,'')}
  return result;
 }
 function chosenTask(){const jobs=list();return jobs.find(o=>o.id===pinned)||jobs[0]}
 function showCard(root){
  const card=root.querySelector('.case86');if(!card)return;
  const task=chosenTask(),state=life.read();
  if(G.QUI143?.card(card,task,state,pinned,()=>showTasks(root),()=>{current=root;goTo(task)}))return;
  const stamps=state.paid23?'Đã nhận công':state.clues>=4?'Đủ 4 dấu':state.clues+'/4 dấu tuần';
  card.tabIndex=0;card.setAttribute('role','button');card.title='Xem nhiệm vụ, dấu tuần và phần thưởng';
  card.setAttribute('aria-label','Nhiệm vụ hiện tại · '+task.title+' · '+task.progress+' · '+stamps);
  card.classList.add('now991');
  card.innerHTML='<div class="task991"><small>'+safe(task.tag||'Nhiệm vụ hiện tại')+(pinned?' · Đã ghim':'')+'</small><b>'+safe(task.title)+'</b></div>'+
   '<div class="count86"><strong>'+stamps+'</strong><div aria-hidden="true">'+[1,2,3,4].map(i=>'<i class="'+(i<=state.clues?'lit':'')+'"></i>').join('')+'</div></div>'+
   '<p><span>'+safe(task.progress)+'</span>　'+safe(task.cta)+'  ›</p>';
  card.onclick=()=>{if(!$('tour788'))showTasks(root)};
  card.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();card.click()}};
 }
 function leavePopup(){if(popup.open)popup.close();if(current?.isConnected)showCard(current)}
 popup.oncancel=()=>{if(current?.isConnected)showCard(current)};
 function goTo(t){
  leavePopup();
  if(t.action?.startsWith('kham:')){G.QDan144.run(t.action.slice(5));return}
  if(G.QPlan991.follow?.(t))return;
  if(!current?.isConnected)return;
  const act=t.action,nav=cmd=>current.querySelector('[data-life="'+cmd+'"]');
  if(['skills','prizes','day','week','hunt'].includes(act)){
   nav('exit')?.click();
   const book=$('missions82');
   const restore=()=>{if(mode==='menu'&&!D.querySelector('dialog[open]'))life.open(true)};
   if(G.Q82.open(act,t.hero??G.Q75.main))book?.addEventListener('close',()=>requestAnimationFrame(restore),{once:true});
   else restore();
   return;
  }
  if(act==='team'){nav('hq')?.click();$('hqMissions')?.click();return}
  (nav(act)||nav('goals'))?.click();
 }
 function showTasks(root,select='',page='focus'){
  if(!root?.isConnected||!isle.open)return;
  current=root;
  const state=life.read(),jobs=list(),task=jobs.find(o=>o.id===(select||pinned))||jobs[0],hard=G.QHard991.enabled;
  const btn=(id,text,cls='')=>'<button type="button" data-focus="'+id+'" class="'+cls+'">'+safe(text)+'</button>';
  const cl=Math.min(4,state.clues);
  const banner='<header><div><small>'+(state.slot%2?'Buổi tối · Còn 1 lượt':'Buổi sáng · Còn 2 lượt')+'</small><h2 id="missionTitle991">'+(page==='list'?'Chọn mục tiêu':page==='stats'?'Thưởng tuần '+state.week:'Nhiệm vụ hiện tại')+'</h2></div>'+btn('back','×','quit991')+'</header>';
  let html='';
  if(page==='list'){
   html='<section class="tasks991">'+jobs.map((o,i)=>'<button data-focus="pick'+i+'"><b>'+safe(o.title)+'</b><span>'+safe(o.progress)+' ›</span></button>').join('')+'</section>'+btn('return','Trở lại');
  }else if(page==='stats'){
   html='<h3>'+cl+'/4 dấu tuần</h3><p>Thắng kèo săn được 1 dấu. Đủ 4 dấu, chọn tiền hoặc tiêu bản. Kèo sau tăng 10% sát thương.</p>'+
    '<h3>Vào phố</h3><p>Ghé Cô Tư giao cơm, Bến Hàm Cá săn ảnh hoặc Hẻm cơ khí đào đá. Dạo phố không tốn lượt săn.</p>'+
    ''+btn('return','Về nhiệm vụ','go991');
  }else{
   html='<article><small>'+safe(task.progress)+(task.hero!=null?'   /   '+safe(people[task.hero]):'')+'</small><h3>'+safe(task.title)+'</h3><p>'+safe(task.advice)+'</p></article>'+
     '<div class="pair991">'+btn('go',task.cta+'  ›','go991')+btn('pin',task.id===pinned?'Bỏ ghim':'Ghim mục tiêu')+'</div>'+
     '<div class="pair991">'+btn('list','Mục tiêu khác')+btn('stats','Thưởng tuần · '+cl+'/4 dấu')+'</div>'+
     '<footer>'+btn('hard',(hard?'Thử thách Huyền Thoại':'Tiêu chuẩn')+' ⇄')+'<span>'+(hard?'Ba đòn liên tiếp phá giáp. Lướt đúng nhịp rồi phản đòn trong 2 giây.':'Chạm để chuyển sang Thử thách Huyền Thoại. Sân tập luôn giữ sức mạnh gốc.')+'</span></footer>';
  }
  popup.innerHTML=banner+html;
  popup.querySelector('[data-focus=back]').setAttribute('aria-label','Đóng nhiệm vụ');
  popup.onclick=e=>{
   const a=e.target.closest('[data-focus]')?.dataset.focus;if(!a)return;
   if(a==='back')return leavePopup();
   if(a==='go')return goTo(task);
   if(a==='hard'){G.QHard991.set(!hard);showTasks(root,task.id);return}
   if(a==='pin'){pinned=pinned===task.id?'':task.id;put(pinKey,pinned);showCard(root);showTasks(root);return}
   if(a.startsWith('pick')){showTasks(root,jobs[Number(a.slice(4))].id);return}
   showTasks(root,task.id,a);
  };
  if(!popup.open)popup.showModal();
  popup.scrollTop=0;
  (popup.querySelector('.go991')||popup.querySelector('.tasks991 button')||popup.querySelector('button')).focus({preventScroll:true});
 }
 function startPractice(root){
  checkpoint('practice');
  root.querySelector('[data-life=exit]')?.click();
  if(!G.Q80Training?.replay()){checkpoint('after');life.open(true)}
 }
 function steps(root){
  const at=selector=>root.querySelector(selector);
  if(mode991==='intro')return [{target:at('.mission72'),tag:'Bản đồ Đảo 444',title:'Tập cùng Duy',
   body:'Tập đi, đánh và tung chiêu. Không tốn lượt.'+(LD.training80==='done'?'':' Lần đầu tập xong được <b>2 tiêu bản</b>.'),
   action:'Vào sân tập',run:()=>startPractice(root)}];
  const state=life.read(),night=state.slot%2,task=chosenTask(),cl=Math.min(4,state.clues);
  return [
   {target:at('#clock25'),tag:'Đích đến · 28 ngày',title:'Hạ Mắt Xanh',
    body:'Qua từng chương để thoát trước khi nó nuốt cả đội. Mở <b>Lối về</b> để xem bước kế.'},
   {target:at('.shift72'),tag:'Lịch mỗi ngày',title:night?'Còn 1 lượt tối':'2 lượt mỗi ngày',
    body:'Mỗi buổi chọn kèo săn; ghé phố để khám phá.'+(G.Q75.unlocked(2)?'':' Thắng 2 kèo Săn quái, Linh tự vào đội.')},
   {target:at('[data-life=street99]'),tag:'Vào phố miễn lượt',title:'Xây phố',
    body:'Chọn <b>Xây phố</b>. Khu bảo hộ giúp dân đánh phụ. Dựng Chốt gác để thuê người.'},
   {target:at('.case86'),tag:'Theo dõi tiến độ',title:'Việc tiếp theo',
    body:'<b>'+safe(task.title)+'</b> · '+safe(task.progress)+'. Chạm để xem việc cần làm.',
    action:'Xem nhiệm vụ',run:()=>{skip();showTasks(root)}}
  ];
 }
 function mount(root){
  if(!root||root.querySelector('#compass991'))return;
  const button=D.createElement('button');
  button.id='compass991';button.className='help788';button.type='button';button.innerHTML=icon;
  button.title='Tập lại và xem hướng dẫn';button.setAttribute('aria-label','La bàn · Tập lại và xem hướng dẫn');
  button.onclick=()=>{mode991='intro';const how=root.querySelector('[data-life=guide92]');if(how&&G.QThu1436)how.click();else G.Q78Tour.start()};
  root.querySelector('.shift72')?.before(button);
  showCard(root);
  G.QDan144?.hint(root);
  const v=life.read();
  if(!phase&&(LD.completed||v.slot||v.week>1||LD.training80==='done'||LD.training80==='skipped'))skip();
  // The compass is an explicit option. Resume only a lesson already in progress.
  if(!phase||phase==='done')return;
  clearTimeout(timer);
  const begin=()=>{
   if(!isle.open||!root.isConnected||phase==='done')return;
   if(root.classList.contains('landing93')){timer=setTimeout(begin,170);return}
   if(phase==='practice'&&LD.training80==='skipped'){skip();return}
   mode991=phase==='after'||phase==='practice'&&LD.training80==='done'?'after':'intro';
   checkpoint(mode991);
   G.Q78Tour.start();
  };
  begin();
 }
 // The island walkthrough is separate from the training button beside it.
 function walk(){mode991='after';G.Q78Tour.start()}
 const home=()=>isle.open&&isle.querySelector('.home86');
 function go(t){const root=home();if(root){current=root;goTo(t)}}
 function refresh(){const root=home();if(root){showCard(root);G.QDan144?.hint(root)}}
 G.QCompass991=Object.freeze({mount,steps,skip,walk,go,refresh});
 if(isle.open)mount(isle.querySelector('.home86'));
})();

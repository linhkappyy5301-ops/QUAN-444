// Hướng dẫn tại chỗ trên Đảo 444. Dùng chính điểm đến và lịch đang chơi.
(()=>{
 'use strict';
 const doc=document,dlg=doc.getElementById('life72'),G=globalThis;
 if(!dlg||!G.Q72Life)return;
 // Chỉ mở khi người chơi chạm la bàn.
 let active=null,frame=0;
 const novice=()=>Number(LD?.completed||0)===0;
 const compass='<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M16 1v5m0 20v5M1 16h5m20 0h5M10 23l4-9 9-5-5 9Z"/><path d="m14 14 4 4"/></svg>';
 const pad=n=>String(n).padStart(2,'0');
 const icon=(d)=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
 const prev=icon('M19 12H5m6-6-6 6 6 6'),next=icon('M5 12h14m-6-6 6 6-6 6');
 function itinerary(root){
  const {clues,slot,week}=G.Q72Life.read();
  const stakes=[
   'Có <b>2 manh mối</b> thì giữ được quán cơm. Đủ <b>4</b> thì cứu cả hẻm.',
   'Có <b>2 manh mối</b> thì cứu được một người. Đủ <b>4</b> thì cứu cả 14 khách trên đò.',
   'Có <b>2 manh mối</b> thì lấy lại được một giọng nói. Đủ <b>4</b> thì cả chung cư nói được.'
  ];
  const need=(clues<2?2:4)-clues;
  const list=[
   ['.case86','Vụ án tuần này',need>0?'Thêm '+need+' manh mối':'Đã đủ manh mối',
    (need>0?stakes[(week-1)%stakes.length]:'Bạn đã mở kết truyện tốt nhất. Cứ nhận kèo tùy thích.')+' Tối Chủ nhật, kết quả tự hiện.'],
   ['.shift72','Lượt chơi',slot%2?'Còn 1 lượt tối':'Còn 2 lượt hôm nay',
    'Sáng và tối, mỗi buổi nhận <b>1 kèo</b>. Chạm biểu tượng <b>Trong hẻm</b> để trò chuyện, thu âm hay nghe đài.'],
   ['.mission72','Nhận kèo','Chọn 1 trong 3 hồ sơ',
    'Mỗi lần mở bảng có <b>3 hồ sơ ngẫu nhiên</b>. Đọc nhãn và phần thưởng trên thẻ. Chưa thấy loại mình cần thì chọn <b>Bốc lại</b>.','Nhận kèo']
  ];
  return list.map(([selector,tag,title,body,action])=>({target:root.querySelector(selector),tag,title,body,action})).filter(s=>s.target);
 }
 function finish(returnFocus=true){
  if(!active)return;
  const {layer,root,back}=active;active=null;
  cancelAnimationFrame(frame);
  layer.remove();for(const el of back)el.inert=false;
  if(returnFocus&&root.isConnected&&dlg.open)root.querySelector('.help788')?.focus({preventScroll:true});
 }
 function start(root){
  if(active||!dlg.open||!root.isConnected)return;
  const steps=itinerary(root),layer=doc.createElement('div');
  if(!steps.length)return;
  layer.id='tour788';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');
  layer.setAttribute('aria-labelledby','topic788');layer.setAttribute('aria-describedby','text788');
  const back=[...root.children].filter(el=>!el.inert);
  for(const el of back)el.inert=true;
  root.appendChild(layer);
  active={layer,root,steps,back,i:0};
  layer.onclick=e=>{
   if(!active)return;
   const cmd=e.target.closest('button')?.dataset.tour,i=active.i;
   if(cmd==='skip'){finish();return}
   if(cmd==='back'||cmd==='next'){page(i+(cmd==='next'?1:-1));return}
   if(cmd==='go'){finish(false);steps[i].target.click();return}
   if(e.target.closest('.note788'))return;
   const hit=({target})=>{
    const r=target.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
   };
   if(steps[i].action&&hit(steps[i])){finish(false);steps[i].target.click();return}
   const index=steps.findIndex(hit);
   if(index>=0&&index!==i)page(index);
  };
  page(0);
 }
 function page(i){
  const {steps,layer}=active;
  i=Math.min(steps.length-1,Math.max(0,i));active.i=i;
  const s=steps[i],last=i===steps.length-1;
  layer.dataset.step=String(i+1);
  layer.innerHTML='<div class="aim788" aria-hidden="true"></div><div class="note788">'+
   '<div class="row788"><div>'+compass+'<span>'+pad(i+1)+' / '+pad(steps.length)+'　'+s.tag+'</span></div>'+
   '<button type="button" data-tour="skip">'+(last?'Về đảo':'Bỏ qua')+'</button></div>'+
   '<div class="bar788" aria-hidden="true">'+steps.map((_,j)=>'<i class="'+(j<=i?'filled788':'')+'"></i>').join('')+'</div>'+
   '<div aria-live="polite" aria-atomic="true"><h3 id="topic788"></h3><p id="text788">'+s.body+'</p></div>'+
   '<div class="actions788">'+(i?'<button type="button" data-tour="back" aria-label="Quay lại">'+prev+'</button>':'')+
   (s.action?'<button type="button" data-tour="go" class="'+(last?'primary788':'')+'">'+s.action+'</button>':'')+
   (last?'':'<button type="button" data-tour="next" class="primary788">Tiếp '+next+'</button>')+
   '</div></div>';
  layer.querySelector('h3').textContent=s.title;
  position();reflow();
  layer.querySelector('.primary788, [data-tour=go]')?.focus({preventScroll:true});
 }
 function position(){
  if(!active)return;
  const {steps,i,layer}=active,slot=steps[i].target;
  const r=slot.getBoundingClientRect(),b=layer.getBoundingClientRect(),box=layer.querySelector('.note788');
  const w=b.width,h=b.height,pad=10,space=22;
  const midX=(r.left+r.right)/2-b.left,midY=(r.top+r.bottom)/2-b.top;
  const left=r.left-b.left-8,top=r.top-b.top-8,right=r.right-b.left+8,bottom=r.bottom-b.top+8;
  const aim=layer.querySelector('.aim788');
  Object.assign(aim.style,{left:left+'px',top:top+'px',width:right-left+'px',height:bottom-top+'px'});
  const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  let width=Math.min(392,w-pad*2);
  const horizontal=Math.max(left,w-right)-pad-space;
  const vertical=Math.max(top,h-bottom)-pad-space;
  const aside=horizontal>=Math.min(width,310)&&(w>850||vertical<228)||horizontal>=160&&vertical<184;
  if(aside)width=Math.min(width,horizontal);
  box.classList.remove('compact788','scroll788');box.querySelector('#text788').style.removeProperty('font-size');
  box.style.width=width+'px';
  box.style.maxHeight=(aside?h-2*pad:Math.max(140,vertical))+'px';
  if(box.scrollHeight>box.clientHeight+12){
   box.classList.add('compact788');
   for(let sz=15;sz>=12&&box.scrollHeight>box.clientHeight+2;sz--)box.querySelector('#text788').style.setProperty('font-size',sz+'px','important');
  }
  if(box.scrollHeight>box.clientHeight+2)box.classList.add('scroll788');
  const height=box.offsetHeight;
  const below=bottom+space+height<=h-pad||top<h-bottom;
  const x=aside?(left>w-right?left-width-space:right+space):clamp(midX-width/2,pad,w-width-pad);
  const y=clamp(aside?midY-height/2:below?bottom+space:top-space-height,pad,h-height-pad);
  box.style.left=x+'px';box.style.top=y+'px';
  box.dataset.side=aside?(left>w-right?'right':'left'):(below?'top':'bottom');
  box.style.setProperty('--tip',clamp(aside?midY-y:midX-x,20,(aside?height:width)-20)+'px');
 }
 function reflow(){
  if(!active)return;
  cancelAnimationFrame(frame);frame=requestAnimationFrame(position);
 }
 G.addEventListener('resize',reflow);G.visualViewport?.addEventListener('resize',reflow);
 doc.fonts?.ready.then(reflow);
 dlg.addEventListener('cancel',e=>{if(active){e.preventDefault();finish()}});
 G.addEventListener('keydown',e=>{
  if(!active)return;
  e.stopImmediatePropagation();
  if(e.key==='Escape'){e.preventDefault();finish()}
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();if(!e.repeat)page(active.i+(e.key==='ArrowRight'?1:-1));
  }else if(e.key==='Tab'){
   const all=[...active.layer.querySelectorAll('button')],n=all.indexOf(doc.activeElement);
   e.preventDefault();all[(n+(e.shiftKey?-1:1)+all.length)%all.length].focus({preventScroll:true});
  }else if(e.repeat)e.preventDefault();
 },true);
 // Let the player act at any time. Stop the explanation on input or a change of screen.
 function explain(scope,label,copy,key,lines){
  if(!scope||!label||!copy||scope.dataset.lesson795)return;
  const stamp='qt444-lesson795-'+key;
  try{if(localStorage.getItem(stamp)==='done')return}catch{}
  scope.dataset.lesson795='yes';
  const original=[label.textContent,copy.textContent];
  let t=0,i=0;
  function end(){
   clearTimeout(t);scope.removeEventListener('pointerdown',end,true);scope.removeEventListener('keydown',end,true);
   if(copy.isConnected&&lines.some(l=>l[1]===copy.textContent)){
    label.textContent=original[0];copy.textContent=original[1];
   }
  }
  function run(){
   if(!scope.isConnected||!copy.isConnected||!label.isConnected||i&&copy.textContent!==lines[i-1][1]){end();return}
   if(doc.hidden){t=setTimeout(run,1500);return}
   if(i===lines.length){
    try{localStorage.setItem(stamp,'done')}catch{}
    end();return;
   }
   label.textContent=lines[i][0];copy.textContent=lines[i][1];i++;
   t=setTimeout(run,5100);
  }
  scope.addEventListener('pointerdown',end,true);scope.addEventListener('keydown',end,true);
  run();
 }
 function attach(){
  const root=dlg.firstElementChild;
  if(active&&(!dlg.open||active.root!==root))finish(false);
  if(!dlg.open||root?.dataset.screen!=='home'||root.querySelector('.help788'))return;
  const help=doc.createElement('button');
  help.type='button';help.className='help788';help.innerHTML=compass+'<span>Hướng dẫn</span>';
  help.title='Hướng dẫn trên đảo';help.setAttribute('aria-label',help.title);help.onclick=()=>start(root);
  root.querySelector('.shift72').before(help);
  G.Q791Screen?.mount(help);
 }
 new MutationObserver(attach).observe(dlg,{childList:true,attributes:true,attributeFilter:['open']});
 // Đánh dấu kèo F nhẹ nhất mà không đổi thứ tự hoặc chọn thay người chơi.
 const board=doc.getElementById('dialog');
 function suggest(){
  const room=board.querySelector('#room57');
  if(room)explain(room,room.querySelector('.comm57 strong'),room.querySelector('.comm57 p'),'hq',[
   ['Phòng đội','Chọn người rồi bấm Luyện. Cấp đầu cần 4 tinh thể, tăng 5% sát thương.'],
   ['Xưởng Sắt','Dùng xu và tinh thể để tăng máu và sức đánh. Kho đồ cất trang bị.'],
   ['Trang phục','Xem thử ở Trang phục. Mỗi bộ có một thử thách theo độ hiếm.'],
   ['Bàn bài','Đấu 5 lượt bằng lá đã có. Thắng một ván nhận 20 xu.'],
   ['Sổ lệnh','Chọn đội hình và hợp đồng. Đĩa 444 là nhiệm vụ theo bài nhạc.']
  ]);
  if(!novice()||mode!=='board'||!ldOffers?.length||ldOffers[0].risk68)return;
  const score=c=>c.k+2*c.s+c.c+(c.mod==='tinhnhue'?4:0)+(c.mission80==='sweep'?0:2);
  // Slots are shared by hunts and noncombat dossiers. Only star a hunt on this board.
  const candidate=ldOffers.filter((c,i)=>doc.getElementById('ldOffer'+i)?.dataset.kind87==='hunt'&&
   c.rank==='F'&&!c.boss&&!c.dem&&c.song==null&&!q4StoryRoute(c)).sort((a,b)=>score(a)-score(b))[0];
  if(!candidate)return;
  const pin=doc.getElementById('ldOffer'+ldOffers.indexOf(candidate));
  if(!pin||pin.classList.contains('first788'))return;
  pin.classList.add('first788');pin.setAttribute('aria-label','Gợi ý cho người mới. '+pin.innerText);
 }
 new MutationObserver(suggest).observe(board,{childList:true});
})();

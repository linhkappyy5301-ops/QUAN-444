// Hướng dẫn tại chỗ trên Đảo 444. Dùng chính điểm đến và lịch đang chơi.
(()=>{
 'use strict';
 const doc=document,dlg=doc.getElementById('life72'),G=globalThis;
 if(!dlg||!G.Q72Life)return;
 const storage='qt444-tour-v3',params=new URLSearchParams(location.search);
 let active=null,frame=0,timer=0,toured=false;
 const novice=()=>Number(LD?.completed||0)===0;
 const progress=()=>{try{return localStorage.getItem(storage)}catch{return toured?'done':null}};
 function remember(value){
  toured=value==='done';
  try{localStorage.setItem(storage,String(value))}catch{}
 }
 const forced=()=>params.has('huongdan')&&!toured;
 const pending=()=>forced()||progress()!=='done';
 G.Q795Guide={pending,resuming:()=>/^\d+$/.test(progress()||'')};
 const compass='<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M16 1v5m0 20v5M1 16h5m20 0h5M10 23l4-9 9-5-5 9Z"/><path d="m14 14 4 4"/></svg>';
 const pad=n=>String(n).padStart(2,'0');
 const icon=(d)=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
 const prev=icon('M19 12H5m6-6-6 6 6 6'),next=icon('M5 12h14m-6-6 6 6-6 6');
 function itinerary(root){
  const calendar=G.Q72Life.read(),left=2-calendar.slot%2;
  const chapter=G.Q72Days.chapters[(calendar.week-1)%G.Q72Days.chapters.length];
  const first=calendar.week===1&&!calendar.slot;
  const list=[
   ['.goals72','Vụ án tuần này',chapter.title,
    calendar.week===1?'Cô Tư vẫn bán cơm, nhưng giấy tờ ghi cô đã chết. Cần <b>2 manh mối</b> để giữ quán, <b>4 manh mối</b> để cứu cả hẻm.':
    'Mở <b>Mục tiêu</b> để biết cần làm gì. Gom <b>4 manh mối</b> trước tối Chủ nhật. Chạm từng mục để đến đúng nơi.','Mục tiêu'],
   ['.shift72','Lịch đảo','Hôm nay còn '+left+' lượt','Mỗi ngày có <b>sáng và tối</b>. Chốt việc, thu âm hoặc vào trận tốn 1 lượt. Xem trước không mất lượt.'],
   ['.mission72','Nhận kèo','Chọn việc có ích cho bạn','<b>Giao cơm</b> kiếm 24 xu quỹ. <b>Phát tờ rơi</b> tăng tiếng tăm. <b>Chụp quái</b> mở nhạc. <b>Đào đá</b> lấy tinh thể và manh mối.','Nhận kèo'],
   ['.job72','Phụ việc',first?'Tìm sổ nợ cho cô Tư':'Giúp người, nhận tiền công',first?'Tới quán, bạn có thể <b>coi quầy</b> hoặc <b>tìm sổ</b>. Mỗi cách dẫn tới một nhân chứng khác nhau vào buổi tối.':'Mỗi lựa chọn có tiền công hoặc quà riêng. Xem trước phần thưởng và người hẹn tối nay.','Xem việc'],
   ['.local72','Người trong hẻm','Gặp ai vào buổi tối?',
    first?'Sáng nay ở đây có Tín. Nếu bạn giao cơm, tối <b>dì Hạnh</b> sẽ tới. Gặp dì làm chứng để có 1 manh mối.':
    'Gặp người trong hẻm để tăng thân tình. Tối chạm <b>Hẹn</b> và trả lời để thêm 1 manh mối. Làm việc khác sẽ lỡ hẹn.','Gặp cư dân'],
   ['.clues72','Điều tra','Tìm câu trả lời','Chạm <b>Tìm manh mối</b>, mở dòng gợi ý rồi chọn câu sáng lên. Thắng kèo săn cũng cho 1 manh mối.','Tìm manh mối'],
   ['.studio72','Thu âm','Đưa nhân chứng lên đài','Giữ hẹn rồi vào đây bấm <b>Thu</b> với âm chọn sẵn. Giữ bản thu đến Chủ nhật để tuần sau có 1 manh mối.','Thu âm'],
   ['.mission72','Diễn live','Lên sân khấu để mạnh hơn','Thu một mình +1 tiếng tăm, mời Dacol với 12 xu quỹ +2. Có bản thu và đủ 2, <b>Diễn live</b> giúp kèo tới mạnh hơn 10%.','Xem kèo'],
   ['.crew72','Gặp đội','Làm quen với đồng đội','Ở đây bạn trò chuyện để tăng thân tình. Thắng 3 hợp đồng mở Linh. Muốn đổi người trước trận, chọn <b>Đổi đồ & đội</b>.','Gặp đội'],
   ['.mission72','Săn dị thể','Chọn trận vừa sức','Chạm <b>Săn dị thể</b>, chọn hạng F. Qua ải đầu có <b>Việc phụ</b> miễn lượt. Chọn 1 trong 2 hướng để nâng cấp và đi tiếp.','Xem kèo'],
   ['.dock72 [data-life=book]','Sổ tay','Xem những gì đã giữ lại','<b>Nhật ký</b> lưu việc và lời hẹn. <b>Đồ lụm</b> lưu quà. <b>Thân tình</b> ghi người đã gặp. Quét lọ xanh sau khi hạ quái để thêm <b>Tiêu bản</b>.','Sổ tay'],
   ['.dock72 [data-life=radio]','Radio 444','Nghe kết truyện','Trong tuần, đài cho biết còn thiếu bao nhiêu manh mối. Hết <b>14 lượt</b>, Tín phát kết truyện. Có thể nghe lại các tuần cũ.','Mở đài'],
   ['.goals72','Mục tiêu','Muốn mở gì tiếp?','Chạm từng mục để đi ngay. <b>3 việc</b> cho dân mở bộ Tôn Đản. <b>4 tinh thể</b> luyện chiêu đầu ở Trụ sở.','Mục tiêu'],
   ['.exitIsland72','Về menu','Muốn đổi gió?','<b>×</b> về menu. <b>Đánh nhanh</b> không mất lượt. <b>Vào phố</b> để gặp dân, <b>Hẻm lạ</b> để kiếm trợ lực. <b>Trụ sở</b> để nâng cấp.'],
   ['.help788','Tiện ích','Xem lại bất cứ lúc nào','<b>La bàn</b> mở lại hướng dẫn. Nút bốn góc mở toàn màn hình. Về menu, chọn <b>Cách chơi</b> để xem nút đánh, <b>Cài đặt</b> để chỉnh âm.'],
   ['.transmission72','Đến lượt bạn',first?'Giao cơm cho cô Tư':'Việc nên làm tiếp',
    first?'Chạm dòng sáng để <b>Giao cơm</b>. Lấy chữ ký của hai nhà rồi tối gặp dì Hạnh. Bạn cũng có thể tự chọn việc khác.':
    'Dòng sáng đổi theo việc vừa làm và người đang chờ. Chạm để đi ngay, hoặc chọn việc khác trên đảo.',first?'Giao cơm':'Xem gợi ý']
  ];
  return list.map(([selector,tag,title,body,action])=>({target:root.querySelector(selector),tag,title,body,action})).filter(s=>s.target);
 }
 function finish(returnFocus=true,completed=true){
  if(!active)return;
  const {layer,root,back,automatic}=active;active=null;
  cancelAnimationFrame(frame);clearTimeout(timer);
  if(completed)remember('done');
  root.classList.remove('guiding795');
  layer.remove();for(const el of back)el.inert=false;
  if(returnFocus&&root.isConnected&&dlg.open)root.querySelector(automatic?'.transmission72':'.help788')?.focus({preventScroll:true});
 }
 function start(root,automatic=false){
  if(active||!dlg.open||!root.isConnected)return;
  const steps=itinerary(root),layer=doc.createElement('div');
  layer.id='tour788';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');
  layer.setAttribute('aria-labelledby','topic788');layer.setAttribute('aria-describedby','text788');
  const back=[...root.children].filter(el=>!el.inert);
  for(const el of back)el.inert=true;
  root.appendChild(layer);
  const saved=automatic&&!forced()?Number(progress()):0;
  active={layer,root,steps,back,i:0,automatic,paused:!automatic};
  layer.onclick=e=>{
   if(!active)return;
   const cmd=e.target.closest('button')?.dataset.tour,i=active.i;
   if(cmd==='skip'){finish();return}
   if(cmd==='pause'){active.paused=!active.paused;arm();return}
   if(cmd==='back')active.paused=true;
   if(cmd==='back'||cmd==='next'){page(i+(cmd==='next'?1:-1));return}
   if(cmd==='go'){finish(false);steps[i].target.click();return}
   if(e.target.closest('.note788'))return;
   const hit=({target})=>{
    const r=target.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
   };
   if(automatic&&i<steps.length-1){
    if(hit(steps[i]))page(i+1);
    return;
   }
   if(steps[i].action&&hit(steps[i])){finish(false);steps[i].target.click();return}
   const index=steps.findIndex(hit);
   if(index>=0&&index!==i)page(index);
  };
  page(Number.isSafeInteger(saved)?saved:0);
 }
 // A reading clock, independent of game turns. Never submit a choice on a timer.
 function arm(){
  clearTimeout(timer);
  if(!active)return;
  const tour=active,{i,layer,paused,steps}=tour;
  const btn=layer.querySelector('[data-tour=pause]');
  btn.textContent=paused?'Tự chạy':'Tạm dừng';
  const bar=layer.querySelector('.time795');
  bar.getAnimations?.().forEach(a=>a.cancel());
  if(paused||doc.hidden){bar.style.transform='scaleX(0)';return}
  const words=layer.querySelector('#text788').textContent.trim().split(/\s+/).length;
  const ms=Math.max(5200,Math.min(9000,850+words*235));
  if(!G.matchMedia?.('(prefers-reduced-motion:reduce)').matches)bar.animate?.([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:ms,fill:'forwards'});
  timer=setTimeout(()=>{
   if(active!==tour||doc.hidden||i!==tour.i||!dlg.open||!tour.root.isConnected)return;
   if(i===steps.length-1)finish();else page(i+1);
  },ms);
 }
 doc.addEventListener('visibilitychange',arm);
 function page(i){
  const {steps,layer,root,automatic}=active;
  i=Math.min(steps.length-1,Math.max(0,i));active.i=i;
  const s=steps[i],last=i===steps.length-1;
  if(automatic)remember(i);
  root.classList.toggle('guiding795',automatic&&!last);
  layer.dataset.step=String(i+1);
  const route=last||(!automatic&&s.action);
  layer.innerHTML='<div class="aim788" aria-hidden="true"></div><div class="note788">'+
   '<div class="row788"><div>'+compass+'<span>'+pad(i+1)+' / '+pad(steps.length)+'　'+s.tag+'</span></div>'+
   '<button type="button" data-tour="skip">'+(last?'Về đảo':'Bỏ qua')+'</button></div>'+
   '<div class="bar788" aria-hidden="true">'+steps.map((_,j)=>'<i class="'+(j<=i?'filled788':'')+'"></i>').join('')+'</div>'+
   '<div aria-live="polite" aria-atomic="true"><h3 id="topic788"></h3><p id="text788">'+s.body+'</p></div>'+
   '<div class="actions788">'+(i?'<button type="button" data-tour="back" aria-label="Quay lại">'+prev+'</button>':'')+
   '<button type="button" data-tour="pause"></button>'+
   (route?'<button type="button" data-tour="go" class="'+(last?'primary788':'')+'">'+s.action+'</button>':'')+
   (last?'':'<button type="button" data-tour="next" class="primary788">Tiếp '+next+'</button>')+
   '</div><div class="time795"></div></div>';
  layer.querySelector('h3').textContent=s.title;
  arm();position();reflow();
  layer.querySelector(last?'[data-tour=skip]':'.primary788').focus({preventScroll:true});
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
  box.classList.remove('compact788');box.querySelector('#text788').style.removeProperty('font-size');
  box.style.width=width+'px';
  box.style.maxHeight=(aside?h-2*pad:Math.max(140,vertical))+'px';
  if(box.scrollHeight>box.clientHeight+12){
   box.classList.add('compact788');
   for(let sz=15;sz>=12&&box.scrollHeight>box.clientHeight+2;sz--)box.querySelector('#text788').style.setProperty('font-size',sz+'px','important');
  }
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
   e.preventDefault();if(e.key==='ArrowLeft')active.paused=true;if(!e.repeat)page(active.i+(e.key==='ArrowRight'?1:-1));
  }else if(e.key==='Tab'){
   const all=[...active.layer.querySelectorAll('button')],n=all.indexOf(doc.activeElement);
   e.preventDefault();all[(n+(e.shiftKey?-1:1)+all.length)%all.length].focus();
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
 function teach(root,key,lines){
  explain(root,root.querySelector('.l72caption small'),root.querySelector('.l72caption p'),key,lines);
 }
 function attach(){
  const root=dlg.firstElementChild;
  if(active&&(!dlg.open||active.root!==root))finish(false,false);
  if(!dlg.open||!root)return;
  if(root.dataset.screen==='mission'&&novice()){
   const title=root.querySelector('.l72head small'),caption=root.querySelector('.l72caption');
   if(title&&!title.textContent.includes('lỡ hẹn'))title.textContent='Xem kèo chưa mất lượt';
   if(caption&&!G.Q72Life.read().encore)caption.innerHTML='<small>KÈO ĐẦU TIÊN</small><p>Chọn Duy, xem hợp đồng hạng F. Qua ải đầu có Việc phụ miễn lượt.</p>';
  }
  const screen=root.dataset.screen;
  const touch=G.U4?.touch||matchMedia('(pointer:coarse)').matches;
  if(screen==='crew')teach(root,screen,[
   ['Gặp đội','Chọn người để trò chuyện, kể cả khi chưa mở khóa. Trả lời mới mất lượt.'],
   ['Chiêu mộ','Thắng 3 hợp đồng mở Linh. Sau đó thắng 2 kèo có quét quái sống để mở Dũng.'],
   ['Hỗ trợ',touch?'Trong trận, chạm chân dung để gọi đồng đội hỗ trợ.':'Trong trận, bấm 1 hoặc 2 để gọi đồng đội hỗ trợ.']
  ]);
  if(screen==='studio'&&G.Q72Life.read().slot%2===0)teach(root,screen,[
   ['Bản nền','Chạm tên bài để đổi nhạc đã mở. Âm A và Âm B là tiếng phố bạn đã nhặt.'],
   ['Nghe trước','Nghe thử miễn phí. Bấm Thu dùng 1 lượt và thay bản phát Chủ nhật.']
  ]);
  if(screen!=='home'||root.querySelector('.help788'))return;
  const help=doc.createElement('button');
  help.type='button';help.className='help788';help.innerHTML=compass+'<span>Hướng dẫn</span>';
  help.title='Hướng dẫn trên đảo';help.setAttribute('aria-label',help.title);help.onclick=()=>start(root);
  root.querySelector('.shift72').before(help);
  G.Q791Screen?.mount(help);
  if(pending())start(root,true);
 }
 new MutationObserver(attach).observe(dlg,{childList:true,attributes:true,attributeFilter:['open']});
 // Đánh dấu kèo F nhẹ nhất mà không đổi thứ tự hoặc chọn thay người chơi.
 const board=doc.getElementById('dialog');
 function suggest(){
  const room=board.querySelector('#room57');
  if(room)explain(room,room.querySelector('.comm57 strong'),room.querySelector('.comm57 p'),'hq',[
   ['Phòng đội','Chọn người rồi bấm Luyện. Cấp đầu cần 4 tinh thể, tăng 5% sát thương.'],
   ['Xưởng Sắt','Dùng xu và tinh thể để tăng máu và sức đánh. Kho đồ cất trang bị.'],
   ['Trang phục','Đổi diện mạo tại Trang phục. Xem người quen ở Quan hệ.'],
   ['Bàn bài','Đấu 5 lượt bằng lá đã có. Thắng một ván nhận 20 xu.'],
   ['Sổ lệnh','Chọn đội hình và hợp đồng. Đĩa 444 là nhiệm vụ theo bài nhạc.']
  ]);
  if(!novice()||mode!=='board'||!ldOffers?.length||ldOffers[0].risk68)return;
  const score=c=>c.k+2*c.s+c.c;
  const candidate=ldOffers.filter(c=>c.rank==='F'&&!c.boss&&!c.dem&&c.song==null).sort((a,b)=>score(a)-score(b))[0];
  if(!candidate)return;
  const pin=doc.getElementById('ldOffer'+ldOffers.indexOf(candidate)),say=board.querySelector('.say71 span');
  if(!pin||pin.classList.contains('first788'))return;
  pin.classList.add('first788');pin.setAttribute('aria-label','Gợi ý cho người mới. '+pin.innerText);
  if(!say)return;
  say.textContent='Chọn kèo có dấu sao. Đổi đồ & đội ở bước sau.';
  const touch=G.U4?.touch||matchMedia('(pointer:coarse)').matches;
  explain(say.closest('.say71'),say.parentElement.querySelector('b')?.firstChild,say,'mission',[
   ['CHÚ BẢY ','Chọn kèo có dấu sao. Xem trước chưa mất lượt.'],
   ['ĐÁNH ',touch?'Kéo cần trái, giữ ĐÁNH để tự nhắm. Chạm » để né.':'Đi bằng WASD, giữ J tự đánh, bấm K để né vệt đỏ.'],
   ['QUÉT ',touch?'Chạm Tự đi. Đến gần lọ xanh, bấm QUÉT.':'Bấm T xem mục tiêu, N tự đi. Tới gần vật chứng, bấm E.'],
   ['CHIÊU ',touch?'Hai chiêu ngay trên ĐÁNH. Đầy lực, chạm mắt để hóa thân.':'Bấm U hoặc I để ra chiêu. Đầy lực, bấm Q để hóa thân.']
  ]);
 }
 new MutationObserver(suggest).observe(board,{childList:true});
})();

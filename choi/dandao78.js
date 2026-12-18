// Hướng dẫn tại chỗ trên Đảo 444. Dùng chính điểm đến và lịch đang chơi.
(()=>{
 'use strict';
 const doc=document,dlg=doc.getElementById('life72'),G=globalThis;
 if(!dlg||!G.Q72Life)return;
 const storage='qt444-tour-v2',params=new URLSearchParams(location.search);
 let toured=false,active=null,frame=0;
 const novice=()=>Number(LD?.completed||0)===0;
 const read=()=>{try{return localStorage.getItem(storage)==='done'}catch{return false}};
 const compass='<svg aria-hidden="true" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M16 1v5m0 20v5M1 16h5m20 0h5M10 23l4-9 9-5-5 9Z"/><path d="m14 14 4 4"/></svg>';
 const pad=n=>String(n).padStart(2,'0');
 const icon=(d)=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
 const prev=icon('M19 12H5m6-6-6 6 6 6'),next=icon('M5 12h14m-6-6 6 6-6 6');
 function itinerary(root){
  const one=s=>root.querySelector(s);
  const calendar=G.Q72Life.read(),left=2-calendar.slot%2;
  const hint=one('.transmission72 p').textContent.replaceAll('&','&amp;').replaceAll('<','&lt;'),quest=G.Q72Days.chapters[(calendar.week-1)%3];
  const first=calendar.week===1&&!calendar.slot;
  const list=[
   ['.mission72','Đảo 444 · '+Math.min(4,calendar.clues)+'/4',first?'Cứu cả hẻm Tôn Đản':quest.title,
    first?'Gom <b>4 manh mối</b> trước tối Chủ nhật. Bắt đầu bằng <b>Giao cơm</b> cho cô Tư. Cô trả 24 xu quỹ và hẹn người làm chứng.':
    'Gom <b>4 manh mối</b> trước tối Chủ nhật. Mỗi ngày có 2 lượt. Thắng kèo săn hoặc đào đá, mỗi việc cho 1 manh mối.','Nhận kèo'],
   ['.transmission72','Việc nên làm','Chạm để đi ngay','Dòng này đổi theo lượt và lời hẹn của bạn. Bây giờ hãy thử <b>'+hint+'</b>. Xem trước không mất lượt.','Đi theo gợi ý'],
   ['.shift72','Sáng và tối','Hôm nay còn '+left+' lượt','Chốt việc, thu bài hoặc vào trận tốn <b>1 lượt</b>. Sáng xong việc, tối chạm dòng <b>Hẹn</b>. Giữ hẹn thêm 1 manh mối.'],
   ['.clues72','Điều tra','Tìm lời chứng','Bấm <b>Tìm manh mối</b> rồi chạm gợi ý. Chọn câu sáng lên. Mốc <b>2 và 4</b> thay đổi kết truyện của tuần.','Tìm manh mối'],
   ['.studio72','Phòng thu','Từ phòng thu đến sân khấu','Thu một mình +1 tiếng tăm. Mời Dacol bằng 12 xu quỹ được +2. Đủ 2, vào <b>Nhận kèo → Diễn live</b>. Kèo săn tới được +10% sát thương.','Thu âm'],
   ['.mission72','Chọn kèo săn','Đánh và làm việc cùng lượt','Chọn <b>Săn dị thể → Duy → hạng F</b>. Qua ải đầu, chạm <b>Việc phụ</b> để đào hoặc chụp miễn phí trước khi chọn đường.','Chọn kèo'],
   ['.crew72','Đồng đội','Gặp trước, chiêu mộ sau','Bạn có thể trò chuyện với Linh ngay. Thắng 3 hợp đồng để Linh vào đội. Sau đó, quét quái sống và thắng 2 kèo để mở Dũng.','Gặp đội'],
   ['.dock72','Sưu tầm và phá án','Giữ lại dấu vết','Quét lọ xanh khi hạ quái để lưu vào <b>Sổ tay → Tiêu bản</b>. Ảnh chụp trong kèo dùng mở nhạc. Hết 14 lượt, nghe kết trên <b>Radio 444</b>.'],
   ['.goals72','Tiến độ','Muốn mở gì tiếp?','Mở <b>Mục tiêu</b> rồi chạm vào thứ bạn muốn. Làm 3 việc cho dân để mở bộ Tôn Đản, hoặc gom 4 tinh thể luyện chiêu đầu.','Mục tiêu']
  ];
  return list.map(([selector,tag,title,body,action])=>({target:one(selector),tag,title,body,action}));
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
  toured=true;try{localStorage.setItem(storage,'done')}catch{}
  const steps=itinerary(root),layer=doc.createElement('div');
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
   if(cmd==='go'){
    const pin=steps[i].target;
    finish(false);pin.click();return;
   }
   if(e.target.closest('.note788'))return;
   const index=steps.findIndex(({target})=>{
    const r=target.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
   });
   if(steps[i].action&&steps[i].target.matches('button')){
    const pin=steps[i].target,r=pin.getBoundingClientRect();
    if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){finish(false);pin.click();return}
   }
   if(index>=0&&index!==active.i)page(index);
  };
  page(0);
 }
 function page(i){
  const {steps,layer}=active;
  i=Math.min(steps.length-1,Math.max(0,i));active.i=i;
  const s=steps[i],last=i===steps.length-1,primary=!i||last;
  layer.innerHTML='<div class="aim788" aria-hidden="true"></div><div class="note788">'+
   '<div class="row788"><div>'+compass+'<span>'+pad(i+1)+' / '+pad(steps.length)+'　'+s.tag+'</span></div>'+
   '<button type="button" data-tour="skip">Bỏ qua</button></div>'+
   '<div class="bar788" aria-hidden="true">'+steps.map((_,j)=>'<i class="'+(j<=i?'filled788':'')+'"></i>').join('')+'</div>'+
   '<div aria-live="polite" aria-atomic="true"><h3 id="topic788"></h3><p id="text788">'+s.body+'</p></div>'+
   '<div class="actions788">'+(i?'<button type="button" data-tour="back" aria-label="Quay lại">'+prev+'</button>':'')+
   (primary&&!last?'<button type="button" data-tour="next">Xem quanh đảo</button>':'')+
   (s.action?'<button type="button" data-tour="go" class="'+(primary?'primary788':'')+'">'+s.action+(primary?next:'')+'</button>':'')+
   (!primary?'<button type="button" data-tour="next" class="primary788">Tiếp '+next+'</button>':'')+'</div></div>';
  layer.querySelector('h3').textContent=s.title;
  position();
  layer.querySelector('.primary788').focus({preventScroll:true});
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
   e.preventDefault();if(!e.repeat)page(active.i+(e.key==='ArrowRight'?1:-1));
  }else if(e.key==='Tab'){
   const all=[...active.layer.querySelectorAll('button')],n=all.indexOf(doc.activeElement);
   e.preventDefault();all[(n+(e.shiftKey?-1:1)+all.length)%all.length].focus();
  }else if(e.repeat)e.preventDefault();
 },true);
 function attach(){
  const root=dlg.firstElementChild;
  if(active&&(!dlg.open||active.root!==root))finish(false);
  if(!dlg.open||!root)return;
  if(root.dataset.screen==='mission'&&novice()){
   const title=root.querySelector('.l72head small'),caption=root.querySelector('.l72caption');
   if(title&&!title.textContent.includes('lỡ hẹn'))title.textContent='Xem kèo chưa mất lượt';
   if(caption&&!G.Q72Life.read().encore)caption.innerHTML='<small>KÈO ĐẦU TIÊN</small><p>Chọn Duy, xem hợp đồng hạng F. Qua ải đầu có Việc phụ miễn lượt.</p>';
  }
  if(root.dataset.screen!=='home'||root.querySelector('.help788'))return;
  const help=doc.createElement('button');
  help.type='button';help.className='help788';help.innerHTML=compass+'<span>Hướng dẫn</span>';
  help.title='Hướng dẫn trên đảo';help.setAttribute('aria-label',help.title);help.onclick=()=>start(root);
  root.querySelector('.shift72').before(help);
  G.Q791Screen?.mount(help);
  const s=G.Q72Life.read();
  if(!toured&&(params.has('huongdan')||(!read()&&novice()&&s.week===1&&s.slot===0)))start(root);
 }
 new MutationObserver(attach).observe(dlg,{childList:true,attributes:true,attributeFilter:['open']});
 // Đánh dấu kèo F nhẹ nhất mà không đổi thứ tự hoặc chọn thay người chơi.
 const board=doc.getElementById('dialog');
 function suggest(){
  if(!novice()||mode!=='board'||!ldOffers?.length||ldOffers[0].risk68)return;
  const score=c=>c.k+2*c.s+c.c;
  const candidate=ldOffers.filter(c=>c.rank==='F'&&!c.boss&&!c.dem&&c.song==null).sort((a,b)=>score(a)-score(b))[0];
  if(!candidate)return;
  const pin=doc.getElementById('ldOffer'+ldOffers.indexOf(candidate)),say=board.querySelector('.say71 span');
  if(!pin||pin.classList.contains('first788'))return;
  pin.classList.add('first788');pin.setAttribute('aria-label','Gợi ý cho người mới. '+pin.innerText);
  if(say)say.textContent='Kèo đầu, chọn hồ sơ có dấu sao. Giữ mức Thường nha con.';
 }
 new MutationObserver(suggest).observe(board,{childList:true});
})();

/* Quận 444 · 5.7. Keep the renderer, saves, mission hooks and original handlers intact. */
(() => {
 'use strict';
 if (typeof MutationObserver === 'undefined' || !document.body) return;
 const by = id => document.getElementById(id);
 const title=by('titleScreen'), panel=by('dialog'), nav=by('nav57');
 if (!title || !panel || !nav) return;
 // 10.17 typesets the full title directly. Skip the retired cover bitmap.
 const paths = {
   cards:'M8 6h12v15H8z M5 17l-3-13 12-2 M14 10l3 4-3 4-3-4z',
   bag:'M4 8h16v13H4z M9 8V4h6v4 M4 13h16 M9 12v3m6-3v3',
   tape:'M2 5h20v14H2z M5 19l2-4h10l2 4 M8 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4 M16 8a2 2 0 1 0 0 4 2 2 0 1 0 0-4 M8 12h8',
   full:'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',
   map:'M2 5l6-3 8 3 6-3v17l-6 3-8-3-6 3z M8 2v17 M16 5v17',
   home:'M2 11L12 3l10 8 M5 9v12h5v-7h4v7h5V9 M16 6V4h3v5',
   book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15 M5 9l4 1 M5 13l4 1',
   adjust:'M2 6h4m4 0h12M2 12h12m4 0h4M2 18h6m4 0h10 M6 4h4v4H6z M14 10h4v4h-4z M8 16h4v4H8z',
   prev:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7', pause:'M9 6v12M15 6v12', play:'M7 5l11 7-11 7z',
   check:'M4 12l5 5L20 6'
 };
 const ink = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
 title.querySelectorAll('[data-ink]').forEach(el=>el.insertAdjacentHTML('afterbegin',ink(el.dataset.ink)));
 // Trình duyệt không hỗ trợ toàn màn hình vẫn có lối vào bằng biểu tượng trên màn hình chính.
 const full=by('full57');
 full.onclick=()=>window.Q791Screen?.toggle();
 const restArt=['v10-private/team15/duy.png','v10-private/team15/dung.png','v10-private/team15/linh.png'];
 const entries=()=>Array.from(nav.children);
 const mark=el=>entries().forEach(b=>b.classList.toggle('hot57',b===el));
 for(const event of ['pointerover','focusin'])nav.addEventListener(event,e=>{const b=e.target.closest('button');if(b&&b.parentElement===nav)mark(b)});
 const storageKey='q444-interface-57';
 const options=[
   ['large','Chữ lớn','Tăng cỡ chữ trong menu, hồ sơ và mục tiêu.'],
   ['contrast','Tương phản cao','Làm tối nền chữ và tăng độ rõ của đường viền.'],
   ['compact','Gọn tên chiêu','Dùng biểu tượng khi đánh. Tắt để hiện đủ tên chiêu và phím.'],
   ['still','Giảm chuyển động','Giảm rung khi giao chiến và tắt chuyển động trang trí.']
 ];
 options.push(['individualHits','Tách số sát thương','Hiện từng con số thay vì cộng các đòn sát nhau.']);
 options.push(['noForecast','Ẩn dấu chỉ chiêu','Ẩn lá bài, điểm quay về và tâm sao rơi.']);
 options.push(['softCombat','Âm giao chiến nhẹ','Giảm tiếng đánh và tiếng chiêu, giữ rõ âm báo nguy hiểm.']);
 if(typeof navigator.vibrate==='function'){
   options.push(['responseBuzz','Rung khi lách nhịp và hạ địch','Một nhịp ngắn sau khi né sát đòn hoặc hạ địch. Giảm chuyển động sẽ rút ngắn rung.']);
   options.push(['dangerBuzz','Rung cảnh báo','Rung nhẹ khi đứng trong vùng sắp trúng đòn.']);
 }
 const prefs={compact:true,still:!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
 try {const p=JSON.parse(localStorage.getItem(storageKey)); for(const [key] of options)if(typeof p?.[key]==='boolean')prefs[key]=p[key]} catch{}
 // The disposable practice iframe has its own empty storage. Inherit only
 // these device preferences from the same-origin trial launcher.
 if(window.frameElement?.matches('#practice18 > iframe')){
   for(const key of ['softCombat','dangerBuzz','responseBuzz','individualHits','noForecast']){
     prefs[key]=window.frameElement.ownerDocument.body.classList.contains('ui57-'+key);
   }
 }
 const sheet=document.createElement('dialog');
 sheet.id='settings57';sheet.setAttribute('aria-labelledby','settingsHeader');
 sheet.innerHTML='<form method="dialog"><header>QUẬN 444: MẮT XANH VÀ MẮT NÂU</header><h2 id="settingsHeader">CÀI ĐẶT</h2>'+
   options.map(([key,name,description])=>'<label><span><b>'+name+'</b><small>'+description+'</small></span><input type="checkbox" role="switch" id="toggle-'+key+'"></label>').join('')+
   '<label for="scoreVolume63" class="musicLevel63"><span><b>Nhạc nền</b> <output for="scoreVolume63" id="scoreValue63">60%</output></span><input type="range" min="0" max="100" step="5" value="60" id="scoreVolume63"></label>'+
   '<button id="done57">XONG</button></form>';
 document.body.append(sheet);
 // Small screens use four short, labelled pages. Keep every original input
 // element and listener, including modules that attach after initialisation.
 const prefForm=sheet.querySelector('form'),tabs=document.createElement('nav');
 tabs.className='prefTabs142';tabs.setAttribute('aria-label','Nhóm cài đặt');
 tabs.innerHTML=[['view','Hình ảnh'],['battle','Giao chiến'],['sound','Âm / rung'],['profile','Hồ sơ']].map(([k,t])=>'<button type="button" data-pref142="'+k+'">'+t+'</button>').join('');
 sheet.querySelector('h2').after(tabs);
 const groups={large:'view',contrast:'view',still:'view',anhsang:'view',compact:'battle',individualHits:'battle',noForecast:'battle',softCombat:'sound',responseBuzz:'sound',dangerBuzz:'sound'};
 function classify(){
  const done=by('done57');if(done?.nextElementSibling)prefForm.append(done);
  for(const el of prefForm.children){
   const option=el.querySelector('input[id^=toggle-]');
   const key=option?.id.slice(7),id=el.id;
   const category=key?groups[key]:el.querySelector('#scoreVolume63')?'sound':id==='gon30nut'?'battle':['tk77set','tk77chip','observe62Open','xemlai30'].includes(id)?'profile':null;
   if(category)el.dataset.prefGroup142=category;
  }
 }
 function prefPage(key){
  sheet.dataset.pref142=key;
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.pref142===key));
  prefForm.scrollTop=0;
 }
 tabs.onclick=e=>{const b=e.target.closest('[data-pref142]');if(!b)return;e.preventDefault();prefPage(b.dataset.pref142)};
 new MutationObserver(classify).observe(prefForm,{childList:true});classify();prefPage('view');

 function apply() {
   for(const [key] of options) document.body.classList.toggle('ui57-'+key,!!prefs[key]);
   if(window.Q4J) window.Q4J.state.reduce=prefs.still;
 }
 for(const [key] of options){
   const toggle=by('toggle-'+key);toggle.checked=!!prefs[key];
   toggle.onchange=()=>{
     prefs[key]=toggle.checked;apply();
     try{localStorage.setItem(storageKey,JSON.stringify(prefs))}catch{}
   };
 }
 apply();
 by('prefs57').onclick=()=>sheet.showModal();
 function selectFeedback(){
   panel.querySelectorAll('.heroCard').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.classList.contains('chosen'))));
 }
 // The room shows practical character details from the current session.
 let lastTrip=null;
 function campLines(){
   return [
    ['Đủ 4 đòn và đầy thanh nạp để biến hình.', 'Đánh liên tục để giữ chuỗi.'],
    ['Đánh trúng dị thể để tự ghi hồ sơ.', 'Đã ghi '+(globalThis.Q444Next?.scans().length||0)+' loài có thẻ.'],
    ['Đánh tầm xa. Dùng tinh thể để đổi hiệu ứng.', 'Thạch anh tạo khiên và kết tinh kẻ địch.']
   ];
 }
 function headquarters(stations,heading){
   heading.textContent='TRỤ SỞ XUÂN VỀ';
   panel.querySelector('.dialogtag').textContent='QUẬN 444　/　ĐỘI THÁM HIỂM';
   const room=document.createElement('section');room.id='room57';
   room.setAttribute('aria-label','Xem kỹ năng đội Xuân Về');
   const labels=['QUÁI! lêDUY','Khứa Dũng','Phương Linh'];
   room.innerHTML='<div class="stage57">'+[1,0,2].map(i=>
     '<button class="mate57" id="talk57-'+i+'" aria-pressed="false" aria-label="Xem kỹ năng '+labels[i]+'">'+
     '<img alt="" src="'+restArt[i]+'"><b>'+labels[i]+'</b></button>').join('')+
     '</div><div class="comm57"><div aria-live="polite"><strong></strong><p></p></div><button id="more57" aria-label="Mẹo tiếp theo">'+ink('next')+'</button></div>';
   stations.before(room);
   V10Talk.room(room.querySelector('.comm57'));
   const lines=campLines(), at=[0,0,0];
   let current=-1;
   function say(i){
     if(i===current)at[i]=(at[i]+1)%lines[i].length;
     current=i;
     room.querySelectorAll('.mate57').forEach(b=>b.setAttribute('aria-pressed',String(b.id==='talk57-'+i)));
     room.querySelector('strong').textContent=labels[i];
     room.querySelector('p').textContent=lines[i][at[i]];
   }
   labels.forEach((_,i)=>by('talk57-'+i).onclick=()=>say(i));
   by('more57').onclick=()=>say(current);
   const lead=globalThis.Q75?.main??lastTrip?.leader??0;
   say(lead<3?lead:0);
   const names={
     hqMissions:['Chọn đội','Đội hình và tập luyện','map'],hqBag:['Kho đồ','Cứu thương · Đồ đi săn','bag'],
     hqCards:['Đấu bài','Tiêu Bản Chiến','cards'],
     hqFriends:['Quan hệ','Cư dân khu phố','book'],hqHome:['Về đảo','Đảo 08','home']
   };
   for(const b of stations.querySelectorAll('button')){
     const item=names[b.id];
     if(item){
       b.querySelector('b').textContent=item[0];b.querySelector('span').textContent=item[1];
     }
     b.insertAdjacentHTML('afterbegin',ink(item?.[2]||'tape'));
   }
   if(globalThis.Q444Skins?.open){
     const b=document.createElement('button');b.id='hqSkin';b.type='button';
     const outfits=globalThis.Q82?.outfits()||[];
     const count=outfits.length?outfits.filter(x=>x.owned).length+'/'+outfits.length+' đã mở':'Bộ sưu tập';
     b.innerHTML='<i class="posters981" aria-hidden="true"><i data-cover981="thien-dieu-xuan-ve"></i><i data-cover981="xuan-ve"></i><i data-cover981="tiet-thanh-minh"></i></i><b>Trang phục</b><small>'+count+'</small>';
     b.onclick=()=>Q444Skins.open();stations.append(b);
     Q444Skins.refresh();
   }
   const back=by('hqHome');
   if(globalThis.Q72Life)back.onclick=()=>{menu();Q72Life.open(true)};
   stations.append(back);
 }

 function board(){
   const grid=panel.querySelector('.ldContractGrid');
   if(!grid)return;
   const filters=panel.querySelector('.hdFilters'), order=by('demOrder'), note=panel.querySelector('.hdNote');
   if(note){
     const ranks=note.querySelectorAll('b');
     if(ranks.length===2) note.textContent='Hạng đội '+ranks[0].textContent+'　·　Nhận hợp đồng đến hạng '+ranks[1].textContent;
   }
   if(order){
     order.innerHTML=ink('tape')+'<strong>NHIỄU SÓNG</strong><span>3 khu vực</span>'+ink('next');
     (note||filters||grid).before(order);
   }
   const music=panel.querySelector('.b4disc');
   if(music){
     const more=document.createElement('details');more.className='music57';
     more.innerHTML='<summary>ĐĨA 444　·　NHIỆM VỤ NHẠC</summary>';
     music.before(more);more.append(music);
   }
   const leader=panel.querySelector('.ldSquad b');
   if(leader)leader.textContent=leader.textContent.replace('MAIN:','DẪN ĐỘI ·');
   if(by('ldSwap'))by('ldSwap').textContent='ĐỔI ĐỘI';
   // Photos are assigned once per offer in hopdong444, including on return.
 }
 // Only observe replacement of a native panel, never the animation loop or child HUD values.
 let rendered=null;
 function decorate(){
   const h=panel.querySelector('h2');if(!h||h===rendered)return;
   rendered=h; h.id='panelTitle57';panel.setAttribute('aria-labelledby',h.id);
   const savedBoardScroll=mode==='board'&&panel.dataset.keepBoardScroll!==undefined?Number(panel.dataset.keepBoardScroll):null;
   delete panel.dataset.keepBoardScroll;
   if(savedBoardScroll===null)panel.scrollTop=0;
   if(panel.classList.contains('selection')){selectFeedback();globalThis.Q444Skins?.refresh?.()}
   const stations=panel.querySelector('.ldHQOptions');
   if(stations)headquarters(stations,h);
   if(panel.classList.contains('ldBoard'))board();
   if(mode==='end'&&ldContract){
     // Keep the next actions in reach when several recruits join at once.
     if(panel.querySelector('.results')&&by('db0')){
       const summary=document.createElement('section'),actions=document.createElement('footer');
       summary.className='summary75';summary.tabIndex=0;summary.setAttribute('aria-label','Chi tiết hợp đồng');
       actions.className='actions75';
       for(const el of Array.from(panel.children)){
         if(el===h||el.classList.contains('dialogtag'))continue;
         if(el.matches('button[id^="db"],#a5retry'))actions.append(el);
         else summary.append(el);
       }
       const notice=summary.querySelector('.join75,.trail75');
       if(notice)summary.prepend(notice);
       panel.append(summary,actions);
     }
     lastTrip={leader:active,won:!!ldRewarded&&ldReady(),scans:archive.length};
     const back=by('db0');
     if(back&&back.textContent.includes('TRỤ SỞ'))back.textContent='VỀ TRỤ SỞ XUÂN VỀ';
   }
   if(mode==='pause'&&!by('keo1506')){
     const b=document.createElement('button');b.className='secondary';b.textContent='CÀI ĐẶT';b.onclick=()=>sheet.showModal();
     (by('db0')||h).before(b);
   }
   if(!panel.classList.contains('hidden')){
     h.tabIndex=-1;h.focus({preventScroll:true});
   }
   if(savedBoardScroll!==null)panel.scrollTop=savedBoardScroll;
 }
 new MutationObserver(decorate).observe(panel,{childList:true});
 decorate();
 document.addEventListener('keydown',e=>{
   if(sheet.open){
     e.stopImmediatePropagation();
     return;
   }
   if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing||by('overlay').classList.contains('hidden'))return;
   const k=e.key, active=document.activeElement;
   const onTitle=!title.classList.contains('hidden');
   const step=['ArrowRight','ArrowDown'].includes(k)?1:['ArrowLeft','ArrowUp'].includes(k)?-1:0;
   let target=null, focus=false;
   if(mode==='hq'&&by('room57')&&k==='Escape')target=by('hqHome');
   if(mode==='board'&&k==='Escape')target=by('ldSwap');
   if(onTitle && mode==='menu'){
     const items=entries(),i=items.findIndex(b=>b.classList.contains('hot57'));
     if(step){target=items[(i+step+items.length)%items.length];focus=true}
     else if(k==='Enter'&&active?.tagName!=='BUTTON')target=items[Math.max(0,i)];
   }else if(mode==='select'&&panel.classList.contains('selection')){
     if(k==='Escape')target=by('backSelect');
     if(k==='Enter'&&(active===rendered||active?.matches('.heroCard.chosen')))target=by('enterHero');
     if(step||/^[1-8]$/.test(k)){
       target=by('pick'+(step?(chosen+step+chars.length)%chars.length:Number(k)-1));focus=true;
     }
   }
   if(!target)return;
   e.preventDefault();e.stopImmediatePropagation();
   if(e.repeat&&!step)return;
   if(focus)target.focus();
   if(!onTitle||!focus)target.click();
 },true);
})();

// Only the title screen paints rain. Keep it independent of the game loop and save data.
(() => {
 if (typeof MutationObserver === 'undefined' || !document.body) return;
 const rain = document.getElementById('rain58'), title = document.getElementById('titleScreen');
 if (!rain || !title) return;
 const pen = rain.getContext('2d'), overlay = document.getElementById('overlay');
 if (!pen) return;
 let frame = 0, then = 0, seed = 444, drops = [];
 function roll(){ seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296 }
 function size(){
   const width = title.clientWidth, height = title.clientHeight;
   if(!width || !height) return;
   const ratio = Math.min(1.3,1600/width);
   rain.width = Math.round(width * ratio); rain.height = Math.round(height * ratio);
   drops = Array.from({length:Math.min(210,Math.ceil(width*height/6600))},()=>({
     x:roll(), y:roll(), speed:.35+roll()*.81, len:.006+roll()*.028, a:roll()*.28
   }));
 }
 function draw(now){
   frame = requestAnimationFrame(draw);
   if (now-then < 32) return;
   then=now;
   const w=rain.width,h=rain.height;
   pen.clearRect(0,0,w,h);
   pen.strokeStyle='#c4eeed';
   for(const d of drops){
     const f=(d.y+now*.001*d.speed)%1.04,x=((d.x+.1-f*.072)%1)*w,y=f*h;
     pen.globalAlpha=d.a; pen.lineWidth=.45+d.a*2;
     pen.beginPath();pen.moveTo(x,y);pen.lineTo(x-d.len*w*.072,y+h*d.len);pen.stroke();
   }
 }
 function sync(){
   // 14.7.9: bảng nào đang mở (đảo, phố, Lối về…) cũng phủ kín màn đầu: nghỉ mưa.
   const run=!document.hidden && !document.body.classList.contains('ui57-still') &&
       !title.classList.contains('hidden') && !overlay.classList.contains('hidden') && !document.querySelector('dialog[open]');
   if(run && !frame){size();frame=requestAnimationFrame(draw)}
   if(!run && frame){cancelAnimationFrame(frame);frame=0;pen.clearRect(0,0,rain.width,rain.height)}
 }
 const observer=new MutationObserver(sync);
 for(const el of [document.body,title,overlay])observer.observe(el,{attributes:true,attributeFilter:['class']});
 new MutationObserver(sync).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 window.addEventListener('resize',()=>{if(frame)size()});
 document.addEventListener('visibilitychange',sync);
 sync();
})();

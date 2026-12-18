// QUẬN 444 · 7.8.8 "HƯỚNG DẪN NGƯỜI MỚI".
// 1) BẮT ĐẦU NHANH: 4 thẻ tra cứu trong CÁCH CHƠI.
// 2) LỘ TRÌNH NGƯỜI MỚI: 7 bước tự đánh dấu theo trạng thái thật của game, góc menu chỉ bước kế tiếp.
// 3) CÁCH CHƠI (menu): bảng Điều khiển · Vòng chơi · Mẹo · Lộ trình. Trong trận vẫn mở bảng phím cũ (keys59).
// Không đổi save chính. Lưu ở localStorage 'qt444-huongdan-v1' (taikhoan77 đổi mọi khóa qt444-* theo tài khoản).
// Bài tập thực hành mở khi chơi lần đầu. Các thẻ và la bàn chỉ mở khi được yêu cầu.
(()=>{
'use strict';
const G=globalThis,doc=document,KEY='qt444-huongdan-v1';
if(!doc.defaultView||!doc.body||typeof how!=='function')return;
const by=id=>doc.getElementById(id);
const touch=()=>!!(G.U4&&U4.touch)||doc.body.classList.contains('u4touch');

// ---------- Lưu trữ ----------
function read(){
 const d={v:1,seen:null,hide:0,done:{}};
 try{const r=JSON.parse(localStorage.getItem(KEY)||'null');
  if(r&&typeof r==='object'){
   if(r.seen===0||r.seen===1)d.seen=r.seen;
   d.hide=r.hide?1:0;
   if(r.done&&typeof r.done==='object')for(const k of ['scan','evo','sup'])if(r.done[k])d.done[k]=1;
  }}catch(e){}
 return d}
let S=read();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
// Người chơi cũ: coi như đã xem thẻ, không ép hiện.
if(S.seen==null&&(Number((typeof LD!=='undefined'&&LD?LD.completed:0))||0)>0){S.seen=1;save()}

// ---------- Lộ trình: mỗi bước đọc trạng thái thật ----------
const num=v=>Number(v)||0;
const STEPS=[
 {id:'first',t:'Xong kèo đầu tiên',
  tip:()=>'Nhận kèo → Săn dị thể → hạng F. Chạm Vào trận để dùng đội hiện tại hoặc Đổi đồ & đội để chỉnh.',
  ok:()=>num(LD.completed)>=1},
 {id:'scan',t:'Quét vật chứng nhiệm vụ',
  tip:()=>'Theo mũi tên tới vật chứng rồi '+(touch()?'chạm QUÉT':'bấm E')+'. Lọ xanh thêm loài vào album. Đủ 3 loài sẽ quét lọ xa hơn.',
  ok:()=>!!S.done.scan||(Array.isArray(LD.discovered)&&LD.discovered.length>0)},
 {id:'evo',t:'Hóa thân lần đầu',
  tip:()=>'Đánh trúng liên tục cho đầy thanh lực rồi '+(touch()?'chạm QUÁ TẢI':'bấm Q')+'. Mạnh hơn hẳn trong 13 giây.',
  ok:()=>!!S.done.evo},
 {id:'forge',t:'Nâng cấp ở Xưởng Sắt',
  tip:()=>'Trụ sở → Xưởng Sắt. Cấp đầu chỉ 50 xu + 2 tinh thể, được +7 HP và +2 ATK luôn.',
  ok:()=>Array.isArray(LD.upgrades)&&LD.upgrades.some(n=>num(n)>0)},
 {id:'sup',t:'Gọi đồng đội hỗ trợ',
  tip:()=>'Tối vào Gặp đội, hẹn Linh đi chơi để mời cô ấy vô đội. Có người rồi thì '+(touch()?'chạm chân dung':'bấm 1 hoặc 2')+' lúc bị vây.',
  ok:()=>!!S.done.sup},
 {id:'train',t:'Luyện chiêu một lần',
  tip:()=>'Trụ sở → chọn phòng một người → LUYỆN CHIÊU. Mỗi cấp +5% sát thương khi người đó dẫn đội.',
  ok:()=>{const P=G.Q78Phong;if(!P)return false;for(let i=0;i<6;i++)if(P.level(i)>0)return true;return false}},
 {id:'cards',t:'Thử một ván Bàn bài',
  tip:()=>'Trụ sở → Bàn bài. Đấu 5 lượt bằng lá đang có, thắng ván được thêm 20 xu.',
  ok:()=>num(LD.duels)>0}
];
function status(){
 S=read();
 const done=STEPS.map(s=>{try{return !!s.ok()}catch(e){return false}});
 const next=done.indexOf(false);
 return {done,next,count:done.filter(Boolean).length,all:next<0};
}

// ---------- Ghi nhận trong trận (không đổi luật chơi) ----------
function mark(k){if(S.done[k])return;S=read();if(S.done[k])return;S.done[k]=1;save();paintPill()}
let userAt=-1e9;
const now=()=>performance.now();
addEventListener('keydown',e=>{if(e.key==='1'||e.key==='2')userAt=now()},true);
addEventListener('pointerdown',e=>{if(e.target?.closest?.('[data-sup],#supportDock button,[id^=support]'))userAt=now()},true);
if(typeof support==='function'){
 const sup0=support;
 support=function(i){
  const before=typeof supportCD!=='undefined'?supportCD[i]:0;
  const r=sup0.apply(this,arguments);
  try{if(!G.Q59Tap?.active&&now()-userAt<600&&!(before>0)&&supportCD[i]>0)mark('sup')}catch(e){}
  return r};
}
setInterval(()=>{
 try{
  if(mode==='play'&&!G.Q59Tap?.active){
   if(typeof over!=='undefined'&&over>0)mark('evo');
   if(typeof archive!=='undefined'&&archive.length>0)mark('scan');
  }
  if(mode==='menu')tickMenu();else hidePill();
 }catch(e){}
},400);

// ---------- Nội dung ----------
const PC=[
 ['W A S D · mũi tên','Đi 8 hướng · giữ Shift để chạy'],
 ['J (giữ)','Đánh, tự nhắm con gần nhất'],
 ['K','Lướt né, lúc lướt không dính đòn'],
 ['E','Quét tiêu bản · nói chuyện'],
 ['Space','Nhảy'],
 ['Q','Hóa thân khi thanh lực đầy'],
 ['1 · 2','Gọi đồng đội (khi có)'],
 ['U · I','U ra chiêu. Mở I ở Nhiệm vụ → Chiêu.'],
 ['H','Túi cứu thương'],
 ['T · N','Bảng mục tiêu · tự đi tới mục tiêu'],
 ['Esc · ?','Tạm dừng · bảng phím']
];
const PHONE=[
 ['Cần bên trái','Kéo để đi, kéo sát mép để chạy'],
 ['ĐÁNH (giữ)','Tự nhắm quái. Chiêu ở ngay trên.'],
 ['»','Lướt né, lúc lướt không dính đòn'],
 ['QUÉT','Quét tiêu bản · nói chuyện'],
 ['NHẢY','Nhảy'],
 ['QUÁ TẢI','Hiện ra khi đủ lực · hóa thân'],
 ['Chân dung','Trên cần trái, chạm để gọi hỗ trợ'],
 ['Ô chiêu','Mở ô 2 ở Nhiệm vụ → Chiêu. Có thể gắn một tiêu bản đặc biệt.'],
 ['Thanh mục tiêu','Chạm để xem danh sách. Giữ nửa giây để tự đi.'],
 ['☰','Tạm dừng']
];
const PC_SHORT=[PC[0],PC[1],PC[2],PC[3],PC[5],PC[10]];
const PHONE_SHORT=[PHONE[0],PHONE[1],PHONE[2],PHONE[3],PHONE[5],PHONE[9]];
// The first Monday is one example. Later weeks have their own mysteries.
const LOOP=[
 ['Sáng','<b>Nhận kèo → Săn dị thể</b>. Chọn hạng F rồi bấm <b>Vào trận</b>. Thắng được 1 manh mối.'],
 ['Tối','Chạm lời hẹn <b>Thu âm</b> với Tín. Giữ âm hiện trường chọn sẵn rồi bấm <b>Thu</b> để thêm 1 manh mối.'],
 ['Từ mai','Ghim việc ở <b>Mục tiêu</b>. Đào đá lấy tinh thể. Có bản thu và 2 tiếng tăm thì <b>Diễn live</b> để tăng 10% sức đánh cho kèo sau.']
];
const TIPS=[
 ['Một ngày không đánh nhau','Sáng giao cơm lấy 24 xu. Tối gặp người đã hẹn để có 1 manh mối. Nếu giao cơm sáng thứ Hai đầu tiên, tối gặp dì Hạnh.'],
 ['Nhận kèo','Chụp ảnh, đào đá, giao cơm hoặc phát tờ rơi đủ 3 lần để mở bộ Tôn Đản. Chạm Mục tiêu trên đảo để xem tiến độ và mặc thử.'],
 ['Đào đá cùng Linh','Ba mảnh đổi được 1 tinh thể. Nâng cấp đầu ở Xưởng Sắt tốn 2 tinh thể và 50 xu. Luyện chiêu đầu tốn 4 tinh thể.'],
 ['Chọn hạng vừa sức','Đánh nhanh ở menu để tập mà giữ lượt trên đảo. Chọn F để kiếm mẫu. Lên E, thử đánh vào điểm yếu. Hạng S cần giữ vòng và nạp trạm giữa lúc giao tranh.'],
 ['Quét trước, đánh sau',()=>(touch()?'Chạm QUÉT':'Bấm E')+' để đánh dấu quái trong 5 giây. Quái khựng lại và nhận thêm 25% sát thương.'],
 ['Thấy vệt đỏ là né',()=>'Vệt đỏ dưới đất là đòn sắp tới. '+(touch()?'Chạm »':'Bấm K')+' lướt ngang qua. Lướt tốn năng lượng, đừng bấm bừa.'],
 ['Đánh quái bay',()=>'Giữ '+(touch()?'ĐÁNH':'J')+' để tự ngắm. Duy nhảy đánh hoặc chờ nó đáp. Linh có thể bắn khi nó còn bay.'],
 ['Hóa thân đúng lúc','Đánh trúng ít nhất 4 đòn và nạp đầy lực để hóa thân 13 giây. Để dành lúc đông quái hoặc gặp trùm.'],
 ['Đồng đội tới dần','Tối vào Gặp đội, hẹn Linh đi chơi để mở cô ấy. Để mở Dũng, thắng thêm 2 kèo và quét quái sống trong cả hai. Hỗ trợ có hồi chiêu, giữ cho lúc bị vây.'],
 ['Tinh thể trong kèo',()=>'Tinh thể lượm trong kèo chỉ vô túi khi chốt thắng. Mang Túi cứu thương thì '+(touch()?'chạm nút túi':'bấm H')+' hồi 35 HP, mỗi kèo một lần.'],
 ['Ống kính phân tích','Quét vật chứng rồi thắng để nhận nghiên cứu. Đủ 6 điểm, ghé Kho đồ nhận ống kính miễn phí.'],
 ['Điểm nhịp','Làm mục tiêu phụ để cộng 500 điểm một lần. Hạng nhịp càng cao, thắng càng nhiều xu. Lướt né sát đòn giúp giữ chuỗi.']
];

// ---------- Thẻ BẮT ĐẦU NHANH ----------
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rows=list=>'<dl class="keys78">'+list.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';
function dayHTML(){
 return '<div class="day78"><h3>Thứ Hai đầu tiên · Mỗi ngày 2 lượt</h3><dl>'+
  LOOP.map(([name,tip])=>'<div><dt>'+name+'</dt><dd>'+tip+'</dd></div>').join('')+
  '</dl><p><b>Tối Chủ nhật</b> · Nghe Tín trên <b>Radio 444</b>. Tuần đầu, 2 manh mối giữ quán cô Tư, 4 cứu cả hẻm.</p></div>';
}
function collectionHTML(){
 const c=G.Q72Life.collection();
 const rows=[
  ['Bài nhạc',c.songs,c.totalSongs,'Thu âm để mở nhạc QUÁI! lêDUY.'],
  ['Nhân vật',c.heroes,c.totalHeroes,!G.Q75.unlocked(2)?'Hẹn Linh đi chơi một tối.':'Xem cách mở từng người ở Mục tiêu.'],
  ['Hồ sơ quái',c.samples,c.totalSamples,'Hạ quái, quét lọ xanh để lưu tiêu bản.']
 ];
 return '<div class="collect78"><h3>Sưu tầm trọn bộ Quận 444</h3><dl>'+
  rows.map(([label,n,total,tip])=>'<div><dt>'+label+' <strong>'+n+'/'+total+'</strong></dt><dd>'+(n===total?'Đã đủ bộ':tip)+'</dd></div>').join('')+
  '</dl></div>';
}
const CARDS=[
 ()=>['QUẬN 444 LÀ GÌ?','<p class="lead78">Cô Tư vẫn bán cơm, nhưng giấy tờ ghi cô và cả hẻm đã chết. Gom 4 manh mối để Tín lên đài chặn xe ủi tối Chủ nhật.</p><p>Mở màn với Lê Duy. Dành một tối đi chơi với Linh để mở cô ấy. Vào Mục tiêu để xem cách mở những người còn lại.</p>'],
 ()=>[touch()?'ĐIỀU KHIỂN CẢM ỨNG':'PHÍM CHIẾN ĐẤU',rows(touch()?PHONE_SHORT:PC_SHORT)+'<p class="small78">Bảng đầy đủ nằm trong CÁCH CHƠI.</p>'],
 ()=>['MỘT NGÀY TRÊN ĐẢO',dayHTML()],
 ()=>['ĐÍCH ĐẾN CỦA BẠN',collectionHTML()+'<p>Muốn mở bài ở Phòng thu? Tăng sáng tạo bằng cách chụp quái, tăng tiếng tăm bằng cách phát tờ rơi. Thu âm tăng cả hai.</p>']
];
const quick=doc.createElement('dialog');quick.id='hd78quick';quick.setAttribute('aria-labelledby','hd78qh');
doc.body.appendChild(quick);
let card=0;
function paintCard(){
 const [h,body]=CARDS[card](),last=card===CARDS.length-1;
 quick.innerHTML='<header><span>BẮT ĐẦU NHANH · '+(card+1)+'/'+CARDS.length+'</span><button type="button" class="skip78" id="hd78skip">Bỏ qua</button></header>'+
  '<h2 id="hd78qh">'+h+'</h2><div class="body78">'+body+'</div>'+
  '<nav class="dots78" aria-hidden="true">'+CARDS.map((_,i)=>'<i'+(i===card?' class="on"':'')+'></i>').join('')+'</nav>'+
  '<footer>'+(card?'<button type="button" id="hd78back" class="ghost78">Trở lại</button>':'<span></span>')+
  (last?'<button type="button" id="hd78later" class="ghost78">Để sau</button><button type="button" id="hd78go" class="go78">CHƠI NGAY</button>':'<button type="button" id="hd78next" class="go78">Tiếp</button>')+'</footer>';
 by('hd78skip').onclick=()=>closeQuick();
 if(by('hd78back'))by('hd78back').onclick=()=>{card--;paintCard()};
 if(by('hd78next'))by('hd78next').onclick=()=>{card++;paintCard()};
 if(by('hd78later'))by('hd78later').onclick=()=>closeQuick();
 if(by('hd78go'))by('hd78go').onclick=()=>{closeQuick();if(mode==='menu')by('start')?.click()};
 (by('hd78next')||by('hd78go'))?.focus({preventScroll:true});
}
function closeQuick(){S=read();S.seen=1;save();if(quick.open)quick.close();paintPill()}
quick.addEventListener('cancel',()=>{S=read();S.seen=1;save();setTimeout(paintPill)});
function openQuick(){
 if(guide.open)guide.close();
 card=0;paintCard();
 try{if(typeof clearKeys==='function')clearKeys()}catch(e){}
 if(!quick.open)quick.showModal();
}

// ---------- CÁCH CHƠI ----------
const guide=doc.createElement('dialog');guide.id='hd78guide';guide.setAttribute('aria-labelledby','hd78gh');
doc.body.appendChild(guide);
const TABS=[['keys','Điều khiển'],['loop','Vòng chơi'],['tips','Mẹo'],['road','Lộ trình']];
let tab='loop';
function roadHTML(){
 const st=status();
 const items=STEPS.map((s,i)=>{
  const d=st.done[i],cur=i===st.next,ahead=!d&&!cur&&i>st.next+1;
  return '<li class="'+(d?'done78':cur?'next78':ahead?'far78':'soon78')+'"><i aria-hidden="true">'+(d?'✓':i+1)+'</i><div><b>'+(ahead?'Mở sau':s.t)+'</b>'+
   (cur?'<span>'+esc(s.tip())+'</span>':'')+'</div>'+(d?'<em class="sr78">xong</em>':'')+'</li>'}).join('');
 return '<p class="small78">'+(st.all?'Xong hết lộ trình. Giờ muốn chơi gì thì chơi.':'Xong '+st.count+'/'+STEPS.length+' · tự đánh dấu khi bạn làm được.')+'</p><ol class="road78">'+items+'</ol>'+
  '<button type="button" id="hd78hide" class="ghost78 wide78">'+(S.hide?'Hiện lộ trình ở menu':'Ẩn lộ trình khỏi menu')+'</button>';
}
function tabHTML(){
 if(tab==='keys')return rows(touch()?PHONE:PC)+'<button type="button" id="hd78full" class="ghost78 wide78">Bảng phím đầy đủ</button>';
 if(tab==='loop')return dayHTML()+collectionHTML();
 if(tab==='tips')return '<ol class="tips78">'+TIPS.map(([h,t])=>'<li><b>'+esc(h)+'</b><span>'+esc(typeof t==='function'?t():t)+'</span></li>').join('')+'</ol>';
 return roadHTML();
}
function paintGuide(){
 guide.dataset.tab=tab;
 guide.innerHTML='<header><span>CÁCH CHƠI</span></header><h2 id="hd78gh">'+TABS.find(t=>t[0]===tab)[1]+'</h2>'+
  '<nav class="tabs78" role="tablist" aria-label="Mục hướng dẫn">'+TABS.map(([id,n])=>'<button type="button" role="tab" id="hd78tab-'+id+'" aria-selected="'+(id===tab)+'">'+n+'</button>').join('')+'</nav>'+
  '<section class="body78" role="tabpanel">'+tabHTML()+'</section>'+
  '<footer><button type="button" id="hd78again" class="go78">Tập chiến đấu</button>'+
  (tab==='loop'?'<button type="button" id="hd78cards" class="ghost78">Thẻ nhanh</button>':'')+
  '<button type="button" id="hd78done" class="ghost78">Xong</button></footer>';
 for(const [id] of TABS)by('hd78tab-'+id).onclick=()=>{tab=id;paintGuide();by('hd78tab-'+id)?.focus({preventScroll:true})};
 by('hd78done').onclick=()=>guide.close();
 by('hd78again').onclick=()=>{
  if(!G.Q80Training)return openQuick();
  guide.close();G.Q80Training.replay();
 };
 if(by('hd78cards'))by('hd78cards').onclick=openQuick;
 if(by('hd78full'))by('hd78full').onclick=()=>{guide.close();how0(false)};
 if(by('hd78hide'))by('hd78hide').onclick=()=>{S=read();S.hide=S.hide?0:1;save();paintGuide();paintPill()};
}
guide.addEventListener('close',()=>paintPill());
function openGuide(which){
 if(quick.open)quick.close();
 tab=which||'loop';paintGuide();
 try{if(typeof clearKeys==='function')clearKeys()}catch(e){}
 if(!guide.open)guide.showModal();
 by('hd78tab-'+tab)?.focus({preventScroll:true});
}
// Menu: bảng mới. Trong trận / tạm dừng: bảng phím cũ (keys59).
const how0=how;
how=function(fromGame=false){
 if(fromGame||mode==='play'||mode==='pause')return how0.apply(this,arguments);
 openGuide('loop');
};

// ---------- Góc menu: bước kế tiếp ----------
const title=by('titleScreen');
const pill=doc.createElement('button');pill.type='button';pill.id='hd78pill';pill.hidden=true;
// Keep the first action stable while the player chooses how to start.
const start=by('start');
pill.onclick=()=>{if(!menuFree())return;if(G.Q80Training?.pending())start.click();else openGuide('road')};
title?.appendChild(pill);
function menuFree(){
 return mode==='menu'&&title&&!title.classList.contains('hidden')&&!by('overlay')?.classList.contains('hidden')&&
  !doc.querySelector('dialog[open]')&&by('dialog')?.classList.contains('hidden')!==false;
}
function hidePill(){if(!pill.hidden)pill.hidden=true;start?.classList.remove('tourMenu795')}
function place(){
 const t=title.getBoundingClientRect(),k=t.width/(title.offsetWidth||t.width)||1;
 const nav=by('nav57')?.getBoundingClientRect(),chip=by('open77')?.getBoundingClientRect();
 const portrait=innerHeight>innerWidth;
 pill.style.removeProperty('right');
 if(!portrait&&nav&&nav.width){
  const left=(nav.right-t.left)/k+12,width=Math.max(150,Math.min(250,t.width/k-left-16));
  const foot=title.querySelector('.ldTitleFooter')?.getBoundingClientRect();
  const limit=foot?.height&&t.left+k*(left+width)>foot.left?foot.top-9:nav.bottom;
  const bottom=(t.bottom-Math.min(limit,nav.bottom))/k;
  pill.style.left=left+'px';pill.style.top='auto';pill.style.bottom=bottom+'px';pill.style.width=width+'px';
 }else if(chip&&chip.width){
  const left=(chip.right-t.left)/k+8,top=(chip.top-t.top)/k;
  pill.style.left=left+'px';pill.style.bottom='auto';pill.style.top=top+'px';pill.style.width=Math.max(150,Math.min(260,t.width/k-left-(t.right-chip.right>40?25:12)))+'px';
 }else{pill.style.left='16px';pill.style.top='60px';pill.style.bottom='auto';pill.style.width='240px'}
}
let shownKey='';
function paintPill(){
 if(!title)return;
 const st=status();
 if(st.all||S.hide||!menuFree()){hidePill();return}
 if(G.Q80Training?.pending()){
  if(shownKey!=='intro'){
   shownKey='intro';pill.innerHTML='<small>Tập chiến đấu</small><b>Không mất lượt</b>';
   pill.setAttribute('aria-label','Tập chiến đấu · Không mất lượt');
  }
  start.classList.add('tourMenu795');pill.hidden=false;place();return;
 }
 start?.classList.remove('tourMenu795');
 const s=STEPS[st.next],key=st.next+'|'+st.count;
 if(shownKey!==key){
  shownKey=key;
  pill.innerHTML='<small>LỘ TRÌNH '+st.count+'/'+STEPS.length+'</small><b>'+esc(s.t)+'</b><span class="bar78" aria-hidden="true"><i style="width:'+Math.round(100*st.count/STEPS.length)+'%"></i></span>';
  pill.setAttribute('aria-label','Lộ trình người mới · '+st.count+' trên '+STEPS.length+' · việc kế tiếp: '+s.t);
 }
 pill.hidden=false;place();
}
function tickMenu(){paintPill()}
addEventListener('resize',()=>{if(!pill.hidden)place()});
setTimeout(paintPill,50);

G.Q78HuongDan=Object.freeze({KEY,STEPS:STEPS.map(s=>s.id),TIPS:TIPS.map(t=>t[0]),status,openQuick,openGuide,
 get state(){return JSON.parse(JSON.stringify(read()))},reload(){S=read();shownKey='';paintPill()},mark});
})();

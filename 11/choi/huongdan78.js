// QUẬN 444 · HƯỚNG DẪN NGƯỜI MỚI.
// 1) BẮT ĐẦU NHANH: 4 thẻ tra cứu trong CÁCH CHƠI.
// 2) LỘ TRÌNH NGƯỜI MỚI: 7 bước tự đánh dấu theo trạng thái thật của game, xem trong Cách chơi trên đảo.
// 3) CÁCH CHƠI (đảo): bảng Điều khiển · Vòng chơi · Mẹo · Lộ trình. Trong trận vẫn mở bảng phím cũ (keys59).
// Không đổi save chính. Lưu ở localStorage 'qt444-huongdan-v1' (taikhoan77 đổi mọi khóa qt444-* theo tài khoản).
// Bài tập, các thẻ và la bàn chỉ mở khi được yêu cầu.
(()=>{
'use strict';
const G=globalThis,doc=document,KEY='qt444-huongdan-v1';
if(!doc.defaultView||!doc.body||typeof how!=='function')return;
const by=id=>doc.getElementById(id);
const touch=()=>!!(G.U4&&U4.touch)||doc.body.classList.contains('u4touch');

// ---------- Lưu trữ ----------
function read(){
 const d={v:1,seen:null,hide:0,done:{}};
 try{const r=JSON.parse(Q98Save.local.getItem(KEY)||'null');
  if(r&&typeof r==='object'){
   if(r.seen===0||r.seen===1)d.seen=r.seen;
   d.hide=r.hide?1:0;
   if(r.done&&typeof r.done==='object')for(const k of ['scan','evo','sup'])if(r.done[k])d.done[k]=1;
  }}catch(e){}
 return d}
let S=read();
function save(){try{Q98Save.local.setItem(KEY,JSON.stringify(S))}catch(e){}}
// Người chơi cũ: coi như đã xem thẻ, không ép hiện.
if(S.seen==null&&(Number((typeof LD!=='undefined'&&LD?LD.completed:0))||0)>0){S.seen=1;save()}

// ---------- Lộ trình: mỗi bước đọc trạng thái thật ----------
const num=v=>Number(v)||0;
const STEPS=[
 {id:'first',t:'Thắng kèo Săn quái',
  tip:()=>'Trên đảo, mở Nhận kèo. Tìm hồ sơ Săn quái hạng F rồi bấm Vào trận. Thắng để lấy 1 dấu tuần.',
  ok:()=>num(LD.completed)>=1},
 {id:'scan',t:'Quét vật chứng nhiệm vụ',
  tip:()=>'Theo mũi tên tới vật chứng rồi '+(touch()?'chạm QUÉT':'bấm E')+'. Lọ xanh thêm loài vào album. Đủ 3 loài sẽ quét lọ xa hơn.',
  ok:()=>!!S.done.scan||(Array.isArray(LD.discovered)&&LD.discovered.length>0)},
 {id:'evo',t:'Hóa thân lần đầu',
  tip:()=>'Đánh trúng liên tục cho đầy thanh lực rồi '+(touch()?'chạm QUÁ TẢI':'bấm Q')+'. Mạnh hơn hẳn trong 13 giây.',
  ok:()=>!!S.done.evo},
 {id:'forge',t:'Nâng cấp nhân vật',
  tip:()=>{const p=ldForgeQuote(0);return 'Xưởng Sắt → chọn một người → Nâng chỉ số. Cấp đầu cần '+p.coins+' xu và '+p.crystals+' tiêu bản. Xem mức tăng trước khi rèn.'},
  ok:()=>Array.isArray(LD.upgrades)&&LD.upgrades.some(n=>num(n)>0)},
 {id:'sup',t:'Gọi đồng đội hỗ trợ',
  tip:()=>G.Q75.unlocked(2)?'Khi bị vây, '+(touch()?'chạm chân dung':'bấm 1 hoặc 2')+' để gọi hỗ trợ.':'Thắng 2 kèo Săn quái để Linh vào đội. Trong trận sau, '+(touch()?'chạm chân dung Linh':'bấm phím hỗ trợ dưới chân dung Linh')+' để gọi cô ấy.',
  ok:()=>!!S.done.sup},
 {id:'train',t:'Luyện chiêu một lần',
  tip:()=>'Xưởng Sắt → chọn một người → Nhánh luyện. Đọc tác dụng và giá của cả hai nhánh trước khi chọn. Mỗi tầng chỉ học một nhánh.',
  ok:()=>{const P=G.Q78Phong;if(!P)return false;for(let i=0;i<6;i++)if(P.level(i)>0)return true;return false}},
 {id:'cards',t:'Thử một ván Bàn bài',
  tip:()=>'Trụ sở → Bàn bài. Dùng thẻ đã có để đấu điểm. Thắng ván được thêm xu.',
  ok:()=>num(LD.duels)>0}
];
function status(){
 S=read();
 const done=STEPS.map(s=>{try{return !!s.ok()}catch(e){return false}});
 const next=done.indexOf(false);
 return {done,next,count:done.filter(Boolean).length,all:next<0};
}

// ---------- Ghi nhận trong trận (không đổi luật chơi) ----------
function mark(k){if(S.done[k])return;S=read();if(S.done[k])return;S.done[k]=1;save()}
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
 }catch(e){}
},400);

// ---------- Nội dung ----------
const PC=[
 ['W A S D · mũi tên','Đi 8 hướng · giữ Shift để chạy'],
 ['J (giữ)','Đánh, tự nhắm con gần nhất'],
 ['K','Lướt né, lúc lướt không dính đòn'],
 ['E','Quét dấu vết · nói chuyện'],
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
 ['QUÉT','Quét dấu vết · nói chuyện'],
 ['NHẢY','Nhảy'],
 ['QUÁ TẢI','Hiện ra khi đủ lực · hóa thân'],
 ['Chân dung','Trên cần trái, chạm để gọi hỗ trợ'],
 ['Ô chiêu','Mở ô 2 ở Nhiệm vụ → Chiêu. Có thể gắn một tiêu bản đặc biệt.'],
 ['Thanh mục tiêu','Chạm để xem danh sách. Giữ nửa giây để tự đi.'],
 ['☰','Tạm dừng']
];
const PC_SHORT=[PC[0],PC[1],PC[2],PC[3],PC[5],PC[10]];
const PHONE_SHORT=[PHONE[0],PHONE[1],PHONE[2],PHONE[3],PHONE[5],PHONE[9]];
const LOOP=[
 ['Cốt truyện','Bấm <b>Cốt truyện</b> trên đảo để xem chương hiện tại và việc cần làm.','Có 28 ngày để tới gặp <b>Mắt Xanh</b>. Thắng thì đi tới, thua kèo thì lùi một ngày.','Thua trùm truyện thì lùi hai ngày rồi đánh lại. Tiền và đồ vẫn giữ.'],
 ['Chọn','Chạm <b>Nhận kèo</b> để xem 3 hồ sơ.','Chọn <b>Bốc lại</b> để đổi kèo.','Chạm <b>Việc lẻ</b> để chọn thẳng một trong 4 việc.'],
 ['Lượt','<b>1 lượt sáng</b> và <b>1 lượt tối</b>.','Mỗi kèo tốn 1 lượt.','Xem hồ sơ miễn phí.'],
 ['Tuần','Thắng một kèo săn hoặc một việc lẻ được <b>1 dấu</b>.','Đủ <b>4 dấu</b>, về đảo nhận thưởng.','Chọn tiền hoặc tiêu bản. Kèo săn tới thêm 10% sát thương.']
];
const TIPS=[
 ['Chọn kèo theo phần thưởng','Săn quái để lên cấp. Trong Việc lẻ, săn ảnh và đào B3 cho tiêu bản. Giao cơm và phát tờ rơi cho xu.'],
 ['Lên hạng từ F đến S','Săn ảnh, đào B3, giao cơm và phát tờ rơi có hạng riêng. Càng hoàn thành nhiều lần, kèo đó càng khó và thưởng càng cao.'],
 ['Đào B3','Đọc gợi ý. Sau mỗi nhát, để ý tiếng dội từ ô vừa đào. Trúng nhận tiêu bản và 1 dấu tuần. Trượt cả 5 là trắng tay. Hạng càng cao, càng nhiều ô.'],
 ['Radio 444','Mở Radio 444 trên đảo để nghe lại những bài đã mở.'],
 ['Mở trang phục','Hoàn thành tổng cộng 3 việc trong Săn ảnh, Đào B3, Giao cơm hoặc Phát tờ rơi để mở Hip Hop. Mở Mục tiêu → Nhiệm vụ → Phần thưởng để xem từng bộ.'],
 ['Chọn hạng vừa sức','Tập Săn quái ở Đánh nhanh để giữ lượt trên đảo. Chọn F để kiếm mẫu. Lên E, thử đánh vào điểm yếu. Hạng S cần giữ vòng và nạp trạm giữa lúc giao tranh.'],
 ['Quét trước, đánh sau',()=>(touch()?'Chạm QUÉT':'Bấm E')+' để đánh dấu quái trong 5 giây. Quái khựng lại và nhận thêm 25% sát thương.'],
 ['Thấy vệt đỏ là né',()=>'Vệt đỏ dưới đất là đòn sắp tới. '+(touch()?'Chạm »':'Bấm K')+' lướt ngang qua. Lướt tốn năng lượng, đừng bấm bừa.'],
 ['Đánh quái bay',()=>'Giữ '+(touch()?'ĐÁNH':'J')+' để tự ngắm. Nếu đánh cận chiến, hãy nhảy đánh hoặc chờ quái đáp xuống.'],
 ['Hóa thân đúng lúc','Đánh trúng ít nhất 4 đòn và nạp đầy lực để hóa thân 13 giây. Để dành lúc đông quái hoặc gặp trùm.'],
 ['Thêm đồng đội','Linh tự vào đội sau 2 kèo Săn quái thắng lợi. Để có Dũng, thắng thêm 2 kèo và quét trúng ít nhất một quái hoặc vật chứng trong mỗi kèo.'],
 ['Xưởng Sắt',()=>'Nhặt lọ và quét dấu vết để lấy tiêu bản. Săn ảnh và đào ở B3 cũng có thưởng. Rèn lần đầu cho mỗi người tăng 3% máu cả đội. Sổ loài vẫn giữ mọi mẫu đã ghi.'],
 ['Tiêu bản trong kèo',()=>'Tiêu bản lượm trong kèo chỉ vô túi khi chốt thắng. Mỗi kèo có sẵn túi cứu thương. Muốn dùng sớm, '+(touch()?'chạm nút túi':'bấm H')+' hồi 35 HP, mỗi kèo một lần.'],
 ['Đổi trang phục','Chọn kèo săn, chạm người dẫn đội hoặc hỗ trợ rồi chọn Đổi skin. Mặc bộ đã mở, đóng tủ và bấm Vào trận.'],
 ['Điểm nhịp','Làm mục tiêu phụ để cộng 500 điểm một lần. Hạng nhịp càng cao, thắng càng nhiều xu. Lướt né sát đòn giúp giữ chuỗi.']
];

// ---------- Thẻ BẮT ĐẦU NHANH ----------
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rows=list=>'<dl class="keys78">'+list.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';
function dayHTML(){
 return '<div class="day78"><h3>Chơi một tuần trên đảo</h3><dl>'+
  LOOP.map(([name,...tips])=>'<div><dt>'+name+'</dt><dd>'+tips.map(line=>'<span>'+line+'</span>').join(' ')+'</dd></div>').join('')+
  '</dl><p>Hết tối Chủ nhật, <b>Tổng kết tuần</b> tự mở. Chọn <b>Sang tuần</b> để chơi tiếp.</p></div>';
}
function collectionHTML(){
 const c=G.Q72Life.collection();
 const rows=[
  ['Bài nhạc',c.songs,c.totalSongs,'Săn ảnh hoặc phát tờ rơi để mở nhạc.'],
  ['Nhân vật',c.heroes,c.totalHeroes,!G.Q75.unlocked(2)?'Thắng 2 kèo Săn quái để Linh vào đội.':'Xem cách mở từng người ở Mục tiêu.'],
  ['Hồ sơ quái',c.samples,c.totalSamples,'Hạ quái, quét lọ xanh để lưu tiêu bản.']
 ];
 return '<div class="collect78"><h3>Sưu tầm trọn bộ Quận 444</h3><dl>'+
  rows.map(([label,n,total,tip])=>'<div><dt>'+label+' <strong>'+n+'/'+total+'</strong></dt><dd>'+(n===total?'Đã đủ bộ':tip)+'</dd></div>').join('')+
  '</dl></div>';
}
const CARDS=[
 ()=>['BẮT ĐẦU TỪ ĐÂU?','<p class="lead78">Trên đảo, chạm <b>Nhận kèo</b> để phóng gần, chạm lần nữa để xem 3 hồ sơ. Thắng 2 kèo <b>Săn quái</b> để Linh vào đội.</p><p>Muốn đổi nhịp? Mở <b>Việc lẻ</b>. Săn ảnh hoặc đào B3 lấy tiêu bản. Giao cơm hoặc phát tờ rơi kiếm xu.</p>'],
 ()=>[touch()?'ĐIỀU KHIỂN CẢM ỨNG':'PHÍM CHIẾN ĐẤU',rows(touch()?PHONE_SHORT:PC_SHORT)+'<p class="small78">Bảng đầy đủ nằm trong CÁCH CHƠI.</p>'],
 ()=>['BỐN DẤU MỖI TUẦN',dayHTML()],
 ()=>['SƯU TẦM',collectionHTML()+'<p>Ghé <b>Radio 444</b> trên đảo để nghe lại các bài đã mở.</p>']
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
function closeQuick(){S=read();S.seen=1;save();if(quick.open)quick.close()}
quick.addEventListener('cancel',()=>{S=read();S.seen=1;save()});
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
 return '<p class="small78">'+(st.all?'Xong hết lộ trình. Giờ muốn chơi gì thì chơi.':'Xong '+st.count+'/'+STEPS.length+' · tự đánh dấu khi bạn làm được.')+'</p><ol class="road78">'+items+'</ol>';
}
function tabHTML(){
 if(tab==='keys')return rows(touch()?PHONE:PC)+'<button type="button" id="hd78full" class="ghost78 wide78">Bảng phím đầy đủ</button>';
 if(tab==='loop')return dayHTML()+collectionHTML();
 if(tab==='tips')return '<button type="button" id="hd78cards" class="ghost78 wide78">Xem thẻ bắt đầu nhanh</button><ol class="tips78">'+TIPS.map(([h,t])=>'<li><b>'+esc(h)+'</b><span>'+esc(typeof t==='function'?t():t)+'</span></li>').join('')+'</ol>';
 return roadHTML();
}
function paintGuide(){
 guide.dataset.tab=tab;
 guide.innerHTML='<header><span>CÁCH CHƠI</span></header><h2 id="hd78gh">'+TABS.find(t=>t[0]===tab)[1]+'</h2>'+
  '<nav class="tabs78" role="tablist" aria-label="Mục hướng dẫn">'+TABS.map(([id,n])=>'<button type="button" role="tab" id="hd78tab-'+id+'" aria-selected="'+(id===tab)+'">'+n+'</button>').join('')+'</nav>'+
  '<section class="body78" role="tabpanel">'+tabHTML()+'</section>'+
  '<footer><button type="button" id="hd78again" class="go78">Tập chiến đấu</button>'+
  (tab==='loop'?'<button type="button" id="hd78tour" class="ghost78">Dẫn đường</button>':'')+
  '<button type="button" id="hd78done" class="ghost78">Xong</button></footer>';
 for(const [id] of TABS)by('hd78tab-'+id).onclick=()=>{tab=id;paintGuide();by('hd78tab-'+id)?.focus({preventScroll:true})};
 by('hd78done').onclick=()=>guide.close();
 by('hd78again').onclick=()=>{
  if(!G.Q80Training)return openQuick();
  guide.close();G.Q80Training.replay();
 };
 if(by('hd78cards'))by('hd78cards').onclick=openQuick;
 if(by('hd78tour'))by('hd78tour').onclick=()=>guide.close('tour92');
 if(by('hd78full'))by('hd78full').onclick=()=>{guide.close();how0(false)};
}
function openGuide(which){
 if(quick.open)quick.close();
 guide.returnValue='';tab=which||'loop';paintGuide();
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

G.Q78HuongDan=Object.freeze({KEY,STEPS:STEPS.map(s=>s.id),TIPS:TIPS.map(t=>t[0]),status,openQuick,openGuide,
 get state(){return JSON.parse(JSON.stringify(read()))},reload(){S=read()},mark});
})();

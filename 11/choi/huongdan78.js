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
  tip:()=>'Nhận kèo F → Xếp đội. Thắng để lấy 1 dấu.',
  ok:()=>num(LD.completed)>=1},
 {id:'scan',t:'Thu vật chứng',
  tip:()=>'Đến gần để nhặt vật chứng. Mẫu rơi tự vào sổ.',
  ok:()=>!!S.done.scan||(Array.isArray(LD.discovered)&&LD.discovered.length>0)},
 {id:'evo',t:'Hóa thân lần đầu',
  tip:()=>'Đánh trúng 4 lần và nạp đầy lực. Khi nút sáng, '+(touch()?'chạm để hóa thân':'bấm Q để hóa thân')+'.',
  ok:()=>!!S.done.evo},
 {id:'forge',t:'Nâng cấp nhân vật',
  tip:()=>{const p=ldForgeQuote(0);return 'Xưởng Sắt → chọn một người → Nâng chỉ số. Cấp đầu cần '+p.coins+' xu và '+p.crystals+' tiêu bản. Xem mức tăng trước khi rèn.'},
  ok:()=>Array.isArray(LD.upgrades)&&LD.upgrades.some(n=>num(n)>0)},
 {id:'sup',t:'Gọi đồng đội hỗ trợ',
  tip:()=>G.Q75.unlocked(2)?'Khi bị vây, '+(touch()?'chạm chân dung':'bấm 1 hoặc 2')+' để gọi hỗ trợ.':'Thắng 2 kèo Săn quái để Linh vào đội. Trong trận sau, '+(touch()?'chạm chân dung Linh':'bấm phím hỗ trợ dưới chân dung Linh')+' để gọi cô ấy.',
  ok:()=>!!S.done.sup},
 {id:'train',t:'Luyện chiêu một lần',
  tip:()=>'Xưởng Sắt → Nhánh luyện. Mỗi tầng chọn một nhánh.',
  ok:()=>{const P=G.Q78Phong;if(!P)return false;for(let i=0;i<6;i++)if(P.level(i)>0)return true;return false}},
 {id:'cards',t:'Thử một ván Tiêu Bản Chiến',
  tip:()=>'Menu → Đấu bài. Mẫu săn, giấy ảnh và hóa chất dùng để rửa thẻ.',
  ok:()=>{try{const c=LD.tbc1500?.cards||JSON.parse(G.Q98Save.local.getItem('q444-card-prototype-v1')||'null');return num(LD.duels)>0||num(c?.thang)+num(c?.thua)+num(c?.hoaTran)>0}catch{return num(LD.duels)>0}}}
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
 ['E · Enter','Nói chuyện, tương tác hoặc vào cổng'],
 ['Space','Nhảy'],
 ['Q','Bấm khi nút sáng để hóa thân'],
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
 ['Tương tác','Chạm để nói chuyện hoặc vào cổng'],
 ['NHẢY','Nhảy'],
 ['Hóa thân','Chạm khi nút sáng'],
 ['Chân dung','Trên cần trái, chạm để gọi hỗ trợ'],
 ['Ô chiêu','Mở ô 2 ở Nhiệm vụ → Chiêu. Có thể gắn một tiêu bản đặc biệt.'],
 ['Thanh mục tiêu','Chạm để xem danh sách. Giữ nửa giây để tự đi.'],
 ['☰','Tạm dừng']
];
const PC_SHORT=[PC[0],PC[1],PC[2],PC[3],PC[5],PC[10]];
const PHONE_SHORT=[PHONE[0],PHONE[1],PHONE[2],PHONE[3],PHONE[5],PHONE[9]];
const LOOP=[
 ['Mở Linh','Thắng <b>2 kèo săn</b>. Đủ mục tiêu, đi qua cổng.'],
 ['Sau trận','<b>Kèo tiếp</b> đi săn ngay. <b>Về đảo</b> để dùng xu, tiêu bản rèn đội.'],
 ['Làm nghề','Đấu bài hoặc đổi tiêu bản lấy giấy ảnh; đào đá lấy hóa chất để rửa thẻ. Trồng nấm dùng trong trận hoặc bán lấy xu.'],
 ['Xây phố','<b>Giao cơm</b> để mở Cơm sườn miễn phí. Xây Khu bảo hộ cho dân đánh phụ, Chốt gác để thuê người.'],
 ['Nhận công','Thắng kèo săn được <b>1 dấu</b>. Đủ 4 dấu chọn tiền hoặc tiêu bản.'],
 ['Cốt truyện','Có <b>28 ngày</b> để hạ Mắt Xanh. Mỗi ngày hai buổi. Chạm <b>Lối về</b> trên đảo để xem bước kế.']
];
const TIPS=[
 ['Một ví, nhiều cách kiếm','Săn quái, làm nghề, bán đồ và đấu bài dùng chung xu. Dùng xu và tiêu bản rèn đội; xây hoặc chăm vườn để hỗ trợ kèo sau.'],
 ['Hạng đội','Thắng kèo săn để lấy XP. Điểm trận quyết định tiền thưởng. Đủ hạng S, chọn 3 nhánh luyện cho người dẫn.'],
 ['Lên hạng từ F đến S','Hạng săn cao hơn, kèo khó hơn và thưởng lớn hơn.'],
 ['Đào đá','Menu → Kiếm việc làm → Đào đá. Hóa chất từ mạch đã nhặt dùng rửa thẻ; pha khoáng để hỗ trợ săn, ươm hoặc xây phố.'],
 ['Radio 444','Đảo → Thêm → Radio 444.'],
 ['Mở trang phục','Thu mẫu từ 3 loài dị thể hoặc giao cơm để mở Hip Hop. Xem từng bộ ở Nhiệm vụ → Phần thưởng.'],
 ['Hạng kèo ngẫu nhiên','Kèo đầu hạng F. Sang buổi hoặc thắng săn nhanh sẽ bốc hạng mới, tối đa bằng hạng đội. Đổi hồ sơ vẫn giữ hạng.'],
 ['Hồ sơ quái','Đánh trúng, hồ sơ tự lưu và dấu trên quái sáng trong 5 giây. Dũng gọi được dị thể có thẻ.'],
 ['Thấy vệt đỏ là né',()=>''+(touch()?'Chạm »':'Bấm K')+' để lướt ngang. Mỗi lần lướt tốn năng lượng.'],
 ['Đánh quái bay',()=>'Giữ '+(touch()?'ĐÁNH':'J')+' để tự ngắm. Nếu đánh cận chiến, hãy nhảy đánh hoặc chờ quái đáp xuống.'],
 ['Hóa thân đúng lúc',()=>'Đánh trúng 4 lần và nạp đầy lực. Duy cần ít nhất 13 máu. Khi nút sáng, '+(touch()?'chạm để hóa thân':'bấm Q để hóa thân')+'.'],
 ['Thêm đồng đội','Thắng 2 kèo săn mở Linh. Để mở Dũng, thắng thêm 2 kèo có đánh trúng quái hoặc nhặt vật chứng.'],
 ['Xưởng Sắt',()=>'Rèn lần đầu cho mỗi người tăng 3% máu cả đội. Mẫu đã ghi vẫn còn trong Sổ loài.'],
 ['Tiêu bản trong kèo',()=>'Thắng kèo mới giữ được mẫu. Nếu thiếu máu, '+(touch()?'chạm nút túi':'bấm H')+' hồi 35 HP, mỗi kèo một lần.'],
 ['Đổi trang phục','Chọn kèo săn, chạm người dẫn đội hoặc hỗ trợ rồi chọn Đổi skin. Mặc bộ đã mở, đóng tủ và bấm Vào trận.'],
 ['Điểm nhịp','Làm mục tiêu phụ để cộng 500 điểm một lần. Hạng nhịp càng cao, thắng càng nhiều xu. Lướt né sát đòn giúp giữ chuỗi.']
];

// ---------- Thẻ BẮT ĐẦU NHANH ----------
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rows=list=>'<dl class="keys78">'+list.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';
function dayHTML(){
 return '<div class="day78"><h3>Bắt đầu ở Nhận kèo</h3><dl>'+
  LOOP.map(([name,...tips])=>'<div><dt>'+name+'</dt><dd>'+tips.map(line=>'<span>'+line+'</span>').join(' ')+'</dd></div>').join('')+
  '</dl><p>Hết tối Chủ nhật, <b>Tổng kết tuần</b> tự mở. Chọn <b>Sang tuần</b> để chơi tiếp.</p></div>';
}
function collectionHTML(){
 const c=G.Q72Life.collection();
 const rows=[
  ['Bài nhạc',c.songs,c.totalSongs,'Phát tờ rơi để mở nhạc.'],
  ['Nhân vật',c.heroes,c.totalHeroes,!G.Q75.unlocked(2)?'Thắng 2 kèo Săn quái để Linh vào đội.':'Xem cách mở từng người ở Mục tiêu.'],
  ['Hồ sơ quái',c.samples,c.totalSamples,'Hạ quái, mẫu rơi tự lưu vào Sổ tay.']
 ];
 return '<div class="collect78"><h3>Sưu tầm trọn bộ Quận 444</h3><dl>'+
  rows.map(([label,n,total,tip])=>'<div><dt>'+label+' <strong>'+n+'/'+total+'</strong></dt><dd>'+(n===total?'Đã đủ bộ':tip)+'</dd></div>').join('')+
  '</dl></div>';
}
const CARDS=[
 ()=>['NHẬN KÈO ĐẦU TIÊN','<div class="guideNext444"><i>01</i><div><b>Nhận kèo hạng F</b><p>Xếp đội rồi bấm Vào trận.</p></div></div><div class="guideNext444"><i>02</i><div><b>Thắng 2 kèo</b><p>Mở Phương Linh hỗ trợ.</p></div></div>'],
 ()=>[touch()?'ĐIỀU KHIỂN CẢM ỨNG':'PHÍM CHIẾN ĐẤU',rows(touch()?PHONE_SHORT:PC_SHORT)],
 ()=>['SAU TRẬN CHIẾN','<div class="guideNext444"><i>03</i><div><b>Kèo tiếp</b><p>Săn thêm, lên hạng và nhận thưởng.</p></div></div><div class="guideNext444"><i>04</i><div><b>Về đảo</b><p>Rèn chiêu, vào phố hoặc theo Lối về.</p></div></div>']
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
const TABS=[['loop','Bắt đầu'],['demo','Tập'],['keys','Phím'],['tips','Sổ tay'],['road','Lộ trình']];
let tab='loop',fromIsland=false;
function roadHTML(){
 const st=status();
 const items=STEPS.map((s,i)=>{
  const d=st.done[i],cur=i===st.next,ahead=!d&&!cur&&i>st.next+1;
  return '<li class="'+(d?'done78':cur?'next78':ahead?'far78':'soon78')+'"><i aria-hidden="true">'+(d?'✓':i+1)+'</i><div><b>'+(ahead?'Mở sau':s.t)+'</b>'+
   (cur?'<span>'+esc(s.tip())+'</span>':'')+'</div>'+(d?'<em class="sr78">xong</em>':'')+'</li>'}).join('');
 return (fromIsland?'<button type="button" class="go78 wide78" id="hd78way">Lối về · Hạ Mắt Xanh ›</button>':'')+'<p class="small78">'+(st.all?'Xong hết lộ trình. Giờ muốn chơi gì thì chơi.':'Xong '+st.count+'/'+STEPS.length+' · tự đánh dấu khi bạn làm được.')+'</p><ol class="road78">'+items+'</ol>';
}
// Native targets only; no fake completion, rewards or automatic training skip.
const ROUTES444=Object.freeze([
 ['street99','◈','Vào phố','Xây phố · trợ lực khi săn'],
 ['forge','✦','Xưởng Sắt','Xu, tiêu bản → tăng sức'],
 ['dan144','◎','Lối về','Tiếp cốt truyện'],
 ['fishmap444','≈','Bến Hàm Cá','Câu cá → xu, tặng dân']
]);
const NAV444=new Set(['mission',...ROUTES444.map(r=>r[0])]);
function nextHTML(){
 const n=Math.max(0,num(LD?.completed)),first=n===0,second=n===1;
 const step=first?'01 / KÈO ĐẦU':second?'02 / MỞ ĐỒNG ĐỘI':'03 / SĂN & KHÁM PHÁ';
 const title=first?'Nhận kèo đầu tiên':second?'Thắng thêm 1 kèo':'Nhận kèo săn';
 const desc=first?'Chọn kèo → Xếp đội → Vào trận.':second?'Thắng thêm kèo để Linh vào đội; dùng xu và tiêu bản rèn sức.':'Săn lấy xu, chế đồ giúp dân, rèn đội rồi săn tiếp.';
 const label=!fromIsland?'VÀO ĐẢO 444':first?'NHẬN KÈO ĐẦU TIÊN':second?'NHẬN KÈO TIẾP':'NHẬN KÈO SĂN';
 const primary='<div class="guidePrimary444"><span class="guideStep444">'+step+'</span><h3>'+title+'</h3><p>'+desc+'</p><button type="button" id="hd78native" class="go78 routeCall444" data-native="mission">'+label+' <span aria-hidden="true">›</span></button></div>';
 return primary+'<div class="guideOther444"><small>KHÁM PHÁ THEO CÁCH CỦA BẠN</small><div>'+ROUTES444.map(([id,icon,name,desc])=>'<button type="button" data-native="'+id+'"><i aria-hidden="true">'+icon+'</i><span><b>'+name+'</b><small>'+desc+'</small></span><em aria-hidden="true">›</em></button>').join('')+'</div></div>';
}
function followNative444(id){
 if(!NAV444.has(id)||mode!=='menu')return;
 // life72.visit92 reopens the island in its own close listener.
 const viaIsland=fromIsland,until=performance.now()+550;
 guide.close('native444:'+id);
 const go=()=>{
  if(mode!=='menu'||guide.open)return;
  const root=doc.querySelector('#life72[open] .home86[data-screen="home"]');
  if(root&&!root.classList.contains('landing93')){
   const b=root.querySelector('[data-life="'+id+'"]');
   if(b&&!b.disabled&&!b.closest('[hidden]'))b.click();
   return;
  }
  if(doc.querySelector('dialog[open]:not(#life72)'))return;
  if(viaIsland&&performance.now()<until){requestAnimationFrame(go);return}
  if(!doc.querySelector('dialog[open]'))by('start')?.click();
 };
 requestAnimationFrame(go);
}
function tabHTML(){
 if(tab==='keys')return rows(touch()?PHONE:PC)+'<button type="button" id="hd78full" class="ghost78 wide78">Bảng phím đầy đủ</button>';
 if(tab==='loop')return nextHTML();
 if(tab==='demo')return G.QThu1436?'':rows(touch()?PHONE_SHORT:PC_SHORT);
 if(tab==='tips')return '<details class="collect143"><summary>Một ngày trên đảo</summary>'+dayHTML()+'</details><details class="collect143"><summary>Sưu tầm</summary>'+collectionHTML()+'</details><button type="button" id="hd78cards" class="ghost78 wide78">Thẻ tra nhanh</button><ol class="tips78">'+TIPS.map(([h,t])=>'<li><b>'+esc(h)+'</b><span>'+esc(typeof t==='function'?t():t)+'</span></li>').join('')+'</ol>';
 return roadHTML();
}
function paintGuide(){
 guide.dataset.tab=tab;
 guide.innerHTML='<header><span>CÁCH CHƠI</span></header><h2 id="hd78gh">'+TABS.find(t=>t[0]===tab)[1]+'</h2>'+
  '<nav class="tabs78" role="tablist" aria-label="Mục hướng dẫn">'+TABS.map(([id,n])=>'<button type="button" role="tab" id="hd78tab-'+id+'" aria-selected="'+(id===tab)+'">'+n+'</button>').join('')+'</nav>'+
  '<section class="body78" role="tabpanel">'+tabHTML()+'</section>'+
  '<footer><button type="button" id="hd78again" class="go78">Tập chiến đấu</button>'+
  (['loop','demo'].includes(tab)?'<button type="button" id="hd78tour" class="ghost78">Dẫn đường</button>':'')+
  '<button type="button" id="hd78done" class="ghost78">Xong</button></footer>';
 if(tab==='demo')G.QThu1436?.mount(guide.querySelector('.body78'));
 for(const b of guide.querySelectorAll('[data-native]'))b.onclick=()=>followNative444(b.dataset.native);
 for(const [id] of TABS)by('hd78tab-'+id).onclick=()=>{G.QThu1436?.stop(guide.querySelector('.body78'));tab=id;paintGuide();by('hd78tab-'+id)?.focus({preventScroll:true})};
 by('hd78done').onclick=()=>guide.close();
 by('hd78again').onclick=()=>{
  if(!G.Q80Training)return openQuick();
  guide.close();G.Q80Training.replay();
 };
 if(by('hd78way'))by('hd78way').onclick=()=>guide.close('dan144');
 if(by('hd78cards'))by('hd78cards').onclick=openQuick;
 if(by('hd78tour'))by('hd78tour').onclick=()=>guide.close('tour92');
 if(by('hd78full'))by('hd78full').onclick=()=>{guide.close();how0(false)};
}
guide.addEventListener('close',()=>{if(!guide.open)G.QThu1436?.stop(guide.querySelector('.body78'))});
function openGuide(which){
 if(quick.open)quick.close();
 fromIsland=!!(G.QDan144&&by('life72')?.querySelector('[data-life=dan144]'));
 guide.returnValue='';tab=which||'loop';paintGuide();
 try{if(typeof clearKeys==='function')clearKeys()}catch(e){}
 if(!guide.open)guide.showModal();
 (tab==='loop'?by('hd78native'):by('hd78tab-'+tab))?.focus({preventScroll:true});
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

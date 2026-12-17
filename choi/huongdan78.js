// QUẬN 444 · 7.8.8 "HƯỚNG DẪN NGƯỜI MỚI".
// 1) BẮT ĐẦU NHANH: 4 thẻ tra cứu trong CÁCH CHƠI.
// 2) LỘ TRÌNH NGƯỜI MỚI: 7 bước tự đánh dấu theo trạng thái thật của game, góc menu chỉ bước kế tiếp.
// 3) CÁCH CHƠI (menu): bảng Điều khiển · Vòng chơi · Mẹo · Lộ trình. Trong trận vẫn mở bảng phím cũ (keys59).
// Không đổi save chính. Lưu ở localStorage 'qt444-huongdan-v1' (taikhoan77 đổi mọi khóa qt444-* theo tài khoản).
// Hướng dẫn tự động nằm ngay trên bản đồ đảo. Các thẻ chỉ mở khi được yêu cầu.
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
  tip:()=>'Lên đảo, chọn Nhận kèo rồi chọn hạng F và giữ mức Thường. Mang Túi cứu thương để tự hồi máu khi nguy cấp.',
  ok:()=>num(LD.completed)>=1},
 {id:'scan',t:'Quét vật chứng nhiệm vụ',
  tip:()=>'Theo mũi tên tới vật chứng rồi '+(touch()?'chạm QUÉT':'bấm E')+'. Lọ xanh ghi ALBUM chỉ dùng để sưu tầm.',
  ok:()=>!!S.done.scan||(Array.isArray(LD.discovered)&&LD.discovered.length>0)},
 {id:'evo',t:'Hóa thân lần đầu',
  tip:()=>'Đánh trúng liên tục cho đầy thanh lực rồi '+(touch()?'chạm QUÁ TẢI':'bấm Q')+'. Mạnh hơn hẳn trong 13 giây.',
  ok:()=>!!S.done.evo},
 {id:'forge',t:'Nâng cấp ở Xưởng Sắt',
  tip:()=>'Trụ sở → Xưởng Sắt. Cấp đầu chỉ 50 xu + 2 tinh thể, được +7 HP và +2 ATK luôn.',
  ok:()=>Array.isArray(LD.upgrades)&&LD.upgrades.some(n=>num(n)>0)},
 {id:'sup',t:'Gọi đồng đội hỗ trợ',
  tip:()=>'Xong 3 hợp đồng là Phương Linh vô đội. Có người rồi thì '+(touch()?'chạm chân dung':'bấm 1 hoặc 2')+' lúc bị vây.',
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
  try{if(now()-userAt<600&&!(before>0)&&supportCD[i]>0)mark('sup')}catch(e){}
  return r};
}
setInterval(()=>{
 try{
  if(mode==='play'){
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
 ['U · I','Ra chiêu'],
 ['H','Túi cứu thương'],
 ['T · N','Bảng mục tiêu · tự đi tới mục tiêu'],
 ['Esc · ?','Tạm dừng · bảng phím']
];
const PHONE=[
 ['Cần bên trái','Kéo để đi, kéo sát mép để chạy'],
 ['ĐÁNH (giữ)','Đánh, tự nhắm con gần nhất'],
 ['»','Lướt né, lúc lướt không dính đòn'],
 ['QUÉT','Quét tiêu bản · nói chuyện'],
 ['NHẢY','Nhảy'],
 ['QUÁ TẢI','Hiện ra khi đủ lực · hóa thân'],
 ['Chân dung','Gọi đồng đội (khi có)'],
 ['Nút chiêu','Hàng nút dưới đáy màn hình'],
 ['Thanh mục tiêu','Chạm để xem danh sách. Giữ nửa giây để tự đi.'],
 ['☰','Tạm dừng']
];
const PC_SHORT=[PC[0],PC[1],PC[2],PC[3],PC[5],PC[10]];
const PHONE_SHORT=[PHONE[0],PHONE[1],PHONE[2],PHONE[3],PHONE[5],PHONE[9]];
const LOOP=[
 ['Nhận lệnh','Trên đảo, chọn Nhận kèo. Dùng Lê Duy và chọn hợp đồng hạng F ở mức Thường. Chỉ mất lượt khi vào trận.'],
 ['Vào phố','Theo mũi tên đến mục tiêu. Giữ nút đánh để tự nhắm, lướt ngang khi thấy vệt đỏ.'],
 ['Qua ải','Đa số kèo có 2 ải. Kèo khó có thể có 3 ải, kèo đặc biệt có thể dài hơn. Hạ hết quái, nhặt đủ tinh thể và quét đủ vật chứng. Giữa hai ải, chọn 1 trong 2 hành động để nâng cấp.'],
 ['Rút về','Ở ải cuối, hoàn thành mục tiêu rồi đến cổng sáng để nhận xu, kinh nghiệm và tinh thể.'],
 ['Nâng cấp','Về Trụ sở, dùng xu và tinh thể ở Xưởng Sắt để tăng máu và sức đánh trước kèo tiếp theo.']
];
const LATER='Bàn bài, Hẻm lạ, ĐĨA 444, Trang phục, Quan hệ, điểm danh mỗi ngày';
const TIPS=[
 ['Kèo đầu','Nhận kèo trên đảo để kiếm manh mối. Muốn tập đánh mà giữ lượt trên đảo, chọn Đánh nhanh từ menu.'],
 ['Giúp xóm','Chụp quái cùng Dũng để tăng sáng tạo. Giao cơm cho Cô Tư được 24 xu quỹ, phát tờ rơi cho Dì Sen tăng tiếng tăm. Mỗi việc cộng 1 thân tình.'],
 ['Đào đá cùng Linh','Ba mảnh đổi được 1 tinh thể. Nâng cấp đầu ở Xưởng Sắt tốn 2 tinh thể và 50 xu. Luyện chiêu đầu tốn 4 tinh thể.'],
 ['Chọn hạng vừa sức','Hạng càng cao quái càng lì, thưởng càng dày. Mới chơi cứ ăn kèo ngang hoặc thấp hơn hạng mình; bảng luôn có ít nhất một kèo như vậy.'],
 ['Quét trước, đánh sau',()=>(touch()?'Chạm QUÉT':'Bấm E')+' gần đám quái: tụi nó bị đánh dấu 5 giây, ăn thêm 25% sát thương và khựng một nhịp.'],
 ['Thấy vệt đỏ là né',()=>'Vệt đỏ dưới đất là đòn sắp tới. '+(touch()?'Chạm »':'Bấm K')+' lướt ngang qua. Lướt tốn năng lượng, đừng bấm bừa.'],
 ['Khỏi canh hướng',()=>'Giữ '+(touch()?'ĐÁNH':'J')+' là tự nhắm con gần nhất. Lo đứng chỗ an toàn là đủ.'],
 ['Hóa thân đúng lúc','Cần thanh lực đầy và ít nhất 4 đòn trúng; hóa thân kéo dài 13 giây. Để dành lúc đông quái hoặc gặp trùm.'],
 ['Đồng đội tới dần','Linh vô đội sau 3 hợp đồng; Dũng tới khi đã có Linh và thắng 2 kèo có quét dị thể sống. Hỗ trợ có hồi chiêu, giữ cho lúc bị vây.'],
 ['Tinh thể trong kèo',()=>'Tinh thể lượm trong kèo chỉ vô túi khi chốt thắng. Mang Túi cứu thương thì '+(touch()?'chạm nút túi':'bấm H')+' hồi 35 HP, mỗi kèo một lần.'],
 ['Xài tinh thể có thứ tự','Xưởng Sắt trước (+7 HP, +2 ATK mỗi cấp, cấp đầu rẻ), dư rồi mới Luyện chiêu.'],
 ['Điểm nhịp','Làm mục tiêu phụ để cộng 500 điểm một lần. Hạng nhịp càng cao, thắng càng nhiều xu. Lướt né sát đòn giúp giữ chuỗi.']
];

// ---------- Thẻ BẮT ĐẦU NHANH ----------
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rows=list=>'<dl class="keys78">'+list.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';
const loopHTML=short=>'<ol class="loop78">'+LOOP.map(([k,v],i)=>'<li><b><i>'+(i+1)+'</i>'+k+'</b>'+(short?'':'<span>'+v+'</span>')+'</li>').join('')+'</ol>';
const CARDS=[
 ()=>['QUẬN 444 LÀ GÌ?','<p class="lead78">Một quận không có trên bản đồ Sài Gòn. Bạn nhận kèo của dân trong hẻm, xuống phố dẹp dị thể, lượm tinh thể rồi về trụ sở.</p><p>Mở màn với Lê Duy. Phương Linh, Khứa Dũng và mấy người khác vô đội dần theo từng kèo.</p>'],
 ()=>[touch()?'ĐIỀU KHIỂN CẢM ỨNG':'PHÍM CHIẾN ĐẤU',rows(touch()?PHONE_SHORT:PC_SHORT)+'<p class="small78">Bảng đầy đủ nằm trong CÁCH CHƠI.</p>'],
 ()=>['MỘT ĐÊM LÀM VIỆC',loopHTML(false)],
 ()=>['ĐỪNG LO MẤY THỨ KHÁC','<p class="lead78">Thử kèo hạng F trước. Hết mỗi ải, chọn một hướng đi. Máu thấp thì ưu tiên hồi phục.</p><p>'+LATER+': để sau hẵng tính, không bỏ lỡ gì đâu.</p><p>Góc menu có <b>LỘ TRÌNH</b> chỉ đúng một việc nên làm kế tiếp.</p>']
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
let tab='keys';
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
 if(tab==='loop')return loopHTML(false)+'<p class="small78"><b>Trụ sở:</b> Sổ lệnh nhận kèo · Kho đồ mua trang bị · Xưởng Sắt tăng HP/ATK · Luyện chiêu tăng sát thương · Bàn bài đấu lá · Quan hệ với khách quen · Trang phục.</p>';
 if(tab==='tips')return '<ol class="tips78">'+TIPS.map(([h,t])=>'<li><b>'+esc(h)+'</b><span>'+esc(typeof t==='function'?t():t)+'</span></li>').join('')+'</ol>';
 return roadHTML();
}
function paintGuide(){
 guide.innerHTML='<header><span>CÁCH CHƠI · NGƯỜI MỚI</span></header><h2 id="hd78gh">'+TABS.find(t=>t[0]===tab)[1]+'</h2>'+
  '<nav class="tabs78" role="tablist" aria-label="Mục hướng dẫn">'+TABS.map(([id,n])=>'<button type="button" role="tab" id="hd78tab-'+id+'" aria-selected="'+(id===tab)+'">'+n+'</button>').join('')+'</nav>'+
  '<section class="body78" role="tabpanel">'+tabHTML()+'</section>'+
  '<footer><button type="button" id="hd78again" class="ghost78">Xem lại Bắt đầu nhanh</button><button type="button" id="hd78done" class="go78">Xong</button></footer>';
 for(const [id] of TABS)by('hd78tab-'+id).onclick=()=>{tab=id;paintGuide();by('hd78tab-'+id)?.focus({preventScroll:true})};
 by('hd78done').onclick=()=>guide.close();
 by('hd78again').onclick=()=>openQuick();
 if(by('hd78full'))by('hd78full').onclick=()=>{guide.close();how0(false)};
 if(by('hd78hide'))by('hd78hide').onclick=()=>{S=read();S.hide=S.hide?0:1;save();paintGuide();paintPill()};
}
guide.addEventListener('close',()=>paintPill());
function openGuide(which){
 if(quick.open)quick.close();
 tab=which||'keys';paintGuide();
 try{if(typeof clearKeys==='function')clearKeys()}catch(e){}
 if(!guide.open)guide.showModal();
 by('hd78tab-'+tab)?.focus({preventScroll:true});
}
// Menu: bảng mới. Trong trận / tạm dừng: bảng phím cũ (keys59).
const how0=how;
how=function(fromGame=false){
 if(fromGame||mode==='play'||mode==='pause')return how0.apply(this,arguments);
 openGuide('keys');
};

// ---------- Góc menu: bước kế tiếp ----------
const title=by('titleScreen');
const pill=doc.createElement('button');pill.type='button';pill.id='hd78pill';pill.hidden=true;
pill.onclick=()=>openGuide('road');
title?.appendChild(pill);
function menuFree(){
 return mode==='menu'&&title&&!title.classList.contains('hidden')&&!by('overlay')?.classList.contains('hidden')&&
  !doc.querySelector('dialog[open]')&&by('dialog')?.classList.contains('hidden')!==false;
}
function hidePill(){if(!pill.hidden)pill.hidden=true}
function place(){
 const t=title.getBoundingClientRect(),k=t.width/(title.offsetWidth||t.width)||1;
 const nav=by('nav57')?.getBoundingClientRect(),chip=by('open77')?.getBoundingClientRect();
 const portrait=innerHeight>innerWidth;
 pill.style.removeProperty('right');
 if(!portrait&&nav&&nav.width){
  const left=(nav.right-t.left)/k+12,bottom=(t.bottom-nav.bottom)/k;
  const room=t.width/k-left-16;
  pill.style.left=left+'px';pill.style.top='auto';pill.style.bottom=bottom+'px';pill.style.width=Math.max(150,Math.min(250,room))+'px';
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

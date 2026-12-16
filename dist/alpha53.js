// QUẬN 444 — Alpha 5.3: chỗ gắn tài nguyên mới do ChatGPT sản xuất (Claude chỉ lắp và tối ưu, không vẽ thay).
// 1) MENU (5.5): slide CHUYỆN KỲ DỊ QUẬN 444 (ảnh nền + dị thể + chuyện), xem phần 1 bên dưới. (5.3: bỏ ba nhân vật trình diễn, (màn chọn Lê Duy / Khứa Dũng / Phương Linh vẫn giữ nguyên).
//    · Có file assets/menu/dithe.json  -> dùng key art của ChatGPT (ảnh nền toàn khung, chuyển mờ chậm).
//    · Chưa có -> dùng sprite dị thể gốc đang có trong game (Kim Tuyến, Vồ Mái Tôn, Mai Sắt, Sứa Nhiễu, Bào Tử B3, Mồm Cống).
// 2) THẺ BÀI: assets/the/danh-sach.json khai báo artwork + khung mới cho từng thẻ (q444-next.js đọc Q4THE khi vẽ thẻ).
//    Luật đấu, chỉ số, độ hiếm, hiệu ứng KHÔNG đổi.
// Nạp CUỐI CÙNG. Không đụng save qt444-living-v1.
(function(){
'use strict';
const W=typeof window!=='undefined'?window:globalThis;
const G=globalThis;
const $=id=>{try{return document.getElementById(id)}catch(e){return null}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const reduce=(()=>{try{return W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}})();
const canFetch=typeof fetch==='function'&&!(W.location&&W.location.protocol==='file:');

// ---------- 1. Menu: slide CHUYỆN KỲ DỊ QUẬN 444 (Alpha 5.5) ----------
// Mỗi slide = 1 ảnh nền (phủ cả menu, mờ tối) + cùng ảnh đó trong khung bên phải + dị thể liên quan + vài dòng chuyện.
// Chuyện là BẢN NHÁP (chờ Duy duyệt). Ảnh tạm: ảnh có sẵn trong game + ảnh chụp từ chính game (assets/menu/chuyen/game-*.webp).
// ChatGPT vẽ ảnh riêng -> bỏ vào dist/assets/menu/chuyen/ và khai báo trong assets/menu/chuyen.json (theo id), không cần sửa code.
const STORIES=[
 {id:'4g44',tieude:'4 GIỜ 44',noi:'Hẻm Tôn Đản',bg:'assets/story/hem-dem.webp',quai:null,
  chuyen:'Bản đồ trên điện thoại tự mọc thêm một con hẻm lúc 4 giờ 44 sáng. Người đi vào kể rằng đèn đường ở đó tắt dần, từng ngọn một, như đang đếm ngược.'},
 {id:'mom-cong',tieude:'MỒM CỐNG B3',noi:'Chung cư Khu A',bg:'assets/story/cong-b3.webp',quai:null,
  chuyen:'Trên giấy, chung cư Khu A chỉ có hai tầng hầm. Vậy mà mỗi lần mưa lớn, cư dân lại nghe tiếng nuốt nước vọng lên từ tầng B3.'},
 {id:'hem-khoi',tieude:'HẺM KHÓI 444',noi:'Hẻm Khói',bg:'assets/menu/chuyen/game-hemkhoi.webp',quai:'assets/saigon444/monsters/com-suon-quy.webp',
  chuyen:'Khói bếp than trong hẻm không bay lên trời mà bò dọc theo tường. Có thực khách ăn hết dĩa cơm tấm rồi không nhớ nổi tên mình.'},
 {id:'cho-dem',tieude:'CHỢ ĐÊM TÔN ĐẢN',noi:'Chợ Đêm',bg:'assets/menu/chuyen/game-cho.webp',quai:'assets/q444/foe-vo.png',
  chuyen:'Mấy sạp bạt đỏ bán lại đồ đạc của người mất tích. Ai trả giá tới lần thứ ba thì mái tôn phía trên khẽ cong xuống.'},
 {id:'ben-7',tieude:'BẾN HÀNG SỐ 7',noi:'Bến Hàng 7',bg:'assets/menu/chuyen/game-ben.webp',quai:'assets/q444/foe-kim.png',
  chuyen:'Đêm nào container số 07 cũng cập bến, niêm phong còn nguyên. Bên trong vẫn vang tiếng gõ theo nhịp bốn, bốn, bốn.'},
 {id:'bai-xe',tieude:'BÃI XE VÔ CHỦ',noi:'Bãi Xe Vô Chủ',bg:'assets/menu/chuyen/game-baixe.webp',quai:'assets/saigon444/monsters/xe-may-quy.webp',
  chuyen:'Vé giữ xe ở đây in ngày của năm sau. Nửa đêm, những chiếc xe không chủ tự nổ máy rồi chạy một vòng quanh bãi.'},
 {id:'radio',tieude:'TẦN SỐ 44.4',noi:'Trạm Radio 444',bg:'assets/city.webp',quai:'assets/q444/foe-mai.png',
  chuyen:'Trạm radio cuối hẻm phát bản tin về những chuyện chưa xảy ra. Hôm qua, nó đọc đúng tên một người trong nhóm.'},
 {id:'ao-mua',tieude:'CỐNG THOÁT SỐ 4',noi:'Cống thoát nước',bg:'assets/sewer.webp',quai:'assets/saigon444/monsters/ma-ao-mua.webp',
  chuyen:'Trong cống thoát số 4 có một chiếc áo mưa đứng chờ ai đó. Bên trong không có người, nhưng áo lúc nào cũng ướt sũng.'}
];
const M={list:STORIES.map(x=>({...x})),art:false,i:0,t:null,slots:[],bgs:[],dwell:reduce?14000:9000};
const okFile=f=>typeof f==='string'&&/^[\w.\-\/]+\.(webp|png|jpg|jpeg|avif)$/i.test(f)&&!f.includes('..')&&!f.startsWith('/');
function build(){const box=$('mnDiThe');if(!box||!box.appendChild)return false;
 box.innerHTML='';box.classList.add('mnStory');
 const pic=[0,1].map(()=>{const im=document.createElement('img');im.className='mnPic';im.alt='';im.decoding='async';im.setAttribute('aria-hidden','true');box.appendChild(im);return im});
 const mon=[0,1].map(()=>{const im=document.createElement('img');im.className='mnSlide';im.alt='';im.decoding='async';im.setAttribute('aria-hidden','true');box.appendChild(im);return im});
 M.slots=mon;M.pics=pic;
 // ảnh nền phủ cả menu
 const ov=$('overlay');if(ov&&!$('mnBg')){const bg=document.createElement('div');bg.id='mnBg';bg.setAttribute('aria-hidden','true');M.bgs=[0,1].map(()=>{const im=document.createElement('img');im.alt='';im.decoding='async';bg.appendChild(im);return im});ov.insertBefore(bg,ov.firstChild)}
 else if($('mnBg'))M.bgs=[...$('mnBg').querySelectorAll('img')];
 const nx=$('mnNext');if(nx&&!nx._a53){nx._a53=1;nx.addEventListener('click',e=>{e.stopPropagation();show(M.i+1);restart()})}
 show(0,true);return true}
function swap(list,i,src){if(!list||!list.length)return;const a=list[i%2],b=list[(i+1)%2];if(src){a.src=src;a.classList.add('on')}else a.classList.remove('on');b.classList.remove('on')}
function show(i,first){const box=$('mnDiThe');if(!box||!M.slots.length)return;const n=M.list.length;M.i=((i%n)+n)%n;const d=M.list[M.i];
 swap(M.pics,M.i,d.bg);swap(M.slots,M.i,d.quai);swap(M.bgs,M.i,d.bg);
 const cap=$('mnCap');if(cap)cap.innerHTML='<b>'+esc(d.tieude||'')+'</b><small>CHUYỆN '+(M.i+1)+'/'+n+(d.noi?' · '+esc(d.noi):'')+(d.duyet?'':' · BẢN NHÁP')+'</small>'+(d.chuyen?'<p>'+esc(d.chuyen)+'</p>':'');
 const dots=$('mnDots');if(dots)dots.innerHTML=M.list.map((_,k)=>'<i class="'+(k===M.i?'on':'')+'"></i>').join('');
 try{const nx=M.list[(M.i+1)%n];for(const s of [nx.bg,nx.quai])if(s){const pre=new Image();pre.src=s}}catch(e){}}
function tick(){try{const ts=$('titleScreen');const vis=ts&&!ts.classList.contains('hidden')&&!(document.hidden);if(vis&&M.list.length>1)show(M.i+1)}catch(e){}}
function restart(){clearInterval(M.t);if(typeof setInterval==='function')M.t=setInterval(tick,M.dwell)}
function start(){if(!build())return;restart()}
// assets/menu/chuyen.json: {"chuyen":[{"id":"hem-khoi","anh":"chuyen/hem-khoi.webp","quai":"...","tieude":"...","chuyen":"...","duyet":true}]}
function useStories(j){try{const arr=j&&Array.isArray(j.chuyen)?j.chuyen:[];let changed=false;
 for(const x of arr){if(!x||typeof x.id!=='string')continue;let d=M.list.find(s=>s.id===x.id);const fresh=!d;if(fresh){if(!x.tieude||!x.chuyen||!okFile(x.anh))continue;d={id:x.id};M.list.push(d)}
  if(okFile(x.anh))d.bg='assets/menu/'+x.anh;if(okFile(x.quai))d.quai='assets/'+x.quai;
  for(const k of ['tieude','chuyen','noi'])if(typeof x[k]==='string'&&x[k].length<400)d[k]=x[k];if(x.duyet===true)d.duyet=true;changed=true}
 if(changed&&M.slots.length)show(M.i)}catch(e){}}
// assets/menu/dithe.json (5.3): key art dị thể -> thêm thành slide (không có chuyện kèm)
function useManifest(j){try{const list=(j&&Array.isArray(j.anh)?j.anh:[]).filter(x=>x&&okFile(x.file));
 for(const x of list)M.list.push({id:'dithe-'+x.file,tieude:x.ten||'DỊ THỂ',noi:x.noi||'',bg:'assets/menu/'+x.file,quai:null,chuyen:x.ma?'Hồ sơ '+x.ma+'.':''});
 if(list.length)M.art=true}catch(e){}}

// ---------- 2. Thẻ bài: artwork + khung mới ----------
G.Q4THE=G.Q4THE||{the:{},khung:{}};
function useCards(j){try{if(!j||typeof j!=='object')return;const ok=f=>typeof f==='string'&&/^[\w.\-]+\.(webp|png|jpg|jpeg|avif)$/i.test(f);
 const out={the:{},khung:{}};for(const [k,f] of Object.entries(j.khung||{}))if(ok(f))out.khung[k]=f;
 for(const [id,v] of Object.entries(j.the||{}))if(v&&ok(v.art))out.the[id]={art:v.art,khung:out.khung[v.khung]?v.khung:null,focus:typeof v.focus==='string'&&/^[\d.% ]+$/.test(v.focus)?v.focus:''};
 G.Q4THE=out}catch(e){}}

try{start()}catch(e){}
if(canFetch){
 fetch('assets/menu/chuyen.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(useStories).catch(()=>{});
 fetch('assets/menu/dithe.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(useManifest).catch(()=>{});
 fetch('assets/the/danh-sach.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(useCards).catch(()=>{});
}
G.Q4A53={menu:M,useManifest,useStories,useCards,show,STORIES};
})();

// QUẬN 444 — Alpha 5.3: chỗ gắn tài nguyên mới do ChatGPT sản xuất (Claude chỉ lắp và tối ưu, không vẽ thay).
// 1) MENU: bỏ ba nhân vật đứng trình diễn, thay bằng visual DỊ THỂ đổi chậm (màn chọn Lê Duy / Khứa Dũng / Phương Linh vẫn giữ nguyên).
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

// ---------- 1. Menu dị thể ----------
const FALLBACK=[
 {src:'assets/q444/foe-kim.png',ten:'KIM TUYẾN',ma:'M201',noi:'Bến hàng 7'},
 {src:'assets/q444/foe-vo.png',ten:'VỒ MÁI TÔN',ma:'M202',noi:'Chợ đêm'},
 {src:'assets/crawler.png',ten:'BÀO TỬ B3',ma:'B3',noi:'Ống cống'},
 {src:'assets/q444/foe-mai.png',ten:'MAI SẮT',ma:'M203',noi:'Bến hàng 7'},
 {src:'assets/q444/foe-nhieu.png',ten:'SỨA NHIỄU',ma:'M204',noi:'Chợ đêm'},
 {src:'assets/boss.png',ten:'MỒM CỐNG',ma:'B3-S',noi:'Cống ngầm B3'}
];
const M={list:FALLBACK,art:false,i:0,t:null,slots:[],dwell:reduce?11000:6500};
function build(){const box=$('mnDiThe');if(!box||!box.appendChild)return false;
 box.innerHTML='';box.classList.toggle('mnArt',M.art);M.slots=[0,1].map(k=>{const im=document.createElement('img');im.className='mnSlide';im.alt='';im.decoding='async';im.setAttribute('aria-hidden','true');box.appendChild(im);return im});
 show(0,true);return true}
function show(i,first){const box=$('mnDiThe');if(!box||!M.slots.length)return;const d=M.list[i%M.list.length];M.i=i%M.list.length;
 const a=M.slots[M.i%2],b=M.slots[(M.i+1)%2];a.src=d.src;a.classList.add('on');b.classList.remove('on');
 const cap=$('mnCap');if(cap)cap.innerHTML=d.ten?'<b>'+esc(d.ten)+'</b><small>'+esc([d.ma?'HỒ SƠ '+d.ma:'',d.noi||''].filter(Boolean).join(' · '))+'</small>':'';
 // nạp trước ảnh kế tiếp, tránh giật khi chuyển
 try{const n=M.list[(M.i+1)%M.list.length];const pre=new Image();pre.src=n.src}catch(e){}}
function tick(){try{const ts=$('titleScreen');const vis=ts&&!ts.classList.contains('hidden')&&!(document.hidden);if(vis&&M.list.length>1)show(M.i+1)}catch(e){}}
function start(){if(!build())return;clearInterval(M.t);if(typeof setInterval==='function')M.t=setInterval(tick,M.dwell)}
function useManifest(j){try{const list=(j&&Array.isArray(j.anh)?j.anh:[]).filter(x=>x&&typeof x.file==='string'&&/^[\w.\-\/]+\.(webp|png|jpg|jpeg|avif)$/i.test(x.file)&&!x.file.includes('..'));
 if(!list.length)return;M.list=list.map(x=>({src:'assets/menu/'+x.file,ten:x.ten||'',ma:x.ma||'',noi:x.noi||''}));M.art=true;start()}catch(e){}}

// ---------- 2. Thẻ bài: artwork + khung mới ----------
G.Q4THE=G.Q4THE||{the:{},khung:{}};
function useCards(j){try{if(!j||typeof j!=='object')return;const ok=f=>typeof f==='string'&&/^[\w.\-]+\.(webp|png|jpg|jpeg|avif)$/i.test(f);
 const out={the:{},khung:{}};for(const [k,f] of Object.entries(j.khung||{}))if(ok(f))out.khung[k]=f;
 for(const [id,v] of Object.entries(j.the||{}))if(v&&ok(v.art))out.the[id]={art:v.art,khung:out.khung[v.khung]?v.khung:null,focus:typeof v.focus==='string'&&/^[\d.% ]+$/.test(v.focus)?v.focus:''};
 G.Q4THE=out}catch(e){}}

try{start()}catch(e){}
if(canFetch){
 fetch('assets/menu/dithe.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(useManifest).catch(()=>{});
 fetch('assets/the/danh-sach.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(useCards).catch(()=>{});
}
G.Q4A53={menu:M,useManifest,useCards,show,FALLBACK};
})();

// QUẬN 444 · CATALOG NHẠC QUÁI! LÊ DUY (Alpha 5.3, quyết định của Duy, thay "Nhạc của tôi").
// · Nhạc game là nhạc của QUÁI! Lê Duy. Người chơi KHÔNG còn tự thêm/đổi bài (bỏ bảng "Nhạc của tôi", bỏ phím N).
// · Nguồn duy nhất: file chính thức Duy cung cấp, chép vào dist/nhac/ và ghi trong dist/nhac/danh-sach.txt (do nhóm làm game giữ).
//   Không rip/tải lậu Spotify/YouTube, không dùng link stream làm file.
// · Mỗi bài trong ĐĨA 444 gắn đúng bản đồ nhiệm vụ nhạc của nó. Bài CHƯA có file = "chờ audio của chủ dự án": bản đồ đó IM LẶNG
//   (không phát nhạc tạm và không gọi nhạc tạm là nhạc của Duy). Kiểm thử nội bộ có thể bật nhạc tạm bằng ?nhactam=1.
// · Bài nhạc cũ người chơi từng lưu trong IndexedDB "qt444-nhac" được để nguyên (không xóa), chỉ không phát nữa.
// Nạp SAU music444.js. Không có giọng đọc.
(function(){
'use strict';
const W=typeof window!=='undefined'?window:{};
const QM=W.Q4Music;if(!QM)return;
const PLACES=[['menu','Menu'],['hq','Trụ sở'],['street','Hẻm Rỉ Sét'],['b3','Cống B3'],['market','Chợ Đêm'],['port','Bến Hàng'],['combat','Đánh nhau'],['boss','Đánh trùm'],['duel','Đánh bài'],['story','Cốt truyện']];
const ALIAS={menu:'menu','tru-so':'hq',truso:'hq',hq:'hq',pho:'street','ngoai-pho':'street',hem:'street','khu-a':'street',street:'street',b3:'b3',cong:'b3','cong-b3':'b3',cho:'market','cho-dem':'market',market:'market',ben:'port','ben-hang':'port',port:'port','danh-nhau':'combat',combat:'combat',trum:'boss','danh-trum':'boss',boss:'boss',bai:'duel','danh-bai':'duel',duel:'duel','cot-truyen':'story',truyen:'story',bang:'story',story:'story','tat-ca':'*',all:'*'};
// Liên kết chính thức của nghệ sĩ (ghi trong danh-sach.txt bằng dòng bắt đầu bằng @). Chỉ nhận https tới các trang nghe nhạc.
const LINK_HOSTS=/^(open\.spotify\.com|spotify\.link|(www\.|music\.|m\.)?youtube\.com|youtu\.be|soundcloud\.com|audiomack\.com|music\.apple\.com|(www\.)?nhaccuatui\.com|zingmp3\.vn)$/i;
let links=[];
const DEF=['street','b3'];
const BASE={};for(const k in QM.PLAYLIST)BASE[k]=[...QM.PLAYLIST[k]];
const DEV=(()=>{try{return /[?&#]nhactam=1\b/.test(String(W.location.search+W.location.hash))}catch(e){return false}})();
let folder=[];const missing=new Set();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function norm(s){return String(s).toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[̀-ͯ]/g,'').trim().replace(/\s+/g,'-')}
function clean(s){return norm(s).replace(/[^a-z0-9]/g,'')}
// Alpha 5.1: nơi phát thêm từ module khác (bản đồ bài hát của bai444.js). group 'bai' = hiện ở hàng riêng.
function addPlace(key,label,aliases,group){if(!PLACES.some(x=>x[0]===key))PLACES.push([key,label,group||'']);for(const a of [key,...(aliases||[])]){ALIAS[norm(a)]=key;const c=clean(a);if(c)ALIAS[c]=key}if(!BASE[key])BASE[key]=[...(QM.PLAYLIST[key]||[])]}
// Đoán chỗ phát từ tên file: file mang tên bài hát -> bản đồ của bài đó.
function guess(name){const c=clean(String(name||'').replace(/\.[a-z0-9]+$/i,''));if(!c)return null;let best=null,len=0;for(const [k,,g] of PLACES){if(g!=='bai')continue;for(const a in ALIAS)if(ALIAS[a]===k&&/^[a-z0-9]+$/.test(a)&&a.length>=5&&c.includes(a)&&a.length>len){best=k;len=a.length}}return best?[best]:null}
function parsePlaces(s){if(!s||!s.trim())return [...DEF];let out=[];for(const p of s.split(/[,;]/)){const k=ALIAS[norm(p)]||ALIAS[clean(p)];if(k==='*')return PLACES.map(x=>x[0]);if(k&&!out.includes(k))out.push(k)}return out.length?out:[...DEF]}
function parseList(txt){const out=[];links=[];txt.split(/\r?\n/).forEach((line,i)=>{line=line.trim();if(!line||line[0]==='#')return;
 if(line[0]==='@'){const [k,u]=line.slice(1).split('|').map(x=>(x||'').trim());try{const url=new URL(u);if(url.protocol==='https:'&&LINK_HOSTS.test(url.hostname))links.push({label:k||url.hostname,url:url.href})}catch(e){}return}const [f,pl,nm]=line.split('|').map(x=>(x||'').trim());if(!f||/[\\]|\.\.|^[a-z]+:/i.test(f))return;
 out.push({id:'dir:'+i,name:nm||f.replace(/\.[a-z0-9]+$/i,'').replace(/[-_]+/g,' '),places:pl?parsePlaces(pl):(guess(f.split('/').pop())||guess(nm)||[...DEF]),url:'nhac/'+f.split('/').map(encodeURIComponent).join('/'),src:'thư mục nhac/'})});return out}

// ---------- Ghép catalog vào danh sách phát của music444 ----------
// Chỗ có bài của Duy: CHỈ phát bài của Duy. Bản đồ bài hát chưa có file: im lặng (chờ audio). Chỗ khác chưa có bài: giữ nhạc nền cũ.
function rebuild(){
 for(const k of Object.keys(QM.TRACKS))if(QM.TRACKS[k].mine)delete QM.TRACKS[k];
 const by={};for(const s of folder){if(missing.has(s.url))continue;QM.TRACKS[s.id]={name:s.name,genre:'QUÁI! Lê Duy',file:s.url,mine:true,official:true};for(const p of s.places)(by[p]=by[p]||[]).push(s.id)}
 for(const k in BASE){const song=PLACES.some(x=>x[0]===k&&x[2]==='bai');
  if(by[k])QM.PLAYLIST[k]=[...by[k]];
  else if(song&&!DEV){const id='cho:'+k;QM.TRACKS[id]={name:'Chờ audio của chủ dự án',genre:'im lặng',silent:true};QM.PLAYLIST[k]=[id]}
  else QM.PLAYLIST[k]=[...BASE[k]]}
 try{QM._M.picked={};QM._M.context=null;QM._M.curId=null}catch(e){}
}
function waiting(key){const l=QM.PLAYLIST[key]||[];return !l.some(id=>QM.TRACKS[id]&&QM.TRACKS[id].official)}
// File ghi trong danh sách nhưng không tải được (chưa chép lên / sai tên) -> coi như chờ audio, không kẹt lặp lại.
try{const m=document.getElementById('music');if(m&&m.addEventListener)m.addEventListener('error',()=>{const src=m.getAttribute('src')||'';if(/(^|\/)nhac\//.test(src)&&!missing.has(src)){missing.add(src);rebuild();try{QM.refresh(true)}catch(e){}}})}catch(e){}
function open(){try{toast('♪ Nhạc game là nhạc của QUÁI! Lê Duy · không đổi bài tự do')}catch(e){}}
W.Q4Nhac={open,rebuild,parseList,parsePlaces,addPlace,guess,waiting,places:()=>PLACES.map(x=>x.slice()),links:()=>links.slice(),state:()=>({folder,missing:[...missing],links,dev:DEV})};

// ---------- Khởi động: đọc catalog dist/nhac/danh-sach.txt ----------
rebuild();
if(typeof fetch==='function'&&!(W.location&&W.location.protocol==='file:'))fetch('nhac/danh-sach.txt',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{folder=parseList(t);rebuild()}).catch(()=>{});
})();

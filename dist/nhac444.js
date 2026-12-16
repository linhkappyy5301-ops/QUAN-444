// QUẬN 444 · "NHẠC CỦA TÔI" — chèn nhạc riêng vào hệ thống nhạc theo bối cảnh (music444.js).
// Hai cách, dùng cách nào cũng được:
//  1) Trong game: Menu hoặc Tạm dừng → "♪ NHẠC CỦA TÔI" → THÊM BÀI (chọn MP3 trên máy/điện thoại).
//     Bài lưu ngay trong trình duyệt đó (IndexedDB "qt444-nhac"), không gửi lên mạng, không đụng save qt444-living-v1.
//  2) Thư mục: chép MP3 vào dist/nhac/ và ghi 1 dòng vào dist/nhac/danh-sach.txt (xem file đó) → ai mở game cũng nghe được.
// Mỗi bài chọn "nơi phát": Menu, Trụ sở, Ngoài phố, Cống B3, Lúc đánh nhau, Đánh trùm, Đánh bài.
// Nạp SAU music444.js. Không có giọng đọc; chỉ phát file nhạc người dùng chọn.
(function(){
'use strict';
const W=typeof window!=='undefined'?window:{};
const QM=W.Q4Music;if(!QM)return;
const PLACES=[['menu','Menu'],['hq','Trụ sở'],['street','Hẻm Khu A'],['b3','Cống B3'],['market','Chợ Đêm'],['port','Bến Hàng'],['combat','Đánh nhau'],['boss','Đánh trùm'],['duel','Đánh bài'],['story','Cốt truyện']];
const ALIAS={menu:'menu','tru-so':'hq',truso:'hq',hq:'hq',pho:'street','ngoai-pho':'street',hem:'street','khu-a':'street',street:'street',b3:'b3',cong:'b3','cong-b3':'b3',cho:'market','cho-dem':'market',market:'market',ben:'port','ben-hang':'port',port:'port','danh-nhau':'combat',combat:'combat',trum:'boss','danh-trum':'boss',boss:'boss',bai:'duel','danh-bai':'duel',duel:'duel','cot-truyen':'story',truyen:'story',bang:'story',story:'story','tat-ca':'*',all:'*'};
// Liên kết chính thức của nghệ sĩ (ghi trong danh-sach.txt bằng dòng bắt đầu bằng @). Chỉ nhận https tới các trang nghe nhạc.
const LINK_HOSTS=/^(open\.spotify\.com|spotify\.link|(www\.|music\.|m\.)?youtube\.com|youtu\.be|soundcloud\.com|audiomack\.com|music\.apple\.com|(www\.)?nhaccuatui\.com|zingmp3\.vn)$/i;
let links=[];
const PREF='qt444-nhac-v1',DEF=['street','b3'];
const BASE={};for(const k in QM.PLAYLIST)BASE[k]=[...QM.PLAYLIST[k]];
const S={only:false,vol:1};try{Object.assign(S,JSON.parse(localStorage.getItem(PREF)||'{}'))}catch(e){}
let folder=[],mine=[],backTo=null;
const save=()=>{try{localStorage.setItem(PREF,JSON.stringify({only:S.only,vol:S.vol}))}catch(e){}};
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

// ---------- Ghép vào danh sách phát của music444 ----------
function rebuild(){
 for(const k of Object.keys(QM.TRACKS))if(QM.TRACKS[k].mine)delete QM.TRACKS[k];
 const by={};for(const s of [...mine,...folder]){QM.TRACKS[s.id]={name:s.name,genre:'nhạc của bạn',file:s.url,mine:true};for(const p of s.places)(by[p]=by[p]||[]).push(s.id)}
 for(const k in BASE)QM.PLAYLIST[k]=by[k]?(S.only?[...by[k]]:[...by[k],...BASE[k]]):[...BASE[k]];
 try{QM._M.picked={};QM._M.context=null}catch(e){}
}
function isMine(src){return !!src&&(src.startsWith('blob:')||/(^|\/)nhac\//.test(src))}
// Âm lượng riêng cho nhạc của bạn: nhân hệ số khi #music đang phát file của bạn.
try{const m=document.getElementById('music'),P=W.HTMLMediaElement&&Object.getOwnPropertyDescriptor(W.HTMLMediaElement.prototype,'volume');
 if(m&&P&&P.set)Object.defineProperty(m,'volume',{configurable:true,get(){const f=isMine(m.getAttribute('src'))?S.vol:1;return f?Math.min(1,P.get.call(m)/f):0},set(v){const f=isMine(m.getAttribute('src'))?S.vol:1;P.set.call(m,Math.max(0,Math.min(1,v*f)))}})}catch(e){}

// ---------- Lưu trong trình duyệt (IndexedDB) ----------
function db(){return new Promise((res,rej)=>{if(!W.indexedDB)return rej(new Error('no idb'));const r=W.indexedDB.open('qt444-nhac',1);r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function tx(mode,fn){return db().then(d=>new Promise((res,rej)=>{const t=d.transaction('songs',mode),st=t.objectStore('songs'),r=fn(st);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)}))}
function loadMine(){return tx('readonly',st=>st.getAll()).then(list=>{for(const s of mine)try{URL.revokeObjectURL(s.url)}catch(e){}mine=(list||[]).sort((a,b)=>a.added-b.added).map(r=>({id:'my:'+r.id,key:r.id,name:r.name,places:r.places||[...DEF],url:URL.createObjectURL(r.blob),src:'máy này'}))}).catch(()=>{})}
function addFiles(files){const list=[...files].filter(f=>/^audio\//.test(f.type)||/\.(mp3|m4a|ogg|wav|aac)$/i.test(f.name));if(!list.length){toastSafe('Chưa chọn file nhạc (MP3, M4A, OGG, WAV)');return Promise.resolve()}
 return Promise.all(list.map((f,k)=>tx('readwrite',st=>st.put({id:Date.now().toString(36)+k,name:f.name.replace(/\.[a-z0-9]+$/i,'').replace(/[-_]+/g,' ').slice(0,60),places:guess(f.name)||[...DEF],blob:f,added:Date.now()+k}))))
  .then(()=>{const hit=list.filter(f=>guess(f.name)).length;toastSafe('♪ Đã thêm '+list.length+' bài'+(hit?' · '+hit+' bài tự gắn vào bản đồ cùng tên':''));try{for(const p of DEF)QM._M.rot[p]=-1}catch(e){}}).catch(()=>toastSafe('Không lưu được bài (trình duyệt chặn lưu trữ hoặc hết dung lượng)'))}
function toastSafe(m){try{toast(m)}catch(e){}try{const el=document.getElementById('n4msg');if(el)el.textContent=m}catch(e){}}

// ---------- Bảng "Nhạc của tôi" ----------
function songRow(s){const own=s.id.startsWith('my:');return '<div class="n4song" data-id="'+esc(s.id)+'"><div class="n4name"><b>'+esc(s.name)+'</b><small>'+esc(s.src)+'</small></div><div class="n4places">'+
 PLACES.map(([k,l,g],j)=>(g==='bai'&&!(PLACES[j-1]||[])[2]?'<span class="n4grp">Bản đồ bài hát:</span>':'')+'<button class="n4chip'+(g==='bai'?' n4bai':'')+(s.places.includes(k)?' on':'')+'" data-p="'+k+'" '+(own?'':'disabled')+' aria-pressed="'+s.places.includes(k)+'">'+l+'</button>').join('')+
 '</div><div class="n4btns"><button class="n4play" aria-label="Nghe thử '+esc(s.name)+'">▶</button>'+(own?'<button class="n4del" aria-label="Xóa '+esc(s.name)+'">✕</button>':'')+'</div></div>'}
function panel(){
 const all=[...mine,...folder];
 const body='<div class="n4"><p class="n4lead">Thêm bài của bạn vào game. Bài được lưu ngay trong trình duyệt này, không gửi đi đâu. Bấm vào các ô bên dưới tên bài để chọn chỗ phát.</p>'+
  '<label class="n4add"><input type="file" id="n4file" accept="audio/*,.mp3,.m4a,.ogg,.wav" multiple><span>＋ THÊM BÀI TỪ MÁY</span></label><div id="n4msg" class="n4msg" role="status"></div>'+
  '<div class="n4list">'+(all.length?all.map(songRow).join(''):'<p class="n4empty">Chưa có bài nào. Bấm “THÊM BÀI TỪ MÁY”.</p>')+'</div>'+
  '<label class="n4row"><input type="checkbox" id="n4only" '+(S.only?'checked':'')+'> Chỉ phát nhạc của tôi ở những chỗ đã chọn (tắt nhạc có sẵn ở chỗ đó)</label>'+
  '<label class="n4row">Âm lượng nhạc của tôi <input type="range" id="n4vol" min="20" max="250" step="10" value="'+Math.round(S.vol*100)+'"><b id="n4volv">'+Math.round(S.vol*100)+'%</b></label>'+
  (links.length?'<div class="n4links">'+links.map(l=>'<a class="n4link" href="'+esc(l.url)+'" target="_blank" rel="noopener">♪ Nghe trên '+esc(l.label)+'</a>').join('')+'</div>':'')+
  '<details class="n4help"><summary>Muốn mọi người mở game đều nghe được?</summary><p>Chép file MP3 vào thư mục <code>dist/nhac/</code> trên GitHub, rồi thêm 1 dòng vào <code>dist/nhac/danh-sach.txt</code>, ví dụ:<br><code>sao-bang-xe-troi.mp3 | trum | SAO BĂNG XÉ TRỜI! · Quái! Lê Duy</code><br>Chỗ phát: menu, tru-so, hem, b3, cho-dem, ben-hang, danh-nhau, trum, bai, cot-truyen, tat-ca.</p><p><b>Mỗi bài một bản đồ:</b> đặt tên file theo tên bài (ví dụ <code>XÁC THIÊN THẦN!.mp3</code> hoặc <code>xac-thien-than.mp3</code>) là game tự gắn bài vào bản đồ + trùm của bài đó. Hoặc ghi tên bài ở cột chỗ phát: <code>xac-thien-than.mp3 | XÁC THIÊN THẦN!</code>.</p></details></div>';
 ldModal('NHẠC CỦA TÔI','♪ '+all.length+' BÀI',body,[['XONG',close]],'music');
 const $q=s=>document.querySelector(s);
 $q('#n4file').onchange=e=>{addFiles(e.target.files).then(loadMine).then(()=>{rebuild();panel()})};
 $q('#n4only').onchange=e=>{S.only=e.target.checked;save();rebuild()};
 $q('#n4vol').oninput=e=>{S.vol=e.target.value/100;$q('#n4volv').textContent=e.target.value+'%';save();try{const m=document.getElementById('music');m.volume=m.volume}catch(x){}};
 for(const row of document.querySelectorAll('.n4song')){const id=row.dataset.id,s=all.find(x=>x.id===id);
  row.querySelector('.n4play').onclick=()=>{try{QM.preview(id);toastSafe('♪ Đang nghe thử: '+s.name)}catch(e){}};
  const del=row.querySelector('.n4del');if(del)del.onclick=()=>{tx('readwrite',st=>st.delete(s.key)).then(loadMine).then(()=>{rebuild();panel()})};
  for(const b of row.querySelectorAll('.n4chip'))b.onclick=()=>{if(!id.startsWith('my:'))return;const p=b.dataset.p;s.places=s.places.includes(p)?s.places.filter(x=>x!==p):[...s.places,p];
   b.classList.toggle('on',s.places.includes(p));b.setAttribute('aria-pressed',s.places.includes(p));
   tx('readwrite',st=>st.get(s.key)).then(r=>r&&tx('readwrite',st=>st.put({...r,places:s.places}))).catch(()=>{});rebuild()}}
}
function close(){try{QM.release()}catch(e){}const b=backTo;backTo=null;if(b==='pause'){mode='play';pause()}else menu()}
function open(from){backTo=from;panel()}
W.Q4Nhac={open,rebuild,parseList,parsePlaces,addPlace,guess,places:()=>PLACES.map(x=>x.slice()),links:()=>links.slice(),state:()=>({folder,mine,settings:S,links})};

// ---------- Nút mở bảng ----------
try{const box=document.querySelector('.ldMenuButtons');if(box&&box.appendChild){const b=document.createElement('button');b.className='secondary';b.id='myMusic';b.textContent='♪ NHẠC CỦA TÔI';b.onclick=()=>open('menu');box.appendChild(b)}}catch(e){}
try{const old=pause;pause=function(){old.apply(this,arguments);try{if(mode!=='pause'&&!document.getElementById('pauseAI'))return;const ai=document.getElementById('pauseGrid')||document.getElementById('pauseAI');if(!ai||document.getElementById('pauseMusic'))return;const b=document.createElement('button');b.id='pauseMusic';b.className='secondary';b.textContent='♪ NHẠC CỦA TÔI';b.onclick=()=>open('pause');ai.after(b)}catch(e){}}}catch(e){}

// ---------- Khởi động: đọc thư mục nhac/ và bài đã lưu ----------
const jobs=[loadMine()];
if(typeof fetch==='function'&&!(W.location&&W.location.protocol==='file:'))jobs.push(fetch('nhac/danh-sach.txt',{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{folder=parseList(t)}).catch(()=>{}));
Promise.all(jobs).then(rebuild);
})();

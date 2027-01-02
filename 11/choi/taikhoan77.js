// Quận 444 · 7.7 "Sổ hộ khẩu". Local accounts (email + tên tài khoản), one save
// per account on this device, daily check-in, daily orders, restart, transfer code.
// The game keeps reading and writing its usual qt444-*/q444-* keys. Switching
// account swaps those keys as a whole, so no older module has to change.
(()=>{
 'use strict';
 const G=globalThis,LS=Q98Save.local,SS=Q98Save.session,doc=document;
 const STORE='qt444-tk77-v1',SNAP='qt444-tk77-snap:',BAK='qt444-tk77-bak:',SESSION='qt444-tk77-in';
 const DAILY='qt444-nhatlenh-v1';
 // Device preferences stay shared by every account on this device.
 const DEVICE=new Set(['q444-interface-57','qt444-ui','q444-gpu-v1','q444-rung-v1','q444-rung-v2','q444-music-level','qt444-music-v1','qt444-playtest-v1','qt444-playtest-v1-join','q444-tat-tieng-v1']);
 const mine=k=>/^qt?444-/.test(k)&&!k.startsWith('qt444-tk77')&&!DEVICE.has(k);
 const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const read=(k,d)=>{try{const v=JSON.parse(LS.getItem(k));return v??d}catch{return d}};
 const write=(k,v)=>{try{LS.setItem(k,JSON.stringify(v));return true}catch{return false}};
 const registry=read(STORE,null);
 const store=registry||Q98Save.directory();
 const returning=!registry&&Object.keys(store.accounts).length>0;
 if(!store.accounts||typeof store.accounts!=='object')store.accounts={};
 const saveStore=()=>write(STORE,store);
 const liveKeys=()=>LS.keys().filter(mine);
 const snapshot=()=>{const o={};for(const k of liveKeys())o[k]=LS.getItem(k);return o};
 const clearLive=()=>{for(const k of liveKeys())LS.removeItem(k)};
 const restore=o=>{for(const [k,v] of Object.entries(o||{}))if(mine(k)&&typeof v==='string')LS.setItem(k,v)};
 let leaving=false;
 // Nothing may save the old account into the new one while the page reloads.
 function reload(){leaving=true;G.ldSave=()=>{};location.reload()}
 const idOf=email=>email.trim().toLowerCase();
 const okEmail=e=>/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/.test(e);
 const okName=n=>/^[\p{L}\p{N} _.\-]{2,18}$/u.test(n.trim());
 const today=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return today(d)};
 const acct=()=>store.cur&&store.accounts[store.cur];

 function login(id,name){
  const now=Date.now();
  const known=store.accounts[id];
  if(store.cur===id){known.last=now;saveStore();SS.setItem(SESSION,id);return false}
  if(store.cur&&store.accounts[store.cur]){
   if(!write(SNAP+store.cur,snapshot())){alertBox('Máy hết chỗ lưu. Chưa đổi được tài khoản.');return null}
   clearLive();
  }else if(known)clearLive();
  // First account ever adopts the progress already on this device.
  if(known)restore(read(SNAP+id,{}));
  store.accounts[id]=known?{...known,last:now}:{email:id==='khach'?'':id,name:name.trim(),created:now,last:now};
  const changed=!!(store.cur||known);
  store.cur=id;saveStore();SS.setItem(SESSION,id);
  return changed;
 }
 function logout(){
  if(acct()&&!write(SNAP+store.cur,snapshot())){alertBox('Máy hết chỗ lưu. Chưa đăng xuất để giữ tiến độ.');return;}
  clearLive();store.cur=null;saveStore();SS.removeItem(SESSION);reload();
 }

 // ---------- UI helpers ----------
 const svg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const IC={
  user:svg('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9c0-4 3-6 7-6s7 2 7 6'),
  fire:svg('M12 22c4 0 7-3 7-7 0-5-5-7-4-12-3 2-5 5-5 8-1-1-2-2-2-4-2 2-3 5-3 8 0 4 3 7 7 7Z'),
  gift:svg('M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C9 9 7 4 10 4c2 0 2 5 2 5Zm0 0c3 0 5-5 2-5-2 0-2 5-2 5Z'),
  key:svg('M15 7a4 4 0 1 1-3 6l-7 7H3v-3l7-7a4 4 0 0 1 5-3Z'),
  undo:svg('M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3'),
  check:svg('M4 12l5 5L20 6')
 };
 function dialog(id,html,cls=''){
  let d=doc.getElementById(id);
  if(!d){d=doc.createElement('dialog');d.id=id;doc.body.append(d)}
  d.className='tk77 '+cls;d.innerHTML=html;
  if(!d.open)d.showModal();
  return d;
 }
 function alertBox(msg){
  const d=dialog('tk77msg','<header>QUẬN 444　/　SỔ HỘ KHẨU</header><p class="tk77lead">'+esc(msg)+'</p><div class="tk77row"><button class="tk77go" type="button">ĐÃ HIỂU</button></div>');
  d.querySelector('button').onclick=()=>d.close();
 }
 let toastT=0;
 function toast(html){
  let t=doc.getElementById('tk77toast');
  if(!t){t=doc.createElement('div');t.id='tk77toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');doc.body.append(t)}
  t.innerHTML=html;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');
  clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3600);
  try{G.Q4Foley?.ui?.('reward')}catch{}
 }

 // ---------- Login gate ----------
 function gate(){
  // The guest slot has its own button. Leave all four shortcuts for named saves.
  const recent=Object.entries(store.accounts).sort((a,b)=>(b[1].last||0)-(a[1].last||0));
  const list=recent.filter(([id])=>id!=='khach').slice(0,4);
  // On a fresh visit keep the soft keyboard closed until the player taps a field.
  const guestFirst=!recent.length||recent[0][0]==='khach';
  const hasLocal=!store.cur&&liveKeys().includes('qt444-living-v1');
  const d=dialog('tk77gate',
   '<div class="tk77mark" aria-hidden="true"><b>QUẬN</b><i>444</i></div>'+
   '<header>BẾN RỈ SÉT · 04:44　/　SỔ HỘ KHẨU</header>'+
   '<h2 id="tk77gateTitle">Ghi tên vào sổ</h2>'+
   '<p class="tk77lead">'+(returning?'Mùa mới · Giữ tên, chơi lại từ đầu.':'Chơi khách ngay hoặc nhập thông tin để dùng hồ sơ riêng.')+'</p>'+
   (list.length?'<div class="tk77who" role="group" aria-label="Tài khoản trên máy này">'+list.map(([id,a])=>
    '<button type="button" class="tk77acc" data-id="'+esc(id)+'">'+IC.user+'<span><b>'+esc(a.name)+'</b><small>'+esc(a.email||id)+'</small></span></button>').join('')+'</div><div class="tk77or">hoặc tài khoản khác</div>':'')+
   '<form class="tk77form" novalidate>'+
    '<label><span>Email</span><input name="email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="ten@email.com" required maxlength="120"></label>'+
    '<label><span>Tên tài khoản</span><input name="name" autocomplete="nickname" enterkeyhint="go" placeholder="Tên trong game (2–18 ký tự)" required maxlength="18"></label>'+
    '<p class="tk77err" role="alert"></p>'+
    (hasLocal?'<p class="tk77note">Tiến trình đang có trên máy này sẽ được gắn vào tài khoản đầu tiên bạn tạo.</p>':'')+
    '<div class="tk77row"><button type="button" class="tk77ghost" id="tk77guest"'+(guestFirst?' autofocus':'')+'>'+IC.user+'Chơi khách</button><button class="tk77go" type="submit">VÀO QUẬN '+svg('M4 12h16m-7-7 7 7-7 7')+'</button></div>'+
   '</form>'+
   '<p class="tk77fine">Hồ sơ chỉ lưu trên trình duyệt này. Đổi máy? Vào <b>Cài đặt</b> lấy <b>Mã chuyển máy</b>.</p>','tk77gateBox');
  d.setAttribute('aria-labelledby','tk77gateTitle');
  d.addEventListener('cancel',e=>e.preventDefault(),{once:false});
  const f=d.querySelector('form'),err=d.querySelector('.tk77err');
  const enter=(id,name)=>{const r=login(id,name);if(r===null)return;if(r)return reload();d.close();welcome()};
  d.querySelectorAll('.tk77acc').forEach(b=>b.onclick=()=>enter(b.dataset.id,store.accounts[b.dataset.id].name));
  d.querySelector('#tk77guest').onclick=()=>enter('khach','Khách');
  f.onsubmit=e=>{
   e.preventDefault();
   const email=f.email.value.trim(),name=f.name.value.trim(),id=idOf(email);
   if(!okEmail(email)){err.textContent='Email chưa đúng dạng, ví dụ: ten@email.com';f.email.focus();return}
   if(!okName(name)){err.textContent='Tên tài khoản 2–18 ký tự: chữ, số, dấu cách, . _ -';f.name.focus();return}
   const known=store.accounts[id];
   if(known&&known.name.toLowerCase()!==name.toLowerCase()){err.textContent='Email này đã có trên máy với tên “'+known.name+'”. Nhập đúng tên đó để vào.';f.name.focus();return}
   enter(id,name);
  };
 }

 // ---------- Daily check-in + orders (per account, stored in DAILY) ----------
 // Numbers are proposals (Duy has not approved them): small, never pay-to-win.
 const LADDER=[{xu:60},{xu:80},{xp:40},{xu:140},{cr:1},{xu:220},{xu:400,cr:2}];
 const ORDERS=[
  {id:'win',t:'Hoàn thành 1 hợp đồng',n:1,k:'win'},
  {id:'kill',t:'Hạ 25 dị thể',n:25,k:'kill'},
  {id:'scan',t:'Thu 3 mẫu',n:3,k:'scan'},
  {id:'gem',t:'Nhặt 8 tiêu bản',n:8,k:'gem'},
  {id:'kill2',t:'Hạ 45 dị thể',n:45,k:'kill'},
  {id:'win2',t:'Hoàn thành 2 hợp đồng',n:2,k:'win'}
 ];
 const ORDER_PAY={xu:60,xp:20},CHEST={xu:200,cr:1};
 const rewardText=r=>[r.xu&&'+'+r.xu+' xu',r.xp&&'+'+r.xp+' XP',r.cr&&'+'+r.cr+' tiêu bản'].filter(Boolean).join(' · ');
 function pay(r){
  if(typeof LD!=='object')return;
  if(r.xu)LD.coins+=r.xu;if(r.xp)LD.xp+=r.xp;if(r.cr)LD.crystals+=r.cr;
  try{ldSave()}catch{}
  try{if(mode==='menu')ldBuildMenu()}catch{}
 }
 function hash(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
 function daily(){
  const t=today();let s=read(DAILY,null);
  if(!s||typeof s!=='object')s={streak:0,best:0,last:'',claimed:'',day:'',orders:[],chest:false};
  // The wallet and the rewards it has received are saved together.
  const saved=LD.missions82?.daily;
  if(saved?.day===t&&Array.isArray(saved.orders)&&saved.orders.length===3&&saved.orders.every(o=>ORDERS.some(d=>d.id===o?.id))){
   s.day=t;s.orders=saved.orders;s.chest=!!saved.chest;
  }
  if(s.day!==t||!Array.isArray(s.orders)||s.orders.length!==3||!s.orders.every(o=>ORDERS.some(d=>d.id===o?.id))){
   let h=hash(t+(store.cur||'')),pool=ORDERS.slice(),pick=[];
   // One "win" order at most, so a day never needs two different contract goals.
   while(pick.length<3&&pool.length){const o=pool.splice(h%pool.length,1)[0];h=hash(h+'x');if(pick.some(p=>p.k===o.k))continue;pick.push(o)}
   s.day=t;s.chest=false;s.orders=pick.map(o=>({id:o.id,have:0,done:false}));
  }
  for(const o of s.orders){
   const n=ORDERS.find(x=>x.id===o.id).n;
   o.have=o.done?n:Math.max(0,Math.min(n-1,Math.floor(Number(o.have)||0)));
   o.done=o.have===n;
  }
  return s;
 }
 let D=null;
 const saveD=()=>{if(!leaving)write(DAILY,D)};
 function checkIn(){
  const t=today();
  if(D.claimed===t)return null;
  D.streak=D.last===yesterday()?D.streak+1:1;D.best=Math.max(D.best||0,D.streak);
  D.last=t;D.claimed=t;
  const r=LADDER[(D.streak-1)%7];pay(r);saveD();return r;
 }
 function welcome(){
  D=daily();saveD();chip();G.Q82?.refresh();
  if(D.claimed===today())return;
  const next=D.last===yesterday()?D.streak+1:1,slot=(next-1)%7;
  const order=D.orders.find(o=>!o.done);
  const headline=ORDERS.find(o=>o.id===order?.id);
  const d=dialog('tk77day',
   '<header>QUẬN 444　/　ĐIỂM DANH</header><h2 id="tk77dayTitle">Chào '+esc(acct()?.name||'bạn')+'</h2>'+
   '<p class="tk77lead">'+(next>1?'Chuỗi '+next+' đêm liền. Quận vẫn chờ.':'Đêm đầu của chuỗi. Ghé mỗi ngày để quà lớn dần.')+'</p>'+
   '<div class="dailyOrder77"><span>Nhật lệnh · '+esc(D.day.slice(-2)+'/'+D.day.slice(5,7))+'</span><b>'+esc(headline?.t||'Đã xong nhật lệnh')+'</b></div>'+
   '<ol class="tk77week">'+LADDER.map((r,i)=>'<li class="'+(i<slot?'got':i===slot?'now':'')+'"><small>Đêm '+(i+1)+'</small><b>'+(r.cr&&!r.xu?'◆'+r.cr:r.xp?r.xp+' XP':r.xu+' xu')+'</b><span>'+(r.cr&&!r.xu?'tiêu bản':r.xp?'':'xu')+(r.cr&&r.xu?' + ◆'+r.cr:'')+'</span></li>').join('')+'</ol>'+
   '<div class="tk77row"><button class="tk77go" type="button" id="tk77claim">'+IC.gift+' NHẬN QUÀ ĐÊM '+(slot+1)+'</button></div>');
  d.setAttribute('aria-labelledby','tk77dayTitle');
  d.querySelector('.tk77week .now').setAttribute('aria-current','step');
  d.querySelector('#tk77claim').onclick=e=>{
   const r=checkIn();e.currentTarget.disabled=true;
   d.querySelector('.tk77week .now')?.classList.add('pop');
   setTimeout(()=>{d.close();chip();if(r)toast(IC.gift+'<span><b>Điểm danh đêm '+D.streak+'</b>'+rewardText(r)+'</span>')},620);
  };
 }
 // Contract actions, not sampled HUD counters, now advance the orders.
 function tick(){
  if(!D||leaving)return;
  if(D.day!==today()){D=daily();saveD();chip();G.Q82?.refresh()}
 }
 function reflect(){if(D&&!leaving){saveD();chip()}}

 // ---------- Menu chip + account panel ----------
 function nextRecruit(){
  const Q=G.Q75;if(!Q)return '';
  const names=['QUÁI! lêDUY','Dũng','Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','BRINGHEAVENTOYOU','An & U Nhi','Giấc Mơ Có Thật'];
  for(const i of Q.order)if(!Q.unlocked(i))return {name:names[i],how:Q.condition(i),at:Q.progress(i)};
  return null;
 }
 function chip(){
  const tools=doc.querySelector('#settings57 form');
  if(!tools||!acct())return;
  let b=doc.getElementById('tk77chip');
  if(!b){b=doc.createElement('button');b.id='tk77chip';b.type='button';b.onclick=()=>{tools.closest('dialog').close();panel()};tools.querySelector(':scope > button:last-child').before(b)}
  const done=D?D.orders.filter(o=>o.done).length:0;
  b.innerHTML=IC.user+'<span class="tk77n">'+esc(acct().name)+'</span>'+(D&&D.streak?'<span class="tk77s">'+IC.fire+D.streak+'</span>':'')+'Nhật lệnh <span class="tk77o'+(done===3?' full':'')+'">'+done+'/3</span>';
  b.setAttribute('aria-label','Tài khoản '+acct().name+', chuỗi '+(D?.streak||0)+' ngày, nhật lệnh '+done+' trên 3');
 }
 function panel(){
  tick();if(!D)D=daily();
  const a=acct(),nr=nextRecruit();
  const d=dialog('tk77panel',
   '<header>QUẬN 444　/　'+esc(a.email||'CHƠI KHÁCH')+'</header><h2>'+esc(a.name)+'</h2>'+
   '<div class="tk77stats"><span>'+IC.fire+'<b>'+(D.streak||0)+'</b> đêm liền</span><span><b>'+(D.best||0)+'</b> kỷ lục chuỗi</span><span><b>'+(LD.completed|0)+'</b> hợp đồng</span></div>'+
   '<h3>Nhật lệnh hôm nay</h3><ul class="tk77orders">'+D.orders.map(o=>{const def=ORDERS.find(x=>x.id===o.id);
    return '<li class="'+(o.done?'done':'')+'"><span>'+(o.done?IC.check:'')+esc(def.t)+'</span><i style="--p:'+(o.have/def.n)+'"></i><b>'+o.have+'/'+def.n+'</b></li>'}).join('')+'</ul>'+
   '<p class="tk77note">Mỗi lệnh '+rewardText(ORDER_PAY)+'. Đủ 3 lệnh mở rương '+rewardText(CHEST)+'. Lệnh mới lúc nửa đêm.</p>'+
   (nr?'<h3>Chiêu mộ kế tiếp · '+esc(nr.name)+'</h3><p class="tk77lead">'+esc(nr.how)+'<br><b class="tk77at">'+esc(nr.at)+'</b></p>':'<h3>Đã chiêu mộ đủ 6 người</h3>')+
   '<div class="tk77row"><button type="button" class="tk77ghost" id="tk77swap">Đổi tài khoản</button><button type="button" class="tk77go" id="tk77ok">XONG</button></div>');
  d.querySelector('#tk77ok').onclick=()=>d.close();
  d.querySelector('#tk77swap').onclick=()=>{d.close();logout()};
 }

 // ---------- Settings: account, transfer code, restart ----------
 const b64e=s=>{
  const bytes=new TextEncoder().encode(s);let out='';
  for(let i=0;i<bytes.length;i+=8192)out+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(out);
 };
 const b64d=s=>new TextDecoder().decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));
 function transfer(){
  const a=acct();
  let code='';try{code='Q444-'+b64e(JSON.stringify({v:2,season:Q98Save.season,name:a.name,at:Date.now(),data:snapshot()}))}catch{}
  const d=dialog('tk77code',
   '<header>QUẬN 444　/　MÃ CHUYỂN MÁY</header><h2>Mã chuyển máy</h2>'+
   '<p class="tk77lead">Chép mã này sang máy khác, mở Cài đặt → Mã chuyển máy → Dán mã. Mã chứa toàn bộ tiến trình của “'+esc(a.name)+'”, đừng đưa cho người lạ.</p>'+
   '<div class="tk77row"><button type="button" id="saveFile77">Tải tệp lưu</button><button type="button" id="openFile77">Mở tệp lưu</button><input hidden type="file" id="file77" accept=".txt,text/plain"></div><textarea id="tk77text" rows="4" spellcheck="false" aria-label="Mã chuyển máy">'+esc(code)+'</textarea><p class="tk77err" role="alert"></p>'+
   '<div class="tk77row"><button type="button" class="tk77ghost" id="tk77copy">Chép mã</button><button type="button" class="tk77ghost" id="tk77paste">Dán mã vào tài khoản này</button><button type="button" class="tk77go" id="tk77ok">XONG</button></div>');
  const ta=d.querySelector('textarea'),err=d.querySelector('.tk77err');
  d.querySelector('#tk77ok').onclick=()=>d.close();
  const file=d.querySelector('#file77'),paste=d.querySelector('#tk77paste');
  const lock=()=>{ta.readOnly=true;for(const id of ['tk77copy','saveFile77','openFile77'])d.querySelector('#'+id).disabled=true};
  if(!code){err.textContent='Chưa tạo được mã. Hãy thử lại.';d.querySelector('#saveFile77').disabled=true;d.querySelector('#tk77copy').disabled=true}
  d.querySelector('#saveFile77').onclick=async()=>{
   const name='Quan444-'+new Date().toISOString().replace(/[:.]/g,'-')+'.txt';
   // Điện thoại mở bảng Chia sẻ để cất vào Tệp hoặc gửi cho chính mình.
   try{
    const f=new File([code],name,{type:'text/plain'});
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}
   }catch(e){if(e?.name==='AbortError')return}
   const url=URL.createObjectURL(new Blob([code],{type:'text/plain'})),link=doc.createElement('a');
   link.href=url;link.download=name;
   d.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  };
  d.querySelector('#openFile77').onclick=()=>file.click();
  file.onchange=async()=>{
   const f=file.files[0];file.value='';if(!f)return;
   if(f.size>8000000){err.textContent='Tệp quá lớn.';return}
   try{ta.value=(await f.text()).trim();paste.click()}catch{err.textContent='Không đọc được tệp.'}
  };
  d.querySelector('#tk77copy').onclick=async()=>{ta.value=code;ta.select();try{await navigator.clipboard.writeText(code);err.textContent='Đã chép.'}catch{try{doc.execCommand('copy');err.textContent='Đã chép.'}catch{err.textContent='Hãy tự chọn và chép mã.'}}};
  d.querySelector('#tk77paste').onclick=()=>{
   if(code&&ta.value.trim()===code){ta.value='';ta.focus();err.textContent='Xóa ô, dán mã từ máy kia rồi bấm lại.';return}
   let p;try{p=JSON.parse(b64d(ta.value.trim().replace(/^Q444-/,'').replace(/\s+/g,'')))}catch{}
   if(p&&(p.v===1||p.v===2&&p.season!==Q98Save.season)){err.textContent='Mã của mùa cũ. Hãy lấy mã từ bản 9.8.';return}
   if(!p||p.v!==2||!p.data||typeof p.data!=='object'||Array.isArray(p.data)||!Object.keys(p.data).some(mine)){err.textContent='Mã không đọc được. Kiểm tra đã chép đủ chưa.';return}
   let profile;try{profile=JSON.parse(p.data['qt444-living-v1'])}catch{}
   if(!profile||typeof profile!=='object'||!Number.isFinite(profile.coins)||!Number.isFinite(profile.completed)||Object.entries(p.data).some(([k,v])=>!mine(k)||typeof v!=='string')){
    err.textContent='Bản lưu thiếu dữ liệu. Tiến độ hiện tại vẫn được giữ.';return
   }
   lock();
   err.textContent='Nhập '+String(p.name||'Khách').slice(0,30)+' · '+profile.completed+' kèo · '+profile.coins+' xu'+(Number.isFinite(p.at)?' · '+new Date(p.at).toLocaleString('vi-VN'):'')+'. Sẽ thay hồ sơ hiện tại ('+LD.completed+' kèo). Giữ 2 giây để xác nhận.';
   hold(paste,'Giữ 2 giây để nhập',()=>{
    const old=snapshot();
    if(!write(BAK+store.cur,{at:Date.now(),data:old})){err.textContent='Máy thiếu chỗ sao lưu. Chưa thay tiến độ.';return}
    try{clearLive();restore(p.data)}
    catch{clearLive();restore(old);err.textContent='Không đủ chỗ nhập. Đã giữ hồ sơ cũ.';return}
    reload();
   });
  };
 }
 // Press-and-hold confirmation: no browser confirm(), hard to trigger by accident.
 function hold(btn,label,done){
  btn.classList.add('tk77hold');btn.innerHTML='<span>'+label+'</span><i></i>';
  let t=null;
  const stop=()=>{clearTimeout(t);btn.classList.remove('ing')};
  btn.onpointerdown=e=>{e.preventDefault();btn.classList.add('ing');t=setTimeout(()=>{btn.classList.remove('ing');done()},2000)};
  btn.onpointerup=btn.onpointerleave=btn.onpointercancel=stop;
  btn.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){btn.classList.add('ing');t=setTimeout(done,2000)}};
  btn.onkeyup=stop;btn.onclick=null;
 }
 function restart(){
  const a=acct();
  const d=dialog('tk77reset',
   '<header>QUẬN 444　/　CHƠI LẠI TỪ ĐẦU</header><h2>Chơi lại từ đầu?</h2>'+
   '<p class="tk77lead">Xóa tiến trình của “'+esc(a.name)+'”: hợp đồng, xu, thẻ, đồng đội đã chiêu mộ, băng đã nghe, chuỗi ngày. Cài đặt giao diện và âm lượng giữ nguyên.</p>'+
   '<p class="tk77note">Bản trước khi xóa được cất lại một lần. Có thể khôi phục trong Cài đặt cho tới lần xóa sau.</p>'+
   '<div class="tk77row"><button type="button" class="tk77ghost" id="tk77no">Thôi</button><button type="button" class="tk77go tk77red" id="tk77yes"></button></div>');
  d.querySelector('#tk77no').onclick=()=>d.close();
  hold(d.querySelector('#tk77yes'),'Giữ 2 giây để xóa',()=>{
   // A reset is only reversible if its advertised backup was actually written.
   // If storage is full/blocked, leave the current profile entirely unchanged.
   if(!write(BAK+store.cur,{at:Date.now(),data:snapshot()})){d.close();alertBox('Máy thiếu chỗ sao lưu. Tiến trình hiện tại vẫn được giữ.');return}
   clearLive();reload();
  });
 }
 function undo(){
  const b=read(BAK+store.cur,null);if(!b)return;
  const d=dialog('tk77undo','<header>QUẬN 444　/　KHÔI PHỤC</header><h2>Khôi phục bản cũ?</h2><p class="tk77lead">Đưa “'+esc(acct().name)+'” về bản lưu lúc '+new Date(b.at).toLocaleString('vi-VN')+'. Tiến trình hiện tại sẽ bị thay.</p><div class="tk77row"><button type="button" class="tk77ghost" id="tk77no">Thôi</button><button type="button" class="tk77go" id="tk77yes"></button></div>');
  d.querySelector('#tk77no').onclick=()=>d.close();
  hold(d.querySelector('#tk77yes'),'Giữ để khôi phục',()=>{clearLive();restore(b.data);LS.removeItem(BAK+store.cur);reload()});
 }
 function settings(){
  const sheet=doc.getElementById('settings57');if(!sheet||!acct())return;
  let box=doc.getElementById('tk77set');
  if(!box){box=doc.createElement('section');box.id='tk77set';box.setAttribute('aria-label','Tài khoản');const form=sheet.querySelector('form');form.querySelector(':scope > button:last-child')?.before(box)}
  const bak=read(BAK+store.cur,null);
  box.innerHTML='<div class="tk77btns"><button type="button" data-a="swap">Đổi tài khoản</button><button type="button" data-a="code">'+IC.key+'Mã chuyển máy</button>'+
   (bak?'<button type="button" data-a="undo">'+IC.undo+'Khôi phục bản cũ</button>':'')+
   '<button type="button" data-a="share">Chia sẻ game</button><button type="button" data-a="reset" class="tk77red">Chơi lại từ đầu</button></div>';
  box.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.preventDefault();sheet.close();({swap:logout,code:transfer,undo,share:()=>doc.getElementById('share98')?.click(),reset:restart})[b.dataset.a]()});
 }

 // ---------- Boot ----------
 // Typing an email must never trigger menu shortcuts (1–8, F, Enter...).
 for(const t of ['keydown','keyup'])G.addEventListener(t,e=>{if(!doc.querySelector('dialog.tk77[open]'))return;e.stopImmediatePropagation();
  if(t==='keydown'&&e.key==='Enter'&&!e.isComposing&&e.target?.form?.classList.contains('tk77form')&&e.target.tagName==='INPUT'){e.preventDefault();e.target.form.requestSubmit()}},true);
 G.addEventListener('pagehide',()=>{if(D&&!leaving)saveD()});
 const params=new URLSearchParams(location.search);
 function boot(){
  doc.getElementById('prefs57')?.addEventListener('click',settings,true);
  if(params.has('khach')&&!store.cur){if(login('khach','Khách'))return reload()}
  else if(params.has('khach')&&store.cur!=='khach'&&SS.getItem(SESSION)!==store.cur){if(login('khach','Khách'))return reload()}
  if(store.cur&&store.accounts[store.cur]&&(SS.getItem(SESSION)===store.cur||params.has('khach'))){
   SS.setItem(SESSION,store.cur);D=daily();saveD();chip();if(!params.has('khach'))welcome();
  }else gate();
  G.Q82?.refresh();
  setInterval(tick,700);

 }
 G.Q77Acc=Object.freeze({get account(){return acct()},get daily(){return D},login,logout,panel,restart,transfer,tick,ORDERS,LADDER,ORDER_PAY,CHEST,reflect});
 doc.readyState==='loading'?doc.addEventListener('DOMContentLoaded',boot):boot();
})();

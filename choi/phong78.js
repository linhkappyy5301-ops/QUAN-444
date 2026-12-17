// QUẬN 444 · 7.8.4 "DÃY PHÒNG CỦA ĐỘI". Trụ sở thành một dãy phòng: bộ ba giữ phòng vẽ tay
// (assets/xuan-ve.webp), Thiện Tori / Lâm Di Khang / Dacol có phòng dựng bằng CSS với sprite sẵn có.
// Mỗi người có thanh LUYỆN CHIÊU (tinh thể → % sát thương của chính người đó khi dẫn đội).
// Không thêm ảnh mới. Không đổi save chính: cấp luyện nằm ở localStorage 'qt444-phong-v1'
// (taikhoan77.js tự đổi mọi khóa qt444-* theo tài khoản, kể cả khóa này).
//
// ┌──────────────── ĐỀ XUẤT · chờ Duy duyệt (PROPOSALS) ────────────────┐
// │ MAX   = 5 cấp luyện chiêu cho mỗi người                             │
// │ STEP  = +5% sát thương mỗi cấp (tối đa +25%)                         │
// │         Áp lên mọi đòn "own" của người đang dẫn đội (đánh thường +   │
// │         chiêu), vì chiêu đặc trưng nằm rải ở nhiều module, không tách │
// │         sạch được. Triệu hồi / hỗ trợ (own=false) không được cộng.   │
// │ COST  = 4 / 6 / 8 / 11 / 15 tinh thể cho cấp 1→5 (tổng 44 / người)  │
// │ Lời thoại của Thiện, Khang, Dacol: tạm, ngắn, trung tính.            │
// └─────────────────────────────────────────────────────────────────────┘
(()=>{
'use strict';
const G=globalThis,KEY='qt444-phong-v1',MAX=5,STEP=.05,COST=[4,6,8,11,15];
const by=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=6;
function read(){
 const d={v:1,lv:Array(N).fill(0)};
 try{const r=JSON.parse(localStorage.getItem(KEY)||'null');
  if(r&&Array.isArray(r.lv))r.lv.slice(0,N).forEach((x,i)=>{d.lv[i]=Number.isInteger(x)?Math.max(0,Math.min(MAX,x)):0})}catch(e){}
 return d}
let S=read();
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const level=i=>S.lv[i]||0;
const bonus=i=>1+STEP*level(i);
const has=i=>!G.Q75||G.Q75.unlocked(i);

// ---------- Trong trận: nhân sát thương của chính người dẫn đội ----------
const mul=own=>{if(!own||mode!=='play'||typeof active!=='number')return 1;return bonus(active)};
if(typeof hitEnemy==='function'){const mob=hitEnemy;hitEnemy=function(e,n,own=true,...rest){return mob.call(this,e,typeof n==='number'?n*mul(own):n,own,...rest)}}
if(typeof hitBoss==='function'){const big=hitBoss;hitBoss=function(n,own=true,...rest){return big.call(this,typeof n==='number'?n*mul(own):n,own,...rest)}}
// Đổi tài khoản / nhập mã chuyển máy có thể thay khóa dưới chân: đọc lại trước mỗi trận và mỗi lần mở trụ sở.
if(typeof ldDeploy==='function'){const go=ldDeploy;ldDeploy=function(){S=read();return go.apply(this,arguments)}}

// ---------- Người trong dãy phòng ----------
const NAMES=['Lê Duy','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol'];
const SIGN=[null,null,null,'CHỢ MỚI','CỐNG B3','THỦ THIÊM'];
const LINES=[
 null,null,null,
 ['Ôn bài trước, ra hẻm sau.','Phi dao phải về đúng tay. Tập thêm vài lượt.','Phòng nhỏ, đủ chỗ cho một tấm bảng.'],
 ['Đèn còn dầu. Tập thêm chút.','Thiêu thân bay chậm thì đốt thêm một tim đèn.','Dưới cống quen rồi, ở đây sáng quá.'],
 ['Ngưng một nhịp. Rồi bắn.','Đếm tới hai rồi hẵng siết cò.','Cửa sổ này nhìn về phía Thủ Thiêm.']
];
// Bộ ba: câu riêng khi đứng trước thanh luyện chiêu (không thay câu chuyện trong interface57).
const TRAIN=[
 ['Năm cấp hả? Tui lên đủ năm trước khi Dũng kịp lau ống kính.','Đưa tinh thể đây. Đêm nay tui muốn đánh một cú cho cả hẻm nghe.'],
 ['Luyện chiêu thì để tui quay lại. Cảnh “trước và sau”, bán được đó.','Tay nhanh, mắt nhanh, chạy cũng nhanh. Mà quay vẫn rung.'],
 ['Luyện thì được, nhưng chừa vài viên tinh thể cho Xưởng Sắt nha.','Em ghi lại từng cấp. Lỡ mai đánh hụt thì biết sai ở đâu.']
];
function art(i){
 if(i===5)return 'assets/'+(G.Q444Skins?.dacolFile?.('idle')||'ghost/idle.webp');
 return 'assets/'+['human-idle.png','motion/dung-idle.webp','motion/linh-idle.webp','duo72/thien.idle.webp','duo72/khang.idle.webp'][i];
}
function goal(i){
 const c=G.Q75?.condition?.(i)||'',p=G.Q75?.progress?.(i)||'';
 return c+(p&&p!=='Đã mở'?' · '+p:'');
}
function crystals(){return Math.max(0,Math.floor(LD.crystals||0))}

// ---------- Dựng dãy phòng trên khung #room57 của interface57 ----------
let sel=0,at=[0,0,0,0,0,0],rendered=null;
function cell(i){
 const open=has(i),c=G.chars?.[i]?.color||(typeof chars!=='undefined'&&chars[i]?.color)||'#d8995b';
 return '<div class="cell78 t'+i+(open?'':' shut78')+'" style="--tone:'+c+'"><i class="sign78" aria-hidden="true">'+SIGN[i]+'</i><i class="prop78" aria-hidden="true"></i>'+
  '<button class="mate57 room78'+(open?'':' locked78')+'" id="talk57-'+i+'" type="button" aria-pressed="false" aria-label="'+(open?'Phòng của '+NAMES[i]:'Phòng khóa · '+NAMES[i]+' · '+esc(goal(i)))+'">'+
  (open?'<img alt="" src="'+art(i)+'">':'<span class="door78"><i class="lock78" aria-hidden="true"></i><small>'+esc(G.Q75?.condition?.(i)||'Chưa vào đội')+'</small></span>')+
  '<b>'+NAMES[i]+'</b></button></div>';
}
function trainHTML(){
 return '<div id="train78" role="group" aria-label="Luyện chiêu"><span class="tlabel78"><b>LUYỆN CHIÊU</b><em id="pct78"></em></span>'+
  '<span class="pips78" id="pips78" aria-hidden="true">'+'<i></i>'.repeat(MAX)+'</span>'+
  '<button type="button" id="train78btn"></button></div>';
}
function wallet(){const w=document.querySelector('#dialog .ldWallet span');if(w)w.textContent='✦ '+crystals()+' TINH THỂ'}
function paintTrain(){
 const box=by('train78');if(!box)return;
 const i=sel,lv=level(i),open=has(i),cost=COST[lv],btn=by('train78btn');
 box.style.setProperty('--tone',(typeof chars!=='undefined'&&chars[i]?.color)||'#d8995b');
 by('pct78').textContent=lv?'+'+Math.round(STEP*lv*100)+'% sát thương':'chưa luyện';
 by('pips78').querySelectorAll('i').forEach((p,k)=>p.classList.toggle('on',k<lv));
 let label,why='';
 if(!open){label='CHƯA VÀO ĐỘI';why='Mở phòng trước rồi mới luyện được.'}
 else if(lv>=MAX){label='ĐÃ TỐI ĐA'}
 else{label='LUYỆN · ✦ '+cost;if(crystals()<cost)why='Cần ✦ '+cost+' tinh thể, đang có ✦ '+crystals()+'.'}
 btn.innerHTML=esc(label).replace('✦','<i class="cr78" aria-hidden="true">✦</i>');btn.disabled=!open||lv>=MAX||crystals()<cost;
 btn.title=why||(NAMES[i]+' · cấp '+(lv+1)+'/'+MAX+': +'+Math.round(STEP*(lv+1)*100)+'% sát thương khi dẫn đội');
 btn.setAttribute('aria-label',NAMES[i]+' · luyện chiêu cấp '+lv+'/'+MAX+' · '+(why||label));
 box.classList.toggle('max78',lv>=MAX);box.classList.toggle('shut78',!open);
}
function speak(i,text){
 const room=by('room57');if(!room)return;
 room.querySelectorAll('.mate57').forEach(b=>b.setAttribute('aria-pressed',String(b.id==='talk57-'+i)));
 const s=room.querySelector('.comm57 strong'),p=room.querySelector('.comm57 p');
 if(s)s.textContent=has(i)?NAMES[i]:'Phòng khóa · '+NAMES[i];
 if(p)p.textContent=text;
}
function pick(i,again){
 const same=sel===i;sel=i;
 if(i>=3){
  if(same&&again!==false)at[i]=(at[i]+1)%LINES[i].length;
  speak(i,has(i)?LINES[i][at[i]]:'Cửa còn khóa. '+goal(i));
 }
 paintTrain();
 // Chỉ cuộn ngang hành lang (màn hẹp), không kéo cả bảng trụ sở.
 const st=document.querySelector('#room57 .stage57'),wing=by('talk57-'+i)?.closest('.wing78');
 if(st&&wing&&st.scrollWidth>st.clientWidth+4){const x=wing.getBoundingClientRect().left-st.getBoundingClientRect().left+st.scrollLeft;if(Math.abs(x-st.scrollLeft)>4)st.scrollTo({left:x,behavior:'smooth'})}
}
function train(){
 const i=sel,lv=level(i),cost=COST[lv];
 if(!has(i)||lv>=MAX||crystals()<cost)return false;
 LD.crystals=crystals()-cost;ldSave();S.lv[i]=lv+1;save();
 try{sound(520,.12,'triangle',.05);setTimeout(()=>{try{sound(780,.16,'triangle',.045)}catch(e){}},110)}catch(e){}
 const line=i<3?TRAIN[i][lv%2]:LINES[i][(lv+1)%LINES[i].length];
 speak(i,line);
 const room=by('talk57-'+i);if(room){room.classList.remove('up78');void room.offsetWidth;room.classList.add('up78')}
 wallet();paintTrain();
 return true;
}
function hall(room){
 const stage=room.querySelector('.stage57');if(!stage||stage.querySelector('.hall78'))return;
 const trio=[...stage.querySelectorAll('.mate57')];
 const paint=document.createElement('div');paint.className='wing78 paint78';paint.setAttribute('aria-label','Phòng Xuân Về');
 trio.forEach(b=>paint.append(b));
 const fresh=document.createElement('div');fresh.className='wing78 new78';fresh.setAttribute('aria-label','Phòng mới');
 fresh.innerHTML=[3,4,5].map(cell).join('');
 const h=document.createElement('div');h.className='hall78';h.append(paint,fresh);
 stage.append(h);stage.classList.add('rooms78');
 // Hai mũi tên chỉ hiện khi màn hẹp phải cuộn ngang.
 room.insertAdjacentHTML('beforeend','<button type="button" class="go78 prev78" id="hallPrev78" aria-label="Về phòng Xuân Về" title="Phòng Xuân Về">‹</button><button type="button" class="go78 next78" id="hallNext78" aria-label="Sang ba phòng kế bên" title="Ba phòng kế bên">›</button>');
 const mid=()=>{for(const g of room.querySelectorAll('.go78'))g.style.top=Math.round(stage.offsetTop+stage.offsetHeight*.42-20)+'px'};
 mid();addEventListener('resize',mid,{passive:true});
 const scrollTo=el=>{const r=el.getBoundingClientRect(),s=stage.getBoundingClientRect();stage.scrollBy({left:r.left-s.left,behavior:'smooth'})};
 by('hallPrev78').onclick=()=>scrollTo(paint);by('hallNext78').onclick=()=>scrollTo(fresh);
 const wing=()=>room.classList.toggle('far78',stage.scrollLeft>stage.clientWidth*.4);
 stage.addEventListener('scroll',wing,{passive:true});wing();
 [3,4,5].forEach(i=>by('talk57-'+i).onclick=()=>pick(i));
 trio.forEach(b=>{const i=Number(b.id.slice(-1));b.addEventListener('click',()=>{sel=i;paintTrain()})});
 // Nút "câu tiếp" của interface57 chỉ biết bộ ba.
 const more=by('more57');if(more){const next=more.onclick;more.onclick=function(){if(sel>=3)return pick(sel);return next?.apply(this,arguments)}}
}
function dock(opts){
 if(opts.id==='hqDock78')return;
 opts.id='hqDock78';opts.classList.add('tidy78');
 const main=['hqMissions','streetHubBtn'].map(by).filter(b=>b&&opts.contains(b));
 const more=document.createElement('div');more.className='more78';more.setAttribute('role','group');more.setAttribute('aria-label','Tiện ích trụ sở');
 for(const b of [...opts.querySelectorAll(':scope > button')])if(!main.includes(b))more.append(b);
 const home=by('hqHome');if(home&&more.contains(home))more.append(home);
 main.forEach(b=>{b.classList.add('main78');opts.append(b)});
 opts.append(more);
 const vp=by('streetHubBtn');if(vp&&!vp.querySelector('span:not(.keyHint59)'))vp.insertAdjacentHTML('beforeend','<span>Chợ & người quen</span>');
}
function decorate(){
 const d=by('dialog'),h=d?.querySelector('h2'),room=by('room57'),opts=d?.querySelector('.ldHQOptions');
 if(!h||!room||!opts||h===rendered)return;
 rendered=h;S=read();at=[0,0,0,0,0,0];
 h.textContent='DÃY PHÒNG CỦA ĐỘI';
 const tag=d.querySelector('.dialogtag');if(tag)tag.textContent='TRỤ SỞ XUÂN VỀ　/　QUẬN 444';
 room.setAttribute('aria-label','Dãy phòng của đội');
 hall(room);
 const comm=room.querySelector('.comm57');if(comm&&!by('train78'))comm.insertAdjacentHTML('afterend',trainHTML());
 by('train78btn').onclick=train;
 dock(opts);
 const on=room.querySelector('.mate57[aria-pressed=true]');sel=on?Number(on.id.slice(-1)):0;
 paintTrain();
}
const panel=by('dialog');
if(panel&&typeof MutationObserver!=='undefined')new MutationObserver(decorate).observe(panel,{childList:true});
decorate();

G.Q78Phong=Object.freeze({KEY,MAX,STEP,COST,level,bonus,
 get state(){return {v:S.v,lv:S.lv.slice()}},reload(){S=read();paintTrain()},
 select:i=>{if(Number.isInteger(i)&&i>=0&&i<N)pick(i,false)},train,get selected(){return sel}});
})();

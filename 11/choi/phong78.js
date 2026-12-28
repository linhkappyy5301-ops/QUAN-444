// QUẬN 444 · 7.8.4 "DÃY PHÒNG CỦA ĐỘI". Trụ sở thành một dãy phòng: bộ ba giữ phòng vẽ tay
// (assets/xuan-ve.webp), Thiện Tori / Lâm Di Khang / Dacol có phòng dựng bằng CSS với sprite sẵn có.
// Mùa 98 · Cấp đã trả tiền giữ nguyên +5% sát thương. "picks" lưu hướng
// đã chọn cho từng tầng của từng nhân vật, dùng chung hồ sơ qt444-phong-v1.
(()=>{
'use strict';
const G=globalThis,KEY='qt444-phong-v1',MAX=5,STEP=.05,COST=Object.freeze([4,6,8,11,15]),REP=Object.freeze([0,0,0,0,0]);
const by=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const N=chars.length;
function read(){
 const d={v:1,lv:Array(N).fill(0),picks:Array.from({length:N},()=>Array(MAX).fill(-1))};
 try{
  const r=JSON.parse(Q98Save.local.getItem(KEY)||'null');
  if(Array.isArray(r?.lv))r.lv.slice(0,N).forEach((x,i)=>{
   d.lv[i]=Number.isInteger(x)?Math.max(0,Math.min(MAX,x)):0;
   for(let t=0;t<d.lv[i];t++){
    const picked=r.picks?.[i]?.[t];
    if(picked===0||picked===1)d.picks[i][t]=picked;
   }
  });
 }catch{}
 return d;
}
let S=read();
const choice=(i,t)=>S.picks[i]?.[t]??-1;
const reputation=()=>G.Q72Life?.read()?.rep||0;
const level=i=>S.lv[i]||0;
const bonus=i=>1+STEP*level(i);
const has=i=>!G.Q75||G.Q75.unlocked(i);

// ---------- Trong trận: nhân sát thương của chính người dẫn đội ----------
const mul=own=>{if(!own||mode!=='play'||typeof active!=='number')return 1;return bonus(active)*(G.Q72Life?.boosted()?1.10:1)};
if(typeof hitEnemy==='function'){const mob=hitEnemy;hitEnemy=function(e,n,own=true,...rest){return mob.call(this,e,typeof n==='number'?n*mul(own):n,own,...rest)}}
if(typeof hitBoss==='function'){const big=hitBoss;hitBoss=function(n,own=true,...rest){return big.call(this,typeof n==='number'?n*mul(own):n,own,...rest)}}
// Đổi tài khoản / nhập mã chuyển máy có thể thay khóa dưới chân: đọc lại trước mỗi trận và mỗi lần mở trụ sở.
if(typeof ldDeploy==='function'){const go=ldDeploy;ldDeploy=function(){S=read();return go.apply(this,arguments)}}

// ---------- Người trong dãy phòng ----------
const NAMES=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','BRINGHEAVENTOYOU','An & Uni','Giấc Mơ Có Thật'];
const SIGN=[null,null,null,'CHỢ MÙ','CỐNG NGẦM','QUẬN 222','CHỢ MÙ','PHỈ THÚY','XUÂNVỀ','BẾN TÀU'];
const guests=[8,6,3,7,9,4,5];
const LINES=[
 null,null,null,
 ['Tôi điểm danh cả lúc tan trường. Dạo này sợ đếm thiếu.','Phi dao thì dễ. Khó là giữ cho tụi nhỏ đừng bắt chước.','Hôm qua lớp đủ mặt. Sáng nay trên bảng dư một cái tên.'],
 ['Đừng thổi tắt đèn. Tôi đang đếm thiêu thân.','Chúng bay theo đèn. Từ dưới cống lên đây, tôi chưa đốt đèn lần nào.','Lạ thật. Tắt đèn rồi, cái bóng của tôi vẫn còn.'],
 ['Duy, đừng rap hết câu. Chừa một nhịp cho tao.','Hai tiếng đầu là tao gõ. Tiếng thứ ba ở dưới cầu.','Cửa sổ khóa trong. Dấu giày ở ngoài. Mình ở tầng mấy?'],
 ['Thầy đi đâu cũng được. Thầy nói mấy giờ về đi.','Còn cái ghế. Để con chừa cho thầy nha.'],
 ['Anh vô trước đi. Em bè cho.','Em gõ nhỏ thôi. Anh nghe tiếng trong vách trả lời hông?'],
 ['Uni trải bài ở trụ sở. Bên Mỹ, An vừa hô máy chạy.','Rút trúng lá Tháp rồi. An ơi, cắt cảnh lẹ!'],
 ['Cái đồng hồ đứng im. Mấy ngôi sao bên trong vẫn trôi.','Dưới lớp thạch, bốn con mắt cùng chớp.']
];
// Bộ ba: câu riêng khi đứng trước thanh luyện chiêu (không thay câu chuyện trong interface57).
const TRAIN=[
 ['Năm cấp hả? Tao lên đủ năm trước khi Dũng kịp lau ống kính.','Dũng, lùi ra một bước. Tao đền được cái kính, đền không nổi cái máy.'],
 ['Luyện chiêu thì để tui quay lại. Cảnh “trước và sau”, bán được đó.','Tay nhanh, mắt nhanh, chạy cũng nhanh. Mà quay vẫn rung.'],
 ['Luyện thì được, nhưng chừa vài lọ tiêu bản cho Xưởng Sắt nha.','Em ghi lại từng cấp. Lỡ mai đánh hụt thì biết sai ở đâu.']
];
function art(i){
 if(i>=8)return portraitURL72(i);
 if(i>=6)return 'v27/'+chars[i].key+'/stand.webp';
 if(!G.Q16Skins&&i===3&&G.Q995Jet?.worn())return G.Q995Jet.standee()||'assets/duo72/thien.idle.webp';
 if(i===5)return G.Q16Skins?'assets/ghost/idle.webp':'assets/'+(G.Q444Skins?.dacolFile?.('idle')||'ghost/idle.webp');
 return 'assets/'+['../v10-private/team15/duy.png','../v10-private/team15/dung.png','../v10-private/team15/linh.png','duo72/thien.idle.webp','duo72/khang.idle.webp'][i];
}
function goal(i){
 const c=G.Q75?.condition?.(i)||'',p=G.Q75?.progress?.(i)||'';
 return c+(p&&p!=='Đã mở'?' · '+p:'');
}
function crystals(){return Math.max(0,Math.floor(LD.crystals||0))}

// ---------- Dựng dãy phòng trên khung #room57 của interface57 ----------
let sel=0,at=Array(N).fill(0),rendered=null;
function cell(i){
 const open=has(i),c=G.chars?.[i]?.color||(typeof chars!=='undefined'&&chars[i]?.color)||'#d8995b';
 return '<div class="cell78 t'+i+(open?'':' shut78')+'" style="--tone:'+c+'"><i class="sign78" aria-hidden="true">'+SIGN[i]+'</i><i class="prop78" aria-hidden="true"></i>'+
  '<button class="mate57 room78'+(open?'':' locked78')+'" id="talk57-'+i+'" type="button" aria-pressed="false" aria-label="'+(open?'Phòng của '+NAMES[i]:'Phòng khóa · '+NAMES[i]+' · '+esc(goal(i)))+'">'+
  (open?'<img alt="" src="'+art(i)+'">':'<span class="door78"><i class="lock78" aria-hidden="true"></i><small>'+esc(G.Q75?.condition?.(i)||'Chưa vào đội')+'</small></span>')+
  '<b>'+(i===7?'HEAVEN':NAMES[i])+'</b></button></div>';
}
function trainHTML(){
 const action=(id,label,gain)=>'<button type="button" class="mod982" id="'+id+'">'+
  '<b>'+label+' <i></i></b><span class="effect982">'+gain+'</span><span class="price982"></span></button>';
 return '<div id="train78" role="group" aria-label="Quản lý nhân vật"><button type="button" id="captain997" class="captain997">Đổi đội trưởng</button>'+
  action('hqUpgrade','NÂNG CẤP','+7 HP · +2 ATK')+action('train78btn','LUYỆN CHIÊU','Cây kỹ năng')+'</div>';
}
function wallet(){
 const w=document.querySelector('#dialog .ldWallet');
 if(!w)return;
 w.querySelector('b').textContent='◈ '+G.QTien999.balance(LD.coins);
 w.querySelector('span').textContent='✦ '+crystals()+' TIÊU BẢN';
}
function paintTrain(){
 const box=by('train78');if(!box)return;
 const i=sel,open=has(i),price=ldForgePrice(i);
 wallet();
 box.setAttribute('aria-label',NAMES[i]+' · Nâng cấp và luyện chiêu');
 function paint(id,lv,coins,gem,name,gain){
  const btn=by(id),max=lv>=MAX;
  const cost=(coins?G.QTien999.balance(coins)+' · ':'')+gem+' tiêu bản';
  const label=!open?'Chưa vào đội':max?'Tối đa':cost;
  const shortCoins=Math.max(0,coins-LD.coins),shortGem=Math.max(0,gem-crystals());
  const need=[shortCoins&&G.QTien999.balance(shortCoins),shortGem&&shortGem+' tiêu bản'].filter(Boolean).join(' · ');
  btn.disabled=!open||max||!!need;
  btn.querySelector('b i').textContent=lv+'/'+MAX;
  btn.querySelector('.price982').textContent=open&&!max&&need?'Thiếu '+need:label;
  btn.dataset.hero=String(i);btn.dataset.level=String(lv);
  btn.querySelector('.effect982').textContent=max?gain(lv):gain(1);
  btn.title=NAMES[i]+' · '+name+' '+lv+'/'+MAX+' · '+label+
    (open&&!max&&need?' · Thiếu '+need:'')+(open?' · '+(max?'Tổng ':'Mỗi cấp ')+gain(max?MAX:1):'');
  btn.setAttribute('aria-label',btn.title);
  btn.style.setProperty('--lv982',lv*100/MAX+'%');
  btn.classList.toggle('max78',max);
 }
 paint('hqUpgrade',price.level,price.coins,price.crystals,'Nâng cấp',n=>G.Q999?G.Q999.gainText(i):'+'+n*7+' HP · +'+n*2+' ATK');
 const tree=by('train78btn'),lv=level(i);
 tree.disabled=!open;
 tree.setAttribute('aria-haspopup','dialog');
 tree.querySelector('b i').textContent=lv+'/'+MAX;
 tree.querySelector('.effect982').textContent=open?'Cây kỹ năng':'Chưa vào đội';
 tree.querySelector('.price982').textContent=!open?'':lv===MAX?'Đổi nhánh':S.picks[i].slice(0,lv).includes(-1)?'Chọn nhánh':COST[lv]+' tiêu bản';
 tree.title=NAMES[i]+' · Cây kỹ năng · '+lv+'/'+MAX;
 tree.setAttribute('aria-label','Luyện chiêu · '+tree.title);
 tree.style.setProperty('--lv982',lv*100/MAX+'%');
}
function upgrade(i,expectedLevel){
 if(mode!=='hq'||i!==sel||!has(i))return false;
 const price=ldForgePrice(i);
 if(price.level!==expectedLevel||price.level>=MAX||LD.coins<price.coins||LD.crystals<price.crystals){
  wallet();paintTrain();speak(i,'Kiểm tra lại cấp rèn và giá đang hiện.');return false
 }
 if(!ldForge(i,expectedLevel)){
  wallet();paintTrain();speak(i,ldSaveNotice11());return false
 }
 speak(i,'Đã rèn '+expectedLevel+' → '+LD.upgrades[i]+'/'+MAX+' · Máu '+G.Q999.hpAt(i)+' · Công '+G.Q999.atkAt(i)+' · −'+G.QTien999.balance(price.coins)+' · −'+price.crystals+' tiêu bản');
 celebrate(i);
 return true
}
function celebrate(i){
 const room=by('talk57-'+i);
 if(room){room.classList.remove('up78');void room.offsetWidth;room.classList.add('up78')}
 wallet();paintTrain();
 try{sound(520,.12,'triangle',.05);setTimeout(()=>{try{sound(780,.16,'triangle',.045)}catch(e){}},110)}catch(e){}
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
 by('room57')?.classList.toggle('far78',i>=3);
 if(i<3&&by('talk57-'+i)?.getAttribute('aria-pressed')==='false')by('talk57-'+i).click();
 if(i>=3){
  if(same&&again!==false)at[i]=(at[i]+1)%LINES[i].length;
  speak(i,has(i)?LINES[i][at[i]]:'Cửa còn khóa. '+goal(i));
 }
 paintTrain();
 // Chỉ cuộn ngang hành lang (màn hẹp), không kéo cả bảng trụ sở.
 const st=document.querySelector('#room57 .stage57'),wing=by('talk57-'+i)?.closest('.wing78');
 if(st&&wing&&st.scrollWidth>st.clientWidth+4){const x=wing.getBoundingClientRect().left-st.getBoundingClientRect().left+st.scrollLeft;if(Math.abs(x-st.scrollLeft)>4)st.scrollTo({left:x,behavior:'smooth'})}
}
function train(){return G.QTree992?.open(sel)??false}
function learn(i,t,side){
 if(mode!=='hq'||i!==sel||!Number.isInteger(i)||i<0||i>=N||!has(i)||
    !Number.isInteger(t)||t<0||t>=MAX||(side!==0&&side!==1)||!G.QBranch992?.trees[i]?.[t]?.[side])return false;
 const lv=level(i),cost=t===lv?COST[t]:0;
 if(t>lv||choice(i,t)===side||(cost&&(reputation()<REP[t]||crystals()<cost)))return false;
 // Rebuild the save from the current account. Fail closed if another tab has
 // already spent these crystals or changed any of the six trees.
 const store=Q98Save.local,old=LD.crystals;
 let previous;
 try{
  previous=store.getItem(KEY);
  const disk=read();
  if(JSON.stringify(disk)!==JSON.stringify(S))return false;
  const wallet=JSON.parse(store.getItem('qt444-living-v1')||'null');
  if(cost&&wallet&&wallet.crystals!==old)return false;
  disk.picks[i][t]=side;
  if(cost)disk.lv[i]++;
  store.setItem(KEY,JSON.stringify(disk));
  if(cost){
   LD.crystals=old-cost;
   if(!ldSave()){
    LD.crystals=old;
    if(previous===null)store.removeItem(KEY);else store.setItem(KEY,previous);
    return false;
   }
  }
  S=disk;
 }catch{LD.crystals=old;return false}
 speak(i,i<3?TRAIN[i][t%2]:LINES[i][(t+1)%LINES[i].length]);
 celebrate(i);
 return true;
}
function hall(room){
 const stage=room.querySelector('.stage57');if(!stage||stage.querySelector('.hall78'))return;
 const trio=[...stage.querySelectorAll('.mate57')];
 const paint=document.createElement('div');paint.className='wing78 paint78';paint.setAttribute('aria-label','Phòng Xuân Về');
 trio.forEach(b=>paint.append(b));
 const fresh=document.createElement('div');fresh.className='wing78 new78';fresh.setAttribute('aria-label','Phòng mới');
 fresh.innerHTML=guests.map(cell).join('');
 const h=document.createElement('div');h.id='hall78';h.className='hall78';h.append(paint,fresh);
 stage.append(h);stage.classList.add('rooms78');
 for(const i of [3,4,5])G.Q444Skins?.refreshRoomGuest?.(i);
 room.insertAdjacentHTML('beforeend','<button type="button" class="go78 prev78" id="hallPrev78" aria-label="Về phòng Xuân Về" title="Phòng Xuân Về">‹</button><button type="button" class="go78 next78" id="hallNext78" aria-label="Sang dãy phòng kế bên" title="Dãy phòng kế bên">›</button>');
 const mid=()=>{for(const g of room.querySelectorAll('.go78'))g.style.top=Math.round(stage.offsetTop+stage.offsetHeight*.42-20)+'px'};
 // Đổi cánh bằng nút. Chỉ giữ nhóm đang xem trong thứ tự bàn phím.
 const setWing=far=>{
  const target=far?guests:[0,1,2];
  pick(target.find(has)??target[0],false);mid()
 };
 by('hallPrev78').onclick=()=>setWing(false);by('hallNext78').onclick=()=>setWing(true);
 mid();
 guests.forEach(i=>by('talk57-'+i).onclick=()=>pick(i));
 trio.forEach(b=>{const i=Number(b.id.slice(-1));b.addEventListener('click',()=>{sel=i;room.classList.remove('far78');paintTrain()})});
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
 rendered=h;S=read();at=Array(N).fill(0);
 h.textContent='DÃY PHÒNG CỦA ĐỘI';
 const tag=d.querySelector('.dialogtag');if(tag)tag.textContent='TRỤ SỞ XUÂN VỀ　/　QUẬN 444';
 room.setAttribute('aria-label','Dãy phòng của đội');
 hall(room);
 const comm=room.querySelector('.comm57');if(comm&&!by('train78'))comm.insertAdjacentHTML('afterend',trainHTML());
 by('train78btn').onclick=train;
 const upgradeButton=by('hqUpgrade');
 upgradeButton.onclick=e=>{
  if(e.detail>1||upgradeButton.disabled)return;
  const {hero,level}=upgradeButton.dataset;
  upgrade(Number(hero),Number(level));
 };
 by('captain997').onclick=()=>G.Q75?.openTeam(()=>{pick(G.Q75.main,false)});
 dock(opts);
 const on=room.querySelector('.mate57[aria-pressed=true]');sel=on?Number(on.id.slice(-1)):0;
 pick(G.Q75?.main??sel,false);
}
const panel=by('dialog');
if(panel&&typeof MutationObserver!=='undefined')new MutationObserver(decorate).observe(panel,{childList:true});
decorate();

G.Q78Phong=Object.freeze({KEY,MAX,STEP,COST,REP,level,bonus,choice,learn,reputation,
 get state(){return {v:S.v,lv:S.lv.slice(),picks:S.picks.map(p=>p.slice())}},reload(){S=read();paintTrain()},
 refresh:paintTrain,select:i=>{if(Number.isInteger(i)&&i>=0&&i<N)pick(i,false)},upgrade,train,art,get selected(){return sel}});
})();

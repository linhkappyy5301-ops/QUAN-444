/* QUẬN 444 · 9.9.9 · SỨC MẠNH & CHIÊU
   1. Nâng chỉ số 5 mốc theo đường cong (QUÁI! lêDUY: 135→600 máu, 26→400 công). Người khác theo
      cùng tỉ lệ với chỉ số gốc của mình. Áp cho CẢ ĐỘI khi vào kèo (hỗ trợ cũng mạnh lên).
   2. Quái tăng theo hạng kèo: máu × đường cong công, đòn × đường cong máu, ứng với mốc nâng
      mà người chơi nên có ở hạng đó (F=0 … A/S=5). Trùm S ≈ 10–20k máu. Đấu trường, phòng tập
      và kèo luyện không áp.
   3. Chiêu: mỗi nhân vật 2 ô, mỗi ô 5 cấp. Mỗi cấp tăng sát thương của chiêu và giảm hồi chiêu.
      Mở ô 2 và nâng cấp chiêu nằm chung trong bảng Luyện chiêu.
   4. QUÁI! lêDUY: hút máu theo mốc nâng (5% → 25% sát thương gây ra), chiêu 1 lao tới địch XA NHẤT,
      chiêu 2 nhảy xuống địch MẠNH NHẤT (miễn sát thương, rồi Cuồng Huyết 2 giây).
   Cấp chiêu lưu ở q444-chieu-v1 (theo tài khoản). Mọi con số là ĐỀ XUẤT chờ chủ dự án duyệt. */
(()=>{
'use strict';
const G=globalThis,D=document,by=id=>D.getElementById(id);
if(G.Q999)return;

// ---------- Đường cong chỉ số ----------
const HPC=[1,1.3,1.74,2.41,3.3,4.444];     // Duy 135 175 235 325 445 600
const ATC=[1,1.6,2.8,5.2,9.4,15.4];       // Duy  26  42  73 135 244 400
const lvOf=i=>{try{return Math.max(0,Math.min(5,LD.upgrades?.[i]|0))}catch{return 0}};
// First forge for a new member reinforces the entire party, including future recruits.
const links=(i=-1,L=0)=>chars.reduce((n,_,k)=>n+((i===k?L:lvOf(k))>0?1:0),0);
// Use the same numbers in the forge, roster and deployment. Compute from
// base stats on every deployment, never from a previously buffed party.
const factor=(stat,pve)=>pve?(G.QHang143?.multiplier(stat)??1):1;
const health=(i,L,rate)=>Math.round(chars[i].hp*HPC[L]*(1+.03*links(i,L))*rate);
const attack=(i,L,rate)=>Math.round(chars[i].atk*ATC[L]*rate);
const hpAt=(i,L=lvOf(i),pve=true)=>health(i,L,factor('hp',pve));
const atkAt=(i,L=lvOf(i),pve=true)=>attack(i,L,factor('atk',pve));
function grow(){
 if(!Array.isArray(party))return;
 const pve=ldAccepted&&ldContract&&!ldContract.arena999&&!ldContract.practice&&!Q4.spec?.practice&&
  !G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q18Practice?.active;
 const hpRate=factor('hp',pve),atkRate=factor('atk',pve);
 party.forEach((m,i)=>{
  if(!m||!chars[i])return;
  const lv=lvOf(i);
  m.maxhp=health(i,lv,hpRate);m.hp=m.maxhp;
  m.atk=attack(i,lv,atkRate);m.breakRate143=atkRate;
 });
 try{buildParty();updateHUD()}catch{}
}
function gainText(i){
 const L=lvOf(i);
 if(L>=5)return 'Máu '+hpAt(i,5)+' · Công '+atkAt(i,5);
 if(G.innerWidth<=450||G.innerHeight<=500)
  return '+'+(hpAt(i,L+1)-hpAt(i,L))+' Máu · +'+(atkAt(i,L+1)-atkAt(i,L))+' Công';
 return 'Máu '+hpAt(i,L)+'→'+hpAt(i,L+1)+' · Công '+atkAt(i,L)+'→'+atkAt(i,L+1);
}

// ---------- Quái theo hạng kèo ----------
const RANKLV=[0,1,2,3,4,5,5];
const arena=()=>!!G.QArena999?.active;
function scaled(){
 try{
  if(mode!=='play'||!ldAccepted||!ldContract||arena())return false;
  if(Q4.spec?.practice||G.Q59Tap?.active||G.Q80Training?.active||G.Q76Beat?.training)return false;
  return true;
 }catch{return false}
}
const ri=()=>{const r=ldContract?.ri;return Number.isInteger(r)?Math.max(0,Math.min(6,r)):5};
const hpMul=()=>ATC[RANKLV[ri()]],dmgMul=()=>HPC[RANKLV[ri()]];
const seen=new WeakSet();
function scaleFoes(){
 if(!scaled())return;
 const m=hpMul();if(m===1)return;
 const list=[...enemies];if(boss)list.push(boss);
 const meteor=G.Q64Meteor?.state?.entity;if(meteor)list.push(meteor);
 for(const e of list){
  if(!e||seen.has(e)||e.dead)continue;
  seen.add(e);
  // Trùm kèo S trâu thêm ×1,6 so với cùng mốc (đánh khi đã max cấp vẫn phải mất công).
  const k=e===boss&&ri()===6?m*BOSS_S:m;
  e.hp*=k;if(e.max>0)e.max*=k;if(e.maxhp>0)e.maxhp*=k;
 }
}
const BOSS_S=1.6;
// Ở Giáp ×80 máu tính theo phần trăm, nên trùm S nhận phần vỡ giáp ít hơn tương ứng.
// Giáp ×80: combo thường của Duy (có Máu Sắt hút máu) vỡ giáp trùm S chậm hơn 30%; phản đòn giữ nguyên.
function tough(e){return scaled()&&e&&e===boss&&ri()===6&&active===0?1/1.3:1}
const hurt0=hurt;
hurt=function(n){
 if(n>0&&scaled())arguments[0]=n*dmgMul();
 return hurt0.apply(this,arguments);
};
// Giáp ×80: vỡ giáp tính theo % máu, nên nhân thêm theo độ chênh sức mạnh để nâng cấp vẫn có ý nghĩa.
function breakScale(){
 if(!scaled())return 1;
 const mine=ATC[lvOf(active)],need=hpMul();
 return Math.max(.4,Math.min(1.5,mine/need));
}

// ---------- Chiêu: cấp, giá, hiệu quả ----------
const KEY='q444-chieu-v1';
const store=()=>G.Q98Save?.local||localStorage;
function read(){
 try{const x=JSON.parse(store().getItem(KEY)||'{}');
  return {lv:chars.map((_,i)=>[0,1].map(j=>Math.max(1,Math.min(5,x.lv?.[i]?.[j]|0||1))))}}
 catch{return {lv:chars.map(()=>[1,1])}}
}
let S=read();
const save=()=>{try{store().setItem(KEY,JSON.stringify(S));return true}catch{return false}};
const MULT=[1,1,1.15,1.32,1.52,1.75],CDR=[0,0,.05,.10,.15,.20];
const COST=[null,{xu:1500,cr:2},{xu:8000,cr:4},{xu:30000,cr:6},{xu:100000,cr:10}];
const level=(i,j)=>S.lv[i]?.[j]||1;
const swapper=(i,j)=>j===1&&(i===1||i===2); // Dũng, Linh: ô 2 là đổi dị thể / tinh thể
function skillMul(i,j){
 if(swapper(i,1)&&j===0)return MULT[level(i,0)]*(1+.04*(level(i,1)-1));
 return MULT[level(i,j)];
}
function skillCdr(i,j){
 if(swapper(i,1)&&j===0)return CDR[level(i,0)]+.04*(level(i,1)-1);
 return CDR[level(i,j)];
}
// Cửa sổ sau khi ra chiêu: đòn trúng trong khoảng này được nhân theo cấp chiêu.
const SUMMON={'1,0':10,'4,1':10},STEALTH={'3,0':2.1,'5,0':2.1};
let win=null;
const cast0=G.Q59FX.skill;
G.Q59FX.skill=function(i){
 const h=active,ok=cast0.apply(this,arguments);
 if(ok&&mode==='play'&&!(swapper(h,i)&&!G.Q82Combat?.sample(h,i))){
  const k=h+','+i,mul=skillMul(h,i);
  win={h,mul,until:elapsed+(SUMMON[k]||STEALTH[k]||.9),summon:!!SUMMON[k],own:!SUMMON[k]};
  const cd=G.Q444Next?.state?.cool;
  if(cd&&cd[i]>0)cd[i]*=1-skillCdr(h,i);
 }
 return ok;
};

// ---------- Lê Duy ----------
const STEAL=[0,.05,.10,.15,.20,.25];
let rage={until:-1,mul:1},leap=null,stealNote=0;
function duyLeap(p,s,spend){
 const list=targets(player,over>0?520:420).filter(e=>!G.Q80Combat||G.Q80Combat.reachable(e,true));
 if(!list.length){toast('GIÁNG TRẢO · KHÔNG CÓ ĐỊCH TRONG TẦM');return false}
 const t=list.includes(boss)?boss:list.reduce((a,b)=>(b.hp>a.hp?b:a));
 spend();
 const dur=.42;
 leap={t:0,dur,target:t,from:{x:player.x,y:player.y}};
 player.inv=Math.max(player.inv||0,dur+1);
 player.attack=.32;
 try{if(typeof u4Cancel==='function')u4Cancel();ring(player.x,player.y,'#ff6a4a',55,.3);burst(player.x,player.y,'#ff8a5a',14)}catch{}
 toast(s.name.toUpperCase());
 return true;
}
function stepLeap(dt){
 if(!leap)return;
 const L=leap,e=L.target;L.t+=dt;
 const k=Math.min(1,L.t/L.dur);
 const tx=e&&!e.dead?e.x:L.to?.x??L.from.x,ty=e&&!e.dead?e.y:L.to?.y??L.from.y;
 L.to={x:tx,y:ty};
 const gx=L.from.x+(tx-L.from.x)*k,gy=L.from.y+(ty-L.from.y)*k;
 const dx=gx-player.x,dy=gy-player.y,d=Math.hypot(dx,dy);
 // dừng cách mục tiêu một chút để không đè lên nó
 const stop=e===boss?60:30,rem=Math.hypot(tx-player.x,ty-player.y);
 if(d>.01&&rem>stop)moveO(player,dx*Math.min(1,(rem-stop)/Math.max(d,1)),dy*Math.min(1,(rem-stop)/Math.max(d,1)),16);
 player.z=Math.sin(Math.PI*k)*120;player.vz=0;
 player.face=tx<player.x?-1:1;
 if(k<1)return;
 player.z=0;leap=null;
 const p=party[active],lv=level(0,1),evo=over>0;
 const hit=targets({x:tx,y:ty},115);
 const impact=()=>{for(const m of hit){
  const hp=m.hp;
  if(m===boss)hitBoss(p.atk*(evo?2.6:2),true);else hitEnemy(m,p.atk*(evo?2.6:2),true);
  if(m.hp<hp&&!m.dead)m.stun=Math.max(m.stun||0,m===boss?.6:1);
 }};
 // Đi qua đường 'đòn đến trễ' của cây Luyện chiêu, để nhánh Hút máu/Dấu răng vẫn tính cho Giáng Trảo.
 if(G.QBranch992?.rush)G.QBranch992.rush(L,impact);else impact();
 player.inv=Math.max(player.inv||0,1);
 rage={until:elapsed+2+(G.QTuyet999?.rageBonus?.()||0),mul:2+.25*(lv-1)};
 try{G.QTuyet999?.landed?.(tx,ty)}catch{} // 9.9.9d: Vòng Lửa / Địa Ngục Trảo
 try{ring(tx,ty,'#ff5a3a',125,.5);ring(tx,ty,'#ffd07a',80,.35);burst(tx,ty,'#ff7a4a',34);shake=Math.max(shake,.32);q4Sfx?.('heavy')}catch{}
 try{G.Q4J?.num(player.x,player.y,96,'CUỒNG HUYẾT ×'+String(rage.mul).replace('.',','),'#ff8a5a',true)}catch{}
}

// ---------- Nhân sát thương: cấp chiêu, Cuồng Huyết, hút máu ----------
function boost(n,own){
 if(!(n>0)||mode!=='play')return n;
 if(win&&elapsed<win.until&&win.h===active&&(own?win.own:win.summon||!own))n*=win.mul;
 if(own&&active===0&&elapsed<rage.until)n*=rage.mul;
 return n;
}
function steal(n,own){
 if(!own||active!==0||!(n>0)||mode!=='play'||Q4.spec?.practice)return;
 const p=party[0];if(!p||p.hp<=0||p.hp>=p.maxhp)return;
 const add=Math.min(p.maxhp-p.hp,n*STEAL[lvOf(0)]);
 if(add<.5)return;
 p.hp+=add;hudAt=0;
 if(elapsed-stealNote>.45){stealNote=elapsed;try{G.Q4J?.num(player.x,player.y,88,'+'+Math.round(add)+' HP','#ff7f8f')}catch{}}
}
const mob0=hitEnemy,boss0=hitBoss;
hitEnemy=function(e,n,own=true){
 if(!e||e.dead)return mob0.apply(this,arguments);
 const k=boost(n,own),f=e.hp/(e.max||e.hp||1);arguments[1]=k;
 const out=mob0.apply(this,arguments);
 if(e.dead||e.hp/(e.max||e.hp||1)<f-1e-9)steal(k,own);
 return out;
};
hitBoss=function(n,own=true){
 const b=boss;if(!b||b.dead)return boss0.apply(this,arguments);
 const k=boost(n,own),f=b.hp/(b.max||b.hp||1);arguments[0]=k;
 const out=boss0.apply(this,arguments);
 if(b.dead||b.hp/(b.max||b.hp||1)<f-1e-9)steal(k,own);
 return out;
};
const up0=update;
update=function(dt){
 const out=up0.apply(this,arguments);
 if(mode==='play'){scaleFoes();stepLeap(dt)}else leap=null;
 return out;
};

// ---------- Mô tả chiêu chi tiết ----------
const pct=x=>Math.round(x*100)+'%';
const DESC=[
 [{name:'Đột kích Huyết Sắt',tag:'U · Lao',text:'Lao tới địch xa nhất, gây 170% công (Quái 260%) và choáng. Gần như bất tử khi lao.',meta:'25 EN · hồi 6 giây'},
  {name:'Giáng Trảo',tag:'I · Nhảy',text:'Giáng xuống địch mạnh nhất, 200% công (Quái 260%) và choáng. Miễn thương khi bay, sau đó tăng công 2 giây.',meta:'22 EN · hồi 5 giây',extra:l=>'Cuồng Huyết ×'+String(2+.25*(l-1)).replace('.',',')}],
 [{name:'Triệu hồi dị thể',tag:'U · Gọi',text:'Gọi dị thể đã quét đánh cùng 10 giây. Mỗi địch nó hạ hồi 12 HP.',meta:'32 EN · hồi 12 giây'},
  {name:'Đổi dị thể',tag:'I · Đổi',text:'Chọn dị thể cho lần gọi tới. Mỗi cấp: Triệu hồi +4% sức mạnh, −4% hồi chiêu.',meta:'Miễn phí'}],
 [{name:'Thạch Anh Trắng',tag:'U · Tinh thể',text:'Trắng: khiên, đóng băng. Tím: nổ 145% công. Xanh: hồi 22 HP, bắn 80% công.',meta:'22 EN · hồi 8 giây'},
  {name:'Đổi tinh thể',tag:'I · Đổi',text:'Đổi Trắng → Tím → Xanh. Mỗi cấp: Thạch Anh +4% sức mạnh, −4% hồi chiêu.',meta:'Miễn phí'}],
 [{name:'Ẩn mình',tag:'U · Tàng hình',text:'Ẩn mình, né mọi đòn 2 giây. Đánh từ bóng tối mạnh hơn.',meta:'22 EN · hồi 6 giây'},
  {name:'Xuyên ảnh',tag:'I · Lao chém',text:'Lao tới chém choáng. Mục tiêu dính dấu dao thì lao xa hơn.',meta:'26 EN · hồi 5 giây'}],
 [{name:'Lên đèn',tag:'U · Lửa',text:'Thắp đèn đốt quái quanh mình. Quái dính bướm đau hơn, ở xa vẫn trúng.',meta:'28 EN · hồi 7 giây'},
  {name:'Gọi xác',tag:'I · Gọi',text:'Gọi xác sống đánh cùng 10 giây, ưu tiên quái dính bướm.',meta:'32 EN · hồi 12 giây'}],
 [{name:'Mất Sóng',tag:'U · Lướt',text:'Lướt rồi ẩn thân 2 giây. Đánh lúc ẩn mạnh hơn.',meta:'22 EN · hồi 6 giây'},
  {name:'Siết Bóng',tag:'I · Trói',text:'Trói địch có dấu Nanh Bạc. Càng nhiều dấu (tối đa 3) càng đau.',meta:'26 EN · hồi 5 giây'}],
 [{name:'Chừa chỗ',tag:'U · Ghế',text:'Đặt ghế, bấm U lần nữa để về và kéo quái. Về đúng nhịp thứ tư: hồi Cắn bóng.',meta:'14 EN · hồi 2,9 giây sau khi về'},
  {name:'Cắn bóng',tag:'I · Cắn',text:'Hàm cắn dọc đường tới ghế. Vừa về ghế thì cắn một vòng.',meta:'20 EN · hồi 2,35 giây'}],
 [{name:'Bè cho anh',tag:'U · Nhịp',text:'Đứng cạnh bàn phím để hồi máu. Đánh đúng phách để mở mặt nạ.',meta:'16 EN · hồi 4,375 giây'},
  {name:'Đàn rơi',tag:'I · Nện',text:'Đàn rơi xuống sau một phách. Đeo mặt nạ thì gọi thêm một cây.',meta:'22 EN · hồi 3,75 giây'}],
 [{name:'Trăng giả',tag:'U · Tarot',text:'Đánh dấu, gây nhiễu địch. Khi An xuất chiến, Jump Cut chém liên tiếp ba nhát.',meta:'15 EN · hồi 3,2 giây'},
  {name:'Tòa tháp',tag:'I · Tarot',text:'Giáng tháp, treo địch. An dùng Retake trở lại vị trí và hồi máu đã mất trong ba giây.',meta:'24 EN · hồi 5 giây'}],
 [{name:'Hú sao băng',tag:'U · Gọi',text:'Ba sao băng rơi liên tiếp. Thoát xác để bắn Tia xuyên.',meta:'18 EN · hồi 3,8 giây'},
  {name:'Sóng thạch',tag:'I · Đẩy',text:'Đẩy địch và đỡ một đòn. Dạng Tâm Linh dùng Tâm chấn kéo địch rồi kích nổ.',meta:'21 EN · hồi 4,5 giây'}]
];
function effectLine(i,j,l){
 if(swapper(i,j))return '+'+(4*(l-1))+'% sức mạnh · −'+(4*(l-1))+'% hồi chiêu cho chiêu 1';
 const d=DESC[i][j];
 return 'Sát thương ×'+String(MULT[l]).replace('.',',')+' · Hồi chiêu −'+pct(CDR[l])+(d.extra?' · '+d.extra(l):'');
}

// ---------- Bảng Luyện chiêu: tab CHIÊU ----------
const NAMES=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','BRINGHEAVENTOYOU','An & U Nhi','Giấc Mơ Có Thật'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function heroNow(tree){
 const n=tree.querySelector('#treeRoot992 b')?.textContent?.trim()||'';
 const i=NAMES.findIndex(x=>x.toLowerCase()===n.toLowerCase());
 return i<0?0:i;
}
function canSpend(c){return LD.coins>=c.xu&&LD.crystals>=c.cr}
function upgrade(i,j){
 const l=level(i,j),c=COST[l];
 if(!c||!canSpend(c)||mode!=='hq')return false;
 if(j===1&&!G.Q82?.hasSecond(i))return false;
 const prev=[LD.coins,LD.crystals];
 LD.coins-=c.xu;LD.crystals-=c.cr;S.lv[i][j]=l+1;
 if(!save()){S.lv[i][j]=l;LD.coins=prev[0];LD.crystals=prev[1];return false}
 if(ldSave()===false){S.lv[i][j]=l;LD.coins=prev[0];LD.crystals=prev[1];save();return false}
 return true;
}
// 9.9.9d: cấp 3 mở Biến chiêu, cấp 5 mở Tuyệt chiêu (tuyet999.js).
function moc(i,j,l){
 const m=G.QTuyet999?.moc?.(i,j);if(!m)return '';
 return '<ul class="k9moc">'+[3,5].map((L,k)=>'<li class="'+(l>=L?'on':'')+'"><b>'+(l>=L?'✦ ':'🔒 ')+'Cấp '+L+' · '+(k?'Tuyệt chiêu':'Biến chiêu')+': '+esc(m[k].n)+'</b><span>'+esc(m[k].t)+'</span></li>').join('')+'</ul>';
}
function card(i,j){
 const d=DESC[i][j],l=level(i,j),open=j===0||!!G.Q82?.hasSecond(i);
 const pips=[1,2,3,4,5].map(k=>'<i class="'+(k<=l&&open?'on':'')+'"></i>').join('');
 const c=COST[l];
 let foot;
 if(!open){
  const P=G.Q82,can=!!P?.buyable?.(i),credit=P&&P.state?P.state.done>P.used:false;
  foot='<div class="k9need">'+(credit?'Đủ lượt mở':'Cần 1 lượt mở (xong 1 việc ngày hoặc tuần)')+' · '+(P?.price||0)+' xu</div>'+
   '<button type="button" class="k9go" data-k9="unlock" '+(can?'':'disabled')+'>MỞ Ô CHIÊU 2</button>';
 }else if(!c){
  foot='<div class="k9need max">ĐÃ TỐI ĐA</div>';
 }else{
  const nm=G.QTuyet999?.moc?.(i,j),unlock=(l+1===3||l+1===5)&&nm?' · MỞ '+nm[l+1===3?0:1].n.toUpperCase():'';
  foot='<div class="k9need">Cấp '+(l+1)+': '+esc(effectLine(i,j,l+1)+unlock)+'</div><div class="k9cost"><b>'+c.xu+' xu</b> · '+c.cr+' tiêu bản</div>'+
   '<button type="button" class="k9go" data-k9="up'+j+'" '+(canSpend(c)&&mode==='hq'?'':'disabled')+'>NÂNG LÊN CẤP '+(l+1)+'</button>';
 }
 const stamp=G.QGlyph1392?.icon(i,j?'i':'u').replace('<svg ','<svg width="26" height="26" ');
 return '<article class="k9card'+(open?'':' locked')+'"><header><span class="k9key">'+(stamp||(j?'I':'U'))+'</span><div><small>'+esc(d.tag)+' · '+esc(d.meta)+'</small><h3>'+esc(d.name)+'</h3></div><div class="k9pips" aria-label="Cấp '+l+'/5">'+pips+'</div></header>'+
  (open?'<p class="k9now">Cấp '+l+'/5: '+esc(effectLine(i,j,l))+'</p>':'<p class="k9now">Ô khóa</p>')+foot+'<details class="k9more1424"><summary>Cách hoạt động · Mốc cấp 3/5</summary><p>'+esc(d.text)+'</p>'+moc(i,j,open?l:0)+'</details></article>';
}
function panel(tree){
 const i=heroNow(tree),L=lvOf(i);
 const duy=i===0?'<p class="k9passive"><b>Nội tại · Máu Sắt</b> Mỗi đòn hút '+pct(STEAL[L])+' sát thương thành máu (tối đa 25%).</p>':'';
 return '<div class="k9head"><b>'+esc(NAMES[i])+'</b><span>Máu '+hpAt(i)+' · Công '+atkAt(i)+'</span></div>'+duy+
  '<div class="k9grid">'+card(i,0)+card(i,1)+'</div><p class="k9note" role="status"></p>';
}
function mount(){
 const tree=by('tree992');if(!tree||tree.dataset.k9)return;
 tree.dataset.k9='1';
 const head=tree.querySelector('header');
 const tabs=D.createElement('div');tabs.className='k9tabs';tabs.setAttribute('role','tablist');
 tabs.innerHTML='<button type="button" role="tab" data-tab="skills">NÂNG CHIÊU</button><button type="button" role="tab" data-tab="tree">NHÁNH LUYỆN</button>';
 head.querySelector('h2').after(tabs);
 const box=D.createElement('section');box.className='k9box';box.setAttribute('aria-label','Chiêu và cấp chiêu');
 tree.querySelector('.desk992').before(box);
 let tab='skills';
 const paint=()=>{
  tree.classList.toggle('k9on',tab==='skills');
  tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===tab)));
  if(tab==='skills')box.innerHTML=panel(tree);
 };
 tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.tab;paint()});
 box.addEventListener('click',e=>{
  const b=e.target.closest('button[data-k9]');if(!b||b.disabled)return;
  const i=heroNow(tree),note=()=>box.querySelector('.k9note');
  const coins=LD.coins,gems=LD.crystals;
  let ok=false,msg='';
  if(b.dataset.k9==='unlock'){ok=!!G.Q82?.unlock?.(i);msg=ok?'Đã mở ô chiêu 2':'Chưa mở được ô chiêu 2.'}
  else{
   const j=+b.dataset.k9.slice(2),cost=COST[level(i,j)];
   ok=upgrade(i,j);
   msg=ok?DESC[i][j].name+' lên cấp '+level(i,j):cost&&!canSpend(cost)?'Chưa đủ tiền hoặc tiêu bản.':'Chưa lưu được. Số dư vẫn giữ nguyên.';
  }
  if(ok)msg+=' · −'+G.QTien999.balance(coins-LD.coins)+(gems>LD.crystals?' · −'+(gems-LD.crystals)+' tiêu bản':'');
  G.QTree992.refresh();
  paint();const n=note();if(n)n.textContent=msg;
 });
 new MutationObserver(()=>{if(tree.open){if(!tree.dataset.k9open){tree.dataset.k9open='1';tab='skills'}paint()}else delete tree.dataset.k9open})
  .observe(tree,{attributes:true,attributeFilter:['open']});
 new MutationObserver(()=>{if(tree.open&&tab==='skills')paint()}).observe(tree.querySelector('#treeRoot992 b'),{childList:true,characterData:true,subtree:true});
}
mount();

// Kèo thắng luôn trả ít nhất mức tiền gốc của hạng (S ≥ 520m), dù kèo đến từ nguồn nào.
const done0=ldComplete;
ldComplete=function(){
 const c=ldContract,H=G.Q4H?.H;
 if(c&&H&&Number.isInteger(c.ri)&&H.coins?.[c.ri]&&!(c.coins>=H.coins[c.ri]))c.coins=H.coins[c.ri];
 return done0.apply(this,arguments);
};
G.Q999=Object.freeze({reload(){S=read();return S},tough,get leapToken(){return leap},grow,gainText,hpAt,atkAt,links,level,skillMul,breakScale,duyLeap,
 get hpMul(){return scaled()?hpMul():1},get dmgMul(){return scaled()?dmgMul():1},
 steal:()=>STEAL[lvOf(0)],desc:DESC,curves:{hp:HPC,atk:ATC}});
})();

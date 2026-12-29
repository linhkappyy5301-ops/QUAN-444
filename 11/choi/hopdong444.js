// QUẬN 444 — Alpha 5.3 "SỔ LỆNH F–S": hợp đồng đủ 7 hạng F E D C B A S, bốc ngẫu nhiên đa hạng.
// · HẠNG NHÀ THÁM HIỂM (ldRank(), theo XP, lưu trong qt444-living-v1) và HẠNG HỢP ĐỒNG (c.rank / c.ri, độ khó) là HAI biến riêng.
// · Bảng 3 ô: mỗi ô bốc hạng theo bảng xác suất quanh hạng nhà thám hiểm; trần = hạng nhà thám hiểm. Luôn có ≥2 hạng khác nhau
//   khi đã mở ≥2 hạng, và luôn có ít nhất 1 hợp đồng không cao hơn hạng của mình.
// · Mỗi hợp đồng còn bốc: khu, khách (NPC), kiểu nhiệm vụ, mục tiêu, thời tiết/điều kiện, TIN BÁO sự kiện (đội tranh công, kho giấu,
//   đột biến, radio, vùng nhiễu, yên ắng) và một BIẾN THỂ (tinh nhuệ / nhiều tiêu bản / thường). Tin báo là thật: sự kiện trong màn
//   đúng như bảng ghi.
// · MỌI CON SỐ Ở ĐÂY LÀ ĐỀ XUẤT CHỜ DUY DUYỆT (bảng H bên dưới). A và S giữ đúng độ khó/thưởng của bản 4.0–5.2.
// Nạp SAU q444-frontier.js (nó định nghĩa lại ldRoll) và TRƯỚC music444.js / bai444.js / story444.js (chúng bọc ldBoard/ldRoll/ldBrief).
(function(){
'use strict';
const W=typeof window!=='undefined'?window:globalThis;
const R=LD_RANKS; // ['F','E','D','C','B','A','S']
const H={
 // độ khó (nhân HP/sát thương/tốc độ quái). A=.88, S=1.28 như cũ.
 diff:[.58,.64,.70,.76,.82,.88,1.28],
 xp:[35,45,55,66,78,90,180],
 // 9.9.9 · xu nội bộ, hiển thị ×10.000 đồng: F 1,5m · E 4m · D 10m · C 25m · B 70m · A 200m · S 520m
 coins:[150,400,1000,2500,7000,20000,52000],
 bonus:[10,12,14,16,18,20,40],
 // tỉ lệ mục tiêu so với mẫu hạng A (F làm ít việc hơn nhiều)
 scale:[.4,.5,.6,.7,.85,1,1],
 label:['CẢNH GIÁC','CĂNG THẲNG','NGUY HIỂM','KHÓ','GẮT','NGHIÊM TRỌNG','NGUY CẤP'],
 // xác suất theo độ lệch (hạng hợp đồng − hạng nhà thám hiểm); hạng ngoài [F, trần] bị bỏ rồi chia lại
 offset:{'-4':.04,'-3':.07,'-2':.13,'-1':.22,'0':.34,'1':.15},
 above:0, // Higher risk changes challenge and pay, never the player's clearance.
 rareS:.055, // S appears sparingly on mixed boards. The explicit S filter is unchanged.
 slots:3,
 // tin báo sự kiện (giống tỉ lệ cũ của district25)
 events:[['rival',.30],['cache',.18],['mutation',.16],['radio',.12],['hazard',.10],['none',.14]],
 mods:[['thuong',.6],['tinhnhue',.22],['nhieutt',.18]]
};
const EVT={rival:'Có đội khác tranh công',cache:'Có kho đồ giấu',mutation:'Dị thể đột biến',radio:'Radio bắt được tín hiệu',hazard:'Vùng nhiễu nguy hiểm',none:'Tạm yên ắng'};
const MOD={thuong:null,tinhnhue:{name:'DỊ THỂ TINH NHUỆ',desc:'Quái khỏe hơn 12%, thưởng xu +20%'},nhieutt:{name:'NHIỀU TIÊU BẢN',desc:'Thêm 1 tiêu bản phải thu, thưởng xu +10%'}};
const pickW=list=>{let s=list.reduce((a,b)=>a+b[1],0),r=Math.random()*s;for(const [k,w] of list){if((r-=w)<0)return k}return list[list.length-1][0]};
const capOf=r=>Math.min(6,r+H.above);
function weights(r){const cap=capOf(r),out=[];for(let k=0;k<=cap;k++){const w=H.offset[String(k-r)]||0;if(w>0)out.push([k,k===6?w*H.rareS:w])}
 // người chơi hạng thấp: hạng F luôn có mặt trong bảng xác suất
 if(!out.length)out.push([0,1]);return out}
function chance(r){const w=weights(r),s=w.reduce((a,b)=>a+b[1],0);const o={};for(const [k,v] of w)o[R[k]]=v/s;return o}
// Bốc 3 hạng: ≥2 hạng khác nhau nếu có thể, ≥1 hạng ≤ hạng nhà thám hiểm.
function rollRanks(r,n=H.slots){const w=weights(r);let ks=[];for(let t=0;t<40;t++){ks=[];for(let i=0;i<n;i++)ks.push(pickW(w));
  const distinct=new Set(ks).size>1||w.length<2,safe=ks.some(k=>k<=r);if(distinct&&safe)break}
 return ks.sort((a,b)=>a-b)}
function scaled(v,sc,min){return Math.max(min,Math.round(v*sc))}
function make(rank,variant=0,source=null,others=[]){
 let ri=typeof rank==='number'?rank:R.indexOf(rank);if(ri<0)ri=5;rank=R[ri];
 let src;
 if(source)src=source;
 else if(ri===6)src=ldRand(S_CONTRACTS);
 else if(ri===4&&Math.random()<.3)src=ldRand(S_CONTRACTS.filter(v=>!v[8]));
 else src=ldRand(A_CONTRACTS);
 let [title,cat,zone,npc,desc,c,s,k,boss]=src;
 const sc=ri===4&&S_CONTRACTS.includes(src)?.7:H.scale[ri];
 if(ri<6){boss=false;if(cat==='Săn boss')cat='Săn dị thể'}
 c=scaled(c,sc,cat==='Thu hồi'?2:1);s=scaled(s,sc,cat==='Tiêu bản'||cat==='Truy vết'?1:0);k=scaled(k,sc,1);
 const mod=ri>=2?pickW(H.mods):pickW([['thuong',.75],['nhieutt',.25]]);
 if(mod==='nhieutt'&&c<6)c+=1;
 const evt=(LD.completed||0)===0?'rival':pickW(H.events);
 let coins=H.coins[ri]+Math.round(H.coins[ri]*Math.min(.15,ldTrust(npc)*.03));if(mod==='tinhnhue')coins=Math.round(coins*1.2);if(mod==='nhieutt')coins=Math.round(coins*1.1);
 const offer={id:rank+'-'+Date.now()+'-'+variant+'-'+Math.floor(Math.random()*1e5),rank,ri,zone,cat,npc,desc,c,s,k,boss:!!boss,title,theme:null,rare:false,
  condition:ldRand(['Mưa bụi','Mất điện cục bộ','Sóng nhiễu','Sương mù nhiễm từ','Mưa về đêm','Đèn chập chờn']),
  recommend:cat==='Tiêu bản'||cat==='Truy vết'?1:cat==='Thu hồi'?2:0,xp:H.xp[ri],coins,optS:s<4?s+1:0,optK:k<11?k+(ri<3?1:2):0,bonus:H.bonus[ri],evt,mod,v:'fs'};
 W.Q80Director?.assign(offer,others);
 return offer;
}
// Bốc cả bảng: hạng khác nhau, khu khác nhau khi được, không trùng khách/tiêu đề.
function roll(filter=null){
 const r=ldRank();let ks;
 if(filter&&R.includes(filter)){const fi=Math.min(capOf(r),R.indexOf(filter));ks=[fi,fi,fi]}else ks=rollRanks(r);
 const zones=ldShuffle([0,1,2,3]),offers=[];
 ks.forEach((ri,i)=>{
  const sources=ri===6?S_CONTRACTS:ri===4&&Math.random()<.3?S_CONTRACTS.filter(v=>!v[8]):A_CONTRACTS;
  const local=sources.filter(x=>x[2]===zones[i]&&!offers.some(o=>o.title===x[0]));
  const fresh=local.filter(x=>!offers.some(o=>o.npc===x[3]));
  const pool=fresh.length?fresh:local.length?local:sources;
  const m=make(ri,i,W.Q80Director?.source(pool)||ldRand(pool),offers);
  if(offers.some(o=>o.npc===m.npc)){const free=LD_NPCS.filter(n=>n.id!=='mai'&&!offers.some(o=>o.npc===n.id));if(free.length)m.npc=ldRand(free).id}
  offers.push(m)});
 ldOffers=offers;return offers;
}
ldMake=make;
ldRoll=roll;
ldDifficulty=function(){const c=ldContract;if(!c)return 1;let d=c.ri==null||c.ri<0||c.ri>6?(c.rank==='S'?1.28:.88):H.diff[c.ri];
 // hợp đồng cũ chỉ có A/S (đang lưu giữa chừng) vẫn ra đúng số cũ
 if(c.v!=='fs'&&c.song==null&&!c.a5)d=c.rank==='S'?1.28:c.rank==='A'?.88:d;
 if(c.mod==='tinhnhue')d*=1.12;return d};
// Sự kiện trong màn đúng như TIN BÁO trên hợp đồng.
try{const _ev=ldChooseEvent;ldChooseEvent=function(){const r=_ev.apply(this,arguments);try{const c=ldContract;if(c&&c.evt&&EVT[c.evt]&&ldEvent)ldEvent.type=c.evt}catch(e){}return r}}catch(e){}

const lab=c=>c.risk68===2?'LIỀU MẠNG':c.risk68===1?'MẠO HIỂM':c.ri>=0&&c.ri<=6?H.label[c.ri]:(c.rank==='S'?'NGUY CẤP':'NGHIÊM TRỌNG');
// Use the street minimap palette at every decision point. Letters still carry
// the rank for players who cannot distinguish the colours.
const plate107=(c,id)=>W.V10Ink.choose(c,id);
const zone60=c=>W.Q81Atlas?.featured(c)?.short.toUpperCase()||LEVELS[c.zone]?.name||'QUẬN 444';
const badge60=c=>'<span class="badge60 hang'+c.rank+'" aria-label="Hạng '+c.rank+' · '+lab(c)+'" title="'+lab(c)+'">'+c.rank+'</span>';
// Match by label rather than index, since contracts can omit any objective.
const marks60={
 'Thu tiêu bản':['#72e5ac','M7 3H17V6H7ZM9 6V9L6 12V20L8 22H16L18 20V12L15 9V6M6 13H18M10 17Q12 14 14 17Q14 19 12 19'],
 'Quét dấu vết':['#d7b3ff','M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M2 12h20M7 9l5-3 5 3m0 6-5 3-5-3'],
 'Hạ dị thể':['#ff9978','M3 3l6 3 3-1 3 1 6-3-2 8 1 5-8 6-8-6 1-5zM7 11l3 2m7-2-3 2M10 17h4'],
 boss:['#ffd475','M3 7 8 10 12 3l4 7 5-3-2 10H5zM5 21h14']
};
function objectives60(c,short=false){
 const icons=ldObjective(c).map(({label,need})=>{
  const [color,path]=marks60[label]||marks60.boss;
  const svg='<svg viewBox="0 0 24 24" fill="none" stroke="'+color+'" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  return '<span class="task60" title="'+label+' × '+need+'">'+svg+'<span'+(short?' class="sr60"':'')+'>'+label+'</span><b>'+need+'</b></span>';
 });
 return '<span class="tasks60">'+icons.join('')+'</span>';
}
// Offers are immutable once shown. Reopening the brief must never multiply
// rewards, advance the tier again, or replace a mission the player inspected.
const stakes68=[
 {loss:0,wound:0,pay:1,xp:1},
 {loss:15,wound:10,pay:1.5,xp:1.25},
 {loss:40,wound:20,pay:2,xp:1.5}
];
function quote68(c,tier,prior){
 const terms=stakes68[tier];
 return {...c,quick60:true,risk68:tier,loss68:terms.loss,injury68:terms.wound,
  coins:Math.max(Math.round(c.coins*terms.pay),prior?Math.round(prior.coins*1.05):0),
  xp:Math.max(Math.round(c.xp*1.2*terms.xp),prior?prior.xp+10:0)};
}
// Choose without replacement. Prefer distinct clients and neighbourhoods,
// even at S where additional pressure has to come from the monsters.
function redraw68(rank,excluded,other,slot){
 const pool=(rank===6?S_CONTRACTS:A_CONTRACTS).filter(x=>
  !excluded.has(x[0])&&!other.some(o=>o.title===x[0]));
 const fresh=pool.filter(x=>!other.some(o=>o.npc===x[3]));
 const different=fresh.filter(x=>!other.some(o=>o.zone===x[2]));
 const choices=different.length?different:fresh.length?fresh:pool;
 return make(rank,slot,W.Q80Director?.source(choices)||ldRand(choices),other);
}
let intro68=null;
const declined68=new Set();
function standard68(tier=0){
 // The tutorial stays available from Lựa chọn, freeing all three slots.
 const raw=ldOffers.slice();
 intro68=raw.find(c=>c.a5==='tut')||null;
 const output=[];
 raw.forEach((item,i)=>{
  const same=output.some(c=>c.title===item.title);
  const fresh=item===intro68||same?redraw68(item.ri,new Set(),[...output,...raw.slice(i+1)],i):item;
  const higher=tier?redraw68(Math.min(capOf(ldRank()),R.indexOf(fresh.rank)+tier),declined68,output,i):fresh;
  output.push(quote68(higher,tier));
 });
 ldOffers=ldShuffle(output);
}
function raise68(board){
 if(mode!=='board'||board!==ldOffers||board.length!==3)return;
 const tier=(board[0].risk68||0)+1;
 if(tier>=stakes68.length)return;
 // All nine offers in one sequence have different titles, even at rank S.
 for(const c of board)declined68.add(c.title);
 const next=[];
 board.forEach((old,i)=>{
  const rank=Math.min(capOf(ldRank()),R.indexOf(old.rank)+1);
  next.push(quote68(redraw68(rank,declined68,next,i),tier,old));
 });
 ldOffers=next;
 lastFilter60=null;lastBoard60=next;
 deal71(next);
 ldBoard(false);
 W.Q59Sound?.play('paper');
}
// Remember which offers had a brief, so going back does not change Chú Sáu’s line.
const files71=new WeakSet();
function deal71(board){
 board.forEach(c=>files71.add(c));
}
function desk71(tier,filter,from){
 const cue=W.Q444Sau?.board(ldOffers,tier,filter,from);
 return W.V10Ink.header(W.Q72Life?.shift86?.()||'04:44',cue?.line||(!LD.completed?'Mới vô? Chọn kèo hạng F.':'Tụi bây kiếm tiền hay kiếm chuyện vậy?'),tier,cue?.topic);
}
function reveal71(fresh){
 const grid=$('dialog').querySelector('.ldContractGrid');
 if(!fresh||mode!=='board'||!grid?.isConnected)return;
 if(!W.V10Camera?.still()){
   grid.classList.add('deal71');
   grid.addEventListener('animationend',e=>{
    if(e.animationName==='file71'&&e.target.id==='ldOffer2')grid.classList.remove('deal71');
   });
 }
 W.Q59Sound?.play('fan');
 W.Q30Gon?.reveal(grid);
}
function riskBar68(tier,hand){
 const cap=tier===2,rule=stakes68[tier];
 const tip=tier?'Thua mất tối đa '+rule.loss+' xu · Lượt sau −'+rule.wound+'% HP':hand.some(t=>t.id==='mine')?'Đào hụt hết nhát sẽ trắng tay':'Bốc lại không mất lượt';
 const label=['Kèo khó hơn','Tăng độ khó','Khó nhất'][tier];
 const up='<svg viewBox="0 0 26 26" fill="currentColor" aria-hidden="true"><path d="m2 10 11-7 11 7v5L13 8 2 15zm0 9 11-7 11 7v5l-11-7-11 7z"/></svg>';
 return '<div class="risk68" data-tier="'+tier+'"><button id="draw87" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8a9 9 0 1 1 0 8M4 2v6h6"/></svg>Bốc lại</button><button type="button" id="harder68" aria-describedby="stake68"'+(cap?' disabled':'')+'>'+up+'<span>'+label+'</span></button>'+
 '<div aria-live="polite" id="stake68"><b>'+['THƯỜNG','MẠO HIỂM','LIỀU MẠNG'][tier]+' · '+(tier+1)+'/3</b><span>'+tip+'</span></div></div>';
}
// ldOffers is also used by the street map and story wrappers. Keep its
// combat objects valid and retain their indices when dealing a mixed hand.
const hands87=new WeakMap();
const categories87={hunt:'SĂN QUÁI',photo:'SĂN ẢNH',mine:'ĐÀO B3',rice:'LÀM THÊM',leaf:'LÀM THÊM'};
let lastPair87='';
function hand87(board,tier){
 const life=W.Q72Life,shift=life?.shift86?.(),old=hands87.get(board);
 if(old&&old.shift===shift)return old.cards;
 const available=shift&&shift!=='Hết tuần';
 const cards=board.map(c=>({c,id:'hunt'}));
 if(available){
  const special=board.filter(c=>c.a5==='fin'||c.song!=null||c.dem);
  const regular=board.filter(c=>c.ri<=ldRank()+tier);
  const pool=regular.length&&(!LD.completed||Math.random()<.78)?regular:board;
  const keep=special.length?special:[ldRand(pool)];
  // Keep story contracts. Four hands in five carry a second hunt.
  if(keep.length===1&&board.length===3&&Math.random()<.8)
   keep.push(ldRand(board.filter(c=>!keep.includes(c))));
  // The cash contract pays more than the hunt displayed beside it.
  // Carry the same reference into the game and its signed receipt.
  const huntPay=Math.max(...keep.map(c=>c.coins));
  const jobs=life.jobs86(tier,huntPay);
  const slots=ldShuffle(board.map((c,i)=>keep.includes(c)?-1:i).filter(i=>i>=0));
  // Two different professions, with delivery and leaflets sharing one draw.
  const labour=jobs.filter(t=>t.i>=2),others=jobs.filter(t=>t.i<2);
  if(labour.length)others.push(ldRand(labour));
  let chosen=ldShuffle(others).slice(0,slots.length);
  const key=list=>list.map(t=>t.id).sort().join('/');
  if(chosen.length===2&&others.length>2&&key(chosen)===lastPair87){
   chosen[1]=others.find(t=>!chosen.includes(t));
  }
  lastPair87=key(chosen);
  chosen.forEach((t,n)=>{cards[slots[n]]={t,id:t.id,huntPay}});
 }
 // Only spend a destination on a hunt the player can actually pick. A
 // return from its brief uses the cached hand and keeps the same street.
 W.Q81Atlas?.locations(cards.filter(o=>o.id==='hunt').map(o=>o.c),W.Q80Director?.history);
 hands87.set(board,{shift,cards});
 return cards;
}
// A pin changes the label, never the roll, requirements or payout.
function recruit1393(c){
 const r=W.Q75,i=r?.pin?.();
 if(i==null||!c||c.practice||c.arena999||c.gate22||r.unlocked(i))return null;
 const trio=r.unlocked(1)&&r.unlocked(2);
 const rank=['F','E','D','C','B','A','S','S+'].indexOf(c.rank);
 if(rank<0)return null;
 const can=[false,r.unlocked(2),true,trio,trio&&chosen===1,
  trio&&!LD.roster75?.voices?.includes(chosen),rank>=3&&W.Q11?.rescued(),
  trio&&rank>=5,rank>=2,rank>=2];
 if(!can[i])return null;
 const name=['','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'][i];
 return {name,task:['','Quét trúng','Thắng kèo','Không trúng đòn','Dũng triệu hồi','Tiến hóa','Thắng kèo','Tiến hóa','Quét trúng và dùng chiêu','Tiến hóa'][i]};
}
function dossier87({c,t,id},i){
 const rank=t?t.rank:c.rank;
 const recruit=t?null:recruit1393(c);
 const label=recruit?'RỦ '+recruit.name.toUpperCase():categories87[id],title=t?t.title:c.title;
 const site=t?t.place.toUpperCase():zone60(c);
 const print=plate107(c,id);
 const rule=t?'<span class="rule87">'+t.rule+'</span>':'<span class="by60">'+q4StageCount(c)+' ải</span>'+objectives60(c,true);
 const reward=t?t.benefit.toUpperCase():
  '+'+c.coins+' XU · +'+(c.c+c.s+ldBossPay23(c))+' TIÊU BẢN';
 const tag=t?' data-job86="'+t.i+'" title="'+t.rule+' · '+t.timing+'"':' data-xp143="'+c.xp+'" aria-describedby="stake68"';
 return '<button type="button" class="ldContract mission60 rank'+rank+'" id="ldOffer'+i+'" data-kind87="'+id+'"'+tag+' data-print="'+print+'">'+
  '<span aria-hidden="true" class="tab71">HS · 0'+(i+1)+'</span><span aria-hidden="true" class="clip71"></span>'+
  '<span class="shot60">'+W.V10Ink.art(print)+'<span class="place60">'+site+'</span></span>'+
  '<span class="info60"><span class="type87">'+label+(!t&&c.xp?' · '+c.xp+' XP':'')+(t?.hot?' · KHÁCH SỘP':!recruit&&c?.vi30&&!W.Q30Gon?.on?' · '+c.vi30.toUpperCase():'')+'</span>'+
  '<span class="docket110"><strong class="name60">'+title+'</strong>'+badge60(t?{rank,ri:t.level}:c)+'</span>'+
  '<span class="mini70">'+rule+'</span>'+
  '<span class="ldRewards"><span>'+reward+'</span><span class="open60" aria-hidden="true"><i>›</i></span></span></span></button>';
}

let lastFilter60=null,lastBoard60=null,dealTier87=0;
ldBoard=function(reroll=true,filter=null){
 if(filter&&(!R.includes(filter)||R.indexOf(filter)>capOf(ldRank())))filter=R[capOf(ldRank())];
 if(!reroll&&ldOffers.some(c=>R.indexOf(c.rank)>capOf(ldRank())))reroll=true;
 const from=mode, redraw=reroll||!ldOffers.length||ldOffers!==lastBoard60;
 ldAccepted=false;ldRewarded=false;ldContract=null;stage=0;ldStopVoice();audioStart();
 if(reroll||!ldOffers.length){
  declined68.clear();
  ldRoll(filter);
  // Story wrappers pin a tutorial or finale to slot one. Suppress an
  // out-of-filter pin only here. All ranks still offers the original pin.
  if(filter&&ldOffers.some(c=>c.rank!==filter))roll(filter);
  standard68(dealTier87);lastFilter60=filter;lastBoard60=ldOffers;
 }else if(ldOffers!==lastBoard60){
  // A board can also originate from the street hub.
  declined68.clear();standard68();lastFilter60=filter=null;lastBoard60=ldOffers;
 }else filter=lastFilter60;
 const board=ldOffers,tier=board[0]?.risk68||0;
 if(redraw)deal71(board);
 const hand=hand87(board,tier);
 const r=ldRank(),cap=capOf(r),cards=hand.map(dossier87).join('');
 const tabs='<div class="contractFilters hdFilters" role="group" aria-label="Lọc hạng săn quái"><span class="huntFilter87">Hạng săn quái</span><button id="allRanks" aria-pressed="'+(!filter)+'" class="'+(!filter?'selected':'')+'">Tất cả</button>'+
  R.map((x,i)=>'<button id="hdRank'+i+'" aria-label="Hạng '+x+' · '+H.label[i]+'" aria-pressed="'+(filter===x)+'" class="rank'+x+(filter===x?' selected':'')+'"'+(i>cap?' disabled title="Mở khi nhà thám hiểm đạt hạng '+R[Math.max(0,i-H.above)]+'"':'')+'>'+x+'</button>').join('')+'</div>';
 // Keep both attachment points for the Nhiễu Sóng and Đĩa 444 wrappers below
 // the ordinary missions. The squad and full player stats stay accessible.
 const squad='<div class="hdNote ldSquad"><b>Dẫn đội · '+chars[chosen].name+'</b><span>Hỗ trợ · '+(supportsForChosen().map(i=>chars[i].name).join(' + ')||'Chưa có đồng đội')+'</span></div>';
 const profile='<details class="team60"><summary>Hồ sơ đội · Hạng '+R[r]+'</summary>'+ldProfile()+'</details>';
 const actions='<div class="ldActions">'+(intro68&&!LD.completed?'<button id="intro68" class="secondary">Đêm đầu tiên</button>':'')+'<button id="ldRandom" class="secondary">Ngẫu nhiên</button><button id="ldReroll" class="secondary">'+(tier?'Về bậc 1':'Làm mới')+'</button><button id="ldHQ" class="secondary">Trụ sở</button><button id="ldSwap" class="secondary">Đổi đội trưởng</button></div>';
 const more=filter?'Săn '+filter+' ☰':'Lựa chọn ☰';
 const note='<button class="navBoard60" type="button" id="boardMore60" aria-expanded="false">'+more+'</button>'+
  '<div class="cap60">Đội <b>'+R[r]+'</b> · <b>'+LD.coins+' xu</b>'+(LD.wound68?'<span class="hurt86">'+(100-LD.wound68)+'% HP</span>':'')+'</div>';
 ldModal('NHẬN KÈO',!LD.completed&&hand.some(o=>o.id==='hunt'&&o.c?.rank==='F')?'Chọn kèo F để bắt đầu':'Chọn một hồ sơ',note+desk71(tier,filter,from)+tabs+
  '<div class="ldContractGrid" role="group" aria-label="Chọn một trong ba hồ sơ">'+cards+'</div>'+
  riskBar68(tier,hand)+squad+actions+profile,[],'board');
 $('dialog').classList.add('ldBoard');
 $('dialog').classList.remove('aux60');
 reveal71(redraw||from==='board'&&tier>0);
 // Secondary action: the recommended hunt card is the visual primary action.
 const harder=$('harder68');
 harder.style.setProperty('background','var(--q12-iron,#241b13)','important');
 harder.style.setProperty('border-color','#986e45','important');
 harder.style.setProperty('box-shadow','inset 0 0 0 1px #5d3c26','important');
 harder.style.setProperty('color','#f3d4a7','important');
 harder.style.setProperty('text-shadow','none','important');
 harder.onclick=()=>raise68(board);
 $('draw87').onclick=()=>{
  if(mode!=='board'||board!==ldOffers)return;
  dealTier87=tier;
  try{ldBoard(true,filter)}finally{dealTier87=0}
 };
 if(intro68&&!LD.completed)$('intro68').onclick=()=>accept({c:{...intro68,quick60:true}});
 $('boardMore60').onclick=()=>{
  const a=$('dialog').classList.toggle('aux60');
  $('boardMore60').textContent=a?'‹ Hợp đồng':more;
  $('boardMore60').setAttribute('aria-expanded',String(a));$('dialog').scrollTop=0;
 };
 const accept=offer=>{
  if(mode!=='board'||board!==ldOffers)return;
  if(offer.t){W.Q72Life.take86(offer.t.i,offer.huntPay);return}
  W.Q59Sound?.play('leaf');ldBrief(offer.c);
  // Stage the dossier and calendar without spending a shift. A cancelled
  // draft goes straight back to this hand, never through the equipment shop.
  if(mode==='brief'&&ldContract===offer.c)ldDeploy({backToBoard:true});
 };
 hand.forEach((o,i)=>$('ldOffer'+i).onclick=()=>accept(o));
 $('allRanks').onclick=()=>ldBoard(true);R.forEach((x,i)=>{if(i<=cap)$('hdRank'+i).onclick=()=>ldBoard(true,x)});
 $('ldRandom').onclick=()=>accept(ldRand(hand));$('ldReroll').onclick=()=>ldBoard(true,filter);$('ldHQ').onclick=ldHQ;$('ldSwap').onclick=selectHero;
};
// One dispatch line per offer. Reopening a file cannot consume a gameplay roll.
const tips70={
 rival:['Coi chừng bị hớt tay trên!','Có đội khác giành kèo đó.','Bên kia cũng nhắm kèo này!','Coi chừng có đứa giành công!'],
 cache:['Có ổ tiêu bản ngay dưới chung cư!','Dưới cống có ổ tiêu bản.','Chợ này có ổ tiêu bản nghen!','Bến này có ổ tiêu bản.'],
 mutation:['Quái đột biến. Khóa cửa rồi vẫn nghe nó cào.','Quái đột biến. Nó bò ngược dòng.','Quái đột biến. Đừng tới gần.','Quái đột biến. Coi chừng!'],
 radio:['Radio bắt sóng rồi kìa.','Radio dưới cống tự bắt sóng.','Radio rè rồi. Có ai kêu tên mình?','Radio bắt được tiếng người.'],
 hazard:['Coi chừng nhiễu điện!','Điện rò dưới cống!','Chợ bị nhiễu điện!','Bến bị nhiễu điện!']
};
ldBrief=function(c){
 if(!c.practice&&!c.arena999&&!c.gate22&&R.indexOf(c.rank)>capOf(ldRank())){
  ldBoard(true,R[capOf(ldRank())]);return;
 }
 ldAccepted=false;ldContract=c;
 const n=ldNPC(c.npc),tr=ldTrust(c.npc),mod=MOD[c.mod];
 const tag=c.mod==='tinhnhue'?' · Quái +12%':'';
 const wound=LD.wound68?' · Còn '+(100-LD.wound68)+'% HP':'';
 const print=plate107(c,'hunt');
 const sau=(mode==='board'||files71.has(c))?W.Q444Sau?.brief(c,print)||'':'';
 const hero='<div class="briefHero scene60 rank'+c.rank+'" data-print="'+print+'">'+W.V10Ink.art(print)+
   '<div><b>'+q4StageCount(c)+' ẢI · '+lab(c)+tag+'</b><small>'+zone60(c)+wound+'</small>'+sau+'</div></div>';
 const mission=W.Q80Director?.describe(c);
 const recruit=recruit1393(c);
 const goals='<div class="goals60">'+objectives60(c)+'<div class="payout60">'+(mission?.name||'Dọn sạch rồi ra cổng')+' <b>+'+c.coins+' XU · '+c.xp+' XP'+(ldBossPay23(c)?' · Trùm +'+ldBossPay23(c)+' tiêu bản':'')+'</b></div>'+
   (recruit?'<div class="pin1393" style="margin-top:5px;color:var(--hp-lit);line-height:1.3">Rủ '+recruit.name+' · '+recruit.task+(recruit.task==='Thắng kèo'?'':' rồi thắng kèo')+'</div>':'')+
   (c.loss68?'<div class="terms68">Thua mất tối đa '+c.loss68+' xu · Lượt sau −'+c.injury68+'% HP</div>':'')+'</div>';
 const tip=c.dem?'Thu đủ 3 băng cư dân để nhận thêm XP.':tips70[c.evt]?.[c.zone];
 const radio=W.Q81Atlas?.featured(c)?.tip||mission?.hint||tip;
 const report=radio?'<div class="radio60"><span>'+radio+'</span></div>':'';
 const client='<div class="ldClient sender60"><span class="seal107" aria-hidden="true">'+(W.V10DispatchSeal?.()||'')+'</span>'+'<div><b>'+n.name+'</b><small>'+n.job+' · Tin cậy '+tr+'/10</small></div></div>';
 const bonus=ldOptional(c)+(c.dem||!c.optS&&!c.optK?'':' · +'+c.bonus+' XP mỗi mục tiêu');
 const extra='<details class="file60"><summary>'+(c.dem?'Lộ trình & băng ghi âm':c.song!=null?'Bẫy & thưởng thêm':'Thông tin & thưởng thêm')+'</summary>'+client+'<p>'+c.desc+'</p>'+
   (mission&&W.Q81Atlas?.featured(c)?'<p>'+mission.hint+'</p>':'')+
   (mission?.detail?'<p>'+mission.detail+'</p>':'')+
   '<p>'+c.condition+' · Đề xuất '+chars[c.recommend||0].name+'</p>'+(mission&&tip?'<p>'+tip+'</p>':'')+
   (mod?'<p>'+mod.name+' · '+mod.desc+'</p>':'')+
   '<p>Thưởng thêm · '+bonus+'</p></details>';
 const a=W.Q4J?.assignment?.(c);
 const side=a?'<div class="style792"><b>'+a.hint+'</b><span>+'+W.Q4J.stylePoints+' điểm nhịp</span></div>':'';
 ldModal('<strong class="order110">'+c.title+'</strong>'+badge60(c),c.cat+' · '+n.name,hero+goals+side+report+extra,
  [['XẾP ĐỘI',ldPrepare],['QUAY LẠI',()=>ldBoard(false)]],'brief');
};
const API={H,R,EVT,MOD,recruit1393,weights,chance,rollRanks,make,roll,cap:capOf,label:lab};W.Q4H=API;try{globalThis.Q4H=API}catch(e){}
})();

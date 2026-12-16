// QUẬN 444 — Alpha 5.3 "SỔ LỆNH F–S": hợp đồng đủ 7 hạng F E D C B A S, bốc ngẫu nhiên đa hạng.
// · HẠNG NHÀ THÁM HIỂM (ldRank(), theo XP, lưu trong qt444-living-v1) và HẠNG HỢP ĐỒNG (c.rank / c.ri, độ khó) là HAI biến riêng.
// · Bảng 3 ô: mỗi ô bốc hạng theo bảng xác suất quanh hạng nhà thám hiểm; trần = hạng nhà thám hiểm + 1. Luôn có ≥2 hạng khác nhau
//   khi đã mở ≥2 hạng, và luôn có ít nhất 1 hợp đồng không cao hơn hạng của mình.
// · Mỗi hợp đồng còn bốc: khu, khách (NPC), kiểu nhiệm vụ, mục tiêu, thời tiết/điều kiện, TIN BÁO sự kiện (đội tranh công, kho giấu,
//   đột biến, radio, vùng nhiễu, yên ắng) và một BIẾN THỂ (tinh nhuệ / nhiều tinh thể / thường). Tin báo là thật: sự kiện trong màn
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
 coins:[30,40,52,62,74,85,165],
 bonus:[10,12,14,16,18,20,40],
 // tỉ lệ mục tiêu so với mẫu hạng A (F làm ít việc hơn nhiều)
 scale:[.4,.5,.6,.7,.85,1,1],
 label:['VIỆC VẶT','NHẸ','THƯỜNG','KHÓ','GẮT','NGHIÊM TRỌNG','NGUY CẤP'],
 // xác suất theo độ lệch (hạng hợp đồng − hạng nhà thám hiểm); hạng ngoài [F, trần] bị bỏ rồi chia lại
 offset:{'-4':.04,'-3':.07,'-2':.13,'-1':.22,'0':.34,'1':.15},
 above:1, // trần: tối đa cao hơn hạng nhà thám hiểm 1 bậc
 slots:3,
 // tin báo sự kiện (giống tỉ lệ cũ của district25)
 events:[['rival',.30],['cache',.18],['mutation',.16],['radio',.12],['hazard',.10],['none',.14]],
 mods:[['thuong',.6],['tinhnhue',.22],['nhieutt',.18]]
};
const EVT={rival:'Có đội khác tranh công',cache:'Có kho đồ giấu',mutation:'Dị thể đột biến',radio:'Radio bắt được tín hiệu',hazard:'Vùng nhiễu nguy hiểm',none:'Tạm yên ắng'};
const MOD={thuong:null,tinhnhue:{name:'DỊ THỂ TINH NHUỆ',desc:'Quái khỏe hơn 12%, thưởng xu +20%'},nhieutt:{name:'NHIỀU TINH THỂ',desc:'Thêm 1 tinh thể phải thu, thưởng xu +10%'}};
const pickW=list=>{let s=list.reduce((a,b)=>a+b[1],0),r=Math.random()*s;for(const [k,w] of list){if((r-=w)<0)return k}return list[list.length-1][0]};
const capOf=r=>Math.min(6,r+H.above);
function weights(r){const cap=capOf(r),out=[];for(let k=0;k<=cap;k++){const w=H.offset[String(k-r)]||0;if(w>0)out.push([k,w])}
 // người chơi hạng thấp: hạng F luôn có mặt trong bảng xác suất
 if(!out.length)out.push([0,1]);return out}
function chance(r){const w=weights(r),s=w.reduce((a,b)=>a+b[1],0);const o={};for(const [k,v] of w)o[R[k]]=v/s;return o}
// Bốc 3 hạng: ≥2 hạng khác nhau nếu có thể, ≥1 hạng ≤ hạng nhà thám hiểm.
function rollRanks(r,n=H.slots){const w=weights(r);let ks=[];for(let t=0;t<40;t++){ks=[];for(let i=0;i<n;i++)ks.push(pickW(w));
  const distinct=new Set(ks).size>1||w.length<2,safe=ks.some(k=>k<=r);if(distinct&&safe)break}
 return ks.sort((a,b)=>a-b)}
function scaled(v,sc,min){return Math.max(min,Math.round(v*sc))}
function make(rank,variant=0){
 let ri=typeof rank==='number'?rank:R.indexOf(rank);if(ri<0)ri=5;rank=R[ri];
 let src;
 if(ri===6)src=ldRand(S_CONTRACTS);
 else if(ri===4&&Math.random()<.3)src=ldRand(S_CONTRACTS.filter(v=>!v[8]));
 else src=ldRand(A_CONTRACTS);
 let [title,cat,zone,npc,desc,c,s,k,boss]=src;
 const sc=ri===4&&S_CONTRACTS.includes(src)?.7:H.scale[ri];
 if(ri<6){boss=false;if(cat==='Săn boss')cat='Săn dị thể'}
 c=scaled(c,sc,cat==='Thu hồi'?2:1);s=scaled(s,sc,cat==='Tiêu bản'||cat==='Truy vết'?1:0);k=scaled(k,sc,1);
 const mod=ri>=2?pickW(H.mods):pickW([['thuong',.75],['nhieutt',.25]]);
 if(mod==='nhieutt'&&c<6)c+=1;
 const evt=(LD.completed||0)===0?'rival':pickW(H.events);
 let coins=H.coins[ri]+Math.min(20,ldTrust(npc)*3);if(mod==='tinhnhue')coins=Math.round(coins*1.2);if(mod==='nhieutt')coins=Math.round(coins*1.1);
 return {id:rank+'-'+Date.now()+'-'+variant+'-'+Math.floor(Math.random()*1e5),rank,ri,zone,cat,npc,desc,c,s,k,boss:!!boss,title,theme:null,rare:false,
  condition:ldRand(['Mưa bụi','Mất điện cục bộ','Sóng nhiễu','Sương mù nhiễm từ','Mưa về đêm','Đèn chập chờn']),
  recommend:cat==='Tiêu bản'||cat==='Truy vết'?1:cat==='Thu hồi'?2:0,xp:H.xp[ri],coins,optS:s<4?s+1:0,optK:k<11?k+(ri<3?1:2):0,bonus:H.bonus[ri],evt,mod,v:'fs'};
}
// Bốc cả bảng: hạng khác nhau, khu khác nhau khi được, không trùng khách/tiêu đề.
function roll(filter=null){
 const r=ldRank();let ks;
 if(filter){const fi=R.indexOf(filter);ks=[fi,fi,fi]}else ks=rollRanks(r);
 const zones=ldShuffle([0,1,2,3]),offers=[];
 ks.forEach((ri,i)=>{let m=make(ri,i);
  const bad=(x,t)=>x.zone!==zones[i]||offers.some(o=>o.title===x.title||(t<80&&o.npc===x.npc));
  for(let t=0;t<240&&bad(m,t);t++)m=make(ri,i);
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

const icons={'Khảo sát':'⌖','Truy vết':'◉','Tiêu bản':'◇','Săn dị thể':'⚔','Thu hồi':'◈','Săn boss':'☣'};
const lab=c=>c.ri>=0&&c.ri<=6?H.label[c.ri]:(c.rank==='S'?'NGUY CẤP':'NGHIÊM TRỌNG');
function chips(c){return (c.evt&&EVT[c.evt]?'<span class="hdChip hdEvt">TIN BÁO: '+EVT[c.evt]+'</span>':'')+(c.mod&&MOD[c.mod]?'<span class="hdChip hdMod" title="'+MOD[c.mod].desc+'">'+MOD[c.mod].name+'</span>':'')}
ldBoard=function(reroll=true,filter=null){
 ldAccepted=false;ldRewarded=false;ldContract=null;stage=0;ldStopVoice();audioStart();if(reroll||!ldOffers.length)ldRoll(filter);
 const r=ldRank(),cap=capOf(r);
 const cards=ldOffers.map((c,i)=>{const n=ldNPC(c.npc);return '<button class="ldContract rank'+c.rank+'" id="ldOffer'+i+'"><div class="contractHead"><span class="ldRank">'+c.rank+'</span><div><span class="contractClass">HỢP ĐỒNG '+c.rank+' · '+lab(c)+'</span><span class="contractType">'+(icons[c.cat]||'◈')+' '+c.cat+'</span></div><span class="seal">444</span></div><div class="ldContractBody"><strong>'+c.title+'</strong><div class="ldClientSmall">'+ldPortrait(n)+'<span>'+n.name+'<small>'+n.job+'</small></span></div><p>'+c.desc+'</p><div class="ldContractMeta">'+(LEVELS[c.zone]?LEVELS[c.zone].name:'Quận 444')+' · '+c.condition+'</div><div class="ldContractMeta">Mục tiêu: '+ldObjective(c).map(o=>o.label+' ×'+o.need).join(' · ')+'</div><div class="hdChips">'+chips(c)+'</div><div class="ldRewards"><span>◈ '+c.coins+' XU · +'+c.xp+' XP</span><span>NHẬN HỒ SƠ</span></div></div></button>'}).join('');
 const tabs='<div class="contractFilters hdFilters" role="group" aria-label="Lọc theo hạng hợp đồng"><button id="allRanks" class="'+(!filter?'selected':'')+'">TẤT CẢ</button>'+R.map((x,i)=>'<button id="hdRank'+i+'" class="rank'+x+(filter===x?' selected':'')+'"'+(i>cap?' disabled title="Mở khi nhà thám hiểm đạt hạng '+R[Math.max(0,i-H.above)]+'"':'')+'>'+x+'</button>').join('')+'</div>';
 const note='<div class="hdNote">Hạng NHÀ THÁM HIỂM của bạn: <b class="rank'+R[r]+'">'+R[r]+'</b> · nhận được hợp đồng tới hạng <b class="rank'+R[cap]+'">'+R[cap]+'</b>. Hạng hợp đồng = độ khó, không phải hạng của bạn.</div>';
 ldModal('SỔ LỆNH THÁM HIỂM','BAN ĐIỀU PHỐI · QUẬN 444',ldProfile()+'<div class="ldSquad"><b>MAIN: '+chars[chosen].name+'</b><span>HỖ TRỢ: '+supportsForChosen().map(i=>chars[i].name).join(' + ')+'</span></div>'+note+tabs+'<div class="ldContractGrid">'+cards+'</div><div class="ldActions"><button id="ldRandom" class="primary">BỐC HỢP ĐỒNG</button><button id="ldReroll" class="secondary">LÀM MỚI</button><button id="ldHQ" class="secondary">TRỤ SỞ</button><button id="ldSwap" class="secondary">ĐỔI MAIN</button></div>',[],'board');
 $('dialog').classList.add('ldBoard');ldOffers.forEach((c,i)=>$('ldOffer'+i).onclick=()=>ldBrief(c));
 $('allRanks').onclick=()=>ldBoard(true);R.forEach((x,i)=>{if(i<=cap)$('hdRank'+i).onclick=()=>ldBoard(true,x)});
 $('ldRandom').onclick=()=>ldBrief(ldRand(ldOffers));$('ldReroll').onclick=()=>ldBoard(true,filter);$('ldHQ').onclick=ldHQ;$('ldSwap').onclick=selectHero;
};
ldBrief=function(c){
 ldAccepted=false;ldContract=c;const n=ldNPC(c.npc),tr=ldTrust(c.npc),line=tr>=3?n.trustLine:n.line;
 const body='<div class="briefHero rank'+c.rank+'"><div class="ldRank">'+c.rank+'</div><div><b>HỢP ĐỒNG HẠNG '+c.rank+' · '+lab(c)+'</b><small>'+(LEVELS[c.zone]?LEVELS[c.zone].name:'Quận 444')+' · '+c.condition+'</small></div><div class="seal">Q444</div></div><div class="ldClient">'+ldPortrait(n)+'<div><b>'+n.name+'</b><small>'+n.job+' · Tin cậy '+tr+'/10</small><span>“'+line+'”</span></div></div><p>'+c.desc+'</p>'+(chips(c)?'<div class="hdChips">'+chips(c)+'</div>':'')+(c.mod&&MOD[c.mod]?'<p class="hdModTxt">'+MOD[c.mod].desc+'</p>':'')+'<div class="ldBriefMeta"><b>'+c.cat+'</b><span>Đề xuất: '+chars[c.recommend||0].name+' (tùy chọn)</span></div><h3>MỤC TIÊU BẮT BUỘC</h3>'+ldObjectivesHTML(c)+'<h3>THƯỞNG PHỤ</h3><p>'+ldOptional(c)+' · +'+c.bonus+' XP mỗi mục tiêu</p><div class="ldRewardBanner">◈ '+c.coins+' XU · '+c.xp+' XP · Tinh thể & tiêu bản</div>';
 ldModal(c.title,'HỢP ĐỒNG · HẠNG '+c.rank,body,[['CHUẨN BỊ TRANG BỊ',ldPrepare],['QUAY VỀ SỔ LỆNH',()=>ldBoard(false)]],'brief')
};
const API={H,R,EVT,MOD,weights,chance,rollRanks,make,roll,cap:capOf,label:lab};W.Q4H=API;try{globalThis.Q4H=API}catch(e){}
})();

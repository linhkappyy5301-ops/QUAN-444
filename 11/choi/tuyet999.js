/* QUẬN 444 · 9.9.9d · TUYỆT CHIÊU, HIỆU ỨNG KÉO DÀI & BAN PHƯỚC TỐC CHIẾN
   1. Bộ máy hiệu ứng dùng chung: vùng đất (lửa, máu, pha lê, đèn), sát thương theo thời gian
      (chảy máu, cháy, độc) và nổ diện rộng. Ở Giáp ×80 sát thương kéo dài tính theo % máu
      (giống vỡ giáp), nên vẫn có ý nghĩa.
   2. Nâng chiêu: cấp 3 mở BIẾN CHIÊU, cấp 5 mở TUYỆT CHIÊU, mỗi chiêu một cơ chế riêng
      (ngoài sát thương và hồi chiêu của từng cấp ở suc999).
   3. Thử thách tốc chiến: mỗi ải có đồng hồ. Hạ hết dị thể trước giờ thì được chọn 1 trong 3
      BAN PHƯỚC, giữ tới hết kèo (thêm mạng, chiêu dùng 2 lần, cuồng phong…).
   Mọi con số là ĐỀ XUẤT chờ chủ dự án duyệt. */
(()=>{
'use strict';
const G=globalThis,D=document;
if(G.QTuyet999)return;
const NX=()=>G.Q444Next?.state;
const lv=(i,j)=>{try{return G.Q999?.level(i,j)||1}catch{return 1}};
const reduce=()=>!!G.Q4J?.state?.reduce;
const num=(x,y,h,t,c,big)=>{try{G.Q4J?.num(x,y,h,t,c,big)}catch{}};
const fighting=()=>{try{return mode==='play'&&!!player&&!!party?.[active]&&party[active].hp>0&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training}catch{return false}};
const contract=()=>{try{return fighting()&&ldAccepted&&!ldRewarded&&!!ldContract&&!Q4.spec?.practice&&!G.Q444StreetHub?.active}catch{return false}};
const strong=e=>e===boss||e?.dem!=null||!!e?.meteor64;
const alive=e=>!!e&&!e.dead&&e.hp>0;
const isFoe=e=>e===boss||enemies.includes(e)||e===G.Q64Meteor?.state?.entity;

// ---------- Sát thương ----------
// Một "công": ở chế độ thường là công của người đang dẫn; ở Giáp ×80 là một phần máu tối đa.
function unit(e,atk){
 if(G.QHard991?.multiplier===80&&contract()&&e?.max>0)return e.max*(strong(e)?.012:.085);
 return atk||party[active]?.atk||20;
}
let guard=0;
function deal(e,n,own){
 if(!alive(e)||!(n>0))return false;
 const before=e.hp;guard++;
 try{if(e===boss)hitBoss(n,own);else hitEnemy(e,n,own)}finally{guard--}
 return e.hp<before;
}
// Đòn của chiêu (own): đi qua vỡ giáp và các nhánh như một cú đánh thật.
function smash(x,y,r,mult,col,opt={}){
 const p=party[active],list=targets({x,y},r);
 let n=0;
 for(const e of list){
  if(opt.skip?.has?.(e))continue;
  if(deal(e,(p?.atk||20)*mult,true))n++;
  if(opt.stun&&alive(e))e.stun=Math.max(e.stun||0,strong(e)?opt.stun*.4:opt.stun);
  if(opt.freeze&&alive(e)){const f=strong(e)?opt.freeze*.4:opt.freeze;e.frozen=Math.max(e.frozen||0,f);e.stun=Math.max(e.stun||0,f);if(active===2)G.Q30He.tag(e)}
  if(opt.mark&&alive(e))e.marked=Math.max(e.marked||0,opt.mark);
  if(opt.knock&&alive(e)&&!strong(e)){const d=dist(e,{x,y})||1;try{moveO(e,(e.x-x)/d*opt.knock,(e.y-y)/d*opt.knock,14)}catch{}}
  if(opt.dot&&alive(e))dot(e,opt.dot);
 }
 try{ring(x,y,col,r,.42);if(!reduce())burst(x,y,col,opt.bits??16)}catch{}
 return n;
}

// ---------- Sát thương theo thời gian ----------
const DOT_COL={bleed:'#d8203a',burn:'#ff8a2a',poison:'#8cf060',frost:'#a9e8ff'};
const DOT_NAME={bleed:'CHẢY MÁU',burn:'CHÁY',poison:'ĐỘC',frost:'BUỐT'};
const dots=new Map(); // e -> {kind: {k,until,atk,hero}}
function dot(e,{kind='bleed',k=.4,dur=3,atk}){
 if(!alive(e))return;
 let m=dots.get(e);if(!m){m={};dots.set(e,m)}
 const old=m[kind];
 m[kind]={k:Math.max(k,old&&old.until>elapsed?old.k:0),until:Math.max(elapsed+dur,old?.until||0),atk:atk||party[active]?.atk||20,hero:active,at:old?.at??elapsed};
 if(!old||old.until<=elapsed)num(e.x,e.y,(e.z||0)+58,DOT_NAME[kind],DOT_COL[kind]);
}
function hasDot(e,kind){const d=dots.get(e)?.[kind];return !!d&&d.until>elapsed}
function stepDots(){
 for(const [e,m] of dots){
  if(!alive(e)||!isFoe(e)){
   // Huyết Bộc (Duy U cấp 5): kẻ chết khi đang chảy máu văng máu sang địch gần.
   if(e?.dead&&m.bleed?.until>elapsed&&m.bleed.chain)for(const o of targets(e,95).slice(0,3))if(o!==e)dot(o,{kind:'bleed',k:m.bleed.k,dur:3,atk:m.bleed.atk});
   dots.delete(e);continue;
  }
  for(const kind in m){
   const d=m[kind];
   if(d.until<=elapsed){delete m[kind];continue}
   if(elapsed-d.at<.5)continue;
   d.at=elapsed;
   deal(e,unit(e,d.atk)*d.k*.5,false);
   if(!reduce())try{burst(e.x,e.y,DOT_COL[kind],3)}catch{}
  }
 }
}

// ---------- Vùng trên mặt đất ----------
const ZONE_COL={fire:['#ff7a26','#ffd27a'],blood:['#b0122c','#ff6178'],crystal:['#9fe3ff','#effcff'],lamp:['#ffb347','#fff0b0'],shadow:['#7cf7c8','#d8fff0']};
const zones=[];
function zone(o){
 const z={kind:'fire',r:110,dur:4,tick:.5,at:elapsed,born:elapsed,...o};z.until=elapsed+z.dur;
 zones.push(z);if(zones.length>18)zones.shift();return z;
}
function stepZones(){
 for(let k=zones.length-1;k>=0;k--){
  const z=zones[k];
  if(z.until<=elapsed){zones.splice(k,1);z.end?.(z);continue}
  if(elapsed-z.at<z.tick)continue;
  z.at=elapsed;
  for(const e of targets(z,z.r))z.hit?.(e,z);
  if(z.heal&&dist(player,z)<z.r)heal(party[active],z.heal);
 }
}
function drawZone(z,t){
 const [a,b]=ZONE_COL[z.kind]||ZONE_COL.fire;
 const life=(z.until-elapsed)/z.dur,fade=Math.min(1,(elapsed-z.born)*4)*Math.min(1,life*3);
 const pts=[];for(let k=0;k<28;k++){const q=k/28*Math.PI*2;pts.push(pr(z.x+Math.cos(q)*z.r,z.y+Math.sin(q)*z.r,1))}
 ctx.save();
 ctx.globalAlpha=.22*fade+.06*Math.sin(t*9+z.x)*fade;
 ctx.fillStyle=a;ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();
 ctx.globalAlpha=.75*fade;ctx.strokeStyle=b;ctx.lineWidth=2;ctx.setLineDash(z.kind==='fire'||z.kind==='lamp'?[6,5]:[]);ctx.lineDashOffset=-t*30;ctx.stroke();
 ctx.setLineDash([]);
 // Lưỡi lửa / giọt máu / tinh thể quanh viền.
 if(!reduce()){
  ctx.fillStyle=b;
  for(let k=0;k<10;k++){
   const q=k/10*Math.PI*2+t*(z.kind==='crystal'?.6:1.4),p=pr(z.x+Math.cos(q)*z.r*.92,z.y+Math.sin(q)*z.r*.92,0);
   const h=z.kind==='fire'||z.kind==='lamp'?6+5*Math.abs(Math.sin(t*12+k)):3;
   ctx.globalAlpha=.8*fade;ctx.beginPath();
   if(z.kind==='crystal'){ctx.moveTo(p[0],p[1]-h-4);ctx.lineTo(p[0]+3,p[1]);ctx.lineTo(p[0]-3,p[1])}
   else{ctx.moveTo(p[0]-3,p[1]);ctx.quadraticCurveTo(p[0],p[1]-h*2,p[0]+3,p[1])}
   ctx.fill();
  }
 }
 ctx.restore();
}
const queue0=G.h77queue;
G.h77queue=function(add){
 try{queue0?.(add)}catch{}
 if(mode!=='play')return;
 const t=elapsed;
 for(const z of zones)add(z.x,z.y-z.r*.7,()=>drawZone(z,t));
};
function heal(p,n){
 if(!p||p.hp<=0||p.hp>=p.maxhp||!(n>0))return;
 const a=Math.min(n,p.maxhp-p.hp);p.hp+=a;hudAt=0;
}

// ---------- Hẹn giờ ----------
const later=[];
function after(s,fn){later.push({at:elapsed+s,fn})}
function stepLater(){
 for(let k=later.length-1;k>=0;k--)if(later[k].at<=elapsed){const f=later[k].fn;later.splice(k,1);try{f()}catch{}}
}

// =====================================================================
// TUYỆT CHIÊU: cấp 3 và cấp 5 của từng chiêu
// =====================================================================
const MOC=[
 [ // Lê Duy
  [{n:'Vệt Máu',t:'Đường lao để lại vệt máu 3 giây: địch đứng trên vệt chảy máu (40% công mỗi giây).'},
   {n:'Huyết Bộc',t:'Tới nơi nổ 150% công và chảy máu. Địch chết lây máu sang 3 con gần.'}],
  [{n:'Vòng Lửa',t:'Chạm đất thắp vòng lửa bán kính 120 cháy 4 giây (50% công mỗi giây, đốt cả trùm).'},
   {n:'Địa Ngục Trảo',t:'Đất nứt thêm một sóng 160% công, choáng. Cuồng Huyết kéo dài 4 giây.'}]
 ],
 [ // Khứa Dũng
  [{n:'Flash Tàn Cuộc',t:'Dị thể hết giờ thì nổ flash: 120% công, choáng 1,5 giây.'},
   {n:'Flash Liên Hoàn',t:'Cứ 2 giây chớp flash quanh dị thể: đánh dấu, choáng 0,6 giây.'}],
  [{n:'Đổi Nóng',t:'Đổi ngay khi dị thể còn đứng: thay tại chỗ, thêm 3 giây (1 lần).'},
   {n:'Chụp Tập Thể',t:'Đổi dị thể thì chụp cả đám: 120% công, đánh dấu (chờ 4 giây).'}]
 ],
 [ // Phương Linh
  [{n:'Liên Hoàn',t:'Lần dùng U thứ 3 bùng thêm một lần miễn phí.'},
   {n:'Mưa Pha Lê',t:'U để lại vùng pha lê 4 giây: địch bị khựng, Linh hồi 4% máu/giây.'}],
  [{n:'Dư Quang',t:'Đổi tinh thể thì bắn một mảnh: 60% công, đóng băng 0,8 giây.'},
   {n:'Song Tinh',t:'Đổi xong dùng U trong 4 giây: kích hoạt cả hai tinh thể.'}]
 ],
 [ // Thiện Tori
  [{n:'Dao Bóng',t:'Vào Ẩn mình thì tung 4 dao, 70% công mỗi dao và gắn dấu.'},
   {n:'Sát Thủ',t:'Đòn đầu từ bóng tối ×3. Hạ được địch thì hồi Ẩn mình ngay.'}],
  [{n:'Ảnh Phân Thân',t:'Để lại một phân thân ở điểm xuất phát; 1 giây sau nó nổ: 120% công quanh 110.'},
   {n:'Liên Ảnh',t:'Đến nơi, Thiện nảy tiếp sang 2 địch gần (tầm 230), mỗi cú 90% công và choáng.'}]
 ],
 [ // Lâm Di Khang
  [{n:'Đèn Không Tắt',t:'Đèn ở lại 4 giây: đốt 45% công/giây và gắn bướm.'},
   {n:'Hỏa Ngục Bướm',t:'Địch dính bướm nổ lửa 120% công, cháy lan sang con bên cạnh.'}],
  [{n:'Xác Nổ',t:'Khi xác sống tan, nó nổ: 200% công quanh 140 và cháy 3 giây.'},
   {n:'Vua Xác',t:'Cứ 2 giây xác sống kéo và choáng địch. Khang giảm 25% sát thương nhận.'}]
 ],
 [ // Dacol
  [{n:'Sóng Dội',t:'Cuối cú lướt dội một sóng âm: 110% công quanh 120 và hất lùi.'},
   {n:'Lặng Thinh',t:'Lúc ẩn thân, mỗi 0,6 giây thêm 1 dấu Nanh Bạc và gây độc.'}],
  [{n:'Dây Bóng',t:'Siết Bóng kéo mọi địch bị trói lại sát Dacol, gom thành một cụm.'},
   {n:'Bóp Nghẹt',t:'Siết đủ 3 dấu hạ gục ngay địch thường còn ≤35% máu; trùm chịu thêm 300% công.'}]
 ]
];
const has=(i,j,L)=>lv(i,j)>=L;
let duyRush=null,thienRush=null,linhCasts=0,linhSwap=null,dungSnapAt=-99,linhShardAt=-99,dungAlly=null,khangAlly=null,dungBoostUsed=null;
let dungPulseAt=0,khangPulseAt=0,dacolGainAt=0,assassinOpen=false;

// Linh: phát lại một tinh thể (dùng cho Liên Hoàn và Song Tinh).
const CRYS=['#dfefe2','#c0a1dc','#8dcad5'];
function linhBurst(k,power=1){
 const p=party[2]||party[active],x=player.x,y=player.y;
 if(k===0){shield=Math.max(shield,3);smash(x,y,180,.5*power,CRYS[0],{freeze:2});}
 else if(k===1)smash(x,y,160,1.45*power,CRYS[1],{stun:.65,bits:24});
 else{heal(p,p.maxhp*.08*power);const e=targets(player,240)[0];if(e){deal(e,(p.atk||20)*.8*power,true);e.frozen=Math.max(e.frozen||0,strong(e)?1.2:3);e.stun=Math.max(e.stun||0,strong(e)?1.2:3);G.Q30He.tag(e);try{ring(e.x,e.y,CRYS[2],60,.4)}catch{}}}
}

// Trước và sau mỗi lần ra chiêu thành công.
const cast0=G.Q59FX.skill;
G.Q59FX.skill=function(i,perform,spec){
 const h=active,ok0=fighting(),before={x:player?.x,y:player?.y},rush0=NX()?.rush,ally0=NX()?.ally;
 const tags=h===4&&i===0?[...enemies,boss].filter(e=>alive(e)&&e.curse72>0):null;
 const marks0=h===5?G.QGhost?.marks||0:0,crystal0=NX()?.crystal;
 const twin=bless.has('song')&&armed[i]&&armed[i].until>elapsed&&armed[i].hero===h;
 const ok=cast0.apply(this,arguments);
 if(!ok||!ok0||h!==active)return ok;
 try{afterCast(h,i,spec||{},{before,rush0,ally0,tags,marks0,crystal0})}catch(e){console.warn('tuyet999',e)}
 try{twinCast(h,i,spec||{},twin)}catch{}
 return ok;
};
// Nút I của Dũng/Linh chỉ đổi lựa chọn (không tốn gì) khi không bị chiêu mẫu thay.
const swapper=(h,i,spec)=>i===1&&(h===1||h===2)&&!spec?.sample&&!spec?.cost;
function afterCast(h,i,spec,o){
 if(spec.sample||spec.style18)return; // chiêu mẫu thay ô có cơ chế riêng
 const q=NX();
 if(h===0&&i===0&&q?.rush&&q.rush!==o.rush0)duyRush={r:q.rush,from:o.before};
 if(h===1&&i===0&&q?.ally&&q.ally!==o.ally0){dungAlly=q.ally;dungBoostUsed=null}
 if(h===1&&swapper(h,i,spec)){
  if(has(1,1,3)&&q?.ally&&dungBoostUsed!==q.ally){
   const ids=G.Q444Next.scans?.()||[],id=ids[q.selected%Math.max(1,ids.length)];
   if(id)q.ally.id=id;q.ally.left+=3;dungBoostUsed=q.ally;
   try{ring(q.ally.x,q.ally.y,'#87d2b4',70,.5)}catch{}num(q.ally.x,q.ally.y,70,'ĐỔI NÓNG +3s','#87d2b4');
  }
  if(has(1,1,5)&&elapsed-dungSnapAt>=4){dungSnapAt=elapsed;smash(player.x,player.y,200,1.2,'#fff6c9',{mark:5,stun:.3,bits:20});num(player.x,player.y,90,'CHỤP TẬP THỂ','#fff6c9',true)}
 }
 if(h===2&&(i===0||spec.cycle)&&!swapper(h,i,spec)){
  const used=o.crystal0??q?.crystal??0; // tinh thể vừa dùng
  linhCasts++;
  if(has(2,0,3)&&linhCasts%3===0)after(.35,()=>{if(active===2&&fighting()){linhBurst(used);num(player.x,player.y,92,'LIÊN HOÀN','#dff4ff',true)}});
  if(has(2,0,5))zone({kind:'crystal',x:player.x,y:player.y,r:140,dur:4,heal:(party[2]?.maxhp||100)*.02,hit:e=>{dot(e,{kind:'frost',k:.3,dur:1});e.stun=Math.max(e.stun||0,strong(e)?.15:.45)}});
  if(has(2,1,5)&&linhSwap&&linhSwap.until>elapsed&&linhSwap.prev!==used){const prev=linhSwap.prev;linhSwap=null;after(.2,()=>{if(active===2&&fighting()){linhBurst(prev);num(player.x,player.y,96,'SONG TINH','#e8d8ff',true)}})}
 }
 if(h===2&&swapper(h,i,spec)){
  const now=q?.crystal??0,prev=o.crystal0??now;
  if(has(2,1,3)&&elapsed-linhShardAt>=3){linhShardAt=elapsed;smash(player.x,player.y,90,.6,CRYS[now],{freeze:.8,bits:10})}
  if(has(2,1,5))linhSwap={prev,until:elapsed+4};
 }
 if(h===3&&i===0){
  if(has(3,0,3)){
   for(const e of targets(player,170).slice(0,4)){deal(e,(party[3].atk||20)*.7,true);if(alive(e))e.marked=Math.max(e.marked||0,4);try{ring(e.x,e.y,'#cfe6ff',26,.25)}catch{}}
  }
  if(has(3,0,5))assassinOpen=true;
 }
 if(h===3&&i===1&&G.Q72Duo?.rushing){
  thienRush={from:o.before};
  if(has(3,1,3)){const at={...o.before};num(at.x,at.y,70,'PHÂN THÂN','#cfe6ff');after(1,()=>{if(fighting())smash(at.x,at.y,110,1.2,'#9fd0ff',{stun:.6,bits:18})})}
 }
 if(h===4&&i===0){
  if(has(4,0,3))zone({kind:'lamp',x:player.x,y:player.y,r:130,dur:4,hit:e=>{dot(e,{kind:'burn',k:.45,dur:1.2});if(alive(e)&&!(e.curse72>0))e.curse72=3}});
  if(has(4,0,5)&&o.tags?.length){
   for(const e of o.tags){const x=e.x,y=e.y;after(.15,()=>{if(fighting())smash(x,y,80,1.2,'#ff9a3a',{dot:{kind:'burn',k:.4,dur:3},bits:14})})}
   num(player.x,player.y,96,'HỎA NGỤC BƯỚM','#ffb35a',true);
  }
 }
 if(h===4&&i===1&&G.Q72Duo?.ally)khangAlly=G.Q72Duo.ally;
 if(h===5&&i===0&&has(5,0,3))after(.27,()=>{if(active===5&&fighting())smash(player.x,player.y,120,1.1,'#7cf7c8',{knock:42,bits:16})});
 if(h===5&&i===1&&o.marks0>0){
  const group=targets(player,220);
  if(has(5,1,3))for(const e of group)if(alive(e)&&!strong(e)){const d=dist(e,player)||1;if(d>50)try{moveO(e,(player.x-e.x)/d*(d-46),(player.y-e.y)/d*(d-46),14)}catch{}}
  if(has(5,1,5)&&o.marks0>=3)for(const e of group){
   if(!alive(e))continue;
   if(strong(e))deal(e,(party[5].atk||20)*3,true);
   else if(e.hp/(e.max||e.maxhp||e.hp)<=.35){deal(e,e.hp*3+50,true);num(e.x,e.y,60,'BÓP NGHẸT','#7cf7c8',true)}
  }
 }
}
// Theo dõi các chiêu có điểm kết thúc trễ.
function watch(){
 const q=NX();
 if(duyRush&&q?.rush!==duyRush.r){
  const from=duyRush.from,to={x:player.x,y:player.y};duyRush=null;
  if(active===0&&fighting()){
   styleRush(from,to);
  }
 }
 if(thienRush&&!G.Q72Duo?.rushing){
  thienRush=null;
  if(active===3&&fighting()&&has(3,1,5)){
   let from={x:player.x,y:player.y};const hit=new Set();
   for(let k=0;k<2;k++){
    const t=targets(from,230).find(e=>!hit.has(e)&&dist(e,player)>20);
    if(!t)break;hit.add(t);
    const at={x:t.x,y:t.y};
    after(.14*(k+1),()=>{if(!fighting()||!alive(t))return;deal(t,(party[3].atk||20)*.9,true);t.stun=Math.max(t.stun||0,strong(t)?.4:1);try{ring(at.x,at.y,'#cfe6ff',40,.3);burst(at.x,at.y,'#e6f2ff',10)}catch{}});
    from=at;
   }
   if(hit.size)num(player.x,player.y,92,'LIÊN ẢNH','#cfe6ff',true);
  }
 }
 // Dị thể của Dũng tan → Flash Tàn Cuộc.
 if(dungAlly&&q?.ally!==dungAlly){
  const a=dungAlly;dungAlly=null;
  if(fighting()&&has(1,0,3))smash(a.x,a.y,150,1.2,'#fff6c9',{stun:1.5,bits:22});
 }
 if(q?.ally&&has(1,0,5)&&fighting()&&elapsed-dungPulseAt>=2){dungPulseAt=elapsed;smash(q.ally.x,q.ally.y,130,.5,'#fff6c9',{mark:3,stun:.6,bits:8})}
 // Xác của Khang.
 const ka=G.Q72Duo?.ally;
 if(khangAlly&&ka!==khangAlly){const a=khangAlly;khangAlly=null;if(fighting()&&has(4,1,3))smash(a.x,a.y,140,2,'#c48cff',{dot:{kind:'burn',k:.35,dur:3},bits:24})}
 if(ka&&has(4,1,5)&&fighting()&&elapsed-khangPulseAt>=2){
  khangPulseAt=elapsed;
  for(const e of targets(ka,200)){if(strong(e))continue;const d=dist(e,ka)||1;if(d>40)try{moveO(e,(ka.x-e.x)/d*Math.min(60,d-36),(ka.y-e.y)/d*Math.min(60,d-36),14)}catch{}e.stun=Math.max(e.stun||0,.5)}
  try{ring(ka.x,ka.y,'#c48cff',200,.45)}catch{}
 }
 // Dacol: Lặng Thinh.
 if(active===5&&has(5,0,5)&&fighting()&&G.QGhost?.veil>0&&elapsed-dacolGainAt>=.6){
  dacolGainAt=elapsed;G.QGhost.gain?.(1);
  for(const e of targets(player,150))dot(e,{kind:'poison',k:.3,dur:2});
 }
}
// Giáng Trảo chạm đất (suc999 gọi).
function styleRush(from,to){
 if(!fighting())return;
   if(has(0,0,3)){
    const d=Math.hypot(to.x-from.x,to.y-from.y),n=Math.max(1,Math.round(d/55));
    for(let k=0;k<=n;k++){const f=k/n;zone({kind:'blood',x:from.x+(to.x-from.x)*f,y:from.y+(to.y-from.y)*f,r:36,dur:3,hit:e=>dot(e,{kind:'bleed',k:.4,dur:1.5})})}
   }
   if(has(0,0,5)){
    const n=smash(to.x,to.y,130,1.5,'#ff3550',{dot:{kind:'bleed',k:.6,dur:4},bits:28});
    for(const e of targets(to,130)){const d=dots.get(e)?.bleed;if(d)d.chain=true}
    if(n)num(to.x,to.y,96,'HUYẾT BỘC','#ff5a6e',true);
   }
}
function landed(x,y){
 if(!fighting())return;
 if(has(0,1,3))zone({kind:'fire',x,y,r:120,dur:4,hit:e=>dot(e,{kind:'burn',k:.5,dur:1.2})});
 if(has(0,1,5))after(.6,()=>{if(fighting()){smash(x,y,170,1.6,'#ff6a2a',{stun:1,bits:30});try{shake=Math.max(shake,.35)}catch{}num(x,y,100,'ĐỊA NGỤC TRẢO','#ff8a4a',true)}});
}
const rageBonus=()=>has(0,1,5)?2:0;

// Thiện · Sát Thủ: đòn đầu từ bóng tối ×3.
const mob0=hitEnemy,big0=hitBoss;
function lethal(e,n,own){
 if(!own||guard||active!==3||!assassinOpen||!G.Q72Duo?.hidden?.()||!fighting())return n;
 assassinOpen=false;
 num(e.x,e.y,(e.z||0)+80,'SÁT THỦ ×3','#e6f2ff',true);
 return n*3;
}
hitEnemy=function(e,n,own=true){
 if(!alive(e))return mob0.apply(this,arguments);
 const was=assassinOpen;arguments[1]=lethal(e,n,own);
 const out=mob0.apply(this,arguments);
 if(was&&!assassinOpen&&e.dead){const q=NX();if(q)q.cool[0]=Math.min(q.cool[0],1);num(player.x,player.y,90,'ẨN LẠI','#e6f2ff')}
 return out;
};
hitBoss=function(n,own=true){
 if(boss&&alive(boss))arguments[0]=lethal(boss,n,own);
 return big0.apply(this,arguments);
};

// =====================================================================
// THỬ THÁCH TỐC CHIẾN & BAN PHƯỚC
// =====================================================================
const BLESS=[
 {id:'mang',n:'Mạng Thứ Hai',t:'Gục lần đầu thì đứng dậy với 60% máu, bất tử 2 giây.',c:'#ff9db0'},
 {id:'song',n:'Song Chiêu',t:'Mỗi chiêu U/I dùng lại được ngay 1 lần nữa, miễn phí, trong 4 giây.',c:'#ffd36b'},
 {id:'cuong',n:'Cuồng Phong',t:'+45% sát thương mọi đòn, đánh thường nhanh hơn 30%.',c:'#ff7a4a'},
 {id:'huyet',n:'Huyết Khế',t:'Hồi đầy máu ngay. Mọi đòn của mình hút 8% sát thương thành máu.',c:'#ff5a6e'},
 {id:'quai',n:'Thức Tỉnh',t:'Thanh tiến hóa đầy ngay. Dạng tiến hóa kéo dài gấp đôi.',c:'#b6ff5a'},
 {id:'khien',n:'Vầng Trăng',t:'Cứ 6 giây tự có khiên chặn trọn 1 đòn.',c:'#bfe8ff'},
 {id:'hoi',n:'Ngưng Đọng',t:'Hồi chiêu U/I nhanh gấp đôi, năng lượng không tụt dưới 40.',c:'#9ff0d8'}
];
const BY=Object.fromEntries(BLESS.map(b=>[b.id,b]));
const bless=new Set();let blessFor=null,reviveUsed=false,offer=null,offerContract=null,offerStage=-1;
const armed=[null,null];
let race=null; // {stage,until,limit,done,fail}
function eligibleRace(){return contract()&&!G.QArena999?.active&&!!Q4.plan}
function reset(){bless.clear();reviveUsed=false;armed[0]=armed[1]=null;closeOffer();zones.length=0;later.length=0;dots.clear();duyRush=thienRush=dungAlly=khangAlly=null;assassinOpen=false;linhCasts=0;linhSwap=null}
function sync(){if(blessFor!==ldContract){blessFor=ldContract;reset();race=null}}
function aliveCount(){
 let n=enemies.filter(e=>!e.dead).length;
 try{n+=Q4.spawns.length+Q4.waves.reduce((a,w)=>a+w.length,0)}catch{}
 if(boss&&!boss.dead)n++;
 return n;
}
Q4.onEnter.push((s,i)=>{
 sync();closeOffer();
 if(!eligibleRace()){race=null;chip();return}
 const n=aliveCount();
 const limit=s?.boss?95:Math.round(Math.min(70,26+3*n));
 race={stage:i,start:elapsed,limit,until:elapsed+limit,done:false,fail:false,n};
 chip();
});
function stepRace(){
 if(!race)return;
 if(!eligibleRace()||race.stage!==Q4.idx){race=null;chip();return}
 // reset() có thể đặt lại đồng hồ trận sau khi vào ải: neo lại mốc bắt đầu.
 if(elapsed<race.start-.01){race.start=elapsed;race.until=elapsed+race.limit}
 if(race.done||race.fail)return chip();
 if(aliveCount()===0&&elapsed>race.start+.5){race.done=true;race.took=elapsed-race.start;if(!q4Final())openOffer();chip();return}
 if(elapsed>race.until){race.fail=true;toast('TỐC CHIẾN · Hụt mốc '+race.limit+' giây');}
 chip();
}
// --- HUD ---
let chipEl=null;
function chip(){
 try{
  const view=D.getElementById('viewport');if(!view)return;
  if(!chipEl){chipEl=D.createElement('div');chipEl.id='tc999';chipEl.setAttribute('role','status');view.appendChild(chipEl)}
  const title=D.querySelector('#bossbar>div:first-child');
  const fighting=!!(title&&boss&&boss.awake&&!boss.dead&&mode==='play');
  if(title&&(!fighting||!race)&&title.hasAttribute('data-clock22'))title.removeAttribute('data-clock22');
  if(!race||mode!=='play'){chipEl.hidden=true;return}
  const left=Math.max(0,race.until-elapsed),mm=Math.floor(left/60),ss=String(Math.floor(left%60)).padStart(2,'0');
  const state=race.done?'ok':race.fail?'fail':left<10?'hot':'';
  // Keep the bonus and the clock. No second strip across the boss name.
  chipEl.hidden=fighting;
  if(fighting){
   const remaining=race.fail?'':mm+':'+ss;
   if(remaining!==title.dataset.clock22)title.dataset.clock22=remaining;
   return
  }
  const own=[...bless].map(id=>BY[id].n).join(' · ');
  const text=race.done?'Tốc chiến đạt · '+race.took.toFixed(1).replace('.',',')+' s':race.fail?'Tốc chiến · hụt':'Tốc chiến '+mm+':'+ss+' · dọn sạch ải';
  const html='<b>'+text+'</b>'+(own?'<small>Phước: '+own+'</small>':'');
  if(chipEl.dataset.s!==state)chipEl.dataset.s=state;
  if(chipEl.innerHTML!==html)chipEl.innerHTML=html;
 }catch{}
}
function pick3(){
 const pool=BLESS.filter(b=>!bless.has(b.id));
 for(let k=pool.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[pool[k],pool[j]]=[pool[j],pool[k]]}
 return pool.slice(0,3);
}
function openOffer(){
 if(!eligibleRace()||q4Final()||mode!=='play'||ldRewarded)return;
 const list=pick3();if(!list.length)return;
 closeOffer();
 try{
  const view=D.getElementById('viewport');if(!view)return;
  offer=D.createElement('dialog');offer.id='phuoc999';offer.setAttribute('aria-label','Chọn ban phước');offer.setAttribute('aria-modal','true');
  offer.innerHTML='<header><b>CHỌN 1 BAN PHƯỚC</b><small>Trận đang tạm dừng</small></header><div>'+
   list.map((b,i)=>'<button type="button" data-b="'+b.id+'" aria-keyshortcuts="'+(i+3)+'" style="--c:'+b.c+'"><b>'+(U4.touch?'':'<kbd class="chon30">'+(i+3)+'</kbd> ')+b.n+'</b><span>'+b.t+'</span></button>').join('')+'</div>';
  offer.addEventListener('click',e=>{const b=e.target.closest('button[data-b]');if(b)choose(b.dataset.b)});
  view.appendChild(offer);
  offerContract=ldContract;offerStage=Q4.idx;
  offer.addEventListener('cancel',e=>e.preventDefault());
  const ownOffer=offer;ownOffer.addEventListener('close',()=>{
   if(offer===ownOffer&&mode==='blessChoice'&&ldAccepted&&!ldRewarded&&offerContract===ldContract&&offerStage===Q4.idx&&!ownOffer.open){
    try{ownOffer.showModal();ownOffer.querySelector('button')?.focus({preventScroll:true})}catch{}
   }
  });
  offer.showModal();
  mode='blessChoice';clearKeys();last=0;carry76=0;
  if(U4.stick){U4.stick.id=null;U4.stick.mag=0}
  offer.querySelector('button')?.focus({preventScroll:true});
 }catch{closeOffer()}
}
function closeOffer(){
 const old=offer;offer=null;offerContract=null;offerStage=-1;
 try{if(old?.open)old.close();old?.remove()}catch{}
 const note=D.getElementById('notice');if(note&&/chọn ban phước/i.test(note.textContent)){note.textContent='';note.style.opacity=0}
}
function choose(id){
 if(!offer||!offer.open||!BY[id]||bless.has(id)||mode!=='blessChoice'||!ldAccepted||ldRewarded||offerContract!==ldContract||offerStage!==Q4.idx||
    ![...offer.querySelectorAll('button[data-b]')].some(b=>b.dataset.b===id))return false;
 bless.add(id);closeOffer();mode='play';clearKeys();last=0;carry76=0;
 const p=party[active];
 if(id==='huyet'&&p){p.hp=p.maxhp;hudAt=0}
 if(id==='quai'){try{charge=100;combatHits=Math.max(combatHits,4)}catch{}}
 if(id==='khien')shieldAt=elapsed;
 num(player.x,player.y,104,BY[id].n.toUpperCase(),BY[id].c,true);
 try{ring(player.x,player.y,BY[id].c,120,.6);burst(player.x,player.y,BY[id].c,30)}catch{}
 chip();return true;
}
// --- Hiệu lực ---
let shieldAt=0;
function twinCast(h,i,spec,wasArmed){
 if(!bless.has('song')||swapper(h,i,spec))return;
 const q=NX();if(!q)return;
 if(wasArmed){
  // Lần dùng lại: hoàn chi phí, chiêu vào hồi bình thường.
  const p=party[h],cost=spec.cost||0;
  if(p&&cost)p.energy=Math.min(100,p.energy+cost);
  const hp=h===0?(G.Q64Risks?.tuning?.[i===0?'rush':'claw']||0):0;
  if(p&&hp&&over>0)p.hp=Math.min(p.maxhp,p.hp+hp);
  armed[i]=null;num(player.x,player.y,86,'SONG CHIÊU','#ffd36b');return;
 }
 if(q.cool[i]>0){armed[i]={cd:q.cool[i],until:elapsed+4,hero:h,start:elapsed};q.cool[i]=0}
}
function stepBless(){
 const q=NX();
 for(let i=0;i<2;i++){
  const a=armed[i];if(!a||!q)continue;
  if(a.hero!==active||elapsed>=a.until){armed[i]=null;if(a.hero===active)q.cool[i]=Math.max(q.cool[i],a.cd-(elapsed-a.start))}
 }
 const p=party[active];
 if(bless.has('hoi')&&p){if(p.energy<40)p.energy=40;if(q)for(let i=0;i<2;i++)if(q.cool[i]>0&&!armed[i])q.cool[i]=Math.max(0,q.cool[i]-dtLast)}
 if(bless.has('khien')&&elapsed-shieldAt>=6){shieldAt=elapsed;if(!(shield>0)){shield=Math.max(shield,3);try{ring(player.x,player.y,'#bfe8ff',46,.35)}catch{}}}
}
// Cuồng Phong + Huyết Khế trên đòn của mình.
const mob1=hitEnemy,big1=hitBoss;
function amp(n,own){return own&&!guard&&bless.has('cuong')&&contract()?n*1.45:n}
function drink(before,after,own){
 if(!own||!bless.has('huyet')||!contract())return;
 const p=party[active],d=before-after;if(!p||!(d>0))return;
 // Giáp ×80: sát thương tuyệt đối rất lớn, nên hút theo % máu của mình.
 heal(p,G.QHard991?.multiplier===80?p.maxhp*.01:Math.min(d*.08,p.maxhp*.05));
}
hitEnemy=function(e,n,own=true){
 if(!alive(e))return mob1.apply(this,arguments);
 arguments[1]=amp(n,own);const b=e.hp,out=mob1.apply(this,arguments);drink(b,e.hp,own);return out;
};
hitBoss=function(n,own=true){
 if(!boss||!alive(boss))return big1.apply(this,arguments);
 arguments[0]=amp(n,own);const b=boss.hp,out=big1.apply(this,arguments);drink(b,boss.hp,own);return out;
};
if(typeof basicPeriod95==='function'){
 const period=basicPeriod95;
 basicPeriod95=function(c){const v=period.apply(this,arguments);return bless.has('cuong')&&contract()&&c===party[active]?v*.7:v};
}
// Thức Tỉnh: dạng tiến hóa gấp đôi.
if(typeof overload==='function'){
 const ov=overload;
 overload=function(){const was=over,r=ov.apply(this,arguments);if(was<=0&&over>0&&bless.has('quai')&&contract())over*=2;return r};
 for(const id of ['transform','tult'])try{const b=D.getElementById(id);if(b&&b.onclick===ov)b.onclick=overload}catch{}
}
// Vua Xác: Khang nhận ít sát thương hơn khi xác còn đứng.
const hurt0=hurt;
hurt=function(n){
 if(n>0&&active===4&&G.Q72Duo?.ally&&has(4,1,5)&&fighting())arguments[0]=n*.75;
 return hurt0.apply(this,arguments);
};
// Mạng Thứ Hai: chặn thua đúng lúc máu về 0.
const finish0=finish;
finish=function(win){
 const p=party?.[active];
 const inRun=()=>{try{return ldAccepted&&!ldRewarded&&!!ldContract&&!Q4.spec?.practice&&!G.Q59Tap?.active}catch{return false}};
 if(!win&&mode==='play'&&p&&p.hp<=0&&inRun()&&bless.has('mang')&&!reviveUsed){
  reviveUsed=true;
  p.hp=Math.ceil(p.maxhp*.6);player.inv=Math.max(player.inv||0,2);hudAt=0;
  smash(player.x,player.y,170,.8,'#ff9db0',{knock:70,stun:1,bits:36});
  try{shake=Math.max(shake,.4)}catch{}
  num(player.x,player.y,110,'MẠNG THỨ HAI','#ff9db0',true);toast('MẠNG THỨ HAI · Đứng dậy!');
  return;
 }
 closeOffer();return finish0.apply(this,arguments);
};
// Ending a contract can bypass update() because the frame loop stops outside play.
const completeChoice0=ldComplete;
ldComplete=function(){const r=completeChoice0.apply(this,arguments);if(ldRewarded||mode==='end'||mode==='menu')closeOffer();return r};
const menuChoice0=menu;
menu=function(){closeOffer();return menuChoice0.apply(this,arguments)};

// ---------- Vòng lặp ----------
let dtLast=0;
const up0=update;
update=function(dt){
 const out=up0.apply(this,arguments);
 dtLast=typeof dt==='number'&&dt>0&&dt<.2?dt:0;
 if(mode==='play'){
  sync();
  try{stepLater();stepZones();stepDots();watch();stepRace();stepBless()}catch(e){console.warn('tuyet999',e)}
 }else if(mode!=='pause'&&mode!=='blessChoice'){closeOffer();if(chipEl)chipEl.hidden=true}
 return out;
};

setInterval(()=>{if(offer&&(mode!=='blessChoice'||ldRewarded||!ldAccepted||offerContract!==ldContract||offerStage!==Q4.idx))closeOffer()},160);
G.QTuyet999=Object.freeze({MOC,BLESS,zone,dot,hasDot,smash,landed,styleRush,rageBonus,choose,
 get race(){return race},get blessings(){return [...bless]},get offer(){return offer},
 get zones(){return zones.length},get busy(){return guard>0},unit,
 moc:(i,j)=>MOC[i]?.[j]||null});
})();


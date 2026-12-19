'use strict';
// QUẬN 444 · v4.2 "QUA ẢI"
// Kèo thường gồm 2–3 ải. Giữ mục tiêu tích luỹ và chỉ trả thưởng ở cổng cuối.
//  · Mỗi ải có 0–2 công trình (không lặp lại trong cùng hợp đồng) + vật cản thấp để núp đạn.
//  · Dị thể ra theo đợt; dọn sạch ải + đủ phần mục tiêu của ải thì CỬA ẢI mở.
//  · 3 loại dị thể mới: Ốc Phun (bắn xa), Dơi Ăng-ten (bay, bổ nhào), Chó Sắt (vồ). Tên tạm, chờ chủ dự án duyệt.
// File nạp NGAY SAU district25.js và TRƯỚC ui444.js, nên ui444/music444 vẫn bọc lên các hàm thay ở đây.
// Không đổi save qt444-living-v1, không đổi tạo hình nhân vật, không có giọng nói.

const Q4={plan:null,idx:0,zone:0,R:{x0:60,y0:60,x1:960,y1:680},spec:null,spawns:[],waves:[],clear:false,fade:0,sprites:{},smoke:[],onEnter:[]};
const q4R=()=>Math.random();
const q4Pick=a=>a[Math.floor(Math.random()*a.length)];

// ---------- Danh mục ải & công trình ----------
const Q4_THEMES={
 hem:{name:'HẺM TÔN ĐẢN',z:0,tiles:['#282d39','#30313a','#2b303b','#242a35']},
 cho:{name:'NGÃ BA CHỢ ĐÊM',z:0,zone:2,tiles:['#37312e','#3e3632','#342e2b','#3a3330']},
 bat:{name:'DÃY SẠP BẠT ĐỎ',z:0,zone:2,tiles:['#37312f','#393330','#302d30','#3d3431']},
 kho:{name:'KHO CHỢ KHÓA CỬA',z:0,zone:2,tiles:['#33302e','#3a3532','#2e2b2a','#36322f']},
 ray:{name:'ĐƯỜNG RAY GỈ ĐỎ',z:0,zone:3,tiles:['#29353a','#2c373b','#303b40','#273137']},
 cont:{name:'BÃI CONTAINER 07',z:0,zone:3,tiles:['#2b3438','#2f383c','#283135','#323b3f']},
 lanh:{name:'KHO LẠNH BẾN 7',z:0,zone:3,tiles:['#26333a','#2a3840','#233038','#2d3a41']},
 san:{name:'SÂN CHUNG CƯ',z:0,tiles:['#583a31','#603f34','#53362c','#5c3b30']},
 xe:{name:'BÃI GIỮ XE',z:0,tiles:['#36393d','#3c3f43','#33363a','#393c40']},
 kenh:{name:'MÉ KÊNH ĐEN',z:0,tiles:['#2c3335','#32393a','#283031','#2f3637']},
 ong:{name:'ĐƯỜNG ỐNG CHÍNH',z:1,tiles:['#243d3a','#213632','#283f3d','#203331']},
 bom:{name:'PHÒNG BƠM CŨ',z:1,tiles:['#2c3437','#323b3e','#283033','#2f383b']},
 loc:{name:'BỂ LỌC NGẦM',z:1,tiles:['#1f3734','#24403c','#1c322f','#223a37']},
 xa:{name:'HẦM XẢ MỒM CỐNG',z:1,tiles:['#2a2a24','#302c26','#26241f','#2c2a23']}
};
const Q4_KINDS={
 radio:{name:'TRẠM RADIO 444',shop:'radio',w:150,d:105,h:74,z:0},
 repair:{name:'TIỆM SỬA XE',shop:'repair',w:180,d:100,h:58,z:0},
 com:{name:'QUÁN CƠM SƯỜN',shop:'com',w:130,d:112,h:100,z:0},
 photo:{name:'TIỆM RỬA ẢNH',shop:'photo',w:92,d:108,h:165,z:0},
 pawn:{name:'TIỆM CẦM ĐỒ',shop:'pawn',w:135,d:108,h:120,z:0},
 chungcu:{name:'CHUNG CƯ 444',w:220,d:150,h:180,z:0},
 tower:{name:'THÁP NƯỚC CŨ',w:80,d:80,h:150,z:0},
 power:{name:'TRẠM BIẾN ÁP',w:150,d:88,h:62,z:0},
 pump:{name:'TRẠM BƠM B3',w:170,d:108,h:80,z:1},
 tank:{name:'BỂ LẮNG',w:120,d:120,h:56,z:1},
 cabinet:{name:'TỦ ĐIỆN CAO THẾ',w:160,d:44,h:72,z:1},
 // Alpha 5 · công trình Chợ Đêm Tôn Đản & Bến Hàng Số 7 (vẽ từ hình khối của ChatGPT bản 4.2)
 stall:{name:'SẠP BẠT',w:196,d:118,h:88,z:0},
 hall:{name:'NHÀ LỒNG CHỢ',w:230,d:140,h:118,z:0},
 warehouse:{name:'KHO HÀNG',w:236,d:150,h:122,z:0},
 container:{name:'CONTAINER',w:206,d:72,h:66,z:0}
};
// Công trình được phép theo khu (0 Khu A · 1 B3 · 2 Chợ Đêm · 3 Bến Hàng)
const Q4_ZONEKINDS={0:['radio','repair','com','photo','pawn','chungcu','tower','power'],1:['pump','tank','cabinet'],2:['stall','hall','com','photo','pawn','radio'],3:['warehouse','container','repair','power','tower']};
const Q4_ZONETHEMES={0:['hem','san','xe','kenh'],1:['ong','bom','loc'],2:['cho','bat','kho'],3:['ray','cont','lanh']};
const Q4_SIGNS={2:['SẠP ĐÈN','KHO HÀNG','NƯỚC MÍA','SẠP TRÁI CÂY','HÀNG TẠP','SẠP CÁ','BẠT ĐỎ','SẠP VẮNG','KHO 444','CƠM ĐÊM'],3:['KHO 07','HÀNG 444','KHO LẠNH','CỔNG 7','GA CẨU','KHO VẬT CHỨNG','HÀNG NIÊM PHONG','BẾN SỐ 7','CẤM VÀO','CỬA KHO']};
const Q4_KIOSKS={cafe:{name:'CÀ PHÊ CÓC',shop:'cafe',w:56,d:34,h:52},juice:{name:'XE NƯỚC MÍA',shop:'juice',w:70,d:30,h:40}};
const Q4_COVER={0:['barrel','crates','bike','barrier','trash'],1:['pipe','drum','pallet','drum'],2:['crates','barrel','trash','bike','crates'],3:['pallet','drum','barrier','crates','barrel']};
const Q4_EN={crawler:{hp:60},fly:{hp:42},spit:{hp:48,ai:1,name:'ỐC PHUN'},bat:{hp:34,ai:1,name:'DƠI ĂNG-TEN'},pounce:{hp:66,ai:1,name:'CHÓ SẮT'},
 // 4 dị thể có sprite riêng của ChatGPT (Alpha 4.2): AI báo trước trong q444-frontier.js
 kim:{hp:52,q:'sniper',base:'crawler',name:'KIM TUYẾN'},vo:{hp:64,q:'pounce',base:'crawler',name:'VỒ MÁI TÔN'},mai:{hp:96,q:'tank',base:'crawler',name:'MAI SẮT'},nhieu:{hp:46,q:'jammer',base:'fly',name:'SỨA NHIỄU'}};
const Q4_WEIGHT={0:[['crawler',4],['pounce',2],['spit',2],['bat',2],['fly',1],['vo',1]],1:[['crawler',3],['spit',3],['fly',2],['bat',1],['pounce',1],['nhieu',1]],
 2:[['vo',3],['nhieu',2],['crawler',2],['bat',2],['spit',1]],3:[['kim',2],['mai',2],['pounce',2],['spit',2],['crawler',1],['vo',1]]};
// Tên/hồ sơ dị thể thường theo khu (dùng bảng hồ sơ & thẻ của ChatGPT bản 4.1)
const Q4_VARIANTS={0:{crawler:['bo','gac','hoa','meo'],fly:['song','cot']},1:{crawler:['bo','bao','hoa'],fly:['cot','loc','bao']},2:{crawler:['meo','hoa','bo'],fly:['song','cot']},3:{crawler:['gac','bo'],fly:['loc','song']}};

const Q4_STORY_LENGTH={F:3,E:3,D:4,C:4,B:4,A:5,S:5};
const q4StoryRoute=c=>c.a5||c.dem||c.special||c.song!=null;
function q4StageCount(c){
 if(!c)return 1;
 if(q4StoryRoute(c))return Q4_STORY_LENGTH[c.rank]||3;
 // Use only terms already on the offer so the card, brief and run agree.
 const hard=['B','A','S'].includes(c.rank)&&(c.risk68===2||c.mod==='tinhnhue');
 return c.boss||hard?3:2;
}
// Extend each district without recycling a room in the same route.
for(const [id,base,name,tiles] of [
 ['doc','hem','DỐC CẦU ĐEN',['#253739','#213338','#243136','#1e2a30']],
 ['nap','ong','GIẾNG THOÁT HƠI',['#36343c','#39323c','#2a2b35','#282530']],
 ['ca','cho','VỰA CÁ KHUYA',['#293c41','#33434b','#283638','#2b393b']],
 ['lo','kho','LÒ THAN TẮT',['#482d24','#503930','#452a23','#39241c']],
 ['can','ray','TRẠM CÂN SỐ 7',['#3d3736','#403535','#443537','#3b3032']],
 ['cau','cont','CẦU TÀU BỎ HOANG',['#253538','#303e46','#232f38','#243639']]
]){
 const source=Q4_THEMES[base];
 Q4_THEMES[id]={...source,name,tiles};
 Q4_ZONETHEMES[source.zone??source.z].push(id);
}
const Q4_PRESSURE={
 F:[3,4,5],E:[4,4,5],D:[4,5,5,6],C:[4,5,6,6],B:[5,5,6,7],A:[5,5,6,7,7],S:[5,6,7,7,8]
};
function q4Weighted(z){let w=Q4_WEIGHT[z]||Q4_WEIGHT[0],sum=w.reduce((a,b)=>a+b[1],0),r=q4R()*sum;for(let [t,v] of w){if((r-=v)<0)return t}return 'crawler'}
function q4MakePlan(c){
 c=c||{zone:0,rank:'A',c:4,s:2,k:4,boss:false};
 let n=q4StageCount(c),out=[],used=new Set(),zoneId=[0,1,2,3].includes(c.zone)?c.zone:0,street=ldShuffle([...Q4_ZONETHEMES[zoneId===1?0:zoneId]]),b3=ldShuffle([...Q4_ZONETHEMES[1]]),shopGiven=false;
 // Shortcuts can remove two enemies from each non-boss room after the first.
 // Count only the two initial escorts in a boss room, never summons.
 const regular=n-(c.boss?1:0),cuts=q4StoryRoute(c)?0:2*(regular-1);
 const quota=Math.max(c.k||0,c.optK||0)+cuts-(c.boss?2:0);
 for(let i=0;i<n;i++){
  let last=i===n-1,z=c.zone===1&&(n===1||i>0)?1:0,isBoss=!!(c.boss&&last),theme=isBoss?'xa':z?b3[i-1]:street[i%street.length],roomZone=z?1:zoneId===1?0:zoneId;
  let r=q4R(),count=isBoss?0:r<.2?0:r<.65?1:2,kinds=[],kiosk=null;
  let pool=(Q4_ZONEKINDS[roomZone]||[]).filter(k=>Q4_KINDS[k]&&!used.has(k));
  if(theme==='kenh')pool=pool.filter(k=>k!=='chungcu');
  for(let j=0;j<count&&pool.length;j++){let cand=pool.filter(k=>!Q4_KINDS[k].shop);if(!cand.length)break;let k=q4Pick(cand);pool=pool.filter(x=>x!==k);used.add(k);kinds.push(k);if(Q4_KINDS[k].shop)shopGiven=true}
  if(false&&z===0&&roomZone!==3&&!isBoss&&(!shopGiven||q4R()<.45)){// 7.8.2: không còn cửa hàng trong ải
let ks=Object.keys(Q4_KIOSKS).filter(k=>!used.has(k));if(ks.length){kiosk=q4Pick(ks);used.add(kiosk);shopGiven=true}}
  let cut=(v,j)=>Math.round(v*j/n);
  out.push({i,n,z,zone:roomZone,theme,boss:isBoss,kinds,kiosk,down:c.zone===1&&z===0&&!last,
   needC:cut(c.c||0,i+1),needS:cut(c.s||0,i+1),addC:cut(c.c||0,i+1)-cut(c.c||0,i),addS:cut(c.s||0,i+1)-cut(c.s||0,i),
   kill:Math.max(Q4_PRESSURE[c.rank]?.[i]||3,isBoss?0:Math.floor((quota+i)/regular))});
 }
 // Offer the extra scan at the final stop. It never locks the gate.
 out[n-1].addS+=Math.max(0,(c.optS||0)-(c.s||0));
 // A contract has one distinct attack pattern per room. Introduce pursuit
 // before ranged formations on a first run, then vary the route by district.
 const order=c.a5==='tut'?['chase','flood','cross']:ldShuffle(['chase','flood','cross','signal','embers']);
 out.forEach((room,i)=>{room.pattern=order[i]});
 return out;
}

// ---------- Bố trí phòng ----------
function q4Overlap(a,b,pad=0){return a.x<b.x+b.w+pad&&a.x+a.w+pad>b.x&&a.y<b.y+b.d+pad&&a.y+a.d+pad>b.y}
function q4Layout(spec){
 let W=spec.boss?1000:[820,920,1040][spec.kinds.length]+(spec.kiosk?40:0),H=spec.boss?700:[560,620,680][spec.kinds.length];
 let R={x0:60,y0:60,x1:60+W,y1:60+H},mid=(R.y0+R.y1)/2;Q4.R=R;
 for(let tries=0;tries<30;tries++){
  START.x=R.x0+58;START.y=Math.round(mid+(q4R()-.5)*120);EXIT.x=R.x1-48;EXIT.y=Math.round(mid+(q4R()-.5)*170);
  let list=[],keep=[{x:R.x0,y:START.y-75,w:150,d:150},{x:R.x1-150,y:EXIT.y-80,w:150,d:160}];
  const fits=b=>b.x>=R.x0+8&&b.y>=R.y0+8&&b.x+b.w<=R.x1-8&&b.y+b.d<=R.y1-8&&!keep.some(k=>q4Overlap(b,k,10))&&!list.some(o=>q4Overlap(b,o,o.solid===false?0:60));
  let ok=true;
  for(let kind of spec.kinds){let K=Q4_KINDS[kind],placed=false;
   let slots=ldShuffle([()=>({x:R.x0+150+q4R()*90,y:R.y0+10}),()=>({x:R.x1-150-K.w-q4R()*90,y:R.y0+10}),()=>({x:(R.x0+R.x1)/2-K.w/2+(q4R()-.5)*120,y:mid-K.d/2+(q4R()-.5)*60}),()=>({x:R.x0+160+q4R()*80,y:R.y1-K.d-12}),()=>({x:R.x1-170-K.w-q4R()*60,y:R.y1-K.d-12})]);
   const anchor=globalThis.Q81Weather?.lot(spec,kind,K,R,tries);
   if(anchor)slots.unshift(()=>anchor);
   for(let s of slots){let p=s(),b={x:Math.round(p.x),y:Math.round(p.y),w:K.w,d:K.d,h:kind==='chungcu'?Math.round(165+q4R()*40):K.h,kind,shop:K.shop||null,name:K.name,seed:Math.floor(q4R()*999),k:kind==='chungcu'?q4Pick([7,8,10]):Math.floor(q4R()*4),sign:Q4_SIGNS[spec.zone]?q4Pick(Q4_SIGNS[spec.zone]):K.name};if(fits(b)){list.push(b);placed=true;break}}
   if(!placed){ok=false;break}}
  if(!ok)continue;
  if(spec.kiosk){let K=Q4_KIOSKS[spec.kiosk],placed=false;for(let j=0;j<40&&!placed;j++){let b={x:Math.round(R.x0+170+q4R()*(W-380)),y:Math.round(R.y0+40+q4R()*(H-130)),w:K.w,d:K.d,h:K.h,kind:spec.kiosk,shop:K.shop,name:K.name,seed:j};if(fits(b)){list.push(b);placed=true}}if(!placed)continue}
  let ncov=spec.boss?4:2+Math.floor(q4R()*3)+(spec.kinds.length?0:1);
  for(let j=0,made=0;j<80&&made<ncov;j++){let kind=q4Pick(Q4_COVER[spec.zone??spec.z]||Q4_COVER[spec.z]),w=kind==='pipe'?70:kind==='bike'?44:kind==='barrier'?62:kind==='crates'?40:kind==='pallet'?46:26,d=kind==='pipe'?26:kind==='barrier'?18:kind==='bike'?16:kind==='crates'?32:kind==='pallet'?40:26;
   let b={x:Math.round(R.x0+170+q4R()*(W-360)),y:Math.round(R.y0+70+q4R()*(H-150)),w,d,h:kind==='pipe'?26:kind==='barrier'?24:kind==='crates'?30:24,kind,cover:true,seed:j};
   if(fits(b)&&Math.hypot(b.x-START.x,b.y-START.y)>170){list.push(b);made++}}
  // đèn đường dựa sát tường sau (không chặn đường)
  for(let j=0;j<2;j++){let x=R.x0+120+j*(W-240)+(q4R()-.5)*40;if(!list.some(o=>!o.cover&&x>o.x-30&&x<o.x+o.w+30&&o.y<R.y0+40))list.push({x,y:R.y0+18,w:8,d:8,h:65,kind:'lamp',solid:false,seed:j})}
  // tường trái & lan can trước: các đoạn ngắn để sắp chiều sâu đúng
  for(let y=R.y0;y<R.y1;y+=60)list.push({x:R.x0-10,y,w:10,d:Math.min(60,R.y1-y),h:22,kind:'wallL',solid:false,door:START.y>y-40&&START.y<y+100});
  for(let x=R.x0-10;x<R.x1+10;x+=64)list.push({x,y:R.y1,w:Math.min(64,R.x1+10-x),d:9,h:16,kind:'wallF',solid:false});
  buildings=list;
  if(q4Reach([[EXIT.x,EXIT.y],...list.filter(b=>b.shop).map(b=>q4Front(b))]))return true;
 }
 // phòng dự phòng: không công trình, không vật cản
 buildings=[];START.x=R.x0+58;START.y=mid;EXIT.x=R.x1-48;EXIT.y=mid;Q4.cells=q4Flood();return false;
}
function q4Front(b){for(let p of [[b.x+b.w/2,b.y+b.d+26],[b.x-26,b.y+b.d*.6],[b.x+b.w+26,b.y+b.d*.6],[b.x+b.w/2,b.y-26]])if(clearAt(p[0],p[1],18))return p;let p=freeNear(b.x+b.w/2,b.y+b.d+26);return [p.x,p.y]}
function q4Flood(){let G=20,seen=new Set(),q=[[Math.round(START.x/G)*G,Math.round(START.y/G)*G]];if(!clearAt(q[0][0],q[0][1],16))q=[[START.x,START.y]];seen.add(q[0]+'');for(let i=0;i<q.length;i++){let [x,y]=q[i];for(let [a,b] of [[G,0],[-G,0],[0,G],[0,-G]]){let n=[x+a,y+b],k=n+'';if(!seen.has(k)&&clearAt(n[0],n[1],16)){seen.add(k);q.push(n)}}}return q}
function q4Reach(pts){let cells=q4Flood();Q4.cells=cells;return pts.every(([x,y])=>cells.some(([a,b])=>Math.abs(a-x)<=21&&Math.abs(b-y)<=21))}
function q4Spot(minP=0,avoid=[]){let cells=Q4.cells||q4Flood();for(let j=0;j<200;j++){let c=q4Pick(cells),x=c[0]+(q4R()-.5)*14,y=c[1]+(q4R()-.5)*14;if(!clearAt(x,y,20))continue;if(Math.hypot(x-START.x,y-START.y)<minP)continue;if(player&&Math.hypot(x-player.x,y-player.y)<minP*.8)continue;if(avoid.some(o=>Math.hypot(o.x-x,o.y-y)<70))continue;return {x,y}}let c=q4Pick(cells);return {x:c[0],y:c[1]}}

// ---------- Áp lực giao chiến theo hạng hợp đồng ----------
// Relative to the same 6.7 rank, modifiers and campaign progress. For a
// regular foe the nominal pressure is life × force × idle tempo (~5 / 7.5 / 10).
// Actual hits still depend on dodges, line of sight, windups and the hit cap.
const Q4_RISK68=[
 {life:2,  force:1.56,tempo:1.60,cap:.36,bossLife:1.70,advance:.14},
 {life:2.5,force:1.75,tempo:1.72,cap:.39,bossLife:2.00,advance:.20},
 {life:3,  force:1.85,tempo:1.80,cap:.42,bossLife:2.40,advance:.26}
];
const Q4_CHALLENGE=LD_RANKS.map((rank,i)=>Q4_RISK68.map((risk,tier)=>({
 ...risk,rank,tier,drop:.12-.03*tier,heal:18-2*tier,rest:12-3*tier,
 hp:12+4*i,damage:10+2*i,recovery:(106+3*i)*risk.tempo-100,
 overlap:Math.min(3,(i>=5?2:i>=3?1:0)+1+(tier===2?1:0))
})));
function q4Challenge(){
 if(!ldAccepted||ldRewarded||!ldContract||!Q4.spec||Q4.spec.practice||
    globalThis.Q59Tap?.active||globalThis.Q444StreetHub?.active)return null;
 const row=Q4_CHALLENGE[LD_RANKS.indexOf(ldContract.rank)],tier=ldContract.risk68;
 return row?.[tier===1||tier===2?tier:0]||null;
}
const q4Scaled68=new WeakSet();
function q4Reinforce(e,challenge){
 if(!challenge||q4Scaled68.has(e))return e;
 // Apply once, after song bosses and Nhiễu sóng guardians set their own HP.
 const large=e===boss||e.dem!=null;
 const hp67=Math.round(e.max*(100+(large?challenge.hp/2:challenge.hp))/100);
 e.max=e.hp=Math.round(hp67*(large?challenge.bossLife:challenge.life));
 q4Scaled68.add(e);
 return e;
}
const q4BaseHurt=hurt;
hurt=function(n){
 const c=q4Challenge();
 if(!c)return q4BaseHurt(n);
 // The base handler applies rank scaling and armour. Cap before armour so
 // that equipment still helps against heavy attacks. Dash, shield and
 // post-hit immunity remain entirely in the original handler.
 const limit=Math.floor(party[active].maxhp*c.cap)/ldDifficulty();
 return q4BaseHurt(Math.min(n*(100+c.damage)/100*c.force,limit));
};
function q4Recovery(dt,c){
 // Only accelerate idle cooldowns. Keep all telegraphs, spawn grace, stun,
 // projectile speeds and vulnerable post-strike animations at their full length.
 const extra=dt*c.recovery/100;
 for(const e of enemies){
  if(e.dead||e.stun>0||e.frozen>0||e.lwSpawn>0||e.qWarn)continue;
  if(e.qAI){
   if(e.qState==='idle'&&e.qNext>areaTime)e.qNext-=extra;
   continue;
  }
  if(e.ai&&e.st!=='move'&&e.st!=='track')continue;
  if(e.atk>0)e.atk=Math.max(0,e.atk-extra);
  if(e.cool>0)e.cool=Math.max(0,e.cool-extra);
  if(e.qSpecialAt>areaTime)e.qSpecialAt-=extra;
 }
 if(!boss?.awake||boss.dead||boss.stun>0||boss.frozen>0)return;
 if(boss.action==='idle')boss.timer-=extra;
 else if(boss.action==='song'&&boss.st==='idle'&&boss.i>=0)boss.t-=extra;
}
function q4NextWave(c){
 // No extra enemies or objective changes. Scripted guardians and boss
 // reinforcements always keep the original full-clear trigger.
 if(enemies.every(e=>e.dead))return true;
 if(!c?.overlap||Q4.spec.boss||Q4.spec.dem||!enemies.some(e=>e.dead))return false;
 return enemies.reduce((count,e)=>count+(!e.dead?1:0),0)<=c.overlap;
}

// ---------- Vào ải ----------
function q4Enemy(type,x,y,k){let E=Q4_EN[type]||Q4_EN.crawler,hp=Math.round(E.hp*ldDifficulty()*(typeof q4Scale==='function'?q4Scale():1)),base=E.q?E.base:type;
 let e={x,y,baseX:x,baseY:y,type:base,hp,max:hp,hit:0,stun:0,marked:0,frozen:0,dead:false,atk:0,dir:1,phase:k,ai:!!E.ai,st:'move',t:0,cool:1+q4R()*1.6,z:type==='bat'?46:0,ang:q4R()*6.28,spin:q4R()<.5?-1:1};
 if(globalThis.Q81Atlas?.byId[type]){
  e.type='crawler';e.qKind=type;e.qSpecialAt=Infinity;e.atk=60;
  return e;
 }
 if(E.q){e.qKind=type;e.qAI=E.q;e.qState='idle';e.qTime=0;e.qNext=areaTime+1.1+q4R()*1.2;e.qStrike=false}
 else if(!E.ai){let V=(Q4_VARIANTS[Q4.zone]||Q4_VARIANTS[0])[base];if(V&&q4R()<.75){e.qKind=q4Pick(V);if(e.qKind==='hoa'&&q4R()<.85)e.qKind=q4Pick(V.filter(id=>id!=='hoa'));e.qSpecialAt=areaTime+2.5+q4R()*2}}
 return e}
function q4QueueWave(list){let avoid=[];for(let k=0;k<list.length;k++){let p=q4Spot(230,avoid);avoid.push(p);Q4.spawns.push({x:p.x,y:p.y,type:list[k],t:.75+k*.16,max:.75+k*.16,k})}}
const Q4_PACKS={
 chase:['pounce','crawler','vo','pounce'],
 flood:['nhieu','spit','fly','crawler'],
 cross:['kim','vo','pounce','spit'],
 signal:['bat','fly','nhieu','bat'],
 embers:['mai','spit','crawler','vo']
};
function q4Enter(i){
 let s=Q4.plan[i];Q4.idx=i;Q4.spec=s;Q4.clear=false;Q4.spawns=[];Q4.waves=[];stage=s.z;Q4.zone=s.zone??s.z;
 q4Layout(s);if(!Q4.cells)q4Flood();
 let th=Q4_THEMES[s.theme];level={...LEVELS[s.z],name:th.name,width:IW,height:IH,required:ldContract?.c||4,exit:EXIT.x,specimens:S_POS};
 Object.assign(player,{x:START.x,y:START.y,z:0,vz:0,vx:0,vy:0,face:1,dx:1,dy:0,inv:1,dash:0,attack:0,ground:true,jumps:0});ixCam=player.x+120;iyCam=player.y;checkpoint={...START};
 let avoid=[{x:START.x,y:START.y},{x:EXIT.x,y:EXIT.y}];
 crystals=[];let nC=s.addC+((ldContract?.c||0)>0?1:0);for(let k=0;k<nC;k++){let p=q4Spot(140,avoid);avoid.push(p);crystals.push({x:p.x,y:p.y,type:(k+i)%2?'iron':'blood',got:false})}
 specimens=[];let base=i?Q4.plan[i-1].needS:0;for(let k=0;k<s.addS;k++){let p=q4Spot(160,avoid),d=S_POS[(base+k)%S_POS.length];avoid.push(p);specimens.push({x:p.x,y:p.y,name:d[2],type:d[3],desc:d[4],got:false})}
 heals=[];for(let k=0;k<(s.boss?2:1);k++){let p=q4Spot(120,avoid);heals.push({x:p.x,y:p.y,got:false})}
 const list=[],pack=Q4_PACKS[s.pattern];
 for(let k=0;k<(s.boss?2:s.kill);k++){
  list.push(pack&&k%3!==2?pack[(k-Math.floor(k/3))%pack.length]:q4Weighted(Q4.zone));
 }
 if(s.boss){boss={...q4Spot(0),hp:Math.round(390*ldDifficulty()),max:Math.round(390*ldDifficulty()),timer:2,action:'idle',flash:0,marked:0,stun:0,frozen:0,dead:false,awake:false};boss.x=Math.max(boss.x,(Q4.R.x0+Q4.R.x1)/2+120);let bp=freeNear(boss.x,boss.y);boss.x=bp.x;boss.y=bp.y;Q4.waves=[['spit','bat']]}
 else boss=null;
 let w1=s.boss?list:list.slice(0,Math.ceil(list.length*.5)),w2=s.boss?[]:list.slice(w1.length);enemies=[];q4QueueWave(w1);if(w2.length)Q4.waves.push(w2);
 projectiles=[];particles=[];slash=[];summons=[];closestSample=null;nearExit=false;
 if(ldRival&&ldRival.state!=='departed'){let p=freeNear(START.x+70,START.y+40);ldRival.x=p.x;ldRival.y=p.y}
 ldPlaceLocations();Q4.fade=0;
 for(const f of Q4.onEnter)try{f(s,i)}catch(e){}
 if(boss)q4Reinforce(boss,q4Challenge());
}
function q4Final(){return !Q4.plan||Q4.idx>=Q4.plan.length-1}
// Short radio calls at existing beats only. Never draw from encounter RNG.
function q4WaveLine(s){
 if(s.boss)return 'MỒM CỐNG GỌI ĐÀN';
 const byBlock={
  hem:'Hẻm cụt. Vậy tụi nó vô đường nào?',
  cho:'Chợ dẹp rồi. Ai còn rao vậy?',
  bat:'Dưới sạp có tiếng nhai.',
  kho:'Cửa kho khóa từ bên trong.',
  ray:'Đường ray rung. Đâu còn tàu chạy?',
  cont:'Thùng số 07 vừa gõ lại.',
  lanh:'Trong kho lạnh có hơi thở.',
  san:'Cả chung cư vừa tắt đèn.',
  xe:'Xe không người. Máy vẫn nổ.',
  kenh:'Cái bóng dưới kênh bơi ngược.',
  ong:'Trong ống có ai kêu tên mình.',
  bom:'Máy bơm tắt rồi. Tiếng gì đập vậy?',
  loc:'Nước rút. Dưới đó còn người.',
  xa:'Đừng dạ nếu nó gọi tên.'
 };
 const lead=['Quất láng luôn!','Dũng ơi, chụp cháy máy luôn!','Linh ơi, tới nữa kìa!','Thầy ơi, còn đứa trốn điểm danh!','Đừng để tụi nó tắt đèn!'];
 const urgent=party[active].hp<party[active].maxhp*.30;
 const line=urgent?'Coi chừng, còn ít máu!':s.i===0&&!s.dem?lead[active]:
   globalThis.Q81Atlas?.maps[s.theme]?.line||byBlock[s.theme]||'Có tiếng chân sau lưng.';
 return 'Đợt 2 · '+line;
}
function q4StageClear(){let s=Q4.spec;if(!s)return true;return !Q4.spawns.length&&!Q4.waves.length&&enemies.every(e=>e.dead)&&found>=s.needC&&archive.length>=s.needS&&(!s.boss||!!boss?.dead)}
function q4Need(){let s=Q4.spec,alive=enemies.filter(e=>!e.dead).length+Q4.spawns.length+Q4.waves.reduce((a,w)=>a+w.length,0);
 if(alive)return 'Hạ hết dị thể ('+alive+' còn lại)';if(s&&found<s.needC)return 'Thu tinh thể '+found+'/'+s.needC;if(s&&archive.length<s.needS)return 'Quét tiêu bản '+archive.length+'/'+s.needS;return ldGoal()}
function q4Advance(){if(q4Final())return;let c=party[active],rest=q4Challenge()?.rest??20;c.hp=Math.min(c.maxhp,c.hp+rest);c.energy=100;sound(520,.25,'triangle',.05);q4Enter(Q4.idx+1);toast('ẢI '+(Q4.idx+1)+'/'+Q4.plan.length+' · '+Q4_THEMES[Q4.spec.theme].name+' · +'+rest+' HP');updateHUD()}
function q4Banner(){try{let el=$('q4Banner');if(!el){el=document.createElement('div');el.id='q4Banner';el.setAttribute('role','status');$('viewport').appendChild(el)}let s=Q4.spec;
 el.innerHTML='<small>ẢI '+(s.i+1)+' / '+s.n+(s.boss?' · TRÙM':'')+'</small><b>'+Q4_THEMES[s.theme].name+'</b><i>'+Q4.plan.map((p,k)=>'<span class="'+(k<s.i?'done':k===s.i?'now':'')+'"></span>').join('')+'</i>';
 el.classList.remove('show');void el.offsetWidth;el.classList.add('show')}catch(e){}}

// ---------- Thay các hàm của district25 ----------
// Layout replaces the lot list. Shops append/pop during reachability
// checks, and infection removes pedestrians. Ignore non-solid scenery on
// the hot path. A rejected shop can be replaced without changing length.
let lots72=null, count72=0, tail72=null, solid72=[];
clearAt=function(x,y,r=15){
 const R=Q4.R;
 if(!(x>R.x0+r&&y>R.y0+r&&x<R.x1-r&&y<R.y1-r))return false;
 if(lots72!==buildings||count72!==buildings.length||tail72!==buildings[count72-1]){
  lots72=buildings;count72=buildings.length;tail72=buildings[count72-1];
  solid72=buildings.filter(b=>b.solid!==false);
 }
 for(let j=0;j<solid72.length;j++){
  const b=solid72[j];
  if(x>b.x-r&&x<b.x+b.w+r&&y>b.y-r&&y<b.y+b.d+r)return false;
 }
 return true;
};
initBuildings=function(i){Q4.plan=q4MakePlan({zone:i,rank:'S',c:4,s:2,k:6,boss:false});Q4.spec=Q4.plan[0];q4Layout(Q4.spec)};
loadLevel=function(i,carry=true){
 if(carry){let c=party[active];c.hp=Math.min(c.maxhp,c.hp+45);c.energy=100;buffs=[];shield=0;summons=[];supportCD=chars.map(()=>0)}
 player={x:START.x,y:START.y,z:0,vz:0,vx:0,vy:0,face:1,dx:1,dy:0,inv:0,dash:0,attack:0,ground:true,jumps:0,frame:0,trail:[]};platforms=[];
 Q4.plan=q4MakePlan(ldContract||{zone:i,rank:'A',c:4,s:2,k:4});q4Enter(0);
 areaTime=0;found=0;dashCD=0;atkCD=0;scanCD=0;shake=0;hudAt=0;buildParty();updateHUD();
};
ldPlaceLocations=function(){ldLocations=[];for(let b of buildings)if(b.shop){let l=LD_LOCATIONS.find(o=>o.id===b.shop);if(l){let [x,y]=q4Front(b);ldLocations.push({...l,x,y})}}};
const q4OldReady=ldReady;
ldReady=function(){if(!ldContract)return false;if(!q4Final())return q4StageClear();return q4OldReady()&&q4StageClear()};
const q4OldCollect=collect;
collect=function(){if(!q4Final()&&mode==='play'&&q4StageClear()&&dist(player,EXIT)<42){q4Advance();return}q4OldCollect();
 if(nearExit&&!closestSample&&!q4Final()){let el=$('prompt'),near=ldNearby();if(!near){el.textContent=q4StageClear()?(Q4.spec.down?'NẮP CỐNG MỞ · XUỐNG B3':'CỬA ẢI MỞ · SANG ẢI '+(Q4.idx+2)):'CỬA ẢI KHÓA · '+q4Need();el.classList.remove('hidden')}}
 else if(nearExit&&!closestSample&&!ldReady()&&!ldNearby())$('prompt').textContent='CỔNG KHÓA · '+q4Need();
};
const q4OldUpdate=update;
update=function(dt){
 const challenge=q4Challenge();
 if(challenge&&mode==='play')q4Recovery(dt,challenge);
 q4OldUpdate(dt);if(mode!=='play'||!Q4.spec)return;
 Q4.fade=Math.max(0,Q4.fade-dt*1.5);
 for(let s of Q4.spawns)s.t-=dt;let ready=Q4.spawns.filter(s=>s.t<=0);if(ready.length){Q4.spawns=Q4.spawns.filter(s=>s.t>0);for(let s of ready){enemies.push(q4Reinforce(q4Enemy(s.type,s.x,s.y,s.k),challenge));burst(s.x,s.y,'#ff5a6e',16)}}
 if(!Q4.spawns.length&&Q4.waves.length&&q4NextWave(challenge)&&(!Q4.spec.boss||boss?.awake)){q4QueueWave(Q4.waves.shift());toast(q4WaveLine(Q4.spec))}
 let clear=q4StageClear();if(clear&&!Q4.clear){Q4.clear=true;if(!q4Final()){toast(Q4.spec.down?'Nắp cống mở rồi · Xuống B3':'Cửa mở rồi · Qua ải '+(Q4.idx+2));sound(660,.3,'triangle',.05)}else if(ldReady())toast('Đủ rồi, ra cổng về thôi!')}
 {let R=Q4.R,mx=Math.min(230,(R.x1-R.x0)/2),my=Math.min(130,(R.y1-R.y0)/2);ixCam=clamp(ixCam,R.x0+mx,R.x1-mx);iyCam=clamp(iyCam,R.y0+my,R.y1-my)}for(let s of Q4.smoke)s.t+=dt;Q4.smoke=Q4.smoke.filter(s=>s.t<s.max);
};
const q4OldHUD=updateHUD;
updateHUD=function(){q4OldHUD();try{if(Q4.spec&&mode!=='menu'){$('zone').textContent=Q4_THEMES[Q4.spec.theme].name+' · ẢI '+(Q4.idx+1)+'/'+Q4.plan.length;q4Pill()}}catch(e){}};
function q4Pill(){let el=$('q4Pill');if(!el||!el.appendChild){try{el=document.createElement('div');el.id='q4Pill';$('viewport').appendChild(el)}catch(e){return}}let s=Q4.spec,txt='ẢI '+(s.i+1)+'/'+s.n+' · '+Q4_THEMES[s.theme].name;if(el.dataset&&el.dataset.t===txt)return;if(el.dataset)el.dataset.t=txt;el.innerHTML=Q4.plan.map((p,k)=>'<span class="'+(k<s.i?'done':k===s.i?'now':'')+(p.boss?' boss':'')+'"></span>').join('')+'<b>'+txt+'</b>'}

// ---------- Vẽ: hỗ trợ hình học ----------
function q4Hex(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return [parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]}
function q4Shade(c,k){let [r,g,b]=q4Hex(c),f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k*.5:v*(1+k))));return 'rgb('+f(r)+','+f(g)+','+f(b)+')'}
function q4Prism(cx,cy,r,z,h,col,top,n=8,edge='#0c0f14'){let pts=[];for(let i=0;i<n;i++){let a=i/n*Math.PI*2+Math.PI/n;pts.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}
 let faces=[];for(let i=0;i<n;i++){let a=pts[i],b=pts[(i+1)%n],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;faces.push({a,b,d:depth(mx,my),k:((my-cy)/r)*.45-((mx-cx)/r)*.25})}
 faces.sort((p,q)=>p.d-q.d);for(let f of faces)poly([[f.a[0],f.a[1],z],[f.b[0],f.b[1],z],[f.b[0],f.b[1],z+h],[f.a[0],f.a[1],z+h]],q4Shade(col,f.k),edge);if(top)poly(pts.map(p=>[p[0],p[1],z+h]),top,edge)}
function q4Line(a,b,col,w=1){let p=pr(...a),q=pr(...b);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke()}
function q4Wire(a,b,col,sag=14){let p=pr(...a),q=pr(...b);ctx.strokeStyle=col;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2+sag,q[0],q[1]);ctx.stroke()}
function q4Stool(x,y,col='#c8323a'){box3(x,y,0,12,12,15,col,q4Shade(col,-.35),q4Shade(col,.3))}
const bikes60=new Image();bikes60.src='assets/saigon444/props/xe-may.webp';
function q4Bike(x,y,col,t,z=0){
 if(bikes60.complete&&bikes60.naturalWidth){
  if(!z)shadow3(x+33,y+5,26);
  const [cx,cy]=pr(x+33,y+8,z),w=64*IZOOM,h=w*bikes60.naturalHeight/bikes60.naturalWidth;
  ctx.drawImage(bikes60,cx-w*.5,cy-h+3,w,h);return
 }
 if(!z)shadow3(x+33,y+5,29);
 for(const dx of [10,56]){
  const q=pr(x+dx,y+5,z+11);
  ctx.fillStyle='#101114';ctx.beginPath();ctx.arc(q[0],q[1],10,0,7);ctx.fill();
  ctx.fillStyle='#5b5f66';ctx.beginPath();ctx.arc(q[0],q[1],6,0,7);ctx.fill();
  ctx.fillStyle='#1e2127';ctx.fillRect(q[0]-2,q[1]-2,4,4)
 }
 box3(x+9,y,z+14,43,10,9,col,q4Shade(col,-.4),q4Shade(col,.25));
 box3(x+8,y,z+23,26,10,6,'#1c1c1f','#111','#2b2b30');
 q4Line([x+56,y+5,z+11],[x+49,y+5,z+43],'#969ba2',3);
 q4Line([x+49,y-2,z+43],[x+49,y+12,z+43],'#a7adb5',2);
 box3(x+48,y+2,z+30,8,7,8,col,q4Shade(col,-.3),q4Shade(col,.25));
 const h=pr(x+56,y+6,z+34);light(h[0],h[1],15,'#ffe3a055')
}
function q4Sign(x,y,z,w,h,text,col,bg='#141a20',size){front(x,y,z,w,h,bg,col);label(x+w/2,y+.5,z+h*.3,text,col,size||Math.min(13,w/Math.max(4,text.length)*1.35))}
function q4Fade(b){return player&&mode==='play'&&depth(player.x,player.y)<depth(b.x,b.y+b.d)&&player.x>b.x-50&&player.x<b.x+b.w+50&&player.y>b.y-(b.h||80)*.8&&player.y<b.y+b.d}
function q4Lattice(cx,cy,z0,h,base,col){let N=7,lv=[];for(let i=0;i<=N;i++){let k=i/N,s=base*(1-k*.8),zz=z0+h*k;lv.push([[cx-s,cy-s,zz],[cx+s,cy-s,zz],[cx+s,cy+s,zz],[cx-s,cy+s,zz]])}
 ctx.strokeStyle=col;ctx.lineWidth=1.3;ctx.beginPath();const L=(a,b)=>{let p=pr(...a),q=pr(...b);ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1])};
 for(let i=0;i<N;i++)for(let c=0;c<4;c++){L(lv[i][c],lv[i+1][c]);if((i+c)%2)L(lv[i][c],lv[i+1][(c+1)%4]);else L(lv[i][(c+1)%4],lv[i+1][c])}for(let i=1;i<=N;i++)for(let c=0;c<4;c++)L(lv[i][c],lv[i][(c+1)%4]);ctx.stroke();return pr(cx,cy,z0+h)}

// ---------- Công trình ----------
const Q4_DRAW={
 radio(b,t){let {x,y,w,d,h}=b,Y=y+d;
  box3(x,y,0,w,d,h,'#4b4f52','#323639','#5e6367');for(let z=6;z<h;z+=12)front(x,Y+.3,z,w,1,'#3a3e4160');
  for(let k=0;k<2;k++){let xx=x+12+k*(w-52);front(xx,Y+1,49,28,37,'#1a2622','#7e8a84');front(xx+2,Y+1.5,51,24,33,hash(k,b.seed)>.4?'#7fd49a':'#22362d')}
  front(x+w/2-21,Y+1,0,42,100,'#20262a','#8a8f8e');for(let z=3;z<100;z+=6)front(x+w/2-21,Y+1.5,z,42,1,'#6b706f80');
  q4Sign(x+12,Y+2,112,w-24,14,'TRẠM RADIO 444','#a6fa9b','#0f1c15');
  for(let k=0;k<2;k++){box3(x+8+k*(w-26),Y,26,14,6,14,'#2a2d30','#1b1d1f','#3c4044');let q=pr(x+15+k*(w-26),Y+6,33);ctx.fillStyle='#0b0c0d';ctx.beginPath();ctx.arc(q[0],q[1],4,0,7);ctx.fill()}
  box3(x+3,y+3,h,w-6,7,7,'#6a6e70','#45494b','#7c8183');
  let ax=x+w-38,ay=y+34,top=q4Lattice(ax,ay,h,150,16,'#9aa1a3');
  for(let k=0;k<3;k++){let r=(t*38+k*40)%120;ctx.strokeStyle='rgba(166,250,155,'+(.35*(1-r/120))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(top[0],top[1],r,Math.PI*1.1,Math.PI*1.9);ctx.stroke()}
  let on=Math.sin(t*4)>0;light(top[0],top[1],on?26:12,on?'#ff3b3b88':'#ff3b3b33');ctx.fillStyle=on?'#ff5050':'#7a2020';ctx.fillRect(top[0]-2,top[1]-2,4,4);
  let dc=pr(x+40,y+40,h+22);box3(x+38,y+38,h,5,5,14,'#777','#555','#888');ctx.fillStyle='#c9cdcf';ctx.beginPath();ctx.ellipse(dc[0],dc[1],15,9,-.5,0,7);ctx.fill();ctx.fillStyle='#8d9294';ctx.beginPath();ctx.ellipse(dc[0]+2,dc[1]+1,10,6,-.5,0,7);ctx.fill();
  q4Wire([ax,ay,h+60],[x+4,Y,h],'#1b1f22',8)},
 repair(b,t){let {x,y,w,d,h}=b,Y=y+d;
  ground(x+20,Y+6,60,26,'#05060742');ground(x+w-70,Y+14,40,18,'#05060736');
  box3(x,y,0,w,d,h,'#5a4d44','#3b332e','#6b6058');for(let xx=x+2;xx<x+w;xx+=7)roof(xx,y+1,h+.3,3,d-2,'#8a7f7466');
  front(x+16,Y+1,0,w-32,100,'#0c0d10','#7d6e60');
  globalThis.Q73Quay?.storefront(x+12,Y+1,w-24,102,'garage');
  let lb=pr(x+w/2,Y-10,86);light(lb[0],lb[1],48,'#ffcf8a3a');ctx.fillStyle='#ffe0a0';ctx.fillRect(lb[0]-2,lb[1]-2,4,4);
  for(let k=0;k<5;k++)front(x+24+k*12,Y-8,8+hash(k,b.seed)*22,6,3,'#8b8f96');front(x+w-60,Y-6,14,30,14,'#7d2c24','#2a1210');
  front(x+16,Y+1.5,100,w-32,9,'#77706a','#3a3532');for(let xx=x+16;xx<x+w-16;xx+=5)front(xx,Y+2,100,1,9,'#5a554f');
  q4Sign(x+8,Y+2,h-4,w-16,16,'SỬA XE · VÁ VỎ · THAY NHỚT','#fcb465','#22160e');
  for(let k=0;k<2;k++)q4Prism(x+12+k*14,Y+14,8,0,6*3+k*6,'#1a1b1e','#2b2c30',8);
  q4Bike(x+w-78,Y+14,'#a5312c',t);q4Bike(x+21,Y+34,'#2f5f8a',t);
  let tq=pr(x+w-18,Y+3,h-10);ctx.strokeStyle='#fcb465';ctx.lineWidth=3;ctx.beginPath();ctx.arc(tq[0],tq[1],10,0,7);ctx.stroke();ctx.lineWidth=1;ctx.beginPath();ctx.arc(tq[0],tq[1],4,0,7);ctx.stroke()},
 com(b,t){let {x,y,w,d,h}=b,Y=y+d;
  box3(x,y,0,w,d,h,'#6a5146','#44342d','#7c6256');
  for(let k=0;k<2;k++){front(x+16+k*56,Y+1,58,40,24,'#1d2128','#8b7a6a');front(x+19+k*56,Y+1.5,61,34,18,hash(k,b.seed)>.3?'#e4b06a':'#2a3442')}
  box3(x+w-34,Y,70,22,8,14,'#b9b5ab','#8a867e','#cfcac0');
  front(x+8,Y+1,0,w-16,44,'#2a2224','#8b6a58');let g=pr(x+w/2,Y,26);light(g[0],g[1],64,'#ffb46a30');
  roof(x+4,Y+1,46,w-8,24,'#8f2f2c','#3a1414');for(let xx=x+6;xx<x+w-8;xx+=18)roof(xx,Y+3,46.2,9,22,'#e8ddcf');front(x+4,Y+25,40,w-8,6,'#7a2522');
  q4Sign(x+10,Y+2,h-30,w-20,18,'CƠM SƯỜN · BÌ · CHẢ','#ffd36a','#7a1d1a');
  box3(x+w*.5+18,Y+30,0,26,10,8,'#6b6f73','#4a4d50','#8a8e92');box3(x+w*.5-28,Y+38,0,24,16,13,'#8e9296','#5c6064','#b4b8bc');
  q4Stool(x+w*.5-36,Y+30);q4Stool(x+w*.5-2,Y+30);q4Stool(x+w*.5-34,Y+58,'#2f74b8');q4Stool(x+w*.5-4,Y+58);
  box3(x+14,Y+22,0,22,12,16,'#3a3a3e','#232326','#56565c');let gr=pr(x+25,Y+28,18);light(gr[0],gr[1],22,'#ff7a3a66');
  if(Q4.smoke.length<14&&q4R()<.2)Q4.smoke.push({x:x+25,y:Y+28,t:0,max:1.6+q4R()});for(let s of Q4.smoke){let q=pr(s.x+Math.sin(s.t*3)*4,s.y,18+s.t*34);ctx.fillStyle='rgba(200,200,205,'+(.22*(1-s.t/s.max))+')';ctx.beginPath();ctx.arc(q[0],q[1],3+s.t*5,0,7);ctx.fill()}},
 photo(b,t){let {x,y,w,d,h}=b,Y=y+d;
  box3(x,y,0,w,d,h,'#4f4952','#352f38','#625b66');
  for(let z=60;z<h-20;z+=38){front(x+12,Y+1,z,w-24,24,'#191a20','#8a8290');let red=hash(z,b.seed)>.45;front(x+15,Y+1.5,z+3,w-30,18,red?'#c0332e':'#26313e');if(red){let q=pr(x+w/2,Y+2,z+12);light(q[0],q[1],30,'#ff2a2a40')}box3(x+6,Y,z-4,w-12,10,3,'#7a7280','#4a4450','#8c8494');for(let a=0;a<w-12;a+=8)front(x+6+a,Y+10,z-1,1,12,'#222')}
  front(x+6,Y+1,0,w-12,44,'#20262c','#8ab8b4');front(x+10,Y+1.5,8,w-20,30,'#2c4a50');for(let k=0;k<3;k++)front(x+14+k*22,Y+2,14+hash(k,3)*6,14,11,['#e6d8b8','#b8c8e0','#e0b8b0'][k],'#111');
  box3(x+w-2,Y-24,48,8,22,80,'#16201f','#0f1716','#21302e');for(let k=0;k<6;k++)label(x+w+2,Y-12,118-k*12,'RỬA ẢNH'[k]||'','#8cf0e9',11);
  q4Sign(x+8,Y+2,46,w-16,12,'RỬA ẢNH 1 GIỜ','#8cf0e9','#0f1a1a');for(let k=0;k<3;k++)q4Prism(x+12+k*12,y+12,4,h,8,'#2c5a3a','#4d8a5a',6)},
 pawn(b,t){let {x,y,w,d,h}=b,Y=y+d;
  box3(x,y,0,w,d,h,'#5a5249','#3a342e','#6d655b');
  for(let z=58;z<h-22;z+=34){front(x+12,Y+1,z,w-24,22,'#1d2026','#8a7f70');front(x+15,Y+1.5,z+3,w-30,16,hash(z,b.seed)>.5?'#d8a85e':'#25303c');box3(x+8,Y,z-3,w-16,12,2,'#6a625a','#444','#7c746a');for(let a=0;a<=w-16;a+=6)front(x+8+a,Y+12,z-1,1,24,'#2a2a2e');front(x+8,Y+12,z+22,w-16,2,'#3a3a3e')}
  front(x+8,Y+1,0,w-16,46,'#14161a','#c79a3a');let g=pr(x+w/2,Y,22);light(g[0],g[1],50,'#ffcf5a30');box3(x+w/2-12,Y-14,0,24,10,22,'#3c4a40','#2a342d','#55665a');
  for(let a=x+10;a<x+w-8;a+=6)front(a,Y+2,1,2,44,'#6c6f75');for(let z=10;z<46;z+=12)front(x+8,Y+2.5,z,w-16,2,'#7d8087');
  q4Sign(x+10,Y+3,h-30,w-20,20,'CẦM ĐỒ · 24H','#ffc94a','#2a1d08')},
 chungcu(b,t){q4OldDrawBuilding(b,t)},
 tower(b,t){let {x,y,w,d}=b,H=96;
  for(let [a,c] of [[6,6],[w-12,6],[6,d-12],[w-12,d-12]])box3(x+a,y+c,0,6,6,H,'#5a5650','#3c3a36','#6c6862');
  for(let z=24;z<H;z+=28){q4Line([x+9,y+d-9,z],[x+w-9,y+d-9,z+20],'#4c4842',1.5);q4Line([x+w-9,y+d-9,z],[x+9,y+d-9,z+20],'#4c4842',1.5)}
  roof(x,y,H,w,d,'#3b3833','#222');q4Prism(x+w/2,y+d/2,w*.42,H,46,'#6a7074','#7b8286',10);for(let k=0;k<3;k++)q4Prism(x+w/2,y+d/2,w*.43,H+8+k*15,1.5,'#3c4044',null,10,null);
  let q=pr(x+w/2,y+d,H+20);label(x+w/2,y+d-2,H+20,'444','#c75049',22);q4Line([x+w-14,y+d-8,0],[x+w-14,y+d-8,H+46],'#8a8680',1);
  let tq=pr(x+w/2,y+d/2,H+48);if(Math.sin(t*2.3)>.6){ctx.fillStyle='#ffef9a';ctx.fillRect(tq[0]-1,tq[1]-8,2,2)}},
 power(b,t){let {x,y,w,d,h}=b,Y=y+d;
  ground(x,y,w,d,'#2a2c2a','#5c5f58');for(let k=0;k<2;k++){let bx=x+20+k*62;box3(bx,y+22,0,44,40,40,'#56665f','#3a4741','#6b7d75');for(let f=0;f<6;f++)front(bx+3+f*7,y+62.5,4,3,32,'#3f4c46');q4Prism(bx+12,y+32,4,40,16,'#c9c3b0',null,6);q4Prism(bx+32,y+32,4,40,16,'#c9c3b0',null,6)}
  box3(x+w-14,y+10,0,6,6,h+30,'#6a5a48','#4a3e32','#7c6a56');q4Wire([x+w-11,y+13,h+28],[x+36,y+52,56],'#141618',6);q4Wire([x+w-11,y+13,h+28],[x+98,y+52,56],'#141618',6);q4Wire([x+w-11,y+13,h+28],[x+w+120,y-60,h+40],'#141618',18);
  front(x,Y,0,w,30,'rgba(150,160,150,.12)','#7a817a');for(let a=x;a<=x+w;a+=10)q4Line([a,Y,0],[a,Y,30],'#6d746d80',1);for(let z=0;z<=30;z+=10)q4Line([x,Y,z],[x+w,Y,z],'#6d746d80',1);
  side(x,y,0,d,30,'rgba(150,160,150,.08)','#7a817a');q4Sign(x+w/2-34,Y+.5,12,68,14,'⚡ ĐIỆN CAO THẾ','#ffd23a','#2a2208',9);
  if(q4R()<.04){let s=pr(x+42,y+32,58);light(s[0],s[1],26,'#bfe8ff88')}},
 pump(b,t){let {x,y,w,d,h}=b,Y=y+d;
  box3(x,y,0,w,d,h,'#4a5a54','#2f3b37','#5b6d66');for(let xx=x;xx<x+w;xx+=16)front(xx,Y,0,8,8,'#d8b13a');for(let xx=x+8;xx<x+w;xx+=16)front(xx,Y,0,8,8,'#1a1a1a');
  for(let k=0;k<2;k++){let z=22+k*24;box3(x-14,Y+2,z,w+28,12,12,'#5f6a6a','#3a4242','#87918f');front(x-14,Y+14.2,z+8,w+28,1,'#b8c2c0');let v=pr(x+40+k*70,Y+15,z+6);ctx.strokeStyle='#c8453a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(v[0],v[1],8,0,7);ctx.stroke();for(let s=0;s<4;s++){let a=s*Math.PI/2+t*.3;ctx.beginPath();ctx.moveTo(v[0],v[1]);ctx.lineTo(v[0]+Math.cos(a)*8,v[1]+Math.sin(a)*8);ctx.stroke()}}
  q4Sign(x+14,Y+2,h-16,w-28,13,'TRẠM BƠM B3 · 444','#a1c4a3','#0e1a15');for(let k=0;k<4;k++){let q=pr(x+20+k*18,Y+1,h-26),on=Math.sin(t*3+k)>0;ctx.fillStyle=on?'#6dff8c':'#1f4a2a';ctx.fillRect(q[0]-2,q[1]-2,4,4)}
  box3(x+20,y+20,h,40,40,18,'#3c4a45','#26302d','#55665f');let g=pr(x+40,y+40,h+18);light(g[0],g[1],20,'#ff562f40')},
 tank(b,t){let {x,y,w,d,h}=b,cx=x+w/2,cy=y+d/2,r=w/2-4;
  q4Prism(cx,cy,r,0,h,'#566660','#2a3a36',12);q4Prism(cx,cy,r-6,h-2,2.5,'#2a3a36','#3e8f6a',12);
  let q=pr(cx,cy,h+1);for(let k=0;k<3;k++){let rr=((t*14+k*12)%36);ctx.strokeStyle='rgba(180,255,200,'+(.4*(1-rr/36))+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(q[0],q[1],rr*1.3,rr*.55,0,0,7);ctx.stroke()}light(q[0],q[1],r,'#6dffb022');
  for(let k=0;k<3;k++)q4Prism(cx,cy,r+1,14+k*16,2,'#8a9890',null,12,null);for(let z=0;z<h;z+=8)q4Line([cx-r*.35,cy+r*.95,z],[cx-r*.35+10,cy+r*.95,z],'#c0c8c0',1);label(cx,cy+r,h*.55,'BỂ LẮNG 2','#a1c4a3',10)},
 cabinet(b,t){let {x,y,w,d,h}=b,Y=y+d;
  for(let k=0;k<4;k++){let cx=x+k*40;box3(cx,y,0,36,d,h,'#5a6b6a','#3a4645','#6c7f7e');front(cx+4,Y+.5,8,28,h-16,'#4a5958','#2a3433');front(cx+15,Y+1,h-26,8,8,'#e8c23a');label(cx+19,Y+1,h-25,'⚡','#1a1a1a',7);let on=Math.sin(t*5+k*1.7)>.2,q=pr(cx+8,Y+1,h-12);ctx.fillStyle=on?(k%2?'#ff5a3a':'#6dff8c'):'#222';ctx.fillRect(q[0]-1.5,q[1]-1.5,3,3);if(on)light(q[0],q[1],8,k%2?'#ff5a3a55':'#6dff8c55');q4Line([cx+18,y+d/2,h],[cx+18+(k-1.5)*10,y-30,h+110],'#121414',2)}
  label(x+w/2,Y+1,h+10,'TỦ ĐIỆN CAO THẾ · B3','#d8b13a',10)},
 cafe(b,t){let {x,y,w,d}=b,Y=y+d;
  box3(x+8,y+6,0,34,20,26,'#6b4a34','#4a3324','#8a6448');front(x+8,y+26.5,16,34,8,'#2b1d14');q4Prism(x+30,y+14,4,26,5,'#ddd','#eee',6);
  q4Line([x+26,y+16,26],[x+26,y+16,109],'#555',2);let n=8,pts=[];for(let i=0;i<n;i++){let a=i/n*Math.PI*2;pts.push([x+26+Math.cos(a)*36,y+16+Math.sin(a)*30,94])}
  for(let i=0;i<n;i++){let a=pts[i],c=pts[(i+1)%n];poly([[x+26,y+16,109],a,c],i%2?'#2f6a4a':'#e8e0cc','#1a1a1a')}
  for(let [a,c] of [[0,34],[48,30],[20,44],[54,6]])q4Stool(x+a-6,y+c,['#2f74b8','#c8323a'][(a/2)%2|0]);label(x+26,Y,32,'CÀ PHÊ CÓC','#cf9f7f',10);let g=pr(x+26,y+16,40);light(g[0],g[1],40,'#ffcf8a22')},
 juice(b,t){let {x,y,w,d}=b,Y=y+d;
  for(let dx of [8,w-12]){let q=pr(x+dx,Y,7);ctx.fillStyle='#111';ctx.beginPath();ctx.arc(q[0],q[1],7,0,7);ctx.fill()}
  box3(x,y,6,w,d,24,'#3f8a4a','#2a5c32','#57a862');front(x+4,Y+.5,10,w-8,10,'#e8f0c0','#2a5c32');label(x+w/2,Y+1,12,'NƯỚC MÍA','#2a4a1a',10);
  box3(x+6,y+4,30,w-30,d-8,16,'rgba(190,240,220,.25)','rgba(190,240,220,.18)','rgba(220,255,240,.3)');box3(x+w-24,y+6,30,16,16,12,'#8a8e92','#5a5e62','#b4b8bc');
  for(let k=0;k<6;k++)box3(x+10+k*5,y+8,30,3,d-14,2,k%2?'#8ab84a':'#a07a3a','#5a6a2a','#b8d870');for(let k=0;k<5;k++)q4Line([x+w+4,y+4+k*4,0],[x+w-2,y+4+k*4,58],k%2?'#7aa83a':'#9a7a34',2.5)},
 barrel(b,t){q4Prism(b.x+b.w/2,b.y+b.d/2,12,0,26,b.seed%2?'#8a4a2a':'#3a5a7a',b.seed%2?'#6a3820':'#2a4058',8);for(let z of [8,18])q4Prism(b.x+b.w/2,b.y+b.d/2,12.5,z,1.5,'#2a2a2a',null,8,null)},
 crates(b,t){streetKit60.crate(b,t)},
 bike(b,t){q4Bike(b.x+b.w/2-33,b.y+4,['#7a7d82','#a5312c','#c9a12a'][b.seed%3],t);let q=pr(b.x+20,b.y+8,4);ctx.fillStyle='#05060755';ctx.fillRect(q[0]-12,q[1],24,4)},
 barrier(b,t){let {x,y,w,d,h}=b;box3(x,y,0,w,d,h,'#665752','#382c2f','#908174');
  front(x,y+d+.3,1,w,5,'#352f30');front(x,y+d+.4,h-11,w,8,'#312c30');
  for(let a=0;a<w-6;a+=12)front(x+a,y+d+.5,h-10,6,6,a%24?'#b4472e':'#dac7a2');
  for(const dx of [3,w-6]){front(x+dx,y+d+.6,0,3,h,'#4a3732');front(x+dx,y+d+.7,h-5,2,2,'#c99264')}},
 trash(b,t){for(let k=0;k<3;k++){let q=pr(b.x+8+k*7,b.y+8+(k%2)*8,8);ctx.fillStyle=['#1d2a22','#222a30','#2a2220'][k];ctx.beginPath();ctx.ellipse(q[0],q[1],11,9,0,0,7);ctx.fill();ctx.fillStyle='#3a4a40';ctx.fillRect(q[0]-2,q[1]-9,4,3)}},
 pipe(b,t){let {x,y,w,d}=b;box3(x,y,0,w,d,d,'#6a6e6a','#4a4e4a','#8a8e88');side(x-.5,y+3,3,d-6,d-6,'#1a1c1a');ground(x-8,y+d,18,10,'#3a7a6a44')},
 drum(b,t){q4Prism(b.x+b.w/2,b.y+b.d/2,12,0,24,'#c9a12a','#8a6e1a',8);label(b.x+b.w/2,b.y+b.d,13,'☣','#1a1a1a',10)},
 pallet(b,t){let {x,y,w,d}=b;box3(x,y,0,w,d,5,'#7a5a3a','#5a3e26','#9a7650');box3(x+4,y+4,5,w-8,d-8,18,'#4a5a5a','#33403f','#5e7070')},
 lamp(b,t){
  const {x,y,h}=b;
  if(h<100)return q4OldStreetProp(x,y,b.seed);
  box3(x-3,y-3,0,6,6,16,'#564a42','#342c35','#a88e71');
  q4Line([x,y,15],[x,y,h],'#252737',4);q4Line([x+1,y,16],[x+1,y,h],'#816f61',1);
  q4Line([x,y,h-12],[x+17,y,h],'#484855',2);
  box3(x,y,h,27,5,4,'#4d5056','#393943','#7d7872');
  front(x+16,y+4,h-3,11,3,'#ffdf97');
  const c=pr(x+21,y+4,h-2),p=pr(x+21,y+4);
  light(c[0],c[1],32,'#ffe3a668');light(p[0],p[1],69,'#ffb06a37')
 },
 wallL(b,t){let {x,y,w,d,h}=b,z1=stage;if(b.door){box3(x,y,0,w,d,46,'#3a3e44','#262a2e','#4a4e54');for(let z=4;z<44;z+=5)side(x-.3,y+4,z,d-8,1,'#6a6e7480');if(START.y>=y&&START.y<y+d)label(x,START.y,54,'LỐI VÀO','#ffe3ac',12)}else box3(x,y,0,w,d,h,z1?'#3f4f48':'#5a5258',z1?'#2a3631':'#3c363e',z1?'#5a6b62':'#6e666c')},
 wallF(b,t){let {x,y,w,d,h}=b,z1=stage;box3(x,y,0,w,d,8,z1?'#3f4f48':'#5c5560',z1?'#2a3631':'#3a343e',z1?'#566860':'#6e666e');if(z1){for(let a=0;a<w;a+=16)front(x+a,y+d+.3,1,8,6,a%32?'#d8b13a':'#1a1a1a')}else{box3(x+2,y+3,8,3,3,h,'#7a7470','#4a4644','#8a8480');front(x,y+3,h-1,w,2,'#8a8480')}}
};
const q4OldDrawBuilding=drawBuilding,q4OldStreetProp=streetProp;
streetProp=function(){};
drawBuilding=function(b,t){if(!b.kind)return q4OldDrawBuilding(b,t);let c=pr(b.x+b.w/2,b.y+b.d/2,(b.h||40)/2);if(c[0]<-420||c[0]>VW+420||c[1]<-420||c[1]>VH+300)return;let f=Q4_DRAW[b.kind];if(!f)return;
 if(b.kind==='chungcu')return f(b,t);ctx.save();if(!b.cover&&b.kind!=='lamp'&&!b.kind.startsWith('wall')&&q4Fade(b))ctx.globalAlpha=globalThis.Q802Quay?.occludes(b) ? .14 : .42;try{f(b,t)}catch(e){}ctx.restore()};

// ---------- Nền, tường, cửa ----------
function q4Backdrop(t){let R=Q4.R,th=Q4.spec?.theme;
 if(Q4.zone===2&&!stage){// Chợ đêm: dây bóng đèn, mái bạt và nhà phố chen chúc phía sau
  for(let k=0;k<8;k++){let x=R.x0-200+k*((R.x1-R.x0+400)/8),hh=80+hash(k,Q4.idx+5)*120;box3(x,R.y0-150-hash(k,2)*70,0,110,86,hh,'#1a1618','#110e10','#241e20');
   roof(x+6,R.y0-146-hash(k,2)*70,hh+1,98,30,['#7a2a26','#2f5a4a','#8a6a2a','#3a3a5a'][k%4]);for(let j=0;j<5;j++)if(hash(k*5,j)>.55){let q=pr(x+14+(j%3)*30,R.y0-70-hash(k,2)*70,26+j*16);ctx.fillStyle=hash(j,k)>.5?'#f2b66a':'#e86a5a';ctx.fillRect(q[0],q[1],3,4)}}
  for(let k=0;k<3;k++){let y=R.y0+40+k*((R.y1-R.y0)/3);for(let x=R.x0;x<R.x1-60;x+=72){let a=pr(x,y,118),b2=pr(x+72,y,118);ctx.strokeStyle='#1a1414';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo((a[0]+b2[0])/2,(a[1]+b2[1])/2+9,b2[0],b2[1]);ctx.stroke();let m=pr(x+36,y,113),on=Math.sin(t*2+x*.1+k)>-.6;light(m[0],m[1],on?18:8,on?'#ffc07a30':'#ffc07a10');ctx.fillStyle=on?'#ffd89a':'#6a5a40';ctx.fillRect(m[0]-1,m[1],3,3)}}
  return}
 if(Q4.zone===3&&!stage){// Bến hàng: cần cẩu, container chồng, mặt nước đen
  ground(R.x0-300,R.y0-200,R.x1-R.x0+600,140,'#07141a');for(let k=0;k<22;k++){let x=R.x0-260+hash(k,7)*(R.x1-R.x0+520),y=R.y0-195+hash(k,3)*120;ground(x+((t*9+k*20)%30),y,22,1.2,k%2?'#d9c27a22':'#7ac2c222')}
  for(let k=0;k<6;k++){let x=R.x0-140+k*((R.x1-R.x0+280)/6),c=['#5a2a24','#2a4a5a','#5a5a2a','#3a2a4a'][k%4];for(let j=0;j<2+(k%2);j++)box3(x,R.y0-120,j*30,90,34,30,c,'#141414',c)}
  for(let k=0;k<2;k++){let x=R.x0+120+k*(R.x1-R.x0-300);box3(x,R.y0-230,0,10,10,210,'#8a6a2a','#5a4a1a','#a88a3a');box3(x-120,R.y0-232,200,200,8,8,'#8a6a2a','#5a4a1a','#a88a3a');let q=pr(x+60,R.y0-228,196);ctx.strokeStyle='#2a2a2a';ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(q[0],q[1]+70);ctx.stroke();let on=Math.sin(t*3+k)>0;light(q[0],q[1]-4,on?16:6,'#ff4a3a55')}
  return}
 if(th==='kenh'){ground(R.x0-300,R.y0-190,R.x1-R.x0+600,170,'#0b1c22');for(let k=0;k<26;k++){let x=R.x0-260+hash(k,5)*(R.x1-R.x0+520),y=R.y0-180+hash(k,9)*150;ground(x+((t*12+k*30)%40),y,26,1.5,k%3?'#ffb26a2a':'#74dccd2a')}for(let k=0;k<7;k++){let x=R.x0-200+k*190;box3(x,R.y0-330,0,120,110,90+hash(k,2)*120,'#141820','#0d1016','#1c212a');for(let j=0;j<5;j++)if(hash(k,j)>.5){let q=pr(x+20+j*18,R.y0-219,40+j*9);ctx.fillStyle='#e0a86a';ctx.fillRect(q[0],q[1],3,4)}}return}
 if(stage){for(let k=0;k<4;k++){box3(R.x0-60,R.y0-50-k*26,110+k*14,R.x1-R.x0+120,18,18,'#26302e','#1a2220','#3a4643')}for(let k=0;k<5;k++){let x=R.x0+60+k*(R.x1-R.x0-120)/4,q=pr(x,R.y0-20,175);light(q[0],q[1],38,'#ffb84a22');ctx.fillStyle='#ffd27a';ctx.fillRect(q[0]-3,q[1],6,3)}return}
 for(let k=0;k<9;k++){let x=R.x0-220+k*((R.x1-R.x0+440)/9),hh=110+hash(k,Q4.idx+3)*190;box3(x,R.y0-150-hash(k,1)*90,0,96+hash(k,4)*40,90,hh,'#151924','#0e1118','#1e2330');for(let j=0;j<7;j++)if(hash(k*7,j)>.62){let q=pr(x+12+(j%3)*26,R.y0-58-hash(k,1)*90,30+j*20);ctx.fillStyle=hash(j,k)>.5?'#e8b06a':'#7fd0c0';ctx.fillRect(q[0],q[1],3,4)}if(k%3===1){let q=pr(x+40,R.y0-60-hash(k,1)*90,hh-20);light(q[0],q[1],30,['#ff4a6a33','#6dffb033','#ffb84a33'][k%3])}}
}
function q4BackWall(t){if(globalThis.QClose99?.active||globalThis.Q90Canal?.backWall(t))return;let R=Q4.R,th=Q4.spec?.theme,W=R.x1-R.x0;
 if(th==='kenh'){for(let x=R.x0;x<R.x1;x+=40)box3(x,R.y0-4,0,4,4,26,'#7a7470','#4a4644','#8a8480');front(R.x0,R.y0,22,W,3,'#8a8480');front(R.x0,R.y0,12,W,2,'#6a6460');return}
 let H=stage?84:72,base=stage?'#33433d':'#4a4148';front(R.x0,R.y0,0,W,H,base,'#1a1c20');
 globalThis.Q802Quay?.rear(R,H);
 if(stage){for(let k=0;k<3;k++){let z=18+k*20;front(R.x0,R.y0+.5,z,W,9,'#5a6664');front(R.x0,R.y0+.8,z+7,W,1,'#9aa6a2')}for(let x=R.x0+60;x<R.x1;x+=140){front(x,R.y0+1,0,14,H,'#2a3430');label(x+7,R.y0+1,H-14,'B3-'+((x/140|0)%9+1),'#d8b13a',9);let q=pr(x+30,R.y0+1,12);if(Math.sin(t*2+x)>.85){ctx.fillStyle='#8ad0c0';ctx.fillRect(q[0],q[1],2,6)}}
  if(th==='xa'||th==='loc'){let cx=(R.x0+R.x1)/2,q=pr(cx,R.y0+1,40);ctx.fillStyle='#0a0f0e';ctx.beginPath();ctx.ellipse(q[0],q[1],46,38,0,0,7);ctx.fill();ctx.strokeStyle='#5a6a66';ctx.lineWidth=4;ctx.stroke();ctx.lineWidth=2;for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(q[0]+k*12,q[1]-34);ctx.lineTo(q[0]+k*12,q[1]+34);ctx.stroke()}light(q[0],q[1],56,th==='xa'?'#ff4a3a30':'#6dffb030');ground(cx-50,R.y0,100,60,th==='xa'?'#5a1a1a55':'#3a8a6a40')}
  return}
 for(let x=R.x0;x<R.x1;x+=110){let k=(x/110|0)+Q4.idx;front(x,R.y0+.5,0,4,H,'#3a3238');if(hash(k,1)>.35){front(x+20,R.y0+.6,34,30,22,'#1d222a','#8a7e70');front(x+22,R.y0+.8,36,26,18,hash(k,2)>.5?'#d9a46a':'#26394a');for(let a=0;a<=26;a+=6)front(x+22+a,R.y0+1,36,1,18,'#1a1a1e')}
  if(hash(k,3)>.55){front(x+60,R.y0+.7,10,22,28,['#c8b89a','#9a3a34','#3a6a8a','#d8c070'][k%4]);front(x+62,R.y0+.9,30,18,3,'#1a1a1a')}if(hash(k,4)>.7)box3(x+64,R.y0,50,26,10,14,'#9a9890','#6a6860','#b0aea6')}
 label(R.x0+W*.35,R.y0+1,24,'QUÁ TẢI','#c75049',16);label(R.x0+W*.72,R.y0+1,46,'444','#ed8b6b',22);
 for(let x=R.x0;x<R.x1;x+=180)q4Wire([x,R.y0,H+18],[x+180,R.y0,H+18],'#0e1014',10);
}
function q4RightWall(){if(globalThis.Q94Ward?.abutment())return;let R=Q4.R,H=stage?60:44,col=stage?'#2f3d38':'#463e46';side(R.x1,R.y0,0,EXIT.y-46-R.y0,H,col,'#16181c');side(R.x1,EXIT.y+46,0,R.y1-EXIT.y-46,H,col,'#16181c')}
// The quay, roadway and wet light paths are baked in projected coordinates.
// The camera only translates the result. Keep the random stream local to the surface.
let wetRoom444;
const wetQuay444=(()=>{
 let room, plate, left, top, gleams, material, vista81, surface81, surface90, density=1, pw, ph;
 function bake(R,scene){
  const dawn=scene===2,drain=scene===1;
  const W=R.x1-R.x0,H=R.y1-R.y0, X=IX*IZOOM,Y=IY*IZOOM;
  const w=Math.ceil(X*W+Y*H),h=Math.ceil((X*H+Y*W)*ID)+136;
  const ox=440,oy=Math.ceil(Y*W*ID)+136,c=document.createElement('canvas');
  // Render the static floor once at the output density. Keep the buffer
  // bounded and all projection, light and collision units in world space.
  pw=w+ox*2;ph=h+440;
  c.width=Math.ceil(pw*density);c.height=Math.ceil(ph*density);
  const g=c.getContext('2d');if(!g||g===ctx||typeof g.createLinearGradient!=='function'||!g.createLinearGradient(0,0,1,0)?.addColorStop)return;
  if(density!==1)g.scale(density,density);
  let seed=444+scene*122+W;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const rect=(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(x|0,y|0,a|0,b|0)};
  const spot=(x,y,rx,ry,col)=>{
   g.save();g.translate(x,y);g.scale(1,ry/rx);
   const grad=g.createRadialGradient(0,0,0,0,0,rx);
   grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00');
   rect(-rx,-rx,rx*2,rx*2,grad);g.restore()
  };
  // Reuse fine grain across the broad water and asphalt surfaces.
  function grain(water,x0,y0,width,height){
   const sw=239,sh=173,stamp=document.createElement('canvas');
   stamp.width=sw;stamp.height=sh;
   const pen=stamp.getContext('2d');
   for(let n=0;n<(water?225:850);n++){
    pen.fillStyle=water?(n%4?'#01072229':dawn?'#efb28442':'#7eebff32'):(n%3?'#05091835':'#eed6b624');
    pen.fillRect(rnd()*sw|0,rnd()*sh|0,1+(rnd()*(water?35:7)|0),1+n%2)
   }
   for(let y=0;y<height;y+=sh)for(let x=-sw+(y*73)%sw;x<width;x+=sw)g.drawImage(stamp,x+x0,y+y0)
  }
  function band(x,y,width,reach,ink,glint,opacity){
   spot(x,y+reach*.35,width*1.7,reach,ink+'43');
   for(let k=0;k<reach*(opacity<.3?.5:1.26);k++){
    const f=rnd(),d=(rnd()+rnd()+rnd()-1.5),a=width*(.1+rnd()*.41);
    g.globalAlpha=opacity*(1-f*.74)*(.1+rnd()*.77);
    rect(x+d*width*(.58+.54*f)-a/2,y+f*reach,a,1+rnd()*2,k%7?ink:glint)
   }
   g.globalAlpha=1
  }
  const at=(x,y)=>[ox+X*x+Y*y,oy+(X*y-Y*x)*ID];
  const path=(x,y,w,h)=>{
   g.beginPath();g.moveTo(...at(x,y));g.lineTo(...at(x+w,y));g.lineTo(...at(x+w,y+h));g.lineTo(...at(x,y+h));g.closePath();
  };
  // Reflected skyline. Vertical columns break into short wind-driven wavelets.
  const water=g.createLinearGradient(0,0,0,h+220);
  const colors=dawn?['#a46861','#5b3c50','#282039','#111626']:drain?['#18475a','#103044','#091b27','#04101b']:['#204059','#12253b','#091a2c','#070f20'];
  colors.forEach((col,j)=>water.addColorStop(j/3,col));rect(0,0,pw,ph,water);
  if(material)globalThis.Q73Quay.surface(g,material,'river',0,0,pw,ph);
  for(let j=0;j<23;j++){
   const x=j%2?rnd()*(ox+180):ox+w-210+rnd()*(ox+200);
   if(x>ox+230&&x<ox+w-220)continue;
   band(x,rnd()*h*.7,8+rnd()*39,90+rnd()*275,dawn?'#f59660':j%4?'#439bc4':'#ff6451',dawn?'#ffd07c':'#b6fff7',.23);
  }
  if(dawn)band(ox-35,oy-58,77,445,'#ff923c','#ffe296',.87);
  grain(true,0,0,pw,ph);
  // Let the far water meet the existing skyline without a diagonal cut.
  const fade=g.createLinearGradient(ox,oy-62,ox+12,oy+5);
  fade.addColorStop(0,'#00000000');fade.addColorStop(1,'#000000');
  g.globalCompositeOperation='destination-in';
  rect(0,0,pw,ph,fade);
  g.globalCompositeOperation='source-over';
  // Damp vertical concrete face directly beneath the deck.
  for(let j=0;j<2;j++){
   const [x,y]=at(0,j?H:0);
   g.save();g.translate(x,y);g.transform(j?X:Y,j?-Y*ID:X*ID,0,1,0,0);
   const len=j?W:H;
   rect(0,0,len,66,'#0b0f21');rect(0,0,len,36,j?'#302534':'#462c33');
   for(let i=0;i<len;i+=37){
    rect(i,1,35,33,j?'#42313a':'#624141');
    rect(i,26,35,2,'#97847755');
    for(let k=0;k<9;k++)rect(i+rnd()*31,12+rnd()*18,1+rnd()*6,4+rnd()*32,'#090d1f6c');
    rect(i,0,2,47,'#070c13');rect(i,0,36,11,'#030514a3');
   }
   rect(0,38,len,36,'#080e1c98');g.restore()
  }
  g.save();path(0,0,W,H);g.clip();
  g.save();g.translate(ox,oy);g.transform(X,-Y*ID,Y,X*ID,0,0);
  rect(0,0,W,H,dawn?'#443c4e':drain?'#132b3a':'#172838');
  const mid=H*.5,edge=128;
  for(let y=0;y<H;y+=32)for(let x=y%64?-32:0;x<W;x+=64){
   if(!drain&&Math.abs(y+16-mid)<edge)continue;
   rect(x,y,63,31,rnd()<.38?'#070d2147':'#967e782b');
   rect(x+1,y+1,61,1,'#ffe5aa34');
   rect(x+2,y+29,59,2,'#060d213d');
  }
  if(!drain){
   const road=g.createLinearGradient(0,mid-edge,0,mid+edge);
   const tones=dawn?['#392e40','#694e52','#503f4d','#393346','#231e32']:['#0b1526','#223247','#19283c','#23374c','#0a1528'];
   tones.forEach((tone,j)=>road.addColorStop(j/4,tone));rect(0,mid-edge,W,edge*2,road);
   if(material){
    const paint=globalThis.Q73Quay.surface;
    paint(g,material,'street',0,mid-edge,W,edge*2);
    paint(g,material,'stone',0,0,W,mid-edge);
    paint(g,material,'stone',0,mid+edge,W,H-mid-edge);
   }
   for(const sign of [-1,1]){
    const y=mid+edge*sign;
    rect(0,y-6,W,13,'#0810219f');
    for(let x=0;x<W;x+=41){
     rect(x,y-5,39,6,x%205<82?'#964a3c':'#716271');
     rect(x,y-5,38,1,dawn?'#d99963':'#8e9ba9');
     rect(x+1,y+2,36,1,'#060e1a');
    }
    for(let x=46;x<W-54;x+=246){
     rect(x,y+11,44,17,'#0b1322');
     for(let i=2;i<44;i+=4)rect(x+i,y+12,2,15,'#67707d');
    }
    for(let x=5;x<W;x+=77){
     rect(x,y-sign*24,46,3,'#efc38667');
     for(let j=0;j<6;j++)rect(x+34*rnd(),y-sign*24+rnd()*3,2+rnd()*8,1,'#1f2035ac')
    }
   }
  }
  if(drain&&material)globalThis.Q73Quay.surface(g,material,'stone',0,0,W,H);
  globalThis.Q90Block?.floor(g,W,H,Q4.spec?.theme);
  globalThis.Q88Street?.floor?.(g,W,H,Q4.spec?.theme);
  g.restore();
  for(let n=0;n<104;n++){
   const x=ox+rnd()*w,y=rnd()*h;
   spot(x,y,24+rnd()*120,10+rnd()*47,n%3?'#050c222f':dawn?'#ffa85e31':'#509bb82b')
  }
  for(let n=0;n<58;n++){
   const x=ox+rnd()*w,y=rnd()*h,r=17+rnd()*84,N=5+rnd()*21;
   for(let j=0;j<N;j++){
    const a=Math.sin(j*3.14/N)*r*(.4+rnd()*.6);
    rect(x-a*.5+rnd()*10,y+j,a,1,j%7?'#07102055':dawn?'#ffc48145':'#87cad952')
   }
  }
  grain(false,ox,0,w,h);
  if(dawn){
   spot(ox+124,oy+62,367,203,'#f0834240');
   band(ox+132,oy-28,88,273,'#ff9740','#ffe69a',.47);
   band(ox+308,oy-56,40,225,'#ff8636','#ffc278',.32)
  }else{
   for(let x=70;x<W;x+=243){
    const [a,b]=at(x,24);
    band(a,b,drain?45:32,190+rnd()*92,drain?'#4eb4df':x%2?'#f54f47':'#329eae','#bee6e9',.35)
   }
  }
  if(dawn){
   // Low sun casts the actual back rail and lamps across the wet slabs.
   g.save();g.translate(ox,oy);g.transform(X,-Y*ID,Y,X*ID,0,0);
   const shadow=(x,y,dx,dy,width,color)=>{
    g.strokeStyle=color;g.lineWidth=width;g.beginPath();
    g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.stroke()
   };
   for(let x=0;x<W;x+=54)shadow(x+3,1,42,69,5,'#13112565');
   for(const y of [39,62])rect(24,y,W,4,'#15172858');
   for(const b of buildings){
    if(b.kind!=='lamp'&&b.kind!=='demLight')continue;
    const x=b.x-R.x0,y=b.y-R.y0;
    shadow(x,y,98,177,6,'#14132471');
    shadow(x+98,y+177,32,0,6,'#14132471')
   }
   g.restore()
  }
  gleams=dawn?[[ox-35,oy,'#ffe18f'],[ox+125,oy,'#ffd677']]:[];
  for(const b of buildings){
   const lamp=b.kind==='lamp'||b.kind==='demLight',x=b.x-R.x0,y=b.y+b.d-R.y0;
   if(!lamp&&b.solid===false)continue;
   const [a,v]=at(x+(lamp?(b.kind==='lamp'?21:35):b.w*.5),y);
   if(!lamp){
    if(dawn&&b.w>12){
     const len=Math.min(85,b.h*.65);
     g.fillStyle='#15132973';g.beginPath();g.moveTo(a-b.w*.47,v+3);g.lineTo(a+b.w*.38,v-b.d*.5);
     g.lineTo(a+b.w*.37+len,v+len*.57);g.lineTo(a-b.w*.43+len,v+len*.89);g.fill()
    }
    spot(a,v-3,b.w*.86,b.d*.49,'#030614bd');
    spot(a,v,b.w*.67,12,'#030514da');
    if(!(b.shop||b.kind==='house'||b.sgId==='nha-pho'))continue
   }
   const ink=drain?'#4bd0f7':lamp?'#ffae51':b.seed%2?'#ff5536':'#48ccd2';
   band(a,v, lamp?25:36,lamp?170:116,ink,'#fff1b4',.63);
   gleams.push([a,v,ink])
  }
  g.restore();left=ox;top=oy;
  globalThis.Q802Quay?.bake(g,R,scene,at,gleams);
  globalThis.Q81Scenery?.bake(g,R,Q4.spec?.theme,at);
  globalThis.Q90Block?.ink(g,R,at);
  globalThis.Q94Ward?.floor(g,R,at);
  return c
 }
 return function(R,t){
  if(typeof document==='undefined'||!document.createElement)return false;
  const scene=globalThis.Q4Street?.scene?.()??(stage?1:0);
  const atlas=globalThis.Q73Quay?.material();
  const pic81=globalThis.Q81Scenery?.vista(Q4.spec?.theme);
  const floor81=globalThis.Q88Street?.tile(Q4.spec?.theme)??globalThis.Q81Materials?.tile(Q4.spec?.theme,2);
  const pic90=globalThis.Q90Block?.art();
  const output=ctx.canvas?.width/VW||1;
  const scale=output>=1.45?1.5:output>=1.18?1.25:1;
  if(surface90!==pic90||room!==R||material!==atlas||pic81!==vista81||floor81!==surface81||density!==scale){
   surface90=pic90;surface81=floor81;room=R;material=atlas;vista81=pic81;density=scale;plate=bake(R,scene);
  }
  wetRoom444=plate?R:null;
  if(!plate)return false;
  const p=pr(R.x0,R.y0),x=Math.round(p[0]-left),y=Math.round(p[1]-top);
  ctx.save();
  if(density>1)ctx.imageSmoothingEnabled=true;
  // On tall phones extend the last dark water band to the safe-area edge.
  if(y+ph<VH){
   const gap=VH-y-ph;
   ctx.drawImage(plate,0,(ph-152)*density,pw*density,152*density,x,y+ph,pw,gap)
  }
  const sx=Math.max(0,-x),sy=Math.max(0,-y),w=Math.min(VW-x,pw)-sx,h=Math.min(VH-y,ph)-sy;
  if(w>0&&h>0)ctx.drawImage(plate,sx*density,sy*density,w*density,h*density,x+sx,y+sy,w,h);
  if(!globalThis.Q4J?.state?.reduce)for(const [a,v,ink] of gleams){
   if(x+a<0||x+a>VW||y+v>VH||y+v< -116)continue;
   ctx.fillStyle=ink;
   for(let i=0;i<11;i++){
    const pulse=Math.sin(i*11.7+t*(2+i%4));
    ctx.globalAlpha=.24+.23*pulse;
    ctx.fillRect(Math.round(x+a+13*Math.sin(i*13)+3*pulse),Math.round(y+v+i*11),4+i%5,1)
   }
  }
  ctx.restore();return true
 }
})();
drawGround=function(t){
 let R=Q4.R,th=Q4_THEMES[Q4.spec?.theme||'hem'],tiles=th.tiles,id=Q4.spec?.theme;
 if(!globalThis.QClose99?.ground(t)){
 // Clip sky and far-bank lighting below the opaque part of the pre-baked
 // river. Never clip during a room transition or beyond either plate edge.
 const [left,water]=pr(R.x0,R.y0);
 const clip=wetRoom444===R&&left<435&&left+(R.x1-R.x0)*IX*IZOOM+435>VW;
 if(clip){
  ctx.save();ctx.beginPath();
  ctx.rect(0,0,VW,Math.max(0,Math.ceil(water+Math.max(0,left)*.18+14)));ctx.clip()
 }
 if(!globalThis.Q4Street?.horizon(t)){
 ctx.fillStyle=stage?'#040908':'#06080f';ctx.fillRect(0,0,VW,VH);let bg=stage?'sewer':'city';if(loaded(bg)){ctx.globalAlpha=.16;ctx.drawImage(assets[bg],0,0,VW,VH);ctx.globalAlpha=1}
 q4Backdrop(t)}
 if(clip)ctx.restore();
 ground(R.x0-12,R.y0,R.x1-R.x0+24,R.y1-R.y0+10,stage?'#16201e':'#1c1f26','#4a4f4a');
 globalThis.Q802Quay?.begin();
 const wet=wetQuay444(R,t);
 if(wet)globalThis.Q95Ben?.strike();
 globalThis.Q81Scenery?.backdrop(t);
 if(!wet&&!globalThis.Q4Street?.street(t))for(let x=R.x0;x<R.x1;x+=44)for(let y=R.y0;y<R.y1;y+=44){if(!inView(x+22,y+22,60))continue;let v=hash(x,y),w=Math.min(44,R.x1-x),d=Math.min(44,R.y1-y);
  ground(x,y,w,d,tiles[Math.floor(v*4)],id==='san'?'#2a1a14':id==='bom'?'#151a1c':'#20262c80');
  if(id==='bom'){for(let a=6;a<w;a+=8)ground(x+a,y+2,1.5,d-4,'#1a2022')}else if(id==='san'){if(v>.85)ground(x+6,y+6,32,32,'#6a4a3e')}
  else{if(v>.8){ground(x+7,y+7,20,9,stage?'#508b803d':'#b66b543b');ground(x+9,y+8,13,1,'#c9c6a64b')}if(v<.12)ground(x+5,y+16,32,2,'#71817d50')}
  for(let j=0;j<2;j++){let u=hash(x+j,y+7),v2=hash(y+j,x+2);ground(x+u*37,y+v2*37,3+u*5,1,stage?'#77938b36':'#ba9b8539')}}
 let W=R.x1-R.x0,Hh=R.y1-R.y0,mid=(R.y0+R.y1)/2;
 if(id==='bat'||id==='kho'||id==='cho'){for(let x=R.x0+44;x<R.x1-30;x+=90)for(const y of [mid-110,mid+120])if(inView(x,y,65)&&clearAt(x,y,5)){ground(x,y,30,3,'#bc986a65');ground(x+31,y,6,3,'#302b22');if(hash(x,y)>.66){ground(x+17,y+22,16,10,'#a2967c73');ground(x+19,y+24,13,1,'#52463c')}}}
 if(id==='kho'){for(let k=0;k<10;k++){let x=R.x0+hash(k,21)*W,y=R.y0+hash(k,23)*Hh;ground(x,y,30,18,'#4a3a2a55','#2a2018')}}
 if(id==='ray'||id==='cont'||id==='lanh'){for(const y of [mid-120,mid+130])for(let x=R.x0+8;x<R.x1-35;x+=50)if(inView(x,y,75)){ground(x,y-14,7,46,'#514c45');ground(x,y-8,39,4,'#a4977c');ground(x,y+21,39,4,'#817c69')}
  for(const y of [R.y0+40,R.y1-40])for(let x=R.x0+35;x<R.x1-35;x+=85)if(clearAt(x,y,6))ground(x,y,33,4,'#c4ac686d');if(id==='lanh'){for(let k=0;k<12;k++){let x=R.x0+hash(k,31)*W,y=R.y0+hash(k,37)*Hh;ground(x-16,y-8,32,16,'#9ad0e022')}}}
 if(id==='cho'){for(let k=0;k<7;k++)ground(R.x0+W*.45+k*18,mid-60,10,120,'#d8d0c055');for(let k=0;k<30;k++){let x=R.x0+hash(k,2)*W,y=R.y0+hash(k,8)*Hh;ground(x,y,4,2,['#7a9a3a66','#c8b89a55','#9a3a3466'][k%3])}}
 if(id==='xe'){for(let x=R.x0+40;x<R.x1-40;x+=56){ground(x,R.y0+20,2,90,'#d8b13a88');ground(x,R.y1-110,2,90,'#d8b13a88')}for(let k=0;k<8;k++)ground(R.x0+hash(k,4)*W,R.y0+hash(k,6)*Hh,26,12,'#05060744')}
 if(id==='hem'||id==='kenh'){let q=[R.x0+W*.5,mid+40];ground(q[0]-14,q[1]-10,28,20,'#1a1c20','#5a5650');ground(q[0]-10,q[1]-6,20,1,'#5a5650');ground(q[0]-10,q[1]+2,20,1,'#5a5650')}
 if(id==='ong'){ground(R.x0,mid-18,W,36,'#0f2a2a','#3a5a54');for(let k=0;k<16;k++)ground(R.x0+((t*40+k*W/16)%W),mid-12+hash(k,3)*24,22,1.5,'#8ad0c055')}
 if(id==='loc'||id==='xa'){for(let k=0;k<14;k++){let x=R.x0+60+hash(k,11)*(W-120),y=R.y0+60+hash(k,13)*(Hh-120);ground(x-20,y-10,40,20,id==='xa'?'#5a1a2244':'#2a8a6a33');if(id==='xa')ground(x-30,y,60,1.5,'#9a2a3a66')}}
 if(!wet)for(let k=0;k<18;k++){let x=R.x0+40+hash(k,3)*(W-80),y=R.y0+40+hash(k,7)*(Hh-80);if(clearAt(x,y,8)&&inView(x,y,50)){ground(x-18,y-9,36,18,stage?'#174d494f':'#283e584f','#96969828');ground(x-10,y-3,12,2,k%2?'#ffa16245':'#74dccd4f')}}
 for(let b of buildings)if(!b.cover&&b.solid!==false)ground(b.x-8,b.y-6,b.w+16,b.d+16,'#05060730');
 globalThis.Q90Canal?.bank(t);
 globalThis.Q73Quay?.shore(t);
 globalThis.Q94Ward?.street();
 globalThis.Q67Street?.deck(t);
 globalThis.Q81Weather?.paint();
 }
 globalThis.Q59FX?.floorImpact?.();
 if(!globalThis.Q4Street?.rail())q4BackWall(t);
 q4RightWall();
 // Báo hiệu: dị thể sắp xuất hiện, hướng bắn, hướng vồ
 for(const s of Q4.spawns){
  if(!inView(s.x,s.y,50))continue;
  const [x,y]=pr(s.x,s.y),k=1-s.t/s.max,r=1.4-k*.6;
  // A shrinking ring plus four inward ticks is legible over both sunrise and B3.
  ctx.save();ctx.beginPath();ctx.ellipse(x,y,26*r,12*r,0,0,7);
  for(const sign of [-1,1]){
   ctx.moveTo(x+sign*(26*r+6),y);ctx.lineTo(x+sign*(26*r-4),y);
   ctx.moveTo(x,y+sign*(12*r+4));ctx.lineTo(x,y+sign*(12*r-3));
  }
  ctx.strokeStyle='#260c1dcc';ctx.lineWidth=4;ctx.stroke();
  ctx.strokeStyle=k>.7?'#ffe4a4':'#ff785c';ctx.lineWidth=2;ctx.stroke();
  light(x,y-6,30,'rgba(255,60,90,'+(.25*k)+')');ctx.restore();
 }
 for(const e of enemies){
  if(e.dead||e.frozen>0||!inView(e.x,e.y,400))continue;
  if(e.qWarn){
   const w=e.qWarn,k=1-w.left/.65,col=Q444Next.variants[e.qKind].tone;
   if(w.ranged){
    const a=Math.atan2(w.y-e.y,w.x-e.x);
    for(const offset of e.qKind==='loc'?[-.15,.15]:[0])Q76Danger.ray(e.x,e.y,a+offset,170*1.4,col,k);
   }else Q76Danger.disc(e.x,e.y,e.qKind==='meo'||e.qKind==='bo'?87:105,col,k);
  }
  if(!e.ai)continue;
  if(e.type==='spit'&&e.st==='aim'){
   const a=e.aimA,x=e.x+Math.cos(a)*14,y=e.y+Math.sin(a)*14;
   const k=1-e.t/.7,L=Math.min(370,Math.max(95,dist(e,player)+32));
   for(const o of [-.24,0,.24])Q76Danger.ray(x,y,a+o,L,'#b6f25a',k,o!==0);
  }else if(e.type==='pounce'&&e.st==='crouch'){
   Q76Danger.ray(e.x,e.y,e.la,440*Math.min(1.15,ldDifficulty()+.1)*.36,'#ff765e',1-e.t/.6);
  }else if(e.type==='bat'&&e.st==='warn'){
   const a=e.c80?.dive??Math.atan2(player.y-e.y,player.x-e.x);
   Q76Danger.ray(e.x,e.y,a,360*Math.min(1.2,ldDifficulty()+.1)*.55,'#ff765e',1-e.t/.5);
  }
 }
};
drawGate25=function(t){let R=Q4.R,final=q4Final(),ready=ldReady(),col=ready?'#b0f69b':'#f97768',q=pr(EXIT.x,EXIT.y);
 ground(EXIT.x-34,EXIT.y-26,68,52,'#202c2d',col);ctx.strokeStyle=col;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(q[0],q[1],33,17,0,0,7);ctx.stroke();light(q[0],q[1]-6,47,ready?'#94fd9c44':'#ff554433');
 if(!final&&Q4.spec?.down){let m=pr(EXIT.x,EXIT.y,1);ctx.fillStyle='#050707';ctx.beginPath();ctx.ellipse(m[0],m[1],20,10,0,0,7);ctx.fill();ctx.strokeStyle='#6a6e6a';ctx.lineWidth=2;ctx.stroke()}
 for(let s of [-1,1])box3(R.x1-6,EXIT.y+s*46-(s<0?8:0),0,12,8,70,'#5a5258','#3a343c','#6e666c');
 box3(R.x1-6,EXIT.y-54,62,12,108,10,'#3a3e44','#262a2e','#4a4e54');
 if(!ready)for(let k=-3;k<=3;k++)box3(R.x1-2,EXIT.y+k*12-1,0,2,2,60,'#8a3a34','#5a2420','#aa4a42');
 else for(let k=0;k<3;k++){let ph=(t*1.6+k/3)%1,a=pr(EXIT.x-20+ph*30,EXIT.y,4);ctx.fillStyle='rgba(176,246,155,'+(1-ph)+')';ctx.font='bold 16px QPunk, sans-serif';ctx.fillText('›',a[0],a[1])}
 let txt=final?(ready?'CỔNG THOÁT · MỞ':'CỔNG THOÁT'):(Q4.spec.down?(ready?'XUỐNG CỐNG B3 · MỞ':'NẮP CỐNG B3'):(ready?'ẢI '+(Q4.idx+2)+' · MỞ':'CỬA ẢI · KHÓA'));label(R.x1-4,EXIT.y,76,txt,col,12)};

// ---------- Dị thể ở độ cao thật của từng loài ----------
function q4Blit(key,x,y,h,face,alpha){
 const [type,state]=key.split(':'),tilt=state==='crouch'?.14:state==='leap'?-.12:
  type==='bat'?(state==='1'?.12:-.08):type==='spit'&&state==='1'?-.13:0;
 globalThis.Q67Art.paint(type,x,y,h,face,alpha,tilt);
 return true;
}
const q4OldMob=mob25;
mob25=function(e,t){if(!e.ai)return q4OldMob(e,t);const size=globalThis.Q59Size,z=e.z||0,q=pr(e.x,e.y,z);
 const H=size?.height(e)??(e.type==='bat'?36:e.type==='spit'?40:46)*(e.mutated?1.3:1);shadow3(e.x,e.y,H*.4);
 let key=e.type==='spit'?'spit:'+(e.st==='aim'?1:0):e.type==='bat'?'bat:'+(Math.floor(t*(e.st==='dive'?18:11)+e.phase)%2):'pounce:'+(e.st==='crouch'?'crouch':e.st==='leap'?'leap':'run'+(1+Math.floor(t*9+e.phase)%2));
 let sx=e.type==='bat'&&e.st==='warn'?Math.sin(t*60)*2:0;if(e.sg)sprite('crawler',q[0]+sx,q[1],H,e.dir,e.hit>0?.6:1);else q4Blit(key,q[0]+sx,q[1],H,e.dir,e.hit>0?.6:1);
 if(e.type==='spit'&&e.st==='aim'){let g=pr(e.x+Math.cos(e.aimA)*14,e.y+Math.sin(e.aimA)*14,20);light(g[0],g[1],16+Math.sin(t*30)*4,'#b6f25a88')}
 if(e.type==='bat'&&e.st==='warn')label(e.x,e.y,z+(size?.z(H)??H/IZOOM+10),'!','#ff5a5a',16);if(e.type==='pounce'&&e.st==='rest')label(e.x,e.y,z+(size?.z(H)??H/IZOOM+6),'…','#c8c8c8',12);
 if(e.frozen>0){light(q[0],q[1]-H*.5,27,'#c0edff88');ctx.strokeStyle='#d5f4ff';ctx.strokeRect(q[0]-H*.45,q[1]-H,H*.9,H)}if(e.marked>0)label(e.x,e.y,z+(size?.z(H,e.st==='rest'||e.st==='warn'?33:17)??H+8),'⌖','#83fddd');
 if(size)return size.bar(e,q,H);
 ctx.fillStyle='#1c141a';ctx.fillRect(q[0]-18,q[1]-H-7,36,4);ctx.fillStyle=e.hp>0?'#d6736e':'#222';ctx.fillRect(q[0]-18,q[1]-H-7,36*clamp(e.hp/e.max,0,1),3)};

// ---------- Trí khôn dị thể mới (gọi từ vòng lặp quái trong district25) ----------
function q4Clamp(e){let R=Q4.R;e.x=Math.max(R.x0+16,Math.min(R.x1-16,e.x));e.y=Math.max(R.y0+16,Math.min(R.y1-16,e.y))}
function q4AI(e,p,dt){let diff=ldDifficulty(),d=dist(e,p),ex=(p.x-e.x)/(d||1),ey=(p.y-e.y)/(d||1);e.cool=Math.max(0,(e.cool||0)-dt);
 if(e.stun){if(e.type==='bat')e.z=Math.max(14,e.z-dt*40);return true}
 e.dir=IX*ex+IY*ey<0?-1:1;
 if(e.type==='spit'){
  if(e.st==='aim'){e.t-=dt;if(e.t>.2)e.aimA=Math.atan2(ey,ex);if(e.t<=0){let a=e.aimA;for(let o of [-.24,0,.24])projectiles.push({x:e.x+Math.cos(a)*14,y:e.y+Math.sin(a)*14,z:20,vx:Math.cos(a+o)*185,vy:Math.sin(a+o)*185,life:2,enemy:true,dmg:10,color:'#b6f25a'});e.st='move';e.cool=2+q4R()*1.2;sound(320,.09,'square',.03)}return true}
  if(d>440)return true;let see=visible(e,p),mx,my;if(!see||d>260){mx=ex;my=ey}else if(d<165){mx=-ex;my=-ey}else{mx=-ey*e.spin;my=ex*e.spin}
  let bx=e.x,by=e.y;moveO(e,mx*dt*70*diff,my*dt*70*diff,15);if(Math.abs(bx-e.x)+Math.abs(by-e.y)<.01)e.spin*=-1;
  if(see&&d<340&&!e.cool){e.st='aim';e.t=.7;e.aimA=Math.atan2(ey,ex)}return true}
 if(e.type==='bat'){
  if(e.st==='dive'){e.t-=dt;
   if(e.c80&&!clearAt(e.x+e.vx*dt,e.y+e.vy*dt,16)){Q80Combat.land(e);return true}
   e.x+=e.vx*dt;e.y+=e.vy*dt;e.z=Math.max(10,e.z-dt*150);q4Clamp(e);if(!e.hitDone&&(!e.c80||e.z<=36)&&dist(e,p)<28&&p.z<40&&Q76Danger.open(e,p)){e.hitDone=true;hurt(12)}if(e.t<=0){if(e.c80)Q80Combat.land(e);else{e.st='move';e.cool=2.3+q4R()*1.5}}return true}
  if(e.st==='warn'){e.t-=dt;e.z=Math.min(60,e.z+dt*30);if(e.t<=0){let s=360*Math.min(1.2,diff+.1);e.st='dive';e.t=.55;e.hitDone=false;const a=e.c80?.dive;e.vx=(a==null?ex:Math.cos(a))*s;e.vy=(a==null?ey:Math.sin(a))*s}return true}
  e.z+=(46-e.z)*Math.min(1,dt*3);if(d>480)return true;e.ang+=dt*1.25*e.spin;let tx=p.x+Math.cos(e.ang)*150,ty=p.y+Math.sin(e.ang)*110,dx=tx-e.x,dy=ty-e.y,dd=Math.hypot(dx,dy)||1,sp=Math.min(dd*3,150*diff);if(e.c80){
   if(!Q76Danger.open(e,p))return true;
   moveO(e,dx/dd*sp*dt,dy/dd*sp*dt,16);
  }else{e.x+=dx/dd*sp*dt;e.y+=dy/dd*sp*dt}q4Clamp(e);
  if(!e.cool&&d<280){if(e.c80)e.c80.dive=Math.atan2(p.y-e.y,p.x-e.x);e.st='warn';e.t=.5;sound(900,.07,'square',.02)}return true}
 if(e.type==='pounce'){
  if(e.st==='crouch'){e.t-=dt;if(e.t>.18)e.la=Math.atan2(ey,ex);if(e.t<=0){e.st='leap';e.t=.36;e.hitDone=false;sound(150,.12,'sawtooth',.04)}return true}
  if(e.st==='leap'){e.t-=dt;let sp=440*Math.min(1.15,diff+.1),bx=e.x,by=e.y;moveO(e,Math.cos(e.la)*sp*dt,Math.sin(e.la)*sp*dt,15);e.z=Math.sin(Math.max(0,e.t)/.36*Math.PI)*24;if(!e.hitDone&&dist(e,p)<32&&p.z<40&&Q76Danger.open(e,p)){e.hitDone=true;hurt(18);shake=.2}if(e.t<=0||Math.abs(bx-e.x)+Math.abs(by-e.y)<.01){e.st='rest';e.t=.85;e.z=0}return true}
  if(e.st==='rest'){e.t-=dt;if(e.t<=0){e.st='move';e.cool=.9}return true}
  if(d>460)return true;if(d>34)moveO(e,ex*dt*105*diff,ey*dt*105*diff,15);
  if(!e.cool&&d<190&&d>60&&visible(e,p)){e.st='crouch';e.t=.6;e.la=Math.atan2(ey,ex)}else if(d<=36&&!e.atk&&Q76Danger.open(e,p)){e.atk=1.1;hurt(10)}return true}
 return false}

// ---------- Bản đồ nhỏ & lớp phủ chuyển ải ----------
drawMinimap=function(){let R=Q4.R,w=150,h=96,RW=R.x1-R.x0,RH=R.y1-R.y0,s=Math.min((w-8)/RW,(h-14)/RH),ox=(w-RW*s)/2,oy=12+(h-12-RH*s)/2;const X=x=>ox+(x-R.x0)*s,Y=y=>oy+(y-R.y0)*s;
 mini.fillStyle='#0a1014';mini.fillRect(0,0,w,h);mini.fillStyle=stage?'#16302c':'#1d222c';mini.fillRect(X(R.x0),Y(R.y0),RW*s,RH*s);mini.strokeStyle='#5a5650';mini.strokeRect(X(R.x0),Y(R.y0),RW*s,RH*s);
 for(let b of buildings)if(b.solid!==false){mini.fillStyle=b.cover?'#3a3c40':'#655b51';mini.fillRect(X(b.x),Y(b.y),b.w*s,b.d*s)}
 const pt=(o,c,r=3)=>{mini.fillStyle=c;mini.fillRect(X(o.x)-r/2,Y(o.y)-r/2,r,r)};for(let e of enemies)if(!e.dead)pt(e,'#e96669');for(let sp of Q4.spawns)pt(sp,'#ff9aa6',2);for(let c of crystals)if(!c.got)pt(c,'#d5e886');for(let sp of specimens)if(!sp.got)pt(sp,'#8fd3ff');for(let l of ldLocations)pt(l,'#b8f0da');if(boss&&!boss.dead)pt(boss,'#ff535f',6);if(ldRival&&ldRival.state==='pending')pt(ldRival,'#ffca7a',4);pt(EXIT,ldReady()?'#aafb91':'#e79477',5);pt(player,'#fff0b4',5);
 if(Q4.plan){let n=Q4.plan.length;for(let k=0;k<n;k++){mini.fillStyle=k<Q4.idx?'#6a8a5a':k===Q4.idx?'#e8d9a0':'#3a3c40';mini.fillRect(w/2-n*9+k*18+2,3,14,5)}}};
const q4OldDraw=draw;
draw=function(t){q4OldDraw(t);if(Q4.fade>0&&mode==='play'){ctx.fillStyle='rgba(4,5,9,'+Math.min(1,Q4.fade)+')';ctx.fillRect(0,0,VW,VH)}};

// ---------- Alpha 5 · công trình Chợ Đêm & Bến Hàng (khối hình từ q444-frontier của ChatGPT) ----------
function q4MarketBox(b,t){let {x,y,w,d,h,k}=b,Y=y+d;
 const cols=[['#664b44','#473b39','#8b6860'],['#6d6550','#463e37','#99906a'],['#4b655e','#30483f','#779081'],['#57535b','#3a3945','#7b7681']][k%4];
 box3(x,y,0,w,d,h,cols[0],cols[1],cols[2]);
 if(b.kind==='stall'){
  for(let xx=x+3;xx<x+w-5;xx+=28){const wid=Math.min(20,x+w-xx);roof(xx,y+3,h+1,wid,d-6,k%2?'#c5ba9a77':'#d9b18c66');front(xx,Y+1,h-17,wid,16,k%2?'#c0ae8b':'#9c6659')}
  front(x+8,Y+2,4,w-16,h-26,'#1d2529','#5f534c');for(let zz=7;zz<h-27;zz+=7)front(x+10,Y+3,zz,w-20,2,'#817b6c70');
  for(let a=0;a<3;a++){let xx=x+17+a*42;if(xx+28<x+w){box3(xx,Y+10,0,30,23,16,'#775c46','#4b4034','#8f774e');for(let j=0;j<4;j++)roof(xx+3+j*6,Y+12,16.5,4,17,['#778658','#ad8758','#926954'][a])}}
  box3(x+6,Y+2,0,6,6,h,'#827962','#4d453b','#9b927b');box3(x+w-12,Y+2,0,6,6,h,'#827962','#4d453b','#9b927b');
 }else{
  for(let xx=x+12;xx<x+w-20;xx+=38){front(xx,Y+2,h-54,25,30,'#19232a','#a38b7660');front(xx+4,Y+3,h-50,17,22,'#a9a17a74')}
  front(x+20,Y+2,0,w-40,100,'#303137','#6e5d52');for(let z=6;z<99;z+=5)front(x+22,Y+3,z,w-44,1,'#a09c7e60');
 }
 for(let j=0;j<16;j++){let xx=x+9+hash(k,j)*(w-18),yy=y+7+hash(j,k+8)*(d-14);roof(xx,yy,h+1.1,4+hash(j,k)*10,2,'#e2c9a124')}
 const c=pr(x+w/2,Y+4,h-31);light(c[0],c[1],49,'#f7b97832');
 const sign=b.sign||b.name,col='#ecd0a0';front(x+w*.18,Y+4,h-22,w*.64,17,'#171e23',col+'99');label(x+w/2,Y+5,h-17,sign,col,Math.min(11,w/sign.length*1.35))}
function q4PortBox(b,t){let {x,y,w,d,h,k}=b,Y=y+d;
 const cols=[['#596866','#374a4b','#748884'],['#80564c','#4d383b','#a17767'],['#60685c','#3a4544','#848b78'],['#555c67','#363d49','#78838a']][k%4];
 box3(x,y,0,w,d,h,cols[0],cols[1],cols[2]);
 if(b.kind==='container'){
  for(let xx=x+8;xx<x+w-8;xx+=13){front(xx,Y+.5,5,3,h-12,'#262f356f');front(xx+3,Y+1,5,2,h-12,'#ddd1ab45');roof(xx,y+4,h+.2,2,d-8,'#222f3580')}
  front(x+4,Y+1,3,w-8,5,'#292e33');front(x+4,Y+1,h-7,w-8,4,'#bdad9370');
  for(let a=0;a<4;a++){let xx=x+10+a*(w-20)/4;front(xx,Y+2,7,3,h-17,'#24272b');front(xx-3,Y+3,h*.47,10,4,'#dac8a9')}
  for(let j=0;j<16;j++){let xx=x+hash(k,j)*(w-9),zz=7+hash(j,k+17)*(h-18);front(xx,Y+3,zz,5,2,'#bb71534e')}
 }else{
  for(let xx=x+15;xx<x+w-30;xx+=60){front(xx,Y+1,6,47,Math.min(115,h-13),'#17272d','#9e9d8750');for(let zz=8;zz<115&&zz<h-13;zz+=6)front(xx+2,Y+2,zz,43,2,'#60706d')}
  for(let yy=y+10;yy<Y-5;yy+=18)roof(x+5,yy,h+.1,w-10,2,'#bbc1ab55');
  for(let xx=x+8;xx<x+w-4;xx+=56)front(xx,Y+2,h-11,32,6,'#bbaf7866');
  box3(x+w-48,y+18,h,26,36,26,'#607271','#2f464c','#a5b0a4');
 }
 for(let j=0;j<20;j++){let xx=x+5+hash(k+23,j)*(w-14),yy=y+7+hash(j,k)*(d-14);roof(xx,yy,h+.3,6+hash(j,k+5)*8,2,'#c9ad8050')}
 const c=pr(x+12,Y+3,h-13);light(c[0],c[1],38,'#d4cd8f35');
 const sign=b.sign||b.name,col='#c4cfb0';front(x+w*.18,Y+4,h-22,w*.64,17,'#171e23',col+'99');label(x+w/2,Y+5,h-17,sign,col,Math.min(11,w/sign.length*1.35))}
Q4_DRAW.stall=q4MarketBox;Q4_DRAW.hall=q4MarketBox;Q4_DRAW.warehouse=q4PortBox;Q4_DRAW.container=q4PortBox;

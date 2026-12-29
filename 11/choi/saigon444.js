// QUẬN 444 — Alpha 5.4 "RỈ SÉT DỊ THỂ": gắn gói asset R1 của ChatGPT (17/12/2026) vào game thật.
// · 2 bản đồ mới làm ẢI trong hệ Qua ải: HẺM KHÓI 444 và BÃI XE VÔ CHỦ (bố cục, vật cản, cổng vào/ra lấy từ JSON của gói).
//   Mỗi hợp đồng thường (không phải nhiệm vụ nhạc / băng cốt truyện) có 35% cơ hội 1 ải ngoài phố được thay bằng 1 trong 2 map
//   (đề xuất, chờ Duy duyệt). Thử ngay: thêm ?map=hemkhoi hoặc ?map=baixe vào link.
// · 12 công trình/đạo cụ vẽ bằng ảnh riêng (quán cơm tấm, xe bánh mì, quán ốc, sửa xe, nhà phố…). Quán cơm, radio, sửa xe dùng được như cửa hàng cũ.
// · 9 dị thể mới hiện trong 2 map này, mượn AI có báo trước sẵn có (jammer / pounce / sniper / tank của q444-frontier) — KHÔNG đặt chỉ số mới.
//   Dị thể chỉ xuất hiện khi hạng hợp đồng ≥ hạng ghi trong gói. "Ông Thần Bếp Than" (S) chưa dùng: trùm S cần chiêu riêng, chờ Duy duyệt.
// · 12 NPC/nhà thám hiểm đứng trong map (idle + tên khi lại gần). Chưa có hội thoại/AI riêng: vai trò trong gói là gợi ý, chờ Duy chốt.
// · Hồ sơ quét dị thể mới lưu riêng 'qt444-saigon-v1'; không tặng nhầm thẻ của dị thể cũ. Save chính qt444-living-v1 không đổi.
// Nạp SAU saigon444-data.js, cuối cùng.
(function(){
'use strict';
const G=globalThis,PK=G.Q444_SAIGON_PACK;if(!PK||typeof q4Layout!=='function')return;
const KEY='qt444-saigon-v1',CHANCE=.35;
const AI2TYPE={jammer:'nhieu',pounce:'vo',sniper:'kim',tank:'mai'};
const OLDNAMES=new Set(['KIM TUYẾN','VỒ MÁI TÔN','MAI SẮT','SỨA NHIỄU']);
const RANKS=['F','E','D','C','B','A','S'];
const MAPS={};for(const m of PK.maps)MAPS[m.id]=m;
const ALIAS={hemkhoi:'hem-khoi-444','hem-khoi':'hem-khoi-444','hem-khoi-444':'hem-khoi-444',baixe:'bai-xe-vo-chu','bai-xe':'bai-xe-vo-chu','bai-xe-vo-chu':'bai-xe-vo-chu'};
const MON={},ACT={},PROP={};for(const m of PK.monsters)MON[m.id]=m;for(const a of PK.actors)ACT[a.id]=a;for(const p of PK.props)PROP[p.id]=p;
const USABLE=PK.monsters.filter(m=>m.rank!=='S'&&AI2TYPE[m.aiArchetype]);
let S={v:1,seen:{}};try{const d=JSON.parse(Q98Save.local.getItem(KEY)||'null');if(d&&d.seen&&typeof d.seen==='object')for(const k in d.seen)if(MON[k])S.seen[k]=Math.max(1,+d.seen[k]||1)}catch(e){}
const save=()=>{try{Q98Save.local.setItem(KEY,JSON.stringify(S))}catch(e){}};
const FORCE=(()=>{try{const m=/[?&#]map=([a-z-]+)/.exec(String(location.search+location.hash));return m?ALIAS[m[1]]||null:null}catch(e){return null}})();

// ---------- ảnh ----------
const IMG={};
function img(src){if(!src)return null;let o=IMG[src];if(!o){o={ok:false,im:null};IMG[src]=o;try{const im=new Image();im.decoding='async';im.onload=()=>{o.ok=im.naturalWidth>0};im.src=src;o.im=im}catch(e){}}
 // An existing image requested by a renderer is in use, not just a preload.
 // Reading naturalWidth promotes it from Q39Tai's idle queue immediately.
 else if(!o.ok&&o.im?.naturalWidth>0)o.ok=true;
 return o.ok?o.im:null}
function preload(map){try{for(const b of map.buildings)img(PROP[b.assetId]?.asset);for(const n of map.npcs){const a=ACT[n.assetId];if(a)img(a.motion?.asset||a.asset)}for(const m of USABLE)img(m.motion?.asset||m.asset)}catch(e){}}

// ---------- chọn ải ----------
Object.values(MAPS).forEach(m=>{Q4_THEMES['sg_'+m.id]={name:m.name,z:0,zone:m.zone,tiles:m.palette||Q4_THEMES.hem.tiles}});
const _plan=q4MakePlan;
q4MakePlan=function(c){const out=_plan.apply(this,arguments);try{if(!c||c.song!=null||c.a5==='tut'||c.a5==='fin')return out;
 const cand=out.filter(s=>!s.boss&&s.z===0);if(!cand.length)return out;
 if(!FORCE&&Math.random()>=CHANCE)return out;
 const st=FORCE?cand[0]:cand[Math.floor(Math.random()*cand.length)],id=FORCE||(Math.random()<.5?'hem-khoi-444':'bai-xe-vo-chu');
 st.sg=id;st.theme='sg_'+id;st.kinds=[];st.kiosk=null;preload(MAPS[id])}catch(e){}return out};

// ---------- bố cục ----------
const _lay=q4Layout;
q4Layout=function(spec){if(!spec||!spec.sg||!MAPS[spec.sg])return _lay.apply(this,arguments);
 const m=MAPS[spec.sg],R={...m.R};Q4.R=R;START.x=m.START.x;START.y=m.START.y;EXIT.x=m.EXIT.x;EXIT.y=m.EXIT.y;
 const list=[];
 for(const b of m.buildings){const P=PROP[b.assetId];list.push({x:b.x,y:b.y,w:b.w,d:b.d,h:b.h,kind:'sg',sgId:b.assetId,sgArt:P?P.asset:null,sgName:b.name,shop:b.shop||null,name:b.name,seed:b.seed||0,solid:b.solid!==false})}
 for(const n of m.npcs){const a=ACT[n.assetId];if(!a)continue;list.push({x:n.x-6,y:n.y-3,w:12,d:6,h:a.renderHeight||68,kind:'sgnpc',sgActor:a,solid:false,seed:list.length})}
 for(let y=R.y0;y<R.y1;y+=60)list.push({x:R.x0-10,y,w:10,d:Math.min(60,R.y1-y),h:22,kind:'wallL',solid:false,door:START.y>y-40&&START.y<y+100});
 for(let x=R.x0-10;x<R.x1+10;x+=64)list.push({x,y:R.y1,w:Math.min(64,R.x1+10-x),d:9,h:16,kind:'wallF',solid:false});
 buildings=list;Q4.cells=null;
 const ok=q4Reach([[EXIT.x,EXIT.y],...list.filter(b=>b.shop).map(b=>q4Front(b))]);
 if(!ok){spec.sg=null;spec.theme='hem';return _lay.apply(this,arguments)}
 preload(m);return true};

// ---------- vẽ công trình + NPC ----------
const _db=drawBuilding;
drawBuilding=function(b,t){
 if(b.kind==='sg'){const im=img(b.sgArt);if(!im)return _db.call(this,{...b,kind:'crates'},t);
  const q=pr(b.x+b.w/2,b.y+b.d,0);if(q[0]<-500||q[0]>VW+500||q[1]<-300||q[1]>VH+600)return;
  const H=(b.h*.88+b.d*.45)*IZOOM,W=H*im.naturalWidth/im.naturalHeight;ctx.save();
  if(typeof q4Fade==='function'&&q4Fade(b))ctx.globalAlpha=globalThis.Q802Quay?.occludes(b) ? .14 : .42;ctx.drawImage(im,Math.round(q[0]-W/2),Math.round(q[1]-H),Math.round(W),Math.round(H));ctx.restore();return}
 if(b.kind==='sgnpc'){const a=b.sgActor,x=b.x+b.w/2,y=b.y+b.d,q=pr(x,y,0);if(q[0]<-120||q[0]>VW+120||q[1]<-200||q[1]>VH+200)return;
  shadow3(x,y,11);const face=player&&player.x>x?-1:1;actor(a,q[0],q[1],(a.renderHeight||68)*IZOOM,face,'idle',t+(b.seed||0)*.37,1);
  if(player&&G.Q61?.canTalk()&&Math.hypot(player.x-x,player.y-y)<150)label(x,y,(a.renderHeight||68)+14,a.name,a.role==='explorer'?'#ffb38f':'#e8c697',10);return}
 return _db.apply(this,arguments)};
// Vẽ 1 khung từ atlas motion (4 cột × 5 hàng, khung 192×192, chân ở [96,188]); thiếu atlas thì dùng ảnh tĩnh.
function actor(a,x,y,h,face,state,t,alpha){const mo=a.motion,at=mo&&img(mo.asset);ctx.save();ctx.imageSmoothingEnabled=true;ctx.globalAlpha*=alpha;ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);
 if(at){const st=mo.states[state]||mo.states.idle,k=st.loop===false?Math.min(st.frames-1,Math.floor(t*st.fps)):Math.floor(t*st.fps)%st.frames,fw=mo.frameWidth,fh=mo.frameHeight,s=h/(mo.contentHeight||fh);
  ctx.drawImage(at,k*fw,st.row*fh,fw,fh,-mo.anchorPx[0]*s,-mo.anchorPx[1]*s,fw*s,fh*s)}
 else{const im=img(a.asset);if(im){const w=h*im.naturalWidth/im.naturalHeight;ctx.drawImage(im,-w/2,-h,w,h)}}
 ctx.restore()}

// ---------- dị thể mới: đổi type theo AI sẵn có + gắn hình ----------
function rankNow(){try{return Math.max(0,Math.min(6,ldContract&&ldContract.ri!=null?ldContract.ri:5))}catch(e){return 5}}
function pool(){const r=rankNow(),ok=USABLE.filter(m=>RANKS.indexOf(m.rank)<=r+1);return ok.length?ok:USABLE.filter(m=>m.rank==='F')}
Q4.onEnter.push(spec=>{if(!spec||!spec.sg)return;const P=pool(),pick=()=>P[Math.floor(Math.random()*P.length)];
 const re=list=>list.map(x=>{if(typeof x==='string'){const m=pick();return AI2TYPE[m.aiArchetype]}const m=pick();x.type=AI2TYPE[m.aiArchetype];x.sg=m.id;return x});
 Q4.spawns=re(Q4.spawns);Q4.waves=Q4.waves.map(re)});
const _en=q4Enemy;
q4Enemy=function(type,x,y,k){const e=_en.apply(this,arguments);try{if(Q4.spec&&Q4.spec.sg&&e){const P=pool().filter(m=>AI2TYPE[m.aiArchetype]===type),m=P[Math.floor(Math.random()*P.length)];if(m){e.sg=m.id;e.sgName=m.name.toUpperCase()}}}catch(err){}return e};
const SK={e:null,drawn:false};
const _mob=mob25;
mob25=function(e,t){if(!e||!e.sg||!MON[e.sg])return _mob.apply(this,arguments);SK.e=e;SK.drawn=false;try{return _mob.apply(this,arguments)}finally{SK.e=null}};
const _sprite=sprite;
sprite=function(name,x,y,h,face=1,alpha=1,stretch=1){const e=SK.e;if(e&&!SK.drawn&&typeof name==='string'){const m=MON[e.sg];if(m&&img(m.motion?.asset||m.asset)){SK.drawn=true;
  const moving=Math.hypot(e.x-(e._sx??e.x),e.y-(e._sy??e.y))>.3;e._sx=e.x;e._sy=e.y;
  const busy=e.qState&&e.qState!=='idle',st=e.hit>0?'hurt':busy?'attack':moving?'walk':'idle';
  if(st!==e._sst){e._sst=st;e._st0=performance.now()/1000}
  const fc=player&&player.x>e.x?-1:1,H=globalThis.Q59Size?h:Math.max(28,Math.min(92,(m.renderHeight||55)*1.15))*IZOOM;
  actor(m,x,y,H,fc,st,performance.now()/1000-(e._st0||0),alpha);return}}
 return _sprite.apply(this,arguments)};
const _label=label;
label=function(x,y,z,s,col,n){const e=SK.e;if(e&&e.sgName&&typeof s==='string'&&OLDNAMES.has(s.toUpperCase()))s=e.sgName;return _label.call(this,x,y,z,s,col,n)};
// Quét: dị thể mới ghi vào hồ sơ riêng, không tặng thẻ của dị thể cũ cùng kiểu AI.
const _scan=scan;
scan=function(){const hid=[];let fresh=[];try{for(const e of enemies)if(e.sg&&!e.dead&&e.qKind){hid.push([e,e.qKind]);if(dist(e,player)<160&&!S.seen[e.sg])fresh.push(e.sg);e.qKind=null}}catch(err){}
 const r=(()=>{try{return _scan.apply(this,arguments)}finally{for(const [e,k] of hid)e.qKind=k}})();
 try{if(fresh.length&&mode==='play'){for(const id of fresh)S.seen[id]=(S.seen[id]||0)+1;save();toast('HỒ SƠ DỊ THỂ MỚI · '+[...new Set(fresh)].map(id=>MON[id].name).join(' / ')+' (bản nháp)')}}catch(err){}
 return r};
// Thẻ trên bảng HUD/khu: tên map hiện trên pill như ải thường (Q4_THEMES đã đăng ký).
G.Q4SG={PK,MAPS,MON,ACT,PROP,USABLE,AI2TYPE,state:S,img,pool,CHANCE,FORCE};
})();

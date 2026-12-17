// QUẬN 444 — Alpha 5.1 "ĐĨA 444": 9 bài của Quái! Lê Duy = 9 bản đồ = 9 trùm.
// · Tên 9 bài là tên phát hành thật (đã kiểm chứng). Tên trùm, tên bản đồ, mô tả, chiêu = BẢN NHÁP chờ chủ thế giới duyệt: sửa trong SONGS bên dưới.
//   Alpha 5.3: bài thật lấy từ CATALOG chính thức (dist/nhac/danh-sach.txt, xem nhac444.js). Chưa có file thì bản đồ im lặng, chờ audio.
// · Trùm vẽ hoàn toàn bằng code (không ảnh AI, không đụng tạo hình 3 nhân vật chính). Mọi chiêu đều có báo trước trên mặt đất.
// · Tiến độ lưu riêng ở localStorage 'qt444-bai-v1' (không đụng save chính qt444-living-v1).
// · Nạp SAU nhac444.js và TRƯỚC juice444.js: chậm/đứng hình của juice áp luôn vào chiêu trùm, số sát thương vẽ đè lên lớp tối.
(function(){
'use strict';
const W=typeof window!=='undefined'?window:globalThis;
const KEY='qt444-bai-v1';
const SONGS=[
 {id:'vndna',title:'VNDNA',zone:0,maps:['HẺM DÂY ĐIỆN','CỘT ĐIỆN 444','NÚT XOẮN KÉP'],boss:'XOẮN KÉP',bn:'Xoắn Kép',epi:'kẻ chép mã gen của cả quận',ai:'helix',hp:.85,hgt:178,col:'#7dffb0',col2:'#ff5470',
  tiles:['#1f2b2a','#243230','#1c2726','#27302e'],w:[['crawler',3],['spit',2],['bat',2],['pounce',1],['vo',1]],haz:'wire',
  hazTxt:'Dây điện rò: dây dưới đất chớp xanh rồi phóng điện dọc theo dây.',tip:'Đứng vào khe giữa các tia xoắn. Nửa máu sau nó phóng điện thành hàng về phía bạn.',
  cond:'Tần số 444 · điện chập',desc:'Tín Radio bắt được một đoạn VNDNA bị cắt vụn trong dây điện Khu A. Có thứ gì đang chép lại nó, chép mãi không dừng. Lần theo dây, gỡ cái nút xoắn.',
  mus:{bpm:92,sw:.14,root:38,sc:[0,3,5,7,10],prog:[0,2,3,1],dr:'boom',ld:'pluck',bend:2,pad:1,fx:'crackle',g:.5}},
 {id:'taivisao',title:'tại vì sao?',zone:0,maps:['HẺM MƯA HỎI','MÁI TÔN DỘT','NGÃ TƯ KHÔNG LỜI ĐÁP'],boss:'DẤU HỎI',bn:'Dấu Hỏi',epi:'cái bóng chỉ biết hỏi, không bao giờ nghe',ai:'hook',hp:.92,hgt:156,col:'#8fc8ff',col2:'#e8eef8',
  tiles:['#222a36','#263040','#1f2733','#2a3444'],w:[['crawler',3],['fly',2],['bat',2],['spit',2]],haz:'rain',
  hazTxt:'Sét trong mưa: vòng trắng hiện quanh bạn, chạy ra trước khi sét đánh.',tip:'Lùi ra khi nó vung móc. Dấu chấm rơi đuổi theo bạn: chạy chéo, đừng đứng yên.',
  cond:'Mưa ba đêm không tạnh',desc:'Mưa không tạnh ba đêm. Cả hẻm chỉ còn vang một câu hỏi, lặp đi lặp lại trong ống máng xối. Tìm xem ai đang hỏi.',
  mus:{bpm:76,sw:.2,root:40,sc:[0,2,3,5,7,8,10],prog:[0,5,3,4],dr:'lofi',ld:'keys',fx:'drip',g:.45}},
 {id:'randen',title:'RẮN ĐEN FREESTYLE!',zone:1,maps:['CỐNG NƯỚC ĐEN','ỐNG XẢ VẢY','HANG RẮN ĐEN'],boss:'RẮN ĐEN',bn:'Rắn Đen',epi:'con rắn không theo nhịp nào',ai:'snake',hp:1,hgt:70,col:'#b6ff4a',col2:'#e8ff9a',
  tiles:['#141c17','#18221b','#121814','#1b261e'],w:[['crawler',4],['spit',3],['nhieu',1],['pounce',1]],haz:'tar',
  hazTxt:'Vũng nước đen: lội qua là chậm hẳn. Đừng đánh nhau trong vũng.',tip:'Thấy vạch thẳng là nó sắp lao: né sang ngang. Nửa máu sau nó lặn xuống đất rồi trồi lên dưới chân bạn.',
  cond:'Nước đen dâng',desc:'Nước dưới B3 đen lại và biết trườn. Có con gì nuốt nguyên một bài freestyle rồi cuộn mình ngủ trong cống. Đánh thức nó trước khi nó tự bò lên.',
  mus:{bpm:140,sw:0,root:36,sc:[0,1,3,5,7,8,10],prog:[0,0,1,0],dr:'trap',ld:'acid',g:.42}},
 {id:'tet',title:'TẾT ĐẾN RỒI!',zone:2,maps:['CHỢ HOA ĐÊM 30','DÃY PHÁO ĐỎ','SÂN MÚA LÂN'],boss:'LÂN SẮT',bn:'Lân Sắt',epi:'đầu lân hàn từ mái tôn, múa một mình',ai:'lion',hp:1.05,hgt:126,col:'#ff4a3a',col2:'#ffd04a',
  tiles:['#3a2422','#422826','#34201f','#3e2624'],w:[['crawler',3],['vo',2],['pounce',2],['bat',1],['spit',1]],haz:'phao',
  hazTxt:'Dây pháo: lại gần là pháo tự châm, nổ lần lượt dọc theo dây.',tip:'Pháo nổ theo hàng từ chỗ nó đứng. Vòng đỏ lớn là chỗ lân sắp vồ xuống: chạy khỏi vòng.',
  cond:'Đêm 30 không người',desc:'Chợ hoa nửa đêm 30 vẫn sáng đèn nhưng không còn ai mua. Pháo nổ dù chẳng ai châm. Con lân ngoài sân múa một mình, trống không ai đánh.',
  mus:{bpm:124,sw:.06,root:41,sc:[0,2,4,7,9],prog:[0,3,4,0],dr:'four',ld:'bell',fx:'cowbell',g:.5}},
 {id:'saobang',title:'SAO BĂNG XÉ TRỜI!',zone:3,maps:['BẾN TRỜI RÁCH','BÃI CONTAINER CHÁY','HỐ SAO RƠI'],boss:'SAO BĂNG',bn:'Sao Băng',epi:'mảnh trời rơi xuống mà vẫn còn cháy',ai:'meteor',hp:1.12,hgt:122,col:'#ffb14a',col2:'#ff6a2a',
  tiles:['#2a2420','#2f2823','#26201c','#322a24'],w:[['bat',3],['fly',2],['kim',2],['crawler',2]],haz:'meteor',
  hazTxt:'Sao rơi: vòng cam là chỗ sắp có mảnh sao rơi xuống.',tip:'Mưa sao bám theo bạn tới phút chót rồi mới khóa chỗ. Vạch dài là nó sắp xé ngang, để lại vệt lửa.',
  cond:'Trời rách một đường',desc:'Trời trên bến hàng rách một đường dài. Mảnh sao rơi xuống bãi container vẫn còn cháy, và nó hút sạch tín hiệu radio quanh đó.',
  mus:{bpm:172,sw:0,root:38,sc:[0,2,3,5,7,8,10],prog:[0,5,3,6],dr:'dnb',ld:'pluck',bass:'reese',fx:'swell',g:.5}},
 {id:'savemysoul',title:'SAVE MY SOUL!',zone:3,maps:['CẦU TÀU SOS','KHO ĐÈN HIỆU','HẢI ĐĂNG TẮT'],boss:'HỒN KẸT',bn:'Hồn Kẹt',epi:'tín hiệu cầu cứu không ai nhận',ai:'sos',hp:1.18,hgt:140,col:'#9ad8ff',col2:'#ff6a6a',
  tiles:['#1c2633','#202b3a','#19222e','#233040'],w:[['fly',3],['bat',2],['kim',1],['mai',1],['crawler',2]],haz:'beacon',
  hazTxt:'Đèn cứu hộ: đứng trong vệt sáng xanh quét qua để hồi máu (phòng trùm không có).',tip:'Nó đánh đúng nhịp S.O.S: ba phát ngắn, ba tia dài, ba phát ngắn. Đếm nhịp mà né.',
  cond:'Đèn hiệu chớp suốt đêm',desc:'Đèn hiệu ở cầu tàu chớp ba ngắn, ba dài, ba ngắn suốt đêm. Không tàu nào trả lời. Lên tận hải đăng xem ai đang gọi.',
  mus:{bpm:100,sw:.1,root:40,sc:[0,2,3,5,7,8,10],prog:[0,3,5,4],dr:'half',ld:'morse',fx:'bell',pad:1,g:.5}},
 {id:'xacthienthan',title:'XÁC THIÊN THẦN!',zone:0,maps:['SÂN THƯỢNG LÔNG SẮT','BỒN NƯỚC GÃY CÁNH','THÁP ĂNG-TEN'],boss:'XÁC THIÊN THẦN',bn:'Xác Thiên Thần',epi:'đôi cánh ghép từ tôn và cánh quạt máy',ai:'angel',hp:1.25,hgt:168,col:'#f2efe6',col2:'#ffcc66',
  tiles:['#38383c','#3e3e42','#343438','#424246'],w:[['bat',3],['fly',3],['spit',1],['crawler',2]],haz:'feather',
  hazTxt:'Lông sắt rơi: vòng trắng nhỏ quanh bạn, tránh ra là xong.',tip:'Khi nó bay vút lên, vòng dưới đất là chỗ nó sẽ rơi xuống. Chạy ra ngay.',
  cond:'Lông sắt rụng',desc:'Trên sân thượng chung cư rơi xuống một thứ có cánh. Người ta bảo nó chết rồi. Vậy mà mỗi đêm lông sắt vẫn rụng đầy mái.',
  mus:{bpm:70,sw:0,root:37,sc:[0,1,3,5,7,8,10],prog:[0,1,5,4],dr:'half',ld:'bell',pad:1,fx:'metal',g:.55}},
 {id:'cuixuong',title:'CÚI XUỐNG! (tận thế rồi)',zone:2,maps:['CHỢ CÒI BÁO ĐỘNG','SẠP CHÁY ĐỎ','QUẢNG TRƯỜNG TẬN THẾ'],boss:'TẬN THẾ',bn:'Tận Thế',epi:'tháp loa phường chỉ còn hét một câu',ai:'doom',hp:1.32,hgt:196,col:'#ff3b2f',col2:'#ffd2c2',
  tiles:['#2e1a1a','#341d1c','#291716','#381f1e'],w:[['pounce',3],['crawler',3],['vo',2],['nhieu',1]],haz:'sweep',
  hazTxt:'CÚI XUỐNG!: vạch đỏ quét ngang cả ải. Nấp sau thùng, rào, xe... hoặc nhảy, lướt để né.',tip:'Nghe hét "CÚI XUỐNG!" là chạy nấp sau vật cản. Vòng còi lan ra thì nhảy qua.',
  cond:'Còi hú 4 giờ 44',desc:'Loa phường trong chợ tự bật lúc 4 giờ 44 và chỉ hét đúng một câu. Ai còn đứng thẳng thì sáng ra không còn ở đó nữa.',
  mus:{bpm:146,sw:0,root:33,sc:[0,1,3,6,7,10],prog:[0,0,1,0],dr:'four',ld:'acid',fx:'siren',g:.6}},
 {id:'thanchet',title:'THẦN CHẾT KHÔNG CÓ MIỆNG!',zone:1,maps:['HẦM CÂM','ĐƯỜNG ỐNG KHÔNG TIẾNG','PHÒNG CHỜ CUỐI'],boss:'THẦN CHẾT KHÔNG MIỆNG',bn:'Thần Chết Không Miệng',epi:'không nói. Chỉ đến.',ai:'reaper',hp:1.45,hgt:172,col:'#d8d8e8',col2:'#8a8aa8',
  tiles:['#16161a','#19191e','#141417','#1c1c21'],w:[['crawler',3],['nhieu',2],['spit',2],['mai',1],['kim',1]],haz:'dark',
  hazTxt:'Bóng tối: chỉ thấy quanh mình. Trùm ra đòn không phát ra tiếng.',tip:'Nó không có tiếng. Nhìn lưỡi hái và vùng xám dưới đất, đừng chờ nghe.',
  cond:'Không một tiếng động',desc:'Bài cuối của đĩa. Dưới đáy B3 có một căn phòng không có tiếng động nào. Thứ đứng đợi trong đó không nói. Nó chỉ đến.',
  mus:{bpm:60,sw:0,root:31,sc:[0,1,5,6],prog:[0,0,1,0],dr:'sparse',fx:'metal',g:.75}}
];

// ---------- Lưu tiến độ (khóa riêng, chịu được dữ liệu hỏng) ----------
function load(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}const out={v:1,clear:{},seen:[]};
 if(d&&Array.isArray(d.seen))out.seen=d.seen.filter(x=>SONGS.some(s=>s.id===x));
 if(d&&typeof d==='object'&&d.clear&&typeof d.clear==='object')for(const s of SONGS){const r=d.clear[s.id];if(r&&typeof r==='object')out.clear[s.id]={n:Math.max(1,Math.floor(+r.n||1)),g:typeof r.g==='string'&&r.g.length===1&&'SABCD'.includes(r.g)?r.g:'D',score:Math.max(0,Math.floor(+r.score||0)),at:+r.at||0}}
 return out}
let D=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}}
const ALL=(()=>{try{return /[?&#]bai=all\b/.test(String((W.location&&(W.location.search+W.location.hash))||''))}catch(e){return false}})();
const cleared=i=>!!(SONGS[i]&&D.clear[SONGS[i].id]);
// Alpha 5.3 (quyết định của Duy): BỎ mở khóa tuần tự bài 1 → 9 và bỏ "mở VNDNA sau đêm đầu".
// 9 bài = POOL nhiệm vụ nhạc đặc biệt, hiếm, tự xuất hiện trên sổ lệnh khi hạng NHÀ THÁM HIỂM đủ cao; hạng càng cao càng dễ gặp.
// Ngưỡng và tỉ lệ dưới đây là ĐỀ XUẤT chờ Duy duyệt. ?bai=all = chế độ kiểm thử, mở cả 9 bài để chọn tay.
const SPECIAL={from:2,chance:[0,0,.08,.12,.16,.20,.25]}; // theo hạng F E D C B A S
function rankNow(){try{return ldRank()}catch(e){return 0}}
function chance(r){r=r==null?rankNow():r;return ALL?1:(SPECIAL.chance[r]||0)}
function isOpen(i){if(ALL)return true;return !!SONGS[i]&&rankNow()>=SPECIAL.from}
function pickSong(){const w=SONGS.map((s,i)=>[i,(D.clear[s.id]?1:3)*(B.lastSong===i?0:1)]),sum=w.reduce((a,b)=>a+b[1],0);let r=Math.random()*sum;for(const [i,v] of w)if((r-=v)<0)return i;return 0}
const S_=b=>SONGS[b.song];
function cur(){try{const s=Q4.spec;return s&&s.song!=null?SONGS[s.song]:null}catch(e){return null}}

// ---------- Bản đồ: 3 ải mỗi bài, ải cuối là phòng trùm ----------
SONGS.forEach(s=>s.maps.forEach((nm,k)=>{Q4_THEMES['bai_'+s.id+'_'+k]={name:nm,z:s.zone===1&&k>0?1:0,zone:s.zone,tiles:s.tiles}}));
function contract(i){const s=SONGS[i],R=LD_RANKS,ri=Math.max(SPECIAL.from,Math.min(6,rankNow())),H=typeof Q4H!=='undefined'?Q4H.H:null,xp=H?Math.round(H.xp[ri]*1.6):160+i*30,coins=H?Math.round(H.coins[ri]*1.5):150+i*22;
 return {id:'BAI-'+s.id+'-'+Date.now(),rank:R[ri],ri,zone:s.zone,cat:'Săn boss',npc:'tin',desc:s.desc,c:3,s:1,k:6+Math.floor(i/2),boss:true,
 title:'♪ '+s.title,theme:null,rare:false,condition:s.cond,recommend:0,xp,coins,optS:2,optK:9+i,bonus:H?H.bonus[ri]*2:40+i*5,song:i,a5:'song',evt:'none',special:true}}
// Nhiệm vụ nhạc phải đủ 3 bản đồ của bài (2 ải + phòng trùm), bất kể hạng hợp đồng.
const _sc=q4StageCount;q4StageCount=function(c){if(c&&c.song!=null&&SONGS[c.song])return 3;return _sc.apply(this,arguments)};
const _plan=q4MakePlan;
q4MakePlan=function(c){const out=_plan.apply(this,arguments);const i=c&&c.song;if(i==null||!SONGS[i])return out;
 out.forEach((st,k)=>{st.song=i;st.theme='bai_'+SONGS[i].id+'_'+(st.boss?2:Math.min(k,1))});return out};
const _weighted=q4Weighted;
q4Weighted=function(z){const s=cur();if(!s)return _weighted.apply(this,arguments);const w=s.w,sum=w.reduce((a,b)=>a+b[1],0);let r=Math.random()*sum;for(const [t,v] of w)if((r-=v)<0)return t;return 'crawler'};

// ---------- Hệ thống đòn có báo trước (vẽ trên mặt đất) ----------
const B={fx:[],hz:null,intro:false,barKey:'',flash:0,cardT:0,errs:[]};
function oops(e){B.errs.push(String(e&&e.stack||e).slice(0,400));if(B.errs.length>20)B.errs.shift()}
function strike(o){const f=Object.assign({shape:'circle',x:0,y:0,r:50,t:.9,delay:0,dmg:12,col:'#ff5a4a',life:.32,dur:0},o);f.t0=f.t;B.fx.push(f);return f}
function later(t,fn){return strike({shape:'none',t,go:fn,dmg:0})}
function hitTest(f,p){const dx=p.x-f.x,dy=p.y-f.y,d=Math.hypot(dx,dy);
 if(f.shape==='circle')return d<f.r+9;
 if(f.shape==='line'){const ux=Math.cos(f.a),uy=Math.sin(f.a),al=dx*ux+dy*uy,pe=Math.abs(-dx*uy+dy*ux);return al>-12&&al<f.L+10&&pe<f.w/2+9}
 if(f.shape==='fan'){if(d>f.r+9)return false;let da=Math.atan2(dy,dx)-f.a;da=Math.atan2(Math.sin(da),Math.cos(da));return Math.abs(da)<f.span/2}
 if(f.shape==='ring')return Math.abs(d-f.rr)<(f.w||16);
 if(f.shape==='wall')return Math.abs(p.x-f.wx)<(f.w||16);
 return false}
function losOK(f,p){if(f.shape==='wall')return visible({x:Q4.R.x0+14,y:p.y},p);return visible(f.src||f,p)}
function test(f){if(!f.dmg||mode!=='play'||!player)return;if(!hitTest(f,player))return;if(f.los&&!losOK(f,player))return;hurt(f.dmg)}
function boom(f){if(f.shape==='none')return;if(f.dmg>0)test(f);
 if(f.shape==='circle'){burst(f.x,f.y,f.col,f.pop?6:12);if(f.r>60)ring(f.x,f.y,f.col,f.r*1.2,.35)}
 if(f.big)shake=Math.max(shake,.16);
 if(!f.silent){try{sound(f.shape==='circle'?(f.pop?520:120):180,f.pop?.05:.16,f.pop?'square':'sawtooth',f.pop?.025:.04)}catch(e){}}}
function fxTick(dt){const p=player;
 for(const f of B.fx){
  if(f.done){f.life-=dt;continue}
  if(f.delay>0){f.delay-=dt;if(f.delay>0)continue}
  if(f.t>0){f.t-=dt;
   if(f.stick&&!f.stick.dead){f.x=f.stick.x;f.y=f.stick.y}
   if(f.follow&&f.t>f.follow){const d=Math.hypot(p.x-f.x,p.y-f.y),v=Math.min(d,(f.fs||240)*dt);if(d>1){f.x+=(p.x-f.x)/d*v;f.y+=(p.y-f.y)/d*v}}
   if(f.aim&&f.t>f.aim)f.a=Math.atan2(p.y-f.y,p.x-f.x);
   if(f.t<=0){f.hot=true;if(f.go){try{f.go(f)}catch(e){}}boom(f);if(!(f.dur>0))f.done=true}
   continue}
  f.dur-=dt;if(f.stick&&!f.stick.dead&&f.shape!=='ring'){f.x=f.stick.x;f.y=f.stick.y}
  if(f.va)f.a+=f.va*dt;if(f.vr)f.rr+=f.vr*dt;if(f.vx)f.wx+=f.vx*dt;
  test(f);if(f.dur<=0){f.done=true}}
 B.fx=B.fx.filter(f=>!f.done||f.life>0);if(B.fx.length>140)B.fx.splice(0,B.fx.length-140)}

// ---------- Tiện ích trùm ----------
const aim=(b,p)=>Math.atan2(p.y-b.y,p.x-b.x);
function shoot(b,a,spd,dmg,col,z=30,life=2.6){projectiles.push({x:b.x+Math.cos(a)*22,y:b.y+Math.sin(a)*22,z,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,life,enemy:true,dmg,color:col})}
function fan(b,a,n,spread,spd,dmg,col){for(let k=0;k<n;k++)shoot(b,a+(n>1?(k/(n-1)-.5)*spread:0),spd,dmg,col)}
function radial(b,n,spd,dmg,col,off=0){for(let k=0;k<n;k++)shoot(b,off+k*Math.PI*2/n,spd,dmg,col)}
function summon(b,list){const alive=enemies.filter(e=>!e.dead).length+Q4.spawns.length;const room=Math.max(0,4-alive);
 for(const t of list.slice(0,room)){const q=freeNear(b.x+(Math.random()-.5)*180,b.y+(Math.random()-.5)*140);Q4.spawns.push({x:q.x,y:q.y,type:t,t:.8,max:.8,k:Math.floor(Math.random()*4)})}}
function chase(b,p,spd,dt,min=90){const d=dist(b,p);if(d>min)moveO(b,(p.x-b.x)/d*spd*dt,(p.y-b.y)/d*spd*dt,30)}
function away(b,p,spd,dt){const d=dist(b,p)||1;moveO(b,(b.x-p.x)/d*spd*dt,(b.y-p.y)/d*spd*dt,30)}
function puff(b){burst(b.x,b.y,S_(b).col,18);ring(b.x,b.y,S_(b).col,70,.3)}
function blink(b,x,y){const q=freeNear(x,y);puff(b);b.x=q.x;b.y=q.y;puff(b);b.trail=[]}
function slowmo(k,t){const J=W.Q4J&&W.Q4J.state;if(J){J.slow=Math.max(J.slow||0,t);J.slowK=k}}

// ---------- 9 bộ chiêu ----------
const AI={
 // XOẮN KÉP: tia xoắn đôi quay dần, bắn xoắn ốc, gọi bản sao; pha 2 phóng điện thành hàng.
 helix:{rest:1.05,p1:['sweep','copy'],p2:['sweep','chain','copy','chain'],
  move(b,p,dt){const d=dist(b,p);if(d>170)chase(b,p,36,dt);else if(d<110)away(b,p,30,dt)},
  sweep(b,p){const a0=aim(b,p)+Math.PI/4,n=b.phase>1?4:3,st=b.phase>1?Math.PI/5:Math.PI/4;for(let k=0;k<n;k++)for(const s of [0,Math.PI])strike({shape:'line',x:b.x,y:b.y,a:a0+s+k*st,L:440,w:30,t:.8,delay:k*.42,dmg:13,col:S_(b).col});return .9+n*.42},
  copy(b,p){summon(b,['crawler','spit']);const a=aim(b,p);for(let k=0;k<12;k++)later(k*.09,()=>{for(const s of [0,Math.PI])shoot(b,a+k*.42+s,165,9,S_(b).col2)});return 1.5},
  chain(b,p){const a=aim(b,p);for(let k=0;k<7;k++)strike({shape:'circle',x:b.x+Math.cos(a)*(70+k*52),y:b.y+Math.sin(a)*(70+k*52),r:36,t:.7,delay:k*.1,dmg:12,col:S_(b).col2});return 1.6}},
 // DẤU HỎI: móc quét hình quạt, dấu chấm rơi đuổi theo, biến mất rồi tỏa sóng.
 hook:{rest:1,p1:['swing','dots'],p2:['swing','vanish','dots','swing','vanish'],
  move(b,p,dt){chase(b,p,54,dt,110)},
  swing(b,p){strike({shape:'fan',x:b.x,y:b.y,stick:b,a:aim(b,p),aim:.35,r:180,span:1.9,t:.8,dmg:15,col:S_(b).col});if(b.phase>1)strike({shape:'fan',x:b.x,y:b.y,stick:b,a:aim(b,p),aim:.3,r:190,span:2.3,t:.75,delay:.6,dmg:15,col:S_(b).col});return b.phase>1?1.8:1.15},
  dots(b,p){const n=b.phase>1?5:4;for(let k=0;k<n;k++)strike({shape:'circle',x:p.x,y:p.y,follow:.45,fs:210,r:42,t:.95+k*.38,dmg:12,col:S_(b).col2,drop:1});return 1.1+n*.38},
  vanish(b,p){const R=Q4.R;blink(b,R.x0+90+Math.random()*(R.x1-R.x0-180),R.y0+90+Math.random()*(R.y1-R.y0-180));strike({shape:'ring',x:b.x,y:b.y,t:.55,dur:1.3,rr:24,vr:300,w:16,dmg:12,col:S_(b).col});later(.55,()=>radial(b,10,150,9,S_(b).col));return 1.9}},
 // RẮN ĐEN: lao thẳng theo vạch báo, phun nọc 3 loạt; pha 2 lặn xuống đất trồi lên dưới chân.
 snake:{rest:.9,p1:['lunge','venom'],p2:['lunge','dive','venom','lunge'],
  move(b,p,dt){const a=aim(b,p)+Math.sin(b.anim*2.2)*.9;const ox=b.x,oy=b.y;moveO(b,Math.cos(a)*74*dt,Math.sin(a)*74*dt,26);if(b.x===ox&&b.y===oy)moveO(b,Math.cos(a+1.6)*74*dt,Math.sin(a+1.6)*74*dt,26);b.dir=a},
  lunge(b,p){const n=b.phase>1?2:1;for(let k=0;k<n;k++)strike({shape:'line',x:b.x,y:b.y,stick:b,a:aim(b,p),aim:.25,L:520,w:46,t:.75,delay:k*1.3,dmg:0,col:S_(b).col,go:f=>{b.dash={a:f.a,v:560,t:.85};b.dir=f.a}});return n*1.3+.6},
  venom(b,p){for(let k=0;k<3;k++)later(k*.35,()=>fan(b,aim(b,player),5,.7,210,10,S_(b).col));return 1.4},
  dive(b,p){b.hide=true;puff(b);strike({shape:'circle',x:p.x,y:p.y,follow:.4,fs:230,r:60,t:1.3,dmg:16,col:S_(b).col,big:1,go:f=>{const q=freeNear(f.x,f.y);b.x=q.x;b.y=q.y;b.hide=false;b.trail=[];radial(b,8,170,9,S_(b).col);puff(b)}});return 1.8}},
 // LÂN SẮT: dây pháo nổ theo hàng, nhảy vồ, ném phong bao đỏ.
 lion:{rest:1,p1:['crackers','pounce','envelopes'],p2:['pounce','crackers','envelopes','crackers'],
  move(b,p,dt){chase(b,p,58,dt,120);b.z=Math.abs(Math.sin(b.anim*5))*8},
  crackers(b,p){const base=aim(b,p),rows=b.phase>1?[-.38,.38]:[0];for(const o of rows){const a=base+o;for(let k=0;k<9;k++)strike({shape:'circle',x:b.x+Math.cos(a)*(50+k*44),y:b.y+Math.sin(a)*(50+k*44),r:27,t:.55+k*.09,dmg:10,col:S_(b).col,pop:1})}return 1.7},
  pounce(b,p){const f=strike({shape:'circle',x:p.x,y:p.y,follow:.5,fs:200,r:92,t:1.15,dmg:18,col:S_(b).col2,big:1,go:f=>{const q=freeNear(f.x,f.y);b.x=q.x;b.y=q.y;b.jump=null;b.z=0;if(b.phase>1)strike({shape:'ring',x:b.x,y:b.y,t:.01,dur:1.1,rr:40,vr:320,w:16,dmg:11,col:S_(b).col})}});b.jump={t:1.15,max:1.15,x0:b.x,y0:b.y,f};return 1.75},
  envelopes(b,p){const v=b.phase>1?2:1;for(let k=0;k<v;k++)later(k*.5,()=>fan(b,aim(b,player),7,1.1,190,9,'#e8322a'));return .9+v*.5}},
 // SAO BĂNG: mưa sao bám theo, xé ngang để lại vệt lửa; pha 2 nổ sao + gọi dơi.
 meteor:{rest:1.15,p1:['rain','tear'],p2:['rain','nova','tear'],
  move(b,p,dt){const a=Math.atan2(b.y-p.y,b.x-p.x)+dt*.6,tx=p.x+Math.cos(a)*220,ty=p.y+Math.sin(a)*220,d=Math.hypot(tx-b.x,ty-b.y);if(d>4)moveO(b,(tx-b.x)/d*Math.min(d,70*dt),(ty-b.y)/d*Math.min(d,70*dt),30)},
  rain(b,p){const n=b.phase>1?9:7;strike({shape:'circle',x:p.x,y:p.y,follow:.5,fs:230,r:48,t:1.15,dmg:14,col:S_(b).col,meteor:1,big:1});for(let k=1;k<n;k++){const a=Math.random()*6.28,r=60+Math.random()*190;strike({shape:'circle',x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,r:44,t:1.1+k*.12,dmg:13,col:S_(b).col,meteor:1})}return 1.5+n*.08},
  tear(b,p){strike({shape:'line',x:b.x,y:b.y,stick:b,a:aim(b,p),aim:.3,L:620,w:64,t:.9,dmg:0,col:S_(b).col2,go:f=>{b.dash={a:f.a,v:700,t:.85,burn:1,lx:b.x,ly:b.y}}});return 1.9},
  nova(b,p){strike({shape:'ring',x:b.x,y:b.y,t:.7,dur:1.2,rr:30,vr:360,w:18,dmg:13,col:S_(b).col2,big:1,go:()=>radial(b,14,170,9,S_(b).col)});summon(b,['bat','bat']);return 1.8}},
 // HỒN KẸT: đánh theo nhịp S.O.S, đèn pha quét vòng; pha 2 gọi hồn rồi đổi chỗ.
 sos:{rest:1.1,p1:['sos','beam'],p2:['sos','call','beam'],
  move(b,p,dt){const d=dist(b,p);if(d>230)chase(b,p,40,dt);else if(d<150)away(b,p,36,dt)},
  sos(b,p){b.morse=0;const col=S_(b).col,col2=S_(b).col2,dot=()=>{fan(b,aim(b,player),3,.28,240,9,col);b.morse++;try{sound(1320,.06,'square',.03)}catch(e){}};
   for(let k=0;k<3;k++)later(.05+k*.28,dot);
   for(let k=0;k<3;k++)strike({shape:'line',x:b.x,y:b.y,stick:b,a:aim(b,p),aim:.3,L:560,w:26,t:.75,delay:1.15+k*.62,dmg:13,col:col2,go:()=>{b.morse++}});
   for(let k=0;k<3;k++)later(3.5+k*.28,dot);return 4.5},
  beam(b,p){const dir=Math.random()<.5?-1:1;strike({shape:'line',x:b.x,y:b.y,stick:b,a:aim(b,p)-dir*1.2,L:500,w:34,t:.9,dur:b.phase>1?3.2:2.6,va:dir*1.25,dmg:12,col:S_(b).col,beam:1});return b.phase>1?4.3:3.7},
  call(b,p){summon(b,['fly','bat']);const R=Q4.R;blink(b,R.x0+R.x1-b.x,R.y0+R.y1-b.y);radial(b,10,150,9,S_(b).col);return 1.4}},
 // XÁC THIÊN THẦN: quạt lông sắt, bay vút lên rồi rơi xuống; pha 2 hào quang vỡ thành sóng.
 angel:{rest:1.1,p1:['feathers','fall'],p2:['feathers','halo','fall','feathers'],
  move(b,p,dt){b.zt=34+Math.sin(b.anim*1.6)*8;const d=dist(b,p);if(d>200)chase(b,p,46,dt);else if(d<130)away(b,p,40,dt)},
  feathers(b,p){const n=b.phase>1?3:2;for(let k=0;k<n;k++)later(k*.42,()=>fan(b,aim(b,player)+(k%2?.12:-.12),7,1.05,230,11,S_(b).col));return .7+n*.42},
  fall(b,p){b.zt=190;strike({shape:'circle',x:p.x,y:p.y,follow:.5,fs:240,r:84,t:1.45,dmg:20,col:S_(b).col2,big:1,go:f=>{const q=freeNear(f.x,f.y);b.x=q.x;b.y=q.y;b.z=8;b.zt=34;if(b.phase>1)strike({shape:'ring',x:b.x,y:b.y,t:.01,dur:1.1,rr:40,vr:330,w:16,dmg:11,col:S_(b).col})}});return 2.1},
  halo(b,p){for(let k=0;k<2;k++)strike({shape:'ring',x:b.x,y:b.y,t:.6,delay:k*.55,dur:1.2,rr:30,vr:320,w:16,dmg:12,col:S_(b).col2});for(let k=0;k<16;k++)later(k*.06,()=>shoot(b,k*.7,170,9,S_(b).col));return 2.2}},
 // TẬN THẾ: hét CÚI XUỐNG! rồi quét tia 360° (nấp sau vật cản), còi lan vòng (nhảy qua), pha 2 mưa mảnh vỡ.
 doom:{rest:1.3,p1:['duck','siren'],p2:['duck','doom','siren','duck'],
  move(b,p,dt){const R=Q4.R,c={x:(R.x0+R.x1)/2,y:(R.y0+R.y1)/2},d=dist(b,c);if(d>40)moveO(b,(c.x-b.x)/d*28*dt,(c.y-b.y)/d*28*dt,34)},
  duck(b,p){b.say={txt:'CÚI XUỐNG!',t:1.7};try{sound(620,1.2,'square',.05)}catch(e){}strike({shape:'line',x:b.x,y:b.y,stick:b,src:b,a:aim(b,p)+Math.PI,L:760,w:44,t:1.5,dur:1.25,va:Math.PI*2/1.25*(Math.random()<.5?1:-1),dmg:22,col:S_(b).col,los:1,beam:1});return 3.3},
  siren(b,p){const n=b.phase>1?4:3;for(let k=0;k<n;k++)strike({shape:'ring',x:b.x,y:b.y,t:.5,delay:k*.6,dur:1.6,rr:36,vr:330,w:15,dmg:12,col:S_(b).col2});return .6*n+1.4},
  doom(b,p){const R=Q4.R;for(let k=0;k<8;k++)strike({shape:'circle',x:R.x0+60+Math.random()*(R.x1-R.x0-120),y:R.y0+60+Math.random()*(R.y1-R.y0-120),r:52,t:1.2+k*.1,dmg:14,col:S_(b).col,meteor:1});strike({shape:'circle',x:p.x,y:p.y,follow:.5,fs:220,r:52,t:1.3,dmg:14,col:S_(b).col,meteor:1});summon(b,['pounce','crawler']);return 2.3}},
 // THẦN CHẾT KHÔNG MIỆNG: lưỡi hái im lặng, dịch chuyển ra sau lưng, vòng khép lại. Không một tiếng động.
 reaper:{rest:.9,p1:['reap','behind','closing'],p2:['behind','closing','reap','behind'],
  move(b,p,dt){chase(b,p,60,dt,100);b.zt=10+Math.sin(b.anim*2)*4},
  reap(b,p){strike({shape:'fan',x:b.x,y:b.y,stick:b,a:aim(b,p),aim:.3,r:205,span:2.5,t:.75,dmg:17,col:S_(b).col,silent:1});return 1.15},
  behind(b,p){const n=b.phase>1?2:1;for(let k=0;k<n;k++)later(k*1.05,()=>{const a=Math.atan2(player.dy||0,player.dx||1);const q=freeNear(player.x-Math.cos(a)*80,player.y-Math.sin(a)*80);b.fade=.5;b.x=q.x;b.y=q.y;strike({shape:'fan',x:b.x,y:b.y,stick:b,a:aim(b,player),r:190,span:2.2,t:.6,dmg:16,col:S_(b).col,silent:1})});return n*1.05+.7},
  closing(b,p){for(let k=0;k<14;k++){const a=k/14*6.28;projectiles.push({x:p.x+Math.cos(a)*250,y:p.y+Math.sin(a)*250,z:30,vx:-Math.cos(a)*125,vy:-Math.sin(a)*125,life:2.4,enemy:true,dmg:12,color:S_(b).col})}return 2}}
};

// ---------- Cập nhật trùm mỗi khung hình ----------
function bossTick(dt){const b=boss,p=player;if(!b||b.dead||b.song==null||!p)return;const S=S_(b),A=AI[S.ai];
 b.anim=(b.anim||0)+dt;if(b.fade>0)b.fade-=dt;if(b.say&&(b.say.t-=dt)<=0)b.say=null;
 if(b.zt!=null)b.z=(b.z||0)+(b.zt-(b.z||0))*Math.min(1,dt*4);
 // vệt thân rắn
 const tr=b.trail||(b.trail=[]);if(!tr.length||Math.hypot(tr[0].x-b.x,tr[0].y-b.y)>6){tr.unshift({x:b.x,y:b.y});if(tr.length>70)tr.pop()}
 if(!b.awake)return;
 if(!B.intro){B.intro=true;b.st='idle';b.t=1.5}
 const ph=b.hp<b.max*.5?2:1;if(ph>(b.phase||1)){b.phase=ph;burst(b.x,b.y,S.col,40);ring(b.x,b.y,S.col,170,.6);shake=Math.max(shake,.25);toast(b.name+' NỔI ĐIÊN · PHA 2');try{sound(90,.5,'sawtooth',.06)}catch(e){}b.st='idle';b.t=.9;b.dash=null;slowmo(.35,.5)}
 if(b.jump){const j=b.jump;j.t-=dt;const k=Math.min(1,1-j.t/j.max),tx=j.f?j.f.x:b.x,ty=j.f?j.f.y:b.y;b.x=j.x0+(tx-j.x0)*k;b.y=j.y0+(ty-j.y0)*k;b.z=Math.sin(k*Math.PI)*110;if(j.t<=0){b.jump=null;b.z=0}}
 if(b.dash){const d=b.dash,ox=b.x,oy=b.y;moveO(b,Math.cos(d.a)*d.v*dt,Math.sin(d.a)*d.v*dt,28);d.t-=dt;
  if(d.burn&&Math.hypot(b.x-d.lx,b.y-d.ly)>40){d.lx=b.x;d.ly=b.y;strike({shape:'circle',x:b.x,y:b.y,r:30,t:.45,dmg:8,col:S.col2,pop:1})}
  if(dist(b,p)<48)hurt(16);
  if(d.t<=0||Math.abs(b.x-ox)+Math.abs(b.y-oy)<.5){b.dash=null;ring(b.x,b.y,S.col,80,.3);shake=Math.max(shake,.12)}}
 if(!b.hide&&!b.jump&&(b.z||0)<30&&dist(b,p)<40)hurt(10);
 if(b.stun>0||b.frozen>0){b.dash=null;return}
 b.t-=dt;
 if(b.st==='idle'){if(A.move&&!b.dash&&!b.jump)A.move(b,p,dt);if(b.t<=0){const list=b.phase>1?A.p2:A.p1,fn=A[list[(b.i=(b.i||0)+1)%list.length]];b.st='act';b.t=fn(b,p)||1.2}}
 else if(b.st==='act'&&b.t<=0){b.st='idle';b.t=(A.rest||1)*(b.phase>1?.72:1)}
}

// ---------- Bẫy riêng mỗi bản đồ ----------
function spotN(n,minP){const out=[],avoid=[{x:START.x,y:START.y},{x:EXIT.x,y:EXIT.y}];for(let k=0;k<n;k++){const q=q4Spot(minP,avoid);avoid.push(q);out.push(q)}return out}
const HZ={
 wire:{init(h){h.wires=spotN(3,170).map(q=>({x:q.x,y:q.y,a:Math.random()*6.28,L:150+Math.random()*90}));h.t=2.4},
  tick(h,dt,boss){if((h.t-=dt)>0)return;h.t=boss?6.5:3.6;const w=h.wires[Math.floor(Math.random()*h.wires.length)];if(w)strike({shape:'line',x:w.x,y:w.y,a:w.a,L:w.L,w:24,t:1,dmg:9,col:'#7dffb0'})}},
 rain:{init(h){h.t=4;h.pud=spotN(6,60).map(q=>({x:q.x,y:q.y,r:22+Math.random()*26}))},
  tick(h,dt,boss){if((h.t-=dt)>0)return;h.t=(boss?9:6)+Math.random()*3;B.flash=.16;const a=Math.random()*6.28,r=Math.random()*90;strike({shape:'circle',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,r:46,t:1.1,dmg:12,col:'#cfe8ff',bolt:1})}},
 tar:{init(h){h.pools=spotN(4,150).map(q=>({x:q.x,y:q.y,rx:46+Math.random()*30,ry:30+Math.random()*16}))},
  inside(h,p){return h.pools.some(o=>((p.x-o.x)/o.rx)**2+((p.y-o.y)/o.ry)**2<1)}},
 phao:{init(h){h.str=spotN(4,170).map(q=>({x:q.x,y:q.y,a:Math.random()*6.28,L:150,lit:false}))},
  tick(h){for(const s of h.str){if(s.lit)continue;if(dist(player,s)<58||dist(player,{x:s.x+Math.cos(s.a)*s.L,y:s.y+Math.sin(s.a)*s.L})<58){s.lit=true;toast('PHÁO TỰ CHÂM!');for(let k=0;k<7;k++)strike({shape:'circle',x:s.x+Math.cos(s.a)*k*s.L/6,y:s.y+Math.sin(s.a)*k*s.L/6,r:26,t:.7+k*.12,dmg:8,col:'#ff4a3a',pop:1})}}}},
 meteor:{init(h){h.t=3},tick(h,dt,boss){if((h.t-=dt)>0)return;h.t=boss?7.5:4.3;const a=Math.random()*6.28,r=Math.random()*120;strike({shape:'circle',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,r:48,t:1.2,dmg:13,col:'#ffb14a',meteor:1})}},
 beacon:{init(h,spec){h.on=!spec.boss;const q=spotN(1,200)[0];h.x=q.x;h.y=q.y;h.a=0;h.heal=false},
  tick(h,dt){if(!h.on)return;h.a+=dt*.85;const p=player,d=Math.hypot(p.x-h.x,p.y-h.y);let da=Math.atan2(p.y-h.y,p.x-h.x)-h.a;da=Math.atan2(Math.sin(da),Math.cos(da));h.heal=d<270&&Math.abs(da)<.3;
   if(h.heal){const c=party[active];if(c&&c.hp>0&&c.hp<c.maxhp)c.hp=Math.min(c.maxhp,c.hp+7*dt)}}},
 feather:{init(h){h.t=1.6},tick(h,dt,boss){if((h.t-=dt)>0)return;h.t=boss?2.8:1.5;const a=Math.random()*6.28,r=Math.random()*80;strike({shape:'circle',x:player.x+Math.cos(a)*r,y:player.y+Math.sin(a)*r,r:22,t:1,dmg:5,col:'#f2efe6',feather:1})}},
 sweep:{init(h){h.t=6},tick(h,dt,boss){if((h.t-=dt)>0)return;h.t=boss?15:10;const R=Q4.R;toast('CÚI XUỐNG! · NẤP SAU VẬT CẢN');try{sound(640,1.1,'square',.045)}catch(e){}
   strike({shape:'wall',x:R.x0,y:(R.y0+R.y1)/2,wx:R.x0+6,t:1.3,dur:(R.x1-R.x0)/430,vx:430,w:16,dmg:16,col:'#ff3b2f',los:1})}},
 dark:{init(h){h.r=0}}
};
function hzTick(dt){const h=B.hz,s=cur();if(!h||!s||!Q4.spec)return;const H=HZ[s.haz];if(!H||!H.tick)return;if(Q4.clear&&s.haz!=='beacon')return;H.tick(h,dt,!!Q4.spec.boss)}

// ---------- Vào ải ----------
Q4.onEnter.push((spec,i)=>{B.fx=[];B.flash=0;const s=spec&&spec.song!=null?SONGS[spec.song]:null;B.hz=null;
 if(!s)return;
 B.hz={type:s.haz};try{HZ[s.haz].init(B.hz,spec)}catch(e){oops(e);B.hz=null}
 if(i===0){B.intro=false}
 if(spec.boss&&boss){const k=s.hp*(typeof q4Scale==='function'?q4Scale():1),hp=Math.round(boss.max*k);
  Object.assign(boss,{song:spec.song,kind:s.id,name:s.boss,hp,max:hp,action:'song',st:'idle',t:1.5,i:-1,phase:1,z:s.ai==='meteor'?40:s.ai==='sos'?36:s.ai==='angel'?34:0,zt:s.ai==='meteor'?40:s.ai==='sos'?36:s.ai==='angel'?34:null,trail:[],anim:0});
  Q4.waves=[];B.intro=false}
});

// ---------- Móc vào vòng lặp ----------
const _upd=update;
update=function(dt){const p=player,px=p&&p.x,py=p&&p.y,idx=Q4.idx;_upd(dt);if(mode!=='play'||!Q4.spec||!player)return;
 if(B.hz&&B.hz.type==='tar'&&player===p&&Q4.idx===idx){const dx=player.x-px,dy=player.y-py;if(Math.abs(dx)+Math.abs(dy)<30&&HZ.tar.inside(B.hz,player)){player.x=px+dx*.52;player.y=py+dy*.52}}
 if(B.flash>0)B.flash-=dt;
 hzTick(dt);bossTick(dt);fxTick(dt)};
const _hit=hitBoss;
hitBoss=function(n,own){if(boss&&boss.hide)return;const was=boss&&!boss.dead;_hit.apply(this,arguments);
 if(was&&boss&&boss.dead&&boss.song!=null){const s=S_(boss);toast('BÀI HÁT ĐÃ GIẢI PHÓNG · '+s.title);B.fx=B.fx.filter(f=>f.dmg===0&&f.shape==='none'?false:!f.dmg);
  for(const e of enemies)if(!e.dead){e.hp=0;e.dead=true;kills++;burst(e.x,e.y,s.col,10)}Q4.spawns=[]}};
const _obj=ldObjective;
ldObjective=function(c,progress){const out=_obj.apply(this,arguments);c=c||ldContract;if(c&&c.song!=null&&SONGS[c.song])for(const o of out)if(o.label==='Hạ Mồm Cống')o.label='Hạ '+SONGS[c.song].bn;return out};
if(typeof u4ObjTarget==='function'){const _t=u4ObjTarget;u4ObjTarget=function(label){if(typeof label==='string'&&label.startsWith('Hạ ')&&label!=='Hạ dị thể'&&ldContract&&ldContract.song!=null)return boss&&!boss.dead?boss:null;return _t.apply(this,arguments)}}

// ---------- Vẽ: nền trời, vết trên đất, đòn báo trước, trùm, lớp phủ ----------
function rgba(h,a){h=h.replace('#','');const n=parseInt(h.length===3?h.split('').map(x=>x+x).join(''):h,16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+Math.max(0,Math.min(1,a)).toFixed(3)+')'}
function wpath(pts){ctx.beginPath();pts.forEach((p,k)=>{const q=pr(p[0],p[1],p[2]||0);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])});ctx.closePath()}
function circPts(x,y,r,z=1,n=26){const o=[];for(let k=0;k<n;k++){const a=k/n*6.283;o.push([x+Math.cos(a)*r,y+Math.sin(a)*r,z])}return o}
function shapePts(f){
 if(f.shape==='circle')return circPts(f.x,f.y,f.r);
 if(f.shape==='line'){const ux=Math.cos(f.a),uy=Math.sin(f.a),nx=-uy*f.w/2,ny=ux*f.w/2,ex=f.x+ux*f.L,ey=f.y+uy*f.L;return [[f.x+nx,f.y+ny,1],[ex+nx,ey+ny,1],[ex-nx,ey-ny,1],[f.x-nx,f.y-ny,1]]}
 if(f.shape==='fan'){const o=[[f.x,f.y,1]];for(let k=0;k<=14;k++){const a=f.a-f.span/2+f.span*k/14;o.push([f.x+Math.cos(a)*f.r,f.y+Math.sin(a)*f.r,1])}return o}
 if(f.shape==='wall'){const R=Q4.R;return [[f.wx-f.w,R.y0,1],[f.wx+f.w,R.y0,1],[f.wx+f.w,R.y1,1],[f.wx-f.w,R.y1,1]]}
 return null}
function drawFx(t){for(const f of B.fx){if(f.shape==='none'||f.delay>0)continue;const k=f.t0>0?Math.min(1,1-Math.max(0,f.t)/f.t0):1,col=f.col;
 if(f.shape==='ring'){if(!f.hot){const q=pr(f.x,f.y,2);light(q[0],q[1],30+30*k,rgba(col,.25+.3*k));wpath(circPts(f.x,f.y,f.rr));ctx.strokeStyle=rgba(col,.35+.4*k);ctx.lineWidth=2;ctx.stroke()}
  else if(!f.done){wpath(circPts(f.x,f.y,f.rr,1,40));ctx.strokeStyle=rgba(col,.95);ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle=rgba('#ffffff',.6);ctx.lineWidth=1.5;ctx.stroke()}continue}
 const pts=shapePts(f);if(!pts)continue;
 if(!f.hot){wpath(pts);ctx.fillStyle=rgba(col,f.dmg?.08+.22*k:.05+.12*k);ctx.fill();ctx.strokeStyle=rgba(col,.35+.55*k*(f.dmg?1:.6));ctx.lineWidth=f.dmg?2:1;ctx.setLineDash(f.dmg?[]:[6,6]);ctx.stroke();ctx.setLineDash([]);
  if(f.shape==='circle'&&f.dmg){wpath(circPts(f.x,f.y,f.r*k));ctx.strokeStyle=rgba(col,.85);ctx.lineWidth=1.5;ctx.stroke()}}
 else{const a=f.done?Math.max(0,f.life/.32):1;wpath(pts);ctx.fillStyle=rgba(col,(f.beam||f.shape==='wall'?.55:.45)*a);ctx.fill();ctx.strokeStyle=rgba('#ffffff',.55*a);ctx.lineWidth=1.5;ctx.stroke();
  if(f.shape==='wall'&&!f.done){const q=pr(f.wx,(Q4.R.y0+Q4.R.y1)/2,40);light(q[0],q[1],90,rgba(col,.35))}}}}
function drawOver(t){const s=cur();if(!s||!B.hz)return;
 // vệt sao/sét/lông rơi từ trên trời xuống chỗ báo trước
 for(const f of B.fx){if(f.hot||f.delay>0||!(f.meteor||f.bolt||f.feather||f.drop))continue;const k=f.t0>0?1-Math.max(0,f.t)/f.t0:1;if(k<.25)continue;const q=pr(f.x,f.y,0),h=(1-k)*360;
  if(f.meteor){ctx.strokeStyle=rgba(f.col,.85);ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(q[0]+h*.55,q[1]-h-30);ctx.lineTo(q[0]+h*.55+26,q[1]-h-62);ctx.stroke();light(q[0]+h*.55,q[1]-h-30,22,rgba(f.col,.6));ctx.fillStyle='#fff3d0';ctx.fillRect(q[0]+h*.55-3,q[1]-h-33,6,6)}
  else if(f.drop){ctx.fillStyle=rgba(f.col,.9);ctx.beginPath();ctx.arc(q[0],q[1]-h,7,0,7);ctx.fill();light(q[0],q[1]-h,16,rgba(f.col,.5))}
  else if(f.feather){ctx.save();ctx.translate(q[0]+Math.sin(t*6+f.x)*10,q[1]-h*.6);ctx.rotate(Math.sin(t*4+f.y));ctx.fillStyle='#f2efe6';ctx.fillRect(-2,-8,4,16);ctx.fillStyle='#b8b4aa';ctx.fillRect(-.5,-8,1,16);ctx.restore()}
  else if(f.bolt&&k>.82){ctx.strokeStyle='rgba(235,245,255,.9)';ctx.lineWidth=2;ctx.beginPath();let x=q[0]+30,y=0;ctx.moveTo(x,y);while(y<q[1]){y+=34;x+=(Math.random()-.5)*36;ctx.lineTo(y>=q[1]?q[0]:x,Math.min(y,q[1]))}ctx.stroke()}}
 const ty=s.haz;
 if(ty==='rain'){ctx.strokeStyle='rgba(170,205,255,.32)';ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<130;k++){const x=(k*97.3+t*60)%(VW+80)-40,y=(k*61.7+t*(520+k%7*30))%(VH+40)-20;ctx.moveTo(x,y);ctx.lineTo(x-5,y+14)}ctx.stroke()}
 if(ty==='phao'){for(let k=0;k<22;k++){const x=(k*151.7+Math.sin(t*.7+k)*30+t*14)%VW,y=(k*83.3+t*(28+k%5*6))%VH;ctx.fillStyle=k%3?'#ffd04a':'#e8322a';ctx.fillRect(x,y,3,2)}}
 if(ty==='feather'){for(let k=0;k<14;k++){const x=(k*131.1+Math.sin(t*.9+k)*40)%VW,y=(k*71.9+t*(22+k%4*7))%VH;ctx.save();ctx.translate(x,y);ctx.rotate(Math.sin(t*2+k));ctx.fillStyle='rgba(242,239,230,.55)';ctx.fillRect(-1.5,-6,3,12);ctx.restore()}}
 if(ty==='sweep'){ctx.fillStyle='rgba(120,10,0,.10)';ctx.fillRect(0,0,VW,VH);for(let k=0;k<26;k++){const x=(k*117.3+t*20)%VW,y=(k*57.1+t*(16+k%6*5))%VH;ctx.fillStyle='rgba(60,50,48,.55)';ctx.fillRect(x,y,2,2)}}
 if(ty==='meteor'){ctx.fillStyle='rgba(255,120,40,.05)';ctx.fillRect(0,0,VW,VH)}
 if(ty==='dark'&&player){const q=pr(player.x,player.y,30),bossNear=boss&&!boss.dead&&boss.awake,r0=bossNear?120:135,r1=bossNear?250:290;const g=ctx.createRadialGradient(q[0],q[1],r0,q[0],q[1],r1);g.addColorStop(0,'rgba(2,2,4,0)');g.addColorStop(1,'rgba(2,2,4,.9)');ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH)}
 if(B.flash>0){ctx.fillStyle='rgba(230,240,255,'+(B.flash*2.6).toFixed(3)+')';ctx.fillRect(0,0,VW,VH)}}
// Nền trời phía sau mỗi bản đồ
const _bd=q4Backdrop;
q4Backdrop=function(t){_bd.apply(this,arguments);const s=cur();if(!s)return;const R=Q4.R,W2=R.x1-R.x0;try{
 if(s.haz==='wire'&&!stage){for(let k=0;k<16;k++){const x=R.x0-150+hash(k,3)*(W2+300),x2=x+120+hash(k,5)*260;q4Wire([x,R.y0-40-hash(k,7)*120,150+hash(k,2)*60],[x2,R.y0-30-hash(k,9)*120,140+hash(k,4)*70],k%5?'#0c1210':'#1d3a2c',16+hash(k,6)*20)}
  for(let k=0;k<3;k++){const x=R.x0+120+k*(W2-200)/2;box3(x,R.y0-70,0,8,8,190,'#3a3430','#241f1c','#4a4440');box3(x-14,R.y0-74,150,36,16,22,'#4a524e','#2a302d','#5a625e');const q=pr(x+4,R.y0-66,172);light(q[0],q[1],26,Math.sin(t*9+k)>.6?'#7dffb066':'#7dffb022')}}
 if(s.haz==='rain'){for(let k=0;k<6;k++){const q=pr(R.x0-200+k*(W2+400)/6,R.y0-260,260);ctx.fillStyle='rgba(30,38,54,.65)';ctx.beginPath();ctx.ellipse(q[0],q[1],150,34,0,0,7);ctx.fill()}}
 if(s.haz==='phao'&&!stage){for(let r=0;r<2;r++)for(let x=R.x0+30;x<R.x1;x+=70){const q=pr(x,R.y0-30-r*60,128+r*20);ctx.fillStyle='#c8322a';ctx.beginPath();ctx.ellipse(q[0],q[1]+Math.sin(t*2+x)*2,7,9,0,0,7);ctx.fill();ctx.fillStyle='#ffd04a';ctx.fillRect(q[0]-4,q[1]-10,8,2);ctx.fillRect(q[0]-1,q[1]+8,2,6);light(q[0],q[1],20,'#ff6a3a33')}
  for(let k=0;k<5;k++){const q=pr(R.x0+k*W2/4,R.y0-120,60);ctx.fillStyle='#3a2a1a';ctx.fillRect(q[0]-2,q[1],4,50);for(let j=0;j<16;j++){ctx.fillStyle=j%3?'#ffd04a':'#ffe68a';ctx.fillRect(q[0]-22+hash(k,j)*44,q[1]-18+hash(j,k)*30,3,3)}}}
 if(s.haz==='meteor'){const a=pr(R.x0-200,R.y0-300,300),b2=pr(R.x1+200,R.y0-230,300);ctx.strokeStyle='rgba(255,150,60,.75)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(a[0],a[1]);for(let k=1;k<=12;k++){const u=k/12;ctx.lineTo(a[0]+(b2[0]-a[0])*u+(k%2?8:-8),a[1]+(b2[1]-a[1])*u+(k%2?-10:10))}ctx.stroke();light((a[0]+b2[0])/2,(a[1]+b2[1])/2,160,'rgba(255,110,40,.18)');
  for(let k=0;k<4;k++){const u=(t*.25+k*.27)%1,q=pr(R.x0+hash(k,1)*W2,R.y0-260,300-u*200);ctx.strokeStyle='rgba(255,210,150,'+(.6*(1-u)).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(q[0]+18,q[1]-22);ctx.stroke()}}
 if(s.haz==='beacon'){const q=pr(R.x1-160,R.y0-260,40);ctx.fillStyle='#1a2230';ctx.beginPath();ctx.moveTo(q[0]-10,q[1]);ctx.lineTo(q[0]-6,q[1]-110);ctx.lineTo(q[0]+6,q[1]-110);ctx.lineTo(q[0]+10,q[1]);ctx.fill();const on=Math.sin(t*2.2)>.3;ctx.fillStyle=on?'#fff6c8':'#444';ctx.fillRect(q[0]-5,q[1]-120,10,9);if(on){const a=t*1.4;ctx.fillStyle='rgba(255,246,200,.08)';ctx.beginPath();ctx.moveTo(q[0],q[1]-115);ctx.lineTo(q[0]+Math.cos(a)*420,q[1]-115+Math.sin(a)*60-20);ctx.lineTo(q[0]+Math.cos(a+.18)*420,q[1]-115+Math.sin(a+.18)*60+20);ctx.fill()}}
 if(s.haz==='feather'&&!stage){for(let k=0;k<2;k++){const x=R.x0+160+k*(W2-320);box3(x,R.y0-110,0,6,6,230,'#5a5a60','#3a3a40','#6a6a70');for(let j=0;j<5;j++){const q=pr(x+3,R.y0-107,90+j*30);ctx.strokeStyle='#6a6a70';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(q[0]-14+j*2,q[1]);ctx.lineTo(q[0]+14-j*2,q[1]);ctx.stroke()}const q=pr(x+3,R.y0-107,236);light(q[0],q[1],14,Math.sin(t*3+k)>0?'#ff4a3a88':'#ff4a3a22')}}
 if(s.haz==='sweep'){const q=pr((R.x0+R.x1)/2,R.y0-260,200);light(q[0],q[1],420,'rgba(255,60,30,.13)');for(let k=0;k<4;k++){const sx=pr(R.x0+k*W2/3,R.y0-200,0);ctx.fillStyle='rgba(40,28,26,.5)';ctx.beginPath();ctx.ellipse(sx[0],sx[1]-120-Math.sin(t+k)*10,30,120,0,0,7);ctx.fill()}}
 }catch(e){oops(e)}};
// Vết trên mặt đất (vẽ trước tường sau)
const _bw=q4BackWall;
q4BackWall=function(t){try{const s=cur(),h=B.hz;if(s&&h)deco(s,h,t)}catch(e){oops(e)}return _bw.apply(this,arguments)};
function deco(s,h,t){const R=Q4.R,W2=R.x1-R.x0,Hh=R.y1-R.y0;
 if(s.haz==='wire')for(const w of h.wires){const pts=[];for(let k=0;k<=10;k++){const u=k/10;pts.push(pr(w.x+Math.cos(w.a)*w.L*u+Math.sin(u*9+w.x)*4,w.y+Math.sin(w.a)*w.L*u+Math.cos(u*7)*4,1))}ctx.strokeStyle='#0a0d0c';ctx.lineWidth=4;ctx.beginPath();pts.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();ctx.strokeStyle='#2c4a3a';ctx.lineWidth=1.5;ctx.stroke();const e=pts[pts.length-1];if(Math.sin(t*13+w.x)>.7){light(e[0],e[1],14,'#7dffb099');ctx.fillStyle='#d8ffe8';ctx.fillRect(e[0]-1,e[1]-1,3,3)}}
 if(s.haz==='rain')for(const o of h.pud){wpath(circPts(o.x,o.y,o.r,0,18));ctx.fillStyle='rgba(90,120,160,.22)';ctx.fill();const r=(t*28+o.x)%o.r;wpath(circPts(o.x,o.y,r,0,18));ctx.strokeStyle='rgba(190,215,255,'+(.35*(1-r/o.r)).toFixed(2)+')';ctx.lineWidth=1;ctx.stroke()}
 if(s.haz==='tar')for(const o of h.pools){const pts=[];for(let k=0;k<22;k++){const a=k/22*6.283,j=1+Math.sin(a*3+o.x)*.08;pts.push([o.x+Math.cos(a)*o.rx*j,o.y+Math.sin(a)*o.ry*j,0])}wpath(pts);ctx.fillStyle='#050806';ctx.fill();ctx.strokeStyle='rgba(182,255,74,.25)';ctx.lineWidth=1.5;ctx.stroke();const q=pr(o.x+Math.sin(t+o.y)*o.rx*.4,o.y,1);ctx.fillStyle='rgba(182,255,74,.18)';ctx.fillRect(q[0]-8,q[1],16,1.5)}
 if(s.haz==='phao'){for(let k=0;k<40;k++){const x=R.x0+30+hash(k,41)*(W2-60),y=R.y0+30+hash(k,43)*(Hh-60);if(clearAt(x,y,4))ground(x,y,4,3,k%3?'#c8322a66':'#ffd04a55')}
  for(const st of h.str){if(st.lit)continue;for(let k=0;k<=12;k++){const x=st.x+Math.cos(st.a)*st.L*k/12,y=st.y+Math.sin(st.a)*st.L*k/12,q=pr(x,y,2);ctx.fillStyle='#b8201a';ctx.fillRect(q[0]-3,q[1]-2,6,4);ctx.fillStyle='#ffd04a';ctx.fillRect(q[0]-3,q[1]-2,6,1)}const q=pr(st.x,st.y,4);if(Math.sin(t*10)>0){ctx.fillStyle='#ffe0a0';ctx.fillRect(q[0]-1,q[1]-4,2,2)}}}
 if(s.haz==='meteor')for(let k=0;k<6;k++){const x=R.x0+60+hash(k,51)*(W2-120),y=R.y0+60+hash(k,53)*(Hh-120);if(!clearAt(x,y,10))continue;wpath(circPts(x,y,26+hash(k,5)*14,0,14));ctx.fillStyle='rgba(16,10,8,.55)';ctx.fill();const q=pr(x,y,1);light(q[0],q[1],18,'rgba(255,120,40,'+(.18+.1*Math.sin(t*3+k)).toFixed(2)+')')}
 if(s.haz==='beacon'&&h.on){const q=pr(h.x,h.y,0);ctx.fillStyle='#3a4250';ctx.fillRect(q[0]-6,q[1]-34,12,34);ctx.fillStyle=h.heal?'#c8ffd8':'#9ad8ff';ctx.fillRect(q[0]-8,q[1]-42,16,9);light(q[0],q[1]-38,30,h.heal?'#a8ffc888':'#9ad8ff55');
  const pts=[[h.x,h.y,1]];for(let k=0;k<=8;k++){const a=h.a-.3+.6*k/8;pts.push([h.x+Math.cos(a)*270,h.y+Math.sin(a)*270,1])}wpath(pts);const g=h.heal?.2:.12;ctx.fillStyle='rgba(168,255,200,'+g+')';ctx.fill();ctx.strokeStyle='rgba(168,255,200,.28)';ctx.lineWidth=1;ctx.stroke()}
 if(s.haz==='feather')for(let k=0;k<18;k++){const x=R.x0+40+hash(k,61)*(W2-80),y=R.y0+40+hash(k,63)*(Hh-80);if(!clearAt(x,y,4))continue;const q=pr(x,y,1);ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(hash(k,7)*6);ctx.fillStyle='rgba(225,222,214,.55)';ctx.fillRect(-1.5,-6,3,12);ctx.restore()}
 if(s.haz==='sweep'){for(let k=0;k<7;k++){const x=R.x0+50+hash(k,71)*(W2-100),y=R.y0+50+hash(k,73)*(Hh-100);const q=pr(x,y,1);ctx.strokeStyle='rgba(10,4,4,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(q[0],q[1]);for(let j=0;j<5;j++)ctx.lineTo(q[0]+(hash(k,j)-.5)*60,q[1]+(hash(j,k)-.5)*24);ctx.stroke()}
  for(let x=R.x0+20;x<R.x1-20;x+=26){const q=pr(x,R.y0+8,1);ctx.fillStyle=(x/26|0)%2?'#d8b13a55':'#1a141455';ctx.fillRect(q[0],q[1],14,4)}}
 if(s.haz==='dark')for(let k=0;k<12;k++){const x=R.x0+40+hash(k,81)*(W2-80),y=R.y0+40+hash(k,83)*(Hh-80);if(clearAt(x,y,6))ground(x,y,10,7,'rgba(200,200,215,.12)')}
 if(s.haz==='wire'&&!stage)for(let k=0;k<5;k++){const x=R.x0+80+hash(k,91)*(W2-160),y=R.y0+60+hash(k,93)*(Hh-120);if(!clearAt(x,y,20))continue;for(let j=0;j<12;j++){const a=j*.55,q=pr(x+Math.sin(a)*12,y+j*3-18,1);ctx.fillStyle=j%2?'rgba(125,255,176,.22)':'rgba(255,84,112,.2)';ctx.fillRect(q[0],q[1],3,2)}}
}
const _dg=drawGround;
drawGround=function(t){_dg.apply(this,arguments);if(mode==='play'||mode==='pause'||mode==='dying')try{drawFx(t)}catch(e){oops(e)}};
const _dr=draw;
draw=function(t){_dr.apply(this,arguments);if(mode==='play'||mode==='pause'||mode==='dying'){try{drawOver(t)}catch(e){oops(e)}}};

// ---------- Hình vẽ 9 trùm (vector, không ảnh) ----------
function body(b,t,X,Y){const s=S_(b),c=s.col,c2=s.col2;
 switch(s.ai){
 case 'helix':{const H=150,ph=b.phase>1;ctx.fillStyle='#262b2a';ctx.fillRect(X-20,Y-14,40,14);ctx.fillStyle='#3d4442';ctx.fillRect(X-20,Y-17,40,4);
  const A=[],Bp=[];for(let y=0;y<=H;y+=5){const a=t*2.6+y*.075;A.push([X+Math.sin(a)*21,Y-17-y,Math.cos(a)]);Bp.push([X-Math.sin(a)*21,Y-17-y,-Math.cos(a)])}
  for(let k=0;k<A.length;k+=3){const g=ph?.95:.7;ctx.strokeStyle=(k/3)%2?rgba(c,g):rgba(c2,g);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(A[k][0],A[k][1]);ctx.lineTo(Bp[k][0],Bp[k][1]);ctx.stroke()}
  for(const S of [A,Bp])for(let k=1;k<S.length;k++){const d=S[k][2];ctx.strokeStyle='#070908';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(S[k-1][0],S[k-1][1]);ctx.lineTo(S[k][0],S[k][1]);ctx.stroke();ctx.strokeStyle=d>0?'#4a524e':'#262b29';ctx.lineWidth=3.5;ctx.stroke()}
  const ty=Y-17-H-34;ctx.fillStyle='#0b0d0c';ctx.fillRect(X-22,ty-2,44,38);ctx.fillStyle='#bdb8a8';ctx.fillRect(X-20,ty,40,34);ctx.fillStyle='#e8e4d6';ctx.beginPath();ctx.arc(X,ty+15,11,0,7);ctx.fill();ctx.strokeStyle='#111';ctx.lineWidth=1.5;ctx.stroke();
  const sp=t*(ph?14:7);ctx.strokeStyle='#c8322a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X-Math.cos(sp)*9,ty+15-Math.sin(sp)*2);ctx.lineTo(X+Math.cos(sp)*9,ty+15+Math.sin(sp)*2);ctx.stroke();
  ctx.fillStyle='#1a1a1a';ctx.font='bold 8px monospace';ctx.textAlign='center';ctx.fillText('444',X,ty+31);light(X,ty+15,30,rgba(c,ph?.45:.25));
  if(Math.sin(t*17)>(ph?.2:.6)){const k=Math.floor(t*30)%A.length;ctx.fillStyle='#e8fff0';ctx.fillRect(A[k][0]-1,A[k][1]-1,3,3);light(A[k][0],A[k][1],12,rgba(c,.8))}return H+40}
 case 'hook':{const bob=Math.sin(t*2)*3,cx=X,cy=Y-112+bob;ctx.lineCap='round';
  const qp=()=>{ctx.beginPath();ctx.arc(cx,cy,34,Math.PI*1.05,Math.PI*.5,false);ctx.lineTo(cx,Y-56+bob)};
  light(cx,cy,70,rgba(c,.16));qp();ctx.strokeStyle=rgba(c,.75);ctx.lineWidth=26;ctx.stroke();qp();ctx.strokeStyle='#05070b';ctx.lineWidth=22;ctx.stroke();qp();ctx.strokeStyle='#2c3d5c';ctx.lineWidth=15;ctx.stroke();qp();ctx.strokeStyle='#6a86b4';ctx.lineWidth=3;ctx.stroke();
  ctx.strokeStyle='#9aa8c0';ctx.lineWidth=1.5;for(let k=0;k<8;k++){const a=Math.PI*1.05+k*(Math.PI*1.45/7);ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*26,cy+Math.sin(a)*26);ctx.lineTo(cx+Math.cos(a)*46,cy+Math.sin(a)*46);ctx.stroke()}
  const hx=cx+Math.cos(Math.PI*1.05)*34,hy=cy+Math.sin(Math.PI*1.05)*34+6;ctx.fillStyle='#05070b';ctx.beginPath();ctx.ellipse(hx,hy,12,14,0,0,7);ctx.fill();ctx.fillStyle='#dfe6f2';ctx.beginPath();ctx.ellipse(hx+1,hy+1,8,10,0,0,7);ctx.fill();ctx.fillStyle='#0b0f18';ctx.fillRect(hx-4,hy-2,2,4);ctx.fillRect(hx+3,hy-2,2,4);
  ctx.lineCap='butt';const dy=Y-24+Math.sin(t*3)*4;light(cx,dy,36,rgba(c,.5));ctx.fillStyle='#05070b';ctx.beginPath();ctx.arc(cx,dy,13,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(cx,dy,10,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(cx-3,dy-3,3,0,7);ctx.fill();
  ctx.fillStyle=rgba(c,.8);for(let k=0;k<6;k++){const u=(t*1.4+k*.17)%1;ctx.fillRect(cx-38+k*15,cy+8+u*70,1.5,6)}return 170}
 case 'snake':{const tr=b.trail||[],n=12;for(let k=n;k>=1;k--){const p=tr[Math.min(tr.length-1,k*4)]||b,q=pr(p.x,p.y,9+Math.sin(t*6-k*.6)*3),r=Math.max(7,16-k*.7);ctx.fillStyle=rgba(c,.55);ctx.beginPath();ctx.ellipse(q[0],q[1],r+3.5,r*.8+3.5,0,0,7);ctx.fill();ctx.fillStyle='#050705';ctx.beginPath();ctx.ellipse(q[0],q[1],r+2,r*.8+2,0,0,7);ctx.fill();ctx.fillStyle=k%3===0?'#2c3a22':'#192017';ctx.beginPath();ctx.ellipse(q[0],q[1],r,r*.8,0,0,7);ctx.fill();ctx.fillStyle=k%3===0?rgba(c,.75):'#2c3626';ctx.fillRect(q[0]-r*.5,q[1]-r*.55,r,2);ctx.fillStyle='#0a0c0a';ctx.beginPath();ctx.moveTo(q[0]-3,q[1]-r*.7);ctx.lineTo(q[0],q[1]-r*.7-6);ctx.lineTo(q[0]+3,q[1]-r*.7);ctx.fill()}
  const a=b.dir||0,q0=pr(b.x,b.y,14),q1=pr(b.x+Math.cos(a)*10,b.y+Math.sin(a)*10,14),dx=q1[0]-q0[0],dy=q1[1]-q0[1],L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,nx=-uy,ny=ux;
  const P=(f,s)=>[q0[0]+ux*f+nx*s,q0[1]+uy*f+ny*s];light(q0[0],q0[1],44,rgba(c,.22));ctx.fillStyle=rgba(c,.6);ctx.beginPath();[P(-17,-18),P(16,-15),P(34,0),P(16,15),P(-17,18)].forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();ctx.fillStyle='#050705';ctx.beginPath();[P(-14,-15),P(14,-12),P(30,0),P(14,12),P(-14,15)].forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();
  ctx.fillStyle='#1c2418';ctx.beginPath();[P(-11,-11),P(12,-9),P(26,0),P(12,9),P(-11,11)].forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();
  for(const s2 of [-1,1]){const e=P(14,s2*6);ctx.fillStyle=c;ctx.fillRect(e[0]-3,e[1]-1,6,2);light(e[0],e[1],10,rgba(c,.6))}if(b.dash||b.st==='act'){const m=P(30,0);ctx.fillStyle='#e8e4d6';ctx.fillRect(m[0]-1,m[1]-4,2,4);ctx.fillRect(m[0]-1,m[1]+1,2,4)}return 50}
 case 'lion':{const z=b.z||0;ctx.fillStyle='#0b0b0d';for(const lx of [-34,-14,10,28]){ctx.fillRect(X+lx,Y-26,6,26);ctx.fillStyle='#2a2a30';ctx.fillRect(X+lx-2,Y-5,10,5);ctx.fillStyle='#0b0b0d'}
  ctx.fillStyle='#7a1e18';ctx.beginPath();ctx.moveTo(X-8,Y-60-z*.2);ctx.quadraticCurveTo(X-60,Y-70,X-86,Y-40);ctx.lineTo(X-80,Y-22);ctx.quadraticCurveTo(X-40,Y-30,X+10,Y-26);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ffd04a';for(let k=0;k<10;k++)ctx.fillRect(X-82+k*9,Y-24+Math.sin(t*8+k)*2,3,8);ctx.fillStyle='#a0302a';for(let k=0;k<5;k++)ctx.fillRect(X-70+k*14,Y-52+(k%2)*6,8,5);
  const hx=X+18,hy=Y-80-z*.3;ctx.fillStyle='#0b0b0d';ctx.beginPath();ctx.ellipse(hx,hy,44,36,0,0,7);ctx.fill();ctx.fillStyle='#c8322a';ctx.beginPath();ctx.ellipse(hx,hy,41,33,0,0,7);ctx.fill();
  ctx.strokeStyle=c2;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(hx,hy,41,33,0,Math.PI*1.1,Math.PI*1.9);ctx.stroke();ctx.strokeStyle='#8a1e18';ctx.lineWidth=1;for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(hx+k*9,hy-30);ctx.lineTo(hx+k*9+2,hy+4);ctx.stroke()}
  ctx.fillStyle='#e8eef2';ctx.beginPath();ctx.arc(hx+2,hy-16,7,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(hx,hy-19,3,3);ctx.fillStyle=c2;ctx.beginPath();ctx.moveTo(hx-4,hy-30);ctx.lineTo(hx+2,hy-48);ctx.lineTo(hx+8,hy-30);ctx.fill();
  const bl=Math.sin(t*1.3)>.96;for(const ex of [-16,18]){ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(hx+ex,hy-2,9,bl?1:8,0,0,7);ctx.fill();if(!bl){ctx.fillStyle='#111';ctx.beginPath();ctx.arc(hx+ex+2,hy-1,4,0,7);ctx.fill()}ctx.fillStyle=c2;ctx.fillRect(hx+ex-10,hy-12,20,3)}
  const jaw=b.st==='act'?6+Math.abs(Math.sin(t*14))*6:2+Math.abs(Math.sin(t*4))*3;ctx.fillStyle='#2a0a08';ctx.fillRect(hx-18,hy+16,36,jaw);ctx.fillStyle='#fff';for(let k=0;k<6;k++)ctx.fillRect(hx-16+k*6,hy+16,3,3);ctx.fillStyle='#c8322a';ctx.fillRect(hx-22,hy+16+jaw,44,8);
  ctx.fillStyle='#f6f2e8';for(let k=0;k<9;k++){ctx.fillRect(hx-46+(k%3),hy-20+k*5,6,2);ctx.fillRect(hx+40-(k%3),hy-20+k*5,6,2)}return 140}
 case 'meteor':{const cy=Y-36,ph=b.phase>1;light(X,cy,ph?110:90,rgba(c,.5));
  for(let k=0;k<8;k++){const u=(t*1.6+k*.125)%1;ctx.fillStyle=rgba(k%2?c:c2,.7*(1-u));ctx.fillRect(X-26-u*50+Math.sin(k*3)*14,cy-10+Math.cos(k*5)*16-u*14,4+(1-u)*5,4+(1-u)*5)}
  const pts=[];for(let k=0;k<11;k++){const a=k/11*6.283+t*.4,r=32+hash(k,b.kind?b.kind.length:3)*14;pts.push([X+Math.cos(a)*r,cy+Math.sin(a)*r*.9])}
  ctx.fillStyle='#0b0706';ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0]*1.06-X*.06,p[1]*1.06-cy*.06):ctx.moveTo(p[0]*1.06-X*.06,p[1]*1.06-cy*.06));ctx.closePath();ctx.fill();
  ctx.fillStyle='#3a2418';ctx.beginPath();pts.forEach((p,k)=>k?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();ctx.strokeStyle=rgba(c,.85);ctx.lineWidth=2;ctx.stroke();
  ctx.strokeStyle=ph?'#ffe08a':c;ctx.lineWidth=2;for(let k=0;k<5;k++){ctx.beginPath();ctx.moveTo(X,cy);const a=k*1.3+t*.4;ctx.lineTo(X+Math.cos(a)*16,cy+Math.sin(a)*12);ctx.lineTo(X+Math.cos(a+.3)*28,cy+Math.sin(a+.3)*22);ctx.stroke()}
  ctx.fillStyle='#fff1c8';ctx.beginPath();ctx.arc(X,cy,5+Math.sin(t*9),0,7);ctx.fill();
  ctx.strokeStyle='#6a6a70';ctx.lineWidth=2;ctx.beginPath();ctx.arc(X+22,cy-26,16,Math.PI*.9,Math.PI*1.7);ctx.stroke();ctx.beginPath();ctx.moveTo(X+18,cy-18);ctx.lineTo(X+30,cy-40);ctx.stroke();
  for(let k=0;k<4;k++){const a=t*2+k*1.57,ox=Math.cos(a)*52,oy=Math.sin(a)*18;ctx.fillStyle=Math.sin(a)>0?'#3a2418':'#1a100c';ctx.fillRect(X+ox-3,cy+oy-3,7,6)}return 80}
 case 'sos':{const cy=Y-62,sw=Math.sin(t*1.2)*3;ctx.strokeStyle='#2a2e36';ctx.lineWidth=2;for(const cx2 of [-10,0,10]){ctx.beginPath();ctx.moveTo(X+cx2,cy+34);for(let k=0;k<8;k++)ctx.lineTo(X+cx2+Math.sin(t*2+k+cx2)*2,cy+34+k*5);ctx.stroke()}
  ctx.fillStyle='#0d1118';ctx.beginPath();ctx.moveTo(X-26+sw,cy-44);ctx.lineTo(X+26+sw,cy-44);ctx.lineTo(X+18+sw,cy-56);ctx.lineTo(X-18+sw,cy-56);ctx.fill();ctx.fillRect(X-4+sw,cy-64,8,8);
  ctx.fillStyle='rgba(154,216,255,.14)';ctx.fillRect(X-24+sw,cy-44,48,78);const g=.55+.35*Math.sin(t*5);ctx.fillStyle=rgba('#e8f6ff',g);ctx.beginPath();ctx.ellipse(X+sw,cy-16,9,10,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(X-12+sw,cy+28);ctx.quadraticCurveTo(X+sw,cy-12,X+12+sw,cy+28);ctx.fill();ctx.fillStyle='#0d1118';ctx.fillRect(X-5+sw,cy-18,3,3);ctx.fillRect(X+2+sw,cy-18,3,3);
  ctx.strokeStyle='#0d1118';ctx.lineWidth=3;for(let k=-2;k<=2;k++){ctx.beginPath();ctx.moveTo(X+k*12+sw,cy-44);ctx.lineTo(X+k*12+sw,cy+34);ctx.stroke()}ctx.fillStyle='#0d1118';ctx.fillRect(X-27+sw,cy+32,54,6);light(X+sw,cy-8,60,rgba(c,.28));
  const on=b.st==='act';ctx.fillStyle=on?c2:'#5a3030';ctx.fillRect(X-6+sw,cy-56,12,6);if(on)light(X+sw,cy-53,26,rgba(c2,.7));
  if(b.morse!=null&&b.st==='act'){const sym='···–––···';ctx.font='bold 16px monospace';ctx.textAlign='center';for(let k=0;k<9;k++){ctx.fillStyle=k<b.morse?c2:'rgba(200,210,230,.35)';ctx.fillText(sym[k],X-40+k*10,cy-74)}}return 140}
 case 'angel':{const cy=Y-70,ph=b.phase>1,fl=Math.sin(t*2.4);
  ctx.save();ctx.translate(X-10,cy-10);ctx.rotate(-.5+fl*.12);for(let k=0;k<6;k++){ctx.fillStyle=k%2?'#8a9098':'#a8aeb6';ctx.fillRect(-76+k*4,-6+k*7,72-k*6,8);ctx.fillStyle='#5a6068';for(let j=0;j<6;j++)ctx.fillRect(-74+k*4+j*11,-6+k*7,1.5,8)}ctx.restore();
  ctx.save();ctx.translate(X+14,cy-8);ctx.rotate(.35-fl*.08);ctx.strokeStyle='#3a3e44';ctx.lineWidth=2;ctx.beginPath();ctx.arc(34,0,30,0,7);ctx.stroke();ctx.fillStyle='#c8ccd2';const sp=t*(ph?12:6);for(let k=0;k<3;k++){ctx.save();ctx.translate(34,0);ctx.rotate(sp+k*2.09);ctx.beginPath();ctx.ellipse(14,0,14,5,0,0,7);ctx.fill();ctx.restore()}ctx.fillStyle='#2a2e34';ctx.beginPath();ctx.arc(34,0,4,0,7);ctx.fill();ctx.restore();
  ctx.fillStyle='#0c0c0e';ctx.beginPath();ctx.ellipse(X,cy+8,15,30,0,0,7);ctx.fill();ctx.fillStyle='#d8d4cc';ctx.beginPath();ctx.ellipse(X,cy+8,12,27,0,0,7);ctx.fill();ctx.strokeStyle='#8a867e';ctx.lineWidth=1;for(let k=0;k<5;k++){ctx.beginPath();ctx.moveTo(X-9,cy-4+k*6);ctx.quadraticCurveTo(X,cy-1+k*6,X+9,cy-4+k*6);ctx.stroke()}
  ctx.fillStyle='#0c0c0e';ctx.beginPath();ctx.ellipse(X+2,cy-28,10,12,.25,0,7);ctx.fill();ctx.fillStyle='#ece8e0';ctx.beginPath();ctx.ellipse(X+2,cy-28,8,10,.25,0,7);ctx.fill();ctx.strokeStyle='#6a665e';ctx.beginPath();ctx.moveTo(X-2,cy-30);ctx.lineTo(X+1,cy-27);ctx.lineTo(X-1,cy-22);ctx.stroke();ctx.fillStyle='#3a3630';ctx.fillRect(X-1,cy-29,3,1);ctx.fillRect(X+5,cy-29,3,1);
  ctx.fillStyle='#0c0c0e';ctx.fillRect(X-8,cy+34,5,18);ctx.fillRect(X+4,cy+34,5,14);
  const hf=Math.sin(t*23)>(ph?-.2:.4);ctx.strokeStyle=hf?c2:'rgba(255,204,102,.25)';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(X+2,cy-48,18,5,0,.5,5.9);ctx.stroke();if(hf)light(X+2,cy-48,26,rgba(c2,.45));return 140}
 case 'doom':{const ph=b.phase>1;ctx.fillStyle='#16110f';ctx.fillRect(X-24,Y-12,48,12);ctx.fillStyle='#3a3230';ctx.fillRect(X-5,Y-170,10,160);ctx.fillStyle='#4a3e38';ctx.fillRect(X-16,Y-70,32,22);ctx.fillStyle='#2a2220';ctx.fillRect(X-14,Y-66,28,4);
  const horn=(x,y,dir,s)=>{ctx.fillStyle='#0c0a0a';ctx.beginPath();ctx.moveTo(x,y-5*s);ctx.lineTo(x+dir*30*s,y-14*s);ctx.lineTo(x+dir*30*s,y+14*s);ctx.lineTo(x,y+5*s);ctx.fill();ctx.fillStyle='#b8b8b0';ctx.beginPath();ctx.moveTo(x,y-3*s);ctx.lineTo(x+dir*28*s,y-12*s);ctx.lineTo(x+dir*28*s,y+12*s);ctx.lineTo(x,y+3*s);ctx.fill();ctx.fillStyle='#2a2a2a';ctx.beginPath();ctx.ellipse(x+dir*28*s,y,3*s,12*s,0,0,7);ctx.fill()};
  horn(X,Y-150,1,1);horn(X,Y-150,-1,1);horn(X,Y-118,1,.85);horn(X,Y-112,-1,.9);horn(X,Y-88,1,.7);
  const on=Math.sin(t*(ph?16:9))>0;for(const [sx,sy] of [[-12,-176],[12,-176]]){ctx.fillStyle=(sx<0?on:!on)?c:'#4a1410';ctx.fillRect(X+sx-5,Y+sy,10,8);if(sx<0?on:!on)light(X+sx,Y+sy+4,30,rgba(c,.6))}
  ctx.save();ctx.translate(X+6,Y-100);ctx.rotate(-.6+Math.sin(t*1.5)*.12+(b.st==='act'?Math.sin(t*20)*.08:0));ctx.fillStyle='#2a2422';ctx.fillRect(0,-3,70,6);ctx.fillStyle='#8a8478';ctx.beginPath();ctx.moveTo(66,-6);ctx.lineTo(110,-30);ctx.lineTo(118,-22);ctx.lineTo(74,8);ctx.closePath();ctx.fill();ctx.fillStyle='#c8322a';ctx.fillRect(80,-14,22,6);ctx.restore();
  return 190}
 case 'reaper':{const a=b.fade>0?.35+.4*Math.abs(Math.sin(t*30)):b.phase>1?.75+.25*Math.sin(t*7):1;ctx.globalAlpha*=a;const cy=Y-12;
  ctx.fillStyle='#08080a';ctx.beginPath();ctx.moveTo(X-8,cy-150);ctx.quadraticCurveTo(X-34,cy-90,X-30,cy-6);for(let k=0;k<7;k++)ctx.lineTo(X-30+k*10,cy-(k%2?12:0)+Math.sin(t*5+k)*3);ctx.quadraticCurveTo(X+30,cy-90,X+8,cy-150);ctx.closePath();ctx.fill();
  ctx.fillStyle='#17171c';ctx.beginPath();ctx.moveTo(X-4,cy-140);ctx.quadraticCurveTo(X-26,cy-90,X-22,cy-12);ctx.lineTo(X+20,cy-12);ctx.quadraticCurveTo(X+24,cy-90,X+4,cy-140);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(140,140,170,.35)';ctx.lineWidth=1;for(let k=0;k<4;k++){ctx.beginPath();ctx.moveTo(X-14+k*8,cy-110);ctx.quadraticCurveTo(X-16+k*9,cy-60,X-18+k*10,cy-16);ctx.stroke()}
  ctx.fillStyle='#08080a';ctx.beginPath();ctx.ellipse(X,cy-146,17,21,0,0,7);ctx.fill();ctx.fillStyle='#e8e8ee';ctx.beginPath();ctx.ellipse(X+2,cy-144,10,14,0,0,7);ctx.fill();ctx.fillStyle='#0a0a0e';ctx.fillRect(X-4,cy-148,5,2);ctx.fillRect(X+4,cy-148,5,2);
  ctx.save();ctx.translate(X+20,cy-70);ctx.rotate(-.15+(b.st==='act'?Math.sin(t*9)*.25:Math.sin(t)*.05));ctx.fillStyle='#2a2622';ctx.fillRect(-2,-96,4,150);ctx.fillStyle='#9aa0a8';ctx.beginPath();ctx.moveTo(0,-96);ctx.quadraticCurveTo(-60,-110,-84,-74);ctx.lineTo(-70,-78);ctx.quadraticCurveTo(-46,-96,0,-86);ctx.closePath();ctx.fill();
  ctx.fillStyle='#1f4f9a';ctx.fillRect(-58,-100,34,12);ctx.fillStyle='#e8eef8';ctx.fillRect(-55,-95,28,2);ctx.restore();ctx.globalAlpha=1;return 175}}
 return 120}
const FLIP=new Set(['lion','angel','meteor','doom','reaper']);
const _db=drawBoss25;
drawBoss25=function(b,t){if(!b||b.song==null)return _db.apply(this,arguments);if(b.hide){const q=pr(b.x,b.y,1);ctx.strokeStyle=rgba(S_(b).col,.4);ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q[0],q[1],18+Math.sin(t*8)*4,8,0,0,7);ctx.stroke();return}
 const s=S_(b),z=b.z||0,q=pr(b.x,b.y,z),face=player.x<b.x?-1:1;shadow3(b.x,b.y,s.ai==='snake'?22:s.ai==='doom'?40:34);
 if(z>40){const g=pr(b.x,b.y,0);ctx.strokeStyle=rgba(s.col,.3);ctx.setLineDash([3,5]);ctx.beginPath();ctx.moveTo(g[0],g[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();ctx.setLineDash([])}
 ctx.save();if(face<0&&FLIP.has(s.ai)){ctx.translate(q[0],0);ctx.scale(-1,1);ctx.translate(-q[0],0)}let H=120;try{H=body(b,t,q[0],q[1])}catch(e){oops(e)}ctx.restore();ctx.globalAlpha=1;
 if(b.say){ctx.font='900 italic 26px QPunk, sans-serif';ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='#120404';const sh=Math.sin(t*40)*2;ctx.strokeText(b.say.txt,q[0]+sh,q[1]-H-30);ctx.fillStyle=s.col;ctx.fillText(b.say.txt,q[0]+sh,q[1]-H-30)}
 if(b.flash){light(q[0],q[1]-H*.5,H*.55,'rgba(255,255,255,.45)')}if(b.frozen)light(q[0],q[1]-H*.5,H*.5,'#ceefff66');
 if(b.stun>0){for(let k=0;k<3;k++){const a=t*5+k*2.1;ctx.fillStyle='#ffe36a';ctx.fillRect(q[0]+Math.cos(a)*20-2,q[1]-H-6+Math.sin(a)*5,4,4)}}
 label(b.x,b.y,z+H+14,b.name,s.col,14)};

// ---------- Thẻ chương, thẻ trùm, thanh máu ----------
function el(id,cls){let e=null;try{e=$(id)}catch(x){}if(!e||!e.appendChild||!e.isConnected&&e.isConnected!==undefined){try{e=document.createElement('div');e.id=id;if(cls)e.className=cls;const vp=$('viewport')||document.body;vp.appendChild(e)}catch(x){return null}}return e}
function showCard(html,cls,ms){const c=el('b4card');if(!c)return;c.className='b4card '+cls;c.innerHTML=html;c.setAttribute('role','status');void c.offsetWidth;c.classList.add('on');try{document.body.classList.add('b4cardon')}catch(e){}
 clearTimeout(B.cardT);B.cardT=setTimeout(()=>{try{c.classList.remove('on');document.body.classList.remove('b4cardon')}catch(e){}},ms)}
function trackName(s){try{const score=W.Q444Score;if(score)return "♪ "+score.title(score.chapters[s.id]);const id=(W.Q4Music.PLAYLIST['bai_'+s.id]||[])[0],tr=W.Q4Music.TRACKS[id];if(tr&&tr.mine)return '♪ '+tr.name;}catch(e){}return '♪ '+s.title+' · chờ audio của chủ dự án'}
function chapterCard(spec){const s=SONGS[spec.song],i=spec.song;showCard('<small>ĐĨA 444 · BÀI '+String(i+1).padStart(2,'0')+' / 09 · QUÁI! LÊ DUY</small><b>'+s.title+'</b><i>'+s.maps.join(' → ')+'</i><span>'+trackName(s)+'</span>','chap',2900)}
function introCard(b){const s=S_(b);try{sound(70,.6,'sawtooth',.07)}catch(e){}showCard('<small>TRÙM · BÀI '+String(b.song+1).padStart(2,'0')+'</small><b>'+s.boss+'</b><i>'+s.epi+'</i><span>'+s.tip+'</span>','boss',3200)}
// Dùng thanh máu trùm có sẵn của HUD (#bossbar): đổi tên + dòng phụ cho trùm bài hát, trả lại MỒM CỐNG cho trùm cũ.
function bossBar(){try{const on=!!(boss&&boss.awake&&!boss.dead&&mode==='play');if(on!==B.bossOn){B.bossOn=on;try{document.body.classList.toggle('b4boss',on)}catch(e){}}const bb=$('bossbar');if(!bb||!bb.querySelector)return;const nm=bb.querySelector('div'),ph=$('bossphase'),fill=$('bossfill'),b=boss;if(!nm)return;
 const song=b&&b.song!=null?S_(b):null,key=song?b.name+'|'+(b.phase||1)+'|'+(b.frozen>0?1:0):'';
 if(!song){if(B.barKey){B.barKey='';nm.innerHTML='<span class="eye">◈</span> MỒM CỐNG';if(fill&&fill.style)fill.style.background=''}return}
 if(ph)ph.textContent=b.frozen>0?'KẾT TINH':(b.phase>1?'PHA 2 · ':'')+'♪ '+song.title;
 if(key===B.barKey)return;B.barKey=key;nm.innerHTML='<span class="eye">◈</span> '+b.name;if(fill&&fill.style)fill.style.background='linear-gradient(90deg,'+song.col2+','+song.col+')'}catch(e){oops(e)}}
const _hud=updateHUD;updateHUD=function(){const r=_hud.apply(this,arguments);bossBar();return r};

// ---------- Bảng ĐĨA 444 trên sổ lệnh ----------
function strip(){const n=SONGS.filter((s,i)=>cleared(i)).length,met=SONGS.filter(s=>D.seen.includes(s.id)||D.clear[s.id]).length;
 if(!ALL){const r=rankNow(),p=chance(r);
  return '<div class="b4disc b4pool" role="note" aria-label="Nhiệm vụ nhạc đặc biệt"><div class="b4head"><b>NHIỆM VỤ NHẠC ĐẶC BIỆT</b><span>'+(p>0?'Mỗi lần làm mới sổ lệnh: '+Math.round(p*100)+'% gặp một bài của QUÁI! Lê Duy':'Xuất hiện khi nhà thám hiểm đạt hạng '+LD_RANKS[SPECIAL.from])+'</span><em>'+n+' / 9 đã hạ · '+met+' / 9 đã gặp</em></div></div>'}
 return '<div class="b4disc" role="group" aria-label="Đĩa 444: 9 bài, 9 bản đồ, 9 trùm (chế độ kiểm thử)"><div class="b4head"><b>ĐĨA 444 · KIỂM THỬ</b><span>9 BÀI · 9 BẢN ĐỒ · 9 TRÙM</span><em>'+n+' / 9</em></div><div class="b4row">'+
 SONGS.map((s,i)=>{const c=D.clear[s.id];return '<button class="b4trk'+(c?' done':'')+'" id="b4trk'+i+'" style="--c:'+s.col+'"><i class="b4vin" aria-hidden="true"></i><span class="b4no">'+String(i+1).padStart(2,'0')+'</span><b>'+s.title+'</b><small>TRÙM: '+s.boss+'</small>'+(c?'<em class="b4g g'+c.g+'">'+c.g+'</em>':'')+'</button>'}).join('')+'</div></div>'}
// Sổ lệnh: thỉnh thoảng một ô được thay bằng nhiệm vụ nhạc (không áp khi đang lọc theo hạng).
const _roll=ldRoll;
ldRoll=function(filter=null){const offers=_roll.apply(this,arguments)||ldOffers;try{if(!filter&&offers&&offers.length&&!ALL&&Math.random()<chance()){const i=pickSong(),c=contract(i);B.lastSong=i;offers[offers.length-1]=c;ldOffers=offers;
  if(!D.seen.includes(SONGS[i].id)){D.seen.push(SONGS[i].id);save()}}}catch(e){oops(e)}return offers};
const _board=ldBoard;
ldBoard=function(){const r=_board.apply(this,arguments);try{const d=$('dialog'),sq=d&&d.querySelector('.ldSquad');if(sq&&sq.insertAdjacentHTML&&!d.querySelector('.b4disc')){sq.insertAdjacentHTML('afterend',strip());
 SONGS.forEach((s,i)=>{const b=$('b4trk'+i);if(!b)return;b.onclick=()=>ldBrief(contract(i))})}
 // đánh dấu ô nhiệm vụ nhạc trên bảng
 (ldOffers||[]).forEach((c,i)=>{const b=$('ldOffer'+i);if(b&&c&&c.song!=null&&b.classList){b.classList.add('b4special');b.style&&b.style.setProperty&&b.style.setProperty('--c',SONGS[c.song].col);if(b.insertAdjacentHTML)b.insertAdjacentHTML('afterbegin','<span class="b4ribbon">♪ NHIỆM VỤ NHẠC · '+SONGS[c.song].title+'</span>')}})}catch(e){}return r};
const _brief=ldBrief;
ldBrief=function(c){const r=_brief.apply(this,arguments);try{if(c&&c.song!=null&&SONGS[c.song]){const s=SONGS[c.song],d=$('dialog'),h=d&&(d.querySelector('.briefHero')||d.querySelector('h2')),rec=D.clear[s.id];
 if(h&&h.insertAdjacentHTML)h.insertAdjacentHTML('afterend','<div class="b4brief" style="--c:'+s.col+'"><small>ĐĨA 444 · BÀI '+String(c.song+1).padStart(2,'0')+' / 09</small><b>♪ '+s.title+'</b><ul><li><span>Bản đồ</span>'+s.maps.join(' → ')+'</li><li><span>Trùm</span>'+s.boss+' · '+s.epi+'</li><li><span>Bẫy</span>'+s.hazTxt+'</li><li><span>Nhạc</span>'+trackName(s)+'</li>'+(rec?'<li><span>Kỷ lục</span>Hạng '+rec.g+' · đã hạ '+rec.n+' lần</li>':'<li><span>Lần đầu</span>+'+(60+c.song*15)+' xu thưởng thêm</li>')+'</ul></div>')}}catch(e){}return r};
const _done=ldComplete;
ldComplete=function(win){const was=ldRewarded,c=ldContract;
 // Thẻ bài 'Mồm Cống' chỉ dành cho trùm Mồm Cống: hạ trùm bài hát không tặng nhầm thẻ này (luật thẻ mới cần chủ thế giới duyệt).
 const hold=!!(c&&c.song!=null&&LD&&Array.isArray(LD.cards)&&!LD.cards.includes('mom'));if(hold)LD.cards.push('mom');
 let r;try{r=_done.apply(this,arguments)}finally{if(hold){const k=LD.cards.indexOf('mom');if(k>=0)LD.cards.splice(k,1);try{ldSave()}catch(e){}}}
 try{if(c&&c.song!=null&&SONGS[c.song]&&win&&ldRewarded&&!was){const i=c.song,s=SONGS[i],prev=D.clear[s.id],first=!prev;let g='D';try{g=W.Q4J?W.Q4J.grade():'B'}catch(e){}
  const order='DCBAS',score=W.Q4J&&W.Q4J.state?W.Q4J.state.score|0:0;D.clear[s.id]={n:(prev?prev.n:0)+1,g:prev&&order.indexOf(prev.g)>order.indexOf(g)?prev.g:g,score:Math.max(prev?prev.score:0,score),at:Date.now()};save();
  let bonus=0;if(first){bonus=60+i*15;LD.coins+=bonus;ldSave()}
  const d=$('dialog'),h2=d&&d.querySelector('h2');
  if(h2&&h2.insertAdjacentHTML)h2.insertAdjacentHTML('afterend','<div class="b4done" style="--c:'+s.col+'"><small>ĐĨA 444 · BÀI '+String(i+1).padStart(2,'0')+'</small><b>♪ '+s.title+' — BÀI HÁT ĐÃ GIẢI PHÓNG</b>'+(bonus?'<span>Lần đầu hạ '+s.boss+': +'+bonus+' xu</span>':'<span>Hạ '+s.boss+' lần thứ '+D.clear[s.id].n+'</span>')+
   (first&&SONGS.every(x=>D.clear[x.id])?'<em>ĐĨA 444 TRỌN VẸN · 9 / 9</em>':'')+'</div>');
  try{const pf=d.querySelector('.ldProfile');if(pf&&bonus&&typeof ldProfile==='function')pf.outerHTML=ldProfile()}catch(e){}}}catch(e){}
 return r};

// ---------- Nhạc: mỗi bản đồ một khe phát + nhạc tạm tự tổng hợp ----------
function mkSong(m){return{
 setup(o){const c=o.context,i=c.createGain(),d=c.createDelay(2),f=c.createGain(),l=c.createBiquadFilter(),w=c.createGain();d.delayTime.value=60/m.bpm*.75;f.gain.value=.3;l.type='lowpass';l.frequency.value=2200;w.gain.value=.34;i.connect(d);d.connect(l);l.connect(f);f.connect(d);l.connect(w);w.connect(o);i.connect(o);
  let h=7;for(const ch of m.id)h=(h*31+ch.charCodeAt(0))>>>0;const mot=[];for(let k=0;k<16;k++){h=(Math.imul(h,1103515245)+12345)>>>0;mot.push((h>>>16)%100<58?(h>>>8)%m.sc.length+((h>>>4)%3===0?m.sc.length:0):null)}return{dl:i,mot}},
 step(o,n,t,s,x){const I=W.Q4Music.I,bar=n>>4,i=n&15,deg=m.prog[bar%m.prog.length],sc=m.sc,L=sc.length,N=k=>m.root+sc[((k%L)+L)%L]+12*Math.floor(k/L),root=N(deg),sec=(bar>>3)%4,D2=m.dr;
  if(D2==='boom'){if(i===0||i===10||(i===7&&bar%2))I.kick(o,t,{v:.85});if(i===4||i===12)I.snare(o,t,{v:.4});if(i%2===0)I.hat(o,t,{v:i%4?.06:.09})}
  else if(D2==='lofi'){if(i===0||i===9)I.kick(o,t,{v:.7,f0:110});if(i===4||i===12)I.rim(o,t,{v:.22});if(i%2===0)I.hat(o,t,{v:.05})}
  else if(D2==='trap'){if(i===0||(i===11&&bar%2)||(i===6&&bar%4===3))I.kick(o,t,{v:.9,drive:true});if(i===8)I.clap(o,t,{v:.42});const roll=bar%4===3&&i>=12;if(roll||i%2===0)I.hat(o,t,{v:.07});if(roll)I.hat(o,t+s/2,{v:.05})}
  else if(D2==='four'){if(i%4===0)I.kick(o,t,{v:.9,f1:38});if(i===4||i===12)I.clap(o,t,{v:.35});if(i%4===2)I.hat(o,t,{v:.1,open:true})}
  else if(D2==='dnb'){if(i===0||i===10)I.kick(o,t,{v:.85,f0:160});if(i===4||i===12)I.snare(o,t,{v:.48,tone:220});I.hat(o,t,{v:i%2?.05:.08})}
  else if(D2==='half'){if(i===0||(i===14&&bar%2))I.kick(o,t,{v:.9,d:.6});if(i===8)I.snare(o,t,{v:.5,d:.3});if(i%4===2)I.hat(o,t,{v:.06})}
  else if(D2==='sparse'){if(i===0&&bar%2===0)I.kick(o,t,{v:.75,f0:90,f1:30,d:.9});if(i===10&&bar%4===1)I.rim(o,t,{v:.18,f:600})}
  if(m.bass==='reese'){if(i===0)I.reese(o,t,root-12,{d:s*14,v:.3})}
  else if(D2==='trap'){if(i===0||(i===11&&bar%2))I.bass808(o,t,root-12,{d:s*(i?5:10),glide:i?root-10:null})}
  else if(D2==='sparse'){if(i===0&&bar%2===0)I.sub(o,t,root-12,{d:s*28,v:.45})}
  else if(i===0||(i===8&&D2!=='half')||(i===10&&D2==='boom'))I.sub(o,t,root-12,{d:s*(D2==='four'?3:6),v:.42,type:D2==='four'?'triangle':'sine'});
  if(D2==='four'&&i%4===2)I.sub(o,t,root-12,{d:s*1.6,v:.28,type:'sawtooth',lp:380});
  if(m.pad&&i===0&&bar%2===0)I.pad(o,t,[root,N(deg+2),N(deg+4)],{d:s*32,v:.05,lp:900});
  if(m.ld==='keys'&&(i===0||(i===8&&bar%2)))I.keys(x.dl,t,[root+12,N(deg+2)+12,N(deg+4)+12],{d:s*10});
  const mo=x.mot[(i+bar*3)%16];
  if(sec>0&&mo!=null&&i%2===0){const note=N(deg+mo)+12;if(m.ld==='pluck')I.pluck(x.dl,t,note,{v:.13,bend:m.bend?-m.bend:0});else if(m.ld==='bell')I.bell(x.dl,t,note+12,{v:.06});else if(m.ld==='acid')I.acid(o,t,note-12,{v:.2,accent:i%8===0})}
  if(m.ld==='morse'&&sec>0){const mm={0:1,2:1,4:1,8:3,12:3,16:3,22:1,24:1,26:1}[n%32];if(mm)I.pluck(x.dl,t,m.root+31,{v:.09,d:s*mm*.9,type:'square',lp:2000})}
  if(m.fx==='crackle'&&Math.random()<.3)I.crackle(o,t,{v:.04});
  if(m.fx==='drip'&&i===6&&bar%2)I.drip(o,t);
  if(m.fx==='cowbell'&&(i===3||i===11))I.cowbell(o,t,N(deg+2)+12,{v:.08});
  if(m.fx==='swell'&&i===0&&bar%8===7)I.swell(o,t,{d:s*16});
  if(m.fx==='siren'&&i===0&&bar%8===4)I.siren(o,t,{d:s*16,v:.04});
  if(m.fx==='metal'&&i===0&&bar%4===2)I.metal(o,t,{v:.06,f:180});
  if(m.fx==='bell'&&i===0&&bar%2===1)I.bell(x.dl,t,N(deg+4)+24,{v:.04,d:2});
 }}}
try{const QM=W.Q4Music;if(QM){for(const s of SONGS){const id='bai:'+s.id;QM.TRACKS[id]={name:'Nhạc tạm · '+s.maps[0],genre:'chờ bài thật "'+s.title+'"',bpm:s.mus.bpm,swing:s.mus.sw,gain:s.mus.g};QM.SONG[id]=mkSong(Object.assign({id:s.id},s.mus));QM.PLAYLIST['bai_'+s.id]=[id]}
 QM.hook(md=>{try{const c=ldContract;if(c&&c.song!=null&&ldAccepted&&SONGS[c.song])return 'bai_'+SONGS[c.song].id}catch(e){}return null})}
 const QN=W.Q4Nhac;if(QN&&QN.addPlace){for(const s of SONGS){const al=[s.id,s.title];if(s.id==='cuixuong')al.push('cui xuong','tan the roi');if(s.id==='thanchet')al.push('than chet');if(s.id==='randen')al.push('ran den');if(s.id==='saobang')al.push('sao bang');if(s.id==='xacthienthan')al.push('xac thien than');if(s.id==='tet')al.push('tet den roi');QN.addPlace('bai_'+s.id,'♪ '+s.title,al,'bai')}QN.rebuild()}}catch(e){}

W.Q4B={SONGS,AI,HZ,contract,isOpen,cleared,strike,chance,SPECIAL,pickSong,get state(){return D},get fx(){return B.fx},get hz(){return B.hz},errs:B.errs,
 reset(){D={v:1,clear:{},seen:[]};save()},reload(){D=load()},strip,all:ALL};
})();

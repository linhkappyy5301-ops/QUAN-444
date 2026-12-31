/* QUẬN 444 · 9.9.9 · ĐẤU TRƯỜNG
   Hai đội nhà thám hiểm đấu nhau ngay trong bản đồ của chế độ chính,
   giống một trận đánh trùm: người chơi điều khiển đội trưởng như thường lệ,
   đội đối thủ do máy điều khiển, lần lượt từng người ra sân, hai người còn lại
   nhảy vào hỗ trợ. Bản đồ và đội đối thủ được bốc ngẫu nhiên mỗi trận.
   Không có máy chủ ghép trận: đối thủ là BOT cùng hạng nhà thám hiểm.
   Đội người chơi chỉ gồm người đã tuyển, mang đúng sức mạnh của chế độ chính.
   Không trả thưởng hợp đồng, không tính tiến độ tuyển người hay trang phục. */
(()=>{
'use strict';
const G=globalThis,D=document,by=id=>D.getElementById(id);
const nav=by('nav57'),prefs=by('prefs57');
if(!nav||!prefs||by('arena999Open')||typeof q4MakePlan!=='function'||!G.Q4B?.strike)return;

// ---------- Menu ----------
const pve=by('life72Open');
if(pve){pve.textContent='PVE · SĂN QUÁI';pve.title='Vào chế độ săn quái PvE'}
const openBtn=D.createElement('button');
openBtn.type='button';openBtn.id='arena999Open';
openBtn.textContent='ĐẤU TRƯỜNG';
openBtn.title='Đấu ngẫu nhiên với một đội nhà thám hiểm cùng hạng';
nav.insertBefore(openBtn,prefs);
// Nút dùng chung kiểu với các nút menu khác: chép mọi luật CSS đang áp cho nút PVE sang nút Đấu trường,
// đặt ngay sau luật gốc để thứ tự ưu tiên giữ nguyên.
(function cloneMenuStyle(){
 const ID='#life72Open',NEW='#arena999Open';
 const walk=list=>{
  for(let i=0;i<list.length;i++){
   const r=list[i];
   if(r.cssRules&&!r.selectorText){walk(r.cssRules);continue}
   if(!r.selectorText||!r.selectorText.includes(ID)||r.selectorText.includes(NEW))continue;
   try{const host=r.parentRule||r.parentStyleSheet;host.insertRule(r.cssText.split(ID).join(NEW),i+1);i++}catch{}
  }
 };
 for(const sh of D.styleSheets){try{walk(sh.cssRules)}catch{}}
})();

// Đội người chơi dùng danh sách đã đăng ký, đội máy chỉ lấy người có bộ chiêu AI.
const HEROES=chars.map((_,i)=>i);
// Đội đối thủ luôn mạnh gấp đôi sức mạnh hiện tại của đội trưởng người chơi
// (máu tối đa và công sau mọi nâng cấp của chế độ chính). Con số này KHÔNG hiện cho người chơi.
const POWER=2;
// Trận cốt truyện trong dị bản (v33-diban.js) có mức riêng và kẻ địch mang dáng bản cũ.
const story=()=>G.Q33Diban||null,power=k=>story()?.power(k)??POWER;
const RANKS=typeof LD_RANKS!=='undefined'?LD_RANKS:['F','E','D','C','B','A','S'];
const myRank=()=>{try{return Math.max(0,Math.min(6,ldRank()))}catch{return 0}};
const unlocked=i=>i===0||!!G.Q75?.unlocked?.(i);
const TEAMNAMES=['Hẻm Khói','Mưa Đêm','Đèn Cao Áp','Cống Sâu','Bến Số 7','Chợ Đêm','Kênh Câm','Gác Xép','Dây Điện','Lò Than','Ngã Ba Gió','Mái Tôn','Kho Lạnh','Cầu Sắt','Ánh Đèn Vàng','Ống Khói'];
const SKIN_CHANCE=.8;
function pickSkin(id){
 const all=(G.Q444Skins?.skinIds?.(id)||[]).filter(x=>x!=='original');
 return all.length&&Math.random()<SKIN_CHANCE?rnd(all):'original';
}
// hp = máu gốc × tỉ lệ công (đối thủ chịu số đòn như cũ), atk = tỉ lệ máu (đòn đối thủ ăn cùng phần máu như cũ).
function previewPower(lead){
 const b=chars[lead],hp=G.Q999?G.Q999.hpAt(lead,undefined,false):b.hp,atk=G.Q999?G.Q999.atkAt(lead,undefined,false):b.atk;
 return {hp:b.hp*atk/b.atk,atk:hp/b.hp};
}
function livePower(){const c=party[active],b=chars[active];return {hp:b.hp*Math.max(1,c.atk/b.atk),atk:Math.max(1,c.maxhp/b.hp)}}
const short=i=>String(chars[i]?.name||'');
const face=(i,skin)=>{try{return portraitURL72(i,false,skin)}catch{return 'assets/duy-face.png'}};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- Lưu thành tích (theo tài khoản nếu có) ----------
const KEY='q444-arena999-v1';
const store=()=>G.Q98Save?.local||localStorage;
function readRecord(){try{const x=JSON.parse(store().getItem(KEY)||'{}');return {played:Math.max(0,x.played|0),wins:Math.max(0,x.wins|0),losses:Math.max(0,x.losses|0),streak:Math.max(0,x.streak|0),best:Math.max(0,x.best|0)}}catch{return {played:0,wins:0,losses:0,streak:0,best:0}}}
function saveRecord(r){try{store().setItem(KEY,JSON.stringify(r))}catch{}}

// ---------- Bộ chiêu của đội đối thủ ----------
// Mỗi đòn đều có vùng báo trước trên mặt đất (hệ thống trùm của bản chính).
const S=o=>G.Q4B.strike(o);
const aim=(b,p)=>Math.atan2(p.y-b.y,p.x-b.x);
const clampR=(x,y,m=40)=>{const R=Q4.R;return {x:Math.max(R.x0+m,Math.min(R.x1-m,x)),y:Math.max(R.y0+m,Math.min(R.y1-m,y))}};
function shoot(b,a,spd,dmg,col,life=2.4){projectiles.push({x:b.x+Math.cos(a)*22,y:b.y+Math.sin(a)*22,z:30,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,life,enemy:true,dmg,color:col})}
function jumpTo(b,x,y,col){try{burst(b.x,b.y,col,14)}catch{}const c=clampR(x,y),q=freeNear(c.x,c.y);b.x=q.x;b.y=q.y;try{burst(b.x,b.y,col,14);ring(b.x,b.y,col,60,.3)}catch{}}
function lunge(b,a,L,col){const c=clampR(b.x+Math.cos(a)*L,b.y+Math.sin(a)*L),q=freeNear(c.x,c.y);b.x=q.x;b.y=q.y;try{ring(b.x,b.y,col,70,.3)}catch{}}
const P2=b=>b.phase>1;

const KITS=[
 {// Lê Duy · áp sát, hóa quái ở nửa máu
  hp:1.15,speed:150,keep:70,reach:105,rate:1.05,col:'#c4ff64',tip:'Áp sát và đột kích. Lướt ngang khi thấy vệt đỏ.',
  basic(b,p){S({shape:'fan',x:b.x,y:b.y,stick:b,source:b,a:aim(b,p),aim:.2,r:115,span:1.7,t:.45,dmg:12,col:this.col})},
  skills:{
   dotkich(b,p){S({shape:'line',x:b.x,y:b.y,stick:b,source:b,a:aim(b,p),aim:.3,L:340,w:52,t:.75,dmg:16,col:'#ffb25d',go:f=>lunge(b,f.a,320,'#ffb25d')});return 1.1},
   cauxe(b,p){const n=P2(b)?3:2;for(let k=0;k<n;k++)S({shape:'fan',x:b.x,y:b.y,stick:b,source:b,a:aim(b,p),aim:.25,r:150,span:2,t:.6,delay:k*.5,dmg:13,col:'#c4ff64'});return .7+n*.5},
   gamthet(b){S({shape:'circle',x:b.x,y:b.y,stick:b,source:b,r:125,t:.95,dmg:18,big:1,col:'#ff7238'});return 1.2}
  },
  assist(g,p){S({shape:'line',x:g.x,y:g.y,source:g,a:aim(g,p),L:360,w:48,t:.8,dmg:15,col:'#ffb25d'})}
 },
 {// Khứa Dũng · máy ảnh, đánh xa
  hp:1,speed:122,keep:230,reach:420,rate:1.15,col:'#ffe2a6',tip:'Đèn flash báo trước. Rời vòng sáng trước khi chớp.',
  basic(b,p){shoot(b,aim(b,p),270,9,'#ffe7b0')},
  skills:{
   chopanh(b,p){const n=P2(b)?3:1;for(let k=0;k<n;k++)S({shape:'circle',x:p.x,y:p.y,follow:.35,fs:200,source:b,r:85,t:1+k*.45,dmg:15,big:1,col:'#fff2c4'});return 1.2+n*.3},
   quayphim(b,p){const a=aim(b,p);for(const o of [-.32,0,.32])S({shape:'line',x:b.x,y:b.y,source:b,a:a+o,L:440,w:30,t:.8,dmg:12,col:'#ffe2a6'});return 1.2},
   doigoc(b,p){const a=Math.random()*Math.PI*2;jumpTo(b,p.x+Math.cos(a)*240,p.y+Math.sin(a)*170,'#ffe2a6');for(let k=0;k<(P2(b)?8:6);k++)shoot(b,k*Math.PI*2/(P2(b)?8:6),190,8,'#ffe7b0');return 1}
  },
  assist(g,p){S({shape:'circle',x:p.x,y:p.y,follow:.4,fs:220,source:g,r:85,t:1.05,dmg:13,col:'#fff2c4'})}
 },
 {// Phương Linh · cung tinh thể, khiên Thạch Anh Trắng
  hp:.95,speed:136,keep:270,reach:460,rate:1,col:'#a8dcff',tip:'Giữ khoảng cách. Khiên Thạch Anh giảm sát thương, chờ khiên vỡ.',
  basic(b,p){shoot(b,aim(b,p),330,10,'#cfeeff')},
  skills:{
   muatinhthe(b,p){const n=P2(b)?7:5;for(let k=0;k<n;k++){const a=k*2.4+Math.random(),r=k?40+Math.random()*90:0,c=clampR(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r);S({shape:'circle',x:c.x,y:c.y,source:b,r:44,t:.95+k*.12,dmg:11,col:'#cfeeff'})}return 1.1+n*.12},
   tenxuyen(b,p){S({shape:'line',x:b.x,y:b.y,stick:b,source:b,a:aim(b,p),aim:.3,L:620,w:34,t:.8,dmg:17,col:'#a8dcff'});return 1.1},
   thachanh(b){b.ar.shield=3.2;S({shape:'ring',x:b.x,y:b.y,source:b,t:.55,dur:1.1,rr:30,vr:270,w:16,dmg:10,col:'#e8f6ff'});return 1}
  },
  assist(g,p){for(let k=0;k<4;k++){const a=k*1.7,c=clampR(p.x+Math.cos(a)*70*Math.min(1,k),p.y+Math.sin(a)*60*Math.min(1,k));S({shape:'circle',x:c.x,y:c.y,source:g,r:44,t:1+k*.14,dmg:10,col:'#cfeeff'})}}
 },
 {// Thiện Tori · phi dao, đánh vòng ra sau lưng
  hp:.9,speed:178,keep:150,reach:380,rate:.9,col:'#ffe17a',tip:'Hay lẻn ra sau lưng. Đừng đứng yên sau khi Thiện biến mất.',
  basic(b,p){shoot(b,aim(b,p),390,9,'#ffe98f')},
  skills:{
   xuyenanh(b,p){const back=p.face||1;jumpTo(b,p.x-back*95,p.y+(Math.random()-.5)*40,'#ffe17a');S({shape:'fan',x:b.x,y:b.y,stick:b,source:b,a:aim(b,p),aim:.2,r:125,span:1.5,t:.55,dmg:15,col:'#ffe17a'});return .95},
   phidao(b,p){const a=aim(b,p),n=P2(b)?5:3;for(let k=0;k<n;k++)S({shape:'line',x:b.x,y:b.y,stick:b,source:b,a:a+(k-(n-1)/2)*.26,L:390,w:22,t:.6,delay:k*.12,dmg:11,col:'#ffe98f'});return .9+n*.12},
   anminh(b,p){b.ar.fade=1.4;const a=Math.random()*6.28;jumpTo(b,p.x+Math.cos(a)*200,p.y+Math.sin(a)*150,'#ffe17a');S({shape:'circle',x:p.x,y:p.y,follow:.4,fs:240,source:b,r:70,t:1.2,dmg:14,col:'#ffe17a'});return 1.4}
  },
  assist(g,p){const a=aim(g,p);for(const o of [-.25,0,.25])S({shape:'line',x:g.x,y:g.y,source:g,a:a+o,L:380,w:22,t:.75,dmg:10,col:'#ffe98f'})}
 },
 {// Lâm Di Khang · đèn lồng, thiêu thân, khống chế vùng
  hp:1,speed:116,keep:220,reach:420,rate:1.3,col:'#d6a1ff',tip:'Vùng lửa tím cháy lâu. Đánh khi Khang vừa thả đèn xong.',
  basic(b,p){shoot(b,aim(b,p),215,10,'#e0b8ff')},
  skills:{
   thieuthan(b,p){const n=P2(b)?5:4;for(let k=0;k<n;k++){const a=k*Math.PI*2/n+Math.random()*.4,c=clampR(p.x+Math.cos(a)*85,p.y+Math.sin(a)*70);S({shape:'circle',x:c.x,y:c.y,source:b,r:50,t:1,dur:1.8,dmg:8,col:'#d6a1ff'})}return 1.3},
   lenden(b){S({shape:'ring',x:b.x,y:b.y,source:b,t:.7,dur:1.15,rr:30,vr:300,w:16,dmg:12,col:'#ff70ac',big:1});return 1.2},
   buom(b){const n=P2(b)?14:10,off=Math.random();for(let k=0;k<n;k++)shoot(b,off+k*Math.PI*2/n,150,8,'#e0b8ff',3);return 1}
  },
  assist(g,p){S({shape:'circle',x:p.x,y:p.y,source:g,r:62,t:1.05,dur:1.4,dmg:8,col:'#d6a1ff'})}
 },
 {// Dacol · bóng ma, siết bóng
  hp:1.05,speed:146,keep:160,reach:400,rate:1.1,col:'#83e7d5',tip:'Siết Bóng bắn chữ thập sau khi chạm đất. Né ra chéo góc.',
  basic(b,p){shoot(b,aim(b,p),300,10,'#9ef3e2')},
  skills:{
   sietbong(b,p){const f=S({shape:'circle',x:p.x,y:p.y,follow:.5,fs:220,source:b,r:75,t:1.1,dmg:14,col:'#83e7d5',go:f=>{for(let k=0;k<4;k++)S({shape:'line',x:f.x,y:f.y,source:b,a:k*Math.PI/2+(P2(b)?Math.PI/4:0),L:230,w:26,t:.5,dmg:10,col:'#83e7d5'})}});return 1.8},
   randen(b,p){S({shape:'line',x:b.x,y:b.y,stick:b,source:b,a:aim(b,p),aim:.35,L:540,w:40,t:.85,dmg:16,col:'#4fd8c0',beam:1});return 1.2},
   bongma(b,p){const a=Math.random()*6.28;jumpTo(b,p.x+Math.cos(a)*120,p.y+Math.sin(a)*90,'#b3a0ff');S({shape:'circle',x:b.x,y:b.y,stick:b,source:b,r:112,t:.8,dmg:15,col:'#b3a0ff',big:1});return 1.1}
  },
  assist(g,p){S({shape:'circle',x:p.x,y:p.y,follow:.45,fs:220,source:g,r:72,t:1.1,dmg:12,col:'#83e7d5'})}
 }
];
const SKILLNAME={dotkich:'Đột Kích',cauxe:'Cào Xé',gamthet:'Gầm Thét',chopanh:'Chớp Ảnh',quayphim:'Quay Phim',doigoc:'Đổi Góc Máy',muatinhthe:'Mưa Tinh Thể',tenxuyen:'Tên Xuyên',thachanh:'Thạch Anh Trắng',xuyenanh:'Xuyên Ảnh',phidao:'Phi Dao',anminh:'Ẩn Mình',thieuthan:'Thiêu Thân',lenden:'Lên Đèn',buom:'Bướm Đêm',sietbong:'Siết Bóng',randen:'Rắn Đen',bongma:'Bóng Ma'};

// ---------- Trạng thái trận ----------
const A={on:false,live:false,fallen:[],team:[0],foes:[],skins:[],foeTeam:'',foeRank:0,down:[],lead:0,zone:0,theme:'hem',ghosts:[],assist:7,time:0,hurt:0,result:null,contract:null,pending:null,record:readRecord()};

function pickMap(){
 const pool=[];for(const z of [0,1,2,3])for(const t of (Q4_ZONETHEMES[z]||[]))if(Q4_THEMES[t])pool.push([z,t]);
 if(Q4_THEMES.xa)pool.push([1,'xa']);
 const [zone,theme]=rnd(pool.length?pool:[[0,'hem']]);
 return {zone,theme,name:Q4_THEMES[theme]?.name||'ĐẤU TRƯỜNG'};
}
function arenaPlan(){
 const zone=A.zone,z=zone===1?1:0;
 const pool=(Q4_ZONEKINDS[zone]||[]).filter(k=>Q4_KINDS[k]&&!Q4_KINDS[k].shop);
 const kinds=shuffle(pool).slice(0,Math.random()<.5?1:2);
 return [{i:0,n:1,z,zone,theme:A.theme,boss:true,arena999:true,kinds,kiosk:null,down:false,needC:0,needS:0,addC:0,addS:0,kill:0,pattern:'chase'}];
}
const plan0=q4MakePlan;
q4MakePlan=function(c){if(c?.arena999&&A.on)return arenaPlan();return plan0.apply(this,arguments)};

function makeFoe(id,slot){
 const k=KITS[id],R=Q4.R,p=player||{x:R.x0+60,y:(R.y0+R.y1)/2};
 let best=null;
 for(let j=0;j<24;j++){const c=freeNear(R.x0+80+Math.random()*(R.x1-R.x0-160),R.y0+70+Math.random()*(R.y1-R.y0-140));const d=Math.hypot(c.x-p.x,c.y-p.y);if(!best||d>best.d)best={...c,d};if(d>330)break}
 const pw=A.pw||previewPower(A.team[0]),hp=Math.round(power('hp')*pw.hp);
 return {x:best.x,y:best.y,z:slot?150:0,vx:0,vy:0,hp,max:hp,timer:99,action:'arena',flash:0,marked:0,stun:0,frozen:0,dead:false,awake:true,phase:1,face:-1,hero:id,
  name:story()?.name||short(id),
  skin:A.skins[slot]||'original',
  intro99:{serial:900+slot,name:story()?.name||chars[id].name,tag:'Đội '+A.foeTeam+' · Hạng '+RANKS[A.foeRank]+' · Ra sân '+(slot+1)+'/3',ink:chars[id].color||k.col,glow:'#ff5a4a',h:118},
  ar:{state:'ready',wait:0,next:1.6+Math.random(),basic:1.2,last:'',side:Math.random()<.5?1:-1,sideT:2,pace:.75,shield:0,fade:0,atk:9,dodge:1,dash:null,trail:[],vz:0,hurt:9,chain:false,slot},
  body:{x:best.x,y:best.y,z:0,vx:0,vy:0,face:-1,dx:-1,dy:0,ground:true,attack:0,inv:0,frame:0,trail:[],t:9,max:0,dash:0}};
}

// Đổi vị trí trong đấu trường không đổi hồ sơ tuyển người.
const crew0=crew72;
crew72=function(i){if(A.live&&i===A.team[0])return A.team.slice(1);return crew0.apply(this,arguments)};
const reset0=reset;
reset=function(){
 const out=reset0.apply(this,arguments);
 if(A.on&&A.pending&&active!==A.team[0]){active=A.team[0];try{buildParty();updateHUD()}catch{}}
 return out;
};

Q4.onEnter.push(spec=>{
 if(!A.on||!spec?.arena999)return;
 Q4.spawns=[];Q4.waves=[];enemies=[];crystals=[];specimens=[];
 try{ldRival=null}catch{}
 EXIT.x=-9000;EXIT.y=-9000;
 A.lead=0;A.down=[];A.ghosts=[];A.fallen=[];track.ok=false;A.assist=8;A.time=0;A.hurt=0;
 boss=makeFoe(A.foes[0],0);story()?.init?.(boss);
});

// ---------- AI ----------
// Bot đọc tình huống thay vì bốc chiêu ngẫu nhiên:
// · đón đầu: bắn và đặt vùng vào chỗ người chơi SẮP tới (có sai số để vẫn né được);
// · né: lướt ngang khi người chơi vung đòn cận chiến hoặc đạn sắp trúng (có hồi chiêu);
// · chọn chiêu theo khoảng cách: áp sát khi xa, chiêu cận khi gần, chiêu thoát khi bị dí;
// · nối chiêu (combo) nhiều hơn khi đã tiến hóa, phạt người chơi vừa lướt xong hoặc sắp gục;
// · thả diều: đánh xa thì lùi vừa bắn, tránh bị dồn vào góc; hỗ trợ ra tay đúng lúc đội trưởng ra chiêu.
const TAG={dotkich:'gap',cauxe:'close',gamthet:'close',chopanh:'far',quayphim:'far',doigoc:'escape',
 muatinhthe:'far',tenxuyen:'far',thachanh:'escape',xuyenanh:'gap',phidao:'far',anminh:'escape',
 thieuthan:'far',lenden:'close',buom:'close',sietbong:'far',randen:'far',bongma:'gap'};
const DODGE=[.55,.45,.5,.7,.4,.55]; // tỉ lệ né theo nhân vật (Thiện nhanh nhất)
const track={x:0,y:0,vx:0,vy:0,ok:false};
function sense(dt){
 const p=player;if(!p)return;
 if(track.ok&&dt>0){const vx=(p.x-track.x)/dt,vy=(p.y-track.y)/dt;track.vx+=(vx-track.vx)*.25;track.vy+=(vy-track.vy)*.25}
 track.x=p.x;track.y=p.y;track.ok=true;
}
// Điểm đón đầu: vị trí người chơi sau `time` giây, chỉ dự đoán một phần để người chơi đổi hướng vẫn thoát.
function lead(time,f=.75){
 const p=player,k=f*(.7+Math.random()*.5),c=clampR(p.x+track.vx*time*k,p.y+track.vy*time*k,24);
 return {x:c.x,y:c.y,face:p.face,dx:p.dx,dy:p.dy};
}
function threat(b,d){
 const p=player;
 if((p.attack||0)>0&&d<130)return {x:p.x,y:p.y};
 for(const s of projectiles){
  if(s.enemy)continue;
  const rx=b.x-s.x,ry=b.y-s.y,sp=Math.hypot(s.vx||0,s.vy||0);if(sp<40)continue;
  const along=(rx*s.vx+ry*s.vy)/sp;if(along<0||along>sp*.35)continue;
  const off=Math.abs(rx*s.vy-ry*s.vx)/sp;if(off<34)return {x:s.x,y:s.y,vx:s.vx/sp,vy:s.vy/sp};
 }
 return null;
}
function dashFrom(b,th,speed=620,time=.22){
 let nx,ny;
 if(th.vx!=null){nx=-th.vy;ny=th.vx}else{const d=Math.hypot(b.x-th.x,b.y-th.y)||1;nx=(b.x-th.x)/d;ny=(b.y-th.y)/d;const s=Math.random()<.5?1:-1;nx+=-ny*s*.8;ny+=nx*s*.8}
 const R=Q4.R,cx=(R.x0+R.x1)/2,cy=(R.y0+R.y1)/2;
 if((cx-b.x)*nx+(cy-b.y)*ny<0&&(Math.abs(b.x-cx)>(R.x1-R.x0)*.33||Math.abs(b.y-cy)>(R.y1-R.y0)*.33)){nx=-nx;ny=-ny}
 const m=Math.hypot(nx,ny)||1;b.ar.dash={vx:nx/m*speed,vy:ny/m*speed,t:time};b.ar.trail=[];G.Q16FX?.cue(b,'dash',A.time);
 try{burst(b.x,b.y,KITS[b.hero].col,8)}catch{}
}
function steer(b,p,d,k,dt){
 const ar=b.ar,evoP=(over||0)>0;
 let keep=k.keep+(evoP&&k.keep>120?60:0)+(evoP&&k.keep<=120?70:0);
 if(k.keep>120&&b.hp<b.max*.3)keep+=50;
 const v=k.speed*(P2(b)?1.15:1)*(ar.fade>0?1.5:1);
 ar.sideT-=dt;if(ar.sideT<=0){ar.side*=-1;ar.sideT=1.1+Math.random()*1.6;ar.pace=.55+Math.random()*.6}
 const ux=(p.x-b.x)/(d||1),uy=(p.y-b.y)/(d||1);
 let dx=0,dy=0;
 if(d>keep+30){dx=ux;dy=uy}else if(d<keep-40){dx=-ux*1.2;dy=-uy*1.2}
 dx+=-uy*ar.side*(ar.pace||.75);dy+=ux*ar.side*(ar.pace||.75);
 // Không để bị dồn góc: gần tường thì kéo về giữa sân.
 const R=Q4.R,m=90;
 if(b.x<R.x0+m)dx+=1.2;if(b.x>R.x1-m)dx-=1.2;if(b.y<R.y0+m)dy+=1.2;if(b.y>R.y1-m)dy-=1.2;
 const n=Math.hypot(dx,dy)||1;
 moveO(b,dx/n*v*dt,dy/n*v*dt,24);
}
function pickSkill(b,p,d){
 const k=KITS[b.hero],ar=b.ar,close=d<170,far=d>260,pressed=d<120||((player.attack||0)>0&&d<150);
 const list=Object.keys(k.skills).map(n=>{
  let w=1;const t=TAG[n];
  if(n===ar.last)w=.15;
  if(t==='close')w*=close?3.2:.25;
  if(t==='far')w*=close?.6:2.2;
  if(t==='gap')w*=far?3.4:close?.3:1;
  if(t==='escape')w*=pressed?3.6:b.hp<b.max*.35?1.6:.35;
  return [n,w];
 });
 let sum=list.reduce((a,x)=>a+x[1],0),r=Math.random()*sum;
 for(const [n,w] of list)if((r-=w)<0)return n;
 return list[0][0];
}
function cast(b,p,chain=false){
 const k=KITS[b.hero],d=dist(b,p),n=pickSkill(b,p,d);
 const aimAt=lead(TAG[n]==='far'?.75:.35,TAG[n]==='far'?.8:.5);
 b.ar.last=n;b.ar.state='cast';b.ar.atk=0;b.ar.chain=chain;
 b.ar.wait=(k.skills[n].call(k,b,aimAt)||1)*(chain?.7:1);
 b.face=p.x<b.x?-1:1;
 G.Q16FX?.cue(b,chain||P2(b)?'ult':'skill',A.time);
 try{G.Q4J?.num(b.x,b.y,96,SKILLNAME[n]||n,k.col,true)}catch{}
 // Hỗ trợ ra tay cùng lúc để ép người chơi.
 if(!chain&&A.assist<4&&Math.random()<.4)A.assist=.35;
}
function basic(b,p,d){
 const k=KITS[b.hero],ar=b.ar;
 const time=k.keep>120?d/300:.4,shots=k.keep>120&&P2(b)?2:1;
 for(let i=0;i<shots;i++)setTimeout(()=>{if(boss===b&&!b.dead&&A.live&&mode==='play')k.basic.call(k,b,lead(time,.85))},i*140);
 ar.atk=0;b.face=p.x<b.x?-1:1;G.Q16FX?.cue(b,'attack',A.time);
}
function callAssist(){
 const pool=A.foes.filter((id,i)=>i!==A.lead&&!A.down.includes(i));
 if(!pool.length||!player)return;
 const id=rnd(pool),a=Math.random()*Math.PI*2,c=clampR(player.x+Math.cos(a)*190,player.y+Math.sin(a)*150),q=freeNear(c.x,c.y);
 const g={x:q.x,y:q.y,z:120,vz:0,vx:0,vy:0,face:q.x>player.x?-1:1,hero:id,skin:A.skins[A.foes.indexOf(id)]||'original',t:0,life:1.9,dead:false,phase:1,cast:-9,
  body:{x:q.x,y:q.y,z:0,vx:0,vy:0,face:1,dx:1,dy:0,ground:true,attack:0,inv:0,frame:0,trail:[],t:9,max:0,dash:0}};
 A.ghosts.push(g);
 try{burst(g.x,g.y,KITS[id].col,18);ring(g.x,g.y,'#ff5a4a',60,.35)}catch{}
 setTimeout(()=>{if(A.live&&mode==='play'&&A.ghosts.includes(g)){g.cast=g.t;G.Q16FX?.cue(g,'support',A.time);KITS[id].assist(g,lead(.9,.8))}},260);
 toast('HỖ TRỢ ĐỐI THỦ · '+short(id));
}
function tick(dt){
 A.time+=dt;sense(dt);
 for(const g of A.ghosts){g.t+=dt;if(g.z>0){g.vz-=900*dt;g.z=Math.max(0,g.z+g.vz*dt)}}
 A.ghosts=A.ghosts.filter(g=>g.t<g.life);
 for(const f of A.fallen)f.t+=dt;
 A.fallen=A.fallen.filter(f=>f.t<1.4);
 const b=boss,p=player;
 if(!b?.ar||b.dead||!p)return;
 if(story()?.tick?.(b,p,dt))return;
 const ar=b.ar,k=KITS[b.hero],x0=b.x,y0=b.y;
 b.action='arena';b.timer=99;b.awake=true;
 ar.shield=Math.max(0,ar.shield-dt);ar.fade=Math.max(0,ar.fade-dt);ar.atk+=dt;ar.hurt+=dt;ar.dodge=Math.max(0,ar.dodge-dt);
 // Nhảy xuống sân lúc ra trận.
 if(b.z>0){ar.vz-=1100*dt;b.z=Math.max(0,b.z+ar.vz*dt);if(b.z===0){try{ring(b.x,b.y,k.col,80,.35);burst(b.x,b.y,k.col,16);shake=Math.max(shake,.12)}catch{}}b.vx=b.vy=0;return}
 if(b.phase<2&&b.hp<b.max*.5){
  b.phase=2;G.Q16FX?.cue(b,'evolve',A.time);ar.state='recover';ar.wait=.6;ar.atk=0;
  try{ring(b.x,b.y,k.col,110,.5);burst(b.x,b.y,k.col,30);shake=Math.max(shake,.2)}catch{}
  toast(short(b.hero)+' · TIẾN HÓA');
 }
 const done=()=>{b.vx=(b.x-x0)/dt;b.vy=(b.y-y0)/dt;if(Math.abs(b.vx)>5&&ar.state==='ready')b.face=b.vx<0?-1:1};
 if(b.stun>0||b.frozen>0){if(ar.state==='cast'){ar.state='recover';ar.wait=1}ar.dash=null;b.vx=b.vy=0;return}
 // Đang lướt.
 if(ar.dash){
  ar.dash.t-=dt;moveO(b,ar.dash.vx*dt,ar.dash.vy*dt,24);
  ar.trail.push({x:b.x,y:b.y,t:A.time});if(ar.trail.length>5)ar.trail.shift();
  if(ar.dash.t<=0)ar.dash=null;
  const c=clampR(b.x,b.y,30);b.x=c.x;b.y=c.y;done();return;
 }
 A.assist-=dt;if(A.assist<=0){callAssist();A.assist=(P2(b)?7.5:9.5)+Math.random()*3}
 const d=dist(b,p);
 // Né đòn: chỉ khi đang rảnh tay hoặc vừa ra đòn thường.
 if(ar.state!=='cast'&&ar.dodge<=0){
  const th=threat(b,d);
  if(th&&Math.random()<DODGE[b.hero]*(P2(b)?1.2:1)*((over||0)>0?1.25:1)){
   dashFrom(b,th);ar.dodge=P2(b)?1.5:2.4;if(ar.state==='recover')ar.state='ready';done();return;
  }
  if(th)ar.dodge=.6;
 }
 if(ar.state==='cast'){
  ar.wait-=dt;b.vx=b.vy=0;
  if(ar.wait<=0){
   const chain=!ar.chain&&Math.random()<(P2(b)?.5:.25);
   if(chain){cast(b,p,true);return}
   ar.state='recover';ar.wait=(P2(b)?.8:1.15);b.marked=Math.max(b.marked||0,ar.wait);
  }
  return;
 }
 if(ar.state==='recover'){ar.wait-=dt;b.vx=b.vy=0;if(ar.wait<=0){ar.state='ready';ar.next=(P2(b)?1.3:2)+Math.random()*1.1}return}
 steer(b,p,d,k,dt);
 const c=clampR(b.x,b.y,30);b.x=c.x;b.y=c.y;done();
 // Phạt: người chơi vừa lướt (hết đà) hoặc sắp gục thì dồn ép.
 let punish=1;
 try{if(dashCD>.35)punish=.6;if(party[active].hp<party[active].maxhp*.3)punish*=.8}catch{}
 ar.basic-=dt/punish;
 if(ar.basic<=0&&d<k.reach){basic(b,p,d);ar.basic=k.rate*(P2(b)?.8:1)*(.85+Math.random()*.35)}
 ar.next-=dt/punish;
 if(ar.next<=0&&d<k.reach+160)cast(b,p);
}
// Sát thương nhận vào theo một mức cố định cho đấu trường, không theo hạng kèo.
if(typeof q4Challenge==='function'){
 const ch0=q4Challenge,rows=new Map();
 q4Challenge=function(){
  const c=ch0.apply(this,arguments);
  if(!c||!A.live||!ldContract?.arena999)return c;
  // Một đối tượng cố định cho mỗi mức sức mạnh, để các module cache theo đối tượng vẫn đúng.
  // Sát thương cuối = đòn gốc × 2 × công hiện tại của người chơi, không phụ thuộc hạng kèo.
  let diff=1;try{diff=ldDifficulty()||1}catch{}
  const atk=A.pw?.atk||1,force=power('atk')*atk/diff,key=c.rank+'|'+c.tier+'|'+force;
  if(!rows.has(key))rows.set(key,{...c,force,damage:0,cap:.45,hp:0,bossLife:1});
  return rows.get(key);
 };
}
const update0=update;
update=function(dt){
 if(A.live&&boss?.ar){boss.action='arena';boss.timer=99}
 const out=update0.apply(this,arguments);
 if(A.live&&mode==='play')tick(dt);
 return out;
};

// ---------- Hạ đối thủ, đổi người ----------
function nextFoe(){
 const i=A.foes.findIndex((id,k)=>!A.down.includes(k));
 return i;
}
const hit0=hitBoss;
hitBoss=function(n){
 const b=boss;
 if(!A.live||!b?.ar||b.dead)return hit0.apply(this,arguments);
 if(b.ar.shield>0&&n>0){arguments[0]=n*.35;if(!b.ar.shieldNote||elapsed-b.ar.shieldNote>.7){b.ar.shieldNote=elapsed;try{G.Q4J?.num(b.x,b.y,90,'KHIÊN THẠCH ANH','#e8f6ff',true)}catch{}}}
 const n2=story()?.damage?.(b,arguments[0],arguments[1]);if(Number.isFinite(n2))arguments[0]=n2;
 const out=hit0.apply(this,arguments);
 // Khựng lại và bị đẩy lùi nhẹ khi trúng đòn (không ngắt chiêu đang ra).
 if(!b.dead&&player){const d=Math.hypot(b.x-player.x,b.y-player.y)||1;moveO(b,(b.x-player.x)/d*5,(b.y-player.y)/d*5,24);b.ar.hurt=0}
 if(b.dead&&boss===b)knockOut(b);
 return out;
};
function knockOut(b){
 for(const f of G.Q4B.fx)if(f.source===b||f.stick===b||f.caster===b){f.done=true;f.life=0;f.dmg=0}
 A.down.push(b.ar.slot);
 if(!story()?.customFallen)A.fallen.push({hero:b.hero,skin:b.skin,x:b.x,y:b.y,face:b.face,evo:P2(b),t:0,body:b.body});
 try{burst(b.x,b.y,KITS[b.hero].col,26);ring(b.x,b.y,'#ff5a4a',90,.45);shake=Math.max(shake,.22)}catch{}
 const left=nextFoe();
 if(left<0){
  Q4.clear=true;
  toast(story()?.name?story().name+' ĐÃ GỤC':'ĐỘI ĐỐI THỦ ĐÃ GỤC HẾT');
  setTimeout(()=>{if(A.live)end('win')},1500);
  return;
 }
 const c=party[active];
 if(c){c.hp=Math.min(c.maxhp,c.hp+25);c.energy=100}
 toast(short(b.hero)+' ĐÃ GỤC · +25 HP · '+short(A.foes[left])+' VÀO SÂN');
 A.lead=left;A.assist=Math.max(A.assist,6);
 boss=makeFoe(A.foes[left],left);
 boss.ar.next=2.2;
}

// ---------- Vẽ ----------
// Mỗi nhân vật giữ MỘT đối tượng thân (body) suốt trận, để bộ vẽ nhớ được nhịp bước chân,
// hướng nhìn và tiếp đất. Đòn đánh dùng đường hoạt ảnh "ra chiêu" có sẵn của bộ vẽ (t < 0,41 giây).
function paintHero(o,id,t,alpha,evo,atk,skin='original',body=o.body){
 body=body||(o.body={x:o.x,y:o.y,z:0,vx:0,vy:0,face:1,dx:1,dy:0,ground:true,attack:0,inv:0,frame:0,trail:[],t:9,max:0,dash:0});
 const moving=Math.hypot(o.vx||0,o.vy||0)>12&&!(atk<.41);
 Object.assign(body,{x:o.x,y:o.y,z:o.z||0,vx:o.vx||0,vy:o.vy||0,face:o.face||1,dx:o.face||1,ground:!(o.z>0),
  t:atk<.41?atk:9,max:atk<.41?1:0,dash:o.ar?.dash?.t||0});
 const q=pr(o.x,o.y,o.z||0),pose=charPose(id,moving,!(o.z>0),atk<.41,evo),h=q444SpriteH(pose);
 const actor=()=>actor57(id,body,t,q,pose,h,moving,alpha,false,false);
 const go=()=>o.ink17&&G.Q16FX?G.Q16FX.rival(ctx,body,q,o.ink17,A.time-o.ink17.start,actor):actor();
 try{if(G.Q444Skins?.borrow)G.Q444Skins.borrow(id,skin,go);else go()}catch{}
 return h;
}
function ringUnder(o,col,rx=22){const g=pr(o.x,o.y);ctx.save();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(g[0],g[1],rx,rx*.48,0,0,7);ctx.stroke();ctx.restore()}
const ghostBody=new Map();
const drawBoss0=drawBoss25;
drawBoss25=function(b,t){
 if(!b?.ar)return drawBoss0.apply(this,arguments);
 const ar=b.ar,k=KITS[b.hero];
 // Người đã gục: ngã xuống, chìm và mờ dần.
 for(const f of A.fallen){
  const k2=Math.min(1,f.t/1.4),fz=-k2*26;
  ctx.save();ctx.globalAlpha=1-k2;
  paintHero({x:f.x,y:f.y,z:fz,vx:0,vy:0,face:f.face},f.hero,t,1-k2,f.evo,9,f.skin,f.body);
  ctx.restore();
  if(f.t<.9)label(f.x,f.y,70,'GỤC','#ff8a73',12);
 }
 shadow3(b.x,b.y,19*(b.z>0?Math.max(.4,1-b.z/200):1));ringUnder(b,'#ff5a4a',24);
 if(ar.shield>0)light(...pr(b.x,b.y,30),48,'#d8f3ff66');
 // Bóng mờ khi lướt.
 if(ar.dash||ar.trail.length){
  ar.trail=ar.trail.filter(p=>A.time-p.t<.22);
  ar.trail.forEach((p,i)=>{
   const pb=ghostBody.get(i)||{};ghostBody.set(i,pb);
   story()?.paint({...b,x:p.x,y:p.y,z:0},t,.12+i*.05,P2(b),{atk:9})??paintHero({x:p.x,y:p.y,z:0,vx:b.vx,vy:b.vy,face:b.face},b.hero,t,.12+i*.05,P2(b),9,b.skin,pb);
  });
 }
 const hurt=ar.hurt<.12;
 const alpha=(b.flash||hurt?.62:1)*(ar.fade>0?.35:1);
 const h=story()?.paint(b,t,alpha,P2(b),ar)??paintHero(b,b.hero,t,alpha,P2(b),ar.atk,b.skin);
 const top=h/IZOOM+10+(b.z||0);
 if(ar.state==='recover')label(b.x,b.y,top+14,'SƠ HỞ','#a8ffc1',12);
 label(b.x,b.y,top,story()?.tag||'HẠNG '+RANKS[A.foeRank]+' · '+short(b.hero),'#ff9a86',11);
 for(const g of A.ghosts){
  const fade=Math.min(1,g.t*5,(g.life-g.t)*3);
  ringUnder(g,'#ff5a4a99',20);
  const gh=paintHero(g,g.hero,t,.78*fade,false,g.t-g.cast,g.skin);
  label(g.x,g.y,gh/IZOOM+10+(g.z||0),'HỖ TRỢ ĐỊCH · '+short(g.hero),'#ffb3a3',10);
 }
};
const gate0=drawGate25;
drawGate25=function(){if(A.on&&Q4.spec?.arena999)return;return gate0.apply(this,arguments)};

const hud0=updateHUD;
updateHUD=function(){
 const out=hud0.apply(this,arguments);
 const b=boss;
 if(A.live&&b?.ar&&!b.dead){
  const bar=by('bossbar'),nm=bar?.querySelector('div'),ph=by('bossphase');
  bar?.classList.remove('hidden');
  if(nm)nm.textContent=story()?.name||short(b.hero)+' · HẠNG '+RANKS[A.foeRank]+' · '+(b.ar.slot+1)+'/3';
  if(ph)ph.textContent=story()?.hud?.(b)??(b.ar.shield>0?'KHIÊN THẠCH ANH · GIẢM SÁT THƯƠNG':b.ar.state==='recover'?'SƠ HỞ · PHẢN CÔNG':(P2(b)?'TIẾN HÓA · ':'')+KITS[b.hero].tip);
 }
 return out;
};
const obj0=ldObjective;
ldObjective=function(c=ldContract){
 if(c?.arena999)return [{label:story()?'Hạ '+story().name:'Hạ đội đối thủ',have:arguments[1]?A.down.length:0,need:story()?1:3}];
 return obj0.apply(this,arguments);
};
if(typeof u4ObjTarget==='function'){const t0=u4ObjTarget;u4ObjTarget=function(){if(A.live&&ldContract?.arena999)return boss&&!boss.dead?boss:null;return t0.apply(this,arguments)}}

// ---------- Kết thúc ----------
const finish0=finish;
finish=function(win){
 if(!A.live)return finish0.apply(this,arguments);
 if(!win&&mode==='play'){const r=finish0.apply(this,arguments);if(mode==='dying')return r}
 end(win?'win':'loss');
};
const complete0=ldComplete;
ldComplete=function(win){if(A.live){end(win?'win':'loss');return}if(A.on)return;return complete0.apply(this,arguments)};
const menu0=menu;
menu=function(){
 // Rút lui giữa trận được tính là thua, không mở màn kết quả.
 if(A.live){const r=A.record=readRecord();r.played++;r.losses++;r.streak=0;saveRecord(r)}
 if(A.on)leave(false);return menu0.apply(this,arguments);
};

function end(result){
 if(!A.live)return;
 A.live=false;A.result=result;
 for(const f of G.Q4B.fx){f.done=true;f.life=0;f.dmg=0}
 projectiles=projectiles.filter(p=>!p.enemy);
 mode='end';try{clearKeys();ui(false)}catch{}
 if(story())return story().end(result==='win');
 const r=A.record=readRecord();
 r.played++;if(result==='win'){r.wins++;r.streak++;r.best=Math.max(r.best,r.streak)}else{r.losses++;r.streak=0}
 saveRecord(r);
 showResult();
}
function leave(toMenu){
 A.on=false;A.live=false;A.pending=null;A.ghosts=[];
 try{for(const f of G.Q4B.fx){f.done=true;f.life=0;f.dmg=0}}catch{}
 if(ldContract?.arena999){ldContract=null;ldAccepted=false;ldRewarded=false}
 if(boss?.ar)boss=null;
 if(dlg.open)dlg.close();
 if(toMenu)menu0();
}

// ---------- Giao diện ----------
const dlg=D.createElement('dialog');dlg.id='arena999';dlg.setAttribute('aria-labelledby','a999title');
D.body.append(dlg);
let seat=0,area=0,matchTimer=0;
const regions=G.Q75.regions;
const owned=()=>HEROES.filter(unlocked);
function defaultTeam(){
 const have=owned(),lead=have.includes(G.Q75?.main)?G.Q75.main:have[0]??0;
 const rest=[...(G.Q75?.supports?.(lead)||[]),...have].filter((v,i,a)=>v!==lead&&unlocked(v)&&a.indexOf(v)===i);
 A.team=[lead,...rest].slice(0,3);seat=0;
 area=Math.max(0,regions.findIndex(z=>z.heroes.includes(lead)));
}
const SLOT=['ĐỘI TRƯỞNG','HỖ TRỢ 1','HỖ TRỢ 2'];
const badge=(r,cls='')=>'<span class="a9rank r'+RANKS[r]+' '+cls+'" aria-label="Hạng '+RANKS[r]+'">'+RANKS[r]+'</span>';
const skinName=(id,sk)=>{if(!sk||sk==='original')return '';const list=[G.Q444Skins?.names,G.Q444Skins?.dungNames,G.Q444Skins?.linNames,G.Q444Skins?.thienNames,G.Q444Skins?.khangNames,G.Q444Skins?.dacolNames][id];return list?.[sk]?.[0]||''};
function heroCard(i){
 const label=i===7?'HEAVEN':i===9?'Giấc Mơ':short(i);
 return '<img src="'+esc(face(i))+'" alt=""><span><b>'+esc(label)+'</b></span>';
}
// The area is a view into the draft. Switching places or inspecting another
// district never rerolls the opposing team or modifies the campaign lineup.
function browse(k){
 area=(k+regions.length)%regions.length;
 const zone=regions[area];
 by('arenaRegion999').value=area;
 dlg.querySelector('.a9area output').textContent=zone.name+'　'+(area+1)+'/'+regions.length;
 const roster=dlg.querySelector('.a9roster');
 const room=QRooms1392.pages.find(p=>p.heroes.includes(zone.heroes[0]));
 roster.style.setProperty('--a9room',zone.heroes.length<=2&&room?'url("'+room.image+'")':'none');
 roster.innerHTML=zone.heroes.map(i=>{
  const name=esc(short(i));
  if(!unlocked(i))return '<button type="button" class="a9hero locked" disabled aria-label="'+name+' chưa tuyển">'+heroCard(i)+'<i aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M7 11V8a5 5 0 0 1 10 0v3"/><path fill="currentColor" d="M5 11h14v10H5z"/></svg></i></button>';
  const at=A.team.indexOf(i);
  return '<button type="button" class="a9hero'+(at>=0?' in':'')+'" data-hero="'+i+'" aria-label="'+name+(at>=0?' · '+SLOT[at]:'')+'" style="--hero:'+chars[i].color+'">'+heroCard(i)+'<i aria-hidden="true">'+(at===0?'ĐT':at>0?'HT'+at:'＋')+'</i></button>';
 }).join('');
}
function screenPick(focus){
 const r=A.record,rk=myRank();
 const slots=A.team.map((id,i)=>'<button type="button" class="a9slot'+(seat===i?' on':'')+'" data-seat="'+i+'" aria-pressed="'+(seat===i)+'" aria-label="'+SLOT[i]+' · '+esc(short(id))+'" style="--hero:'+chars[id].color+'"><small>'+SLOT[i]+'</small>'+heroCard(id)+'</button>').join('');
 const picker='<nav class="a9area" aria-label="Chọn khu vực">'+
  '<button type="button" data-area="-1" aria-keyshortcuts="PageUp" aria-label="Khu trước">‹</button>'+
  '<div><output aria-hidden="true"></output><select id="arenaRegion999" aria-label="Khu vực">'+
  regions.map((z,i)=>'<option value="'+i+'">'+esc(z.name)+'</option>').join('')+'</select></div>'+
  '<button type="button" data-area="1" aria-keyshortcuts="PageDown" aria-label="Khu sau">›</button></nav>';
 const tip=A.team.length<3?'Săn quái để tuyển thêm người.':'Chọn vị trí, rồi chọn người.';
 dlg.innerHTML='<div class="a9wrap a9draft"><header class="a9head"><div><h2 id="a999title">ĐẤU TRƯỜNG</h2><p>Hạ 3 đối thủ cùng hạng.</p></div><button type="button" class="a9x" data-act="close" aria-label="Đóng">×</button></header>'+
  '<section class="a9me">'+badge(rk,'big')+'<div><b>ĐẤU MÁY</b><span class="a9rec">Thắng <b>'+r.wins+'</b> · Thua <b>'+r.losses+'</b> · Chuỗi tốt nhất <b>'+r.best+'</b></span></div></section>'+
  '<section class="a9pick"><div><h3>ĐỘI CỦA BẠN</h3><div class="a9slots">'+slots+'</div></div><div class="a9district">'+picker+'<div class="a9roster" role="group" aria-label="Đổi '+SLOT[seat]+'"></div></div></section>'+
  '<footer class="a9foot"><span class="a9fine">'+tip+'</span><button type="button" class="a9go" data-act="find">XEM ĐỐI THỦ →</button></footer></div>';
 browse(area);
 if(focus)dlg.querySelector(focus)?.focus({preventScroll:true});
}
function screenMatch(){
 clearTimeout(matchTimer);
 // Đã bốc thì giữ nguyên đối thủ và bản đồ cho tới khi vào trận. Không đổi đối thủ.
 if(!A.drawn){
  const m=pickMap(),foes=shuffle(KITS.map((_,i)=>i)).slice(0,3);
  A.drawn={zone:m.zone,theme:m.theme,name:m.name,foes,skins:foes.map(pickSkin),team:rnd(TEAMNAMES),rank:myRank()};
 }
 const m=A.drawn;
 Object.assign(A,{zone:m.zone,theme:m.theme,mapName:m.name,foes:m.foes.slice(),skins:m.skins.slice(),foeTeam:m.team,foeRank:m.rank});
 m.foes.forEach((id,i)=>G.Q444Skins?.preload?.(id,m.skins[i]));
 const rk=myRank();
 const side=(list,foe)=>list.map((id,i)=>{const sk=foe?skinName(id,A.skins[i]):'';return '<li style="--hero:'+chars[id].color+'"><img src="'+esc(face(id,foe?A.skins[i]:undefined))+'" alt=""><span><b>'+esc(short(id))+'</b>'+(sk?'<small class="a9skin">'+esc(sk)+'</small>':'')+'</span></li>'}).join('');
 dlg.innerHTML='<div class="a9wrap a9match searching"><header class="a9head"><div><small>ĐẤU TRƯỜNG</small><h2 id="a999title">ĐANG XẾP ĐỘI…</h2><p class="a9map">Bản đồ <b>'+esc(m.name)+'</b></p></div><button type="button" class="a9x" data-act="pick" aria-label="Quay lại">×</button></header>'+
  '<section class="a9vs"><div class="a9side blue"><h3>'+badge(rk)+'ĐỘI CỦA BẠN</h3><ul>'+side(A.team,false)+'</ul></div><div class="a9mid">VS</div><div class="a9side red"><h3>'+badge(A.foeRank)+'ĐỘI '+esc(A.foeTeam.toUpperCase())+'</h3><ul>'+side(A.foes,true)+'</ul></div></section>'+
  '<p class="a9how"><b>'+esc(short(A.foes[0]))+'</b> · '+esc(KITS[A.foes[0]].tip)+'</p>'+
  '<footer class="a9foot"><button type="button" class="a9ghost" data-act="pick">Đổi đội</button><button type="button" class="a9go" data-act="go" disabled>VÀO TRẬN →</button></footer></div>';
 matchTimer=setTimeout(()=>{const w=dlg.querySelector('.a9match');if(!w)return;w.classList.remove('searching');const h=by('a999title');if(h)h.textContent='SẴN SÀNG';const go=dlg.querySelector('[data-act=go]');if(go){go.disabled=false;go.focus()}},1400);
}
function showResult(){
 const win=A.result==='win',r=A.record,sec=Math.round(A.time),rk=myRank();
 const row=(list,foe)=>list.map((id,i)=>'<li class="'+(foe&&A.down.includes(i)?'ko':'')+'" style="--hero:'+chars[id].color+'"><img src="'+esc(face(id,foe?A.skins[i]:undefined))+'" alt=""><b>'+esc(short(id))+'</b>'+(foe?'<small>'+(A.down.includes(i)?'ĐÃ GỤC':'CÒN ĐỨNG')+'</small>':'<small>'+(i?'HỖ TRỢ':'ĐỘI TRƯỞNG')+'</small>')+'</li>').join('');
 dlg.innerHTML='<div class="a9wrap a9result '+(win?'win':'loss')+'"><small>ĐẤU TRƯỜNG · '+esc(A.mapName||'')+'</small><h2 id="a999title">'+(win?'CHIẾN THẮNG':'THẤT BẠI')+'</h2>'+
  '<p>'+(win?'Hạ gọn đội '+esc(A.foeTeam)+' trong '+sec+' giây.':'Đội của bạn gục khi đã hạ '+A.down.length+'/3 đối thủ.')+'</p>'+
  '<div class="a9vs"><div class="a9side blue"><h3>'+badge(rk)+'ĐỘI CỦA BẠN</h3><ul>'+row(A.team,false)+'</ul></div><div class="a9side red"><h3>'+badge(A.foeRank)+'ĐỘI '+esc(String(A.foeTeam).toUpperCase())+'</h3><ul>'+row(A.foes,true)+'</ul></div></div>'+
  '<p class="a9rec">Thắng <b>'+r.wins+'</b> · Thua <b>'+r.losses+'</b> · Chuỗi thắng <b>'+r.streak+'</b></p>'+
  '<footer class="a9foot"><button type="button" class="a9go" data-act="again">TRẬN MỚI</button><button type="button" class="a9ghost" data-act="team">ĐỔI ĐỘI</button><button type="button" class="a9ghost" data-act="menu">VỀ MENU</button></footer></div>';
 if(!dlg.open)dlg.showModal();
 dlg.querySelector('[data-act=again]')?.focus();
}

function launch(){
 if(A.live)return;
 clearTimeout(matchTimer);
 const c=ldMake('A',0);
 Object.assign(c,{arena999:true,boss:true,zone:A.zone,c:0,s:0,k:0,optS:0,optK:0,special:false,song:null,dem:null,a5:null,do99:false,boss997:undefined,
  risk68:0,mod:null,coins:0,xp:0,bonus:0,title:'Đấu trường · '+(A.mapName||''),cat:'Đấu trường',condition:'Đội '+A.foeTeam+' · hạng '+RANKS[A.foeRank]});
 A.drawn=null;A.pw=previewPower(A.team[0]);
 A.contract=c;A.on=true;A.pending=c;A.live=true;
 if(dlg.open)dlg.close();
 try{
  ldContract=c;ldAccepted=false;ldRewarded=false;mode='brief';
  const lead=Number.isInteger(G.Q75?.main)?G.Q75.main:chosen;
  if(G.Q75?.unlocked?.(chosen)===false)chosen=lead;
  // Đấu trường không phát phim mở kèo; phim vẫn để dành cho kèo thật trong tuần.
  const film=G.Q69Film;let hid=false;
  try{if(film){G.Q69Film=null;hid=G.Q69Film!==film}}catch{}
  try{if(G.Q75?.launchReady)G.Q75.launchReady(c);else ldDeploy()}
  finally{if(hid)try{G.Q69Film=film}catch{}}
 }catch(e){console.error(e)}
 A.pending=null;
 if(mode!=='play'&&mode!=='entry69'){
  A.live=false;A.on=false;
  if(ldContract===c){ldContract=null;ldAccepted=false}
  try{menu0()}catch{}
  screenPick();if(!dlg.open)dlg.showModal();
  return;
 }
 A.lead=0;
 // Thanh kèo trên HUD hiện đúng hạng nhà thám hiểm của trận (cùng hạng với người chơi).
 c.rank=RANKS[A.foeRank];c.ri=A.foeRank;
 // Tính lại theo sức mạnh thật sau khi vào trận (Nâng cấp đã cộng vào đội trưởng).
 const pw=livePower(),b=boss;
 if(b?.ar&&!b.dead&&A.pw?.hp){const f=pw.hp/A.pw.hp;b.hp=Math.round(b.hp*f);b.max=Math.round(b.max*f)}
 A.pw=pw;
}
function act(a){
 if(a==='close'){clearTimeout(matchTimer);dlg.close();return}
 if(a==='pick'||a==='team'){clearTimeout(matchTimer);if(A.on&&!A.live)leave(true);screenPick();if(!dlg.open)dlg.showModal();return}
  if(a==='find'){screenMatch();return}
 if(a==='go'){launch();return}
 if(a==='again'){leave(true);screenMatch();if(!dlg.open)dlg.showModal();return}
 if(a==='menu'){leave(true);return}
}
dlg.addEventListener('click',e=>{
 const b=e.target.closest?.('button');if(!b||b.disabled)return;
 if(b.dataset.act){act(b.dataset.act);return}
 if(b.dataset.area!=null){browse(area+Number(b.dataset.area));return}
 if(b.dataset.seat!=null){seat=+b.dataset.seat;screenPick('[data-seat="'+seat+'"]');return}
 if(b.dataset.hero!=null){
  const id=+b.dataset.hero;if(!HEROES.includes(id)||!unlocked(id))return;
  const old=A.team.indexOf(id);
  if(old>=0){[A.team[old],A.team[seat]]=[A.team[seat],A.team[old]]}else A.team[seat]=id;
  seat=(seat+1)%A.team.length;screenPick('[data-hero="'+id+'"]');
 }
});
dlg.addEventListener('change',e=>{if(e.target.id==='arenaRegion999')browse(e.target.selectedIndex)});
dlg.addEventListener('cancel',e=>{if(A.on&&!A.live){e.preventDefault();leave(true)}else clearTimeout(matchTimer)});
// Phím trong hộp thoại không lọt xuống game.
dlg.addEventListener('keydown',e=>{
 if(e.key!=='Escape'&&e.key!=='Tab')e.stopPropagation();
 if((e.key==='PageUp'||e.key==='PageDown')&&dlg.querySelector('.a9pick')){
  e.preventDefault();browse(area+(e.key==='PageDown'?1:-1));
  if(!dlg.contains(D.activeElement))by('arenaRegion999').focus({preventScroll:true});
 }
});
openBtn.addEventListener('click',()=>{
 if(G.Q444StreetHub?.active||G.Q59Tap?.active||mode!=='menu')return;
 A.record=readRecord();defaultTeam();screenPick();if(!dlg.open)dlg.showModal();
});
G.QArena999=Object.freeze({get state(){return A},kits:KITS,launch,get active(){return A.live}});
})();

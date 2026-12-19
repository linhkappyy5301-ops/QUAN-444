/* QUẬN 444 · 9.9.9 · ĐẤU TRƯỜNG
   Hai đội nhà thám hiểm đấu nhau ngay trong bản đồ của chế độ chính,
   giống một trận đánh trùm: người chơi điều khiển đội trưởng như thường lệ,
   đội đối thủ do máy điều khiển, lần lượt từng người ra sân, hai người còn lại
   nhảy vào hỗ trợ. Bản đồ và đội đối thủ được bốc ngẫu nhiên mỗi trận.
   Không có máy chủ ghép trận: đối thủ là BOT. Không trả thưởng hợp đồng,
   không tính tiến độ tuyển người hay nhiệm vụ trang phục. */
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
openBtn.innerHTML='ĐẤU TRƯỜNG<small>Đội thám hiểm · 3 đấu 3</small>';
openBtn.title='Hai đội nhà thám hiểm đấu nhau như trận trùm';
nav.insertBefore(openBtn,prefs);

const N=6,HEROES=[0,1,2,3,4,5];
// Đội đối thủ mạnh hơn sức mạnh hiện tại của đội trưởng người chơi ×1,7
// (máu tối đa và công sau Nâng cấp).
const POWER=1.7;
function previewPower(lead){let n=0;try{n=LD.upgrades?.[lead]||0}catch{}return {hp:chars[lead].hp+n*7,atk:(chars[lead].atk+n*2)/chars[lead].atk}}
function livePower(){const c=party[active],b=chars[active];return {hp:c.maxhp,atk:Math.max(1,c.atk/b.atk)}}
const short=i=>String(chars[i]?.name||'').replace('QUÁI! ','');
const face=i=>{try{return portraitURL72(i)}catch{return 'assets/duy-face.png'}};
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
const A={on:false,live:false,team:[0,1,2],foes:[],down:[],lead:0,zone:0,theme:'hem',ghosts:[],assist:7,time:0,hurt:0,result:null,contract:null,pending:null,record:readRecord()};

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
 const pw=A.pw||previewPower(A.team[0]),hp=Math.round(POWER*pw.hp);
 return {x:best.x,y:best.y,z:0,vx:0,vy:0,hp,max:hp,timer:99,action:'arena',flash:0,marked:0,stun:0,frozen:0,dead:false,awake:true,phase:1,face:-1,hero:id,
  name:short(id),
  intro99:{serial:900+slot,name:chars[id].name,tag:'Đội đối thủ · Ra sân '+(slot+1)+'/3',ink:chars[id].color||k.col,glow:'#ff5a4a',h:118},
  ar:{state:'ready',wait:0,next:1.6+Math.random(),basic:1.2,last:'',side:Math.random()<.5?1:-1,sideT:2,shield:0,fade:0,att:0,slot}};
}

// Đội của người chơi được mượn đủ sáu người trong đấu trường. Không đổi hồ sơ tuyển người.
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
 A.lead=0;A.down=[];A.ghosts=[];A.assist=8;A.time=0;A.hurt=0;
 boss=makeFoe(A.foes[0],0);
});

// ---------- AI ----------
function steer(b,p,d,k,dt){
 const ar=b.ar,v=k.speed*(P2(b)?1.15:1)*(ar.fade>0?1.5:1);
 ar.sideT-=dt;if(ar.sideT<=0){ar.side*=-1;ar.sideT=1.6+Math.random()*1.8}
 const ux=(p.x-b.x)/(d||1),uy=(p.y-b.y)/(d||1);
 let dx=0,dy=0;
 if(d>k.keep+35){dx=ux;dy=uy}
 else if(d<k.keep-45){dx=-ux;dy=-uy}
 dx+=-uy*ar.side*.75;dy+=ux*ar.side*.75;
 const m=Math.hypot(dx,dy)||1,x0=b.x,y0=b.y;
 moveO(b,dx/m*v*dt,dy/m*v*dt,24);
 const c=clampR(b.x,b.y,30);b.x=c.x;b.y=c.y;
 b.vx=(b.x-x0)/dt;b.vy=(b.y-y0)/dt;
 if(Math.abs(b.vx)>5)b.face=b.vx<0?-1:1;
}
function cast(b,p){
 const k=KITS[b.hero],names=Object.keys(k.skills).filter(n=>n!==b.ar.last),n=rnd(names);
 b.ar.last=n;b.ar.state='cast';b.ar.att=.5;
 b.ar.wait=G.Q4B&&k.skills[n].call(k,b,p)||1;
 b.face=p.x<b.x?-1:1;
 try{G.Q4J?.num(b.x,b.y,96,SKILLNAME[n]||n,k.col,true)}catch{}
}
function callAssist(){
 const pool=A.foes.filter((id,i)=>i!==A.lead&&!A.down.includes(i));
 if(!pool.length||!player)return;
 const id=rnd(pool),a=Math.random()*Math.PI*2,c=clampR(player.x+Math.cos(a)*190,player.y+Math.sin(a)*150),q=freeNear(c.x,c.y);
 const g={x:q.x,y:q.y,z:0,vx:0,vy:0,face:q.x>player.x?-1:1,hero:id,t:0,life:1.7,dead:false,phase:1};
 A.ghosts.push(g);
 try{burst(g.x,g.y,KITS[id].col,18);ring(g.x,g.y,'#ff5a4a',60,.35)}catch{}
 KITS[id].assist(g,player);
 toast('HỖ TRỢ ĐỐI THỦ · '+short(id));
}
function tick(dt){
 A.time+=dt;
 for(const g of A.ghosts)g.t+=dt;
 A.ghosts=A.ghosts.filter(g=>g.t<g.life);
 const b=boss,p=player;
 if(!b?.ar||b.dead||!p)return;
 const ar=b.ar,k=KITS[b.hero];
 b.action='arena';b.timer=99;b.awake=true;
 ar.shield=Math.max(0,ar.shield-dt);ar.fade=Math.max(0,ar.fade-dt);ar.att=Math.max(0,ar.att-dt);
 if(b.phase<2&&b.hp<b.max*.5){
  b.phase=2;ar.state='recover';ar.wait=.5;
  try{ring(b.x,b.y,k.col,110,.5);burst(b.x,b.y,k.col,30);shake=Math.max(shake,.2)}catch{}
  toast(short(b.hero)+' · TIẾN HÓA');
 }
 if(b.stun>0||b.frozen>0){if(ar.state==='cast'){ar.state='recover';ar.wait=1}b.vx=b.vy=0;return}
 A.assist-=dt;if(A.assist<=0){callAssist();A.assist=(P2(b)?8:10)+Math.random()*3}
 const d=dist(b,p);
 if(ar.state==='cast'){ar.wait-=dt;b.vx=b.vy=0;if(ar.wait<=0){ar.state='recover';ar.wait=(P2(b)?.85:1.25);b.marked=Math.max(b.marked||0,ar.wait)}return}
 if(ar.state==='recover'){ar.wait-=dt;b.vx=b.vy=0;if(ar.wait<=0){ar.state='ready';ar.next=(P2(b)?1.5:2.2)+Math.random()*1.2}return}
 steer(b,p,d,k,dt);
 ar.basic-=dt;
 if(ar.basic<=0&&d<k.reach){k.basic.call(k,b,p);ar.basic=k.rate*(P2(b)?.8:1);ar.att=.3}
 ar.next-=dt;
 if(ar.next<=0&&d<k.reach+120)cast(b,p);
}
// Sát thương nhận vào theo một mức cố định cho đấu trường, không theo hạng kèo.
if(typeof q4Challenge==='function'){
 const ch0=q4Challenge,rows=new Map();
 q4Challenge=function(){
  const c=ch0.apply(this,arguments);
  if(!c||!A.live||!ldContract?.arena999)return c;
  // Một đối tượng cố định cho mỗi mức sức mạnh, để các module cache theo đối tượng vẫn đúng.
  const atk=A.pw?.atk||1,key=c.rank+'|'+c.tier+'|'+atk;
  if(!rows.has(key))rows.set(key,{...c,force:POWER*atk,damage:0,cap:.4,hp:0,bossLife:1});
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
 const out=hit0.apply(this,arguments);
 if(b.dead&&boss===b)knockOut(b);
 return out;
};
function knockOut(b){
 for(const f of G.Q4B.fx)if(f.source===b||f.stick===b||f.caster===b){f.done=true;f.life=0;f.dmg=0}
 A.down.push(b.ar.slot);
 const left=nextFoe();
 if(left<0){
  Q4.clear=true;
  toast('ĐỘI ĐỐI THỦ ĐÃ GỤC HẾT');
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
function paintHero(o,id,t,alpha,evo,att){
 const q=pr(o.x,o.y,o.z||0),moving=Math.hypot(o.vx||0,o.vy||0)>8;
 const pose=charPose(id,moving,true,att,evo),h=q444SpriteH(pose);
 const body={x:o.x,y:o.y,z:o.z||0,vx:o.vx||0,vy:o.vy||0,face:o.face||1,dx:o.face||1,dy:0,ground:true,attack:att?.2:0,inv:0,frame:0,trail:[],t:0};
 try{actor57(id,body,t,q,pose,h,moving,alpha,false,true)}catch{}
 return h;
}
function ringUnder(o,col,rx=22){const g=pr(o.x,o.y);ctx.save();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(g[0],g[1],rx,rx*.48,0,0,7);ctx.stroke();ctx.restore()}
const drawBoss0=drawBoss25;
drawBoss25=function(b,t){
 if(!b?.ar)return drawBoss0.apply(this,arguments);
 const ar=b.ar,k=KITS[b.hero];
 shadow3(b.x,b.y,19);ringUnder(b,'#ff5a4a',24);
 if(ar.shield>0)light(...pr(b.x,b.y,30),48,'#d8f3ff66');
 const alpha=(b.flash?.65:1)*(ar.fade>0?.35:1);
 const h=paintHero(b,b.hero,t,alpha,P2(b),ar.att>0);
 const top=h/IZOOM+10;
 if(ar.state==='recover')label(b.x,b.y,top+14,'SƠ HỞ','#a8ffc1',12);
 label(b.x,b.y,top,'ĐỐI THỦ · '+short(b.hero),'#ff9a86',11);
 for(const g of A.ghosts){
  const fade=Math.min(1,g.t*5,(g.life-g.t)*3);
  ringUnder(g,'#ff5a4a99',20);
  const gh=paintHero(g,g.hero,t,.72*fade,false,g.t<.5);
  label(g.x,g.y,gh/IZOOM+10,'HỖ TRỢ ĐỊCH · '+short(g.hero),'#ffb3a3',10);
 }
 const sheet=by('bossIntro97');
 if(sheet&&!sheet.hidden){const c=sheet.querySelector('.class97');const txt='ĐẤU TRƯỜNG · ĐỐI THỦ '+(ar.slot+1)+'/3';if(c&&c.textContent!==txt)c.textContent=txt}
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
  if(nm)nm.textContent=short(b.hero)+' · ĐỐI THỦ '+(b.ar.slot+1)+'/3';
  if(ph)ph.textContent=b.ar.shield>0?'KHIÊN THẠCH ANH · GIẢM SÁT THƯƠNG':b.ar.state==='recover'?'SƠ HỞ · PHẢN CÔNG':(P2(b)?'TIẾN HÓA · ':'')+KITS[b.hero].tip;
 }
 return out;
};
const obj0=ldObjective;
ldObjective=function(c=ldContract){
 if(c?.arena999)return [{label:'Hạ đội đối thủ',have:arguments[1]?A.down.length:0,need:3}];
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
let seat=0,matchTimer=0;
function defaultTeam(){
 const lead=Number.isInteger(G.Q75?.main)?G.Q75.main:0;
 const rest=[...(G.Q75?.supports?.(lead)||[]),...HEROES].filter((v,i,a)=>v!==lead&&a.indexOf(v)===i);
 A.team=[lead,...rest].slice(0,3);seat=0;
}
const SLOT=['ĐỘI TRƯỞNG · BẠN ĐIỀU KHIỂN','HỖ TRỢ 1 · PHÍM 1','HỖ TRỢ 2 · PHÍM 2'];
function heroCard(i,cls,extra=''){return '<img src="'+esc(face(i))+'" alt=""><span><b>'+esc(short(i))+'</b><small>'+esc(extra||chars[i].support||'')+'</small></span>'}
function screenPick(){
 const r=A.record;
 const slots=A.team.map((id,i)=>'<button type="button" class="a9slot'+(seat===i?' on':'')+'" data-seat="'+i+'" style="--hero:'+chars[id].color+'"><small>'+SLOT[i]+'</small>'+heroCard(id)+'</button>').join('');
 const roster=HEROES.map(i=>{const at=A.team.indexOf(i);return '<button type="button" class="a9hero'+(at>=0?' in':'')+'" data-hero="'+i+'" style="--hero:'+chars[i].color+'">'+heroCard(i,'',KITS[i].tip)+'<i>'+(at===0?'ĐT':at>0?'HT'+at:'＋')+'</i></button>'}).join('');
 dlg.innerHTML='<div class="a9wrap"><header class="a9head"><div><small>QUẬN 444 · CHẾ ĐỘ PVP</small><h2 id="a999title">ĐẤU TRƯỜNG</h2><p>Hai đội thám hiểm 3 đấu 3, đánh như trận trùm. Bản đồ và đội đối thủ bốc ngẫu nhiên.</p></div><button type="button" class="a9x" data-act="close" aria-label="Đóng">×</button></header>'+
  '<section class="a9pick"><div><h3>ĐỘI CỦA BẠN</h3><p class="a9note">Chọn ô rồi chọn người. Đấu trường cho mượn đủ 6 người, không tốn tài nguyên.</p><div class="a9slots">'+slots+'</div></div><div><h3>NHÀ THÁM HIỂM</h3><div class="a9roster">'+roster+'</div></div></section>'+
  '<footer class="a9foot"><span class="a9rec">Đã đấu <b>'+r.played+'</b> · Thắng <b>'+r.wins+'</b> · Thua <b>'+r.losses+'</b> · Chuỗi thắng tốt nhất <b>'+r.best+'</b></span><div><button type="button" class="a9ghost" data-act="random">Đội ngẫu nhiên</button><button type="button" class="a9go" data-act="find">TÌM ĐỐI THỦ →</button></div></footer>'+
  '<p class="a9fine">Đối thủ là đội BOT. Chưa có PvP giữa hai máy vì game chưa có máy chủ ghép trận.</p></div>';
}
function screenMatch(){
 clearTimeout(matchTimer);
 // Đã bốc thì giữ nguyên đối thủ và bản đồ cho tới khi vào trận. Không đổi đối thủ.
 if(!A.drawn){const m=pickMap();A.drawn={zone:m.zone,theme:m.theme,name:m.name,foes:shuffle(HEROES).slice(0,3)}}
 const m=A.drawn;A.zone=m.zone;A.theme=m.theme;A.mapName=m.name;A.foes=m.foes.slice();
 const pw=previewPower(A.team[0]),foeHp=Math.round(POWER*pw.hp);
 const side=(list,foe)=>list.map((id,i)=>'<li style="--hero:'+chars[id].color+'"><img src="'+esc(face(id))+'" alt=""><span><small>'+(foe?'RA SÂN '+(i+1):i?'HỖ TRỢ '+i:'ĐỘI TRƯỞNG')+'</small><b>'+esc(short(id))+'</b></span></li>').join('');
 dlg.innerHTML='<div class="a9wrap a9match searching"><header class="a9head"><div><small>ĐẤU TRƯỜNG · GHÉP TRẬN</small><h2 id="a999title">ĐANG TÌM ĐỐI THỦ…</h2><p class="a9map">Bản đồ: <b>'+esc(m.name)+'</b></p></div><button type="button" class="a9x" data-act="pick" aria-label="Quay lại">×</button></header>'+
  '<section class="a9vs"><div class="a9side blue"><h3>ĐỘI CỦA BẠN</h3><ul>'+side(A.team,false)+'</ul></div><div class="a9mid">VS</div><div class="a9side red"><h3>ĐỘI ĐỐI THỦ · BOT</h3><ul>'+side(A.foes,true)+'</ul></div></section>'+
  '<p class="a9how"><b>Đối thủ mạnh ×1,7 so với '+esc(short(A.team[0]))+' hiện tại:</b> mỗi người '+foeHp+' máu (bạn '+pw.hp+'), sát thương ×'+(POWER*pw.atk).toFixed(2).replace('.',',')+'. Đối thủ ra sân lần lượt như trùm. Hai người chưa ra sân sẽ nhảy vào hỗ trợ. Hạ đủ 3 người để thắng. Mỗi lần hạ một người, bạn hồi 25 HP.</p>'+
  '<footer class="a9foot"><button type="button" class="a9ghost" data-act="pick">Đổi đội</button><button type="button" class="a9go" data-act="go" disabled>VÀO TRẬN →</button></footer></div>';
 matchTimer=setTimeout(()=>{const w=dlg.querySelector('.a9match');if(!w)return;w.classList.remove('searching');const h=by('a999title');if(h)h.textContent='ĐÃ TÌM THẤY ĐỐI THỦ';const go=dlg.querySelector('[data-act=go]');if(go){go.disabled=false;go.focus()}},1100);
}
function showResult(){
 const win=A.result==='win',r=A.record,sec=Math.round(A.time);
 const row=(list,foe)=>list.map((id,i)=>'<li class="'+(foe&&A.down.includes(i)?'ko':'')+'" style="--hero:'+chars[id].color+'"><img src="'+esc(face(id))+'" alt=""><b>'+esc(short(id))+'</b>'+(foe?'<small>'+(A.down.includes(i)?'ĐÃ GỤC':'CÒN ĐỨNG')+'</small>':'<small>'+(i?'HỖ TRỢ':'ĐỘI TRƯỞNG')+'</small>')+'</li>').join('');
 dlg.innerHTML='<div class="a9wrap a9result '+(win?'win':'loss')+'"><small>ĐẤU TRƯỜNG · '+esc(A.mapName||'')+'</small><h2 id="a999title">'+(win?'CHIẾN THẮNG':'THẤT BẠI')+'</h2>'+
  '<p>'+(win?'Đội của bạn hạ đủ 3 đối thủ trong '+sec+' giây.':'Đội của bạn gục khi đã hạ '+A.down.length+'/3 đối thủ. Canh vùng báo trước và phản công lúc đối thủ SƠ HỞ.')+'</p>'+
  '<div class="a9vs"><div class="a9side blue"><h3>ĐỘI CỦA BẠN</h3><ul>'+row(A.team,false)+'</ul></div><div class="a9side red"><h3>ĐỘI ĐỐI THỦ</h3><ul>'+row(A.foes,true)+'</ul></div></div>'+
  '<p class="a9rec">Thắng <b>'+r.wins+'</b> · Thua <b>'+r.losses+'</b> · Chuỗi thắng <b>'+r.streak+'</b></p>'+
  '<footer class="a9foot"><button type="button" class="a9go" data-act="again">ĐẤU TIẾP · ĐỐI THỦ MỚI</button><button type="button" class="a9ghost" data-act="team">ĐỔI ĐỘI</button><button type="button" class="a9ghost" data-act="menu">VỀ MENU</button></footer></div>';
 if(!dlg.open)dlg.showModal();
 dlg.querySelector('[data-act=again]')?.focus();
}

function launch(){
 if(A.live)return;
 clearTimeout(matchTimer);
 const c=ldMake('A',0);
 Object.assign(c,{arena999:true,boss:true,zone:A.zone,c:0,s:0,k:0,optS:0,optK:0,special:false,song:null,dem:null,a5:null,do99:false,boss997:undefined,
  risk68:0,mod:null,coins:0,xp:0,bonus:0,title:'Đấu trường · '+(A.mapName||''),cat:'Đấu trường',condition:'3 đấu 3 · đội BOT'});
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
 // Tính lại theo sức mạnh thật sau khi vào trận (Nâng cấp đã cộng vào đội trưởng).
 const pw=livePower(),b=boss;
 if(b?.ar&&!b.dead&&A.pw?.hp){const f=pw.hp/A.pw.hp;b.hp=Math.round(b.hp*f);b.max=Math.round(b.max*f)}
 A.pw=pw;
}
function act(a){
 if(a==='close'){clearTimeout(matchTimer);dlg.close();return}
 if(a==='pick'||a==='team'){clearTimeout(matchTimer);if(A.on&&!A.live)leave(true);screenPick();if(!dlg.open)dlg.showModal();return}
 if(a==='random'){A.team=shuffle(HEROES).slice(0,3);seat=0;screenPick();return}
 if(a==='find'){screenMatch();return}
 if(a==='go'){launch();return}
 if(a==='again'){leave(true);screenMatch();if(!dlg.open)dlg.showModal();return}
 if(a==='menu'){leave(true);return}
}
dlg.addEventListener('click',e=>{
 const b=e.target.closest?.('button');if(!b||b.disabled)return;
 if(b.dataset.act){act(b.dataset.act);return}
 if(b.dataset.seat!=null){seat=+b.dataset.seat;screenPick();return}
 if(b.dataset.hero!=null){
  const id=+b.dataset.hero;if(!HEROES.includes(id))return;
  const old=A.team.indexOf(id);
  if(old>=0){[A.team[old],A.team[seat]]=[A.team[seat],A.team[old]]}else A.team[seat]=id;
  seat=(seat+1)%3;screenPick();
 }
});
dlg.addEventListener('cancel',e=>{if(A.on&&!A.live){e.preventDefault();leave(true)}else clearTimeout(matchTimer)});
// Phím trong hộp thoại không lọt xuống game.
dlg.addEventListener('keydown',e=>{if(e.key!=='Escape'&&e.key!=='Tab')e.stopPropagation()});
openBtn.addEventListener('click',()=>{
 if(G.Q444StreetHub?.active||G.Q59Tap?.active||mode!=='menu')return;
 A.record=readRecord();defaultTeam();screenPick();if(!dlg.open)dlg.showModal();
});
G.QArena999=Object.freeze({get state(){return A},kits:KITS,launch,get active(){return A.live}});
})();

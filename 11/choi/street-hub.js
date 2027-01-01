// QUẬN 444 — district exploration. No changes to combat maps, save schema or canon.
(()=>{
'use strict';
// World coordinates are shared by the pocket map and pathfinder only. Each
// neighbourhood has its own stage, gate openings and collision footprints.
const ZW=880,ZH=600,W=ZW*2,H=ZH*2,G=20;
const ranks=['F','E','D','C','B','A','S'],colors=['#a7adb0','#cd8a56','#57b6ee','#62cf62','#b485f7','#ffc93c','#e6f4ff'];
const zones=[
 {name:'PHƯỜNG RỈ SÉT',sub:'Trụ sở · khu dân cư',ink:'#e9b678',stone:'#56453e',road:'#353335',light:'#ff9346',tile:40},
 {name:'CHỢ ĐÊM',sub:'Hàng ăn · tiệm trang phục',ink:'#ffa58b',stone:'#573a42',road:'#3b3038',light:'#ff4968',tile:32},
 {name:'HẺM CƠ KHÍ',sub:'Xưởng Sắt · nâng cấp',ink:'#ebb568',stone:'#51463a',road:'#353738',light:'#e38c2e',tile:56},
 {name:'BẾN HÀNG',sub:'Kho hàng · trạm radio',ink:'#85d8c9',stone:'#36484d',road:'#283b43',light:'#25cfc9',tile:48}
].map((z,i)=>({...z,i,x:i%2*ZW,y:(i>>1)*ZH,w:ZW,h:ZH,blocks:[],props:[],gates:[]}));
function zoneAt(x,y){return zones[(y>=ZH?2:0)+(x>=ZW?1:0)]}
for(const z of zones){
 const dx=z.i%2?-1:1,dy=z.i>=2?-1:1;
 z.gates.push({x:z.x+(dx>0?ZW:0),y:z.y+300,dx,dy:0,to:z.i+dx},
  {x:z.x+440,y:z.y+(dy>0?ZH:0),dx:0,dy,to:z.i+2*dy});
}
const landmarks=[
 {id:'hq',x:218,y:200,name:'TRỤ SỞ 444',prop:'nha-pho',color:'#e3c28e',kind:'service',desc:'Hồ sơ và đội hình'},
 {id:'skin',x:1090,y:198,name:'TIỆM TRANG PHỤC',prop:'nha-pho',color:'#cf9bdf',kind:'service',desc:'Bộ sưu tập skin'},
 {id:'upgrade',x:212,y:799,name:'XƯỞNG SẮT',prop:'sua-xe',color:'#efa366',kind:'service',desc:'Nâng chỉ số và luyện chiêu'},
 {id:'gear',x:1110,y:804,name:'KHO TRANG BỊ',prop:'chot-bao-ve',color:'#82cbbd',kind:'service',desc:'Xem túi cứu thương và đồ đã sở hữu'},
 {id:'rice',x:621,y:193,name:'CƠM TẤM CÔ TƯ',prop:'com-tam',color:'#e2b57a',kind:'talk',desc:'Quán cơm khuya',line:'Quán cơm khuya'},
 {id:'bread',x:1540,y:503,name:'BÁNH MÌ NÓNG',prop:'banh-mi',color:'#e2b57a',kind:'talk',desc:'Ghé xe bánh mì',line:'Ghé xe bánh mì'},
 {id:'radio',x:1500,y:792,name:'TRẠM RADIO',prop:'chot-bao-ve',color:'#8fc6ba',kind:'talk',desc:'Nghe tin khu phố',line:'Nghe tin khu phố'},
 {id:'parking',x:639,y:1100,name:'BÃI GIỮ XE',prop:'bai-xe',color:'#aeaea7',kind:'talk',desc:'Hỏi thăm người giữ xe',line:'Hỏi thăm người giữ xe'},
 {id:'snails',x:1460,y:191,name:'ỐC KHUYA',prop:'oc',color:'#e2b57a',kind:'talk',desc:'Quán ốc vỉa hè',line:'Quán ốc vỉa hè'}
];
const missionLoc=[[578,436],[650,851],[1165,440],[1495,1070],[246,1070],[1092,1072],[1310,250]];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function block(z,x,y,w,h){
 z.blocks.push({x:z.x+x,y:z.y+y,w,h});
}
function prop(z,x,y,art,h,w,d){
 z.props.push({x:z.x+x,y:z.y+y,h,art});
 block(z,x-w/2,y-d,w,d+5);
}
for(const z of zones){
 // The two open breaks in each perimeter line up with its neighbours.
 for(const side of [0,1]){
  if(side===z.i%2)block(z,side?ZW-24:0,0,24,ZH);
  else {block(z,side?ZW-24:0,0,24,206);block(z,side?ZW-24:0,394,24,206)}
  if(side===(z.i>>1))block(z,0,side?ZH-24:0,ZW,24);
  else {block(z,0,side?ZH-24:0,344,24);block(z,536,side?ZH-24:0,344,24)}
 }
 for(const p of landmarks.filter(p=>zoneAt(p.x,p.y)===z)){
  const w=p.prop==='nha-pho'?118:114;
  block(z,p.x-z.x-w/2,p.y-z.y-70,w,60);
  prop(z,p.x-z.x+96,p.y-z.y-5,p.id==='upgrade'?'thung-dau':p.id==='rice'||p.id==='snails'?'bep-than':p.kind==='talk'?'ban-ghe':'xe-may',39,43,21);
 }
}
const [home,market,shop,dock]=zones;
prop(home,104,467,'nha-pho',128,86,55);
prop(home,224,477,'banh-mi',91,80,35);
prop(home,296,501,'ban-ghe',47,45,24);
prop(home,763,477,'xe-may',41,52,24);
prop(home,681,490,'ban-ghe',40,42,23);
prop(home,92,158,'ban-ghe',45,45,24);
prop(market,119,475,'ban-ghe',52,50,30);
prop(market,182,488,'bep-than',48,41,24);
prop(market,751,182,'ban-ghe',52,50,30);
prop(market,95,169,'xe-may',45,57,24);
prop(shop,570,168,'xe-may',48,58,23);
prop(shop,652,162,'thung-dau',47,44,25);
prop(shop,734,175,'xe-may',44,54,22);
prop(shop,104,173,'thung-dau',52,50,33);
prop(shop,113,494,'rao',46,61,24);
prop(shop,288,403,'thung-dau',43,44,24);
for(const x of [115,189,263])prop(dock,x,410,'rao',43,64,23);
for(const x of [730,784])prop(dock,x,495,'thung-dau',51,50,27);
prop(dock,118,183,'thung-dau',48,48,27);
function clearAt(x,y){
 return x>=0&&y>=0&&x<W&&y<H&&!zoneAt(x,y).blocks.some(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
}
// Exact segment/rectangle intersection prevents clipping a corner even
// when the next waypoint is clear. The hero's foot radius is in the bounds.
function pass(x,y,a,b){
 if(!clearAt(x,y)||!clearAt(a,b))return false;
 const dx=a-x,dy=b-y;
 for(const z of zones){
  if(Math.max(x,a)<z.x||Math.min(x,a)>z.x+ZW||Math.max(y,b)<z.y||Math.min(y,b)>z.y+ZH)continue;
  for(const r of z.blocks){
   if(Math.max(x,a)<r.x||Math.min(x,a)>r.x+r.w||Math.max(y,b)<r.y||Math.min(y,b)>r.y+r.h)continue;
   if(!dx||!dy)return false;
   const x1=(r.x-x)/dx,x2=(r.x+r.w-x)/dx,y1=(r.y-y)/dy,y2=(r.y+r.h-y)/dy;
   if(Math.max(Math.min(x1,x2),Math.min(y1,y2),0)<=Math.min(Math.max(x1,x2),Math.max(y1,y2),1))return false;
  }
 }
 return true;
}
function slide(x,y,dx,dy){
 if(pass(x,y,x+dx,y+dy))return{x:x+dx,y:y+dy};
 if(dx&&pass(x,y,x+dx,y))x+=dx;
 if(dy&&pass(x,y,x,y+dy))y+=dy;
 return{x,y};
}
const nodes=[];
for(let y=G;y<H;y+=G)for(let x=G;x<W;x+=G)if(clearAt(x,y))nodes.push({x,y});
const key=(x,y)=>y*W+x;
const grid=new Map(nodes.map(n=>[key(n.x,n.y),n]));
// Build edges only for streets a path actually visits. A new game rarely
// opens the hub before playing the first contract.
const links=new Map();
function neighbors(n){
 if(!links.has(n)){
  const exits=[];
  for(let dx=-G;dx<=G;dx+=G)for(let dy=-G;dy<=G;dy+=G){
   const p=grid.get(key(n.x+dx,n.y+dy));
   if(p&&p!==n&&pass(n.x,n.y,p.x,p.y))exits.push(p);
  }
  links.set(n,exits);
 }
 return links.get(n);
}
function nearestNode(x,y,visible){
 let best=null,d=Infinity;
 const gx=Math.round(x/G)*G,gy=Math.round(y/G)*G;
 for(let a=gx-G;a<=gx+G;a+=G)for(let b=gy-G;b<=gy+G;b+=G){
  const n=grid.get(key(a,b)),r=(a-x)**2+(b-y)**2;
  if(n&&r<d&&(!visible||pass(x,y,a,b))){best=n;d=r}
 }
 if(best&&d<2.25*G*G)return best;
 for(const n of nodes){const r=(x-n.x)**2+(y-n.y)**2;if(r<d&&(!visible||pass(x,y,n.x,n.y))){best=n;d=r}}
 return best;
}
function route(x,y,tx,ty){
 if(!clearAt(x,y))return[];
 if(pass(x,y,tx,ty))return[{x:tx,y:ty}];
 const exact=clearAt(tx,ty),s=nearestNode(x,y,true),e=nearestNode(tx,ty,exact);
 if(!s||!e)return[];
 const queue=[s],prev=new Map([[s,null]]);
 for(let i=0;i<queue.length;i++){
  const q=queue[i];if(q===e)break;
  for(const n of neighbors(q))if(!prev.has(n)){prev.set(n,q);queue.push(n)}
 }
 if(!prev.has(e))return[];
 const pts=exact?[{x:tx,y:ty}]:[];
 for(let n=e;n;n=prev.get(n))pts.push(n);
 const path=[];
 // Pull the walk taut across open paving. Retain every necessary corner.
 while(pts.length){
  let i=0;while(i<pts.length&&!pass(x,y,pts[i].x,pts[i].y))i++;
  if(i===pts.length)return[];
  ({x,y}=pts[i]);path.push({x,y});pts.length=i;
 }
 return path;
}
const assetsHub=new Map();
function image(name){if(!assetsHub.has(name)){const i=new Image();i.src='assets/'+(name.startsWith('hem/')?'':'saigon444/')+name+'.webp'+(name.startsWith('hem/district-')?'?v=1402':'');assetsHub.set(name,i)}return assetsHub.get(name)}
function hash(n){const v=Math.sin(n*91.731+5)*43758.5453;return v-Math.floor(v)}
// This map has its own movement loop. Keep ordinary walking below the
// sprint threshold so the longer step is still reserved for running.
const streetPace95={walk:220,run:310,sprintAt:245};
const gait20={fast:false,span:75};
let fast=false;
let root,canvas,c,mini,m,scene,sc,px=218,py=292,cx=0,cy=0,vw=900,vh=600,scale=1,raf=0,last=0,open=false,spots=[],npc=[],path=[],near=null,held=new Set(),dir=1,stride=0,vel=0,walking=false,phase=0,dialogue=false,selected=null,zoneText='';
let area=home,stick=null,watchSize=null,arrivedAt=0;
const folk=[
 ['chu-bay','Chú Bảy','Đang sửa xe',258,829,'Ghé Xưởng Sắt để luyện chiêu.'],
 ['co-tu','Cô Tư','Đang bán cơm',663,226,'Mỗi kèo có mục tiêu riêng. Xem kỹ trước khi chọn.'],
 ['ong-sau','Ông Ốc','Trông kho',1154,834,'Quản lý trang bị trong kho.'],
 ['hoa','Hỏa','Nhà thám hiểm đi qua',392,301,'Đèn trên bản đồ đánh dấu vị trí kèo.'],
 ['bac','Bạc','Nhà thám hiểm tuần tra',125,912,'Qua cổng để đổi khu.'],
 ['ba-ve-chai','Bà ve chai','Thu gom ve chai',458,955,'Thu tiêu bản trên đường đi.'],
 ['be-ti','Bé Tí','Đi cùng người nhà',1220,227,'Dùng bản đồ để chọn điểm đến.'],
 ['anh-dai','Anh Đài','Đi qua phố',1350,905,'Xem phần thưởng trước khi nhận kèo.'],
 ['co-tu','Cô Tư','Dọn hàng',1581,528,'Nâng cấp ở Xưởng Sắt.'],
 ['hoa','Người mua hàng','Đi dạo',1391,343,'Đổi trang phục tại cửa tiệm.'],
 ['chu-bay','Chú Bảy','Kiểm tra xe',562,1120,'Mở bản đồ để tìm đường về trụ sở.']
];
function buildNPC(){return (globalThis.QGhostResidents?.folk(folk)||folk).map((a,i)=>({art:a[0],name:a[1],status:a[2],x:a[3],y:a[4],homeX:a[3],homeY:a[4],line:a[5],kind:'npc',phase:i*2.31,moving:i===3||i===4||i===5||i===7||i===9,step:0,face:1}))}
// The same engraved symbols appear on the shop lanterns, pocket map and route cards.
// Coordinates are local to a 24-unit stamp, drawn with round copper strokes.
const marks={
 hq:'M2 11L12 3 22 11M5 9V21H19V9M9 21V14H15V21M12 7V11M10 9H14',
 skin:'M8 3L2 7 5 12 7 11 6 21H18L17 11 19 12 22 7 16 3Q12 11 8 3ZM10 13H14',
 upgrade:'M15 3Q10 4 11 11L3 18 6 21 14 13Q21 14 21 8L18 10 14 6ZM6 18L7 17',
 gear:'M8 7V5Q8 3 12 3T16 5V7M5 21V10Q5 7 8 7H16Q19 7 19 10V21ZM8 20V14H16V20M10 10H14',
 rice:'M3 12H21Q19 19 12 19T3 12ZM8 21H16M6 12Q8 6 13 8M14 10L21 2M17 11L22 6',
 bread:'M4 20Q0 17 9 9T20 4Q24 7 15 15T4 20ZM7 12L10 15M11 8L14 11M15 5L18 8',
 radio:'M3 8H21V20H3ZM6 8L19 2M7 12H10V16H7ZM14 12H18M14 16H17',
 parking:'M3 3H21V21H3ZM9 17V7H13C18 7 18 13 13 13H9',
 snails:'M3 17H16L20 14H22L19 20H4ZM5 17C-1 1 19 1 16 13Q15 18 10 15T11 9Q14 10 12 12M19 14L18 10M21 14L22 10',
 places:'M2 6L9 3 16 6 22 3V18L16 21 9 18 2 21ZM9 3V18M16 6V21',
 orders:'M5 4H19V20H5ZM9 8H15M9 12H15M9 16H12',
 person:'M3 4H21V16H12L7 21V16H3ZM7 10H8M12 10H13M17 10H18',
 back:'M11 5L4 12 11 19M4 12H21',close:'M5 5L19 19M19 5L5 19',
 follow:'M3 12L21 3 12 21 10 14Z',stop:'M6 6H18V18H6Z',
 walk:'M12 3A1.5 1.5 0 1 1 15 3A1.5 1.5 0 1 1 12 3M6 12L8 8 12 7 16 11H19M12 7L10 14 15 16 16 21M10 14L8 19 5 21'
};
const nick={hq:'Trụ sở',skin:'Trang phục',upgrade:'Xưởng Sắt',gear:'Trang bị',rice:'Cơm tấm',bread:'Bánh mì',radio:'Radio',parking:'Giữ xe',snails:'Quán ốc'};
const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+marks[id]+'"/></svg>';
const stamps=new Map();
function stamp(g,id,x,y,size,ink){
 if(!stamps.has(id))stamps.set(id,new Path2D(marks[id]));
 g.save();g.translate(x-size/2,y-size/2);g.scale(size/24,size/24);g.lineWidth=size<14?2.7:2;
 g.lineJoin=g.lineCap='round';g.strokeStyle=ink;g.stroke(stamps.get(id));g.restore();
}
let drawer=false,returnFocus,origin;
const find=s=>root.querySelector(s);
function close(){
 open=false;cancelAnimationFrame(raf);watchSize?.disconnect();watchSize=null;stop();root?.remove();root=null;dialogue=drawer=false;
 // Free the detached canvas and its backing store on constrained phones.
 canvas=c=mini=m=scene=sc=null;
 cachedStages.clear();skylinePlate=frontLeaf=lantern=null;
 if(origin)origin.inert=false;
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
 clearKeys();
}
function transition(fn){close();fn()}
function service(id){
 if(id==='skin'&&globalThis.Q444Skins?.open){held.clear();path=[];Q444Skins.open();return}
 const run={hq:ldHQ,gear:ldInventory,upgrade:ldUpgrade,skin:ldHQ}[id];
 if(run)transition(run)
}
function releaseStick(){
 stick=null;
 if(root)find('.shStick').hidden=true;
}
function stop(){path=[];selected=null;held.clear();releaseStick();vel=0}
function setTarget(p){
 if(dialogue||drawer)return;
 stop();selected=p;path=route(px,py,p.x,p.y);
 if(!path.length)selected=null;
}
function canvasPoint(e,el,w,h){const b=el.getBoundingClientRect();return{x:(e.clientX-b.left)*w/b.width,y:(e.clientY-b.top)*h/b.height}}
function closest(arr,x,y){return arr.reduce((a,b)=>!a||Math.hypot(b.x-x,b.y-y)<Math.hypot(a.x-x,a.y-y)?b:a,null)}
function overlay(id,visible){
 find(id).hidden=!visible;
 for(const selector of ['.shHead','.shBottom','.shMini'])find(selector).inert=visible;
 if(visible){held.clear();releaseStick()}
}
function showTalk(p){
 if(p.id==='radio')globalThis.Q444Score?.radioOnce?.();
 dialogue=true;stop();overlay('#shTalk',true);
 find('#shTalk strong').textContent=p.name;
 find('#shTalk p').textContent=p.line;
 find('#shTalk button').focus();
}
function dismiss(){dialogue=false;overlay('#shTalk',false);find('#shAct').focus()}
function act(){
 if(dialogue){dismiss();return}
 if(drawer)return;
 if(path.length){stop();return}
 const p=near;if(!p)return;
 if(p.kind==='service')service(p.id);
 else if(p.kind==='mission')transition(()=>ldBrief(p.offer));
 else showTalk(p);
}
function showPlaces(tab){
 drawer=true;overlay('#shDrawer',true);
 find('#shStores').hidden=tab!==0;find('#shMissions').hidden=tab!==1;
 for(const [i,q] of ['#shStoreTab','#shMissionTab'].entries()){
  find(q).setAttribute('aria-pressed',tab===i?'true':'false');
  if(i===tab)find(q).focus()
 }
}
function hidePlaces(){drawer=false;overlay('#shDrawer',false);find('#shPlaces').focus()}
function enter(){
 if(open||ldAccepted)return;
 clearKeys();returnFocus=document.activeElement;origin=document.getElementById('app');
 if(origin)origin.inert=true;
 if(!ldOffers.length||ldOffers.some(c=>c.ri!==Q4H.drawRank()))ldRoll();spots=landmarks.map(p=>({...p}));
 ldOffers.slice(0,7).forEach((v,i)=>{const a=missionLoc[i],ri=ranks.indexOf(v.rank);spots.push({id:'mission'+i,x:a[0],y:a[1],name:v.title,kind:'mission',offer:v,rank:v.rank,color:colors[ri<0?0:ri],desc:ldNPC(v.npc).name,prop:null})});
 npc=buildNPC();root=document.createElement('section');root.id='streetHub';
 root.setAttribute('aria-label','Đường phố Quận 444');
 root.innerHTML='<header class="shHead"><button id="shExit" aria-label="Quay lại" title="Quay lại (Esc)">'+icon('back')+'</button><b id="shZone">PHƯỜNG RỈ SÉT</b><button id="shPace" aria-pressed="false" title="Đổi tốc độ (Shift)">'+icon('walk')+'<span>Đi bộ</span></button></header>'+
  '<div class="shView"><canvas id="shCanvas" aria-label="Phố đêm Quận 444. Chạm để đi."></canvas><div class="shMini"><canvas id="shMap" width="352" height="240" aria-label="Minimap, chạm để tìm đường"></canvas><div class="shLegend"></div></div>'+
  '<div class="shStick" aria-hidden="true" hidden><i></i></div><div class="shStatus"><span class="shLight"></span><span id="shRoute"></span></div></div>'+
  '<div class="shBottom"><button id="shPlaces" aria-label="Tìm địa điểm">'+icon('places')+'<span>Địa điểm</span></button><button id="shAct" disabled></button><button id="shFast">'+icon('orders')+'<span>Sổ lệnh</span></button></div>'+
  '<section id="shDrawer" role="dialog" aria-label="Dẫn đường" aria-modal="true" hidden><div class="shTabs"><button id="shStoreTab">Ghé phố</button><button id="shMissionTab">Nhiệm vụ</button><button id="shHide" aria-label="Đóng">'+icon('close')+'</button></div><div id="shStores"></div><div id="shMissions"></div></section>'+
  '<section id="shTalk" role="dialog" aria-modal="true" hidden><strong></strong><p></p><button>Tiếp tục</button></section>';
 document.body.appendChild(root);canvas=find('#shCanvas');c=canvas.getContext('2d');mini=find('#shMap');m=mini.getContext('2d');open=true;fast=false;area=home;px=218;py=292;cx=0;cy=0;path=[];last=0;vel=0;phase=0;near=null;zoneText='';selected=null;dir=1;walking=false;stride=0;gait20.fast=false;gait20.span=75;
 find('.shLegend').innerHTML=ranks.map((r,i)=>'<span style="color:'+colors[i]+'">'+r+'</span>').join('');
 for(const p of spots){
  const b=document.createElement('button'),tag=document.createElement('i'),txt=document.createElement('span');
  b.style.setProperty('--accent',p.color);
  if(p.rank)tag.textContent=p.rank;else tag.innerHTML=icon(p.id);
  txt.textContent=p.rank?p.name:nick[p.id];
  b.title=p.name+' · '+zoneAt(p.x,p.y).name+' · '+p.desc;
  b.append(tag,txt);
  b.onclick=()=>{hidePlaces();setTarget(p)};
  find(p.rank?'#shMissions':'#shStores').appendChild(b);
 }
 find('#shPace').onclick=()=>{
  fast=!fast;find('#shPace span').textContent=fast?'Chạy':'Đi bộ';
  find('#shPace').setAttribute('aria-pressed',String(fast));
 };
 find('#shExit').onclick=close;find('#shFast').onclick=()=>transition(()=>ldBoard(false));
 new MutationObserver(()=>find('#shAct').closest('#streetHub')?.classList.toggle('co-act',!find('#shAct').disabled)).observe(find('#shAct'),{attributes:true,attributeFilter:['disabled']});
 find('#shAct').onclick=act;find('#shTalk button').onclick=dismiss;
 find('#shPlaces').onclick=()=>showPlaces(0);find('#shHide').onclick=hidePlaces;
 find('#shStoreTab').onclick=()=>showPlaces(0);find('#shMissionTab').onclick=()=>showPlaces(1);
 function tap(e){
  const q=canvasPoint(e,canvas,vw,vh),x=q.x+cx,y=q.y+cy;
  for(const g of area.gates){
   const sign=gateSign(g);
   const visible=!(Math.abs(sign.x-px)<86&&sign.y<py+12&&sign.y>py-80);
   if(visible&&Math.abs(x-sign.x)<80&&Math.abs(y-sign.y)<24||Math.abs(x-g.x)<(g.dx?44:94)&&Math.abs(y-g.y)<(g.dy?44:94)){
    setTarget({x:g.x+g.dx*100,y:g.y+g.dy*125,name:zones[g.to].name});return;
   }
  }
  if(x<area.x||x>area.x+ZW||y<area.y||y>area.y+ZH)return;
  const local=p=>zoneAt(p.x,p.y)===area;
  const person=closest(npc.filter(local),x,y+36);
  const hit=spots.find(p=>local(p)&&Math.abs(x-p.x)<48&&y>p.y-122&&y<p.y+6&&(p.prop||p===near||p===selected));
  if(hit){setTarget(hit);return}
  if(person&&Math.hypot(x-person.x,y+36-person.y)<32){setTarget(person);return}
  const a=closest(spots.filter(local),x,y);
  setTarget(a&&Math.hypot(x-a.x,y-a.y)<61?a:{x,y});
 }
 // Any free patch of pavement can be a thumbstick. A tap still walks there.
 canvas.addEventListener('pointerdown',e=>{
  if(stick&&stick.id!==e.pointerId){stick.cancelTap=true;return}
  if(drawer||dialogue||stick||e.button!==0)return;
  try{canvas.setPointerCapture(e.pointerId)}catch(_){}
  // The floating stick is drawn in layout pixels, even if the browser kept
  // a page zoom and the whole scene has been fitted to the visual viewport.
  const box=canvas.getBoundingClientRect(),k=canvas.clientWidth/box.width;
  stick={id:e.pointerId,x:(e.clientX-box.left)*k,y:(e.clientY-box.top)*k,dx:0,dy:0,drag:false,box,k};
 });
 canvas.addEventListener('pointermove',e=>{
  if(!stick||e.pointerId!==stick.id)return;
  const x=(e.clientX-stick.box.left)*stick.k,y=(e.clientY-stick.box.top)*stick.k;
  const dx=x-stick.x,dy=y-stick.y,d=Math.hypot(dx,dy);
  if(!stick.drag&&d<9)return;
  const ui=find('.shStick');
  if(!stick.drag){stick.drag=true;path=[];selected=null;ui.hidden=false}
  // Follow an overdrag. Moving a thumb back a few mm now changes direction
  // even after dragging it right across the pavement.
  stick.dx=dx/Math.max(30,d);stick.dy=dy/Math.max(30,d);
  if(d>30){stick.x=x-stick.dx*30;stick.y=y-stick.dy*30}
  ui.style.left=stick.x+'px';ui.style.top=stick.y+'px';
  ui.firstElementChild.style.transform='translate('+stick.dx*30+'px,'+stick.dy*30+'px)';
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{
  if(!stick||e.pointerId!==stick.id)return;
  const click=!stick.drag&&!stick.cancelTap&&event==='pointerup';
  releaseStick();if(click)tap(e)
 });
 mini.addEventListener('pointerdown',e=>{
  if(stick){stick.cancelTap=true;return}
  const q=canvasPoint(e,mini,W,H),a=closest(spots,q.x,q.y);
  setTarget(a&&Math.hypot(a.x-q.x,a.y-q.y)<108?a:q)
 });
 buildScene();resize();
 if(typeof ResizeObserver!=='undefined'){
  watchSize=new ResizeObserver(()=>{if(open){releaseStick();resize()}});
  watchSize.observe(canvas);
 }
 camera(0);arrivedAt=0;
 syncAction();find('#shPlaces').focus({preventScroll:true});raf=requestAnimationFrame(frame);
}
function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function sprite(g,im,x,y,h,flip=1){if(!im?.naturalWidth)return;const w=h*im.naturalWidth/im.naturalHeight;g.save();g.translate(x,y);g.scale(flip,1);g.drawImage(im,-w/2,-h,w,h);g.restore()}
// The same resident painter as Chuyến đò. Follow the classic atlas keys,
// heights and facing rules even when QGhostResidents reseats the cast.
const folk10 = {
 'chu-bay':[0,64], 'co-tu':[1,64], 'ong-sau':[2,64], hoa:[3,64],
 bac:[4,64], 'ba-ve-chai':[5,64], 'be-ti':[6,48], 'anh-dai':[7,64],
 'g444-0':[1,62], 'g444-1':[0,65], 'g444-2':[8,66],
 'g444-3':[12,51], 'g444-4':[9,61], 'g444-5':[10,63]
};
function npcSprite(n,t){
 const paint=globalThis.V10Residents?.draw,entry=folk10[n.art];
 if(paint && entry){
  const [index,height]=entry;
  const nearHero=n.art.startsWith('g444-')&&Math.hypot(n.x-px,n.y-py)<130;
  const facing=nearHero?(px<n.x?-1:1):n.face;
  if(paint(c,n.x,n.y,height,index,t*.001,n.moving,facing))return;
 }
 if(globalThis.QGhostResidents?.drawHub(c,n,t))return;const a=image('npc/'+n.art+'-motion'),h=n.art==='be-ti'?48:64;if(a.naturalWidth===768){const row=n.moving?1:0,k=Math.floor((Math.floor(t*24/1000)/24)*(n.moving?6:3)+n.phase)%4,s=h/160;c.save();c.translate(n.x,n.y);c.scale(n.face,1);c.drawImage(a,k*192,row*192,192,192,-96*s,-188*s,192*s,192*s);c.restore()}else sprite(c,image('npc/'+n.art),n.x,n.y,h,n.face)}
function heroSprite(t){
 const i=chosen||0,h=globalThis.QTiLe999?.fieldHeight(75,i)??[75,70,72,75,78,75,75,75,75,75][i],tick=t*.001,cycle=phase%1;
 const costume=['current','currentDung','currentLinh'][i];
 if(globalThis.Q16Skins&&Q16Skins.current(i)!=='original'){
  const sprint=gait20.fast,run=ease59(stride);
  c.save();c.translate(px,py);
  try{if(Q16Skins.draw(c,{i,height:h,face:dir,time:tick,move:run?(sprint?'run':'walk'):'idle',
    actor20:gait20,cycle,run,sprint:+sprint,span:gait20.span,still:!!globalThis.Q4J?.state?.reduce}))return}
  finally{c.restore()}
 }
 if(globalThis.V10Motion&&costume&&stride&&!globalThis.Q4J?.state?.reduce){
  const skin=globalThis.Q444Skins?.[costume],sprint=vel>streetPace95.sprintAt;
  if(skin&&skin!=='original'){
   c.save();c.translate(px,py);
   const painted=V10Motion.draw(c,{i,skin,height:h,face:dir,time:tick,move:sprint?'run':'walk',cycle,run:ease59(stride),span:sprint?92:68});
   c.restore();if(painted)return;
  }
 }
 if(globalThis.Q4J?.state?.reduce&&globalThis.Q15Team&&costume){
  c.save();c.translate(px,py);const ok=Q15Team.draw(c,{i,height:h,face:dir,still:true,skin:Q444Skins[costume]});c.restore();if(ok)return;
 }
 if(globalThis.Q73Rig&&(i>=6||!globalThis.Q4J?.state?.reduce)&&(!costume||(globalThis.Q444Skins?.[costume]||'original')==='original')){
  c.save();c.translate(px,py);
  const sprint=gait20.fast,run=ease59(stride);
  const painted=Q73Rig.draw(c,{i,height:h,still:!!globalThis.Q4J?.state?.reduce,face:dir,time:tick,move:run?(sprint?'run':'walk'):'idle',
   actor20:gait20,cycle,run,sprint:+sprint,span:gait20.span});
  c.restore();if(painted)return;
 }
 if(i===5){
  c.save();c.translate(px,py);
  globalThis.QGhost.rig(c,{i,face:dir,height:h,move:'idle'});
  c.restore();return;
 }
 if(i===3||i===4){
  const art=globalThis.Q72Art,id=chars[i].normal;
  const reduced=globalThis.Q4J?.state?.reduce,step=walking&&!reduced?cycle:null;
  const lift=step==null?0:Math.abs(Math.sin(step*Math.PI*2))*(vel>125?3:1.8);
  const lean=step==null?0:dir*Math.min(.095,vel*.00053);
  if(art?.walk&&!reduced)art.walk(c,id,px,py-lift,h,dir,1,lean,tick,step);
  else art?.draw(c,id,px,py,h,dir);
  return;
 }
 const skins=globalThis.Q444Skins,move=walking?'run':'idle',skin=skins?.current||'original';
 if(i===0&&globalThis.Duy24&&!globalThis.Q4J?.state?.reduce){
  c.save();c.translate(px,py);
  const drawn=Duy24.paint(c,{time:tick,height:h,face:dir,skin,move,cycle,sprint:vel>125?.5:0});
  c.restore();if(drawn)return;
 }
 if(i===0&&skin!=='original'&&skins.ink(c,skin,false,skins.frame(false,move,cycle),px,py,h,dir))return;
 if(i===2&&skins?.currentLinh!=='original'&&skins?.linInk(c,skins.currentLinh,false,skins.linFrame(move,cycle),px,py,h,dir))return;
 const atlas=atlases57[i],run=atlas?.run;
 if(walking&&run?.naturalWidth){
  const k=Math.floor(cycle*4),[ax,ay]=soles57[i][k],size=h*(i===0?1.035:1.055);
  c.save();c.translate(px,py);c.scale(dir,1);
  c.drawImage(run,k%2*256,(k>>1)*256,256,256,-size*ax,-size*ay,size,size);
  c.restore();return;
 }
 sprite(c,atlas?.rest?.naturalWidth?atlas.rest:assets[chars[i].normal],px,py,h,dir);
}
function line(g,x,y,x2,y2,col,w=1){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
function shadow(g,x,y,rx,ry){g.fillStyle='#090b10a0';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
const cachedStages=new Map();
const eyeGrate={x:338,y:321};
function lampGlow(g,x,y,r,color){
 const bloom=g.createRadialGradient(x,y,1,x,y,r);
 bloom.addColorStop(0,color+'61');bloom.addColorStop(.44,color+'1f');bloom.addColorStop(1,color+'00');
 g.fillStyle=bloom;g.fillRect(x-r,y-r,r*2,r*2)
}
function wetPaving(z){
 // Paint these once per visit, never in the animation loop.
 const v=sc.createLinearGradient(0,0,0,ZH);
 v.addColorStop(0,'#1015237a');v.addColorStop(.45,'#232e3d21');v.addColorStop(1,'#0b122272');
 sc.fillStyle=v;sc.fillRect(0,0,ZW,ZH);
 for(const y of [217,380])for(const start of [24,520]){
  for(let x=start;x<start+332;x+=23){
   rect(sc,x,y,21,4,hash(x+y)>.5?'#c5b59270':'#858b927a');
   rect(sc,x,y+4,22,2,'#1115239c')
  }
 }
 // Storm drains and broken tramline paint.
 for(const x of [126,570,770])for(const y of [228,363]){
  rect(sc,x,y,34,9,'#171e26');line(sc,x,y+9,x+34,y+9,'#9796898f');
  for(let k=2;k<32;k+=4)rect(sc,x+k,y+1,1.6,7,'#636265');
 }
 for(const [x,y] of [[eyeGrate.x,eyeGrate.y],[519,271]]){
  for(const r of [17,14,11]){
   sc.strokeStyle=r===14?'#877e73':'#171f27';sc.lineWidth=r===17?3:1.5;
   sc.beginPath();sc.ellipse(x,y,r,r*.64,0,0,Math.PI*2);sc.stroke()
  }
  for(let k=-6;k<=6;k+=4)line(sc,x+k-2,y+4,x+k+1,y-4,'#141a22',2);
 }
 for(let j=0;j<46;j++){
  let x=hash(102+j)*ZW,y=hash(208+j)*ZH;
  for(let k=0;k<6;k++){
   const a=x+2+hash(j*9+k)*8,b=y+(hash(j+k*86)-.45)*11;
   line(sc,x,y,a,b,'#0b151d80',.8);x=a;y=b
  }
 }
 // Distinct pools of colour from the shopfronts and wet paving.
 for(const [x,y,color] of [[99,170,'#fcad53'],[233,224,z.light],[365,228,'#ffe49c'],[633,208,z.light],[748,366,'#69bcd9'],[214,420,'#c45433']]){
  lampGlow(sc,x,y,137,color);
  for(let j=1;j<44;j++){
   const a=x+(hash(x+j)-.5)*54,b=y+hash(y+j)*104;
   rect(sc,a,b,3+hash(j)*29,1+hash(j+66)*2,color+(j%4?'22':'44'));
  }
 }
 // Broken, thin reflections read as rainwater instead of uniform circles.
 for(let i=0;i<1250;i++){
  const x=hash(i+523)*ZW,y=hash(i+106)*ZH;
  rect(sc,x,y,hash(i)*6+1,.7,i%2?'#0b0c114d':'#efe4d51c')
 }
 for(const x of [88,732]){
  const y=x===88?100:121;
  rect(sc,x-2,y-81,4,83,'#111822');line(sc,x-2,y-80,x+29,y-76,'#181820',4);
  rect(sc,x+15,y-76,15,6,'#ffbf75');lampGlow(sc,x+20,y-71,74,'#ff9952')
 }
 // Loose overhead cables between the street lamps.
 for(let i=0;i<3;i++){
  sc.beginPath();sc.moveTo(-10,12+i*6);sc.quadraticCurveTo(85,37+i*5,88,22+i*5);
  sc.quadraticCurveTo(232,84+i*8,391,23+i*9);sc.quadraticCurveTo(549,78+i*4,732,43+i*4);
  sc.quadraticCurveTo(837,60+i*9,899,13);sc.lineWidth=i===0?2:1;sc.strokeStyle='#0f151dd4';sc.stroke()
 }
}
function buildScene(){
 const z=area;
 // Queue only the art visible in this neighbourhood as soon as it opens.
 image('hem/district-'+(z.i>>1));
 for(const p of z.props)image('props/'+p.art);
 for(const p of landmarks)if(zoneAt(p.x,p.y)===z)image('props/'+p.prop);
 if(cachedStages.has(z)){scene=cachedStages.get(z);return}
 scene=document.createElement('canvas');scene.width=ZW;scene.height=ZH;sc=scene.getContext('2d');
 rect(sc,0,0,ZW,ZH,z.stone);
 const tile=z.tile;
 for(let j=0;j<ZH/tile;j++)for(let x=-(j%2)*tile/2;x<ZW;x+=tile){
  const y=j*tile;
  rect(sc,x,y,tile-1,tile-1,hash(x+y*ZW)>.5?'#fff4e107':'#070e1614');
  line(sc,x,y,x+tile,y,'#181c2244');
 }
 rect(sc,0,220,ZW,160,z.road);rect(sc,360,0,160,ZH,z.road);
 for(const x of [0,520])for(const y of [220,380]){
  line(sc,x,y,x+360,y,z.ink+'80',2);
  for(let i=x+5;i<x+360;i+=60)rect(sc,i,299,26,2,z.ink+'70');
 }
 for(const x of [360,520])for(const y of [0,380]){
  line(sc,x,y,x,y+220,z.ink+'80',2);
  for(let i=y+8;i<y+220;i+=60)rect(sc,439,i,2,24,z.ink+'70');
 }
 for(let k=-62;k<=62;k+=17)for(const y of [199,372])rect(sc,440+k,y,9,29,z.ink+'59');
 // Neighbourhood details: porch lights, market lanterns, garage bays, wharf.
 if(z===home){
  for(const x of [117,222]){rect(sc,x-45,422,90,60,'#241b1e65');rect(sc,x-41,482,82,3,z.ink+'80')}
 }else if(z===market){
  for(const x of [37,560]){
   for(let k=0;k<7;k++){
    const a=x+k*45,b=59+Math.sin(k*Math.PI/6)*18;
    line(sc,a,b,a+45,59+Math.sin((k+1)*Math.PI/6)*18,'#171621',2);
    line(sc,a,b,a,b+12,'#23232a',2);
    const g=sc.createRadialGradient(a,b+16,1,a,b+16,32);
    g.addColorStop(0,'#ff654cca');g.addColorStop(1,'#fe245700');
    sc.fillStyle=g;sc.fillRect(a-32,b-16,64,64);rect(sc,a-5,b+8,10,16,'#ff7953');rect(sc,a-3,b+10,6,12,'#ffdaa4');
   }
  }
 }else if(z===shop){
  for(let x=532;x<820;x+=82)line(sc,x,95,x-12,188,z.ink+'8c',3);
  for(let x=76;x<301;x+=18)line(sc,x,217,x+9,207,'#dca45399',7);
  for(const y of [265,281])line(sc,28,y,240,y+43,'#16181a77',4);
 }else{
  for(let j=0;j<7;j++){rect(sc,27,420+j*21,290,19,'#47393472');line(sc,28,419+j*21,317,419+j*21,'#211f20')}
  for(let x=557;x<837;x+=22)line(sc,x,527,x+12,513,z.ink+'7e',6);
  for(let y=237;y<355;y+=18)rect(sc,764,y,77,3,'#7be4e133');
 }
 const glow=sc.createRadialGradient(440,300,30,440,300,485);
 glow.addColorStop(0,z.light+'21');glow.addColorStop(1,'#00000000');sc.fillStyle=glow;sc.fillRect(0,0,ZW,ZH);
 wetPaving(z);
 for(let i=0;i<44;i++){
  const x=hash(i+331+z.i)*ZW,y=hash(i+987)*ZH;
  sc.fillStyle=i%3===0?z.light+'21':'#91b5a91b';sc.beginPath();sc.ellipse(x,y,7+hash(i)*16,1+hash(i+5)*2,0,0,7);sc.fill()
 }
 // The first six rectangles are precisely the solid sections of the kerb.
 for(const b of z.blocks.slice(0,6)){
  const x=b.x-z.x,y=b.y-z.y;
  rect(sc,x,y,b.w,b.h,'#15191d');
  rect(sc,x+3,y+3,b.w-6,b.h-6,z===dock?'#214450':'#383436');
  for(let k=5;k<Math.max(b.w,b.h)-12;k+=28){
   if(b.w>b.h)rect(sc,x+k,y+5,20,3,z.ink+'55');
   else rect(sc,x+5,y+k,3,20,z.ink+'55');
  }
 }
 gradeStreet(z);
 cachedStages.set(z,scene);
 for(const gate of z.gates){
  const {dx,dy}=gate,x=gate.x-z.x,y=gate.y-z.y;
  for(let k=0;k<3;k++){
   sc.save();sc.translate(x-dx*(11+k*10),y-dy*(11+k*10));sc.rotate(Math.atan2(dy,dx));
   line(sc,-5,-10,1,0,z.ink,3);line(sc,1,0,-5,10,z.ink,3);sc.restore();
  }
 }
}
function gateSign(g){
 // Leave the two exit signs in reach when the camera crops a street.
 const x=clamp(g.x-g.dx*82+(g.dy>0?22*shortView():0),cx+83,cx+vw-83);
 const y=clamp(g.y-g.dy*51-(g.dx?62:0),cy+28,cy+vh-30);
 return{x,y};
}
function drawGates(){
 for(const g of area.gates){
  const {x,y}=gateSign(g),z=zones[g.to];
  if(Math.abs(x-px)<86&&y<py+12&&y>py-80)continue;
  const msg=(g.dx<0?'← ':g.dy<0?'↑ ':'')+z.name+(g.dx>0?' →':g.dy>0?' ↓':'');
  globalThis.Q16Gates?.plaque(c,x,y,msg,1,151)
 }
}
function resize(){
 const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight),dpr=Math.min(1.5,globalThis.devicePixelRatio||1);
 const nw=Math.round(w*dpr),nh=Math.round(h*dpr);
 if(canvas.width!==nw||canvas.height!==nh){canvas.width=nw;canvas.height=nh}
 // Frame one neighbourhood at a time. Tall phones pan sideways, ultrawide
 // displays pan vertically. Keep enough air above the northern doorways.
 vw=Math.min(ZW+50,Math.max(428,Math.min(w*1.14,760*w/h)));vh=vw*h/w;
 scale=nw/vw;c.setTransform(scale,0,0,scale,0,0)
}
// Leave a clear row for destinations above the controls on landscape phones.
function shortView(){return clamp((465-vh)/140,0,1)}
function camera(dt){
 const z=zoneAt(px,py),changed=area!==z;
 if(changed){area=z;buildScene()}
 const ease=changed||!dt?1:Math.min(1,dt*10);
 const x=cx+(px-vw*.5-cx)*ease,y=cy+(py-vh*(.64-.095*shortView())-cy)*ease;
 cx=vw>ZW+50?z.x+(ZW-vw)/2:clamp(x,z.x-25,z.x+ZW+25-vw);
 cy=vh>ZH+106?z.y+(ZH-vh)/2-29:clamp(y,z.y-82,z.y+ZH+24-vh);
 const miniBox=find('.shMini');
 miniBox.classList.toggle('dim',px-cx>vw-(miniBox.offsetWidth+36)*vw/canvas.clientWidth&&py-cy<80+(miniBox.offsetHeight+24)*vh/canvas.clientHeight);
 if(z.name!==zoneText){
  zoneText=z.name;find('#shZone').textContent=z.name;find('#shZone').style.color=z.ink;
  root.dataset.zone=String(z.i);
 }
}
function drawPin(p){
 const target=selected===p||near===p;
 if(!target&&Math.abs(px-p.x)<37&&Math.abs(py-(p.y-(p.prop?60:0)))<60)return;
 // Leave the painted shop name visible next to its marker.
 const stall=p.id==='rice'||p.id==='bread'||p.id==='snails';
 const x=p.x+(p.prop==='chot-bao-ve'||stall?27:0);
 // Keep the pointer inside the existing tap rectangle, even on short screens.
 const lift=p.prop?clamp(p.y-cy-(target?52:26),34,stall&&!target?58:96):target?103:clamp(p.y-cy-vh+45,35,41);
 const y=p.y-lift;
 c.save();c.translate(x,y);
 if(target)lampGlow(c,0,0,40,p.color);
 c.fillStyle=target?'#153333':'#0e1418f0';c.strokeStyle=target?'#fff7ce':p.color;c.lineWidth=target?2:1.5;
 c.beginPath();c.moveTo(-19,-10);c.lineTo(-10,-19);c.lineTo(10,-19);c.lineTo(19,-10);c.lineTo(19,10);c.lineTo(10,19);c.lineTo(3,19);c.lineTo(0,24);c.lineTo(-3,19);c.lineTo(-10,19);c.lineTo(-19,10);c.closePath();c.fill();c.stroke();
 if(p.rank){
  c.fillStyle=p.color;c.font='bold 23px QUI,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(p.rank,0,1)
 }else stamp(c,p.id,0,0,25,p.color);
 if(target){
  c.font=globalThis.V10Ink.titleFont(15);c.textAlign='center';c.textBaseline='middle';
  const w=Math.min(208,c.measureText(p.name).width+16);
  // Keep the plate inside the screen near street corners.
  const sx=clamp(0,cx-x+w/2+4,cx-x+vw-w/2-4);
  rect(c,sx-w/2,-48,w,23,'#0c1216ed');c.fillStyle=p.color;globalThis.V10Ink.title(c,p.name,sx,-36,w-12)
 }
 c.restore()
}
// Projection only. The contact point at the shoes is also the route target.
function figureScale(y){return .755+.14*clamp((y-area.y)/ZH,0,1)+.077*shortView()}
function darkenEdges(g,w,h){
 const v=g.createRadialGradient(w*.5,h*.47,h*.13,w*.5,h*.47,w*.57);
 v.addColorStop(0,'#09162200');v.addColorStop(.55,'#041b232e');v.addColorStop(1,'#030c18a8');
 g.fillStyle=v;g.fillRect(0,0,w,h)
}
// Cache the wet stone, facade shadows and lamp pools with the district.
// Draw texture at street resolution, never once per screen pixel per frame.
function gradeStreet(z){
 rect(sc,0,0,ZW,ZH,'#0315256b');
 darkenEdges(sc,ZW,ZH);
 const tile=document.createElement('canvas');tile.width=192;tile.height=144;
 const g=tile.getContext('2d');
 for(let j=0;j<1150;j++){
  const x=hash(j+3434)*192,y=hash(j*2+999)*144;
  rect(g,x,y,.7+hash(j+234)*4,hash(j)*1.4,j%4?'#020c1a52':'#cde7c620')
 }
 sc.fillStyle=sc.createPattern(tile,'repeat');sc.fillRect(0,0,ZW,ZH);
 for(const y of [220,380]){
  const v=sc.createLinearGradient(0,y,0,y+12);v.addColorStop(0,'#07111e96');v.addColorStop(1,'#070f1900');
  sc.fillStyle=v;sc.fillRect(0,y,360,12);sc.fillRect(520,y,360,12)
 }
 for(const p of [...z.props,...landmarks.filter(p=>zoneAt(p.x,p.y)===z)]){
  const x=p.x-z.x,y=p.y-z.y-(p.prop?8:0),w=p.prop?63:p.h>80?42:22;
  const dx=x>380?1:-1;
  sc.fillStyle='#04102066';sc.beginPath();sc.moveTo(x-w,y);sc.lineTo(x+w,y);
  sc.lineTo(x+w*1.35+dx*w*.76,y+w*.32);sc.lineTo(x-w+dx*w*.76,y+w*.31);sc.closePath();sc.fill();
  if(!p.prop&&p.h<80)continue;
  const tone=p.prop?z.light:'#ffc070';
  lampGlow(sc,x,y+13,109,tone);
  for(let i=0;i<90;i++){
   const b=hash(x+320+i),a=x+(hash(3*x+i)-.5)*(54+26*b);
   rect(sc,a,y+b*113,hash(i+134)*19+2,.7+hash(i)*1.8,(i%6?tone:'#ffe6a0')+(b>.76?'27':'47'))
  }
 }
}
// The far side of each street is seen through rain. Downsample once, then
// fade the roofs into the paving so the top of the map never forms a seam.
let skylinePlate,frontLeaf,lantern;
function skyline(){
 const {x,y,i}=area;
 const roofs=image('hem/district-'+(i>>1));
 if(!roofs?.naturalWidth||cy>y+106)return;
 if(skylinePlate?.art!==roofs){
  const sky=document.createElement('canvas');sky.width=648;sky.height=192;
  const g=sky.getContext('2d');g.drawImage(roofs,0,0,648,192);
  rect(g,0,0,648,192,globalThis.V10Residents?'#78361855':'#09202e40');
  const v=g.createLinearGradient(0,0,0,192);
  v.addColorStop(.50,'#071820');v.addColorStop(.78,'#071820c0');v.addColorStop(1,'#07182000');
  g.globalCompositeOperation='destination-in';g.fillStyle=v;g.fillRect(0,0,648,192);
  skylinePlate={art:roofs,sky}
 }
 const parallax=globalThis.Q4J?.state?.reduce?0:(cx+vw*.5-x-440)*.14;
 c.drawImage(skylinePlate.sky,x-105+parallax,y-187,1090,293);
}
function canopy(){
 // Soft leaves, close to the lens. The edges breathe without covering routes.
 if(frontLeaf)return frontLeaf;
 const cv=document.createElement('canvas');cv.width=120;cv.height=86;
 const g=cv.getContext('2d');
 for(let j=0;j<6;j++){
  let x=hash(j)*89,y=70-hash(j+11)*43+x*.24;
  line(g,-10,91,x,y,'#031119',3);
  for(let i=0;i<36;i++){
   const a=hash(j*36+i)*6.28,b=hash(51+j*36+i);
   g.beginPath();g.ellipse(x+Math.sin(a)*b*29,y+Math.cos(a)*b*21,2+4*b,1+2*b,a*.71,0,6.29);
   g.fillStyle=['#030d15','#07131a','#0d2225','#16292a','#05131b','#05111d','#1c3430','#10222c'][i%8];g.fill()
  }
 }
 frontLeaf=cv;return cv
}
function foreground(t){
 const w=Math.min(vw*.41,282,vh*.44),h=w*.716;
 c.save();
 for(const side of [1,-1]){
  const distance=side===1?px-cx:cx+vw-px;
  const drift=t?Math.sin(t*.0016+side*1.9)*3:0;
  const fade=clamp((distance-w*.65+cy+vh-py)/94,.15,.92);
  c.save();c.translate(side===1?0:vw,vh);c.scale(side,1);
  c.globalAlpha=fade;c.drawImage(canopy(),-16+drift,-h+9,w,h);c.restore()
 }
 c.restore()
}
function canal(t){
 const y=area.y+ZH;
 if(y>cy+vh)return;
 const v=c.createLinearGradient(0,y,0,y+95);
 v.addColorStop(0,globalThis.V10Residents?'#282c19':'#10282f');
 v.addColorStop(1,globalThis.V10Residents?'#0a100c':'#041017');
 c.fillStyle=v;c.fillRect(cx,y,vw,cy+vh-y);
 for(let i=0;i<92;i++){
  const a=area.x+hash(i+6)*ZW,b=y+hash(555+i)*112;
  rect(c,a+(t?4*Math.sin(t*.001+i):0),b,4+hash(i+4)*23,1.3,(i%3?'#81d6d7':area.ink)+'35')
 }
}
function waterEye(t){
 const x=area.x+eyeGrate.x,y=area.y+eyeGrate.y;
 const proximity=clamp((188-Math.hypot(px-x,py-y))/64,0,1);
 if(proximity<=0)return;
 const q=t*.001,awake=proximity*(t?clamp(1.3-Math.abs((q%8.8)-2)*.76,0,1):.75);
 if(!awake)return;
 c.save();c.translate(x,y);c.globalAlpha=awake;
 lampGlow(c,0,1,57,globalThis.V10Residents?'#aff642':'#27ffd2');
 c.fillStyle='#041f28';c.beginPath();c.ellipse(0,0,12,7,0,0,7);c.fill();
 c.save();c.scale(1,awake);c.beginPath();c.moveTo(-11,0);c.quadraticCurveTo(0,-10,11,0);c.quadraticCurveTo(0,10,-11,0);
 c.fillStyle=globalThis.V10Residents?'#cbfb55':'#6ff7cc';c.fill();
 const a=clamp((px-x)*.055,-4,4);
 c.fillStyle='#03323b';c.beginPath();c.ellipse(a,0,1.8,5,0,0,7);c.fill();
 rect(c,a-1,-2,2,1.5,'#fffad2');c.restore();
 if(t){
  const phase=q%1;
  c.globalAlpha=awake*(1-phase)*.7;c.strokeStyle='#7aecdd';
  c.beginPath();c.ellipse(0,0,20+phase*21,12+phase*11,0,.31,2.66);c.stroke();
 }
 c.restore()
}
function lamp(){
 // A quarter-resolution plate keeps the edges soft even on high-DPI phones.
 if(lantern)return lantern;
 const cv=document.createElement('canvas');cv.width=96;cv.height=96;
 const g=cv.getContext('2d');
 const v=g.createLinearGradient(0,25,0,86);
 v.addColorStop(0,'#ffe5990c');v.addColorStop(.6,'#ffcd6807');v.addColorStop(1,'#ffb26700');
 g.fillStyle=v;
 for(let j=0;j<8;j++){
  const w=14+3*j;
  g.beginPath();g.moveTo(43,24);g.lineTo(53,24);
  g.lineTo(48+w,86);g.lineTo(48-w,86);g.fill()
 }
 lampGlow(g,48,24,24,'#ffb042');
 lampGlow(g,48,24,8,'#ffecb4');
 g.translate(48,72);g.scale(1,.37);lampGlow(g,0,0,46,'#ffa452');
 lantern=cv;return cv
}
function shopLight(t){
 c.save();c.translate(area.x,area.y);
 // Restore the silhouettes of the lamp heads against the distant houses.
 c.strokeStyle='#0c101bdd';c.lineWidth=2;
 c.beginPath();c.moveTo(-30,2);c.quadraticCurveTo(65,37,108,27);
 c.quadraticCurveTo(404,113,754,48);c.lineTo(ZW,31);c.stroke();
 for(const [x,y] of [[110,29],[383,158],[754,50]]){
  if(x!==383){
   line(c,x-21,y-4,x-21,y+69,'#10161f',4);
   line(c,x-21,y-4,x+7,y-3,'#171e25',4);
  }
  c.globalAlpha=.9+(t?Math.sin(t*.0021+x)*.1:0);
  c.drawImage(lamp(),x-96,y-48,192,192);
  rect(c,x-6,y-2,12,4,'#fff1c4');
  if(t)for(let j=0;j<6;j++){
   const k=(t*.0004+hash(j+x))%1;
   rect(c,x+Math.sin(t*.001+7*j)*k*34,y+94*k,1.3,1.3,'#ffefb5c7')
  }
 }
 c.restore()
}
// Thin horizontal breaks give reflections the ripples of a wet road.
function mirror(x,y,h,art,flip){
 const im=image('props/'+art);
 if(!im.naturalWidth)return;
 const w=h*im.naturalWidth/im.naturalHeight;
 c.save();c.translate(x,y);c.scale(flip,-.53);
 for(let i=0;i<8;i++){
  const k=i/8,sy=im.naturalHeight*(1-k-.125);
  c.globalAlpha=.23*(1-k);
  c.drawImage(im,0,sy,im.naturalWidth,im.naturalHeight*.125,
   -w/2+(i%2?1:-1),-h*(k+.125),w,h*.125-1)
 }
 c.restore()
}
function streetFigure(x,y,n,t){
 const s=figureScale(y);
 c.save();c.translate(x,y);c.scale(s,s);
 const lean=clamp((x-area.x-383)*.26,-26,26);
 c.save();c.transform(1,0,lean/60,.46,0,0);
 c.fillStyle='#03091875';c.beginPath();c.moveTo(-7,0);c.lineTo(7,0);
 c.bezierCurveTo(6,30,20,29,10,43);
 c.bezierCurveTo(12,63,-12,63,-10,43);
 c.bezierCurveTo(-20,29,-6,30,-7,0);
 c.fill();c.restore();shadow(c,0,0,17,5);
 if(!n){
  const wave=t&&walking?(phase*2)%1:0;
  c.strokeStyle='#a3ffde';c.lineWidth=1.8;c.beginPath();c.ellipse(0,1,20,7,0,0,7);c.stroke();
  if(wave){
   c.globalAlpha=.75*(1-wave);c.beginPath();c.ellipse(-dir*wave*15,3,19+wave*9,5+wave*5,0,0,7);c.stroke();c.globalAlpha=1;
  }
 }
 c.translate(-x,-y);
 // A hard, one-pixel cool rim on the unlit side preserves the figure in rain.
 c.shadowColor=n?(globalThis.V10Residents?'#0000':'#92e4e16b'):'#9aeae78f';
 c.shadowOffsetX=lean<0?-1:1;
 if(n)npcSprite(n,t);else heroSprite(t);
 c.restore()
}
function streetSprite(art,x,y,h,flip=1,id){
 // Reveal the player if a roof or stall is between them and the camera.
 const behind=py<y&&py>y-h-10&&Math.abs(px-x)<Math.min(70,h*.7);
 if(behind)c.globalAlpha=.36;
 const im=image('props/'+art);
 sprite(c,im,x,y,h,flip);
 if(art==='chot-bao-ve'&&im.naturalWidth){
  // The two booths share one model. Match their nameplates to the actual services.
  rect(c,x-47,y-93,56,26,'#82684d');
  rect(c,x-46,y-92,54,24,'#132427');
  c.fillStyle='#acf7e6';c.font='bold 15px QUI,sans-serif';c.textAlign='center';c.textBaseline='middle';
  globalThis.V10Ink.title(c,id==='radio'?'RADIO':'KHO 444',x-19,y-80,49)
 }
 if(behind)c.globalAlpha=1;
}
function storeHeight(p){return p.prop==='nha-pho'?216:p.prop==='bai-xe'?151:116}
function drawWorld(t){c.setTransform(scale,0,0,scale,0,0);c.fillStyle='#15181d';c.fillRect(0,0,vw,vh);c.save();c.translate(-cx,-cy);
 if(!arrivedAt)arrivedAt=t;
 const clock=globalThis.Q4J?.state?.reduce?0:t-arrivedAt;
 c.drawImage(scene,area.x,area.y);skyline();canal(clock);
 // Match alley, market, workshop and quay independently. The wash only
 // touches scenery, before the route, actors, lamps, labels and HUD.
 if(globalThis.V10Residents && globalThis.V10World?.hub){
  c.save();c.translate(cx,cy);
  globalThis.V10World.hub(c,{W:vw,plane:vh,zone:[0,3,4,1][area.i],day:false});
  c.restore();
 }
 const grit=image('hem/grit');
 if(grit?.naturalWidth){
  if(!scene._textured){
   const g=scene.getContext('2d');g.save();g.fillStyle=g.createPattern(grit,'repeat');
   g.globalAlpha=.095;g.fillRect(0,0,ZW,ZH);g.restore();scene._textured=true
  }
 }
 c.save();c.beginPath();c.rect(area.x,area.y,ZW,ZH);c.clip();
 const visit=p=>zoneAt(p.x,p.y)===area&&p.x>cx-190&&p.x<cx+vw+190&&p.y>cy-100&&p.y<cy+vh+220;
 const sx=area.x+350,sy=area.y+230;
 line(c,sx,sy,sx,sy-73,'#161b20',5);line(c,sx,sy-73,sx+32,sy-73,'#191c22',5);
 for(const p of spots){
  if(!p.prop||!visit(p))continue;
  lampGlow(c,p.x,p.y-14,105,p.color);
  mirror(p.x,p.y-8,storeHeight(p),p.prop,1);
 }
 waterEye(clock);
 if(path.length){c.strokeStyle='#ffe7b8c9';c.lineWidth=3;c.lineCap='round';c.lineDashOffset=-clock*.032;c.setLineDash([3,12]);c.beginPath();c.moveTo(px,py);for(const p of path)c.lineTo(p.x,p.y);c.stroke();c.setLineDash([])}
 c.restore();const queue=[];for(const p of area.props)if(visit(p))queue.push({y:p.y,fn:()=>{shadow(c,p.x,p.y,p.h>100?45:20,7);streetSprite(p.art,p.x,p.y,p.art==='nha-pho'?160:p.h,p.art==='nha-pho'||p.art==='xe-may'&&p.x%2===0?-1:1)}});
 for(const p of spots)if(visit(p)&&p.prop)queue.push({y:p.y-8,fn:()=>{shadow(c,p.x,p.y-8,54,10);streetSprite(p.prop,p.x,p.y-8,storeHeight(p),1,p.id)}});
 for(const n of npc)if(visit(n))queue.push({y:n.y,fn:()=>streetFigure(n.x,n.y,n,clock)});
 queue.push({y:py,fn:()=>streetFigure(px,py,null,clock)});
 queue.sort((a,b)=>a.y-b.y).forEach(q=>q.fn());
 shopLight(clock);
 c.save();c.translate(cx,cy);foreground(clock);c.restore();
 for(const p of spots)if(visit(p))drawPin(p);
 drawGates();
 // Dim rain streaks and wet road glints; fixed count for phones.
 c.restore();c.fillStyle='#080e160d';c.fillRect(0,0,vw,vh);c.strokeStyle='#abced320';c.lineWidth=.7;c.beginPath();for(let i=0;i<(globalThis.Q4J?.state?.reduce?0:55);i++){const x=(hash(i)*vw+t*.024)%vw,y=(hash(i+92)*vh+t*.13)%vh;c.moveTo(x,y);c.lineTo(x-4,y+13)}c.stroke()
}
function drawMini(){
 m.setTransform(.2,0,0,.2,0,0);rect(m,0,0,W,H,'#11191f');
 for(const z of zones){
  rect(m,z.x,z.y,ZW,ZH,z.road);
  rect(m,z.x,z.y+220,ZW,160,z.stone);rect(m,z.x+360,z.y,160,ZH,z.stone);
  for(const b of z.blocks)rect(m,b.x,b.y,b.w,b.h,'#10181e');
  if(z===area){m.strokeStyle=z.ink;m.lineWidth=10;m.strokeRect(z.x+6,z.y+6,ZW-12,ZH-12)}
 }
 const left=Math.max(cx,area.x),top=Math.max(cy,area.y);
 m.strokeStyle='#ddcfad55';m.lineWidth=6;m.strokeRect(left,top,Math.min(area.x+ZW,cx+vw)-left,Math.min(area.y+ZH,cy+vh)-top);
 if(path.length){
  m.strokeStyle='#92f7d5';m.lineWidth=18;m.lineJoin='round';
  m.beginPath();m.moveTo(px,py);for(const p of path)m.lineTo(p.x,p.y);m.stroke();
 }
 m.setTransform(1,0,0,1,0,0);
 for(const p of spots){
  const x=p.x*.2,y=p.y*.2,r=p.kind==='service'?12:p.rank?9:4;
  m.beginPath();m.arc(x,y,r,0,7);m.fillStyle=p.kind==='service'?'#101115':p.color;m.fill();
  m.strokeStyle=selected===p?'#ffffff':p.kind==='service'?p.color:'#111519';m.lineWidth=selected===p?3:1.5;m.stroke();
  if(p.kind==='service')stamp(m,p.id,x,y,17,p.color);
  if(p.rank){m.fillStyle='#12161a';m.textAlign='center';m.textBaseline='middle';m.font='bold 14px BuiSat,sans-serif';m.fillText(p.rank,x,y+1)}
 }
 m.fillStyle='#fff';m.strokeStyle='#0d1215';m.lineWidth=2;m.beginPath();m.arc(px*.2,py*.2,6,0,7);m.fill();m.stroke();
}
function syncAction(){
 const going=path.length>0,p=going?selected:near;
 const label=going?'Dừng':!p?'Tương tác':p.kind==='mission'?'Xem lệnh':p.kind==='service'?nick[p.id]:'Trò chuyện';
 const mark=going?'stop':!p?'person':p.rank?'orders':p.id||'person';
 const actButton=find('#shAct');
 if(actButton.dataset.action!==mark+label){
  actButton.dataset.action=mark+label;actButton.disabled=!p;
  actButton.innerHTML=icon(mark)+'<span>'+label+'</span><kbd>E</kbd>';
 }
 const routeLabel=find('#shRoute'),msg=going?(p?.name||'Đang đi'):near?.kind==='npc'?near.name:near?'':(vw<600?'Chạm để đi · Kéo để đổi hướng':'Chạm để đi · Kéo hoặc WASD');
 if(routeLabel.textContent!==msg){
  routeLabel.textContent=msg;find('.shStatus').hidden=!msg;
 }
}
function frame(t){
 if(!open)return;
 raf=requestAnimationFrame(frame);
 if(document.hidden){last=0;return}
 const dt=last?Math.min(.07,(t-last)/1000):0;last=t;
 if(!watchSize)resize();
 let dx=0,dy=0,strength=1;
 if(!dialogue&&!drawer&&!document.querySelector('dialog[open]')){
  dx=Number(held.has('d')||held.has('arrowright'))-Number(held.has('a')||held.has('arrowleft'));
  dy=Number(held.has('s')||held.has('arrowdown'))-Number(held.has('w')||held.has('arrowup'));
  if(stick?.drag){
   dx=stick.dx;dy=stick.dy;strength=Math.hypot(dx,dy);
   if(strength<.14)dx=dy=0;
  }
  if(dx||dy||stick?.drag){path=[];selected=null}
  else{
   while(path.length&&Math.hypot(path[0].x-px,path[0].y-py)<.001)path.shift();
   if(path.length){dx=path[0].x-px;dy=path[0].y-py}
  }
 }
 const mag=Math.hypot(dx,dy),speed=(fast||held.has('shift'))?streetPace95.run:streetPace95.walk;
 vel+=((mag?speed*strength:0)-vel)*(1-Math.exp(-dt*25));
 walking=false;
 if(mag){
  const d=Math.min(vel*dt,path.length?mag:Infinity);
  const next=slide(px,py,dx/mag*d,dy/mag*d);
  const moved=Math.hypot(next.x-px,next.y-py);
  if(moved>.001&&Math.abs(next.x-px)>.22*moved)dir=next.x>px?1:-1;
  walking=moved>.001;
  if(walking){
   const h=globalThis.Q20Clock.height(chosen||0,false);
   const gait=globalThis.Q20Clock.distance(gait20,h,moved/Math.max(.001,dt),(next.x-px)/moved,gait20.fast);
   gait20.fast=gait.fast;gait20.span=gait.span;
   phase+=moved/gait20.span;
  }
  px=next.x;py=next.y;
 }
 stride=clamp(stride+dt*(walking?12:-14),0,1);
 for(const n of npc){
  if(!n.moving)continue;
  const q=n.phase+t*.00025,off=Math.sin(q)*70;
  n.y=n.homeY+off;n.x=n.homeX;n.face=Math.cos(q)>0?1:-1;n.step+=dt*4
 }
 camera(dt);
 const p=closest([...spots,...npc].filter(p=>zoneAt(p.x,p.y)===area&&Math.abs(p.x-px)<70&&Math.abs(p.y-py)<70&&pass(px,py,p.x,p.y)),px,py);
 near=p&&Math.hypot(p.x-px,p.y-py)<70?p:null;
 if(selected&&!path.length){
  // A pedestrian may have kept walking while the player was on the way.
  if(selected.kind==='npc'&&Math.hypot(px-selected.x,py-selected.y)>65){
   path=route(px,py,selected.x,selected.y);
  }
  if(!path.length)selected=null;
 }
 syncAction();
 drawWorld(t);drawMini()
}
window.addEventListener('keydown',e=>{
 if(!open||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
 const k=e.key.toLowerCase();
 // Let Tab, Enter and Space reach focused buttons, never the menu below the map.
 if(k==='tab'||((k==='enter'||k===' ')&&root.contains(e.target)&&e.target.tagName==='BUTTON'))return;
 e.stopImmediatePropagation();
 if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift','e','enter','escape'].includes(k))return;
 e.preventDefault();
 if(k==='escape'){if(dialogue)dismiss();else if(drawer)hidePlaces();else close()}
 else if(k==='e'||k==='enter'){if(!e.repeat)act()}
 else if(!dialogue&&!drawer)held.add(k)
},true);
window.addEventListener('keyup',e=>{if(open){held.delete(e.key.toLowerCase());e.stopImmediatePropagation()}},true);
for(const type of ['pointerup','pointercancel'])window.addEventListener(type,e=>{
 if(open&&stick&&stick.id===e.pointerId)releaseStick();
});
window.addEventListener('blur',()=>{if(open)stop()});
function inject(){const host=document.querySelector('#dialog .ldHQOptions')||document.querySelector('#dialog .ldActions');if(!host||host.querySelector('#streetHubBtn'))return;const b=document.createElement('button');b.id='streetHubBtn';b.innerHTML='<b>VÀO PHỐ</b>';b.title='Bản đồ khu phố · Cửa hàng và hợp đồng';b.onclick=visit;host.prepend(b)}
const hq=ldHQ,board=ldBoard;ldHQ=function(){hq.apply(this,arguments);inject()};ldBoard=function(){board.apply(this,arguments);inject()};document.getElementById('headquarters').onclick=ldHQ;
function visit(){if(!globalThis.QDo99?.enter())enter()}
globalThis.Q444StreetHub={enter:visit,enterClassic:enter,releaseInput(){if(open)stop();globalThis.QDo99?.releaseInput()},get active(){return open||!!globalThis.QDo99?.active},get position(){if(globalThis.QDo99?.active)return globalThis.QDo99.position;return{x:px,y:py,zone:area.i,walking,remaining:path.length}},world:{W,H,ZW,ZH,landmarks,missionLoc,clearAt,route,zones,zoneAt,slide,pass}};
})();

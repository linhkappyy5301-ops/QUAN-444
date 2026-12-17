// QUẬN 444 — district exploration. No changes to combat maps, save schema or canon.
(()=>{
'use strict';
const W=2400,H=1440,G=40,XS=[220,820,1580,2200],YS=[260,740,1220],R=113;
const ranks=['F','E','D','C','B','A','S'],colors=['#aab4b5','#83c99a','#78c7ef','#c4a1ef','#f1ca69','#ff965e','#ff596c'];
const zones=[{name:'TÔN ĐẢN',sub:'Trụ sở · khu dân cư',x:0,y:0},{name:'CHỢ ĐÊM',sub:'Hàng ăn · tiệm trang phục',x:1200,y:0},{name:'HẺM CƠ KHÍ',sub:'Xưởng sửa xe · nâng cấp',x:0,y:720},{name:'BẾN HÀNG',sub:'Kho hàng · trạm radio',x:1200,y:720}];
const landmarks=[
 {id:'hq',x:370,y:188,name:'TRỤ SỞ 444',prop:'nha-pho',color:'#e3c28e',kind:'service',desc:'Hồ sơ và đội hình'},
 {id:'skin',x:1750,y:188,name:'TIỆM TRANG PHỤC',prop:'nha-pho',color:'#cf9bdf',kind:'service',desc:'Bộ sưu tập skin'},
 {id:'upgrade',x:380,y:668,name:'XƯỞNG CƠ KHÍ',prop:'sua-xe',color:'#efa366',kind:'service',desc:'Nâng cấp nhân vật'},
 {id:'gear',x:1750,y:1148,name:'KHO TRANG BỊ',prop:'chot-bao-ve',color:'#82cbbd',kind:'service',desc:'Mua và quản lý trang bị'},
 {id:'rice',x:1070,y:188,name:'CƠM TẤM CÔ TƯ',prop:'com-tam',color:'#e2b57a',kind:'talk',desc:'Quán cơm khuya',line:'Ngồi nghỉ chút đi. Trong hẻm này, đi chậm mới thấy hết chuyện.'},
 {id:'bread',x:1960,y:668,name:'BÁNH MÌ NÓNG',prop:'banh-mi',color:'#e2b57a',kind:'talk',desc:'Ghé xe bánh mì',line:'Bữa nay đông khách. Đừng chắn lối người ta nha!'},
 {id:'radio',x:1040,y:1148,name:'TRẠM RADIO',prop:'chot-bao-ve',color:'#8fc6ba',kind:'talk',desc:'Nghe tin khu phố',line:'...Tín hiệu nhiễu. Đội tuần tra nhắc các nhà thám hiểm tránh giao chiến nơi đông dân.'},
 {id:'parking',x:520,y:1148,name:'BÃI GIỮ XE',prop:'bai-xe',color:'#aeaea7',kind:'talk',desc:'Hỏi thăm người giữ xe',line:'Xe để gọn bên trong. Lối ra bến hàng ở phía đông.'},
 {id:'snails',x:1340,y:668,name:'ỐC KHUYA',prop:'oc',color:'#e2b57a',kind:'talk',desc:'Quán ốc vỉa hè',line:'Cứ ngồi ghế trống. Có việc gấp thì coi đèn trên bản đồ nghen.'}
];
const missionLoc=[[600,333],[1080,813],[1980,333],[1320,1290],[460,813],[1950,1290],[1370,333]];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function clearAt(x,y){return x>=40&&x<=W-40&&y>=40&&y<=H-40&&(XS.some(z=>Math.abs(x-z)<=R)||YS.some(z=>Math.abs(y-z)<=R))}
function nearestNode(x,y){let best=null,d=Infinity;for(let i=1;i<W/G;i++)for(let j=1;j<H/G;j++){let a=i*G,b=j*G,n=(a-x)**2+(b-y)**2;if(n<d&&clearAt(a,b)){best=[i,j];d=n}}return best}
function route(x,y,tx,ty){
 const s=nearestNode(x,y),e=nearestNode(tx,ty);if(!s||!e)return[];
 const key=(a,b)=>a+':'+b,queue=[s],prev=new Map([[key(...s),null]]);let pos=0,found=false;
 while(pos<queue.length){const p=queue[pos++];if(p[0]===e[0]&&p[1]===e[1]){found=true;break}for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=[p[0]+dx,p[1]+dy],k=key(...n);if(!prev.has(k)&&clearAt(n[0]*G,n[1]*G)){prev.set(k,p);queue.push(n)}}}
 if(!found)return[];let path=[],p=e;while(p){path.push({x:p[0]*G,y:p[1]*G});p=prev.get(key(...p))}path.reverse();
 // Street corners remain orthogonal; final point is reachable pavement.
 if(clearAt(tx,ty))path.push({x:tx,y:ty});return path;
}
const assetsHub=new Map();
function image(name){if(!assetsHub.has(name)){const i=new Image();i.src='assets/saigon444/'+name+'.webp';assetsHub.set(name,i)}return assetsHub.get(name)}
function hash(n){const v=Math.sin(n*91.731+5)*43758.5453;return v-Math.floor(v)}
let fast=false;
let root,canvas,c,mini,m,scene,sc,px=370,py=260,cx=0,cy=0,vw=900,vh=600,scale=1,raf=0,last=0,open=false,spots=[],npc=[],path=[],near=null,held=new Set(),dir=1,vel=0,walking=false,phase=0,dialogue=false,selected=null,zoneText='';
const props=[];
for(let j=0;j<YS.length;j++)for(let i=0;i<XS.length-1;i++){const left=XS[i]+R+20,right=XS[i+1]-R-20;for(let x=left+30;x<right-15;x+=95){const k=x+j*1103;props.push({x,y:YS[j]-R-7,h:128+hash(k)*40,art:'nha-pho',shade:hash(k+1),type:'facade'});if(hash(k+2)>.5)props.push({x:x+22,y:YS[j]+88,h:38+hash(k)*13,art:['xe-may','ban-ghe','thung-dau','rao'][Math.floor(hash(k+3)*4)],type:'prop'})}}
for(const p of landmarks){for(const q of props){if(Math.abs(q.x-p.x)<100&&Math.abs(q.y-p.y)<150)q.skip=true}}
for(const p of landmarks){props.push({x:p.x-80,y:p.y+18,h:p.id==='parking'?52:38,art:p.kind==='talk'?'ban-ghe':'xe-may',type:'prop'});props.push({x:p.x+82,y:p.y+10,h:42,art:p.id==='upgrade'?'thung-dau':p.id==='rice'||p.id==='snails'?'bep-than':'xe-may',type:'prop'})}
const folk=[
 ['chu-bay','Chú Bảy','Đang sửa xe',430,699,'Nhớ né dân thường, tụi nhỏ hay chạy ngang hẻm.'],
 ['co-tu','Cô Tư','Đang bán cơm',1105,218,'Ăn rồi hãy đi làm nhiệm vụ, con.'],
 ['ong-sau','Ông Sáu','Trông kho',1780,1170,'Đồ trang bị ở kho kế bên.'],
 ['hoa','Hỏa','Nhà thám hiểm đi qua',820,380,'Đèn trên bản đồ là dấu các hợp đồng.'],
 ['bac','Bạc','Nhà thám hiểm tuần tra',220,790,'Quẹo phía đông là khu chợ.'],
 ['ba-ve-chai','Bà ve chai','Thu gom ve chai',820,1060,'Đường này còn trơn, đi từ từ.'],
 ['be-ti','Bé Tí','Đi cùng người nhà',1580,370,'Con đang đợi mẹ ở đây.'],
 ['anh-dai','Anh Đài','Đi qua phố',2200,930,'Bến hàng còn mở cửa.'],
 ['co-tu','Cô Tư','Dọn hàng',1975,699,'Khuya rồi mà vẫn còn đông.'],
 ['hoa','Người mua hàng','Đi dạo',1580,830,'Phố lên đèn trông khác hẳn.'],
 ['chu-bay','Chú Bảy','Kiểm tra xe',515,1170,'Đừng đứng giữa đường xe chạy.']
];
function buildNPC(){return folk.map((a,i)=>({art:a[0],name:a[1],status:a[2],x:a[3],y:a[4],homeX:a[3],homeY:a[4],line:a[5],kind:'npc',phase:i*2.31,moving:i===3||i===4||i===5||i===7||i===9,step:0,face:1}))}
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
const nick={hq:'Trụ sở',skin:'Trang phục',upgrade:'Nâng cấp',gear:'Trang bị',rice:'Cơm tấm',bread:'Bánh mì',radio:'Radio',parking:'Giữ xe',snails:'Quán ốc'};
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
 open=false;cancelAnimationFrame(raf);held.clear();root?.remove();root=null;dialogue=drawer=false;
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
function stop(){path=[];selected=null;held.clear();vel=0}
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
 if(visible)held.clear()
}
function showTalk(p){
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
 if(open||ldAccepted||globalThis.Q4S?.ui?.playing()!=null)return;
 clearKeys();returnFocus=document.activeElement;origin=document.getElementById('app');
 if(origin)origin.inert=true;
 if(!ldOffers.length)ldRoll();spots=landmarks.map(p=>({...p}));
 ldOffers.slice(0,7).forEach((v,i)=>{const a=missionLoc[i],ri=ranks.indexOf(v.rank);spots.push({id:'mission'+i,x:a[0],y:a[1],name:v.title,kind:'mission',offer:v,rank:v.rank,color:colors[ri<0?0:ri],desc:ldNPC(v.npc).name,prop:null})});
 npc=buildNPC();root=document.createElement('section');root.id='streetHub';
 root.setAttribute('aria-label','Đường phố Quận 444');
 root.innerHTML='<header class="shHead"><button id="shExit" aria-label="Quay lại" title="Quay lại (Esc)">'+icon('back')+'</button><b id="shZone">TÔN ĐẢN</b><button id="shPace" aria-pressed="false" title="Đổi tốc độ (Shift)">'+icon('walk')+'<span>Đi bộ</span></button></header>'+
  '<div class="shView"><canvas id="shCanvas" aria-label="Phố đêm Quận 444. Chạm để đi."></canvas><div class="shMini"><canvas id="shMap" width="360" height="216" aria-label="Minimap, chạm để tìm đường"></canvas><div class="shLegend"></div></div>'+
  '<div class="shStatus"><span class="shLight"></span><span id="shRoute"></span></div></div>'+
  '<div class="shBottom"><button id="shPlaces" aria-label="Tìm địa điểm">'+icon('places')+'<span>Địa điểm</span></button><button id="shAct" disabled></button><button id="shFast">'+icon('orders')+'<span>Sổ lệnh</span></button></div>'+
  '<section id="shDrawer" role="dialog" aria-label="Dẫn đường" aria-modal="true" hidden><div class="shTabs"><button id="shStoreTab">Ghé phố</button><button id="shMissionTab">Nhiệm vụ</button><button id="shHide" aria-label="Đóng">'+icon('close')+'</button></div><div id="shStores"></div><div id="shMissions"></div></section>'+
  '<section id="shTalk" role="dialog" aria-modal="true" hidden><strong></strong><p></p><button>Tiếp tục</button></section>';
 document.body.appendChild(root);canvas=find('#shCanvas');c=canvas.getContext('2d');mini=find('#shMap');m=mini.getContext('2d');open=true;fast=false;px=370;py=260;cx=0;cy=0;path=[];last=0;vel=0;phase=0;near=null;zoneText='';selected=null;dir=1;
 find('.shLegend').innerHTML=ranks.map((r,i)=>'<span style="color:'+colors[i]+'">'+r+'</span>').join('');
 for(const p of spots){
  const b=document.createElement('button'),tag=document.createElement('i'),txt=document.createElement('span');
  b.style.setProperty('--accent',p.color);
  if(p.rank)tag.textContent=p.rank;else tag.innerHTML=icon(p.id);
  txt.textContent=p.rank?p.name:nick[p.id];
  b.title=p.name+' · '+p.desc;
  b.append(tag,txt);
  b.onclick=()=>{hidePlaces();setTarget(p)};
  find(p.rank?'#shMissions':'#shStores').appendChild(b);
 }
 find('#shPace').onclick=()=>{
  fast=!fast;find('#shPace span').textContent=fast?'Chạy':'Đi bộ';
  find('#shPace').setAttribute('aria-pressed',String(fast));
 };
 find('#shExit').onclick=close;find('#shFast').onclick=()=>transition(()=>ldBoard(false));
 find('#shAct').onclick=act;find('#shTalk button').onclick=dismiss;
 find('#shPlaces').onclick=()=>showPlaces(0);find('#shHide').onclick=hidePlaces;
 find('#shStoreTab').onclick=()=>showPlaces(0);find('#shMissionTab').onclick=()=>showPlaces(1);
 canvas.addEventListener('pointerdown',e=>{
  if(drawer||dialogue)return;
  const q=canvasPoint(e,canvas,vw,vh),x=q.x+cx,y=q.y+cy;
  const person=closest(npc,x,y+36);
  if(person&&Math.hypot(x-person.x,y+36-person.y)<36){setTarget(person);return}
  // A shop sign is above its walkable entrance. Both aim for the same door.
  const hit=spots.find(p=>Math.abs(x-p.x)<48&&y>p.y-122&&y<p.y+6&&(p.prop||p===near||p===selected));
  const a=closest([...spots,...npc],x,y);
  setTarget(hit||(a&&Math.hypot(x-a.x,y-a.y)<70?a:{x,y}));
 });
 mini.addEventListener('pointerdown',e=>{const q=canvasPoint(e,mini,W,H),a=closest(spots,q.x,q.y);setTarget(a&&Math.hypot(a.x-q.x,a.y-q.y)<130?a:q)});
 buildScene();resize();
 cx=clamp(px-vw/2,0,Math.max(0,W-vw));cy=clamp(py-vh*.55,0,Math.max(0,H-vh));
 syncAction();find('#shPlaces').focus({preventScroll:true});raf=requestAnimationFrame(frame);
}
function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function sprite(g,im,x,y,h,flip=1){if(!im?.naturalWidth)return;const w=h*im.naturalWidth/im.naturalHeight;g.save();g.translate(x,y);g.scale(flip,1);g.drawImage(im,-w/2,-h,w,h);g.restore()}
function npcSprite(n,t){const a=image('npc/'+n.art+'-motion'),h=n.art==='be-ti'?48:64;if(a.naturalWidth===768){const row=n.moving?1:0,k=Math.floor((Math.floor(t*24/1000)/24)*(n.moving?6:3)+n.phase)%4,s=h/160;c.save();c.translate(n.x,n.y);c.scale(n.face,1);c.drawImage(a,k*192,row*192,192,192,-96*s,-188*s,192*s,192*s);c.restore()}else sprite(c,image('npc/'+n.art),n.x,n.y,h,n.face)}
function heroSprite(t){
 const i=chosen||0,h=[75,70,72][i],tick=Math.floor(t*24/1000)/24,cycle=phase%1;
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
function buildScene(){
 scene=document.createElement('canvas');scene.width=W;scene.height=H;sc=scene.getContext('2d');rect(sc,0,0,W,H,'#292526');
 for(let x=0;x<W;x+=40)for(let y=0;y<H;y+=40){const road=XS.some(z=>Math.abs(x+20-z)<75)||YS.some(z=>Math.abs(y+20-z)<75);const sidewalk=clearAt(x+20,y+20);let v=hash(x+W*y);rect(sc,x,y,40,40,road?(v>.5?'#313237':'#303035'):sidewalk?(v>.5?'#50413c':'#493c37'):(v>.5?'#322a2a':'#38302e'));if(sidewalk&&!road)line(sc,x,y,x+40,y,'#282526',1)}
 for(const y of YS){for(let x=30;x<W;x+=65){if(!XS.some(z=>Math.abs(x-z)<110)){rect(sc,x,y-1,30,2,'#91816b88');line(sc,x,y-79,x+65,y-79,'#87715b',2);line(sc,x,y+79,x+65,y+79,'#87715b',2)}}}
 for(const x of XS){for(let y=40;y<H;y+=60){if(!YS.some(z=>Math.abs(y-z)<115)){rect(sc,x-1,y,2,26,'#91816b88');line(sc,x-79,y,x-79,y+60,'#87715b',2);line(sc,x+79,y,x+79,y+60,'#87715b',2)}}}
 for(const x of XS)for(const y of YS){for(let k=-60;k<=60;k+=17){rect(sc,x+k,y-96,9,32,'#9d8d7866');rect(sc,x+k,y+64,9,32,'#9d8d7866')}}
 // Building footprints, service lanes, roofs and dark ventilation shafts.
 const bx=[0,...XS.map(x=>x+R),W],by=[0,...YS.map(y=>y+R),H];
 for(let i=0;i<XS.length+1;i++)for(let j=0;j<YS.length+1;j++){const x=i===0?0:XS[i-1]+R+12,y=j===0?0:YS[j-1]+R+12,xx=i===XS.length?W:XS[i]-R-12,yy=j===YS.length?H:YS[j]-R-12;if(xx-x<32||yy-y<32)continue;rect(sc,x,y,xx-x,yy-y,'#1c2025');for(let a=x+10;a<xx-15;a+=78){const width=Math.min(68,xx-a-4);rect(sc,a+5,y+12,width,yy-y-18,'#11191e');rect(sc,a,y+5,width,yy-y-18,hash(a+y)>.5?'#473936':'#343538');for(let z=y+12;z<yy-13;z+=12)line(sc,a,z,a+width,z,'#24282d');rect(sc,a+7,y+20,width-14,8,'#141b20');}}
 for(let i=0;i<zones.length;i++){const z=zones[i];const g=sc.createRadialGradient(z.x+600,z.y+360,60,z.x+600,z.y+360,690);g.addColorStop(0,['#d1864427','#e143532e','#a0714630','#2c8c8b35'][i]);g.addColorStop(1,'#00000000');sc.fillStyle=g;sc.fillRect(z.x,z.y,1200,720)}
 for(let i=0;i<220;i++){const x=hash(i+331)*W,y=hash(i+987)*H;if(clearAt(x,y)){sc.fillStyle=i%3===0?'#b16a3822':'#91b5a91b';sc.beginPath();sc.ellipse(x,y,12+hash(i)*32,2+hash(i+5)*8,0,0,7);sc.fill()}}
}
function resize(){const b=canvas.getBoundingClientRect(),w=Math.max(1,b.width),h=Math.max(1,b.height),dpr=Math.min(1.5,globalThis.devicePixelRatio||1);const nw=Math.round(w*dpr),nh=Math.round(h*dpr);if(canvas.width!==nw||canvas.height!==nh){canvas.width=nw;canvas.height=nh}vw=w<600?Math.max(440,w*1.1):Math.min(1100,w);vh=vw*h/w;scale=nw/vw;c.setTransform(scale,0,0,scale,0,0)}
function drawPin(p){
 const target=selected===p||near===p;
 const x=p.x,y=p.y-(p.prop?92:target?103:35);
 c.save();c.translate(x,y);
 c.fillStyle='#0e1418';c.strokeStyle=target?'#fff7ce':p.color;c.lineWidth=target?2:1.5;
 c.beginPath();c.moveTo(-19,-10);c.lineTo(-10,-19);c.lineTo(10,-19);c.lineTo(19,-10);c.lineTo(19,10);c.lineTo(10,19);c.lineTo(3,19);c.lineTo(0,24);c.lineTo(-3,19);c.lineTo(-10,19);c.lineTo(-19,10);c.closePath();c.fill();c.stroke();
 if(p.rank){
  c.fillStyle=p.color;c.font='bold 23px QUI,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(p.rank,0,1)
 }else stamp(c,p.id,0,0,25,p.color);
 if(target){
  c.font='bold 15px QUI,sans-serif';c.textAlign='center';c.textBaseline='middle';
  const w=Math.min(208,c.measureText(p.name).width+16);
  // Keep the plate inside the screen near street corners.
  const sx=clamp(0,cx-x+w/2+4,cx-x+vw-w/2-4);
  rect(c,sx-w/2,-48,w,23,'#0c1216ed');c.fillStyle=p.color;c.fillText(p.name,sx,-36,w-12)
 }
 c.restore()
}
function drawWorld(t){c.setTransform(scale,0,0,scale,0,0);c.fillStyle='#15181d';c.fillRect(0,0,vw,vh);c.save();c.translate(-cx,-cy);c.drawImage(scene,0,0);
 const visit=p=>p.x>cx-190&&p.x<cx+vw+190&&p.y>cy-100&&p.y<cy+vh+220;
 for(const x of XS)for(const y of YS){if(!visit({x,y}))continue;const gr=c.createRadialGradient(x-90,y-68,1,x-90,y-68,125);gr.addColorStop(0,'#e49a4d22');gr.addColorStop(1,'#e49a4d00');c.fillStyle=gr;c.fillRect(x-215,y-193,250,250);line(c,x-90,y-70,x-90,y-143,'#161b20',5);line(c,x-90,y-142,x-58,y-142,'#383432',5);rect(c,x-64,y-145,14,5,'#dac288')}
 for(const p of spots){if(!p.prop||!visit(p))continue;const g=c.createRadialGradient(p.x,p.y-14,0,p.x,p.y-14,105);g.addColorStop(0,p.color+'40');g.addColorStop(1,p.color+'00');c.fillStyle=g;c.fillRect(p.x-105,p.y-119,210,210);c.fillStyle=p.color+'55';c.beginPath();c.ellipse(p.x,p.y+36,47,8,0,0,7);c.fill()}
 if(path.length){c.strokeStyle='#d1be8eaa';c.lineWidth=3;c.setLineDash([5,9]);c.beginPath();c.moveTo(px,py);for(const p of path)c.lineTo(p.x,p.y);c.stroke();c.setLineDash([])}
 const queue=[];for(const p of props)if(!p.skip&&visit(p))queue.push({y:p.y,fn:()=>{shadow(c,p.x,p.y,p.type==='facade'?45:20,7);sprite(c,image('props/'+p.art),p.x,p.y,p.h)}});
 for(const p of spots)if(visit(p)&&p.prop)queue.push({y:p.y-8,fn:()=>{shadow(c,p.x,p.y-8,54,10);sprite(c,image('props/'+p.prop),p.x,p.y-8,p.prop==='nha-pho'?174:115)}});
 for(const n of npc)if(visit(n))queue.push({y:n.y,fn:()=>{shadow(c,n.x,n.y,13,5);npcSprite(n,t)}});
 queue.push({y:py,fn:()=>{shadow(c,px,py,15,6);heroSprite(t);c.strokeStyle='#d9e8b7';c.lineWidth=1.5;c.beginPath();c.ellipse(px,py+2,17,7,0,0,7);c.stroke()}});
 queue.sort((a,b)=>a.y-b.y).forEach(q=>q.fn());for(const p of spots)if(visit(p))drawPin(p);
 // Dim rain streaks and wet road glints; fixed count for phones.
 c.restore();c.fillStyle='#080e160d';c.fillRect(0,0,vw,vh);c.strokeStyle='#abced320';c.lineWidth=.7;c.beginPath();for(let i=0;i<(globalThis.Q4J?.state?.reduce?0:55);i++){const x=(hash(i)*vw+t*.024)%vw,y=(hash(i+92)*vh+t*.13)%vh;c.moveTo(x,y);c.lineTo(x-4,y+13)}c.stroke()
}
function drawMini(){
 m.setTransform(.15,0,0,.15,0,0);rect(m,0,0,W,H,'#11191f');
 for(const x of XS)rect(m,x-R,0,R*2,H,'#3f4243');
 for(const y of YS)rect(m,0,y-R,W,R*2,'#3f4243');
 m.strokeStyle='#ddcfad66';m.lineWidth=9;m.strokeRect(cx,cy,Math.min(W,vw),Math.min(H,vh));
 if(path.length){
  m.strokeStyle='#92f7d5';m.lineWidth=18;m.lineJoin='round';
  m.beginPath();m.moveTo(px,py);for(const p of path)m.lineTo(p.x,p.y);m.stroke();
 }
 m.setTransform(1,0,0,1,0,0);
 for(const p of spots){
  const x=p.x*.15,y=p.y*.15,r=p.kind==='service'?12:p.rank?9:4;
  m.beginPath();m.arc(x,y,r,0,7);m.fillStyle=p.kind==='service'?'#101115':p.color;m.fill();
  m.strokeStyle=selected===p?'#ffffff':p.kind==='service'?p.color:'#111519';m.lineWidth=selected===p?3:1.5;m.stroke();
  if(p.kind==='service')stamp(m,p.id,x,y,17,p.color);
  if(p.rank){m.fillStyle='#12161a';m.textAlign='center';m.textBaseline='middle';m.font='bold 14px sans-serif';m.fillText(p.rank,x,y+1)}
 }
 m.fillStyle='#fff';m.strokeStyle='#0d1215';m.lineWidth=2;m.beginPath();m.arc(px*.15,py*.15,6,0,7);m.fill();m.stroke();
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
 const routeLabel=find('#shRoute'),msg=going?(p?.name||'Đang đi'):near?.kind==='npc'?near.name:near?'':(vw<600?'Chạm để đi':'Chạm để đi · WASD');
 if(routeLabel.textContent!==msg){
  routeLabel.textContent=msg;find('.shStatus').hidden=!msg;
 }
}
function frame(t){if(!open)return;const dt=last?Math.min(.07,(t-last)/1000):0;last=t;resize();let dx=0,dy=0;
 if(!dialogue&&!drawer&&!document.querySelector('dialog[open]')){dx=(held.has('d')||held.has('arrowright')?1:0)-(held.has('a')||held.has('arrowleft')?1:0);dy=(held.has('s')||held.has('arrowdown')?1:0)-(held.has('w')||held.has('arrowup')?1:0);if(dx||dy){path=[];selected=null}else{while(path.length&&Math.hypot(path[0].x-px,path[0].y-py)<5)path.shift();if(path.length){dx=path[0].x-px;dy=path[0].y-py}}}
 const mag=Math.hypot(dx,dy);vel+=( (mag?((fast||held.has('shift'))?152:96):0)-vel)*Math.min(1,dt*8);walking=mag>.01&&vel>2;if(mag){const d=Math.min(vel*dt,path.length?mag:Infinity);const ax=dx/mag*d,ay=dy/mag*d;if(clearAt(px+ax,py))px+=ax;if(clearAt(px,py+ay))py+=ay;if(Math.abs(ax)>.1)dir=ax>0?1:-1;phase+=Math.hypot(ax,ay)/84}
 for(const n of npc){if(!n.moving)continue;const q=n.phase+t*.00025,off=Math.sin(q)*95;n.y=n.homeY+off;n.x=n.homeX;n.face=Math.cos(q)>0?1:-1;n.step+=dt*4}
 cx=clamp(cx+(px-vw/2-cx)*Math.min(1,dt*7),0,Math.max(0,W-vw));cy=clamp(cy+(py-vh*.55-cy)*Math.min(1,dt*7),0,Math.max(0,H-vh));
 const p=closest([...spots,...npc],px,py);
 near=p&&Math.hypot(p.x-px,p.y-py)<82?p:null;
 const z=zones[(py>=720?2:0)+(px>=1200?1:0)];
 if(z.name!==zoneText){zoneText=z.name;find('#shZone').textContent=z.name}
 if(selected&&!path.length){
  // A pedestrian may have kept walking while the player was on the way.
  if(selected.kind==='npc'&&Math.hypot(px-selected.x,py-selected.y)>65){
   path=route(px,py,selected.x,selected.y);
  }
  if(!path.length)selected=null;
 }
 syncAction();
 drawWorld(t);drawMini();raf=requestAnimationFrame(frame)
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
window.addEventListener('blur',()=>held.clear());
function inject(){const host=document.querySelector('#dialog .ldHQOptions')||document.querySelector('#dialog .ldActions');if(!host||host.querySelector('#streetHubBtn'))return;const b=document.createElement('button');b.id='streetHubBtn';b.innerHTML='<b>VÀO PHỐ</b>';b.title='Cửa hàng và hợp đồng';b.onclick=enter;host.prepend(b)}
const hq=ldHQ,board=ldBoard;ldHQ=function(){hq.apply(this,arguments);inject()};ldBoard=function(){board.apply(this,arguments);inject()};document.getElementById('headquarters').onclick=ldHQ;
globalThis.Q444StreetHub={enter,get active(){return open},world:{W,H,landmarks,missionLoc,clearAt,route,zones}};
})();

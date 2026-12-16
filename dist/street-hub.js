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
let root,canvas,c,mini,m,scene,sc,px=370,py=260,cx=0,cy=0,vw=900,vh=600,scale=1,raf=0,last=0,open=false,spots=[],npc=[],path=[],near=null,held=new Set(),dir=1,vel=0,walking=false,phase=0,dialogue=false,selected=null,zoneText='',pointer=null,minute=0;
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
function close(){open=false;cancelAnimationFrame(raf);held.clear();root?.remove();root=null;dialogue=false}
function transition(fn){close();fn()}
function service(id){switch(id){case'hq':return transition(ldHQ);case'gear':return transition(ldInventory);case'upgrade':return transition(ldUpgrade);case'skin':return transition(()=>{ldHQ();const b=document.querySelector('#hqSkin, #hqSkins, #skinsBtn, [data-skins]');if(b)b.click();else if(globalThis.Q444Skins?.open)Q444Skins.open();else toast('Mở trang phục tại trụ sở')})}}
function setTarget(p){if(dialogue)return;selected=p;path=route(px,py,p.x,p.y);root.querySelector('#shRoute').textContent=p.name?'Đi tới '+p.name:'Đang đi bộ';}
function canvasPoint(e,el,w,h){const b=el.getBoundingClientRect();return{x:(e.clientX-b.left)*w/b.width,y:(e.clientY-b.top)*h/b.height}}
function closest(arr,x,y){return arr.reduce((a,b)=>!a||Math.hypot(b.x-x,b.y-y)<Math.hypot(a.x-x,a.y-y)?b:a,null)}
function showTalk(p){dialogue=true;path=[];held.clear();const box=root.querySelector('#shTalk');box.hidden=false;box.querySelector('strong').textContent=p.name;box.querySelector('p').textContent=p.line;box.querySelector('small').textContent=p.status||p.desc;box.querySelector('button').focus()}
function dismiss(){dialogue=false;root.querySelector('#shTalk').hidden=true}
function act(){if(dialogue){dismiss();return}if(!near)return;const p=near;if(p.kind==='service')service(p.id);else if(p.kind==='mission')transition(()=>ldBrief(p.offer));else showTalk(p)}
function enter(){
 if(open)return;if(!ldOffers.length)ldRoll();spots=landmarks.map(p=>({...p}));
 ldOffers.slice(0,7).forEach((v,i)=>{const a=missionLoc[i],ri=ranks.indexOf(v.rank);spots.push({id:'mission'+i,x:a[0],y:a[1],name:v.title,kind:'mission',offer:v,rank:v.rank,color:colors[ri<0?0:ri],desc:ldNPC(v.npc).name,prop:null})});
 npc=buildNPC();root=document.createElement('section');root.id='streetHub';root.innerHTML='<header class="shHead"><div><small>QUẬN 444 / KHÁM PHÁ</small><b id="shZone">TÔN ĐẢN</b><span id="shSub">Trụ sở · khu dân cư</span></div><div class="shHeadBtns"><button id="shPace">ĐI BỘ</button><button id="shExit">TRỤ SỞ ↗</button></div></header><div class="shView"><canvas id="shCanvas" aria-label="Phố đêm Quận 444"></canvas><div class="shMini"><canvas id="shMap" width="240" height="144" aria-label="Minimap, chạm để tìm đường"></canvas><div class="shLegend"></div></div><div class="shStatus"><span class="shLight"></span><span id="shRoute">Đi bộ · chạm vào đường hoặc minimap</span></div><div id="shTalk" hidden><small></small><strong></strong><p></p><button>TIẾP TỤC</button></div></div><div class="shBottom"><div id="shNear">Khám phá khu phố</div><div class="shButtons"><button id="shPlaces">ĐỊA ĐIỂM</button><button id="shAct" disabled>TƯƠNG TÁC · E</button><button id="shFast">SỔ LỆNH</button></div><small class="shHint">WASD / phím mũi tên · Shift chạy · E tương tác · chạm để đi</small></div><div id="shDrawer" hidden><div><b>ĐỊA ĐIỂM & HỢP ĐỒNG</b><button id="shHide">ĐÓNG</button></div><div id="shList"></div></div>';
 document.body.appendChild(root);canvas=root.querySelector('#shCanvas');c=canvas.getContext('2d');mini=root.querySelector('#shMap');m=mini.getContext('2d');open=true;fast=false;px=370;py=260;cx=0;cy=0;path=[];last=0;vel=0;phase=0;near=null;zoneText='';selected=null;
 root.querySelector('.shLegend').innerHTML=ranks.map((r,i)=>'<span style="color:'+colors[i]+'">'+r+'</span>').join('');
 const list=root.querySelector('#shList');for(const p of spots){const b=document.createElement('button');const tag=document.createElement('span');tag.textContent=p.rank||'◈';tag.style.color=p.color;const txt=document.createElement('div');const strong=document.createElement('b');strong.textContent=p.name;const s=document.createElement('small');s.textContent=p.desc;txt.appendChild(strong);txt.appendChild(s);b.appendChild(tag);b.appendChild(txt);b.onclick=()=>{root.querySelector('#shDrawer').hidden=true;setTarget(p)};list.appendChild(b)}
 root.querySelector('#shPace').onclick=()=>{fast=!fast;root.querySelector('#shPace').textContent=fast?'CHẠY':'ĐI BỘ'};root.querySelector('#shExit').onclick=()=>transition(ldHQ);root.querySelector('#shFast').onclick=()=>transition(()=>ldBoard(false));root.querySelector('#shAct').onclick=act;root.querySelector('#shTalk button').onclick=dismiss;root.querySelector('#shPlaces').onclick=()=>{root.querySelector('#shDrawer').hidden=false};root.querySelector('#shHide').onclick=()=>{root.querySelector('#shDrawer').hidden=true};
 canvas.addEventListener('pointerdown',e=>{const q=canvasPoint(e,canvas,vw,vh);let x=q.x+cx,y=q.y+cy;const a=closest([...spots,...npc],x,y);setTarget(a&&Math.hypot(x-a.x,y-a.y)<80?a:{x,y})});
 mini.addEventListener('pointerdown',e=>{const q=canvasPoint(e,mini,W,H),a=closest(spots,q.x,q.y);setTarget(a&&Math.hypot(a.x-q.x,a.y-q.y)<130?a:q)});
 buildScene();raf=requestAnimationFrame(frame)
}
function rect(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function sprite(g,im,x,y,h,flip=1){if(!im?.naturalWidth)return;const w=h*im.naturalWidth/im.naturalHeight;g.save();g.translate(x,y);g.scale(flip,1);g.drawImage(im,-w/2,-h,w,h);g.restore()}
function npcSprite(n,t){const a=image('npc/'+n.art+'-motion'),h=n.art==='be-ti'?48:64;if(a.naturalWidth===768){const row=n.moving?1:0,k=Math.floor((Math.floor(t*24/1000)/24)*(n.moving?6:3)+n.phase)%4,s=h/160;c.save();c.translate(n.x,n.y);c.scale(n.face,1);c.drawImage(a,k*192,row*192,192,192,-96*s,-188*s,192*s,192*s);c.restore()}else sprite(c,image('npc/'+n.art),n.x,n.y,h,n.face)}
function heroSprite(t){const i=chosen||0,a=assets[chars[i].normal],h=73,tick=Math.floor(t*24/1000)/24;if(!walking){sprite(c,a,px,py,h,dir);return}const atlas=atlases57[i]?.run,k=Math.floor(tick*(vel>125?9:6))%4;if(i===0&&assets['human-run']?.naturalWidth&&globalThis.duyHumanRun24){const im=assets['human-run'],s=h/514;c.save();c.translate(px,py);c.scale(dir*s,s);c.translate(-184,-im.naturalHeight);duyHumanRun24(c,im,(tick*(vel>125?1.8:1.15))%1,vel>125?0.5:0,false);c.restore();return}if(atlas?.naturalWidth){const fw=atlas.naturalWidth/2,fh=atlas.naturalHeight/2,[ax,ay]=soles57[i][k],s=h/fh;c.save();c.translate(px,py);c.scale(dir,1);c.drawImage(atlas,(k%2)*fw,Math.floor(k/2)*fh,fw,fh,-fw*ax*s,-fh*ay*s,fw*s,fh*s);c.restore();return}sprite(c,a,px,py,h,dir)}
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
function drawPin(p){const x=p.x,y=p.y;shadow(c,x,y,17,6);c.fillStyle=p.color;c.beginPath();c.arc(x,y-14,14,0,7);c.fill();c.fillStyle='#10191d';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText(p.rank||'◈',x,y-9);c.fillStyle='#10191de8';const name=p.name.length>31?p.name.slice(0,29)+'…':p.name;const width=Math.min(214,Math.max(86,c.measureText(name).width+18));c.fillRect(x-width/2,y+4,width,21);c.fillStyle=p.color;c.fillText(name,x,y+19)}
function drawWorld(t){c.setTransform(scale,0,0,scale,0,0);c.fillStyle='#15181d';c.fillRect(0,0,vw,vh);c.save();c.translate(-cx,-cy);c.drawImage(scene,0,0);
 const visit=p=>p.x>cx-190&&p.x<cx+vw+190&&p.y>cy-100&&p.y<cy+vh+220;
 for(const x of XS)for(const y of YS){if(!visit({x,y}))continue;const gr=c.createRadialGradient(x-90,y-68,1,x-90,y-68,125);gr.addColorStop(0,'#e49a4d22');gr.addColorStop(1,'#e49a4d00');c.fillStyle=gr;c.fillRect(x-215,y-193,250,250);line(c,x-90,y-70,x-90,y-143,'#161b20',5);line(c,x-90,y-142,x-58,y-142,'#383432',5);rect(c,x-64,y-145,14,5,'#dac288')}
 for(const p of spots){if(!p.prop||!visit(p))continue;const g=c.createRadialGradient(p.x,p.y-14,0,p.x,p.y-14,105);g.addColorStop(0,p.color+'40');g.addColorStop(1,p.color+'00');c.fillStyle=g;c.fillRect(p.x-105,p.y-119,210,210);c.fillStyle=p.color+'55';c.beginPath();c.ellipse(p.x,p.y+36,47,8,0,0,7);c.fill()}
 if(path.length){c.strokeStyle='#d1be8eaa';c.lineWidth=3;c.setLineDash([5,9]);c.beginPath();c.moveTo(px,py);for(const p of path)c.lineTo(p.x,p.y);c.stroke();c.setLineDash([])}
 const queue=[];for(const p of props)if(!p.skip&&visit(p))queue.push({y:p.y,fn:()=>{shadow(c,p.x,p.y,p.type==='facade'?45:20,7);sprite(c,image('props/'+p.art),p.x,p.y,p.h)}});
 for(const p of spots)if(visit(p)&&p.prop)queue.push({y:p.y-8,fn:()=>{shadow(c,p.x,p.y-8,54,10);sprite(c,image('props/'+p.prop),p.x,p.y-8,p.prop==='nha-pho'?174:115);const top=p.y-(p.prop==='nha-pho'?108:90),sw=Math.min(135,p.name.length*6+14);rect(c,p.x-sw/2,top,sw,19,'#172023');c.strokeStyle=p.color;c.strokeRect(p.x-sw/2,top,sw,19);c.font='bold 10px sans-serif';c.textAlign='center';c.fillStyle=p.color;c.fillText(p.name,p.x,top+13)}});
 for(const n of npc)if(visit(n))queue.push({y:n.y,fn:()=>{shadow(c,n.x,n.y,13,5);npcSprite(n,t);if(Math.hypot(n.x-px,n.y-py)<135){c.font='11px sans-serif';c.textAlign='center';c.fillStyle='#e0d4b8';c.fillText(n.status,n.x,n.y-70)}}});
 queue.push({y:py,fn:()=>{const a=assets[chars[chosen||0].normal];shadow(c,px,py,15,6);heroSprite(t);c.strokeStyle='#d9e8b7';c.lineWidth=1.5;c.beginPath();c.ellipse(px,py+2,17,7,0,0,7);c.stroke()}});
 queue.sort((a,b)=>a.y-b.y).forEach(q=>q.fn());for(const p of spots)if(visit(p))drawPin(p);
 // Dim rain streaks and wet road glints; fixed count for phones.
 c.restore();c.fillStyle='#080e160d';c.fillRect(0,0,vw,vh);c.strokeStyle='#abced320';c.lineWidth=.7;c.beginPath();for(let i=0;i<55;i++){const x=(hash(i)*vw+t*.024)%vw,y=(hash(i+92)*vh+t*.13)%vh;c.moveTo(x,y);c.lineTo(x-4,y+13)}c.stroke()
}
function drawMini(){m.fillStyle='#161d23';m.fillRect(0,0,240,144);m.fillStyle='#4f4945';for(const x of XS)m.fillRect((x-R)*.1,0,R*.2,144);for(const y of YS)m.fillRect(0,(y-R)*.1,240,R*.2);for(const p of spots){m.fillStyle=p.color;m.beginPath();m.arc(p.x*.1,p.y*.1,p.rank?4:3,0,7);m.fill()}m.strokeStyle='#ddcfad66';m.strokeRect(cx*.1,cy*.1,Math.min(W,vw)*.1,Math.min(H,vh)*.1);m.fillStyle='#fff';m.beginPath();m.arc(px*.1,py*.1,3.8,0,7);m.fill()}
function frame(t){if(!open)return;const dt=last?Math.min(.07,(t-last)/1000):0;last=t;resize();let dx=0,dy=0;
 if(!dialogue){dx=(held.has('d')||held.has('arrowright')?1:0)-(held.has('a')||held.has('arrowleft')?1:0);dy=(held.has('s')||held.has('arrowdown')?1:0)-(held.has('w')||held.has('arrowup')?1:0);if(dx||dy){path=[];selected=null}else{while(path.length&&Math.hypot(path[0].x-px,path[0].y-py)<5)path.shift();if(path.length){dx=path[0].x-px;dy=path[0].y-py}}}
 const mag=Math.hypot(dx,dy);vel+=( (mag?((fast||held.has('shift'))?152:96):0)-vel)*Math.min(1,dt*8);walking=mag>.01&&vel>2;if(mag){const d=Math.min(vel*dt,path.length?mag:Infinity);const ax=dx/mag*d,ay=dy/mag*d;if(clearAt(px+ax,py))px+=ax;if(clearAt(px,py+ay))py+=ay;if(Math.abs(ax)>.1)dir=ax>0?1:-1;phase+=dt*(vel/96)*7}
 for(const n of npc){if(!n.moving)continue;const q=n.phase+t*.00025,off=Math.sin(q)*95;n.y=n.homeY+off;n.x=n.homeX;n.face=Math.cos(q)>0?1:-1;n.step+=dt*4}
 cx=clamp(cx+(px-vw/2-cx)*Math.min(1,dt*7),0,Math.max(0,W-vw));cy=clamp(cy+(py-vh*.55-cy)*Math.min(1,dt*7),0,Math.max(0,H-vh));
 const p=closest([...spots,...npc],px,py);near=p&&Math.hypot(p.x-px,p.y-py)<82?p:null;const z=zones[(py>=720?2:0)+(px>=1200?1:0)];if(z.name!==zoneText){zoneText=z.name;root.querySelector('#shZone').textContent=z.name;root.querySelector('#shSub').textContent=z.sub}
 root.querySelector('#shNear').textContent=near?near.name+' · '+(near.desc||near.status||'Nhận hồ sơ'):'Ghé cửa hàng hoặc theo dấu nhiệm vụ';root.querySelector('#shAct').disabled=!near;root.querySelector('#shAct').textContent=near?.kind==='mission'?'NHẬN HỒ SƠ · E':'TƯƠNG TÁC · E';if(selected&&!path.length){root.querySelector('#shRoute').textContent='Đã đến · '+(selected.name||'điểm đến');selected=null}
 drawWorld(t);drawMini();raf=requestAnimationFrame(frame)
}
window.addEventListener('keydown',e=>{if(!open)return;const k=e.key.toLowerCase();if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift','e','enter','escape'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();if(k==='escape'){if(dialogue)dismiss();else if(!root.querySelector('#shDrawer').hidden)root.querySelector('#shDrawer').hidden=true;else transition(ldHQ)}else if(k==='e'||k==='enter'){if(!e.repeat)act()}else held.add(k)},true);
window.addEventListener('keyup',e=>{if(open){held.delete(e.key.toLowerCase());e.stopImmediatePropagation()}},true);
window.addEventListener('blur',()=>held.clear()); 
function inject(){const host=document.querySelector('#dialog .ldHQOptions')||document.querySelector('#dialog .ldActions');if(!host||host.querySelector('#streetHubBtn'))return;const b=document.createElement('button');b.id='streetHubBtn';b.innerHTML='<b>ĐI DẠO KHU PHỐ</b><span>4 khu phố · cửa hàng · nhận hợp đồng trực tiếp</span>';b.onclick=enter;host.prepend(b)}
const hq=ldHQ,board=ldBoard;ldHQ=function(){hq.apply(this,arguments);inject()};ldBoard=function(){board.apply(this,arguments);inject()};document.getElementById('headquarters').onclick=ldHQ;
globalThis.Q444StreetHub={enter,get active(){return open},world:{W,H,landmarks,missionLoc,clearAt,route,zones}};
})();

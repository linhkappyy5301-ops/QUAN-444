'use strict';
// Alpha 4.2 · Original new expedition maps and telegraphed monster AI.
// Kept separate from the Hẻm Máy interface; compatible with old saves.
(function(){
const newKinds={kim:'sniper',vo:'pounce',mai:'tank',nhieu:'jammer'};
const F={fields:[],snare:0};
const V=Q444Next.variants;
for(const id of Object.keys(newKinds)){
 const name=V[id].art,im=new Image();im.src='assets/'+name+'.png';assets[name]=im;
}
const maps={
 2:{
  name:'CHỢ ĐÊM TÔN ĐẢN',sub:'TXN ĐXN / CHỢ KHÓA CỬA',
  intro:'Những gian hàng tắt đèn, dị thể lẩn dưới mái bạt. Né cú vồ và những vùng nhiễu trên mặt đất.',
  base:'#35302f',floor:['#37312f','#393330','#302d30','#3d3431'],edge:'#242323',glow:'#c6a17a',signs:['CƠM ĐÊM','SẠP ĐÈN','KHO HÀNG','NƯỚC MÍA','SẠP TRÁI CÂY','HÀNG TẠP','SẠP CÁ','HẺM TÔN ĐẢN','CHỢ ĐÊM','BẠT ĐỎ','SẠP VẮNG','KHO 444'],
  // narrow clusters of market stalls and service rooms, with several diagonally connected plazas.
  buildings:[[80,70,220,170,83,'stall'],[465,65,260,150,101,'stall'],[850,85,260,180,92,'stall'],[1350,65,350,235,130,'hall'],
  [85,505,215,180,93,'stall'],[530,490,170,205,91,'stall'],[990,480,230,165,100,'stall'],[1480,475,205,170,95,'stall'],
  [85,955,260,130,111,'stall'],[575,940,265,170,87,'stall'],[1080,965,230,155,92,'hall'],[1480,940,170,115,80,'stall']],
  crystals:[[370,340],[825,335],[1250,350],[410,800],[945,805],[1560,790]],
  samples:[[565,345,'VẢY VỒ','Máu','Sợi keratin bám dưới mái bạt, co lại khi nghe tiếng chân.'],[970,330,'SỢI NHIỄU','Điện','Sợi nhầy tích điện làm radio mất sóng.'],[1190,800,'GƯƠNG CHỢ','Ảnh','Tấm kính phản chiếu hình không có trong hiện trường.'],[1710,815,'MẢNH TINH THỂ ĐÊM','Tinh thể','Mảnh tinh thể nằm trong giỏ đồ bỏ quên.']],
  enemies:[[650,370],[870,370],[1200,325],[1390,410],[1640,390],[380,550],[825,610],[1320,600],[415,845],[750,795],[1130,780],[1700,825],[910,1100],[1380,1090]],
  shops:[[190,292],[600,265],[980,315],[1510,345],[195,730],[615,744],[1100,700]],
  heals:[[420,440],[860,805],[1320,390],[1700,790]]
 },
 3:{
  name:'BẾN HÀNG SỐ 7',sub:'TXN ĐXN / VÙNG CẢNG',
  intro:'Kho lạnh, đường ray và container rỉ sét. Dùng các góc khuất để tránh tia bắn của Kim Tuyến; đợi Mai Sắt mở giáp.',
  base:'#29333a',floor:['#29353a','#2c373b','#303b40','#273137'],edge:'#1f292e',glow:'#b3bb9a',signs:['KHO 07','HÀNG 444','KHO LẠNH','CỔNG 7','CONTAINER','GARA','GA CẨU','KHO VẬT CHỨNG','HÀNG NIÊM PHONG','BẾN SỐ 7','CẤM VÀO','CỬA KHO'],
  // strong long horizontal lanes and narrow container corridors unlike the residential grid.
  buildings:[[90,80,305,185,116,'warehouse'],[525,75,210,105,62,'container'],[930,65,380,160,138,'warehouse'],[1460,85,265,135,77,'container'],
  [85,510,300,106,70,'container'],[600,505,245,115,63,'container'],[1030,440,180,260,94,'warehouse'],[1460,505,250,120,67,'container'],
  [90,925,315,180,105,'warehouse'],[580,980,290,100,67,'container'],[1040,960,315,100,64,'container'],[1465,900,185,140,104,'warehouse']],
  crystals:[[475,365],[820,290],[1375,350],[450,790],[945,800],[1600,760]],
  samples:[[515,360,'DỊCH KIM TUYẾN','Sắt','Vệt kim loại mảnh đọng trên cạnh container.'],[840,355,'VẢY MAI SẮT','Tinh thể','Phiến giáp mở ra rồi tự khép lại theo nhịp rung.'],[1250,775,'MÁU KHO LẠNH','Máu','Giọt máu đông nhưng vẫn phát ra nhịp điện.'],[1710,800,'MẢNH VỎ BẾN 7','Sắt','Lớp vỏ hữu cơ hàn liền với sắt gỉ.']],
  enemies:[[610,345],[860,345],[1320,350],[1450,390],[1710,375],[440,610],[935,590],[1340,625],[440,850],[745,810],[1150,820],[1730,825],[920,1100],[1380,1100]],
  shops:[[240,310],[630,255],[1110,270],[1590,275],[250,665],[710,665],[1110,750]],
  heals:[[435,440],[850,780],[1305,420],[1695,790]]
 }
};
for(const m of Object.values(maps))LEVELS.push({name:m.name,sub:m.sub,intro:m.intro,required:4,ground:[],ledges:[]});
A_CONTRACTS.push(
 ['Mái bạt tự thở','Khảo sát',2,'sen','Lối qua chợ bị dị thể vồ phục kích. Thu thập tinh thể và kiểm tra vết xé trên bạt.',3,2,4],
 ['Sạp hàng mất sóng','Tiêu bản',2,'khoa','Sứa Nhiễu đang chiếm các gian hàng. Thu mẫu dây điện và rời chợ.',2,3,4],
 ['Container số 07','Thu hồi',3,'binh','Thu hồi tinh thể từ khoảng trống giữa container. Cẩn thận với quái bắn tỉa.',4,1,4],
 ['Đường ray gỉ đỏ','Săn dị thể',3,'hai','Dọn lối vận chuyển: địch giáp dày chặn ở các góc kho.',3,1,6]
);
S_CONTRACTS.push(
 ['Chợ đêm đóng lối','Săn dị thể',2,'sen','Một bầy quái vồ và ký sinh gây nhiễu phủ kín những quầy hàng bỏ hoang.',4,3,8],
 ['Tín hiệu trên mái bạt','Tiêu bản',2,'an','Quét đủ bốn vật chứng và phá vòng vây dị thể trước khi rút.',4,4,7],
 ['Sân hàng bị chiếm','Săn dị thể',3,'hai','Tổ xạ thủ và hộ giáp giữ các trục hàng. Tận dụng vật cản rồi giải tỏa.',4,2,9],
 ['Hồ sơ bến số 7','Truy vết',3,'minh','Bằng chứng dị thể còn trong kho bỏ hoang. Xác minh mẫu và thu hồi tinh thể.',5,3,7]
);
// Keep the existing contract board UI and rank filters. Every refresh has a route to all settings:
// one original contract + one per new map, shuffled, while preserving A/A/S or filter.
ldRoll=function(filter=null){
 const ranks=filter?[filter,filter,filter]:['A','A','S'];
 const zones=[0,2,3];if(Math.random()<.5)zones[0]=1;
 for(let k=zones.length-1;k>0;k--){let j=Math.floor(Math.random()*(k+1));[zones[k],zones[j]]=[zones[j],zones[k]]}
 const offers=ranks.map((rank,i)=>{
  let m=ldMake(rank,i);for(let k=0;k<160&&m.zone!==zones[i];k++)m=ldMake(rank,i);
  if(m.zone!==zones[i]){
   const list=(rank==='S'?S_CONTRACTS:A_CONTRACTS).filter(v=>v[2]===zones[i]),v=ldRand(list);
   const [title,cat,zone,npc,desc,c,s,k,boss]=v;Object.assign(m,{title,cat,zone,npc,desc,c,s,k,boss:!!boss,rare:false,theme:null,optS:s<4?s+1:0,optK:k<11?k+1:0,recommend:cat==='Tiêu bản'||cat==='Truy vết'?1:cat==='Thu hồi'?2:0});
  }
  return m;
 });
 ldOffers=offers;return offers;
};
const originalInit=initBuildings;
initBuildings=function(i){
 const m=maps[i];if(!m)return originalInit(i);
 buildings=m.buildings.map(([x,y,w,d,h,kind],k)=>({x,y,w,d,h,kind,k,shop:k<7?LD_LOCATIONS[k]:null,seed:k+1}));
};
function place(o,p){const q=clearAt(p[0],p[1],22)?{x:p[0],y:p[1]}:freeNear(...p);o.x=q.x;o.y=q.y;return o}
const originalLoad=loadLevel;
loadLevel=function(i,carry=true){
 originalLoad(i,carry);F.fields=[];F.snare=0;u4Cancel();U4.step=null;U4.pin=null;
 const m=maps[i];
 if(m){
  crystals.forEach((o,j)=>place(o,m.crystals[j]));
  specimens=m.samples.map(([x,y,name,type,desc])=>place({name,type,desc,got:false},[x,y]));
  level.specimens=m.samples;heals.forEach((o,j)=>place(o,m.heals[j]));
  enemies.forEach((o,j)=>{place(o,m.enemies[j]);o.baseX=o.x;o.baseY=o.y});
 }
 for(const e of enemies){if(newKinds[e.qKind]){e.qAI=newKinds[e.qKind];e.qState='idle';e.qTime=0;e.qNext=1.2+e.phase*.26;e.qStrike=false}}
 updateHUD();
};
const oldPlaces=ldPlaceLocations;
ldPlaceLocations=function(){
 oldPlaces();const m=maps[stage];if(m)ldLocations.forEach((o,j)=>place(o,m.shops[j]));
};
// Visuals use the existing orthographic camera, pixel-textured geometry, weather and light.
const oldGround=drawGround;
drawGround=function(t){
 const m=maps[stage];if(!m)return oldGround(t);
 ctx.fillStyle=stage===2?'#14141a':'#101a22';ctx.fillRect(0,0,VW,VH);
 if(loaded('city')){ctx.globalAlpha=.18;ctx.drawImage(assets.city,0,0,VW,VH);ctx.globalAlpha=1}
 ground(0,0,IW,IH,m.base,'#535250');
 const x0=Math.max(0,Math.floor((ixCam-850)/44)*44),y0=Math.max(0,Math.floor((iyCam-650)/44)*44);
 for(let x=x0;x<IW&&x<ixCam+850;x+=44)for(let y=y0;y<IH&&y<iyCam+650;y+=44){
  if(!inView(x+22,y+22,70))continue;const v=hash(x,y);
  ground(x,y,Math.min(44,IW-x),Math.min(44,IH-y),m.floor[Math.floor(v*4)],m.edge);
  if(v>.86){ground(x+6,y+10,24,11,stage===2?'#6b53435a':'#52738255');ground(x+9,y+12,12,2,'#d1c2a44a')}
  if(v<.19){ground(x+3,y+14,26,2,'#a29a7b38');ground(x+11,y+24,9,2,'#c4a78133')}
 }
 if(stage===2){
  // Painted stall boundaries, scattered wet newspaper and drain grates.
  for(let x=44;x<IW-30;x+=90)for(const y of [365,790,885])if(inView(x,y,65)&&clearAt(x,y,5)){
   ground(x,y,30,3,'#bc986a65');ground(x+31,y,6,3,'#302b22');
   if(hash(x,y)>.66){ground(x+17,y+22,16,10,'#a2967c73');ground(x+19,y+24,13,1,'#52463c')}
  }
  for(let b of buildings)if(inView(b.x,b.y+b.d,300)){ground(b.x-8,b.y-9,b.w+16,b.d+28,'#534a41','#8d7661');ground(b.x,b.y+b.d+10,b.w,6,'#9d7c61')}
 }else{
  // Railyard stripes and rails mark long, exposed sightlines.
  for(const y of [365,840]){
   for(let x=28;x<IW-35;x+=50)if(inView(x,y,75)){ground(x,y-14,7,46,'#514c45');ground(x,y-8,39,4,'#a4977c');ground(x,y+21,39,4,'#817c69')}
  }
  for(const y of [280,770,900])for(let x=35;x<IW-35;x+=85)if(inView(x,y,60)&&clearAt(x,y,6))ground(x,y,33,4,'#c4ac686d');
  for(let b of buildings)if(inView(b.x,b.y+b.d,250))ground(b.x-9,b.y-8,b.w+18,b.d+18,'#38464b','#7d826c');
 }
};
const oldStreet=streetProp;
streetProp=function(x,y,k){
 if(!maps[stage])return oldStreet(x,y,k);
 if(!inView(x,y,85)||!clearAt(x,y,12))return;
 const market=stage===2,h=market?54:73,col=market?'#e5ac77':'#bed8ca';
 box3(x-4,y-4,0,8,8,h,'#6c6052','#453e3a','#a99c80');
 box3(x-4,y-4,h-4,33,8,5,'#625b53','#353437','#a9aa93');
 const q=pr(x+25,y+2,h-3);light(q[0],q[1],market?78:67,market?'#f9b37a3d':'#83cdb436');
 ground(x-20,y-18,72,42,market?'#eec18a14':'#99cdb914');
 ctx.fillStyle=col;ctx.fillRect(q[0]-5,q[1]-2,10,4);
 if(market){front(x+7,y+2,h-24,10,18,'#9f5148','#5d3836');front(x+9,y+3,h-23,6,14,'#d28c72')}
 else{for(let z=7;z<32;z+=7)front(x-4,y+1,z,8,3,'#c2a965')}
};
const oldBuilding=drawBuilding;
drawBuilding=function(b,t){
 const m=maps[stage];if(!m)return oldBuilding(b,t);
 let {x,y,w,d,h,k}=b,Y=y+d,center=pr(x+w/2,y+d/2,h);
 if(center[0]<-400||center[0]>VW+400||center[1]<-350||center[1]>VH+250)return;
 const occluded=depth(player.x,player.y)<depth(x,Y)&&player.x>x-60&&player.x<x+w+60&&player.y>y-120&&player.y<Y;
 ctx.save();if(occluded&&mode==='play')ctx.globalAlpha=.42;
 if(stage===2){
  const cols=[['#664b44','#473b39','#8b6860'],['#6d6550','#463e37','#99906a'],['#4b655e','#30483f','#779081'],['#57535b','#3a3945','#7b7681']][k%4];
  box3(x,y,0,w,d,h,cols[0],cols[1],cols[2]);
  if(b.kind==='stall'){
   // Canvas canopies, metal support beams, shutter and produce boxes.
   for(let xx=x+3;xx<x+w-5;xx+=28){
    const wid=Math.min(20,x+w-xx);roof(xx,y+3,h+1,wid,d-6,k%2?'#c5ba9a77':'#d9b18c66');
    front(xx,Y+1,h-17,wid,16,k%2?'#c0ae8b':'#9c6659');
   }
   front(x+8,Y+2,4,w-16,h-26,'#1d2529','#5f534c');
   for(let zz=7;zz<h-27;zz+=7)front(x+10,Y+3,zz,w-20,2,'#817b6c70');
   for(let a=0;a<3;a++){let xx=x+17+a*42;if(xx+28<x+w){box3(xx,Y+10,0,30,23,16,'#775c46','#4b4034','#8f774e');for(let j=0;j<4;j++)roof(xx+3+j*6,Y+12,16.5,4,17,['#778658','#ad8758','#926954'][a])}}
   box3(x+6,Y+2,0,6,6,h,'#827962','#4d453b','#9b927b');box3(x+w-12,Y+2,0,6,6,h,'#827962','#4d453b','#9b927b');
  }else{
   for(let xx=x+12;xx<x+w-20;xx+=38){front(xx,Y+2,h-54,25,30,'#19232a','#a38b7660');front(xx+4,Y+3,h-50,17,22,'#a9a17a74')}
   front(x+20,Y+2,0,w-40,45,'#303137','#6e5d52');for(let z=6;z<44;z+=5)front(x+22,Y+3,z,w-44,1,'#a09c7e60');
  }
  for(let j=0;j<16;j++){let xx=x+9+hash(k,j)*(w-18),yy=y+7+hash(j,k+8)*(d-14);roof(xx,yy,h+1.1,4+hash(j,k)*10,2,'#e2c9a124')}
  const c=pr(x+w/2,Y+4,h-31);light(c[0],c[1],49,'#f7b97832');
 }else{
  const cols=[['#596866','#374a4b','#748884'],['#80564c','#4d383b','#a17767'],['#60685c','#3a4544','#848b78'],['#555c67','#363d49','#78838a']][k%4];
  box3(x,y,0,w,d,h,cols[0],cols[1],cols[2]);
  if(b.kind==='container'){
   for(let xx=x+8;xx<x+w-8;xx+=13){front(xx,Y+.5,5,3,h-12,'#262f356f');front(xx+3,Y+1,5,2,h-12,'#ddd1ab45');roof(xx,y+4,h+.2,2,d-8,'#222f3580')}
   front(x+4,Y+1,3,w-8,5,'#292e33');front(x+4,Y+1,h-7,w-8,4,'#bdad9370');
   for(let a=0;a<4;a++){let xx=x+10+a*(w-20)/4;front(xx,Y+2,7,3,h-17,'#24272b');front(xx-3,Y+3,h*.47,10,4,'#dac8a9')}
   for(let j=0;j<16;j++){let xx=x+hash(k,j)*(w-9),zz=7+hash(j,k+17)*(h-18);front(xx,Y+3,zz,5,2,'#bb71534e')}
  }else{
   for(let xx=x+15;xx<x+w-30;xx+=60){front(xx,Y+1,6,47,Math.min(55,h-13),'#17272d','#9e9d8750');for(let zz=8;zz<55&&zz<h-13;zz+=6)front(xx+2,Y+2,zz,43,2,'#60706d')}
   for(let yy=y+10;yy<Y-5;yy+=18)roof(x+5,yy,h+.1,w-10,2,'#bbc1ab55');
   for(let xx=x+8;xx<x+w-4;xx+=56)front(xx,Y+2,h-11,32,6,'#bbaf7866');
   box3(x+w-48,y+18,h,26,36,26,'#607271','#2f464c','#a5b0a4');
  }
  for(let j=0;j<20;j++){let xx=x+5+hash(k+23,j)*(w-14),yy=y+7+hash(j,k)*(d-14);roof(xx,yy,h+.3,6+hash(j,k+5)*8,2,'#c9ad8050')}
  const c=pr(x+12,Y+3,h-13);light(c[0],c[1],38,'#d4cd8f35');
 }
 const sign=b.shop?.name||m.signs[k],col=stage===2?'#ecd0a0':'#c4cfb0';
 front(x+w*.18,Y+4,h-22,w*.64,17,'#171e23',col+'99');label(x+w/2,Y+5,h-17,sign,col,Math.min(11,w/sign.length*1.35));
 ctx.restore();
};
// Every monster has a dedicated windup, action and recovery. No duplicate core AI attacks.
function stepToward(e,x,y,dt,speed,limit=0){
 const dx=x-e.x,dy=y-e.y,dd=Math.hypot(dx,dy);if(dd<=limit||dd<.01)return false;
 let n=Math.min(dd-limit,speed*dt),bx=e.x,by=e.y;moveO(e,dx/dd*n,dy/dd*n,15);e.dir=IX*dx+IY*dy<0?-1:1;
 return Math.hypot(e.x-bx,e.y-by)>.01;
}
function warn(e,state,time){e.qState=state;e.qTime=time;e.qTarget={x:player.x,y:player.y};e.qStrike=false;}
function recover(e,time=1.2){e.qState='idle';e.qNext=areaTime+time;e.qTime=0;e.qTarget=null}
function fire(e,xy){
 const a=Math.atan2(xy.y-e.y,xy.x-e.x),col=V[e.qKind].tone;
 projectiles.push({x:e.x,y:e.y,z:26,vx:Math.cos(a)*285,vy:Math.sin(a)*285,life:1.5,enemy:true,dmg:17,color:col});
 burst(e.x,e.y,col,6);sound(160,.12,'sawtooth',.035);
}
function affected(n){const h=party[active].hp;hurt(n);return mode==='play'&&party[active].hp<h}
function tickEnemy(e,dt){
 if(e.dead||!e.qAI)return;
 if(e.stun>0){if(e.qState!=='idle')recover(e,.9);return}
 let d=dist(e,player),los=visible(e,player),a=e.qAI,col=V[e.qKind].tone;
 if(e.qState!=='idle'){
  e.qTime-=dt;
  if(e.qState==='leap'){
   const t=e.qTarget,moved=stepToward(e,t.x,t.y,dt,420);
   if(!e.qStrike&&dist(e,player)<45&&visible(e,player)){e.qStrike=true;if(affected(16)){F.snare=.8;toast('BỊ VỒ · LƯỚT ĐỂ THOÁT')}ring(e.x,e.y,col,45,.28);sound(100,.18,'triangle',.04)}
   if(e.qTime<=0||!moved||dist(e,t)<5)recover(e,2.3);
   return;
  }
  if(e.qTime>0)return;
  if(e.qState==='aim'){if(visible(e,e.qTarget))fire(e,e.qTarget);recover(e,2.8)}
  else if(e.qState==='crouch'){e.qState='leap';e.qTime=.55;burst(e.x,e.y,col,10)}
  else if(e.qState==='guard'){e.qState='slam';e.qTime=.45;e.qTarget={x:e.x,y:e.y}}
  else if(e.qState==='slam'){ring(e.x,e.y,col,102,.4);burst(e.x,e.y,col,16);if(d<103&&los)affected(23);sound(65,.23,'triangle',.06);recover(e,2.2)}
  else if(e.qState==='cast'){if(F.fields.length<7&&clearAt(e.qTarget.x,e.qTarget.y,10)&&visible(e,e.qTarget))F.fields.push({...e.qTarget,left:3.1,pulse:.15,source:e});recover(e,3.6)}
  return;
 }
 if(d>365||!los){if(d>400)stepToward(e,e.baseX,e.baseY,dt,36,15);return}
 e.dir=IX*(player.x-e.x)+IY*(player.y-e.y)<0?-1:1;
 if(a==='sniper'){
  if(d<110){const dx=e.x-player.x,dy=e.y-player.y,dd=d||1;moveO(e,dx/dd*68*dt,dy/dd*68*dt,15)}
  else if(d>300)stepToward(e,player.x,player.y,dt,67,275);
  if(d<330&&areaTime>=e.qNext){warn(e,'aim',.85);sound(410,.12,'triangle',.018)}
 }else if(a==='pounce'){
  if(d>165)stepToward(e,player.x,player.y,dt,92,145);
  if(d<185&&areaTime>=e.qNext){warn(e,'crouch',.66);sound(110,.13,'triangle',.024)}
 }else if(a==='tank'){
  if(d>80)stepToward(e,player.x,player.y,dt,50,75);
  if(d<126&&areaTime>=e.qNext)warn(e,'guard',.95);
 }else if(a==='jammer'){
  if(d>220)stepToward(e,player.x,player.y,dt,74,185);
  if(d<90){const dd=d||1;moveO(e,(e.x-player.x)/dd*45*dt,(e.y-player.y)/dd*45*dt,15)}
  if(d<260&&areaTime>=e.qNext)warn(e,'cast',.9);
 }
}
const oldHit=hitEnemy;
hitEnemy=function(e,n,own=true){
 if(e?.qAI==='tank'&&e.qState==='guard'&&!e.frozen&&e.stun<=.13){
  const prior=e.stun;oldHit(e,n*.38,own);e.stun=prior;ring(e.x,e.y,'#cbbd94',35,.2);
 }else oldHit(e,n,own);
};
const oldUpdate=update;
update=function(dt){
 const c=party[active],p=player;let speedFactor=1;
 if(mode==='play'&&c&&p){
  if(p.dash)F.snare=0;
  F.snare=Math.max(0,F.snare-dt);
  if(F.snare>0){speedFactor=.52;c.speed*=speedFactor}
 }
 try{oldUpdate(dt)}finally{if(speedFactor!==1)c.speed/=speedFactor}
 if(mode!=='play'||!p)return;
 for(const e of enemies){tickEnemy(e,dt);if(mode!=='play')return}
 for(const z of F.fields){
  z.left-=dt;z.pulse-=dt;
  if(z.source.dead){z.left=0;continue}
  if(z.left>0&&z.pulse<=0){z.pulse=.62;if(dist(z,p)<78&&p.z<34&&!p.dash&&!p.inv&&visible(z,p)){
   c.energy=Math.max(0,c.energy-7);burst(p.x,p.y,'#b6a3df',6);sound(240,.09,'triangle',.02);
  }}
 }
 F.fields=F.fields.filter(z=>z.left>0);
};
const oldMob=mob25;
mob25=function(e,t){
 if(!e.qAI)return oldMob(e,t);
 const v=V[e.qKind],z=e.qAI==='jammer'?31+Math.sin(t*4+e.phase)*6:e.qState==='leap'?14+Math.sin(e.qTime*8)*7:0,q=pr(e.x,e.y,z);
 const height=e.qAI==='tank'?70:e.qAI==='pounce'?59:e.qAI==='sniper'?67:60;
 const squash=e.qState==='crouch'?.72:e.qState==='leap'?.9:1;
 shadow3(e.x,e.y,e.qAI==='tank'?32:22);
 if(e.qState==='guard'){light(q[0],q[1]-25,47,'#ead3a34f');ctx.strokeStyle='#e1c998';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q[0],q[1]-14,32,39,0,0,Math.PI*2);ctx.stroke()}
 ctx.save();if(e.hit>0)ctx.filter='brightness(1.6)';sprite(loaded(v.art)?v.art:'crawler',q[0],q[1]+Math.sin(t*6+e.phase),height*squash,-e.dir,1,e.qState==='crouch'?1.2:1);ctx.restore();
 if(e.frozen)light(q[0],q[1]-28,30,'#bfe9ff80');
 if(e.marked>0)label(e.x,e.y,z+height+23,'⌖','#a7f6dc',12);
 ctx.fillStyle='#251e25';ctx.fillRect(q[0]-24,q[1]-height-9,48,5);
 ctx.fillStyle='#d07f75';ctx.fillRect(q[0]-24,q[1]-height-9,48*clamp(e.hp/e.max,0,1),4);
 if(dist(e,player)<245||e.marked>0)label(e.x,e.y,z+height+15,v.name,v.tone,10);
};
function ellipseAt(x,y,r,col,fill=null){const q=pr(x,y,2);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q[0],q[1],r*IZOOM,r*ID*IZOOM,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.stroke()}
function dangerLine(e,target,col){let a=pr(e.x,e.y,2),b=pr(target.x,target.y,2);ctx.save();ctx.lineWidth=2;ctx.strokeStyle=col;ctx.setLineDash?.([9,6]);ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke();ctx.restore();ellipseAt(target.x,target.y,22,col)}
const oldDraw=draw;
draw=function(t){
 oldDraw(t);if(mode!=='play'||!player)return;
 for(const e of enemies){if(e.dead||!e.qAI||e.qState==='idle'||!inView(e.x,e.y,350))continue;
 const col=V[e.qKind].tone,target=e.qTarget;
 if((e.qState==='aim'||e.qState==='crouch')&&target)dangerLine(e,target,col);
 if(e.qState==='cast'&&target)ellipseAt(target.x,target.y,78,col,col+'1f');
 if(e.qState==='slam')ellipseAt(e.x,e.y,103,col,col+'23');
 if(e.qState==='crouch')label(e.x,e.y,90,'VỒ!',col,11);
 }
 for(const f of F.fields){if(!inView(f.x,f.y,110))continue;ellipseAt(f.x,f.y,78,'#a998d4','#8d72b52a');ellipseAt(f.x,f.y,30+((t*33)%43),'#c3b0e36a');label(f.x,f.y,12,'NHIỄU EN','#c1aed7',10)}
 if(F.snare>0)label(player.x,player.y,91,'BỊ VỒ · K','#e0a18b',11);
};
globalThis.Q444Frontier={maps,kinds:newKinds,state:F,tickEnemy,place};
})();

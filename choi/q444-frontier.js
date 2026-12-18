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
// Alpha 5 · Hợp nhất: Chợ Đêm (khu 2) và Bến Hàng (khu 3) giờ là các ẢI trong hệ "Qua ải" (stages444.js).
// Bản đồ lớn cũ của bản 4.2 không còn nạp; hình khối sạp/kho/container được chuyển vào Q4_DRAW.
// Sổ lệnh: mỗi lần làm mới có 3 khu khác nhau trong 4 khu, giữ bộ lọc A/S và luật A/A/S.
ldRoll=function(filter=null){
 const ranks=filter?[filter,filter,filter]:['A','A','S'];
 const zones=ldShuffle([0,1,2,3]).slice(0,3);
 const offers=[];
 ranks.forEach((rank,i)=>{
  let m=ldMake(rank,i);
  for(let k=0;k<160&&(m.zone!==zones[i]||offers.some(o=>o.title===m.title||o.npc===m.npc));k++)m=ldMake(rank,i);
  if(m.zone!==zones[i]||offers.some(o=>o.title===m.title||o.npc===m.npc)){
   const all=(rank==='S'?S_CONTRACTS:A_CONTRACTS).filter(v=>v[2]===zones[i]),fresh=all.filter(v=>!offers.some(o=>o.title===v[0]||o.npc===v[3])),v=ldRand(fresh.length?fresh:all);
   const [title,cat,zone,npc,desc,c,s,k,boss]=v;Object.assign(m,{title,cat,zone,npc,desc,c,s,k,boss:!!boss,rare:false,theme:null,optS:s<4?s+1:0,optK:k<11?k+1:0,recommend:cat==='Tiêu bản'||cat==='Truy vết'?1:cat==='Thu hồi'?2:0});
  }
  if(offers.some(o=>o.npc===m.npc)){const free=LD_NPCS.filter(n=>!offers.some(o=>o.npc===n.id));if(free.length)m.npc=ldRand(free).id}
  offers.push(m);
 });
 ldOffers=offers;return offers;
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
 if(e.dead||!e.qAI||e.c80?.hold)return;
 if(e.stun>0||e.frozen>0){if(e.qState!=='idle')recover(e,.9);return}
 let d=dist(e,player),los=visible(e,player),a=e.qAI,col=V[e.qKind].tone;
 if(e.qState!=='idle'){
  e.qTime-=dt;
  if(e.qState==='leap'){
   const t=e.qTarget,moved=stepToward(e,t.x,t.y,dt,420);
   if(!e.qStrike&&dist(e,player)<45&&Q76Danger.open(e,player)){e.qStrike=true;if(affected(16)){F.snare=.8;toast('BỊ VỒ · LƯỚT ĐỂ THOÁT')}ring(e.x,e.y,col,45,.28);sound(100,.18,'triangle',.04)}
   if(e.qTime<=0||!moved||dist(e,t)<5)recover(e,2.3);
   return;
  }
  if(e.qTime>0)return;
  if(e.qState==='aim'){if(visible(e,e.qTarget))fire(e,e.qTarget);recover(e,2.8)}
  else if(e.qState==='crouch'){e.qState='leap';e.qTime=.55;burst(e.x,e.y,col,10)}
  else if(e.qState==='guard'){e.qState='slam';e.qTime=.45;e.qTarget={x:e.x,y:e.y}}
  else if(e.qState==='slam'){ring(e.x,e.y,col,102,.4);burst(e.x,e.y,col,16);if(d<103&&los&&Q76Danger.open(e,player))affected(23);sound(65,.23,'triangle',.06);recover(e,2.2);if(e.c80?.armour)e.c80.open=1.25}
  else if(e.qState==='cast'){if(F.fields.length<7&&clearAt(e.qTarget.x,e.qTarget.y,10)&&visible(e,e.qTarget))F.fields.push({...e.qTarget,left:3.1,pulse:.15,source:e});recover(e,3.6)}
  return;
 }
 if(d>365||!los){if(d>400)stepToward(e,e.baseX,e.baseY,dt,36,15);return}
 if(!e.c80?.armour)e.dir=IX*(player.x-e.x)+IY*(player.y-e.y)<0?-1:1;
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
 if(!e?.c80&&e?.qAI==='tank'&&e.qState==='guard'&&!e.frozen&&e.stun<=.13){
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
  if(z.left>0&&z.pulse<=0){z.pulse=.62;if(dist(z,p)<78&&p.z<34&&!p.dash&&!p.inv&&Q76Danger.open(z,p)){
   c.energy=Math.max(0,c.energy-7);burst(p.x,p.y,'#b6a3df',6);sound(240,.09,'triangle',.02);
  }}
 }
 F.fields=F.fields.filter(z=>z.left>0);
};
const oldMob=mob25;
mob25=function(e,t){
 if(!e.qAI)return oldMob(e,t);
 const v=V[e.qKind],z=e.c80?.wing?e.z:e.qAI==='jammer'?31+Math.sin(t*4+e.phase)*6:e.qState==='leap'?14+Math.sin(e.qTime*8)*7:0,q=pr(e.x,e.y,z);
 const size=globalThis.Q59Size,height=size?.height(e)??(e.qAI==='tank'?70:e.qAI==='pounce'?59:e.qAI==='sniper'?67:60);
 const squash=e.qState==='crouch'?.72:e.qState==='leap'?.9:1;
 shadow3(e.x,e.y,height*(e.qAI==='tank'?.42:.36));
 if(e.qState==='guard'&&!e.c80?.armour){light(q[0],q[1]-25,47,'#ead3a34f');ctx.strokeStyle='#e1c998';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q[0],q[1]-14,32,39,0,0,Math.PI*2);ctx.stroke()}
 ctx.save();if(e.hit>0)ctx.filter='brightness(1.6)';sprite(loaded(v.art)?v.art:'crawler',q[0],q[1]+Math.sin(t*6+e.phase),height*squash,-e.dir,size?.alpha(e,q,height)??1,e.qState==='crouch'?1.2:1);ctx.restore();
 if(e.frozen)light(q[0],q[1]-height*.48,height*.53,'#bfe9ff80');
 if(size){
  size.bar(e,q,height);
  if(e.marked>0)label(e.x,e.y,z+size.z(height,31),'⌖','#a7f6dc',12);
  if(e.qState!=='crouch'&&(dist(e,player)<245||e.marked>0))label(e.x,e.y,z+size.z(height),v.name,v.tone,10);
  return;
 }
 if(e.marked>0)label(e.x,e.y,z+height+23,'⌖','#a7f6dc',12);
 ctx.fillStyle='#251e25';ctx.fillRect(q[0]-24,q[1]-height-9,48,5);
 ctx.fillStyle='#d07f75';ctx.fillRect(q[0]-24,q[1]-height-9,48*clamp(e.hp/e.max,0,1),4);
 if(dist(e,player)<245||e.marked>0)label(e.x,e.y,z+height+15,v.name,v.tone,10);
};
function ellipseAt(x,y,r,col,fill=null){const q=pr(x,y,2);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q[0],q[1],r*IZOOM,r*ID*IZOOM,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}ctx.stroke()}
const oldDraw=draw;
draw=function(t){
 oldDraw(t);if(mode!=='play'||!player)return;
 for(const e of enemies){if(e.dead||!e.qAI||e.qState==='idle'||!inView(e.x,e.y,350))continue;
 const col=V[e.qKind].tone,target=e.qTarget;
 if((e.qState==='aim'||e.qState==='crouch')&&target){
  const pounce=e.qState==='crouch',k=1-e.qTime/(pounce?.66:.85),L=dist(e,target);
  const a=Math.atan2(target.y-e.y,target.x-e.x);
  Q76Danger.ray(e.x,e.y,a,L,col,k);
  Q76Danger.disc(target.x,target.y,pounce?45:22,col,k);
 }
 if(e.qState==='cast'&&target)Q76Danger.disc(target.x,target.y,78,col,1-e.qTime/.9);
 if(e.qState==='guard'||e.qState==='slam'){
  const left=e.qTime+(e.qState==='guard'?.45:0);
  Q76Danger.disc(e.x,e.y,103,col,1-left/1.4);
 }
 if(e.qState==='crouch'){const size=globalThis.Q59Size;label(e.x,e.y,size?.z(size.height(e))??90,'VỒ!',col,11)}
 }
 for(const f of F.fields){if(!inView(f.x,f.y,110))continue;ellipseAt(f.x,f.y,78,'#a998d4','#8d72b52a');ellipseAt(f.x,f.y,30+((t*33)%43),'#c3b0e36a');label(f.x,f.y,12,'NHIỄU EN','#c1aed7',10)}
 if(F.snare>0)label(player.x,player.y,91,'BỊ VỒ · K','#e0a18b',11);
};
globalThis.Q444Frontier={maps,kinds:newKinds,state:F,tickEnemy};
})();

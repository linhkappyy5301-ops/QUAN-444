/* QUẬN 444 · Alpha 9.9.8 · Đấu trường chiến thuật với đội thám hiểm BOT.
   Offline-first prototype. No account or server matchmaking is implied. */
(()=> {
 'use strict';
 const G=globalThis,D=document,by=id=>D.getElementById(id);
 const nav=by('nav57'),pve=by('life72Open'),prefs=by('prefs57');
 if(!nav||!pve||!prefs||by('arena998Open'))return;
 pve.textContent='PVE · SĂN QUÁI';
 pve.title='Vào chế độ săn quái PvE';
 const arenaBtn=D.createElement('button');
 arenaBtn.type='button';arenaBtn.id='arena998Open';
 arenaBtn.innerHTML='ĐẤU TRƯỜNG<small>Đấu nhà thám hiểm · BOT</small>';
 arenaBtn.title='Đấu đội nhà thám hiểm do máy điều khiển';
 nav.insertBefore(arenaBtn,prefs);
 const cssLink=[...D.querySelectorAll('link[rel=stylesheet]')].find(x=>x.href.includes('arena998.css'));
 if(!cssLink){const l=D.createElement('link');l.rel='stylesheet';l.href='arena998.css?v=998';D.head.append(l)}
 const names=['QUÁI! LÊ DUY','KHỨA DŨNG','PHƯƠNG LINH','THIỆN TORI','LÂM DI KHANG','DACOL'];
 const art=['human-idle.png','dung-new.png','linh-new.png','duo72/thien.idle.webp','duo72/khang.idle.webp','ghost/idle.webp'];
 const stats=[
  {hp:128,atk:31,range:72,rate:.82,speed:166,style:'rush',skill:'Đột kích',tone:'#a9f26b'},
  {hp:108,atk:18,range:190,rate:.42,speed:140,style:'flash',skill:'Chớp ảnh',tone:'#e2b36d'},
  {hp:104,atk:16,range:250,rate:.34,speed:154,style:'kite',skill:'Mưa tinh thể',tone:'#a8dcff'},
  {hp:98,atk:19,range:205,rate:.37,speed:174,style:'flank',skill:'Xuyên ảnh',tone:'#ffe17a'},
  {hp:108,atk:17,range:178,rate:.48,speed:142,style:'zone',skill:'Thiêu thân',tone:'#d6a1ff'},
  {hp:110,atk:19,range:175,rate:.43,speed:158,style:'bind',skill:'Siết bóng',tone:'#83e7d5'}
 ];
 const skins=[
  [['original','Nguyên bản','#b7f764',80],['hac-hoa','Hắc Hóa','#c74c42',0],['hip-hop','Hip Hop','#e8a34c',34],['qua-tai','Quá Tải','#ff7238',12],['anh-hung','Anh Hùng','#91c969',90],['ben-cang','Đêm Bến Cảng','#64caff',185],['thien-menh-anh-hung','Thiên Mệnh Anh Hùng','#ffdb80',38],['khong-ngay-tro-ve','Không Ngày Trở Về','#a1ff56',100],['bao-luc-va-nghe-thuat','Bạo Lực Và Nghệ Thuật','#b95842',8]],
  [['original','Nguyên bản','#e3b269',30],['dung-may','Máy','#73e6ff',185],['dung-hao','Há Cảo','#7ff6b1',95],['dung-long','Trung Hoa','#ff7947',8]],
  [['original','Nguyên bản','#addfff',190],['linh-bang','Băng','#9fe8ff',190],['linh-hoa','Hỏa','#ff7145',5],['linh-hoang','Hoàng','#e6b24d',36],['linh-loi','Lôi','#63ceff',210],['trang-non','Trăng Non','#e1c3ff',270]],
  [['original','Áo thầy giáo','#ffe570',42],['thien-dieu-xuan-ve','Thiên Điểu Xuân Về','#65ffda',160],['en-sieu-thanh','Én Siêu Thanh','#55eaff',190]],
  [['original','Áo choàng đen','#d49aff',270],['tiet-thanh-minh','Tiết Thanh Minh','#ff70ac',330]],
  [['original','Ghost Star','#8ce9d5',160],['ran-den','Rắn Đen','#151c25',220],['bong-ma','Bóng Ma','#b3a0ff',260]]
 ];
 const portrait=i=>{
  try{if(typeof G.portraitURL72==='function')return G.portraitURL72(i)}catch{}
  return 'assets/'+art[i];
 };
 const imageCache=art.map((_,i)=>{const im=new Image();im.decoding='async';im.src=portrait(i);return im});
 const random=(a)=>a[Math.floor(Math.random()*a.length)];
 const randomTeam=()=>{
  const ids=[0,1,2,3,4,5].sort(()=>Math.random()-.5).slice(0,3);
  return ids.map((id,slot)=>({id,slot,skin:random(skins[id]),style:random(['rush','kite','counter','flank']),name:names[id]}));
 };
 const currentSkin=id=>{
  let key='original';
  try{
   if(id===0)key=G.Q444Skins?.current||'original';
   if(id===1)key=G.Q444Skins?.currentDung||'original';
   if(id===2)key=G.Q444Skins?.currentLinh||'original';
   if(id===3||id===4)key=G.Q444Skins?.currentGuest?.(id)||'original';
   if(id===5)key=G.Q444Skins?.currentDacol||'original';
  }catch{}
  return skins[id].find(x=>x[0]===key)||skins[id][0];
 };
 const saveKey='q444-arena998-v1';
 const readStats=()=>{try{const x=JSON.parse(G.Q98Save?.local?.getItem(saveKey)||localStorage.getItem(saveKey)||'{}');return {played:Math.max(0,x.played|0),wins:Math.max(0,x.wins|0),losses:Math.max(0,x.losses|0)}}catch{return {played:0,wins:0,losses:0}}};
 let record=readStats();
 const saveStats=()=>{try{const v=JSON.stringify(record);if(G.Q98Save?.local)G.Q98Save.local.setItem(saveKey,v);else localStorage.setItem(saveKey,v)}catch{}};
 const dlg=D.createElement('dialog');dlg.id='arena998';dlg.className='arena998';
 D.body.append(dlg);
 let view='pick',team=[0,2,3],seat=0,enemy=[],units=[],active=0,raf=0,last=0,timeLeft=100,paused=false,finished=false,keys=new Set(),pointerKeys=new Set(),matchResult=null,notice='';
 let canvas=null,ctx=null,buttons=null,matchId=0,toastUntil=0;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const skinText=s=>s?.[1]||'Nguyên bản';
 function chooseDefault(){
  const main=Number.isInteger(G.Q75?.main)?G.Q75.main:0;
  const prefs=[main,2,3].filter((v,i,a)=>a.indexOf(v)===i);
  team=[...prefs,...[0,1,2,3,4,5].filter(i=>!prefs.includes(i))].slice(0,3);seat=0;
 }
 function teamScreen(){
  view='pick';finished=false;
  const slots=team.map((id,i)=>'<button class="a998slot '+(seat===i?'selected':'')+'" data-seat="'+i+'"><small>VỊ TRÍ '+(i+1)+'</small><b>'+esc(names[id])+'</b><span>'+esc(skinText(currentSkin(id)))+'</span></button>').join('');
  const cards=names.map((n,i)=>{
   const s=currentSkin(i);
   return '<button class="a998hero '+(team.includes(i)?'picked':'')+'" data-hero="'+i+'" style="--hero:'+stats[i].tone+'"><img src="'+esc(portrait(i))+'" alt=""><span><b>'+esc(n)+'</b><small>'+esc(stats[i].skill)+' · '+esc(skinText(s))+'</small></span><i>'+(team.includes(i)?'✓':'＋')+'</i></button>';
  }).join('');
  dlg.innerHTML='<div class="a998wrap"><header class="a998head"><div><small>QUẬN 444 / CHẾ ĐỘ MỚI</small><h2>ĐẤU TRƯỜNG</h2><p>3 đấu 3 · Tự động tấn công · Điều khiển né, lướt và tung chiêu</p></div><button class="a998close" data-act="close" aria-label="Đóng">×</button></header>'+
   '<div class="a998tabs"><b class="on">ĐẤU BOT · ĐANG MỞ</b><span>PvP TRỰC TUYẾN · SẮP RA MẮT</span></div>'+
   '<section class="a998pick"><div><h3>ĐỘI CỦA BẠN</h3><p>Đấu trường cho mượn đủ 6 nhà thám hiểm. Không tiêu hao tài nguyên PvE.</p><div class="a998slots">'+slots+'</div></div><div><h3>CHỌN NHÀ THÁM HIỂM</h3><div class="a998roster">'+cards+'</div></div></section>'+
   '<footer class="a998foot"><div class="a998record">Đã đấu <b>'+record.played+'</b> · Thắng <b>'+record.wins+'</b> · Thua <b>'+record.losses+'</b></div><div><button class="a998ghost" data-act="random-team">Đội ngẫu nhiên</button><button class="a998primary" data-act="start">TÌM ĐỐI THỦ BOT →</button></div></footer>'+
   '<p class="a998fine">Đối thủ sẽ được bốc ngẫu nhiên mỗi trận: đội trưởng, hai hỗ trợ, trang phục và lối đánh. Kết nối PvP giữa hai máy chưa bật vì game chưa có máy chủ ghép trận.</p></div>';
 }
 const addUnit=(id,side,slot,skin,style)=>{
  const s=stats[id],isPlayer=side==='blue',x=isPlayer?205:755,y=170+slot*100;
  return {id,side,slot,skin:skin||currentSkin(id),style:style||s.style,x,y,spawnX:x,spawnY:y,hp:s.hp,maxhp:s.hp,energy:0,atk:s.atk,range:s.range,rate:s.rate,speed:s.speed,tone:s.tone,
   attackCd:.25+slot*.12,skillCd:2+slot*.7,dashCd:0,assistCd:5+slot,stun:0,slow:0,shield:0,inv:0,alive:true,lives:1,respawn:0,face:isPlayer?1:-1,flash:0,mark:0,move:0,role:slot===0?'Đội trưởng':'Hỗ trợ '+slot,ko:0,angle:0};
 };
 function beginMatch(){
  enemy=randomTeam();
  units=[];
  team.forEach((id,i)=>units.push(addUnit(id,'blue',i,currentSkin(id))));
  enemy.forEach((e,i)=>units.push(addUnit(e.id,'red',i,e.skin,e.style)));
  active=0;timeLeft=100;paused=false;finished=false;matchResult=null;matchId++;
  view='fight';
  dlg.innerHTML='<div class="a998battle"><header class="a998battlehead"><div><small>ĐỘI CỦA BẠN</small><b id="a998blue"></b></div><div class="a998timer" id="a998timer">100</div><div class="a998right"><small>ĐỐI THỦ BOT · ĐỘI NGẪU NHIÊN</small><b id="a998red"></b></div></header>'+
   '<div class="a998stage"><canvas id="a998canvas" width="960" height="540" aria-label="Sàn đấu trường"></canvas><div class="a998callout" id="a998callout">Tấn công tự động · Né và tung chiêu đúng lúc</div></div>'+
   '<div class="a998battlefoot"><div class="a998teamline" id="a998teamline"></div><div class="a998controls"><div class="a998pad"><button data-dir="up">▲</button><div><button data-dir="left">◀</button><button data-dir="down">▼</button><button data-dir="right">▶</button></div></div><div class="a998actions"><button data-act="switch">ĐỔI NGƯỜI <small>Tab</small></button><button data-act="dash">LƯỚT <small>Space</small></button><button data-act="skill">KỸ NĂNG <small>E</small></button><button data-act="assist">GỌI HỖ TRỢ <small>R</small></button><button data-act="pause">TẠM DỪNG</button></div></div><p class="a998hint">WASD / phím mũi tên để di chuyển · Đánh tự động khi đủ tầm · Space lướt né · E dùng chiêu · R gọi hai hỗ trợ · Tab đổi người</p></div></div>';
  canvas=by('a998canvas');ctx=canvas.getContext('2d');buttons=dlg.querySelector('.a998actions');
  const teamNames=team.map(i=>names[i].replace('QUÁI! ','')).join(' · ');
  const enemyNames=enemy.map(e=>names[e.id].replace('QUÁI! ','')).join(' · ');
  by('a998blue').textContent=teamNames;by('a998red').textContent=enemyNames;
  paintTeamLine();wireBattleControls();last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);
 }
 function paintTeamLine(){
  const line=by('a998teamline');if(!line)return;
  line.innerHTML=units.map((u,i)=>'<div class="a998unit '+(u.side==='blue'?'blue':'red')+(u.alive?'':' down')+(u.side==='blue'&&i===active?' active':'')+'"><b>'+esc(names[u.id].replace('QUÁI! ',''))+'</b><small>'+esc(skinText(u.skin))+'</small><i><span style="width:'+Math.max(0,u.hp/u.maxhp*100)+'%"></span></i></div>').join('');
 }
 function nearest(u){
  const list=units.filter(x=>x.side!==u.side&&x.alive&&x.hp>0);
  return list.sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0]||null;
 }
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 function move(u,dx,dy,dt){
  const mag=Math.hypot(dx,dy);if(!mag)return;
  dx/=mag;dy/=mag;
  const sp=u.speed*(u.slow>0?.56:1);
  u.x=Math.max(72,Math.min(888,u.x+dx*sp*dt));u.y=Math.max(92,Math.min(466,u.y+dy*sp*dt));
  u.face=dx<-.1?-1:dx>.1?1:u.face;u.move=1;
 }
 function hit(target,amount,stun=0){
  if(!target?.alive||target.inv>0)return;
  const damage=Math.max(1,amount-target.shield*.12);
  target.hp=Math.max(0,target.hp-damage);target.flash=.16;target.energy=Math.min(100,target.energy+4);
  if(stun)target.stun=Math.max(target.stun,stun);
  if(target.hp<=0){
   target.alive=false;target.lives--;target.ko++;target.respawn=target.lives>0?3.2:0;
   const killer=units.find(u=>u.side!==target.side&&u.alive&&dist(u,target)<150);
   if(killer)killer.energy=Math.min(100,killer.energy+18);
   if(target.side==='blue'&&units.indexOf(target)===active){const next=units.findIndex(u=>u.side==='blue'&&u.alive);if(next>=0)active=next}
  }
 }
 function dash(u,dx,dy){
  if(u.dashCd>0||!u.alive)return false;
  if(!dx&&!dy){const t=nearest(u);if(t){dx=t.x-u.x;dy=t.y-u.y}else dx=u.side==='blue'?1:-1}
  const m=Math.hypot(dx,dy)||1;u.x=Math.max(72,Math.min(888,u.x+dx/m*116));u.y=Math.max(92,Math.min(466,u.y+dy/m*116));
  u.inv=.38;u.dashCd=4.3;u.flash=.18;return true;
 }
 function skill(u,manual){
  if(!u.alive||u.skillCd>0)return false;
  const t=nearest(u),s=stats[u.id];if(!t)return false;
  if(u.id===0){
   if(dist(u,t)>150){dash(u,t.x-u.x,t.y-u.y);return false}
   hit(t,42,0.42);for(const q of units)if(q.side!==u.side&&q!==t&&q.alive&&dist(q,t)<70)hit(q,18,.15);
  }else if(u.id===1){
   for(const q of units)if(q.side!==u.side&&q.alive&&dist(q,t)<132)hit(q,24,.78);
  }else if(u.id===2){
   hit(t,31,.08);u.shield=Math.min(25,u.shield+10);
  }else if(u.id===3){
   dash(u,t.x-u.x,t.y-u.y);hit(t,29,.32);t.mark=3;
  }else if(u.id===4){
   for(const q of units)if(q.side!==u.side&&q.alive&&dist(q,t)<118){hit(q,23,.16);q.slow=2.4}
  }else{
   hit(t,22,.55);t.mark=3;u.energy=Math.min(100,u.energy+8);
  }
  u.skillCd=u.id===2?6.6:7.5;u.energy=Math.min(100,u.energy+12);u.flash=.24;
  if(manual)toast(names[u.id]+' · '+s.skill);
  return true;
 }
 function supportPulse(u){
  if(!u.alive||u.assistCd>0)return;
  const allies=units.filter(x=>x.side===u.side&&x.alive),foes=units.filter(x=>x.side!==u.side&&x.alive);
  if(u.id===2){
   const hurt=allies.slice().sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp)[0];
   if(hurt&&hurt.hp<hurt.maxhp-8){hurt.hp=Math.min(hurt.maxhp,hurt.hp+13);hurt.shield=Math.min(22,hurt.shield+6)}
  }else if(u.id===1){
   const t=foes.find(x=>dist(x,u)<140)||foes[0];if(t)hit(t,12,.38);
  }else if(u.id===4){
   const t=foes[0];if(t){for(const q of foes)if(dist(q,t)<95){hit(q,13,.12);q.slow=1.6}}
  }else if(u.id===3){
   const t=foes[0];if(t){hit(t,15,.24);t.mark=2}
  }else if(u.id===5){
   const t=foes[0];if(t){hit(t,14,.5);t.mark=2}
  }else{
   u.shield=Math.min(25,u.shield+8);u.atk=stats[u.id].atk*1.16;
  }
  u.assistCd=9+Math.random()*3;
 }
 function playerControl(u,dt){
  let dx=(keys.has('ArrowRight')||keys.has('KeyD')?1:0)-(keys.has('ArrowLeft')||keys.has('KeyA')?1:0);
  let dy=(keys.has('ArrowDown')||keys.has('KeyS')?1:0)-(keys.has('ArrowUp')||keys.has('KeyW')?1:0);
  if(dx||dy)move(u,dx,dy,dt);
 }
 function botControl(u,dt){
  const t=nearest(u);if(!t)return;
  const d=dist(u,t),pref=u.range*(u.id===0?.72:.76);
  let dx=0,dy=0;
  if(u.style==='rush'||u.id===0){
   if(d>pref*.82){dx=t.x-u.x;dy=t.y-u.y}else{dx=(t.x-u.x)*.08;dy=(t.y-u.y)*.08}
  }else if(u.style==='kite'){
   if(d>pref+22){dx=t.x-u.x;dy=t.y-u.y}
   else if(d<pref*.62){dx=u.x-t.x;dy=u.y-t.y}
   else{const sign=Math.sin((u.slot+1)*2.1+u.x*.01)>0?1:-1;dx=(t.y-u.y)*.2*sign;dy=(u.x-t.x)*.2*sign}
  }else if(u.style==='counter'){
   if(d>pref+8){dx=t.x-u.x;dy=t.y-u.y}
   else{const sign=Math.sin((u.slot+2)*1.7+u.y*.02)>0?1:-1;dx=(t.y-u.y)*.28*sign;dy=(u.x-t.x)*.28*sign}
  }else{
   const side=u.side==='red'?-1:1;
   if(d>pref*.72){dx=t.x-u.x+(t.y-u.y)*.22*side;dy=t.y-u.y-(t.x-u.x)*.22*side}
   else{dx=(t.y-u.y)*.35*side;dy=(u.x-t.x)*.35*side}
  }
  if(Math.abs(dx)+Math.abs(dy)>.01)move(u,dx,dy,dt);
  if(u.dashCd<=0&&d<100&&Math.random()<dt*.8)dash(u,t.x-u.x,t.y-u.y);
  if(u.skillCd<=0&&(d<u.range*1.25||u.id===2||u.id===4)&&Math.random()<dt*1.7)skill(u,false);
 }
 function attack(u){
  if(!u.alive||u.attackCd>0)return;
  const t=nearest(u);if(!t)return;
  const d=dist(u,t);if(d>u.range)return;
  let mult=1;
  if(u.id===0&&d<62)mult=1.22;
  if(u.id===2&&d>170)mult=.92;
  hit(t,u.atk*mult*(t.mark>0?1.08:1),u.id===1?.08:0);
  u.attackCd=u.rate;u.energy=Math.min(100,u.energy+11);u.flash=.11;
  if(t.mark>0)t.mark=Math.max(0,t.mark-.5);
 }
 function update(dt){
  timeLeft=Math.max(0,timeLeft-dt);
  for(const u of units){
   if(!u.alive){
    if(u.lives>0&&(u.respawn-=dt)<=0){u.alive=true;u.hp=u.maxhp*.56;u.x=u.spawnX+(u.side==='blue'?1:-1)*Math.random()*24;u.y=u.spawnY+(Math.random()-.5)*30;u.inv=1.05;u.energy=25}
    continue;
   }
   u.attackCd=Math.max(0,u.attackCd-dt);u.skillCd=Math.max(0,u.skillCd-dt);u.dashCd=Math.max(0,u.dashCd-dt);u.assistCd=Math.max(0,u.assistCd-dt);
   u.stun=Math.max(0,u.stun-dt);u.slow=Math.max(0,u.slow-dt);u.inv=Math.max(0,u.inv-dt);u.flash=Math.max(0,u.flash-dt);u.mark=Math.max(0,u.mark-dt);u.move=0;
   if(u.stun<=0){
    if(u.side==='blue'&&units.indexOf(u)===active)playerControl(u,dt);
    else botControl(u,dt);
    if(u.slot!==0||u.side==='red')supportPulse(u);
    attack(u);
    if(u.side==='red'&&u.skillCd<=0)skill(u,false);
   }
  }
  const blue=units.filter(u=>u.side==='blue'),red=units.filter(u=>u.side==='red');
  if(red.every(u=>!u.alive&&u.lives<=0))endMatch('win');
  else if(blue.every(u=>!u.alive&&u.lives<=0))endMatch('loss');
  else if(timeLeft<=0){
   const score=list=>list.reduce((n,u)=>n+u.hp+(u.alive?25:0)+u.lives*20,0);
   endMatch(score(blue)>=score(red)?'win':'loss');
  }
  if(Math.floor(timeLeft*4)!==Math.floor((timeLeft+dt)*4))paintTeamLine();
 }
 function roundRect(c,x,y,w,h,r,fill,stroke){
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.stroke()}
 }
 function drawUnit(u){
  const x=u.x,y=u.y,im=imageCache[u.id],s=u.skin;
  ctx.save();ctx.globalAlpha=u.alive?1:.22;
  ctx.fillStyle=s[2]+'44';ctx.beginPath();ctx.ellipse(x,y+8,34,12,0,0,Math.PI*2);ctx.fill();
  if(im?.complete&&im.naturalWidth){
   ctx.filter='hue-rotate('+s[3]+'deg) saturate(1.18)';
   const h=72,w=52;ctx.drawImage(im,x-w/2,y-h+10,w,h);
   ctx.filter='none';
  }else{ctx.fillStyle=s[2];ctx.fillRect(x-15,y-42,30,42)}
  ctx.globalAlpha=1;
  ctx.strokeStyle=u.side==='blue'?'#86d9ff':'#ff9b86';ctx.lineWidth=u.side==='blue'&&units.indexOf(u)===active?4:2;
  ctx.beginPath();ctx.arc(x,y-18,32,0,Math.PI*2);ctx.stroke();
  roundRect(ctx,x-30,y-62,60,5,2,'#1a2024');roundRect(ctx,x-30,y-62,60*Math.max(0,u.hp/u.maxhp),5,2,u.side==='blue'?'#8be5ff':'#ff977f');
  ctx.fillStyle='#f4ead8';ctx.font='bold 12px system-ui';ctx.textAlign='center';ctx.fillText(names[u.id].replace('QUÁI! ',''),x,y-70);
  ctx.font='10px system-ui';ctx.fillStyle=s[2];ctx.fillText(s[1],x,y+29);
  if(u.inv>0){ctx.strokeStyle='#eaffff';ctx.globalAlpha=.5;ctx.beginPath();ctx.arc(x,y-18,39,0,Math.PI*2);ctx.stroke()}
  if(u.shield>0){ctx.strokeStyle='#8be5ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y-18,43,Math.PI,Math.PI*2);ctx.stroke()}
  if(u.stun>0){ctx.fillStyle='#fff2a6';ctx.fillText('✦',x,y-90)}
  ctx.restore();
 }
 function draw(){
  if(!ctx||view!=='fight')return;
  const g=ctx.createLinearGradient(0,0,0,540);g.addColorStop(0,'#111c27');g.addColorStop(1,'#080d12');ctx.fillStyle=g;ctx.fillRect(0,0,960,540);
  ctx.strokeStyle='#c8e4f00e';ctx.lineWidth=1;
  for(let x=30;x<960;x+=45){ctx.beginPath();ctx.moveTo(x,60);ctx.lineTo(x,500);ctx.stroke()}
  for(let y=65;y<510;y+=45){ctx.beginPath();ctx.moveTo(20,y);ctx.lineTo(940,y);ctx.stroke()}
  ctx.strokeStyle='#8ecad72a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(480,285,310,185,0,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle='#8ecad70d';ctx.lineWidth=18;ctx.beginPath();ctx.ellipse(480,285,310,185,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#b4d6df0b';ctx.beginPath();ctx.arc(480,285,75,0,Math.PI*2);ctx.fill();
  units.slice().sort((a,b)=>a.y-b.y).forEach(drawUnit);
  if(!paused&&timeLeft<12){ctx.fillStyle='#ffb7a0';ctx.font='bold 22px system-ui';ctx.textAlign='center';ctx.fillText('KẾT THÚC TRONG '+Math.ceil(timeLeft),480,40)}
  if(paused){ctx.fillStyle='#05090bc9';ctx.fillRect(0,0,960,540);ctx.fillStyle='#fff1d5';ctx.font='bold 38px system-ui';ctx.textAlign='center';ctx.fillText('TẠM DỪNG',480,250)}
 }
 function loop(ms){
  if(view!=='fight'||finished)return;
  raf=requestAnimationFrame(loop);
  if(!last)last=ms;const dt=Math.min(.04,(ms-last)/1000);last=ms;
  if(!paused){update(dt);if(view!=='fight')return}
  draw();
  const timer=by('a998timer');if(timer)timer.textContent=String(Math.ceil(timeLeft));
 }
 function toast(t){const n=by('a998callout');if(n){n.textContent=t;n.classList.add('show');clearTimeout(toastUntil);toastUntil=setTimeout(()=>n.classList.remove('show'),1400)}}
 function endMatch(result){
  if(finished)return;finished=true;matchResult=result;view='result';cancelAnimationFrame(raf);
  record.played++;if(result==='win')record.wins++;else record.losses++;saveStats();
  const blue=units.filter(u=>u.side==='blue'),red=units.filter(u=>u.side==='red');
  const summary=list=>list.map(u=>'<li><b>'+esc(names[u.id])+'</b><span>'+esc(skinText(u.skin))+'</span><small>'+u.ko+' lần bị hạ</small></li>').join('');
  dlg.innerHTML='<div class="a998result"><small>ĐẤU TRƯỜNG · KẾT QUẢ</small><h2>'+(result==='win'?'CHIẾN THẮNG':'THẤT BẠI')+'</h2><p>'+(result==='win'?'Đội của bạn đã đọc được nhịp đánh và kiểm soát khoảng cách.':'Đội BOT đã chiếm lợi thế. Hãy đổi đội hình hoặc canh lướt trước chiêu.')+'</p><div class="a998results"><section><h3>ĐỘI CỦA BẠN</h3><ul>'+summary(blue)+'</ul></section><section><h3>ĐỘI BOT · BỐC THĂM MỚI</h3><ul>'+summary(red)+'</ul></section></div><footer><button class="a998ghost" data-act="pick">ĐỔI ĐỘI</button><button class="a998primary" data-act="rematch">ĐẤU LẠI · ĐỐI THỦ MỚI</button><button class="a998ghost" data-act="close">VỀ MENU</button></footer></div>';
 }
 function action(act){
  if(act==='close'){cancelAnimationFrame(raf);dlg.close();return}
  if(act==='pick'){cancelAnimationFrame(raf);teamScreen();return}
  if(act==='random-team'){team=[...new Set([random([0,1,2,3,4,5]),random([0,1,2,3,4,5]),random([0,1,2,3,4,5])])];while(team.length<3){const n=random([0,1,2,3,4,5]);if(!team.includes(n))team.push(n)}teamScreen();return}
  if(act==='start'||act==='rematch'){beginMatch();return}
  if(act==='pause'){paused=!paused;toast(paused?'Đã tạm dừng':'Tiếp tục trận đấu');return}
  if(act==='switch'){switchLead();return}
  if(act==='dash'){const u=units[active];if(u)dash(u,0,0);return}
  if(act==='skill'){const u=units[active];if(u)skill(u,true);return}
  if(act==='assist'){
   const support=units.filter(u=>u.side==='blue'&&u.slot!==0&&u.alive);
   support.forEach(u=>{u.assistCd=0;supportPulse(u)});
   toast('Hai hỗ trợ đã vào nhịp!');
  }
 }
 function switchLead(){
  const blue=units.map((u,i)=>({u,i})).filter(x=>x.u.side==='blue'&&x.u.alive);
  if(!blue.length)return;
  const at=blue.findIndex(x=>x.i===active),next=blue[(at+1)%blue.length];active=next.i;paintTeamLine();toast('Điều khiển '+names[next.u.id]);
 }
 function wireBattleControls(){
  dlg.querySelectorAll('[data-dir]').forEach(b=>{
   const code={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight'}[b.dataset.dir];
   const down=e=>{e.preventDefault();keys.add(code);b.classList.add('pressed')};
   const up=e=>{e.preventDefault();keys.delete(code);b.classList.remove('pressed')};
   b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up);
  });
 }
 function keydown(e){
  if(!dlg.open||view!=='fight')return;
  if(['INPUT','TEXTAREA'].includes(e.target?.tagName))return;
  const key=e.code;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD','Space','KeyE','KeyR','Tab','Escape'].includes(key))e.preventDefault();
  e.stopImmediatePropagation();
  if(key==='Escape'){action('pause');return}
  if(key==='Tab'){action('switch');return}
  if(key==='Space'&&!e.repeat){action('dash');return}
  if(key==='KeyE'&&!e.repeat){action('skill');return}
  if(key==='KeyR'&&!e.repeat){action('assist');return}
  keys.add(key);
 }
 function keyup(e){if(dlg.open&&view==='fight')e.stopImmediatePropagation();keys.delete(e.code)}
 dlg.addEventListener('click',e=>{
  const b=e.target.closest?.('button');if(!b)return;
  if(b.dataset.act){action(b.dataset.act);return}
  if(b.dataset.seat!=null){seat=Number(b.dataset.seat);teamScreen();return}
  if(b.dataset.hero!=null){
   const id=Number(b.dataset.hero);if(!Number.isInteger(id)||id<0||id>5)return;
   const old=team.indexOf(id);if(old>=0){if(old===seat){seat=(seat+1)%3}else{const t=team[seat];team[seat]=team[old];team[old]=t}}
   else team[seat]=id;
   seat=(seat+1)%3;teamScreen();
  }
 });
 D.addEventListener('keydown',keydown,true);D.addEventListener('keyup',keyup,true);
 dlg.addEventListener('close',()=>{cancelAnimationFrame(raf);keys.clear();view='pick';paused=false});
 arenaBtn.addEventListener('click',()=>{
  if(G.Q444StreetHub?.active||G.Q59Tap?.active)return;
  chooseDefault();teamScreen();if(!dlg.open)dlg.showModal();
 });
 G.QArena998=Object.freeze({version:'9.9.8',randomTeam,skinPools:skins,get record(){return {...record}},get active(){return dlg.open&&view==='fight'}});
})();
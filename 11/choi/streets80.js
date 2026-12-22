// QUẬN 444 • Nếp phố. The contract still owns every wave, objective and reward.
(()=>{
 'use strict';
 const G=globalThis;
 // Primary landmark, field action, optional service. All are existing meshes.
 // Authored side roads keep their own lots, including the two island layouts.
 const lots={
  hem:['radio','dash'],san:['chungcu','echo','com'],xe:['repair','dash'],
  kenh:['tower','vent','radio'],doc:['tower','lookout'],
  ong:['cabinet','vent'],bom:['pump','vent'],loc:['tank','frost'],nap:['cabinet','arc'],
  cho:['hall','aid','com'],bat:['stall','aid','com'],ca:['stall','frost'],
  kho:['hall','echo','radio'],lo:['stall','dash'],
  ray:['container','arc'],cont:['container','dash','repair'],lanh:['warehouse','frost'],
  can:['power','arc','repair'],cau:['warehouse','lookout'],
  'sg_hem-khoi-444':['com-tam','dash'],'sg_bai-xe-vo-chu':['sua-xe','arc']
 };
 const actions={
  dash:['LƯỚT','Lướt qua mũi tên để hồi lượt lướt và 18 năng lượng.','#93f8c9',6],
  echo:['QUÉT XA','Quét trên dấu sóng để lộ quái xa trong tầm nhìn.','#bdaaff',7],
  aid:['CỨU HỘ','Vào dấu cộng để lấy khiên và ngắt cú cắn gần sạp.','#a7f3a2',12],
  lookout:['ĐÀI CAO','Quét ở đài để kéo quái bay xuống và đánh dấu bầy.','#9cdaff',7],
  vent:['CHẮN ĐẠN','Đứng trên cửa xả để chặn một viên đạn và hồi sức.','#76f2e9',3],
  frost:['HƠI LẠNH','Đạp van rồi dụ quái vào vòng hơi lạnh để đóng băng.','#94e8ff',9],
  arc:['CẦU DAO','Đạp cầu dao rồi rời vòng điện. Dụ quái vào để gây choáng.','#ffd175',9]
 };
 const width=44,wind=1.4,blast=100;
 const ordinary=s=>!!(s&&s===Q4.spec&&ldAccepted&&!ldRewarded&&ldContract&&!ldContract.boss&&
   !q4StoryRoute(ldContract)&&!s.practice&&!s.boss&&!s.special&&!s.dem&&!s.relay&&s.song==null&&
   !G.Q59Tap?.active&&!G.Q76Beat?.training&&!G.Q80Training?.active&&!G.Q444StreetHub?.active);
 const canSee=(a,b)=>Q76Danger.open(a,b);
 let room=null;
 function current(){
  return room&&room.spec===Q4.spec&&room.contract===ldContract&&ordinary(Q4.spec)?room:null;
 }
 // A flood cell is on the walkable component. Check it against the actual
 // tap path as well, since the navigation and placement grids differ.
 function access(p){
  const path=u4FindPath(START,p);
  if(!path)return false;
  const last=path[path.length-1]||START;
  return dist(p,last)<26&&u4LineClear(last,p);
 }
 function location(b,doors){
  const x=b.x+b.w/2,y=b.y+b.d+112;
  const cx0=START.x+(EXIT.x-START.x)*.36,cy0=(START.y+EXIT.y)/2;
  let nearest,score=Infinity;
  for(const [cx,cy] of Q4.cells){
   const cost=(cx-x)**2+(cy-y)**2+.45*((cx-cx0)**2+(cy-cy0)**2);
   if(cost>=score||!clearAt(cx,cy,width+4))continue;
   const p={x:cx,y:cy};
   if(dist(p,START)<145||dist(p,EXIT)<144||doors.some(d=>dist(p,d)<79))continue;
   nearest=p;score=cost;
  }
  return nearest&&access(nearest)?nearest:null;
 }
 const layout=q4Layout;
 q4Layout=function(s){
  room=null;
  const site=G.Q81Atlas?.maps[s.theme];
  const rule=ordinary(s)&&(site?[site.kinds[0],site.action,site.kinds[1]]:lots[s.theme]);
  if(!rule)return layout.apply(this,arguments);
  const [kind,id,service]=rule;
  if(!site&&!s.sg&&!s.route786?.map){
   const used=new Set(Q4.plan.slice(0,s.i).flatMap(prev=>prev.kinds));
   const reserved=Q4.plan.slice(s.i+1).map(next=>lots[next.theme]?.[0]);
   const keep=k=>k!==kind&&!used.has(k)&&!reserved.includes(k);
   const other=service&&keep(service)?service:s.kinds.find(keep);
   s.kinds=other?[kind,other]:[kind];
  }
  // All solids are placed by the native layout pass. Retry only random
  // layouts when tap access to a door or the exit fails.
  const attempts=s.sg||s.route786?.map?1:3;
  let result;
  for(let i=0;i<attempts;i++){
   result=layout.apply(this,arguments);
   if(!result||!buildings.length||!Q4.cells?.length)return result;
   const b=buildings.find(o=>(o.sgId||o.kind)===kind)||buildings.find(o=>o.solid!==false);
   if(!b)return result;
   const doors=buildings.filter(o=>o.shop).map(o=>{const [x,y]=q4Front(o);return {x,y}});
   if(!access(EXIT)||!doors.every(access))continue;
   const point=location(b,doors);
   if(!point)continue;
   const [label,tip,color,cooldown]=actions[id];
   room={spec:s,contract:ldContract,id,name:Q4_THEMES[s.theme].name,point,label,tip,color,cooldown,
     wait:0,armed:0,hot:false,inside:false};
   break;
  }
  return result;
 };
 // Keep pickups, wave spawns and doorways legible. Reuse native collision,
 // entrance distance, and fallback logic for every call.
 const chooseSpot=q4Spot;
 q4Spot=function(minP=0,avoid=[]){
  const r=current();
  if(!r)return chooseSpot.apply(this,arguments);
  const keep=avoid.concat(r.point);
  // On the narrow island lots, the 22-unit tap grid sometimes snaps a
  // 20-unit flood point to the wrong side of a prop. Retry within the same
  // placement budget and keep the original flood-safe point as a fallback.
  const first=chooseSpot.call(this,minP,keep);
  if(access(first))return first;
  for(let i=0;i<8;i++){
   const p=chooseSpot.call(this,minP,keep);
   if(access(p))return p;
  }
  return first;
 };
 const nearby=ldNearby;
 ldNearby=function(){
  const target=nearby.apply(this,arguments);
  return target&&target!==ldRival&&current()&&!canSee(player,target)?null:target;
 };

 const close=(r,p,range)=>dist(r.point,p)<=range&&canSee(r.point,p);
 const standing=r=>!!G.Q80.contributor(r.point,width,canSee,true);
 const alive=e=>!e.dead&&e.hp>0&&!e.lwSpawn&&(!e.hide||e.c80?.buried)&&e.dem==null&&!e.meteor64;
 const flight=e=>e.type==='fly'||e.type==='bat';
 const activeRoom=()=>mode==='play'&&!document.hidden&&player&&party[active]?.hp>0&&
  !U4.expanded&&!Q4.clear&&!G.Q64Meteor?.active&&G.Q61.fighting();
 function reward(r,text,radius){
  r.wait=r.cooldown;
  ring(r.point.x,r.point.y,r.color,radius,.42);
  sound(r.id==='arc'?180:665,.14,'triangle',.025);
  if(text)G.Q4J.num(r.point.x,r.point.y,52,text,r.color,true);
 }
 function interrupt(e,t){
  e.stun=Math.max(e.stun||0,t);
  e.marked=Math.max(e.marked||0,3);
 }
 // Let normal scans, evidence, archive and album input resolve first.
 const baseScan=scan;
 scan=function(){
  const r=current(),ready=r&&!r.wait&&(r.id==='echo'||r.id==='lookout')&&
    scanCD<=0&&activeRoom()&&standing(r);
  const out=baseScan.apply(this,arguments);
  if(!ready||r!==current()||mode!=='play'||!(scanCD>0))return out;
  const high=r.id==='lookout',radius=high?390:310;
  let count=0;
  for(const e of enemies){
   if(!alive(e)||e.hide&&high||!close(r,e,radius)||!canSee(player,e))continue;
   if(!high||flight(e))interrupt(e,high?1.6:.8);
   e.marked=Math.max(e.marked||0,6);count++;
  }
  if(count){
   if(!targets(player,160).length)toast('QUÉT XA · ĐÁNH DẤU ×'+count);
   G.Q75?.scanned();
   reward(r,'ĐÁNH DẤU ×'+count,radius);
  }
  return out;
 };
 // A competing cast always wins. Once a warning is downgraded to a safe
 // pulse it cannot turn dangerous again, even if the encounter disappears.
 function competing(){
  return G.Q81AI?.busy()||G.Q81Weather?.warning()||G.Q80Director?.busy()||G.Q67Threat?.active||Q4.spawns.length||
   ['hazard','mutation'].includes(ldContract.evt)||
   G.Q4B.fx.some(f=>!f.done&&(f.dmg||f.go))||
   projectiles.some(q=>q.enemy&&q.life>0)||
   enemies.some(e=>!e.dead&&(e.bite64||e.qWarn||e.cast||e.st==='aim'||e.st==='warn'||
     e.st==='crouch'||e.qAI&&e.qState!=='idle'||['wind','counter','burrow','reveal'].includes(e.c80?.phase)));
 }
 function plate(r,dt,inside){
  if(!r.armed){
   if(!inside||r.inside||!enemies.some(alive))return;
   r.armed=wind;
   r.hot=r.id==='arc'&&LD_RANKS.indexOf(ldContract.rank)>=2&&!ldHas('hazard')&&!competing();
   sound(r.hot?295:510,.12,'triangle',.024);
   if(r.hot)G.Q80?.notice('Rời vòng điện hoặc lướt để giữ năng lượng',1.35);
   return;
  }
  if(r.hot&&competing())r.hot=false;
  r.armed=Math.max(0,r.armed-dt);
  if(r.armed)return;
  for(const e of enemies){
   if(!alive(e)||!close(r,e,blast)||flight(e)&&(e.z??56)>28)continue;
   if(r.id==='frost')e.frozen=Math.max(e.frozen||0,1.6);
   interrupt(e,1.25);
  }
  let text='';
  if(r.hot&&player.z<28&&!player.dash&&!player.inv&&close(r,player,blast)&&!ldHas('hazard')){
   const h=party[active],loss=Math.min(12,Math.max(0,Math.floor(h.energy)-18));
   h.energy-=loss;
   if(loss)text='−'+loss+' EN';
  }
  r.hot=false;
  reward(r,text,blast);
 }
 function tick(r,dt){
  const inside=standing(r);
  G.Q80.landmark(r);
  r.wait=Math.max(0,r.wait-dt);
  if(!r.wait){
   const h=party[active];
   if(r.id==='arc'||r.id==='frost')plate(r,dt,inside);
   else if(inside&&r.id==='dash'&&player.dash>0){
    dashCD=Math.min(dashCD,player.dash+.02);
    h.energy=Math.min(100,h.energy+18);
    reward(r,'LƯỚT TIẾP',62);
   }else if(inside&&r.id==='aid'&&!r.inside){
    // Native infection logic releases the exact grabbed resident on stun.
    for(const e of enemies)if(alive(e)&&e.bite64&&close(r,e,220))interrupt(e,1.3);
    shield=Math.max(shield,4);
    reward(r,'KHIÊN 4 GIÂY',96);
   }else if(inside&&r.id==='vent'){
    const q=projectiles.find(o=>o.enemy&&o.life>0&&close(r,o,105)&&canSee(player,o));
    if(q){
     q.life=0;
     h.energy=Math.min(100,h.energy+15);
     reward(r,'CHẶN ĐẠN',105);
    }
   }
  }
  r.inside=inside;
 }
 const baseStep=update;
 update=function(dt){
  const r=current(),before=elapsed;
  const out=baseStep.apply(this,arguments);
  if(r&&r===current()&&mode==='play'){
   // elapsed advances on the native combat clock, including hit stop.
   if(activeRoom()&&elapsed>before)tick(r,Math.min(.065,elapsed-before));
   else if(Q4.clear||G.Q64Meteor?.active||!G.Q61.fighting()){r.armed=0;r.hot=false}
   else if(U4.expanded||document.hidden)r.hot=false;
  }
  return out;
 };

 // Raised cast-iron surrounds, sunk into the same floor plane as the
 // footprint. Share the still art across rooms. Only the fixed colour and
 // material presets are used as keys. No scene or encounter RNG is used.
 const plates=new Map(),turn=2*Math.PI;
 function foundry(tone,finish){
  const c=document.createElement('canvas');
  c.width=c.height=340;
  const g=c.getContext('2d');
  g.translate(170,170);g.scale(1.7,1.7);
  const radial=(x,y,r,stops)=>{
   const m=g.createRadialGradient(x,y,0,x,y,r);
   for(const [n,col] of stops)m.addColorStop(n,col);
   return m
  };
  const bevel=(a,b,col)=>{
   const m=g.createLinearGradient(-a,-b,a,b);
   col.forEach((v,i)=>m.addColorStop(i/(col.length-1),v));return m
  };
  function disk(x,y,r,col){
   g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,turn);g.fill()
  }
  function arc(r,x,y,col,w){
   g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(0,0,r,x,y);g.stroke()
  }
  const rim=bevel(32,47,['#ffdfa1','#88603c','#f9bf7b','#775642','#453336','#936941','#2a2333']);
  const steel=bevel(-42,32,['#80664e','#6b6862','#233337','#3b3b39','#130f1d']);
  const edge='#0a1018',service=finish==='sign',depth=service?34:22;
  disk(0,2,82,radial(0,2,82,[[0,edge],[.68,'#03070eeb'],[.76,'#0b0511ae'],[1,'#180d1600']]));
  disk(0,0,62,rim);disk(0,0,60,edge);disk(0,0,58,steel);
  disk(0,0,50,edge);disk(0,0,48,radial(-8,-5,58,[[0,tone+'60'],[.8,tone+'27'],[1,edge]]));
  g.save();g.beginPath();g.arc(0,0,48,0,turn);g.clip();
  if(finish==='gust'){
   for(let i=0;i<10;i++){
    g.rotate(turn/10);g.beginPath();g.moveTo(3,0);g.quadraticCurveTo(8,-37,39,-40);
    g.lineTo(51,-16);g.quadraticCurveTo(23,-17,8,7);
    g.fillStyle=steel;g.fill();g.strokeStyle='#0a0e1a';g.lineWidth=1.5;g.stroke();
   }
   disk(0,0,10,rim);disk(0,0,7,edge);
  }else if(finish==='surge'){
   for(let i=0;i<6;i++){
    g.rotate(turn/6);arc(32,.05,.79,tone+'7a',1.3);
    arc(39,.23,.98,'#629596',3);arc(44,.3,.95,'#223d4e',4);
   }
   disk(0,0,42,radial(0,1,42,[[0,'#40767cac'],[1,'#083d5a22']]));
  }else{
   const hot=finish==='grate';
   if(hot)disk(0,0,48,radial(3,4,53,[[0,'#fffbca'],[.68,tone],[1,'#210d1f']]));
   for(let j=-6;j<=6;j++){
    const x=j*8;
    g.fillStyle='#060d16';g.fillRect(x-3,-50,6,100);
    g.fillStyle=steel;g.fillRect(x-2,-50,3.4,100);
    g.fillStyle=tone+'83';g.fillRect(x-2.6,-50,.9,100);
   }
   if(!hot)for(const y of [-33,0,33]){
    g.fillStyle=edge;g.fillRect(-50,y-2,100,6);g.fillStyle=steel;g.fillRect(-50,y-2,100,4)
   }
   if(finish==='coil'){
    for(const r of [26,34,42])arc(r,0,turn,'#080e1b',4);
    for(const r of [26,34,42])arc(r,0,turn,tone+'99',1.6)
   }
   disk(0,0,depth+4,edge);disk(0,0,depth+2,rim);disk(0,0,depth,'#0b131d');
   disk(0,0,depth,radial(-4,0,depth+4,[[0,tone+'38'],[1,tone+'06']]));
  }
  g.restore();
  // Recessed locks, brass ribs and radial light slots.
  const motors=finish==='gust',waste=finish==='drain';
  const n=motors?10:waste?6:finish==='surge'?8:12;
  for(let j=0;j<n;j++){
   const a=j*turn/n,b=a+turn/n;
   arc(54,a+.01,b-.01,edge,9);
   arc(54,a+.037,b-.037,waste||motors?steel:rim,6.8);
   arc(54,a+.061,b-.06,'#211929',3);
   if(!waste)arc(54,a+.061,b-.06,tone+(service?'92':'72'),1.7);
   arc(48,a+.045,b-.045,tone+'9c',1.5);
   const x=Math.cos(a)*54,y=Math.sin(a)*54;
   disk(x,y,3.7,edge);disk(x,y,2.35,j%3?'#936444':'#e4a870');
   disk(x-.7,y-.86,1.16,'#ffe3aa');
   if(!waste&&!(j%3))arc(59,a-.115,a+.115,tone,2)
  }
  if(waste||motors)disk(0,0,62,motors?'#13202a61':'#112a26af');
  // Wear around the stones, broken glints in puddles and offset reflections.
  let seed=994;
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  for(let i=0;i<435;i++){
   const a=rnd()*turn,d=25+rnd()*50,x=Math.cos(a)*d,y=Math.sin(a)*d;
   g.fillStyle=i%4?'#07061668':'#efdc9c61';
   g.fillRect(x,y,1+rnd()*2,.4+rnd()*1.3)
  }
  g.globalCompositeOperation='lighter';
  g.globalAlpha=waste?.35:motors?.56:service?.9:.64;
  for(let j=0;j<8;j++){
   const a=j*turn/8,x=Math.cos(a)*53,y=Math.sin(a)*53;
   disk(x,y,39,radial(x,y,39,[[0,tone+'65'],[.32,tone+'26'],[1,tone+'00']]))
  }
  g.save();g.rotate(.255);
  for(let i=0;i<36;i++){
   const x=rnd()*86-43,y=Math.sqrt(62*62-x*x)+rnd()*22;
   g.fillStyle=tone+(i%3?'2e':'60');g.fillRect(x,y,1+rnd()*7,.5+rnd()*.8)
  }
  g.restore();return c
 }
 function inlay(tone,finish,rx,ry){
  if(typeof document==='undefined'||!document.createElement)return false;
  const id=finish+tone;
  let c=plates.get(id);
  if(!c){c=foundry(tone,finish);plates.set(id,c)}
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.scale(rx/60,ry/60);ctx.drawImage(c,-100,-100,200,200);ctx.restore();
  return true
 }
 // Draw below people.
 const glyphs={
  dash:[[[-12,-7],[-5,0],[-12,7]],[[0,-7],[7,0],[0,7]]],
  aid:[[[-10,0],[10,0]],[[0,-9],[0,9]]],
  echo:[[[-12,-5],[-15,0],[-12,5]],[[-6,-3],[-8,0],[-6,3]],[[0,-1],[0,1]],[[6,-3],[8,0],[6,3]],[[12,-5],[15,0],[12,5]]],
  lookout:[[[-11,4],[0,-5],[11,4]],[[-5,6],[0,3],[5,6]]],
  arc:[[[3,-9],[-7,1],[6,-1],[-3,9]]],
  vent:[[[-9,-6],[9,-6]],[[ -9,0],[9,0]],[[-9,6],[9,6]]],
  frost:[[[-10,-6],[10,6]],[[-10,6],[10,-6]],[[0,-9],[0,9]]]
 };
 const paint=drawGround;
 drawGround=function(t){
  const out=paint.apply(this,arguments),r=current();
  if(!r||!activeRoom()||!inView(r.point.x,r.point.y,130))return out;
  const {x,y}=r.point,[a,b]=pr(x,y,1),col=r.hot?'#ff885e':r.color;
  ctx.save();
  if(r.armed)Q76Danger.disc(x,y,blast,col,1-r.armed/wind);
  ctx.translate(Math.round(a),Math.round(b));ctx.globalAlpha=r.wait?.42:1;
  inlay(col,'sign',width*IZOOM,width*ID*IZOOM);
  ctx.lineJoin='round';
  ctx.beginPath();
  for(const line of glyphs[r.id]){
   ctx.moveTo(...line[0]);
   for(let j=1;j<line.length;j++)ctx.lineTo(...line[j]);
  }
  ctx.lineWidth=6;ctx.strokeStyle='#080f1a';ctx.stroke();
  ctx.lineWidth=3.5;ctx.strokeStyle=col;ctx.stroke();
  ctx.lineWidth=1;ctx.strokeStyle='#ffffdbbe';ctx.stroke();
  if(!r.armed){
   ctx.strokeStyle=col;
   ctx.beginPath();ctx.lineWidth=1.5;
   if(!r.wait)ctx.setLineDash([5,7]);
   ctx.ellipse(0,0,width*IZOOM,width*ID*IZOOM,0,-Math.PI/2,Math.PI*(1.5-2*r.wait/r.cooldown));
   ctx.stroke();
  }
  ctx.restore();
  if(!r.wait&&dist(player,r.point)<220){
   ctx.save();label(x,y+68,1,r.hot?'RỜI VÒNG':r.label,col,12);ctx.restore();
  }
  return out;
 };
 G.Q80Streets=Object.freeze({current,inlay});
})();

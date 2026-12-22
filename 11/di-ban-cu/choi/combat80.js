// QUẬN 444 · Specialist actions share the expedition clock and damage path.
// No new slots, loot, input handlers or persistent combat state.
(()=>{
 'use strict';
 const G=globalThis,green='#91ffc1',blue='#91e7ff',gold='#ffcf71',red='#ff755b';
 const notes=Object.create(null);
 function role(ids,label,tell,weak){
  const note=Object.freeze({label,tell,weak});
  for(const id of ids.split(' '))notes[id]=note;
 }
 role('fly loc song','Bay cao','Hạ cánh sau khi bắn.','Nhảy đánh, bắn xa hoặc chờ hạ thấp.');
 role('bat','Bổ nhào','Vệt đỏ báo hướng lao.','Né ngang rồi đánh lúc dơi đáp.');
 role('mai gac','Giáp trước','Vòng vàng chắn mặt trước.','Đánh sau lưng hoặc phá ba lớp giáp.');
 role('pounce','Phản đòn','Đánh tiếp khi nó thủ sẽ kích phản đòn.','Chờ vòng xanh hoặc lướt khỏi vòng đỏ.');
 role('spit','Độn thổ','Vòng đất báo điểm trồi lên.','Rời vòng rồi đánh khi nó trồi lên.');
 role('nhieu','Hộ vệ','Dây tím giảm sát thương cho đồng loại.','Hạ Sứa trước hoặc quét để cắt dây.');
 role('cot','Ký sinh','Dây cam kéo đồng loại chạy nhanh hơn.','Bắn Cột Mặt hoặc quét để cắt dây.');
 role('vo','Rình mồi','Rình sau lưng rồi chồm vào vệt sáng.','Đổi hướng khi nó co chân.');
 role('kim','Giữ địa bàn','Bắn nhanh khi đứng trong vòng vàng.','Dụ nó rời vòng rồi áp sát.');
 role('bo','Giả dạng','Thùng hàng chớp đỏ khi đến gần.','Quét hoặc bắn trước khi nó nhảy ra.');
 role('hoa','Tái sinh','Hút sức từ tinh thể gần bên.','Nhặt tinh thể để ngắt hồi máu.');
 role('meo','Thính tai','Nghe tiếng đánh và chạy đến chỗ phát ra.','Ra đòn rồi đổi vị trí.');
 role('crawler','Săn bầy','Tách sang hai bên khi truy đuổi.','Lùi qua khe hẹp để tách bầy.');
 role('zombie64','Lây nhiễm','Ghì lấy người dân trước khi cắn.','Đánh ngay khi nó giữ người.');
 const local=G.Q81AI;
 if(local)for(const id of Object.keys(Q4_EN))if(local.has(id))notes[id]=local.profile(id);
 function profile(id){
  const h=G.Q62Hem?.byId[id];
  if(h){
   const [tell,...more]=h.tip.split('. ');
   return {label:h.call,tell:tell+'.',weak:more.join('. ')};
  }
  return notes[id]||local?.profile(id)||null;
 }
 const live=()=>mode==='play'&&player&&q4Challenge()&&
  !Q4.spec.boss&&!Q4.spec.dem&&Q4.spec.song==null&&(!Q4.spec.sg||G.Q80Director?.active())&&
  !q4StoryRoute(ldContract)&&!G.Q80Training?.active;
 const eligible=e=>e&&!e.dead&&e!==boss&&!e.infected64&&!e.meteor64&&e.dem==null&&!e.sg&&!e.hem62;
 const ready=e=>!e.dead&&!(e.lwSpawn>0||e.frozen>0||e.stun>.18);
 const open=(a,b)=>Q76Danger.open(a,b);
 const aim=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
 const crowded=()=>G.Q67Threat?.active||local?.busy()||enemies.some(e=>!e.dead&&
  (['burrow','counter','reveal'].includes(e.c80?.phase)||e.qState==='slam'));
 const near=(a,b,r)=>Math.abs(a.x-b.x)<r&&Math.abs(a.y-b.y)<r&&dist(a,b)<r;
 const seen=new Set();
 let advice=0,nextBurrow=0,nextCounter=0,linkAt=0,lastCD=0,noise;
 Q4.onEnter.push(()=>{advice=1.8;nextBurrow=nextCounter=linkAt=lastCD=0;noise=null});
 function state(e){
  if(e.c80)return e.c80;
  const id=e.qKind||e.type;
  const wing=e.type==='fly'||e.type==='bat',armour=id==='mai'||id==='gac';
  if(wing&&!e.z)e.z=id==='nhieu'?49:56;
  // Links may be mutual. Keep the live graph out of save and replay data.
  const value={id,wing,armour,face:aim(e,player),plates:3,open:0,hold:false,phase:'',
   time:0,age:0,retry:id==='spit'?1.65:0,link:null,ward:null,buried:false,said:0,
   home:{x:e.baseX??e.x,y:e.baseY??e.y}};
  Object.defineProperty(e,'c80',{value,configurable:true});return value;
 }
 function say(e,msg,color){
  const m=e.c80;
  if(!m||m.said>0||e.lwSpawn>0)return;
  m.said=.52;
  G.Q4J?.num(e.x,e.y,(m.wing?e.z:0)+Q59Size.height(e)+30,msg,color);
 }
 function reachable(e,warn=false){
  if(!e.c80?.wing||player.z+34>=e.z)return true;
  if(warn)say(e,'BAY CAO · NHẢY',blue);
  return false;
 }
 function advance(e,m,phase,seconds){
  m.phase=phase;m.time=m.total=seconds;m.hold=!!phase;
  if(m.hold){e.h78t=0;e.h78vx=e.h78vy=0}
 }
 function expose(e,m,time){
  advance(e,m,'open',time);m.open=time;
  if(m.wing)e.z=10;
  if(e.type==='pounce'||e.type==='spit'){e.st='move';e.cool=1;e.atk=1}
  if(e.type==='bat'){e.st='move';e.cool=2}
  if(m.buried){m.buried=false;e.hide=false}
 }
 function strike(e,m,r,damage){
  burst(e.x,e.y,red,10);ring(e.x,e.y,red,r,.28);sound(96,.15,'triangle',.035);
  if(near(e,player,r)&&open(e,player))hurt(damage);
  expose(e,m,1.25);
 }
 function track(e,m,dt){
  if(m.open>0||e.qWarn||e.qAI&&e.qState!=='idle'||!open(e,player))return;
  // Turn no faster than 111°/s. The guard locks on entry. Front and back
  // are world sectors, independent of screen orientation and sprite flips.
  const a=aim(e,player)-m.face;
  m.face+=clamp(Math.atan2(Math.sin(a),Math.cos(a)),-dt*1.93,dt*1.93);
  e.dir=IX*Math.cos(m.face)+IY*Math.sin(m.face)<0?-1:1;
 }
 function ground(e,m,dt){
  // All extra attacks replace the monster's normal turn. Freeze and scan
  // cancel a warning rather than queueing its damage for when the hero returns.
  if(m.phase==='open'){if(m.time<=0)advance(e,m,'',0);return}
  if(m.phase==='brace'){
   if(m.time<=0)expose(e,m,1.18);
   return;
  }
  if(m.phase==='counter'||m.phase==='reveal'){
   if(m.time<=0)strike(e,m,m.phase==='counter'?84:65,m.phase==='counter'?14:9);
   return;
  }
  if(m.phase==='burrow'){
   if(m.time<=0)strike(e,m,51,11);
   return;
  }
  if(m.id==='spit'&&e.st==='move'&&e.cool>.34&&!m.retry&&areaTime>=nextBurrow&&
     near(e,player,305)&&clearAt(player.x,player.y,17)&&open(e,player)&&u4LineClear(e,player)&&!crowded()){
   // Commit to the old position. The fissure, damage and recovery share
   // the exact same centre. Never move to an inaccessible side of a wall.
   m.from={x:e.x,y:e.y};e.x=player.x;e.y=player.y;m.buried=e.hide=true;
   m.retry=6.4;nextBurrow=areaTime+3.6;advance(e,m,'burrow',1.06);
   sound(89,.24,'sawtooth',.018);
  }
  if(m.id==='bo'&&!m.revealed){
   if(!m.phase)advance(e,m,'crate',3.9);
   if(e.marked>0||m.time<=0||near(e,player,105)&&open(e,player)){
    m.revealed=true;
    if(!e.marked&&near(e,player,105)&&open(e,player)&&!crowded()){
     advance(e,m,'reveal',.81);sound(175,.14,'triangle',.03);
    }else expose(e,m,.8);
   }
  }
  if(m.id==='vo'&&!m.stalked&&e.qState==='idle'&&m.age<3.25&&near(e,player,305)&&open(e,player)){
   // Move sideways while watched, then commit when behind or after a short wait.
   const a=aim(player,e),f=(player.dx||0)*Math.cos(a)+(player.dy||0)*Math.sin(a);
   if(f>-.25&&dist(e,player)>88&&!e.marked){
    const off=a+(e.phase%2?1:-1)*1.12;
    advance(e,m,'stalk',.1);moveO(e,Math.cos(off)*dt*88,Math.sin(off)*dt*88,16);
   }else m.stalked=true;
  }
  if(m.phase==='stalk'&&(m.time<=0||m.stalked))advance(e,m,'',0);
  if(m.id==='meo'&&noise&&noise.left>0&&!e.qWarn&&!near(e,noise,38)&&near(e,noise,380)&&open(e,noise)){
   const a=aim(e,noise);advance(e,m,'listen',.12);
   moveO(e,Math.cos(a)*dt*173,Math.sin(a)*dt*173,16);
  }else if(m.phase==='listen')advance(e,m,'',0);
  if(m.id==='kim'){
   // A sniper dragged out of its nest takes longer to reload and is exposed.
   m.out=!near(e,m.home,108);
   if(m.aiming&&e.qState==='idle'&&m.out)e.qNext+=1.7;
   m.aiming=e.qState==='aim';
  }
  if(m.id==='hoa'&&m.source&&!m.source.got&&near(e,m.source,150)&&open(e,m.source)&&e.hp<e.max){
   const gain=Math.min(e.max-e.hp,4*dt,m.reserve);
   m.reserve-=gain;e.hp+=gain;
  }
 }
 function flight(e,m,dt){
  if(m.phase==='open'){
   if(m.time<=0){advance(e,m,'',0);e.atk=Math.max(e.atk,1.32)}
   return;
  }
  if(m.phase==='wind'){
   e.z=10+46*Math.max(0,m.time/m.total);
   if(m.time<=0){
    const a=m.aim;
    projectiles.push({x:e.x,y:e.y,z:28,vx:Math.cos(a)*175,vy:Math.sin(a)*175,
     life:1.6,enemy:true,dmg:12,color:'#fa5a8b'});
    sound(300,.09,'triangle',.026);expose(e,m,1.23);
   }
   return;
  }
  if(e.type==='bat')return; // Dive and landing belong to the stage FSM.
  if(m.id==='nhieu'){
   const low=e.qState==='cast'||m.casted;
   if(e.qState==='cast')m.casted=true;
   if(m.casted&&e.qState==='idle'){m.casted=false;expose(e,m,1.25);return}
   e.z+=clamp((low?17:51+Math.sin(areaTime*4)*5)-e.z,-dt*128,dt*128);
   return;
  }
  e.z+=clamp(56+Math.sin(areaTime*4+e.phase)*5-e.z,-dt*148,dt*148);
  if(!e.qWarn&&e.atk<=dt*3&&near(e,player,122)&&open(e,player)){
   m.aim=aim(e,player);advance(e,m,'wind',.59);sound(610,.07,'triangle',.02);
  }
  // Reserve the release for the committed telegraph, including during hover.
  e.atk=Math.max(e.atk,dt*4);
 }
 function linked(e,m){
  const t=m.link;
  return t&&!t.dead&&ready(e)&&!e.marked&&near(t,e,186)&&open(e,t)&&!t.c80?.buried;
 }
 function links(){
  // Staggered six-Hz selection, at most one ward per recipient. The line
  // is validated again on every hit so breaking sight works immediately.
  for(const e of enemies)if(e.c80)e.c80.ward=null;
  for(const e of enemies){
   const m=e.c80;
   if(!m||e.dead)continue;
   if(m.id==='hoa'){
    m.reserve??=e.max*.25;
    m.source=m.reserve>0&&crystals.find(c=>!c.got&&near(e,c,150)&&open(e,c));
   }
   if(m.id!=='nhieu'&&m.id!=='cot')continue;
   m.link=null;
   if(!ready(e)||e.marked)continue;
   let d=186;
   for(const t of enemies){
    const a=t.c80;
    if(!a||a.ward||a.wing||a.buried||!ready(t)||!near(e,t,d)||!open(e,t))continue;
    m.link=t;d=dist(e,t);
   }
   if(m.link)m.link.c80.ward=e;
  }
 }
 const localTools=Object.freeze({advance,expose,say,crowded,arc,tether});
 function step(dt){
  if(!(dt>0)||!live())return;
  advice-=dt;
  if(noise)noise.left-=dt;
  if(atkCD>lastCD+.08)noise={x:player.x,y:player.y,left:.72};
  lastCD=atkCD;
  let contact,range=245;
  for(const e of enemies){
   if(!eligible(e))continue;
   const m=state(e);
   if(e.lwSpawn>0)continue;
   m.age+=dt;m.time-=dt;m.said-=dt;m.open=Math.max(0,m.open-dt);m.retry=Math.max(0,m.retry-dt);
   if(!ready(e)){
    if(m.id==='bo')m.revealed=true;
    if(m.phase||m.wing){
     if(m.wing)e.qWarn=null;
     if(m.id==='nhieu'){e.qState='idle';e.qNext=areaTime+1.65;m.casted=false}
     expose(e,m,.93);
    }
    continue;
   }
   if(m.armour)track(e,m,dt);
   if(local?.has(m.id))local.step(e,m,dt,localTools);
   else if(m.wing)flight(e,m,dt);else ground(e,m,dt);
   if(mode!=='play')return;
   if(m.id==='cot'&&linked(e,m)){
    const t=m.link;
    if(!t.c80.hold&&!t.qWarn&&!t.stun&&!t.frozen&&(t.qAI?t.qState==='idle':t.st==='move')&&
       !near(t,player,56)&&open(t,player)){
     const a=aim(t,player);moveO(t,Math.cos(a)*45*dt,Math.sin(a)*45*dt,16);
    }
   }
   if(advice<=0&&!seen.has(m.id)&&notes[m.id]&&m.id!=='crawler'&&near(e,player,range)&&open(e,player)){
    range=dist(e,player);contact=e;
   }
  }
  if((linkAt-=dt)<=0){linkAt=.18;links()}
  if(contact&&G.Q80?.notice){
   const id=contact.c80.id,note=notes[id];
   if(G.Q80.notice(note.label+' · '+note.weak,3.15)!==false){seen.add(id);advice=5.4}
  }
 }
 const baseHit=hitEnemy;
 hitEnemy=function(e,n,own=true,shot){
  if(!eligible(e)||!live())return baseHit.apply(this,arguments);
  const m=state(e),fin=G.Q4J?.state.fin,melee=own&&!shot&&active===0;
  if(m.buried)return false;
  if(melee&&!open(player,e))return false;
  if(melee&&!reachable(e,true))return false;
  // Resolve the incoming direction at impact, including deflected arrows
  // and homing moths. The shooter's new position cannot turn a shot around.
  const prior=e.stun;
  let blocked=false,weak=false;
  if(n>0&&local?.has(m.id))n*=local.hit(e,m,localTools);
  if(m.armour&&own){
   const a=shot?Math.atan2(-shot.vy,-shot.vx):aim(e,player);
   const dot=Math.cos(a-m.face);
   if(m.open>0||dot<-.35||e.frozen){
    weak=true;n*=1.52;say(e,m.open>0?'HỞ GIÁP':'SAU LƯNG',green);
   }else if(dot>=.25){
    m.plates-=fin?2:1;
    if(m.plates<=0){
     m.plates=3;m.open=2.45;weak=true;e.stun=Math.max(prior,.62);e.qWarn=null;
     m.said=0;say(e,'VỠ GIÁP',green);burst(e.x,e.y,gold,11);
    }else{
     blocked=true;n*=.22;say(e,'CHẶN · '+m.plates,gold);sound(243,.095,'square',.022);
    }
   }
  }
  if(m.id==='bo'&&(!m.revealed||m.phase==='reveal')){
   m.revealed=true;expose(e,m,1.22);
  }
  if(m.id==='pounce'&&own){
   if(m.phase==='brace'){
    n*=.32;
    if(nextCounter<=areaTime&&near(e,player,122)&&open(e,player)&&!crowded()){
     advance(e,m,'counter',.68);nextCounter=areaTime+1.05;
     m.said=0;say(e,'PHẢN ĐÒN',red);sound(115,.16,'sawtooth',.026);
    }else expose(e,m,.98);
   }else if(m.phase==='counter')n*=.32;
   else if(!m.retry&&!m.open&&ready(e)&&e.st==='move'){
    m.retry=3.5;advance(e,m,'brace',.91);say(e,'THỦ',gold);
   }
  }
  if(!m.armour&&own&&(m.open>0||m.out||m.wing||e.st==='rest')){
   weak=true;
   if(m.open>0||m.out||e.st==='rest')n*=1.32;
  }
  const source=m.ward;
  if(source?.c80?.id==='nhieu'&&linked(source,source.c80)){
   n*=.67;say(e,'ĐƯỢC CHE','#d3a6ff');
  }
  if(weak)e.weak80=true;
  const r=baseHit.call(this,e,n,own);
  // Holding basic attack through the red warning must not auto-cancel
  // the counter on combo hit three. Explicit stuns and freezes still work.
  if((blocked||m.phase==='counter')&&!e.frozen)e.stun=prior;
  return r;
 };
 function arc(e,m,a,span,r,color,weight){
  ctx.beginPath();
  for(let i=-12;i<=12;i++){
   const dir=m.face+a+i*span/12;
   const p=pr(e.x+Math.cos(dir)*r,e.y+Math.sin(dir)*r,3);
   if(i===-12)ctx.moveTo(...p);else ctx.lineTo(...p);
  }
  ctx.strokeStyle='#1a0f19';ctx.lineWidth=weight+2;ctx.stroke();
  ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();
 }
 function tether(a,b,color){
  const p=pr(a.x,a.y,a.z+17),q=pr(b.x,b.y,16);
  ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);
  ctx.lineWidth=4;ctx.strokeStyle='#281c28';ctx.stroke();
  ctx.lineWidth=2;ctx.strokeStyle=color;ctx.stroke();
  const k=areaTime%1;
  ctx.fillStyle='#fff';ctx.fillRect(p[0]+(q[0]-p[0])*k-2,p[1]+(q[1]-p[1])*k-2,4,4);
 }
 function tell(e,m,t){
  if(local?.has(m.id))return local.draw(e,m,localTools);
  const k=m.total?1-m.time/m.total:0;
  if(m.phase==='crate'){
   streetKit60.crate({x:e.x-20,y:e.y-16,w:40,d:32,seed:e.phase},t);
   const p=pr(e.x,e.y,27);light(p[0],p[1],15+Math.sin(t*7)*6,'#ff3a5099');
   return;
  }
  if(m.phase==='burrow'){
   Q76Danger.disc(e.x,e.y,51,red,k);
   const a=m.from;
   Q76Danger.ray(a.x,a.y,aim(a,e),dist(a,e),gold,k,true);
   for(let i=0;i<6;i++){
    const o=i*Math.PI/3,r=17+9*Math.sin(i+t*5),p=pr(e.x+r*Math.cos(o),e.y+r*Math.sin(o),1);
    ctx.fillStyle=gold;ctx.fillRect(p[0]-2,p[1]-1,5,3);
   }
   return;
  }
  if(m.armour&&!m.open&&!e.frozen){
   arc(e,m,0,Math.acos(.25),36,gold,2+m.plates);
   arc(e,m,Math.PI,Math.acos(.35),36,green,2);
  }
  if(m.phase==='counter'||m.phase==='reveal')Q76Danger.disc(e.x,e.y,m.phase==='counter'?84:65,red,k);
  if(m.phase==='wind')Q76Danger.ray(e.x,e.y,m.aim,255,red,k);
  if(m.phase==='brace')arc(e,m,0,Math.PI*(1-k),37,gold,4);
  if(m.open>0&&!m.buried)arc(e,m,0,Math.PI*Math.min(1,m.open),31,green,3);
  if(m.id==='kim'&&!m.out&&near(e,player,325))arc(m.home,m,0,Math.PI,108,'#e8b85f99',1);
  if(m.link&&linked(e,m))tether(e,m.link,m.id==='nhieu'?'#d58cff':'#ff9b53');
  if(m.source&&!m.source.got&&m.reserve>0&&e.hp<e.max&&near(e,m.source,150)&&open(e,m.source))tether(e,m.source,green);
 }
 const baseMob=mob25;
 mob25=function(e,t){
  const m=e.c80;
  if(!m||e.lwSpawn>0)return baseMob.apply(this,arguments);
  ctx.save();tell(e,m,t);ctx.restore();
  if(!m.buried&&m.phase!=='crate')return baseMob.apply(this,arguments);
 };
 G.Q80Combat=Object.freeze({profile,step,reachable,land(e){expose(e,e.c80,1.28)}});
})();

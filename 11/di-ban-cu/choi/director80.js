// QUẬN 444 · Tín hiệu trong hẻm. Only ordinary contracts opt in.
// Offers retain their identity on reopen. Deployment records pacing history,
// but only the existing victory transaction banks loot.
(()=>{
 'use strict';
 const G=globalThis, key='q444-director-80';
 const templates={
  F:[
   ['sweep','Dọn hẻm','Hạ từng tốp, nhặt tinh thể rồi ra cổng.',[]],
   ['salvage','Thu hồi','Theo dấu xanh. Nhặt tinh thể, dọn đường về.',[]],
   ['specimen','Tìm mẫu','Đến lọ xanh, quét mẫu rồi dọn đường về.',[]]
  ],
  E:[
   ['shell','Phá giáp','Vòng sau Mai Sắt. Trúng điểm yếu thêm 1 tinh thể.',[], 'plate'],
   ['dive','Đón cú bổ','Đánh Dơi lúc bổ xuống để kiếm thêm 1 tinh thể.',[], 'wing'],
   ['feint','Dụ phản đòn','Chờ Chó Sắt vồ hụt, đánh trả lấy 1 tinh thể.',[], 'counter']
  ],
  D:[
   ['track','Truy vết','Lần theo hai dấu chân. Coi chừng dưới đất.', ['trace'],'tunnel'],
   ['roof','Rà mái tôn','Đến máy thu. Coi chừng đòn từ trên cao.', ['listen'],'sky'],
   ['breach','Mở đường','Giữ trạm tiếp sóng. Lách qua lưng giáp sắt.', ['guard'],'plate']
  ],
  C:[
   ['relay','Giữ trạm','Đứng trong vòng. Hạ Sứa trước khi phá giáp.', ['guard'],'link'],
   ['guide','Hộ tống','Đến đón cư dân, dẫn ra cổng. Né đạn tỉa.', ['guide'],'sight'],
   ['search','Lần dấu','Theo dấu chân, cảnh giác cả trên lẫn dưới.', ['trace'],'sky']
  ],
  B:[
   ['aid','Giải cứu','Sau đợt đầu, đến bên cư dân trước khi bị lây.', ['aid'],'pursuit'],
   ['evac','Sơ tán','Nghe tiếng kêu, đón người rồi dẫn ra cổng.', ['evac'],'counter'],
   ['contain','Ngăn lây','Có xác sống. Giữ trạm phát cảnh báo sau đợt đầu.', ['alarm'],'tunnel']
  ],
  A:[
   ['supply','Cấp điện','Nạp hai trạm. Né chuẩn để tiết kiệm EN.', ['power','guard']],
   ['extract','Mở lối thoát','Dẫn dân qua hẻm, giữ EN để nạp hai trạm.', ['guide','power']],
   ['patrol','Tuần tra','Tìm dấu chân, dành EN kích hoạt hai trạm.', ['trace','power']]
  ],
  S:[
   ['pulse','Sóng ngược','Đổi vòng theo tín hiệu. Lệch nhịp bị hụt EN.', ['pulse','power']],
   ['static','Mất liên lạc','Mở máy thu rồi giữ hai vòng khi nhiễu sóng.', ['listen','pulse']],
   ['blackout','Đêm mất điện','Nạp trạm, chuyển vòng. Kịp nhịp được thêm nghiên cứu.', ['power','pulse']]
  ]
 };
 const ranks=Object.fromEntries(Object.entries(templates).map(([rank,rows])=>
  [rank,rows.map(([id,name,hint,tasks,first])=>({id,name,hint,tasks,first,
   detail:rank==='S'?'Giữ mỗi vòng 3 giây để lấy 2 tinh thể. Xong cả hai trong 18 giây được thêm 2 nghiên cứu.':
    rank==='A'?'Trạm tự rút 24 EN khi còn đủ 42 EN. Né chuẩn trước khi nạp để khỏi tốn EN. Hết lực vẫn nạp được nếu ở lại vòng.':
    id==='aid'?'Đánh ngắt cú cắn để cứu người. Nếu không kịp, thu mẫu tại chỗ.':''}))]));
 const config={
  // Leading pairs, with ranks and district preferences. Remaining slots
  // use the district's own cart or melee roster, never a second healer.
  packs:{
   street:['F',['crawler','ca-phe'],0],
   cart:['F',['ba-gac','crawler'],3],
   market:['F',['banh-trang','crawler'],2],
   wing:['E',['bat','crawler'],1],
   plate:['E',['mai','crawler'],3],
   counter:['E',['pounce','crawler'],0],
   swarm:['D',['fly','crawler'],1],
   tunnel:['D',['spit','vo'],1],
   sky:['D',['bat','spit'],3],
   sight:['C',['kim','vo'],3],
   link:['C',['mai','nhieu'],2],
   pursuit:['B',['vo','pounce'],0]
  },
  cost:{mai:3,nhieu:3,kim:3,spit:2,vo:2,bat:2,pounce:2,crawler:1,zombie64:3},
  budget:[3,4,5,6,6,7,7],ranks
 };
 const describe=c=>c&&!q4StoryRoute(c)&&ranks[c.rank]?.find(d=>d.id===c.mission80)||null;
 const training=()=>!!(G.Q59Tap?.active||G.Q80Training?.active||G.Q76Beat?.training||G.Q444StreetHub?.active);
 let history=[];
 try{
  const data=JSON.parse(Q98Save.local.getItem(key));
  if(Array.isArray(data))history=data.filter(t=>typeof t?.id==='string'&&Array.isArray(t.packs)).slice(0,8);
 }catch{}
 const save=()=>{try{Q98Save.local.setItem(key,JSON.stringify(history))}catch{}};
 const prefer=(list,fn)=>{const matches=list.filter(fn);return matches.length?matches:list};
 function weighted(list,weight){
  const odds=list.map(weight);
  let roll=q4R()*odds.reduce((a,b)=>a+b,0);
  return list.find((_,i)=>(roll-=odds[i])<0)||list[0];
 }
 function source(pool){
  const fresh=prefer(pool,x=>!history.slice(0,2).some(t=>t.title===x[0]));
  return weighted(fresh,x=>history.some(t=>t.title===x[0])?.35:1);
 }
 function assign(c,others){
  const r=ranks[c.rank];if(!r)return;
  const recent=history.find(t=>t.rank===c.rank);
  const pool=prefer(prefer(r,x=>!others.some(o=>o.mission80===x.id)),x=>x.id!==recent?.id);
  const match=c.cat==='Thu hồi'?'salvage':c.s?'specimen':'sweep';
  const d=weighted(pool,x=>x.id===match?5:x.id==='guide'&&c.zone===2?3:1);
  c.mission80=d.id;
  if(c.rank==='F'){
   // One activity to learn on an F contract. Optional samples remain available.
   c.s=d.id==='specimen'?1:0;
   c.optS=c.s+1;
   if(d.id==='salvage')c.c=Math.max(c.c,2);
   if(d.id==='sweep'&&c.mod!=='nhieutt')c.c=1;
  }
  if(c.rank==='B'||c.rank==='S')c.evt='none';
  else if(LD.completed||history.length){
   const safe=c.ri<2||d.tasks.length;
   const options=Q4H.H.events.filter(([id])=>!safe||!['hazard','mutation'].includes(id));
   const pool=prefer(options,([id])=>id!==history[0]?.event);
   c.evt=weighted(pool,([id,w])=>w*(others.some(o=>o.evt===id)?.22:1))[0];
  }
 }
 let run=null, room=null;
 function isActive(){
  return !!(room&&room.spec===Q4.spec&&run?.contract===ldContract&&ldAccepted&&!ldRewarded&&!training());
 }
 const liveTask=()=>isActive()&&room.task&&!room.task.done?room.task:null;
 const routeEvent=id=>['meteor','shadow','radio','rescue','hunters','drain'].includes(id);
 const hasRace=()=>['race','ally'].includes(ldRival?.state);
 function busy(){
  return !!(liveTask()||G.Q64Meteor?.active||hasRace()||G.Q64Infection?.state.seeded||
    isActive()&&routeEvent(room.spec.route786?.id));
 }
 function canMeteor(){
  return !training()&&(!isActive()||ldContract.ri>=2&&!busy()&&
   !['mutation','hazard'].includes(ldContract.evt)&&!history[1]?.meteor);
 }
 function allowInfection(s){
  if(training())return false;
  const d=describe(ldContract);
  if(!d)return true;
  return ldContract.ri>=2&&!d.tasks[s.i]&&!hasRace()&&!history[s.i?1:0]?.infection&&
   !routeEvent(s.route786?.id)&&!['mutation','hazard'].includes(ldContract.evt);
 }
 function allowRoute(s,id){
  if(!routeEvent(id))return true;
  const d=describe(ldContract);
  if(!d)return true;
  if(d.tasks[s.i]||hasRace()||['hazard','mutation'].includes(ldContract.evt))return false;
  return ldContract.rank!=='F'||!['meteor','shadow'].includes(id);
 }
 function packFor(s,d){
  if(!s.i&&d.first)return d.first;
  const pool=Object.keys(config.packs).filter(k=>{
   const r=LD_RANKS.indexOf(config.packs[k][0]);
   return r<=ldContract.ri&&r>=Math.min(2,Math.max(0,ldContract.ri-2));
  });
  const recent=history.flatMap(t=>t.packs.slice().reverse());
  let fresh=prefer(pool,k=>k!==recent[0]);
  fresh=prefer(fresh,k=>!recent.slice(0,2).includes(k));
  return weighted(fresh,k=>(s.zone===config.packs[k][2]?3:1)*
   (recent.slice(0,5).includes(k)?.4:1));
 }
 const cost=type=>config.cost[type]||2;
 const enemy=q4Enemy;
 q4Enemy=function(type){
  const e=enemy.apply(this,arguments);
  if(!isActive())return e;
  // Avoid random armour, regeneration and ambushes in the starter hunt.
  if(type==='crawler'&&ldContract.rank==='F'){delete e.qKind;delete e.qSpecialAt}
  // Retain the advertised weakness of the named opening pair even if
  // this street normally swaps its species. Other slots keep local forms.
  if(e.sg&&room.leads?.some(p=>p.x===e.x&&p.y===e.y)){
   delete e.sg;delete e.sgName;
  }
  return e;
 };
 function wavesFor(line,rank,first){
  const waves=[],caps=config.budget[rank],max=rank<3?2:3;
  let current=[],pressure=0;
  for(const type of line){
   const cap=first&&!waves.length?2:max;
   if(current.length&&(current.length>=cap||pressure+cost(type)>caps)){
    waves.push(current);current=[];pressure=0;
   }
   current.push(type);pressure+=cost(type);
  }
  if(current.length)waves.push(current);
  return waves;
 }
 function afterRoute(){
  if(!isActive())return;
  // A voluntary detour may add an ambush or an elite beside the normal
  // wave. Defer excess regulars without changing their count or the elite.
  const rank=ldContract.ri,caps=config.budget[rank];
  const deferred=[];
  let load=Q4.spawns.reduce((n,s)=>n+cost(s.type),0);
  while(load>caps&&Q4.spawns.length>1){
   const slot=Q4.spawns.shift();
   deferred.push(slot.type);load-=cost(slot.type);
  }
  if(deferred.length)Q4.waves.unshift(deferred);
  Q4.waves=Q4.waves.flatMap(w=>wavesFor(w,rank,false));
 }
 const queue=q4QueueWave;
 q4QueueWave=function(list){
  const start=Q4.spawns.length,out=queue.apply(this,arguments);
  if(!isActive())return out;
  const slots=Q4.spawns.slice(start);
  if(++room.wave===1&&room.fixed)room.leads=slots;
  // Pair the ward with its guard within actual link range. Place a source
  // of infection on a clear approach to the victim, never on the player.
  const ward=slots.find(e=>e.type==='nhieu'),zombie=slots.find(e=>e.type==='zombie64');
  const anchor=ward?slots.find(e=>e.type==='mai'):zombie&&room.task?.person;
  const mover=ward||zombie;
  if(anchor&&mover){
   const gap=ward?105:175;
   let best=Infinity;
   for(const [x,y] of Q4.cells){
    const p={x,y},d=dist(anchor,p),score=Math.abs(gap-d);
    if(d<75||d>gap+65||score>=best||dist(player,p)<202||dist(START,p)<222)continue;
    if(!clearAt(x,y,20)||!visible(anchor,p)||slots.some(a=>a!==mover&&dist(a,p)<70))continue;
    if(dist(p,G.Q80Streets?.current()?.point||START)<88)continue;
    best=score;mover.x=x;mover.y=y;
   }
  }
  return out;
 };
 function compose(s,d,kind,record){
  const k=packFor(s,d),pair=config.packs[k][1],rank=ldContract.ri;
  const infection=G.Q64Infection.state;
  const outbreak=kind==='aid'||kind==='alarm';
  const locals=Q4.spawns.map(v=>v.type).concat(Q4.waves.flat()).filter(t=>
   G.Q62Hem?.byId[t]||s.sg&&['vo','kim','mai','nhieu'].includes(t));
  const line=pair.slice(0,s.kill);
  const byZone=['ca-phe','trieu-cuong','hu-tieu','ba-gac'][s.zone];
  while(line.length<s.kill){
   const index=line.length;
   const light=rank<2?['crawler','banh-trang','ca-phe']:['crawler','vo','bat','fly',byZone];
   line.push(index===2&&(outbreak||infection.seeded)?'zombie64':
    (index===2||s.sg&&index===3)&&rank>=2&&locals.length?locals.pop():q4Pick(light.filter(t=>t!==line.at(-1))));
  }
  if(infection.seeded&&!line.includes('zombie64'))line[line.length-1]='zombie64';
  if(outbreak){infection.seeded=true;infection.cap=1}
  if(infection.seeded){infection.cap=Math.min(1,infection.cap);record.infection=true}
  G.Q81Atlas?.populate(line,s,d,history);
  Q4.spawns=[];Q4.waves=wavesFor(line,rank,true);
  // A clue can hold the initial wave. Keep it in the normal queue to
  // prevent premature dialogue, stage completion or a hidden reward.
  if(kind!=='listen'&&kind!=='trace'&&s.route786?.id!=='meteor')q4QueueWave(Q4.waves.shift());
  if(rank<2||kind||infection.seeded||routeEvent(s.route786?.id))s.pattern=null;
  room.pack=k;record.packs.push(k);
 }
 // Restrict points to the same flood as the escape gate. Prefer a visible
 // walkable approach, separate from loot, shops and the district landmark.
 function point(fraction,avoid=[]){
  const R=Q4.R,x0=R.x0+(R.x1-R.x0)*fraction;
  const y0=R.y0+(R.y1-R.y0)*(.28+.44*q4R());
  const landmark=G.Q80Streets?.current()?.point;
  let best=null,score=Infinity;
  const stuff=[...crystals,...specimens,...heals,...ldLocations,...avoid];
  for(const [x,y] of Q4.cells){
   const p={x,y},base=Math.hypot(x-x0,y-y0);
   if(base>=score||!clearAt(x,y,22)||dist(p,START)<130||dist(p,EXIT)<100)continue;
   const value=base+(landmark&&dist(p,landmark)<110?700:0)+(stuff.some(q=>dist(p,q)<76)?300:0)+
    (avoid.some(q=>dist(p,q)<190)?450:0);
   if(value<score){
    const path=u4FindPath(START,p);
    if(!path||!u4LineClear(path.at(-1)||START,p))continue;
    score=value;best=p;
   }
  }
  return best||q4Spot(150,stuff);
 }
 function startTask(kind){
  const first=point(.42);
  const steps=['power','trace','pulse'].includes(kind)?[first,point(.72,[first])]:[first];
  return {kind,steps,target:first,index:0,progress:0,done:false,age:0,
   wait:['aid','evac','alarm'].includes(kind),escort:false,paid:false,radius:kind==='pulse'?95:76};
 }
 function enter(s,i){
  room=null;
  const c=ldContract,d=describe(c);
  if(!d||!ldAccepted||training()||s.practice||s.dem||s.song!=null||s.special){run=null;return}
  if(i===0||run?.contract!==c||run.plan!==Q4.plan){
   const record={rank:c.rank,id:d.id,title:c.title,event:c.evt,packs:[]};
   run={contract:c,plan:Q4.plan,record,weak:false,bonus:false};
   history=[record,...history].slice(0,8);
  }
  if(s.boss)return;
  const kind=d.tasks[i];
  room={spec:s,age:0,rest:0,wave:0,fixed:!i&&!!d.first,dodges:G.Q76Beat?.count||0,task:kind?startTask(kind):null};
  compose(s,d,kind,run.record);save();
  if(kind==='guide')resident(room.task);
 }
 function resident(t){
  // Draw a real district resident. Only the outbreak victim can be bitten.
  const actor=G.Q444_SAIGON_PACK?.actors?.find(a=>a.role!=='explorer');
  if(!actor){t.kind='recover';return}
  const p=t.target,person=t.person={...p,w:10,d:5,h:58,solid:false,kind:'lwNPC',
   lw:{actor,homeX:p.x,homeY:p.y,role:'vendor',phase:0,panic:0,contact:0,face:1}};
  buildings.push(person);
  const L=G.Q444LivingWorld.state;
  L.seen.add(person);
  if(t.kind==='aid')L.npcs.push(person);
  t.target=person;
 }
 const notice=(s,n=2.5)=>G.Q80?.notice(s,n);
 function rescue(t){
  const p=t.person,L=G.Q444LivingWorld.state;
  const index=L.npcs.indexOf(p);
  if(index>=0)L.npcs.splice(index,1);
  if(t.kind==='aid'){
   ldResearch++;notice('Đã cứu người · +1 nghiên cứu khi về');
   finish(t);return;
  }
  t.escort=true;t.target=EXIT;t.trail=[];
  p.lw.role='walk';p.lw.panic=0;
  notice('Dẫn người tới cổng');
 }
 function follow(t,dt){
  // Follow the player's walkable trail, including turns around buildings.
  const p=t.person,q=t.trail.at(-1)||p;
  if(dist(player,q)>8)t.trail.push({x:player.x,y:player.y});
  let amount=dt*226;
  p.lw.moving=false;
  while(t.trail.length&&amount>0&&(dist(player,p)>36||t.trail.length>6)){
   const to=t.trail[0],d=dist(p,to),step=Math.min(amount,d);
   p.lw.moving=true;
   if(d>0){
    p.lw.face=(to.x-p.x)*IX+(to.y-p.y)*IY<0?-1:1;
    p.x+=(to.x-p.x)*step/d;p.y+=(to.y-p.y)*step/d;
   }
   if(step>=d)t.trail.shift();
   amount-=step;
  }
  if(dist(p,EXIT)<109&&dist(player,EXIT)<64)finish(t);
 }
 const taskTitles={trace:'Lần dấu chân',listen:'Tìm máy thu',guide:'Hộ tống cư dân',evac:'Sơ tán cư dân',
  recover:'Thu mẫu nhiễm',aid:'Cứu cư dân',power:'Nạp trạm',guard:'Giữ trạm',alarm:'Phát cảnh báo',pulse:'Khớp sóng'};
 function finish(t){
  if(t.done)return;
  const p=t.target;
  ring(p.x,p.y,'#91ffd5',54,.44);
  sound(735,.22,'triangle',.04);
  if(U4.pathGoal===p)u4Cancel();
  if(++t.index<t.steps.length){
   t.target=t.steps[t.index];t.progress=0;t.paid=false;
   return;
  }
  t.done=true;
  if(t.kind==='pulse'&&!run.bonus){
   run.bonus=true;ldSecret+=2;
   const fast=t.age<=18;
   if(fast)ldResearch+=2;
   notice('Khớp sóng · +2 tinh thể'+(fast?' và +2 nghiên cứu':'')+' khi về',3);
  }else if(['guard','alarm'].includes(t.kind)){
   for(const e of enemies)if(!e.dead&&dist(e,p)<215&&visible(e,p)){
    e.marked=Math.max(e.marked,4);e.stun=Math.max(e.stun,1.25);
   }
   ring(p.x,p.y,'#91ffd5',215,.56);notice('Trạm phát sóng · Choáng dị thể gần đó');
  }else if(t.kind!=='aid')notice('Đã xong · '+taskTitles[t.kind],1.6);
 }
 const step=update,oldClear=q4StageClear,nextWave=q4NextWave,nav=u4NavTarget,need=q4Need;
 const waveLine=q4WaveLine;
 q4WaveLine=function(s){
  const line=waveLine.apply(this,arguments);
  if(!isActive())return line;
  if(room.wave===1)return 'Có tiếng động · Dị thể lộ diện!';
  if(Q4.spawns.some(p=>p.type==='zombie64'))return 'Đợt '+room.wave+' · Ngăn xác sống cắn dân!';
  return line.replace('Đợt 2','Đợt '+room.wave);
 };
 q4NextWave=function(){
  if(!isActive())return nextWave.apply(this,arguments);
  const t=liveTask();
  if(room.spec.route786?.id==='meteor'&&!room.wave&&!room.age)return false;
  if(t&&['listen','trace'].includes(t.kind)&&!t.index)return false;
  // A single, costed wave at a time. Do not skip the spawn indicator or
  // call for reinforcements during a conversion, ambush or optional hunt.
  if(enemies.some(e=>!e.dead)||room.rest>0||G.Q64Meteor?.active)return false;
  if(t?.wait){
   t.wait=false;
   if(t.kind!=='alarm')resident(t);
   notice(t.kind==='alarm'?'Có nguồn lây · Giữ trạm phát!':'Có người kêu cứu!');
  }
  return true;
 };
 q4StageClear=function(){return !liveTask()&&oldClear.apply(this,arguments)};
 function taskGoal(t){
  const pos=' '+(t.index+1)+'/'+t.steps.length;
  if(t.escort)return 'Dẫn người tới cổng';
  switch(t.kind){
   case 'guide':case 'evac':return 'Đón cư dân';
   case 'aid':return t.person?.lw.gripped64?'Đánh xác sống cứu người':'Cứu cư dân';
   case 'recover':return 'Thu mẫu nhiễm';
   case 'listen':return 'Tìm máy thu';
   case 'trace':return 'Lần dấu'+pos;
   case 'guard':case 'alarm':return 'Giữ trạm '+Math.floor(t.progress)+'/4s';
   case 'power':return 'Nạp'+pos+' · '+Math.floor(t.progress*25)+'%';
   case 'pulse':return 'Giữ vòng'+pos+' · '+Math.ceil(Math.max(0,3-t.progress))+'s';
  }
 }
 q4Need=function(){
  const t=liveTask();
  return t&&!t.wait?taskGoal(t):need.apply(this,arguments);
 };
 // The expanded task list and its pin control share the same destination as
 // the compact objective. Do not rewrite contract quotas or bonus checks.
 const objectives=u4Objectives,objTarget=u4ObjTarget;
 u4Objectives=function(){
  const rows=objectives.apply(this,arguments),t=isActive()&&room.task;
  if(t&&!t.wait)rows.push({label:taskTitles[t.kind],have:t.index,need:t.steps.length});
  return rows;
 };
 u4ObjTarget=function(label){
  const t=liveTask();
  return t&&!t.wait&&label===taskTitles[t.kind]?t.target:objTarget.apply(this,arguments);
 };
 u4NavTarget=function(){
  const t=liveTask();
  if(t&&!t.wait&&(U4.pin==null||U4.pin===objectives().length)){
   return {t:t.target,label:taskTitles[t.kind],goal:taskGoal(t)};
  }
  return nav.apply(this,arguments);
 };
 function tick(t,dt){
  if(t.wait)return;
  t.age+=dt;
  if(t.escort){follow(t,dt);return}
  if(t.kind==='aid'&&t.person&&!buildings.includes(t.person)){
   t.kind='recover';t.target=t.steps[0];
   notice('Cư dân đã nhiễm · Lấy mẫu thay thế');
  }
  const actor=G.Q80.contributor(t.target,t.radius,visible);
  if(t.kind==='pulse'&&!actor&&t.age>2){
   const h=party[active];
   // Natural recovery is 18 EN/s. Leave enough for one escape dash.
   h.energy=Math.max(Math.min(h.energy,18),h.energy-dt*34);
  }
  if(!actor)return;
  switch(t.kind){
   case 'aid':case 'guide':case 'evac':
    if(!t.person.lw.gripped64)rescue(t);
    break;
   case 'power':{
    const h=actor.stats;
    if(!t.paid&&G.Q76Beat?.count>room.dodges){
     room.dodges=G.Q76Beat.count;t.paid=true;notice('Né chuẩn · Nạp miễn phí',1.4);
    }else if(!t.paid&&h.energy>=42){h.energy-=24;t.paid=true;notice('−24 EN · Nạp nhanh',1.4)}
    t.progress+=dt*(t.paid?4:1);
    if(t.progress>=4)finish(t);
    break;
   }
   case 'guard':case 'alarm':case 'pulse':
    t.progress+=dt;
    if(t.progress>=(t.kind==='pulse'?3:4))finish(t);
    break;
   default:finish(t);
  }
 }
 update=function(dt){
  const before=room,playing=mode==='play'&&!document.hidden;
  const result=step.apply(this,arguments);
  if(!playing||mode!=='play'||room!==before||!isActive()||dt<=0)return result;
  const t=liveTask();
  room.age+=dt;
  room.rest=enemies.some(e=>!e.dead)?(party[active].hp<party[active].maxhp*.35?1.45:.55):Math.max(0,room.rest-dt);
  if(t)tick(t,dt);
  if(ldContract.rank==='E'&&!run.weak&&enemies.some(e=>e.weak80)){
   run.weak=true;ldSecret++;notice('Trúng điểm yếu · +1 tinh thể khi về');
  }
  if(G.Q64Meteor?.active&&!run.record.meteor){run.record.meteor=true;save()}
  return result;
 };
 const render=draw;
 draw=function(){
  const result=render.apply(this,arguments),t=liveTask();
  if(!t||t.wait||mode!=='play'||U4.expanded||t.escort)return result;
  const p=t.target,[x,y]=pr(p.x,p.y,0),r=t.radius*IZOOM;
  const pulse=t.kind==='pulse',color=pulse?'#ffd978':'#9effcb';
  const total=pulse?3:4;
  ctx.save();
  ctx.lineWidth=2;ctx.strokeStyle=color;ctx.fillStyle=pulse?'#f2bb381e':'#86fad719';
  ctx.beginPath();ctx.ellipse(x,y,r,r*.5,0,0,Math.PI*2);ctx.fill();ctx.stroke();
  if(t.progress>0){
   ctx.lineWidth=5;ctx.beginPath();
   ctx.ellipse(x,y,r,r*.5,0,-Math.PI*.5,Math.PI*(2*t.progress/total-.5));ctx.stroke();
  }
  if(pulse&&!G.Q4J?.state.reduce){
   ctx.globalAlpha=.38;
   const wave=r*(1+(.98-t.age%1)*.55);
   ctx.beginPath();ctx.ellipse(x,y,wave,wave*.5,0,0,Math.PI*2);ctx.stroke();
  }
  ctx.restore();return result;
 };
 G.Q80Director={assign,describe,config,source,enter,afterRoute,active:isActive,busy,allowRoute,allowInfection,canMeteor,
  get state(){return isActive()?room:null},get history(){return history.slice()}};
})();

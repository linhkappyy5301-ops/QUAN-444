// QUẬN 444 • Ngã rẽ Phường Rỉ Sét
(()=>{
 'use strict';
 const G=globalThis,box=document.createElement('dialog'),signal=document.createElement('div');
 box.id='route786';box.className='routeCompact786';box.setAttribute('aria-labelledby','title786');
 signal.id='signal786';signal.hidden=true;signal.setAttribute('role','status');
 document.body.append(box,signal);
 const advance=q4Advance,step=update,paint=draw,objectives=ldObjective;
 const hero=()=>party[active],eligible=()=>mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&Q4.spec&&!q4Final()&&
   !Q4.spec.practice&&!Q4.spec.do99&&!G.Q59Tap?.active&&!G.Q444StreetHub?.active;
 const key='q444-routes-recent-1';
 let recent=[],pair=null,shown=false,elapsedClear=0,discount=0,delta=0,task=null;
 try{const a=JSON.parse(Q98Save.local.getItem(key));if(Array.isArray(a))recent=a.slice(0,4)}catch{}
 const perks={
  satnung:'+18% sát thương',aomua:'+25 HP tối đa và hồi 25 HP',deplao:'+12% tốc độ chạy',
  dasat:'Giảm 15% sát thương nhận vào',radio:'+35% hồi năng lượng',comsuon:'Hồi 1 HP mỗi 2 giây',
  giosong:'Lướt nhanh hồi, tốn ít năng lượng',timdap:'Tích lực +35% · Biến hình lâu hơn 3 giây',
  denpin:'Đòn đầu lên mỗi quái mạnh hơn 50%',kimthu:'Hạ quái gây nổ lan 14 sát thương'
 };
 const maps={
  cho:[0,2,['stall','hall']],xe:[0,0,['power']],ong:[1,1,['pump']],san:[0,0,['chungcu']],
  ray:[0,3,['container']],bat:[0,2,['stall']],kenh:[0,0,['tower']]
 };
 const odds={hunters:35,drain:45,shadow:60};
 const reliefRoute=a=>['repair','market','rice','bandage','plate','film'].includes(a.id);
 const rate=n=>Math.max(1,Math.round(ldContract.coins*n/100));
 const signed=n=>n>0?'+'+n:n<0?'−'+(-n):'±0';
 function choices(next){
  const fixed=next.boss||next.dem||next.relay||ldContract.dem||ldContract.a5||ldContract.special||
    next.song!=null||ldContract.song!=null||next.special;
  const h=hero(),low=h.hp/h.maxhp<.4,z=Q4.zone,r=ldContract.ri??Math.max(0,LD_RANKS.indexOf(ldContract.rank));
  const pool=[],less=Math.min(2,Math.max(0,next.kill-1));
  const add=(id,type,name,sub,perk,pay,opts={})=>{
   if(G.Q80Director?.allowRoute(next,id)===false)return;
   if((perk==='giosong'&&Q4K.dash)||(perk==='denpin'&&Q4K.first))return;
   pool.push({id,type,name,sub,perk,pay,weight:1,...opts});
  };
  // Only the hero can change on authored maps. Preserve the scene, wave, boss and exit.
  add('plate','guard','Gò giáp cùng chú Tư','Bọc thêm sắt trước khi đi tiếp.','dasat',0,{weight:low?2:1});
  add('rice','rest','Ghé quán cơm sườn','Ăn một đĩa nóng, hồi thêm 35 HP.','comsuon',-rate(5),{heal:35,weight:z===2?3:1});
  add('repair','guard','Ghé tiệm sửa xe',fixed?'Chú thợ siết lại đế giày cho cả chuyến.':'Băng qua bãi giữ xe, đi vòng tránh 1 quái.','deplao',-rate(4),fixed?{}:{map:'xe',count:-Math.min(1,less),weight:z===0?2:1});
  add('iron','rush','Rèn vũ khí bằng máu','Đổi 12 HP lấy một lưỡi thép đỏ.','satnung',rate(6),{cost:12,weight:r>=3?2:1});
  add('bandage','rest','Tạt vào trạm y tế','Cô y tá còn một cuộn băng sạch.','aomua',-rate(7),{weight:fixed?2:.4});
  add('film','guard','Nhờ Dũng soi âm bản','Lộ điểm yếu của từng dị thể.','denpin',0);
  if(!fixed){
   if(G.Q81Atlas?.ordinary(ldContract)){
    const variants=[
     ['phao81','guard','Bám phà qua bến','Nước đẩy cả bầy. Lướt cắt dòng triều.','giosong',6],
     ['mai81','rush','Băng qua sân thượng','Chạy xuôi gió để đuổi kịp Diều Đứt.','deplao',7],
     ['cho81','guard','Che bạt chợ mưa','Dụ quái vào vũng nước sắp phóng điện.','radio',6],
     ['lo81','rush','Qua lò đúc Rỉ Sét','Né lửa đỏ. Vỉ nguội màu xanh hồi EN.','satnung',9],
     ['rap88','guard','Suất khuya ở rạp Ma Mị','Quái bị đèn chiếu đánh dấu nhận thêm 25% sát thương.','kimthu',6],
     ['lan88','rush','Gióng trống lò lân Xóm Vọng','Bước lên mặt trống để hất văng và làm choáng cả bầy.','timdap',7],
     ['da88','guard','Lách qua xưởng đá cây','Lướt qua vỉ lạnh viền vàng để dụ quái vào băng.','dasat',6],
     ['bong88','rush','Bứt tốc ở sân rổ chân cầu','Qua vạch tiếp sức để hồi lượt lướt và nhận 18 EN.','deplao',7]
    ];
    for(const [id,type,title,hint,perk,pct] of variants){
     if(Q4.plan.slice(0,next.i).some(s=>s.theme===id))continue;
     add(id,type,title,hint,perk,rate(pct),{map:id,weight:G.Q81Atlas.maps[id].zone===z?3.6:1.7});
    }
   }
   add('rush','rush','Lao thẳng vào ổ quái','Thêm 2 quái. Chúng ra đòn dồn dập hơn.','satnung',rate(16),{count:2,weight:2+r/3});
   add('market','rest','Ghé cô Tư ở chợ đêm','Sang chợ Rỉ Sét, bớt '+less+' quái.','aomua',-rate(8),{map:'cho',count:-less,weight:z===2?5:2.7});
   add('rescue','guard','Chạy về phía tiếng kêu','Đến gần cứu người ở sân chung cư trong 35 giây.','dasat',0,{map:'san',bonus:rate(14),weight:z===0?3:2});
   add('shadow','rush','Bám theo bóng đen','60% gặp Mai Sắt dị biến ở đường ray. Hạ nó để lĩnh thưởng.','kimthu',0,{map:'ray',bonus:rate(20),weight:z===3?3:1.6});
   add('hunters','rush','Đi cùng nhóm thợ săn','Họ bắn yểm trợ. Có '+odds.hunters+'% nguy cơ bị 2 quái phục kích.','timdap',rate(9),{weight:1.7+r/4});
   add('drain','guard','Chui xuống đường cống','Đi tắt, bớt '+less+' quái. Có '+odds.drain+'% nguy cơ bị 2 con vồ.','giosong',0,{map:'ong',count:-less,weight:z===1?4:2});
   add('radio','guard','Dò tần số','Tìm 2 nguồn phát bên kênh trong 40 giây để nhận thưởng.','radio',0,{map:'kenh',bonus:rate(15),weight:z===1?3:2});
   if(!G.Q64Meteor?.state?.spent&&G.Q64Meteor?.force)
    add('meteor','rush','Đuổi theo sao băng','Săn sao trong 30 giây. Thắng nhận xu săn và 1 tiêu bản.','timdap',0,{map:'bat',weight:.65+r*.35});
  }
  const list=pool.filter(a=>!a.cost||h.hp>a.cost);
  function pick(candidates){
   const fresh=candidates.filter(a=>!recent.includes(a.id)),last=candidates.filter(a=>!recent.slice(0,2).includes(a.id));
   const group=fresh.length?fresh:last.length?last:candidates;
   const weights=group.map(a=>a.weight*(a.map&&a.map===Q4.spec.theme ? .35:1)*
      (Q4K.picks[a.perk]? .48:1)*(low&&a.type==='rush'?.45:1));
   let t=Math.random()*weights.reduce((x,y)=>x+y,0);
   return group.find((_,i)=>(t-=weights[i])<0)||group[0];
  }
  const encounter=a=>['rescue','radio','shadow','hunters','meteor','drain'].includes(a.id);
  let first,second,contrast=false;
  // Same route mechanics, two legible purposes. A normal hunt always offers
  // preparation / a shorter room OR a voluntary challenge. Keep authored
  // routes, bosses, special duties, story and arena on their original draw.
  if(!fixed&&!ldContract.arena999&&!ldContract.gate22&&!ldContract.practice&&!ldContract.do99){
   const relief=list.filter(a=>['repair','market','rice','bandage','plate','film'].includes(a.id));
   const short=relief.filter(a=>a.count<0);
   first=pick(low?relief.filter(a=>a.type==='rest'):short.length?short:relief);
   const challenge=list.filter(a=>!relief.includes(a)&&a.perk!==first.perk);
   if(challenge.length){
    // Preserve the native event and environmental variants. Prefer a real
    // encounter without making the same event mandatory every time.
    second=pick(challenge.map(a=>({...a,weight:a.weight*(encounter(a)?1.65:1)})));
    first={...first,approach:low?'HỒI SỨC':first.count<0?'LỐI NGẮN':'CHUẨN BỊ'};
    second={...second,approach:'MẠO HIỂM'};
    contrast=true;
   }
  }
  if(!contrast){
   first=pick(low?list.filter(a=>a.type==='rest'):list);
   const other=list.filter(a=>a.type!==first.type&&a.perk!==first.perk);
   const events=other.filter(encounter);
   second=pick(!fixed&&!encounter(first)&&events.length?events:other);
  }
  const evidence=G.QReview444?.snapshot()?.photo?.livingEvidence;
  // Only a normal hunt route, no boss/story/special/preparation-only override.
  if(!fixed&&contrast&&hero().hp/hero().maxhp>=.65&&!q4StoryRoute(ldContract)&&evidence?.status==='ready'&&evidence.v===1){
   const target=evidence.choice==='chusau'?'film':evidence.choice==='pho'?'repair':null;
   const option=list.find(a=>a.id===target);
   if(option&&!(option.count===0&&target==='repair')){
    first={...option,approach:target==='film'?'ẢNH HIỆN TRƯỜNG':'LỐI ĐÃ BÁO',livingEvidence:evidence.proof};
    const alternatives=list.filter(a=>a.id!==first.id&&a.perk!==first.perk&&!reliefRoute(a));
    if(!alternatives.some(a=>a.id===second.id)&&alternatives.length)second={...pick(alternatives),approach:'MẠO HIỂM'};
   }
  }
  recent=[first.id,second.id,...recent].slice(0,4);
  try{Q98Save.local.setItem(key,JSON.stringify(recent))}catch{}
  // Stable positions teach the choice without another tutorial.
  return contrast?[first,second]:Math.random()<.5?[first,second]:[second,first];
 }
 function pay(n){ldEventBonus+=n;delta+=n}
 // Chỉ cộng tiền đã chốt. Tiền cứu người, truy sóng, săn dị biến còn phải đợi resolve.
 G.Q140Route=Object.freeze({read(c){
  if(!c||c!==ldContract||!Q4.plan)return null;
  const legs=Q4.plan.slice(0,Q4.idx+1).filter(s=>s.route786);
  if(!legs.length)return null;
  return {last:legs.at(-1).route786.name,count:legs.length,delta};
 }});
 // Preserve the original quota unless a shortcut actually removes required enemies.
 ldObjective=function(c,progress){
  const rows=objectives.apply(this,arguments);
  if(discount&&(c??ldContract)===ldContract&&ldAccepted){
   const goal=rows.find(o=>o.label==='Hạ dị thể');
   if(goal)goal.need=Math.max(0,goal.need-discount);
  }
  return rows;
 };
 // Keep only the choice, one consequence and the actual settlement amount.
 // The ledger still uses the full native name and all existing perk fields.
 const shortNames={plate:'Gò giáp',rice:'Quán cơm sườn',repair:'Tiệm sửa xe',iron:'Rèn bằng máu',bandage:'Trạm y tế',film:'Soi âm bản',
  phao81:'Bến phà',mai81:'Sân thượng',cho81:'Chợ mưa đèn',lo81:'Lò đúc Rỉ Sét',rap88:'Rạp Ma Mị',lan88:'Lò lân Xóm Vọng',da88:'Xưởng đá cây',bong88:'Sân rổ chân cầu',rush:'Ổ quái',market:'Chợ đêm',rescue:'Cứu cư dân',shadow:'Bám bóng đen',hunters:'Nhóm thợ săn',drain:'Đường cống',radio:'Dò sóng',meteor:'Sao băng'};
 const kind={rush:'TẤN CÔNG',guard:'CHUẨN BỊ',rest:'HỒI SỨC'};
 const shortEffect=a=>{
  const less=a.count<0?'−'+(-a.count)+' quái':'';
  switch(a.id){
   case 'rice':return 'Hồi '+a.heal+' HP · Hồi dần';
   case 'bandage':return '+25 HP tối đa · Hồi 25 HP';
   case 'repair':return [less,'+12% tốc độ'].filter(Boolean).join(' · ');
   case 'market':return [less,'+25 HP tối đa, hồi 25 HP'].filter(Boolean).join(' · ');
   case 'iron':return '−'+a.cost+' HP · +18% sát thương';
   case 'plate':return 'Giảm 15% sát thương nhận';
   case 'film':return 'Đòn đầu +50% sát thương';
   case 'rush':return '+'+a.count+' quái · +18% sát thương';
   case 'rescue':return 'Cứu người trong 35 giây';
   case 'shadow':return '60% gặp Mai Sắt dị biến';
   case 'hunters':return 'Yểm trợ hoặc '+odds.hunters+'% phục kích';
   case 'drain':return [less,odds.drain+'% phục kích'].filter(Boolean).join(' · ');
   case 'radio':return 'Tìm 2 tín hiệu / 40 giây';
   case 'meteor':return 'Săn sao / 30 giây · +1 tiêu bản nếu thắng';
   case 'phao81':return 'Lướt cắt dòng triều';
   case 'mai81':return 'Chạy xuôi gió · +12% tốc độ';
   case 'cho81':return 'Dụ quái vào vũng điện';
   case 'lo81':return 'Né lửa · Vỉ nguội hồi EN';
   case 'rap88':return 'Đèn chiếu · Quái nhận +25% sát thương';
   case 'lan88':return 'Gõ trống làm choáng quái';
   case 'da88':return 'Dụ quái lên vỉ lạnh';
   case 'bong88':return 'Qua vạch hồi lướt, +18 EN';
   default:return perks[a.perk]||'';
  }
 };
 function recommended(items){
  const ratio=hero().hp/hero().maxhp,novice=(LD.completed||0)<3;
  const recovery=items.findIndex(a=>a.heal>0||a.perk==='aomua');
  if(ratio<.65&&recovery>=0)return recovery;
  const safe=items.findIndex(a=>a.approach&&a.approach!=='MẠO HIỂM');
  const gain=items.findIndex(a=>a.approach==='MẠO HIỂM'&&(a.bonus>0||a.pay>0||a.id==='meteor'));
  if(!novice&&ratio>=.8&&gain>=0)return gain;
  if(safe>=0)return safe;
  const guard=items.findIndex(a=>a.type==='guard'||a.type==='rest');
  return guard>=0?guard:0;
 }
 const escapeAttr=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 function card(a,i,rec){
  const xu=a.bonus?'Xong việc +'+a.bonus+' xu':a.pay?signed(a.pay)+' xu khi thắng':a.id==='meteor'?'Thưởng nếu bắt được':'Không đổi tiền kèo';
  const type=a.approach||kind[a.type],desc=shortEffect(a),title=shortNames[a.id]||a.name;
  return '<button type="button" data-route="'+i+'" data-action="'+a.id+'" class="'+a.type+'"'+(rec?' data-recommended="true"':'')+
   ' title="'+escapeAttr(a.sub+' · '+perks[a.perk])+'">'+G.Q98Turn.plate(a,hero())+
   (rec?'<span class="recommend786">Khuyên chọn</span>':'')+
   '<span class="line786"><b>'+type+'</b><kbd>'+(i+1)+'</kbd></span><strong>'+title+'</strong><small>'+desc+'</small><em>'+xu+'</em></button>';
 }
 function show(){
  if(box.open||!eligible()||document.querySelector('dialog[open]')||G.Q64Meteor?.active)return;
  const next=Q4.plan[Q4.idx+1];
  if(!pair)pair={room:Q4.spec,next,items:choices(next)};
  shown=true;signal.hidden=true;clearKeys();u4Cancel();mode='route786';
  const rec=recommended(pair.items);
  box.innerHTML='<header><span>ẢI '+(Q4.idx+1)+' / '+Q4.plan.length+'</span><b>'+Math.ceil(hero().hp)+' / '+hero().maxhp+' HP</b></header>'+
   '<h2 id="title786">'+(next.boss?'Chuẩn bị gặp trùm':G.Q72Life?.guidedHunt?.()?'Chọn 1 trong 2 lối đi':'Đi đâu tiếp?')+'</h2>'+
   '<p>'+(pair.items.some(a=>a.livingEvidence)?'Bằng chứng của Dũng mở một lối riêng cho kèo này.':'Nâng cấp giữ hết kèo.')+'</p>'+
   '<section>'+pair.items.map((a,i)=>card(a,i,i===rec)).join('')+'</section>'+
   '<footer><span>'+(delta?'Lộ trình khi thắng <b>'+signed(delta)+' xu</b>':'Chốt tiền khi thắng kèo')+'</span><button class="stay98" type="button"><kbd>Esc</kbd> Ở lại ải</button></footer>';
  G.Q78Hem?.offer(box);
  const aid=box.querySelector('#perks77');
  if(aid?.parentNode){const extra=document.createElement('details'),name=document.createElement('summary');extra.className='routeAid786';name.textContent='Trợ lực (tùy chọn)';extra.append(name);aid.before(extra);extra.append(aid)}
  box.showModal();
  if(G.Q72Life?.sideAvailable()){
   const work=document.createElement('button');work.type='button';work.id='extra794';
   work.textContent='Giữa ải · Săn ảnh hoặc đào B3';
   work.onclick=()=>G.Q72Life.fieldStart(work);
   box.querySelector('p').replaceWith(work);
  }
  (box.querySelector('[data-recommended]')||box.querySelector('[data-route]')).focus({preventScroll:true});
 }
 function close(){box.close();clearKeys();mode='play';last=0}
 function choose(i){
  if(!box.open||mode!=='route786'||!pair||pair.room!==Q4.spec)return;
  const {next,items}=pair,a=items[i];
  if(!a)return;
  const perk=Q4K.api.PERKS.find(p=>p.id===a.perk);
  const proof=items.find(r=>r.livingEvidence)?.livingEvidence;
  if(proof&&!G.QReview444.change('living-evidence:used:'+proof,d=>{const ev=d.photo?.livingEvidence;if(ev?.status!=='ready'||ev.proof!==proof)return false;d.photo.livingEvidence={...ev,status:'used',route:a.id,followed:!!a.livingEvidence};return true}))return;
  close();
  if(a.map){
   const m=G.Q81Atlas?.maps[a.map];
   const [z,zone,kinds]=m?[0,m.zone,m.kinds]:maps[a.map];
   delete next.sg;
   Object.assign(next,{z,zone,theme:a.map,kinds:kinds.slice(),kiosk:null,down:!z&&Q4.plan[next.i+1]?.z===1});
  }
  if(a.count)next.kill+=a.count;
  const available=Q4.plan.reduce((n,s)=>n+(s.boss?2:s.kill),0);
  discount=Math.max(0,(ldContract.k||0)-available);
  if(a.cost)hero().hp=Math.max(1,hero().hp-a.cost);
  if(a.heal)hero().hp=Math.min(hero().maxhp,hero().hp+a.heal);
  next.route786=a;
  pay(a.pay);perk.on();Q4K.picks[perk.id]=(Q4K.picks[perk.id]||0)+1;
  advance();
 }
 box.onclick=e=>{if(e.target.closest('.stay98')){close();return}const b=e.target.closest('[data-route]');if(b)choose(+b.dataset.route)};
 box.onclose=()=>{if(mode==='route786'&&!box.open){clearKeys();mode='play';last=0}};
 box.oncancel=e=>{e.preventDefault();close()};
 G.addEventListener('keydown',e=>{
  if(!box.open||G.Q72Life?.sideOpen())return;
  e.stopImmediatePropagation();
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();box.querySelector('[data-route="'+(['ArrowUp','ArrowLeft'].includes(e.key)?0:1)+'"]').focus();return}
  if(/^[12]$/.test(e.key)){e.preventDefault();if(!e.repeat)choose(+e.key-1)}
  else if(e.key==='Escape'){e.preventDefault();close()}
  else if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault();
 },true);
 q4Advance=function(){
  if(box.open)return;
  if(!eligible())return advance.apply(this,arguments);
  if(q4StageClear())show();
 };
 function report(text,seconds=3){
  task.message=text;task.until=task.age+seconds;
 }
 function resolve(text,bonus=0){
  if(task.done)return;
  task.done=true;task.target=null;
  if(bonus){pay(bonus);G.Q79News?.route(task.a.id,bonus)}
  report(text+(bonus?' · +'+bonus+' xu khi thắng':''),3);
  sound(bonus?850:425,.24,'triangle',.04);
 }
 function ambush(){
  Q4.waves.push(['vo','pounce']);
  G.Q79News?.route(task.a.id,0);
 }
 const makeEnemy=q4Enemy;
 q4Enemy=function(type,x,y,k){
  const e=makeEnemy.apply(this,arguments),slot=task?.slot;
  if(slot&&type==='mai'&&x===slot.x&&y===slot.y){
   task.target=e;task.slot=null;
   e.max=e.hp=Math.round(e.max*1.8);
   e.rare786=true;
  }
  return e;
 };
 function start(a){
  const t=task={a,age:0,pulse:2.4,until:0,done:false};
  switch(a.id){
   case 'rescue':{
    const residents=G.Q444LivingWorld.state.npcs;
    t.target=residents.filter(b=>b.lw&&!b.lw.gripped64).sort((a,b)=>dist(b,START)-dist(a,START))[0];
    if(!t.target){
     const actor=G.Q444_SAIGON_PACK?.actors?.find(a=>a.role!=='explorer');
     if(!actor){resolve('Dân đã sơ tán');break}
     const p=q4Spot(160);
     t.target={...p,w:10,d:5,h:58,solid:false,kind:'lwNPC',lw:{actor,homeX:p.x,homeY:p.y,role:'vendor',phase:0,panic:0,contact:0,face:1}};
     residents.push(t.target);buildings.push(t.target);
    }
    t.limit=35;t.hint='Cứu cư dân';break;
   }
   case 'radio':
    t.target=q4Spot(155);t.limit=40;t.hint='Dò sóng 1/2';t.found=0;break;
   case 'hunters':
    if(Math.random()<odds.hunters/100){ambush();resolve('Thợ săn trở mặt · Coi chừng đợt phục kích!')}
    else report('Thợ săn đang bắn yểm trợ',5);
    break;
   case 'drain':
    if(Math.random()<odds.drain/100){ambush();resolve('Tiếng chân trong cống · Có phục kích!')}
    else resolve('Lối tắt an toàn · Không ai bám theo');
    break;
   case 'shadow':
    if(Math.random()<odds.shadow/100){
     q4QueueWave(['mai']);t.slot=Q4.spawns[Q4.spawns.length-1];
     t.hint='Hạ Mai Sắt dị biến';report('Bóng đen lộ diện · Mai Sắt dị biến');
    }else resolve('Mất dấu bóng đen · Vẫn giữ nâng cấp');
    break;
   case 'meteor':t.hint='Tìm điểm sao rơi';break;
   default:resolve(a.name+' · '+perks[a.perk]);
  }
 }
 Q4.onEnter.push((s,i)=>{
  if(i===0){discount=delta=0;Q4K.api.reset()}
  shown=false;elapsedClear=0;pair=task=null;signal.hidden=true;
  if(box.open)box.close();
  G.Q80Director?.enter(s,i);
  if(s.route786){start(s.route786);G.Q80Director?.afterRoute()}
 });
 function tick(dt){
  const t=task,{id,bonus}=t.a;
  t.age+=dt;
  if(!t.done){
   if(id==='meteor'){
    const m=G.Q64Meteor;
    if(!t.started){
     if(m.active||m.force())t.started=true;
     else if(t.age>5)resolve('Sao đã vụt qua · Giữ nâng cấp');
    }
    if(t.started&&!m.active){
     if(m.state.phase==='won'){
      LD.crystals=(LD.crystals||0)+1;ldSave();resolve('Bắt được sao · +1 tiêu bản');
     }else resolve('Sao băng đã rời quận');
    }
   }else if(id==='hunters'){
    if(t.age>=t.pulse){
     const e=enemies.find(e=>!e.dead&&!e.lwSpawn&&e.hp>0);
     if(e){t.pulse=t.age+2.6;ring(e.x,e.y,'#ffdf84',30,.3);hitEnemy(e,22,false);G.Q4J?.num(e.x,e.y,64,'YỂM TRỢ','#ffdf84')}
    }
   }else if(id==='shadow'&&t.target?.dead)resolve('Hạ Mai Sắt dị biến',bonus);
   else if(t.limit){
    if(t.age>=t.limit)resolve('Hết giờ · Tiếp tục hợp đồng');
    else if(id==='rescue'&&!G.Q444LivingWorld.state.npcs.includes(t.target))resolve('Đã mất dấu cư dân');
    else if(dist(player,t.target)<62&&visible(player,t.target)&&!t.target.lw?.gripped64){
     ring(t.target.x,t.target.y,'#8dffcf',44,.4);
     if(id==='rescue'){
      t.target.lw.panic=0;
      hero().hp=Math.min(hero().maxhp,hero().hp+15);
      resolve('Cứu được người · Hồi 15 HP',bonus);
     }else if(++t.found===1){
      sound(720,.2,'triangle',.04);
      t.target=q4Spot(150,[t.target]);t.hint='Dò sóng 2/2';
     }else{
      gainCharge(35);
      G.Q444Score?.radioOnce?.();
      resolve('Đã tìm đủ hai nguồn phát  +35 biến hình',bonus);
     }
    }
   }
  }
  const msg=t.age<t.until?t.message:!t.done&&t.target?t.hint+(t.limit?' · '+Math.ceil(t.limit-t.age)+'s':''):'';
  if(signal.textContent!==msg)signal.textContent=msg;
  signal.hidden=!msg||G.Q79News?.showing('route')||!!G.Q64Meteor?.active||mode!=='play'||U4.expanded;
 }
 // Keep a moving target legible even when the camera cannot show it yet.
 draw=function(){
  const out=paint.apply(this,arguments);
  if(mode!=='play'||!task?.target||task.done||U4.expanded)return out;
  const t=task.target,[x,y]=pr(t.x,t.y,0),[u,v]=pr(player.x,player.y,0);
  ctx.save();ctx.strokeStyle='#a4ffcf';ctx.fillStyle='#a4ffcf';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(x,y,25*IZOOM,13*IZOOM,0,0,Math.PI*2);ctx.stroke();
  if(task.a.id==='radio'){
   ctx.fillRect(x-2,y-32,4,32);
   for(const r of [6,13,20]){ctx.beginPath();ctx.arc(x,y-28,r,3.86,5.56);ctx.stroke()}
  }
  if(Math.hypot(x-u,y-v)>72){
   ctx.translate(u,v);ctx.rotate(Math.atan2(y-v,x-u));ctx.beginPath();
   ctx.moveTo(55,0);ctx.lineTo(40,-8);ctx.lineTo(44,0);ctx.lineTo(40,8);ctx.closePath();ctx.fill();
  }
  ctx.restore();return out;
 };
 update=function(dt){
  if(box.open)return;
  if(mode==='play'&&Q4.spec?.route786?.id==='rush'&&!Q4.clear)q4Recovery(dt,{recovery:35});
  const out=step.apply(this,arguments);
  if(task&&mode==='play'&&ldAccepted&&!ldRewarded&&task.a===Q4.spec?.route786)tick(dt);
  else signal.hidden=true;
  if(eligible()&&Q4.clear&&!shown&&q4StageClear()&&!G.Q64Meteor?.active&&!U4.expanded){
   if(task?.limit&&!task.done)return out;
   if(task?.a.id==='meteor'&&!task.done)return out;
   if(task?.done&&task.until-task.age>1.45)return out;
   elapsedClear+=dt;
   if(!G.Q78Album?.revealing?.()&&elapsedClear>=.75&&!projectiles.some(q=>q.enemy&&q.life>0))show();
  }
  return out;
 };
})();

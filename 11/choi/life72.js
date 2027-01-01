// Quận 444 · Nhịp sống Phường Rỉ Sét. One turn is one decision, never wall time.
(()=>{
 'use strict';
 const G=globalThis,D=G.Q72Days,doc=document,by=id=>doc.getElementById(id);
 const dlg=by('life72'),quick=by('life72Open'),main=by('start');
 if(!D||!dlg||!quick||!main||!G.Q60Quick)return;
 const native=typeof dlg.showModal==='function';
 const {heroes,jobs,locals,tracks,sounds,errands}=D;
 const days=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
 const key='qt444-life-v1',rosters={hero:heroes,job:jobs,local:locals};
 const index=(n,list)=>Number.isInteger(n)&&n>=0&&n<list.length;
 const copy=o=>JSON.parse(JSON.stringify(o)),clock=()=>s.week+'/'+s.slot;
 const fresh=()=>({v:1,labels14:true,week:1,slot:0,hero:0,cash:0,art:0,rep:0,clues:0,sounds:[0],
  journal:[],bonds:{},tapes:[],items:[],mix:null,run:false,favors:0,rice85:0,work86:[0,0,0,0],encore:false,performed:false,fullStamps25:0});
 const mixOK=m=>m&&index(m.track,tracks)&&index(m.a,sounds)&&index(m.b,sounds)&&typeof m.vocal==='boolean';
 // Only the next two strikes can be outstanding. Never discard the rest of
 // a valid calendar because an old or interrupted dig has a malformed entry.
 const widths86=[4,4,5,5,6,6,7],wins86=[0,1,3,6,10,15,21];
 const cell85=(n,cols=4)=>Number.isInteger(n)&&n>=0&&n<3*cols;
 const validDig=d=>d&&(d.cols===undefined||widths86.includes(d.cols))&&cell85(d.stone,d.cols)&&Number.isInteger(d.hint)&&d.hint>=0&&d.hint<7&&
  Array.isArray(d.dug)&&[1,2,3,4].includes(d.dug.length)&&d.dug.every(n=>cell85(n,d.cols)&&n!==d.stone)&&
  new Set(d.dug).size===d.dug.length;
 function unpack(raw){
  try{
   const o=JSON.parse(raw);
   // A missing mission sound serialized as null in the unlocked list.
   // Preserve the mandatory first sound and validate all other IDs below.
   if(o?.v===1&&Array.isArray(o.sounds)&&o.sounds[0]===0&&o.sounds.includes(null))
    o.sounds=o.sounds.filter(n=>n!==null);
   if(!o||o.v!==1||!index(o.hero,heroes)||!Number.isInteger(o.week)||o.week<1||
    !Number.isInteger(o.slot)||o.slot<0||o.slot>14||!Array.isArray(o.journal)||o.journal.length!==o.slot||
    typeof o.run!=='boolean'||(o.run&&o.journal.at(-1)?.kind!=='mission')||
    !o.journal.every(e=>e&&typeof e.title==='string'&&typeof e.text==='string'&&(e.sound==null||index(e.sound,sounds)))||
    !Array.isArray(o.sounds)||o.sounds[0]!==0||!o.sounds.every(x=>index(x,sounds))||
    !Array.isArray(o.items)||!Array.isArray(o.tapes)||!o.tapes.every(m=>mixOK(m)&&Number.isSafeInteger(m.week)&&m.week>0&&m.week<=o.week)||
    !o.bonds||typeof o.bonds!=='object'||Array.isArray(o.bonds)||(o.mix&&!mixOK(o.mix))||
    ![o.cash,o.rep,o.art,o.clues,...Object.values(o.bonds)].every(n=>Number.isSafeInteger(n)&&n>=0))return fresh();
   // Credit old receipts, including repeats still present in this week's journal.
   if(!Number.isSafeInteger(o.favors)||o.favors<0){
    const gifts=new Set(errands.map(t=>t.gift));
    const recent=o.journal.filter(e=>gifts.has(e.gift)).map(e=>e.gift);
    o.favors=recent.length+o.items.filter(g=>gifts.has(g)&&!recent.includes(g)).length;
   }
   for(const e of o.journal){
    for(const row of [e,e.extra]){
     // Chỉ cập nhật tên cặp nhân vật trong lời ghi sẵn của nhật ký.
     for(const k of ['title','text','reward']){
      if(typeof row?.[k]==='string')row[k]=row[k].replace(/\bAn & Uni\b/g,heroes[8].name);
     }
     if(typeof row?.reward==='string')row.reward=row.reward.replace(/([Bb]ộ )T[oô]n [ĐD][ảãàa]n/g,'$1Hip Hop');
    }
    if(e.extra&&e.kind==='mission')e.text=e.text.replace(/([Bb]ộ )T[oô]n [ĐD][ảãàa]n/g,'$1Hip Hop');
   }
   if(!Number.isSafeInteger(o.rice85)||o.rice85<0)o.rice85=0;
   if(!Number.isSafeInteger(o.fullStamps25)||o.fullStamps25<0){
    const paid=new Set(o.tapes.filter(t=>t.week<o.week&&t.clues>=4).map(t=>t.week));
    o.fullStamps25=paid.size+(o.paid23?1:0);
   }
   // Import only confirmed receipts. A failed dig never counts as a win.
   o.work86=errands.map((t,i)=>{
    const n=o.work86?.[i];
    if(Number.isSafeInteger(n)&&n>=0)return n;
    const credited=o.journal.filter(e=>e.gift===t.gift||e.extra?.title===t.title&&e.extra?.reward?.includes('+')).length;
    return Math.max(credited,o.items.includes(t.gift)?1:0,i===2?o.rice85:0);
   });
   // Migrate old generated captions only. Preserve all actions, inventory,
   // unlocked characters, music IDs, receipts, currency and printed rewards.
   if(!o.labels14){
    o.labels14=true;
    for(const tape of o.tapes)delete tape.broadcast;
    for(const e of o.journal){
     const task=rosters[e.kind]?.[e.index];
     e.title=e.choice==='plan82'?'Chuẩn bị đội hình':e.choice==='date82'?'Mời Phương Linh':
       task?.task||({mission:'Nhận kèo',mix:'Thu âm',show:'Diễn live'})[e.kind]||'Hoạt động';
     e.text=e.lost?'Thất bại.':e.kind==='mission'&&o.run&&e===o.journal.at(-1)?'Đang thực hiện.':
       (e.sound==null?'Đã hoàn thành.':'Âm thanh · '+sounds[e.sound]);
     if(e.invite)e.invite.label=e.choice==='plan82'?'Mời Phương Linh':'Phối hợp';
    }
    o.oldItems14=o.items.slice();
   }
   if(o.run||o.slot===14||!validDig(o.dig85))delete o.dig85;
   if(o.monday801!==true||o.week!==1||o.slot>2)delete o.monday801;
   o.encore=o.encore===true;o.performed=o.performed===true;
   return o;
  }catch{return fresh()}
 }
 let offline=false,raw=null;
 function sync(){
  if(offline)return;
  try{raw=Q98Save.local.getItem(key)}catch{offline=true}
 }
 sync();
 let s=unpack(raw),conflict=false;
 // In 7.x the studio and the hunt had separate wallets. Post each island
 // transaction to the existing hunter save. If the browser closes between
 // the two writes the last receipt is replayed, never the whole journal.
 function post(){
  const tx=s.post80,research=tx?.research??0;
  if(!tx||tx.id===LD.receipt80||typeof tx.id!=='string'||tx.id.length>60||
     !Number.isSafeInteger(tx.xu)||tx.xu< -12||!Number.isInteger(tx.gem)||tx.gem<0||tx.gem>6||
     !Number.isInteger(research)||research<0||research>4||
     !Number.isSafeInteger(LD.crystals+tx.gem+research)||!Number.isSafeInteger(LD.research+research)||
     !Number.isSafeInteger(LD.coins+tx.xu)||LD.coins+tx.xu<0)return;
  LD.coins+=tx.xu;LD.crystals+=tx.gem+research;LD.receipt80=tx.id;if(ldSave()===false)offline=true;
 }
 function save(xu=0,gem=0,research=0,receipt=''){
  if(xu||gem||research)s.post80={id:receipt||s.week+'/'+s.slot+'/'+(s.run?'extra':'turn'),xu,gem,research};

  if(!offline){
   try{
    const current=Q98Save.local.getItem(key);
    if(current!==raw){raw=current;s=unpack(raw);reconcile();recover();conflict=true;return false}
    const json=JSON.stringify(s);Q98Save.local.setItem(key,json);raw=json;
   }catch{offline=true}
  }
  post();
  G.Q11Gifts?.check();
  return true;
 }
 function reconcile(){
  if(!s.shared80){
   s.shared80=true;
   if(s.cash>0){
    // No turn is spent and pre-migration game progress stays intact.
    s.post80={id:'transfer/'+s.week+'/'+s.slot,xu:s.cash,gem:0};
    s.cash=0;save();return;
   }
  }
  post();
 }
 reconcile();
 // A visit to the shrine is free. Its receipt must differ from a paid job
 // on the same shift, even if the tab closes between the two wallet writes.
 const shrineDay99=()=>s.week+'/'+dayIndex();
 function prayed99(){return s.prayer99===shrineDay99()}
 function pray99(){
  const fail=reason=>({ok:false,coins:0,gems:0,reason});
  if(s.run||G.Q59Tap?.active||!['menu','hq','board'].includes(mode))return fail('busy');
  if(prayed99())return fail('claimed');
  const roll=Math.floor(Math.random()*3);
  const coins=roll===0?12:roll===1?0:6,gems=roll===0?0:1;
  if(!Number.isSafeInteger(LD.coins+coins)||!Number.isSafeInteger(LD.crystals+gems))return fail('wallet');
  s.prayer99=shrineDay99();
  if(!save(coins,gems,0,'shrine/'+s.prayer99))return fail('conflict');
  return {ok:true,coins,gems};
 }
 // Derive the lesson from the real calendar. It cannot consume a shift,
 // advance a contract or pay the player. Practice replays never rearm it.
 const guided=()=>s.monday801===true&&s.week===1&&s.slot<2;
 const recap=()=>s.monday801===true&&s.week===1&&s.slot===2&&!s.run;
 function beginMonday(){
  if(s.week!==1||s.slot!==0||s.run)return false;
  s.monday801=true;return save();
 }
 function leaveMonday(){
  if(s.monday801){delete s.monday801;save()}
 }
 function collection(){
  const book=G.Q78Album.status();
  return {songs:tracks.filter((_,i)=>unlocked(i)).length,totalSongs:tracks.length,
   heroes:G.Q75.count,totalHeroes:heroes.length,samples:book.count,totalSamples:book.total};
 }
 const unlocked=i=>i===0||i<=Math.max(s.art,s.rep,LD.completed+s.favors);
 const bond=(kind,i)=>s.bonds[kind+i]||0;
 const turnOK=id=>!s.dig85&&shiftOK(id);
 const shiftOK=id=>s.slot<14&&!s.run&&id===clock()&&mode==='menu'&&!G.Q444StreetHub?.active&&!G.Q59Tap?.active;
 function addSound(n){if(index(n,sounds)&&!s.sounds.includes(n))s.sounds.push(n)}
 function keep(gift){
  if(gift&&!s.items.includes(gift)){s.items.unshift(gift);s.items.length=Math.min(s.items.length,80)}
 }
 function byline(m){
  return m.live?(m.vocal&&tracks[m.track].vocal?'Có giọng hát':'Không lời')+(m.guest?' · Dacol':''):'Bản phối tự động';
 }
 function air(){
  if(s.slot!==14||s.run||s.tapes[0]?.week===s.week)return;
  const latest=s.journal.filter(e=>Number.isInteger(e.sound)).map(e=>e.sound);
  const mix=s.mix||{track:(s.week-1)%Math.max(1,tracks.filter((_,i)=>unlocked(i)).length),a:latest[0]??0,b:latest.at(-1)??0,vocal:false,guest:false};
  s.tapes.unshift({...mix,week:s.week,clues:s.clues,
   witness:s.mix?.witness||'',broadcast:s.journal.filter(e=>e.kind==='mission'&&!e.lost).length+' kèo thắng · '+s.journal.filter(e=>e.kind!=='mission').length+' hoạt động khác',
   cover:s.journal.some(e=>e.kind==='hero'&&e.index===1),live:!!s.mix});
  s.tapes.length=Math.min(24,s.tapes.length);
 }
 // Story receipts follow the calendar's committed shift, not the number of
 // rooms visited. A mission reserves its shift first, then settles it later.
 function receipt25(e,result,contract=null){
  const job=contract?null:result==='dry'?'mine':errands.find(t=>t.gift===e.gift)?.id;
  return s.event25={id:clock(),week:s.week,slot:s.slot,kind:contract?'mission':'job',
   hero:contract?s.hero:G.Q75?.main??s.hero,title:e.title,job:job||null,
   rank:contract?.rank||null,npc:contract?.npc||null,result};
 }
 function spend(e,xu=0,gem=0,research=0){
  s.slot++;s.journal.push(e);air();
  const event=e.kind!=='mission'&&receipt25(e,e.kind==='dry'?'dry':'win');
  if(!save(xu,gem,research))return false;
  if(event)G.Q25Clock?.step(event.result==='win',event);
  return true;
 }
 function wages({kind,index:i,choice,bonus=0,gems=0,research=0,coins}){
  const pay=coins??(bonus+(kind==='job'?12:0)+(choice==='cash'?12:0)),trust=choice==='bond'||bond(kind,i)===1;
  const gains=[gems&&'+'+gems+' tiêu bản',pay&&'+'+G.QTien999.balance(pay),!gems&&!pay&&trust&&'Được tin cậy',!gems&&!pay&&choice==='clue'&&'+1 dấu tuần'].filter(Boolean);
  return {pay,trust,reward:gains.join(' · ')||'Thân hơn với '+rosters[kind][i].name};
 }
 function help(task){
  const {kind,index:i,choice,title,result:text,gift,sound}=task,{pay,trust,reward}=wages(task);
  s.bonds[kind+i]=bond(kind,i)+1;
  if(trust)s.rep++;if(choice==='art')s.art++;if(task.id)s.clues++;
  addSound(sound);keep(gift);
  const badge=task.id?stamp(task.id,task.grade30==='S'?2:1):'';
  return spend({kind,index:i,choice,title,text,gift,sound,...(task.grade30?{grade30:task.grade30}:{}),reward:reward+(badge?' · '+badge:'')},pay,task.gems,task.research);
 }
 const tier87=n=>[1,2].includes(n)?n:0;
 const digs30=level=>level>=4?4:5;
 // Grade moves the pay a little either way, never past the rank A line.
 const MUL30={S:1.15,A:1.05,B:.92,C:.75,D:.5};
 const graded30=(t,g='B')=>({...t,grade30:g,bonus:Math.min(cap30(),Math.round(t.bonus*(MUL30[g]||1))),
  coins:t.i>=2?Math.min(cap30(),Math.round(t.coins*(MUL30[g]||1))):t.coins==null?undefined:Math.min(cap30(),Math.round(t.coins*(MUL30[g]||1)))});
 // Việc trả thuần tiền hưởng 70% giá săn. Có thêm tiêu bản thì nhận nửa mức đó.
 // Kể cả thưởng giờ cao điểm và điểm S, trần mỗi việc vẫn dưới giá săn hạng A.
 const huntPay30=G.Q4H.H.coins;
 const PAY30=huntPay30.map(n=>Math.round(n*.7)),BONUS30=huntPay30.map(n=>Math.round(n*.35));
 const cap30=()=>Math.floor(huntPay30[5]*.9);
 const turn=()=>(s.week-1)*14+s.slot;
 function hot30(i){let h=(s.week*7+s.slot)*2654435761>>>0;h^=h>>>13;return h%4===i}
 // One grade draw for the shift. Scale it to each job's unlocked ceiling.
 // Shift 14 and the following Monday share the same draw.
 const workKey='qt444-hang-viec-v1';
 let workDraw;
 function workLevel(top){
  if(!top)return 0;
  const slot=turn();
  if(workDraw?.slot!==slot){
   let saved;
   try{saved=JSON.parse(Q98Save.local.getItem(workKey))}catch{}
   if(saved?.slot===slot&&Number.isFinite(saved.roll)&&saved.roll>=0&&saved.roll<1)workDraw=saved;
   else{
    workDraw={slot,roll:Math.random()};
    try{Q98Save.local.setItem(workKey,JSON.stringify(workDraw))}catch{}
   }
  }
  return Math.max(0,top-(workDraw.roll<.5?0:workDraw.roll<.8?1:2));
 }
 function errandList(tier=0,field=false,huntPay=0){
  return errands.map((base,i)=>{
   const done=s.work86[i],baseLevel=wins86.filter(n=>done>=n).length-1,next=wins86[baseLevel+1]??null;
   const top30=Math.min(6,baseLevel+tier87(tier)),level=!field&&i===1&&s.dig85?Math.min(6,s.dig85.level30??top30):workLevel(top30);
   const spec=G.Q79Work.rules(level),{rank,locks,flyers,people,stops,blocks}=spec,hot=!field&&hot30(i),bonus=Math.min(cap30(),Math.round(BONUS30[level]*(hot?1.4:1)));
   const gems=i===1?(field?1:3+Math.floor(level/2)):i===0?(field?1:2+Math.floor(level/3)):0;
   const research=0;
   const coins=i>=2?Math.min(cap30(),Math.round(PAY30[level]*(hot?1.4:1))):bonus;
   const t={...base,i,done,level,top30,hot,rank,next,bonus,gems,research,coins,who:rosters[base.kind][base.index],
    label:['Săn ảnh','Đào B3','Giao cơm','Phát tờ rơi'][i],pic:'assets/'+base.sprite+'.webp'};
   if(i===2)t.ask='Giao đủ '+stops+' điểm trước khi hết giờ.';
   if(!field&&(i===0||i===2))t.jobTip143=G.QPho143?.jobTip?.(i===0?'photo':'food')||'';
   if(i===0){t.ask='Chụp đủ '+spec.shots+' ảnh.';t.result='Đã chụp đủ '+spec.shots+' ảnh.'}
   t.rule=(hot?'KHÁCH SỘP · ':'')+['Chụp '+spec.shots+' ảnh · '+(locks?locks+' lần khóa nét':'Tự canh nét'),
    digs30(level)+' nhát · '+widths86[level]*3+' ô',stops+' điểm giao · '+blocks+' rào chắn',flyers+' tờ · '+people+' khách'][i];
   t.benefit='+'+G.QTien999.balance(coins)+(gems?' · +'+gems+' tiêu bản':'');
   t.reward=wages(t).reward;
   // The board, retry quote and final payment use the same rounding and caps.
   if(!field&&i!==1){
    t.pays143={};
    for(const g of Object.keys(MUL30)){
     const paid=graded30(t,g);
     t.pays143[g]='+'+G.QTien999.balance(paid.coins)+(gems?' · '+gems+' tiêu bản':'');
    }
    t.benefit='Tối đa '+t.pays143.S;
   }
   t.timing=(next==null?'Hạng S':(level>baseLevel?'Gốc '+('FEDCBAS'[baseLevel])+' · ':'')+done+'/'+next+' lên '+('FEDCBAS'[baseLevel+1]))+(i===1?'':' · 1 lượt');
   return t;
  });
 }
 function shift86(){
  if(!native||!G.Q79Work?.rules||s.run||live||side||G.Q59Tap?.active)return '';
  if(s.dig85)return 'Đào dở · '+((s.dig85.max||5)-s.dig85.dug.length)+' nhát';
  return s.slot===14?'Hết tuần':s.slot%2?'Tối · 1 lượt':'Sáng · 2 lượt';
 }
 function jobs86(tier=0,huntPay=0){
  return s.dig85?errandList(s.dig85.tier87,false,huntPay).filter(t=>t.i===1).map(t=>({...t,bg:'assets/'+t.bg+'.webp?v=1402'})):[];
 }
 let returning86=null;
 function take86(i,huntPay=0){
  if(!s.dig85||i!==1||mode!=='board'||!shift86()||ldAccepted||dlg.open||G.Q444StreetHub?.active)return;
  const from={offers:ldOffers,calendar:!!pending,hero:chosen,huntPay,tier:tier87(ldOffers[0]?.risk68)};
  menu();
  if(mode!=='menu')return;
  returning86=from;
  if(!offline){sync();if(!offline){s=unpack(raw);reconcile();recover()}}
  clearKeys();audioStart();dlg.showModal();signal('paper');
  if(s.slot===14)goto('home');else goto('viec',i);
 }
 function stamp(id,step=1){
  const i=errands.findIndex(t=>t.id===id),had=s.work86[i];
  s.work86[i]+=step;
  s.favors++;
  if(id==='rice')s.rice85++;
  if(id==='rice'&&s.rice85===5)return 'Đã mở bộ Há Cảo';
  const tier=wins86.findLastIndex(n=>n>had&&n<=s.work86[i]);
  return [s.favors===3?'Đã mở bộ Hip Hop':s.favors<3?'Hip Hop · '+s.favors+'/3':'',
   tier>0?'Lên hạng '+'FEDCBAS'[tier]:''].filter(Boolean).join(' · ');
 }
 const sideAvailable=()=>!!(live?.dig85&&!live.extra&&s.run&&ldAccepted&&!ldRewarded&&ldContract===live.c&&
  Q4.idx===0&&!Q4.spec?.practice&&mode==='route786'&&by('route786')?.open);
 let side=null;
 function sideOpen(){return !!side&&dlg.open}
 function fieldStart(trigger){
  if(dlg.open||!sideAvailable())return;
  side={trigger,run:live,room:Q4.spec};clearKeys();dlg.showModal();
  if(live.dig85)goto('viec',1);else goto('board');
 }
 function fieldClose(){
  stop();clearKeys();
  const b=side?.trigger;side=null;
  if(dlg.open)dlg.close();
  if(b?.isConnected)(b.disabled?by('route786')?.querySelector('[data-route]'):b)?.focus({preventScroll:true});
 }
 const inField=()=>!!(side&&side.run===live&&side.room===Q4.spec&&sideAvailable()&&dlg.open);
 function fieldPay(t,dry=false){
  if(!inField())return;
  const e=s.journal.at(-1);
  if(e.kind!=='mission'||e.extra)return;
  const before=copy(s);
  let reward;
  if(dry)reward='Không tìm thấy đá';
  else if(t){
   const {trust}=wages(t);
   s.bonds[t.kind+t.index]=bond(t.kind,t.index)+1;
   if(trust)s.rep++;
   if(t.choice==='art')s.art++;
   s.clues++;
   addSound(t.sound);keep(t.gift);
   reward=['+1 tiêu bản',t.bonus?'+'+G.QTien999.balance(t.bonus):'',stamp(t.id)].filter(Boolean).join(' · ');
  }else return;
  e.extra={title:t.title,reward};
  if(!save(!dry&&t?t.bonus:0,!dry&&t?t.gems:0)){
   if(!conflict)s=before;
   fieldClose();return;
  }
  live.extra=e.extra;
  const b=side.trigger;b.disabled=true;b.textContent=(dry?'':'✓ ')+reward;
  if(t?.id!=='mine')fieldClose();
  return true;
 }
 // Each clue excludes a strip of dry earth. Remaining candidates, F to S:
 // 6, 8, 9, 10, 12, 15, 18. Store only numeric clues, including legacy 4x3 sites.
 function vein85(level){
  const cols=widths86[level],stone=Math.floor(Math.random()*3*cols);
  const col=stone%cols,row=Math.floor(stone/cols);
  const choose=opts=>opts[Math.floor(Math.random()*opts.length)];
  const hint=level===0?choose([col<2?0:1,col===0||col===3?2:3]):
   level===2?choose([...(col<3?[0]:[]),...(col>=2?[1]:[])]):
   level>=5?choose(Array.from({length:cols},(_,j)=>j).filter(j=>j!==col)):
   4+choose([0,1,2].filter(j=>j!==row));
  return {stone,hint,dug:[],cols,byRow:level===4,max:digs30(level),level30:level};
 }
 function clue86(site){
  const {cols,hint:h}=site;
  if(!cols)return ''; // Original 4x3 sites use the 8.5 hint table.
  if(h>=4&&cols<6)return '';
  if(cols===5&&h<2)return h?'Hai cột ngoài bên trái nghe rỗng tuếch.':'Hai cột sát mép phải chỉ có cát.';
  if(cols===6&&site.byRow)return '';
  return cols>=6?'Cột thứ '+(h+1)+' từ trái qua chỉ lẫn xỉ sắt.':'';
 }
 function dig85(id,t,field){
  // On the island the first miss reserves this shift across saves. Between
  // stages the contract already owns the shift and cannot survive a reload.
  const owner=field?live:s,site=owner.dig85||vein85(t.level);
  // Giá cuốc kế tiếp và giá khi đào trúng dùng cùng mức thưởng, kể cả sau khi tạm dừng.
  const quote=()=>field?t:graded30(t,['S','S','A','B','C'][site.dug.length]);
  t.reward=wages(quote()).reward;
  let settled=false;
  function strike(n){
   if(settled||!cell85(n,site.cols)||site.dug.includes(n)||!dlg.open||view!=='viec'||
      (field?owner!==live||!inField():owner!==s||!shiftOK(id)))return;
   const hit=n===site.stone,payment=quote();
   site.dug.push(n);
   if(!hit&&site.dug.length<(site.max||5)){
    if(!field&&!owner.dig85)site.tier87=tier87(returning86?.tier);
    owner.dig85=site;
    t.reward=wages(quote()).reward;
    if(field)side.trigger.textContent='Đào tiếp · Còn '+((site.max||5)-site.dug.length)+' nhát';
    else if(!save()){goto('home');return}
    G.Q444SFX?.emit('mine.hit');return 'miss';
   }
   // Resolve before revealing the tile. Closing the dialog or tapping the
   // result twice cannot grant another attempt, turn or payout.
   settled=true;
   delete owner.dig85;
   if(field){
    if(!fieldPay(t,!hit))return;
   }else{
    pick={kind:t.kind,index:t.index};
    const ok=hit?help(payment):spend({kind:'dry',title:'Đào hụt ở cống B3',
     text:'Cuốc hết nhát chỉ gặp đá vụn. Cả đội về tay không.',reward:'Không có thưởng'});
    if(!ok){goto('home');return}
   }
   G.Q444SFX?.emit(hit?'mine.break':'mine.hit');return hit?'hit':'dry';
  }
  function finish(hit){
   if(!settled||!dlg.open||view!=='viec')return;
   if(field){fieldClose();return}
   goto(hit?'result':'home');
   if(hit&&!dlg.querySelector('.earned143'))G.Q79News?.island(dlg,s);
  }
  // Only the last tapped tile can be probed, including on resume. No hidden answer leaks.
  const echo=()=>{
   if(!site.dug.length||settled)return '';
   const c=site.cols||4,i=site.dug.at(-1),d=Math.abs(i%c-site.stone%c)+Math.abs(Math.floor(i/c)-Math.floor(site.stone/c));
   return d===1?'Sát bên! Thử ô kề cạnh.':d===2?'Cách 2 bước ngang hoặc dọc.':'Xa lắm. Thử cách ít nhất 3 bước.'
  };
  return {strike,finish,echo,max:site.max||5,rows:3,cols:site.cols||4,clue:clue86(site),hint:site.hint,dug:site.dug.slice(),pause:field?fieldClose:close,
   reveal:()=>settled?site.stone:null};
 }
 function errandsView(id,first){
  const field=!!side,list=errandList(field?0:s.dig85?tier87(s.dig85.tier87):returning86?.tier,field,returning86?.huntPay);
  const shaft=list[first]?.id==='mine'?dig85(id,list[first],field):null;
  G.Q79Work.mount(dlg,{list,icon,esc,first,field,shaft,fromDesk:!!returning86&&!field,back:()=>goto(field||returning86?'board':'jobs23',first),done:(i,g='B')=>{
   if(!dlg.open||view!=='viec'||!index(i,errands)||list[i].id==='mine')return;
   const t=list[i];
   if(field){if(i<2)fieldPay(t);return}
   if(!turnOK(id)){goto('home');return}
   pick={kind:t.kind,index:t.index};
   const ok=help(graded30(t,g));
   goto(ok?'result':'home');
   if(ok&&!dlg.querySelector('.earned143'))G.Q79News?.island(dlg,s);
  }});
 }
 function boardView(first){
  const card=(code,bg,pic,owner,label,benefit,tag='')=>button(code,
   '<img alt="" src="assets/'+pic+'"><span><small>'+esc(owner)+'</small><b>'+esc(label)+'</b><em>'+esc(benefit)+'</em></span>',
   tag,'style="--scene:url(assets/'+bg+'.webp?v=1402)"');
  const work=errandList(0,true).slice(0,2).map(t=>card('viec-'+t.i,t.bg,t.sprite+'.webp','Hạng '+t.rank+' · '+t.rule,t.label,t.benefit));
  dlg.innerHTML='<div class="viec79 keo794 side794" data-screen="board">'+
   '<div class="ve79">'+button('leave',icon('back'),'l72square','aria-label="Về ngã rẽ"')+
   '<h2 id="lifeTitle72">Việc giữa ải</h2><strong>Không mất lượt</strong></div>'+
   '<p>Chọn một việc hoặc đi tiếp. Đào hụt hết nhát là mất cơ hội.</p><div class="choices79">'+work.join('')+'</div>'+
   '<footer>'+button('leave','Bỏ qua · Chọn hướng đi')+'</footer></div>';
  const locked=dlg.querySelector('[data-life=locked]');if(locked)locked.disabled=true;
  (dlg.querySelector('[data-life="viec-'+first+'"]')||dlg.querySelector('.choices79 .focus794')||dlg.querySelector('.choices79 button'))?.focus({preventScroll:true});
 }
 // Read progress directly from the systems that grant each unlock. Following
 // a card never completes a task or reserves a turn.
 const nextRecruit=()=>G.Q75?.pin?.()??G.Q75?.order.find(i=>!G.Q75.unlocked(i));
 function milestones(){
  const n=Math.min(4,s.clues);
  const lead=G.Q75?.main??s.hero,{level:v,crystals:gem,coins:price}=ldForgePrice(lead);
  const role=nextRecruit();
  const book=G.Q78Album.status(),r=ldRank(),need=LD_THRESH[r+1];
  const favors=favorsNative(),wear=favors>=3;
  const goal=(key,code,title,progress,tip,done,max,cta=tip)=>({
   key,code,title,progress,tip,cta,pct:Math.min(100,Math.floor(100*done/max))
  });
  const progress=role==null?'':G.Q75.progress(role);
  const blocked=progress.startsWith('Cần ')||progress.includes(' · Cần ');
  const team=blocked?'Chưa đủ điều kiện':progress.split(' ')[0],nums=team.split('/').map(Number);
  const craft=v>=5?'forge':LD.crystals<gem?'mission':LD.coins<price?'activity-ship':'forge';
  const trained=G.Q999?.links()||0;
  return [
   goal('case','jobs23','Công tuần',n+'/4',
    n===4?s.paid23?'Đã nhận công tuần':'Chọn tiền hoặc tiêu bản':'Thắng kèo săn',n,4),
   goal('skin',wear?'skin':'activity-ship','Bộ Hip Hop',wear?'Đã mở':favors+'/3',wear?'Mặc thử bộ của QUÁI! lêDUY':'Hoàn tất 3 hồ sơ ảnh hoặc ca giao cơm',favors,3,wear?'Mặc thử ngay':'Săn ảnh hoặc giao cơm'),
   goal('crew23','forge','Rèn cả đội',trained+'/'+chars.length,'Rèn mỗi người lần đầu · Cả đội thêm 3% máu',trained,chars.length),
   goal('practice',craft,'Rèn '+['QUÁI! lêDUY','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'][lead],v+'/5',v>=5?'Đã tối đa · Luyện chiêu':'Cần '+price+' xu và '+gem+' tiêu bản',v,5,
    v>=5?'Luyện chiêu tại Xưởng Sắt':craft==='forge'?'Dùng '+price+' xu, '+gem+' tiêu bản · tăng mạnh máu và công':craft==='mission'?'Đi săn · Thiếu '+(gem-LD.crystals)+' tiêu bản':'Giao cơm · Thiếu '+(price-LD.coins)+' xu'),
   goal('hunt','hunt',role==null?'Đủ đội':'Mở '+['','Dũng','Linh','Thiện','Khang','Dacol','Bé Hồng','HEAVEN','An & U Nhi','Giấc Mơ'][role],team||chars.length+'/'+chars.length,
    role==null?'Chọn kèo đi săn':blocked?progress:['','Thắng 2 kèo có đánh trúng quái hoặc nhặt vật chứng','Thắng 2 kèo săn','Thắng liền, không trúng đòn','Thắng khi Dũng triệu hồi','Tiến hóa 3 đội trưởng','Cứu Bé Hồng rồi thắng 3 kèo từ C','Tiến hóa và thắng 5 kèo A/S','Thắng 3 kèo từ D có dùng chiêu. Mỗi kèo đánh trúng quái hoặc nhặt vật chứng','Tiến hóa trong 3 kèo thắng từ D'][role],nums[0]||0,nums[1]||1),
   goal('album','album','Tiêu bản',book.count+'/'+book.total,book.count<3?'3 loài · Hút vật chứng xa hơn':book.count<6?'6 loài · Hạ quái có dấu để lấy mẫu':'Tra điểm yếu từng loài',book.count,book.threshold,
    book.count<3?'Đủ 3 loài · Hút vật chứng xa hơn':book.count<6?'Đủ 6 loài · Hạ quái có dấu để lấy mẫu mới':book.count===book.total?'Đã đủ bộ · Săn dị thể':'Hạ loài còn thiếu để lấy mẫu'),
   goal('rank','hunt',need?'Lên hạng '+LD_RANKS[r+1]:'Hạng S',LD_RANKS[r],need?'Thắng kèo · Còn '+(need-LD.xp)+' XP':'Đã đạt hạng cao nhất',need?LD.xp-LD_THRESH[r]:1,need?need-LD_THRESH[r]:1)
  ];
 }
 function tracked(){
  if(!LD.goal80)return null;
  return milestones().find(g=>g.key===LD.goal80)||null;
 }
 // The reference day never interrupts play.
 function dayView(){
  const c=collection();
  const row=(period,name,desc,scene)=>'<article style="--bg801:url(assets/'+scene+'?v=1402)"><small>'+period+'</small><b>'+
   esc(name)+'</b><p>'+esc(desc)+'</p></article>';
  const progress=(title,value,total,text,face)=>'<section style="--hero801:url(assets/'+face+')"><strong>'+value+
   '<em> / '+total+'</em></strong><b>'+title+'</b><small>'+text+'</small></section>';
  const example=row('Sáng','Nhận kèo săn','Thắng kèo để lấy xu và tiêu bản.','ban71/z0a.webp')+
   row('Tối','Vào phố → Giao cơm','Ghé Cô Tư, nhận ca và giao tận tay khách. Rèn không tốn lượt.','ban71/z2a.webp');
  const plan='Thắng kèo săn lấy 1 dấu. Đủ 4 dấu, chọn tiền hoặc tiêu bản.';
  dlg.innerHTML='<div class="day801" data-screen="day801">'+
   '<header><small>ĐẢO 444 · MỘT NGÀY MẪU</small>'+
   '<h2 id="lifeTitle72">Mỗi ngày hai lượt</h2><p>Xem kèo miễn phí. Mỗi buổi chọn một việc.</p></header>'+
   '<div class="shifts801">'+example+'</div><p class="plan801">'+esc(plan)+'</p>'+
   '<h3>Mục tiêu dài hạn · Sưu tầm trọn bộ</h3><div class="sets801">'+
   progress('Nhạc lêDUY',c.songs,c.totalSongs,'Thắng kèo săn','../portraits1421/duy.webp?v=1421')+
   progress('Nhân vật',c.heroes,c.totalHeroes,!G.Q75.unlocked(2)?'Thắng 2 kèo mở Linh':'Xem điều kiện ở Đội','../portraits1421/linh.webp?v=1421')+
   progress('Hồ sơ quái',c.samples,c.totalSamples,'Hạ quái, mẫu rơi tự vào sổ','hem77/m0.webp')+
   '</div><footer>'+button('goals','Mục tiêu')+button('home','Về đảo '+icon('next'),'l72primary')+
   '</footer></div>';
  dlg.querySelector('.l72primary').focus({preventScroll:true});
 }
 function goalsView(){
  const next=nextRecruit();
  const art={
   case:heroes[s.hero].face,
   jobs86:locals[0].face,skin:heroes[0].face,crew23:heroes[5].face,
   practice:jobs[2].face,hunt:heroes[next??s.hero].face,album:'assets/hem77/m0.webp',rank:QPortrait1421.icon(0,true)
  };
  const list=milestones().map(g=>{
   const active=g.key===LD.goal80;
   return button(g.code,'<b>'+esc(g.title)+'</b><strong>'+esc(g.progress)+'</strong><small>'+esc(g.tip)+'</small><i aria-hidden="true"></i>',
    '', 'data-goal80="'+g.key+'" aria-pressed="'+active+'" style="--pct:'+g.pct+'%;--face80:url('+art[g.key]+')"');
  });
  const why='Chọn một mục để đi ngay.';
  const rewards=G.Q82?button('quests82','Nhiệm vụ','questLink82'):'';
  dlg.innerHTML='<div class="goals794 track80" data-screen="goals"><header>'+button('home',icon('back')+' Về đảo','backGoals143','aria-label="Về đảo"')+
   '<h2 id="lifeTitle72">Mục tiêu</h2>'+rewards+'</header>'+
   '<p>'+esc(why)+'</p><div>'+list.join('')+'</div><footer>'+button('day','Ngày mẫu')+''+
   (LD.goal80?button('unpin','Bỏ ghim'):'')+'</footer></div>';
  (dlg.querySelector('[data-goal80][aria-pressed=true]')||dlg.querySelector('[data-goal80]')).focus({preventScroll:true});
 }
 function nextWeek(){
  if(owed23()||mode!=='menu'||s.slot!==14||s.run||s.tapes[0]?.week!==s.week)return false;
  Object.assign(s,{week:s.week+1,slot:0,clues:0,paid23:null,journal:[],mix:null});
  return save();
 }
 // The contract engine owns payouts, lives, retries and input. Bind by reference
 // only after this calendar launched the board, never by a shared quick-play flag.
 let pending=null,live=null;
 function contract(hero,id=clock(),resume=false){
  if(!turnOK(id)||!index(hero,heroes)||ldAccepted||pending||(G.Q75&&!G.Q75.unlocked(hero)))return false;
  close();
  pending={hero,id,c:null};chosen=hero;
  G.Q60Quick.launch(resume);
  if(mode!=='board'){pending=null;return false}
  return true;
 }
 // The fish carries the delivery's normal clue. Keep it through a defeat,
 // a reload or a week change. Later replays pay out at the last gate.
 function clue99(){
  const e=s.journal.at(-1);
  if(!s.run||!e?.ferry99||s.ferry99||live?.c!==ldContract||!ldAccepted||ldRewarded||
     Q4.spec?.do99!=='fish'||!boss?.dead)return false;
  s.ferry99='found';e.clue99=true;s.clues++;
  e.text='Đã hạ Cá Nuốt Chuông.';
  e.reward='+1 dấu tuần';
  return save();
 }
 function settle(result,persist=true,contract=null){
  if(!s.run)return;
  const e=s.journal[s.slot-1];
  s.run=false;
  if(e?.kind==='mission'){
   const route=G.Q140Route?.read(contract);
   if(result==='win'){
    const early=e.ferry99&&s.ferry99==='found';
    if(e.ferry99)s.ferry99='closed';
    e.text=route?route.last+(route.count>1?' · '+route.count+' lối':'')+
     (route.delta?' · Lộ trình '+(route.delta>0?'+':'')+G.QTien999.money(route.delta):''):'Hoàn thành kèo.';
    e.reward=early?'Đã lấy dấu ở B3':'+1 dấu tuần';
    if(index(e.sound,sounds)&&!s.sounds.includes(e.sound))e.reward+=' · Thu âm mới · '+sounds[e.sound];
    s.rep++;if(!early)s.clues++;
    e.gift='Hồ sơ · '+e.title;keep(e.gift);addSound(e.sound);
   }else{
    e.text=result==='loss'?'Mất sóng'+(route?' · '+route.last:'.'):'Đã rút lui.';
    delete e.sound;e.lost=true;
   }
   if(e.clue99){
    e.text+=' Đã hạ trùm đầu tiên ở B3.';
    if(!e.lost)e.reward+=' · +1 dấu tuần ở B3';
   }
   if(e.extra)e.text+=' · '+e.extra.title+' · '+e.extra.reward;
  }
  air();
  if(!persist)return;
  const event=contract&&result!=='left'&&!contract.arena999&&!contract.practice&&!contract.gate22&&receipt25(e,result,contract);
  if(save()&&event)G.Q25Clock?.step(result==='win',event);
 }
 // On a full page reload the engine cannot resume a live fight. Keep the
 // reserved shift in the journal without awarding a second payout.
 // Don't write on page load. Another tab may still be playing that fight.
 function recover(){if(s.run)settle('left',false);else air()}
 recover();
 function detach(){pending=null;live=null;if(s.run)settle('left')}
 const board=ldBoard,brief=ldBrief,resetMenu=ldResetMenu,hq=ldHQ,select=selectHero,complete=ldComplete;
 ldResetMenu=function(){detach();return resetMenu.apply(this,arguments)};
 ldHQ=function(){detach();return hq.apply(this,arguments)};
 selectHero=function(){detach();return select.apply(this,arguments)};
 ldBoard=function(){
  if(live||!['menu','board','brief'].includes(mode))detach();
  if(pending)pending.c=null;
  const r=board.apply(this,arguments);
  if(mode==='board'){
   const back=by('ldSwap'),home=!!pending;
   if(back){
    if(home)back.onclick=returnHome;
    // Keep Escape on the same node. Also expose it outside the optional filters.
    const more=by('boardMore60');
    if(more&&native){
     back.classList.remove('secondary');back.classList.add('navBoard60','islandReturn72');more.before(back);
     // The board decorator assigns its standard Đổi đội caption on insertion.
     Promise.resolve().then(()=>{if(back.isConnected)back.textContent=home?'‹ Về đảo':'‹ Đổi đội'});
    }
   }
  }
  return r;
 };
 ldBrief=function(c){
  if(pending&&mode==='board'&&chosen===pending.hero)pending.c=c;
  return brief.apply(this,arguments);
 };
 doc.addEventListener('click',e=>{if(pending&&e.target?.closest?.('#streetHubBtn,#ldHQ,#demOrder'))detach()},true);
 Q4.onEnter.push((room,i)=>{
  if(!pending||i!==0||room?.practice||!ldAccepted||pending.c!==ldContract||pending.hero!==chosen)return;
  const run=pending;pending=null;
  if(s.run||run.id!==clock()||s.slot>=14)return;
  s.run=true;s.hero=run.hero;run.boost=s.encore;s.encore=false;
  if(spend({kind:'mission',...(run.c.do99?{ferry99:true}:{}),boost:run.boost,title:String(run.c.title||'Hợp đồng'),sound:[1,5,2,4,3,0,0,5,4,2][run.hero],
   text:'Đang thám hiểm'})){live=run;G.Q14Story?.contract(run.c)}
 });
 ldComplete=function(){
  const r=live,watch=r&&ldAccepted&&r.c===ldContract&&!ldRewarded,n=LD.completed;
  if(watch&&s.run)s.journal.at(-1).path=Q4.plan?.[Q4.idx]?.route786?.id;
  const result=complete.apply(this,arguments);
  if(watch&&ldRewarded){
   if(!r.settled){
    r.settled=true;
    const win=LD.completed>n;
    settle(win?'win':'loss',true,r.c);
    G.Q14KichBan?.goi('xongKeo',{week:s.week,win,title:r.c.title});
   }
   if(mode==='end'&&native){
    const report=by('dialog')?.querySelector('.report80');
    if(report&&LD.completed>n&&!r.c.dem&&!q4StoryRoute(r.c)){
     const g=tracked();
     report.textContent=G.Q23Field?.after(r.c)||'Thắng kèo · '+Math.min(4,s.clues)+'/4 dấu tuần'+(g?' · '+g.title+' '+g.progress:'');
    }
    // Enter / Escape both use db0. HQ remains available alongside the team picker.
    const back=by('db0'),more=by('db1');
    if(back&&more){
     more.textContent='TRỤ SỞ';more.onclick=back.onclick;
     back.textContent=s.slot===14?'TỔNG KẾT TUẦN':'VỀ ĐẢO';back.onclick=returnHome;
    }
   }
  }
  return result;
 };
 function returnHome(){menu();open(true)}
 function setLead(c,hero){
  // Preserve the island's original shift token when the final lineup differs.
  if(pending&&pending.c===c&&index(hero,heroes)&&G.Q75?.unlocked(hero))pending.hero=hero;
 }
 // Shortcuts only preview a choice. Paying for a shift still requires
 // confirming it in the original studio or work panel.
 // Native life activities use the city's real destinations, never the retired menu.
 function openLifeActivity(i){
  const target=['photo','pump','ship','ship'][i];
  if(!target||mode!=='menu'||s.run||side)return false;
  close();if(G.QDo99?.enter(true,'activity-'+target))return true;
  open(true);return false;
 }
 function activity992(target,i){
  if(target!=='viec'||mode!=='menu'||!dlg.open||view!=='home'||!turnOK(clock()))return false;
  return openLifeActivity(i);
 }
 // Preserve old completed jobs; add only persistent, unique verified native
 // evidence / completed rice shifts. No extra currency or calendar stamp minted.
 function favorsNative(){return s.favors+Object.keys(G.QReview444?.snapshot()?.photo?.receipts||{}).length+(G.QReview444?.deliveryRice?.()??(LD.ship99?.rice||0))}
 G.Q72Life=Object.freeze({
  showJobs143(){if(!dlg.open||side||!['home','wrap86'].includes(view)||s.run)return false;goto('jobs23');return true},
  work992:i=>activity992('viec',i),read:()=>({...copy(s),cash:LD.coins}),nextWeek,contract,open,setLead,jobs86,shift86,take86,turn,
  beginMonday,collection,pray99,prayed99,clue99,
  guidedHunt:()=>guided()&&(!s.slot&&!!pending||s.slot===1&&s.run&&live?.c===ldContract&&!ldRewarded),
  goal:tracked,favors:favorsNative,deliveries:()=>s.rice85+(G.QReview444?.deliveryRice?.()??(LD.ship99?.rice||0)),fullStamps25:()=>s.fullStamps25,fieldStart,sideOpen,sideAvailable,
  boosted:()=>!!(live?.boost&&s.run&&ldAccepted&&!ldRewarded&&live.c===ldContract)});


 // Radio 444 uses the same mixer and volume as the title. Effects are synthesized
 // locally on the decoded track's beat grid. No microphone or new global timer.
 let audio=null,cache=null;
 function status(msg){
  const n=by('l72status');if(n)n.textContent=msg;
 }
 function playLabel(text){
  const b=by('l72play');if(b){b.textContent=text;b.setAttribute('aria-pressed',String(!!audio))}
  dlg.classList.toggle('playing72',!!audio?.src);
 }
 function stop(){
  const a=audio;if(!a)return;
  audio=null;a.abort?.abort();
  if(a.src){
   const {ctx,master}=a.M;
   a.src.onended=()=>a.bus.disconnect();
   const g=a.bus.gain,now=ctx.currentTime;
   if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(now);
   else{const v=g.value;g.cancelScheduledValues(now);g.setValueAtTime(v,now)}
   g.linearRampToValueAtTime(0,now+.18);
   try{a.src.stop(now+.2)}catch{a.bus.disconnect()}
   master.gain.setTargetAtTime(mute?.0001:G.Q444Score.level(),ctx.currentTime,.32);
  }
  playLabel('Nghe thử');status(a.caption);
 }
 function accent(bus,t,sound,n){
  const I=G.Q4Music.I;
  switch(sound){
   case 0:I.rim(bus,t,{v:.11,f:1100});I.rim(bus,t+.052,{v:.054,f:1270});break;
   case 1:I.metal(bus,t,{v:.062,f:260,d:.32});break;
   case 2:I.pad(bus,t,[n-12,n-5],{v:.102,d:.84,type:'triangle'});break;
   case 3:I.bell(bus,t,n+12,{v:.068,d:.57});break;
   case 4:I.pluck(bus,t,n+7,{v:.108,d:.24,bend:2});I.rim(bus,t+.051,{v:.068,f:720});break;
   case 5:I.pad(bus,t,[n,n+7],{v:.046,d:1.08,type:'triangle'});break;
  }
 }
 async function listen(m){
  if(audio){stop();return}
  if(mute||!G.Q444Score?.level()){status('Bật âm thanh và tăng âm lượng trong Cài đặt để nghe.');return}
  stopStation();
  ldStartMusic(stage);
  const M=G.Q4Music?._M,c=M?.ctx;
  if(!c||!M.comp){status('Thiết bị chưa mở âm thanh. Thử chạm nghe lại nha.');return}
  const song=tracks[m.track],url=(m.vocal&&song.vocal||song.beat)+'?mix=783';
  const a=audio={M,abort:new AbortController(),caption:by('l72status')?.textContent||''};
  playLabel('Đang tải…');
  try{
   if(c.state!=='running')await c.resume();
   if(audio!==a)return;
   let buf=cache?.url===url?cache.buf:null;
   if(!buf){
    const response=await fetch(url,{signal:a.abort.signal,cache:'force-cache'});
    if(!response.ok)throw Error('track offline');
    const bytes=await response.arrayBuffer();
    if(audio!==a)return;
    buf=await new Promise((yes,no)=>c.decodeAudioData(bytes,yes,no));
   }
   if(audio!==a)return;
   if(!dlg.open||doc.hidden||mute||(mode!=='menu'&&!inField())||c.state!=='running'){stop();return}
   cache={url,buf};
   const src=a.src=c.createBufferSource(),bus=a.bus=c.createGain(),t=c.currentTime+.08;
   src.buffer=buf;src.connect(bus);bus.connect(M.comp);
   bus.gain.setValueAtTime(0,t);
   bus.gain.linearRampToValueAtTime(G.Q444Score.level()*.60,t+.65);
   M.master.gain.setTargetAtTime(.0001,c.currentTime,.03);
   const n=[59,52,57,52,57,55,54,52,57][m.track],bar=buf.duration/16;
   for(let j=0;j<16;j++){
    const start=t+bar*j;
    accent(bus,start+bar*.25,j%2?m.b:m.a,n);
    if(j%2)accent(bus,start+bar*.75,m.a,n+5);
    if(m.guest)G.Q4Music.I.tom(bus,start+bar*(j%2?.875:.625),{v:.16,f:96,d:.2});
   }
   src.onended=()=>{if(audio===a)stop()};src.start(t);
   playLabel('Dừng phát');status(m.guest?'Dacol · Nhịp phụ':'Tần số 444 · Đang phát');
  }catch{if(audio===a){stop();status('Chưa nghe được. Kiểm tra mạng rồi thử lại nha.')}}
 }
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop()});
 G.addEventListener('pagehide',()=>{stopStation();stop()});
 G.addEventListener('keyup',()=>{if(audio&&mute)stop()});

 // Native dialog keeps all weekly input out of the combat layer. The existing
 // keyboard router handles focus, arrows, Escape, number keys and Enter.
 let view='home',pick=null,tape=0,edit,tab='journal',page=0,sceneFrame=0,entered=0;
 const glyph={
  fort:'M3 21V8l4-3v4l5-6 5 6V5l4 3v13zM10 21v-6h4v6M12 9v3M10.5 10.5h3',
  swords:'M3 3l4 1 10 11-2 2L4 7zM13 18l5-5m-2 3 5 5M3 21l5-5m-2-3 5 5M14 9l4-5 3-1-1 4-4 4M8 12l-2 3 3 3 3-3',
  map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  cash:'M3 7h18v13H3zM8 7V4h8v3M3 11l9 3 9-3M12 13v3',
  talk:'M3 4h18v13H9l-5 4v-4H3zM7 9h10M7 13h6',
  mic:'M8 6a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M8 22h8',
  crew:'M4 21v-3a6 5 0 0 1 12 0v3M10 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8M17 4q5 3 0 6M18 14q3 1 3 6',
  book:'M6 3h14v18H6q-2 0-2-2V5q0-2 2-2zM8 3v18M11 8h6M11 12h4',
  tape:'M2 5h20v14H2zM6 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0M14 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0M6 19l2-4h8l2 4',
  x:'M5 5l14 14M19 5L5 19',back:'M13 5l-7 7 7 7M6 12h15',next:'M9 6l6 6-6 6',
  sun:'M6 12a6 6 0 1 0 12 0 6 6 0 0 0-12 0M12 2v1M12 21v1M2 12h1M21 12h1M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1',
  moon:'M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11zM17 3v6m-3-3h6',
  mark:'M3 12h3l3-8 4 16 3-12 2 4h3'
 };
 const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyph[id]+'"/></svg>';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const button=(code,body,cls='',attrs='')=>'<button type="button" class="'+cls+'" data-life="'+code+'" '+attrs+'>'+body+'</button>';
 const face=who=>'<img alt="" src="'+esc(who.face)+'" class="l72face">';
 const title=(t,sub)=>'<div class="l72head"><h2 id="lifeTitle72">'+esc(t)+'</h2>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>';
 const more=(row)=>'<div class="l72row">'+row+'</div>';
 const dayIndex=()=>Math.min(6,s.slot>>1);
 const person=()=>rosters[pick.kind][pick.index];

 const roomBg=['xuan-ve','ban71/z0a','ban71/z2a','ban71/z2b','film69/b3','ghost/thuthiem','ban71/z2a','ban71/z0a','xuan-ve','quay'];
 const jobBg=['ban71/z2b','ban71/z0a','ban71/z1b','ban71/z2a','quay'];
 const weekdayBg=['tape/dawn','ban71/z3a','ban71/z0a','xuan-ve','ban71/z2b','ban71/z3a','tape/dawn'];
 const nightBg=['ban71/z0b','ghost/thuthiem','ban71/z2a','ban71/z1b','ban71/z0a','xuan-ve','ghost/thuthiem'];
 const albumPage=()=>view==='book'&&tab==='album';
 // The live station belongs to the score. It never edits the weekly mix or its unlocks.
 function station(){
  return '<section id="l72station" aria-label="Nghe Radio 444">'+
   '<div><small><i></i><span>Đài Tín · Ngẫu nhiên</span></small>'+
   '<b role="status" aria-atomic="true">Ưu tiên bài ít nghe</b></div>'+
   button('station','<span>Bật đài</span>','l72primary','aria-label="Bật đài phát ngẫu nhiên các bài ít nghe"')+
   button('silence','Dừng','','hidden aria-label="Dừng phát đài"')+'</section>';
 }
 function refreshStation(error){
  const el=by('l72station');
  if(!el||!dlg.open||view!=='radio')return;
  const state=G.Q444Score?.radioState?.(),on=!!state?.active;
  const toggle=el.querySelector('[data-life=station]'),end=el.querySelector('[data-life=silence]');
  el.classList.toggle('live72',on);
  el.querySelector('small span').textContent=on?(state.tuning?'Đài Tín · Đang dò sóng…':'Đài Tín · Đang phát'):'Đài Tín · Ngẫu nhiên';
  el.querySelector('b').textContent=error||(on?state.title||'Đang bắt sóng…':'Ưu tiên bài ít nghe');
  toggle.querySelector('span').textContent=on?'Bài khác':'Bật đài';
  toggle.setAttribute('aria-label',on?'Phát bài ít nghe tiếp theo':'Bật đài phát ngẫu nhiên các bài ít nghe');
  if(!on&&doc.activeElement===end)toggle.focus({preventScroll:true});
  end.hidden=!on;
 }
 function stopStation(){
  if(G.Q444Score?.radioState?.()?.active)G.Q444Score.radioStop();
 }
 doc.addEventListener('q444radio',()=>refreshStation());
 function cover(){
  const scene=albumPage()?1:view==='mission'?s.hero:null;
  const shown=view==='result'?s.slot-1:s.slot;
  const day=Math.min(6,shown>>1),night=shown%2||shown===14,show=view==='result';
  const rec=view==='radio',p=show&&pick?person():null;
  const bg=rec?'xuan-ve':p?(pick.kind==='job'?jobBg[pick.index]:pick.kind==='hero'?roomBg[pick.index]:nightBg[pick.index]):(night?nightBg:weekdayBg)[day];
  const w=view==='radio'?s.tapes[tape]?.week||s.week:s.week;
  const sign=scene!==null?heroes[scene].place:rec?(view==='radio'?'RADIO 444':'PHÒNG THU · XUÂN VỀ'):p?p.place:night?'PHƯỜNG RỈ SÉT · 20:44':'PHƯỜNG RỈ SÉT · 07:44';
  // Dialogue stays with the speaker. A saved report is never spoken by the next visitor.
  const due=false,m=view==='radio'?s.tapes[tape]:null;
  const news='Mỗi buổi có thể chọn một hoạt động.';
  let source=days[day]+' · '+(night?'Tối':'Sáng'),quote=news;
  if(albumPage()){source='Khứa Dũng · Lưu trữ';quote='Mẫu quái rơi tự vào sổ. Mẫu trùng vẫn được đếm.'}
  else if(view==='mission'){
   source=s.encore?'Đội trưởng · +10% sát thương':'Săn dị thể · 1 lượt khi vào trận';
   quote='Qua ải đầu, nhận kèo giữa ải trước khi chọn đường. Không tốn thêm lượt.';
  }else if(view==='story'){
   source=p.name+(due?' · Phối hợp':'');
   quote=p.place+' · '+bond(pick.kind,pick.index)+' lần phối hợp.';
  }else if(view==='result'){
   source='Đã xong · '+days[day];
   quote=s.paid23?'Ghé Xưởng Sắt để rèn đội.':s.clues>=4?'Đủ 4 dấu · Nhận công tuần.':s.slot===14?'Xem tổng kết tuần.':s.slot%2?'Còn một lượt tối nay.':'Sang '+days[dayIndex()]+'.';
  }else if(view==='book'&&tab==='journal'){
   source='Tuần '+number(s.week);
   quote='Các lượt đã chơi và kết quả trong tuần này.';
  }else if(view==='radio'){
   source=m?'BĂNG TUẦN '+number(w):'RADIO 444';
   quote=m?'Âm thanh tuần '+w:'Bài ít nghe sẽ được ưu tiên phát trước.';
  }
  return '<section class="l72scene" style="--picture:url('+(bg==='quay'?'mx/stage/quay.webp':'assets/'+bg+'.webp?v=1402')+')">'+
   '<div class="l72sky"'+(scene!==null?' data-scene788="'+scene+'"':'')+'></div><i class="l72glow"></i>'+
   (view==='radio'?station()+'<div class="l72reel">'+cassette(w,m)+'</div>':
   '<div class="l72sign"><i></i>'+esc(sign)+'</div>'+
   (rec?cassette(w,view==='result'?s.mix:edit):'<canvas id="l72actor" aria-hidden="true" width="450" height="340"></canvas>'))+
   '<div class="l72caption"><small>'+esc(source)+'</small><p>'+esc(quote)+'</p></div></section>';
 }
 function cassette(w,m){
  return '<div class="l72cassette'+(m?.cover?' photo72':'')+'"><div><small>XUÂN VỀ &nbsp; / &nbsp; '+String(w).padStart(2,'0')+'</small><b>'+esc(m?tracks[m.track].title:'Tần số 444')+'</b>'+
   '<i><u></u><u></u></i></div><footer>QUẬN 444 &nbsp; ◆ &nbsp; MẶT '+((w-1)%3===2?'B':'A')+'</footer></div>';
 }
 function animateActor(){
  const cv=by('l72actor');if(!cv||!cv.ownerDocument||!G.Q73Rig)return;
  const c=cv.getContext('2d'),still=G.Q4J?.state.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const people=albumPage()?[1]:pick?.kind==='hero'&&['story','result'].includes(view)&&pick.index!==s.hero?[s.hero,pick.index]:[s.hero];
  let prev=-100;
  function tick(now){
   if(!dlg.open||!cv.isConnected)return;
   if(now-prev<1000/24-.5){sceneFrame=requestAnimationFrame(tick);return}
   prev=now;let ok=true;
   c.clearRect(0,0,450,340);
   for(const [j,i] of people.entries()){
    c.save();c.translate(people.length>1?j?305:139:225,j?306:317);
    c.fillStyle='#140e1480';c.beginPath();c.ellipse(0,0,85,12,0,0,Math.PI*2);c.fill();
    const drawn=Q73Rig.draw(c,{i,face:j?-1:1,time:still?0:now*.001,move:'idle',height:j?232:250});
    if(!drawn)ok=false;
    c.restore();
   }
   if(!still||!ok&&now-began<2000)sceneFrame=requestAnimationFrame(tick);
  }
  const began=performance.now();sceneFrame=requestAnimationFrame(tick);
 }


 // The painted shore stays still. Only the beacon, current and pin highlights move.
 const number=n=>String(n).padStart(2,'0');
 const signal=name=>G.Q59Sound?.play(name);
 function offers(){
  const d=dayIndex(),night=s.slot%2;
  return {job:(d+2*(s.week-1)+night*3)%jobs.length,local:(d+s.week-1+night*4)%locals.length};
 }
 // Film the live harbour once per save, after the weekly rollover.
 function arrival93(){
  const root=dlg.querySelector('.home86'),skip=doc.createElement('button');
  const still=G.matchMedia?.('(prefers-reduced-motion: reduce)').matches||G.Q4J?.state?.reduce;
  root.classList.add('landing93');
  const controls=root.querySelectorAll('.skyline72,.pier72,.tbcMap444,.dock92,.log87');
  controls.forEach(el=>el.inert=true);
  skip.type='button';skip.className='week93';skip.textContent='TUẦN '+number(s.week);
  skip.setAttribute('aria-label','Tuần '+s.week+' · Bỏ qua');
  root.append(skip);skip.focus({preventScroll:true});
  const timer=setTimeout(finish,still?1150:3400);
  function finish(){
   clearTimeout(timer);dlg.removeEventListener('close',finish);
   if(!root.isConnected)return;
   root.classList.remove('landing93');skip.remove();
   controls.forEach(el=>el.inert=false);
   if(dlg.open)G.Q14KichBan?.goi('vaoDao',{week:s.week});
   if(dlg.open)root.querySelector('.mission72').focus({preventScroll:true});
  }
  skip.onclick=finish;dlg.addEventListener('close',finish);
 }
 // Suggest exactly one next *experience* without changing the calendar,
 // consuming a shift, starting an encounter or hiding the other routes.
 // Pure inputs from the current campaign + completed hunt count.
 function playLead444(plan,clock,completed,night,linhUnlocked=false){
  const n=Math.max(0,Number(completed)||0);
  const activeStory=!!plan&&!plan.over&&!clock?.finished;
  if(activeStory&&(clock?.due||plan.id==='gate'||plan.id==='copy'||plan.id==='home'||plan.id==='first'&&!plan.left))
   return {action:'story',hint:clock?.due?'Mắt Xanh gọi ra cổng':plan.id==='gate'?'Bảy Móc chờ ngoài cổng':plan.id==='copy'?'Bản sao QUÁI! lêDUY đang đợi':plan.id==='home'?'Đưa cả đội về nhà':'Mắt Xanh đã lộ mặt'};
  if(activeStory&&plan.id==='star'&&!plan.left)return {action:'hunt',hint:'Sao băng sắp rơi'};
  if(n===0)return {action:'hunt',hint:'Chọn kèo → Xếp đội → Vào trận'};
  if(n===1)return {action:'hunt',hint:linhUnlocked?'Thử một kèo khác':'Thắng thêm 1 kèo mở Linh'};
  // After the first two hunts, the evening is a meaningful opt-in rhythm:
  // street life is encouraged, not forced (hunting still spends normal shifts).
  if(night)return {action:'street',hint:'Gặp dân · Kiếm xu để rèn'};
  return {action:'hunt',hint:'Săn dị thể · Khám phá'};
 }
 function island(alert){
  const d=dayIndex(),night=s.slot%2;
  let story=null,storyClock=null;try{story=G.Q25Campaign?.plan?.();storyClock=G.Q25Clock?.read?.()}catch{}
  const lead=playLead444(story,storyClock,LD.completed,night,!!G.Q75?.unlocked?.(2));
  const x=button('exit',icon('x'),'exitIsland72','aria-label="Đóng"');
  const terrain='<div class="terrain72"><div class="plate72"></div><i class="beacon72"></i><i class="wakeIsland72"></i><i class="haze72"></i></div>';
  const week=days.map((_,i)=>'<i class="'+(i<d?'past':i===d?'now':'')+'">'+(i===6?'CN':'T'+(i+2))+'</i>').join('');
  const bar='<div class="skyline72">'+x+'<div class="date72" title="Lịch sinh hoạt riêng của Đảo 08"><small>Đảo · T'+number(s.week)+'</small>'+
   '<h2 id="lifeTitle72">'+days[d]+'</h2></div><div class="week72" aria-hidden="true">'+week+'</div>'+
   (G.Q25Clock?.button()||'')+
   '<div class="shift72">'+icon(night?'moon':'sun')+'<span>'+shift86()+'</span></div></div>';
  const n=Math.min(s.clues,4),g=tracked();
  const marks=[1,2,3,4].map(v=>'<i class="'+(v<=n?'lit':'')+'"></i>').join('');
  const progress='<section class="case86"><div><small>Tuần '+number(s.week)+'</small><b>Hoạt động</b></div>'+
    '<div class="count86"><strong>'+n+'/4 dấu</strong><div aria-hidden="true">'+marks+'</div></div><p>'+
    (n===4?'Đủ 4 dấu · Nhận công tuần.':'Thắng kèo săn · +1 dấu')+'</p></section>';
  // The map uses the same actions as the guide and keyboard shortcuts.
  const spot=(cmd,cls,art,label,detail='')=>button(cmd,
   '<span class="disc72">'+art+'</span><strong>'+esc(label)+(detail?'<small>'+esc(detail)+'</small>':'')+'</strong>',
   'pier72 '+cls,detail?'aria-label="'+esc(label+' · '+detail)+'" title="'+esc(detail)+'"':'');
  const pins=spot('mission','mission72',icon('swords'),LD.completed===0?'Vào trận đầu tiên':'Săn quái',lead.action==='hunt'?lead.hint:'Chọn kèo săn')+
   spot('team997','goals72',icon('crew'),'Xếp đội')+
   spot('fishmap444','book87',icon('map'),'Bến Hàm Cá')+
   spot('labmap444','crew87',icon('fort'),'Vườn 444')+
   spot('forge','extras86',icon('fort'),'Xưởng Sắt');
  const cardGate=button('tbc144','<svg aria-hidden="true" viewBox="0 0 56 46"><g transform="translate(20 25) rotate(-16)"><rect x="-11" y="-16" width="22" height="32" rx="3" fill="#1b110b"/><rect x="-9" y="-14" width="18" height="28" rx="2" fill="#b13d28"/><rect x="-6.6" y="-11.6" width="13.2" height="23.2" rx="1" fill="none" stroke="#1b110b" stroke-width="1.2"/><path d="M0-7 5 0 0 7-5 0Z" fill="#f3d79f"/></g><g transform="translate(36 23) rotate(12)"><rect x="-11" y="-16" width="22" height="32" rx="3" fill="#1b110b"/><rect x="-9" y="-14" width="18" height="28" rx="2" fill="#f3dfae"/><rect x="-6.6" y="-11.6" width="13.2" height="23.2" rx="1" fill="none" stroke="#1b110b" stroke-width="1.2"/><path d="M-6 0Q0-7 6 0 0 7-6 0Z" fill="#7fae3e" stroke="#1b110b" stroke-width="1.2"/><circle r="2.1" fill="#1b110b"/></g></svg><span>Đấu bài</span>','tbcMap444','aria-label="Vào Tiêu Bản Chiến" title="Tiêu Bản Chiến" hidden');
  const pin=g&&g.key!=='case'?button(g.code,icon('mark')+'<strong>'+esc(g.title)+'</strong><span>'+esc(g.progress)+'</span>'+icon('next'),'pin86'):'';
  const slip=(cmd,art,name,detail)=>button(cmd,icon(art)+'<span><b>'+name+'</b><small>'+esc(detail)+'</small></span>');
  const dock='<nav class="dock92" aria-label="Điểm đến">'+
   slip('hq','fort','Trụ sở','Xếp đội')+
   slip('street99','map','Vào phố',lead.action==='street'?'Kiếm xu, nhận hỗ trợ':'Gặp cư dân')+
   slip('dan144','mark','Lối về',lead.action==='story'?lead.hint:'Gợi ý')+'</nav>';
  return '<div class="l72wrap l72isle home86 playFirst444 '+(night?'dark72':'')+'" data-play444="'+lead.action+'" data-screen="home">'+bar+
    '<nav class="map87" aria-label="Bản đồ đảo">'+terrain+pins+cardGate+'</nav>'+dock+'<nav class="quick997" aria-label="Lối tắt">'+button('guide92','<span class="chonThu1436" aria-hidden="true">▶</span> Cách chơi')+button('sau444','Đài Rỉ Sét')+button('more143','Khám phá','','aria-expanded="false" aria-controls="menu143"')+'</nav>'+
    '<nav id="menu143" hidden aria-label="Tiện ích">'+button('goals','Mục tiêu')+button('album','Hồ sơ tiêu bản')+button('book','Sổ tay')+button('radio','Radio 444')+button('jobs23','Công tuần')+button('tbc144','Tiêu Bản Chiến')+button('more143','Đóng')+'</nav>'+
    '<div class="log87">'+progress+pin+'</div>'+(alert?'<small role="alert">'+alert+'</small>':'')+'</div>';
 }
 // Four successful shifts stamp a single weekly pay slip. A stamp is progress,
 // never a third spendable currency. Use the island journal's atomic receipt.
 function owed23(){return s.clues>=4&&!s.paid23}
 function rate23(){const r=ldRank();return [Math.round(huntPay30[r]*.6),Math.min(6,3+Math.floor(r/2)) ]}
 function claim23(choice,id){
  if(!['cash','jar'].includes(choice)||!owed23()||s.run||side||id!==clock()||view!=='jobs23')return;
  const [money,jars]=rate23(),xu=choice==='cash'?money:0,gem=xu?0:jars;
  s.encore=true;s.paid23={xu,gem};s.fullStamps25++;
  if(!save(xu,gem,0,'week23/'+s.week)){goto('home');return}
  G.Q59Sound?.play('paper');render('paid23');
 }
 function jobs23(focus){
  const [money,jars]=rate23(),fmt=n=>G.QTien999.balance(n),paid=s.paid23,available=owed23(),done=s.slot===14;
  const meter=[1,2,3,4].map(i=>'<i class="'+(s.clues>=i?'ok23':'')+'">'+i+'</i>').join('');
  const line=available?'Chọn một khoản · Kèo tới +10% sát thương':paid?'Đã nhận '+(paid.xu?fmt(paid.xu):paid.gem+' tiêu bản'):'Thắng kèo săn để đóng đủ 4 dấu.';
  const actions=available?button('pay23-cash','+'+fmt(money),'pay23','style="background:var(--q12-paint)!important"')+button('pay23-jar','+'+jars+' tiêu bản','pay23','style="background:var(--q12-paint)!important"'):button('home',done?'Tổng kết tuần':'Về đảo','pay23');
  dlg.innerHTML='<section class="shift23 weekOnly444" data-screen="jobs23">'+
   '<header>'+button('home',icon('back')+' Về đảo','back143')+'<h2 id="lifeTitle72">Công tuần</h2><div>'+fmt(LD.coins)+' · '+LD.crystals+' tiêu bản</div></header>'+
   '<article><small>TUẦN '+number(s.week)+'</small><h3>'+Math.min(s.clues,4)+'/4 dấu tuần</h3><div class="docket23" aria-label="'+Math.min(4,s.clues)+' trên 4 dấu">'+meter+'</div><p role="status">'+line+'</p></article>'+
   '<footer><div></div><div class="claim23">'+actions+'</div></footer></section>';
  dlg.querySelector(available?'[data-life="pay23-cash"]':'[data-life="home"]')?.focus({preventScroll:true});
 }
 function wrap86(){
  const wins=s.journal.filter(e=>e.kind==='mission'&&!e.lost).length;
  const jobs=s.journal.filter(e=>e.kind!=='mission').length;
  return '<section class="end86" data-screen="wrap86"><header>'+button('exit',icon('x'),'l72square','aria-label="Đóng"')+
    '<small>Tổng kết tuần '+number(s.week)+'</small></header><div><strong>'+Math.min(4,s.clues)+' dấu tuần</strong>'+
    '<h2 id="lifeTitle72">'+wins+' kèo thắng</h2><p>'+(s.slot-jobs)+' lượt săn · '+jobs+' lượt khác</p></div>'+
    '<footer>'+(owed23()?button('jobs23','Nhận công tuần →','l72primary'):button('radio',icon('tape')+' Nghe lại')+button('week','Sang tuần '+(s.week+1)+icon('next'),'l72primary'))+'</footer></section>';
 }
 function crew(){
  if(!G.Q75.unlocked(s.hero))s.hero=G.Q75.main;
  return title('Ai dẫn đội?','Xếp hỗ trợ trước khi vào ải')+'<div class="l72crew">'+heroes.map((h,i)=>{
   const lock=!G.Q75.unlocked(i);
   return button('lead-'+i,face(h)+'<span><b>'+esc(h.name)+'</b><small>'+esc(lock?'Khóa · '+G.Q75.progress(i):h.place)+'</small></span>',lock?'lockedLead75':'','aria-pressed="'+(s.hero===i)+'"'+(lock?' disabled':''))
  }).join('')+'</div>'+button('launch','Nhận kèo','l72primary');
 }
 function result(){
  const e=s.journal.at(-1),note=e.grade30?'Hạng làm việc '+e.grade30+(e.grade30==='S'?' · Tính 2 lần lên hạng':''):'Đã nhận vào túi đội';
  const job30=errands.findIndex(t=>t.gift===e.gift);
  if(job30>=0){
   const t=errands[job30],part=job30===0?'photo':job30===2?'food':'';
   const canContinue=turnOK(clock()),end=s.slot===14;
   const use=part&&!end&&G.QPho143?button('build143-'+part,LD.pho143?.lots?.some(b=>b?.id===part)?'Xem khu phố':part==='photo'?'Xây tiệm ảnh':'Xây quán cơm miễn phí'):'';
   return title(job30===0?'Săn ảnh':t.title,e.grade30?'Kết quả '+e.grade30:'Đã nhận')+
    '<div class="l72receipt earned143"><b>'+esc(e.reward)+'</b><span>'+icon('mark')+
    Math.min(4,s.clues)+'/4 dấu tuần · '+esc(e.gift)+'</span></div>'+
    button('home',esc(end?'Tổng kết tuần':'Về đảo')+' '+icon('next'),'l72primary')+
    (canContinue?'<div class="tiep30">'+button('activity-'+(job30===0?'photo':job30===1?'pump':'ship'),job30===0?'Săn ảnh':job30===1?'Đào đá':'Giao hàng')+button('hunt30','Săn quái')+'</div>'+use:'');
  }
  // Một lý do duy nhất để chơi tiếp, đọc từ tiến độ thật. Không thưởng mới.
  const ngayMai=()=>{
   if(s.slot===14||owed23())return '';
   let t='';
   if(G.QQuan1500?.ready)t='Có '+G.QQuan1500.total()+' món đồ nghề. Ghé phố mở sạp.';
   else if(s.clues===3)t='Còn 1 dấu là nhận công tuần.';
   else{
    const r=ldRank(),left=(LD_THRESH[r+1]??0)-LD.xp;
    if(LD_RANKS[r+1]&&left>0&&left<=(LD_THRESH[r+1]-LD_THRESH[r])*.35)t='Còn '+left+' XP là lên hạng '+LD_RANKS[r+1]+'.';
    else{const h=G.QHem1480,n=h?h.tips.length:0;if(h&&LD.completed&&n<h.total)t='Mẹo hẻm '+n+'/'+h.total+': thử ghép hai món trong trận.'}
   }
   return t?'<p class="mai1480">'+esc(t)+'</p>':'';
  };
  const next=s.slot===14?'Tổng kết tuần':s.slot%2?'Tới buổi tối':'Sang '+days[dayIndex()];
  return title(e.title,s.slot===14?'Hết tuần':s.slot%2?'Còn 1 lượt tối nay':'Đã hết ngày')+
   '<div class="l72talk"><p>'+esc(e.text)+'</p></div>'+
   '<div class="l72receipt"><small>'+esc(note)+'</small><b>'+esc(e.gift)+'</b><span>'+icon('mark')+
   Math.min(4,s.clues)+'/4 dấu tuần'+'</span><span>'+esc(e.reward)+'</span></div>'+
   ngayMai()+
   (s.slot<14&&turnOK(clock())?'<div class="tiep30">'+(job30>=0?button('activity-'+(job30===0?'photo':job30===1?'pump':'ship'),job30===0?'Săn ảnh':job30===1?'Đào đá':'Giao hàng'):'')+button('hunt30','Săn quái ngay '+icon('next'))+'</div>':'')+
   button('home',esc(next)+' '+icon('next'),'l72primary');
 }
 const playButton=()=>button('listen',icon('mark')+' Nghe thử','', 'id="l72play" aria-pressed="false"');
 function pager(list,per=4){
  if(list.length<=per)return '';
  const last=Math.ceil(list.length/per)-1;
  return more(button('prev','‹ Trước','',page===0?'disabled':'')+'<small>'+(page+1)+' / '+(last+1)+'</small>'+
    button('next','Sau ›','',page>=last?'disabled':''));
 }
 function book(){
  const opts={journal:'Nhật ký',items:'Đồ lụm',friends:'Túi đội',album:'Tiêu bản'};
  const tabs=more(Object.entries(opts).map(([k,label])=>button('tab-'+k,label,'','aria-pressed="'+(tab===k)+'"')).join(''));
  if(tab==='album'){
   const list=G.Q78Album.collected();
   return title('Sổ tay',G.Q78Album.progress(list))+tabs+G.Q78Album.grid(list.slice(page*4,page*4+4))+pager(list);
  }
  const price=ldForgePrice(G.Q75?.main??s.hero);
  const arr=tab==='journal'?s.journal.map((e,i)=>[days[i>>1]+' · '+(i%2?'Tối':'Sáng')+' / '+e.title,e.reward?e.text+' · '+e.reward:e.text]).reverse():
   tab==='items'?s.items.map((gift,i)=>[s.oldItems14?.includes(gift)&&!errands.some(t=>t.gift===gift)?'Vật phẩm đã lưu · '+(s.items.length-i):gift,'']):
   [['Tiền công · '+G.QTien999.balance(LD.coins),'Săn quái hoặc nhận ca giao hàng trong phố.'],
    ['Tiêu bản · '+LD.crystals,'Đi săn quái để nhặt tiêu bản.'],
    ['Rèn đội trưởng',price.level>=5?'Đã tối đa':G.QTien999.money(price.coins)+' · '+price.crystals+' tiêu bản'],
    ['Máu cả đội · +'+G.Q999.links()*3+'%','Rèn lần đầu cho mỗi người tăng 3%.']];
  // Giữ nguyên số mục khi xoay máy để khỏi nhảy qua một đoạn nhật ký.
  const per=tab==='journal'?2:4;
  return title('Sổ tay','Tuần '+s.week+' · '+Math.min(4,s.clues)+' dấu tuần')+tabs+
    '<div class="l72entries">'+(arr.slice(page*per,(page+1)*per).map(([k,v])=>'<div><b>'+esc(k)+'</b><span>'+esc(v)+'</span></div>').join('')||
    ('<p>Chưa có gì trong ngăn này. Ghé phố một bữa nghen.</p>'))+'</div>'+pager(arr,per);
 }
 function radio(){
  const m=s.tapes[tape],done=s.slot===14;
  if(!m)return title('Radio 444','Nghe miễn phí · Không tốn lượt')+
   '<div class="l72talk"><p>Chọn “Bật đài” để nghe nhạc. Chọn “Bài khác” để chuyển bài hoặc “Dừng” để trở lại nhạc game.</p></div>'+
   '<small class="l72note">Cuối mỗi tuần, đài tự lưu một băng. Bạn có thể trở lại đây nghe bất cứ lúc nào.</small>'+
   more((s.tapes.length?button('tape','Nghe băng cũ'):'')+button('home','Về đảo','l72primary'));
  const t=tracks[m.track];
  return title('Radio 444','Tuần '+m.week+' · '+m.clues+' dấu tuần')+
    '<div class="l72talk"><p>'+esc(m.broadcast||byline(m))+'</p></div>'+
    (m.broadcast?'<small class="l72note">'+esc(byline(m))+'</small>':'')+
    '<div class="l72song"><b>'+esc(t.title)+'</b><span>'+esc(sounds[m.a])+' × '+esc(sounds[m.b])+'</span><small id="l72status" role="status">'+
    (m.live?m.vocal&&t.vocal?'Vocal · QUÁI! lêDUY':'Bản thu · Xuân Về':'Tín Radio phối')+(m.guest?' · Dacol':'')+(m.cover?' · Ảnh Dũng':'')+'</small></div>'+
    more(playButton()+(s.tapes.length>1?button('tape','Đổi băng '+icon('next')):''))+
    (done?button('week','Sang tuần '+(s.week+1)+(s.tapes[0]?.witness?' · +1 dấu tuần':'')+' '+icon('next'),'l72primary'):button('home','Về đảo','l72primary'));
 }
 function render(focusCode){
  if(view!=='viec')returning86=null;
  if(view!=='radio')stopStation();
  stop();cancelAnimationFrame(sceneFrame);
  const map=view==='home';
  const alert=offline?'Máy đang chặn lưu. Tiến độ chỉ giữ tới lúc tải lại.':conflict?'Lịch đã đổi ở tab khác. Kiểm tra lại lượt nha.':'';
  conflict=false;
  dlg.classList.toggle('atlas72',map);
  if(view==='jobs23'){jobs23(focusCode);return}
  if(view==='wrap86'){
   dlg.innerHTML=wrap86();dlg.querySelector('.l72primary')?.focus({preventScroll:true});
   G.Q25Clock?.visit(dlg,s.event25);return
  }
  if(view==='day801'){dayView();return}
  if(view==='board'){boardView(focusCode);return}
  if(view==='goals'){goalsView();return}

  if(view==='viec'){errandsView(clock(),focusCode);return}
  if(map){
   dlg.innerHTML=island(alert);
   G.Q25Clock?.visit(dlg,s.event25);
   if(!alert&&s.week>1&&s.slot===0&&s.arrived93!==s.week){
    s.arrived93=s.week;
    if(save()){arrival93();return}
   }
   const lead=dlg.querySelector('[data-play444]')?.dataset.play444;
   const target=focusCode||(lead==='story'?'dan144':lead==='street'?'street99':'mission');
   dlg.querySelector('[data-life="'+target+'"]')?.focus?.({preventScroll:true});
   return;
  }
  const back='home';
  const panel=({mission:crew,result,book,radio})[view]();
  const header='<header>'+button(view==='mission'?'board':back,icon('back'),'l72square','aria-label="'+(view==='mission'?'Trở lại':'Về đảo')+'"')+
   '<b>'+icon(s.slot%2||s.slot===14?'moon':'sun')+' Tuần '+number(s.week)+'</b>'+
   '<small>Ví <strong>'+G.QTien999.balance(LD.coins)+'</strong></small><small>Tiêu bản <strong>'+LD.crystals+'</strong></small></header>';
  const footer='<footer>'+button('home',icon('map')+' Về đảo','','aria-pressed="'+(view==='home')+'"')+
   button('book',icon('book')+' Sổ tay','','aria-pressed="'+(view==='book')+'"')+
   (s.slot===14?button('home',icon('book')+' Tổng kết'):button('jobs23',icon('mark')+' Công tuần'))+'</footer>';
  dlg.innerHTML='<div class="l72wrap" data-screen="'+view+'">'+header+cover()+'<section class="l72panel">'+
   (alert?'<small role="alert">'+alert+'</small>':'')+panel+'</section>'+footer+'</div>';
  if(dlg.open){
   const crewRow=dlg.querySelector('.l72crew');
   if(crewRow)G.QKhu1436?.show(crewRow,[...crewRow.querySelectorAll('[data-life]')],s.hero);
   if(view==='radio')refreshStation();
   const target=(focusCode&&dlg.querySelector('[data-life="'+focusCode+'"]'))||dlg.querySelector('[data-life=station],.l72panel button:not(:disabled)');
   target?.focus?.({preventScroll:true});
   if(albumPage())G.Q78Album.illustrate(dlg);
   animateActor();
  }
 }
 function goto(k,focusCode){
  if(s.dig85){k='viec';focusCode=1}
  if(k==='board'&&!side){
   const from=view==='viec'&&returning86?.offers===ldOffers?returning86:null;
   returning86=null;
   if(from&&!from.calendar){close();chosen=from.hero;G.Q60Quick.launch(true);return}
   if(contract(from?.hero??G.Q75?.main??s.hero,clock(),!!from))return;
   k='home';
  }
  view=k;page=0;entered=performance.now();
  if(k==='mission'&&G.Q75)s.hero=G.Q75.main;
  if((k==='home'||k==='extras')&&s.slot===14)view='wrap86';
  if(view==='home'||view==='radio')pick=null;
  if(view==='radio')tape=s.slot===14?0:-1;
  if(view==='book')tab=focusCode==='tab-album'?'album':'journal';
  render(focusCode);
 }
 function clear(){stopStation();stop();cancelAnimationFrame(sceneFrame);clearKeys();cache=null}
 function close(){if(dlg.open){clear();dlg.close()}}
 function open(resume=false){
  if(!native||mode!=='menu'||dlg.open||G.Q59Tap?.active||G.Q444StreetHub?.active)return;
  returning86=null;
  if(!offline){sync();if(!offline){s=unpack(raw);reconcile();recover()}}
  clearKeys();audioStart();dlg.showModal();
  goto('home');
 }
 // Nested screens own focus until dismissed. A transition to combat must not reopen the map.
 function visit92(id,launch){
  close();launch();
  const page=by(id);
  const back=()=>{
   if(mode!=='menu'||doc.querySelector('dialog[open]')||G.Q444StreetHub?.active)return;
   open(true);
   if(id==='hd78guide'&&page?.returnValue==='tour92')(G.QCompass991?.walk||G.Q78Tour.start)();
   else if(id==='hd78guide'&&page?.returnValue==='dan144')G.QDan144?.open();
   else if(id==='missions82'&&view==='home')goto('goals');
   else dlg.querySelector('[data-life=guide92]')?.focus({preventScroll:true});
  };
  if(page?.open)page.addEventListener('close',back,{once:true});
  else back();
 }
 function step(code,id){
  const [cmd,arg]=code.split('-'),i=Number(arg);
  if(cmd==='exit'){close();return}
  if(cmd==='sau444'&&view==='home'){if(!by('menu143')?.hidden)step('more143',id);G.V10Eye?.open();return}
  if(cmd==='ben444'&&view==='home'){G.QBen444?.open();return}
  if(['fishmap444','labmap444'].includes(cmd)&&view==='home'&&!side&&!s.run){
   close();if(!G.QDo99?.enter(true,'activity-'+(cmd==='fishmap444'?'fish':'lab')))open(true);return;
  }
  if(cmd==='dan144'&&view==='home'&&!side){G.QDan144?.open();return}
  if(cmd==='tbc144'&&view==='home'&&!side&&!s.run){ldGoCards1500();return}
  if(cmd==='more143'&&view==='home'){
   const nav=by('menu143'),trigger=dlg.querySelector('.quick997 [data-life=more143]');
   nav.hidden=!nav.hidden;trigger.setAttribute('aria-expanded',String(!nav.hidden));
   (nav.hidden?trigger:nav.querySelector('button')).focus({preventScroll:true});return
  }
  if(cmd==='clock25'){if(view==='home'&&!s.run&&!side)G.Q25Campaign?.open();return}
  if(s.dig85||side&&live?.dig85)return;
  if(cmd==='quests82'&&G.Q82)return visit92('missions82',()=>G.Q82.open());
  if(cmd==='guide92')return visit92('hd78guide',()=>G.Q78HuongDan.openGuide('loop'));
  if(cmd==='pay23'){claim23(arg,id);return}
  if(['jobs23','crew','extras'].includes(cmd)){signal('paper');goto('jobs23');return}
  if(cmd==='day'){goto('day801');return}
  if(cmd==='finish801'&&view==='day801'){
   leaveMonday();goto('home');return;
  }
  if(cmd==='guide801'&&view==='day801'){beginMonday();goto('home');return}
  if(cmd==='goals'&&view==='day801'&&recap())leaveMonday();
  if(cmd==='leave'&&side){fieldClose();return}
  if(cmd==='board'||cmd==='mission'){signal('paper');goto('board');return}
  if(cmd==='build143'&&view==='result'&&!side&&turnOK(id)){
   goto('home');close();if(!G.QDo99?.enter(true,arg))open(true);return;
  }
  if(cmd==='hunt30'&&!side){close();if(!G.Q30Next?.start())open(true);return}
  if(cmd==='hunt'&&!side){contract(G.Q75?.main??s.hero,id);return}
  if(cmd==='lineup'&&!side){goto('mission');return}

  if(cmd==='activity'){openLifeActivity(({photo:0,pump:1,ship:2})[arg]);return}
  if(cmd==='viec'&&G.Q79Work&&index(i,errands)&&(turnOK(id)||inField()&&i<2)){if(s.dig85||inField())goto('viec',i);else openLifeActivity(i);return}
  if(cmd==='unpin'){if(G.Q75?.pin?.()!=null)G.Q75.unpin();else{delete LD.goal80;ldSave()}goto('goals');return}
  if(cmd==='forge'){if(G.Q16Forge?.open(G.Q75.main,'stats'))return;close();ldUpgrade();return}
  if(cmd==='album'){goto('book','tab-album');return}
  if(cmd==='goals'){goto('goals');return}
  if(cmd==='skin'){G.Q444Skins?.open('hip-hop');return}
  if(cmd==='street99'){close();if(!G.QDo99?.enter(true))ldHQ();return}
  if(cmd==='team997'){close();ldHQ();G.Q75?.openTeam(()=>ldHQ());return}
  if(cmd==='hq'){close();ldHQ();return}
  if(['home','book','radio'].includes(cmd)){
   if(view==='home')signal('leaf');
   goto(cmd);return;
  }
  if(cmd==='launch'){contract(s.hero,id);return}
  if(cmd==='lead'){if(G.Q75&&!G.Q75.unlocked(i))return;s.hero=i;render(code);return}
  if(cmd==='station'&&view==='radio'){
   if(mute||!G.Q444Score?.level()){refreshStation('Bật âm thanh trong Cài đặt');return}
   stop();audioStart();
   G.Q444Score.radioStart?.();
   refreshStation(G.Q444Score.radioState?.()?.active?'':'Chưa bắt được sóng. Thử lại nha.');
   return;
  }
  if(cmd==='silence'&&view==='radio'){stopStation();refreshStation();return}
  if(cmd==='listen'){listen(s.tapes[tape]);return}
  if(cmd==='week'){if(owed23()){goto('jobs23');return}nextWeek();goto('home');return}
  if(cmd==='tab'){tab=arg;page=0}
  if(cmd==='prev')page=Math.max(0,page-1);
  if(cmd==='next')page++;
  if(cmd==='tape')tape=(tape+1)%s.tapes.length;
  render(code);
 }
 dlg.addEventListener('click',e=>{
  const b=e.target.closest?.('button[data-life]');
  if(!b||!dlg.open||!dlg.contains(b)||b.disabled)return;
  if(e.isTrusted&&e.detail&&performance.now()-entered<220&&b.dataset.life.startsWith('pay23-'))return;
  if(b.dataset.goal80){
   if(b.dataset.goal80!=='hunt'&&G.Q75?.pin?.()!=null)G.Q75.unpin();
   LD.goal80=b.dataset.goal80;ldSave();
  }
  step(b.dataset.life,clock());
 });
 dlg.addEventListener('cancel',e=>{
  if(side){e.preventDefault();fieldClose();return}
  if(view==='home'&&by('menu143')&&!by('menu143').hidden){e.preventDefault();step('more143',clock());return}
  if(['goals','book','radio','jobs23','result','mission','board'].includes(view)){
   e.preventDefault();goto('home')
  }
 });
 dlg.addEventListener('close',()=>{if(!dlg.open){side=null;clear();dlg.innerHTML=''}});
 // quick60 keeps owning combat. Only the menu entry changes, after the
 // weekly content and native dialog are both ready to display.
 if(native){
  main.title='Bắt đầu hoặc tiếp tục tuần trên đảo Quận 444';
  main.setAttribute('aria-haspopup','dialog');main.setAttribute('aria-controls','life72');
  main.innerHTML='<i class="quickPlay60" aria-hidden="true"></i>CHƠI NGAY<small>Đảo 444 · Chơi theo tuần</small>';
  main.onclick=()=>{if(!G.Q14Story?.begin(()=>open()))open()};
  quick.title='Săn nhanh không tốn lượt. Các kèo khác tính 1 lượt trên đảo.';
  quick.onclick=G.Q60Quick.launch;quick.hidden=false;
 }
})();

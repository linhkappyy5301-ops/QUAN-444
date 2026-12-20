// Quận 444 · Nhịp sống Tôn Đản. One turn is one decision, never wall time.
(()=>{
 'use strict';
 const G=globalThis,D=G.Q72Days,doc=document,by=id=>doc.getElementById(id);
 const dlg=by('life72'),quick=by('life72Open'),main=by('start');
 if(!D||!dlg||!quick||!main||!G.Q60Quick)return;
 const native=typeof dlg.showModal==='function';
 const {heroes,jobs,locals,tracks,sounds,chapters,errands}=D;
 const days=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'];
 const key='qt444-life-v1',rosters={hero:heroes,job:jobs,local:locals};
 const index=(n,list)=>Number.isInteger(n)&&n>=0&&n<list.length;
 const copy=o=>JSON.parse(JSON.stringify(o)),clock=()=>s.week+'/'+s.slot;
 const fresh=()=>({v:1,week:1,slot:0,hero:0,cash:0,art:0,rep:0,clues:0,sounds:[0],
  journal:[],bonds:{},tapes:[],items:[],mix:null,run:false,favors:0,rice85:0,work86:[0,0,0,0],encore:false,performed:false});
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
   if(!o||o.v!==1||!index(o.hero,heroes)||!Number.isInteger(o.week)||o.week<1||
    !Number.isInteger(o.slot)||o.slot<0||o.slot>14||!Array.isArray(o.journal)||o.journal.length!==o.slot||
    typeof o.run!=='boolean'||(o.run&&o.journal.at(-1)?.kind!=='mission')||
    !o.journal.every(e=>e&&typeof e.title==='string'&&typeof e.text==='string'&&(e.sound==null||index(e.sound,sounds)))||
    !Array.isArray(o.sounds)||o.sounds[0]!==0||!o.sounds.every(x=>index(x,sounds))||
    !Array.isArray(o.items)||!Array.isArray(o.tapes)||!o.tapes.every(m=>mixOK(m)&&Number.isSafeInteger(m.week)&&m.week>0&&m.week<=o.week&&index(m.ending,chapters[0].end))||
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
     if(typeof row?.reward==='string')row.reward=row.reward.replace(/([Bb]ộ )Tôn Đản/g,'$1Hip Hop');
    }
    if(e.extra&&e.kind==='mission')e.text=e.text.replace(/([Bb]ộ )Tôn Đản/g,'$1Hip Hop');
   }
   if(!Number.isSafeInteger(o.rice85)||o.rice85<0)o.rice85=0;
   // Import only confirmed receipts. A failed dig never counts as a win.
   o.work86=errands.map((t,i)=>{
    const n=o.work86?.[i];
    if(Number.isSafeInteger(n)&&n>=0)return n;
    const credited=o.journal.filter(e=>e.gift===t.gift||e.extra?.title===t.title&&e.extra?.reward?.includes('+')).length;
    return Math.max(credited,o.items.includes(t.gift)?1:0,i===2?o.rice85:0);
   });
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
 G.Q29.bind(()=>s,()=>save(),()=>render());
 // In 7.x the studio and the hunt had separate wallets. Post each island
 // transaction to the existing hunter save. If the browser closes between
 // the two writes the last receipt is replayed, never the whole journal.
 function post(){
  const tx=s.post80,research=tx?.research??0;
  if(!tx||tx.id===LD.receipt80||typeof tx.id!=='string'||tx.id.length>60||
     !Number.isSafeInteger(tx.xu)||tx.xu< -12||!Number.isInteger(tx.gem)||tx.gem<0||tx.gem>6||
     !Number.isInteger(research)||research<0||research>4||
     !Number.isSafeInteger(LD.crystals+tx.gem)||!Number.isSafeInteger(LD.research+research)||
     !Number.isSafeInteger(LD.coins+tx.xu)||LD.coins+tx.xu<0)return;
  LD.coins+=tx.xu;LD.crystals+=tx.gem;LD.research+=research;LD.receipt80=tx.id;if(ldSave()===false)offline=true;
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
 const weekStory=(w=s.week)=>chapters[G.Q29.index(w)];
 // A saved broadcast keeps its original chapter even when the campaign starts mid-calendar.
 const tapeChapter=m=>index(m?.chapter29,chapters)?chapters[m.chapter29]:chapters.find(c=>c.broadcast.includes(m?.broadcast));
 const unlocked=i=>i===0||i<=Math.max(s.art,s.rep);
 const bond=(kind,i)=>s.bonds[kind+i]||0;
 const turnOK=id=>!s.dig85&&shiftOK(id);
 const shiftOK=id=>s.slot<14&&!s.run&&id===clock()&&mode==='menu'&&!G.Q444StreetHub?.active&&!G.Q59Tap?.active;
 function addSound(n){if(!s.sounds.includes(n))s.sounds.push(n)}
 function keep(gift){
  if(gift&&!s.items.includes(gift)){s.items.unshift(gift);s.items.length=Math.min(s.items.length,80)}
 }
 const ending=()=>s.clues>=4?2:s.clues>=2?1:0;
 // Keep legacy appointments readable. Only a deliberate invitation creates one now.
 const tonight=()=>s.slot%2?s.journal.at(-1)?.invite:null;
 const credit=m=>m&&s.journal.slice().reverse().find(e=>e.signed&&(e.sound===m.a||e.sound===m.b))?.signed;
 function invite(e){
  return e.choice==='plan82'?{kind:'hero',i:2,name:heroes[2].name,label:'Đi chơi với Phương Linh',audio:2}:null;
 }
 const matches=(h,e)=>h&&h.kind===e.kind&&(h.kind==='mix'?[e.a,e.b].includes(h.audio):h.i===e.index);
 function follow(e){
  const h=tonight();
  if(!h)return;
  if(!matches(h,e))return;
  s.clues++;
  e.signed=h.name;e.reward+=' · Giữ hẹn +1 manh mối';
  if(h.kind==='mix')e.sound=h.audio;
 }
 function byline(m){
  const n=m.witness;
  if(!n)return !m.live?'Tín ghép tiếng phố làm nhạc nền.':
   m.vocal?'Duy hát chính. Bản thu đã lưu.':'Bản không lời. Bản thu đã lưu.';
  return (m.guest?'Dacol giữ nhịp. ':'')+(m.vocal?'Duy nhường câu chót cho ':'Duy lùi khỏi mic. Tín xướng tên ')+n+'.';
 }
 function air(){
  if(s.slot!==14||s.run||s.tapes[0]?.week===s.week)return;
  const latest=s.journal.filter(e=>Number.isInteger(e.sound)).map(e=>e.sound);
  const mix=s.mix||{track:0,a:latest[0]??0,b:latest.at(-1)??0,vocal:false,guest:false};
  s.tapes.unshift({...mix,week:s.week,chapter29:G.Q29.index(s.week),ending:ending(),clues:s.clues,
   witness:s.mix?.witness||'',broadcast:weekStory().broadcast[ending()],
   cover:s.journal.some(e=>e.kind==='hero'&&e.index===1),live:!!s.mix});
  s.tapes.length=Math.min(24,s.tapes.length);
 }
 function spend(e,xu=0,gem=0,research=0){
  if(e.kind!=='mission'){
   if(s.slot%2)follow(e);
   else if(e.choice==='plan82')e.invite=invite(e);
  }
  s.slot++;s.journal.push(e);air();return save(xu,gem,research);
 }
 // Keep the counter, the two deliveries and the evening witness on the same case.
 // Read the saved appointment, so other jobs and later visits keep their own dialogue.
 function tuCase(kind,i){
  if(G.Q29.index(s.week)!==0)return null;
  const c=weekStory(),am=s.journal[0];
  if(s.slot===0&&kind==='job'&&i===0)return c.counter;
  if(s.slot===0&&kind==='local'&&i===0)return c.tin;
  if(s.slot!==1||am.kind!=='job'||am.index!==0||!matches(tonight(),{kind,index:i}))return null;
  if(kind==='local'&&i===4)return c.hanh;
  if(kind==='job'&&i===3)return c.sen;
  return null;
 }
 function scene(kind,i){
  const guest=tuCase(kind,i);
  if(guest)return guest;
  const who=rosters[kind][i];
  return who.scenes[(bond(kind,i)+s.week-1)%who.scenes.length];
 }
 function choose(kind,i,opt,id=clock()){
  if(!turnOK(id)||!Object.hasOwn(rosters,kind)||!index(i,rosters[kind]))return false;
  if(kind==='hero'&&i===2&&s.slot%2&&needsDate())return evening(opt,id);
  const who=rosters[kind][i],options=scene(kind,i).choices;
  if(!index(opt,options))return false;
  const c=options[opt];
  return help({kind,index:i,choice:c.kind,title:c.label,result:c.result,gift:c.gift,sound:c.sound});
 }
 function wages({kind,index:i,choice,bonus=0,gems=0,research=0,coins}){
  const pay=coins??(bonus+(kind==='job'?12:0)+(choice==='cash'?12:0)),trust=choice==='bond'||bond(kind,i)===1;
  const gains=[gems&&'+'+gems+' tinh thể',research&&'+'+research+' nghiên cứu',pay&&'+'+pay+' xu',trust&&'+1 tiếng tăm',choice==='art'&&'+1 sáng tạo',choice==='clue'&&'+1 manh mối'].filter(Boolean);
  return {pay,trust,reward:gains.join(' · ')||'Thân hơn với '+rosters[kind][i].name};
 }
 function help(task){
  const {kind,index:i,choice,title,result:text,gift,sound}=task,{pay,trust,reward}=wages(task);
  s.bonds[kind+i]=bond(kind,i)+1;
  if(trust)s.rep++;if(choice==='art')s.art++;if(choice==='clue')s.clues++;
  addSound(sound);keep(gift);
  const badge=task.id?stamp(task.id):'';
  return spend({kind,index:i,choice,title,text,gift,sound,reward:reward+(badge?' · '+badge:'')},pay,task.gems,task.research);
 }
 // An invitation is optional. Every free evening, including Sunday,
 // is eligible even if the morning was used for another activity.
 const needsDate=()=>G.Q82Date&&!G.Q75.unlocked(2);
 function plan(id){
  if(!turnOK(id)||s.slot%2||!needsDate())return false;
  const gift='Mảnh giấy hẹn';
  keep(gift);addSound(3);
  return spend({kind:'hero',index:2,choice:'plan82',title:'Phụ Linh gói đá',sound:3,gift,
   text:'Trong hộp đá có mảnh giấy ghi “Tan chợ, anh qua đón em nha”.',reward:'Hẹn Phương Linh tối nay'});
 }
 function evening(opt,id){
  if(!turnOK(id)||!(s.slot%2)||!needsDate()||!index(opt,G.Q82Date.paths))return false;
  const path=G.Q82Date.paths[opt];
  s.bonds.hero2=bond('hero',2)+1;
  s.datedLinh82=true;
  keep(path.gift);addSound(path.sound);
  const ok=spend({kind:'hero',index:2,choice:'date82',path82:opt,title:path.title,text:path.text,
   sound:path.sound,gift:path.gift,reward:'Phương Linh gia nhập đội'});
  if(!ok)return false;
  if(G.Q75.recruitLinh())G.Q82?.event?.('date');
  return true;
 }
 function openDate(){
  if(!native||!needsDate()||s.run||side||G.Q59Tap?.active||G.Q444StreetHub?.active||
     !['menu','select','hq','board'].includes(mode))return false;
  if(mode!=='menu')menu();
  if(!dlg.open)open(true);
  if(!dlg.open)return false;
  if(s.dig85)return true;
  if(s.slot===14){goto('home');return true}
  goto('date82');return true;
 }
 // One calendar owns the board, recording, side gigs and rewards. No separate job clock.
 // A higher-risk board adds challenge only to this contract. Promotion
 // and the next unlock still depend on completed jobs in the save.
 const tier87=n=>[1,2].includes(n)?n:0;
 function errandList(tier=0,field=false,huntPay=0){
  return errands.map((base,i)=>{
   const done=s.work86[i],baseLevel=wins86.filter(n=>done>=n).length-1,next=wins86[baseLevel+1]??null;
   const level=Math.min(6,baseLevel+tier87(tier));
   const spec=G.Q79Work.rules(level),{rank,locks,flyers,people,stops,blocks}=spec,bonus=level*2;
   const gems=i===1?(field?1:3+Math.floor(level/2)):0;
   const research=i===0&&!field?2+Math.floor(level/3):0;
   const payFloor=0; // 9.9.9: việc vặt trả theo giá thực tế, không ăn theo giá kèo
   const coins=i>=2?Math.max(payFloor,[15,18,22,26,30,35,40][level]):bonus;
   const t={...base,i,done,level,rank,next,bonus,gems,research,coins,who:rosters[base.kind][base.index],
    label:['Săn ảnh','Đào đá','Giao cơm','Phát tờ rơi'][i],pic:'assets/'+base.sprite+'.webp'};
   if(i===2){
    if(G.Q29.index(s.week)===0&&!s.slot&&level===0)Object.assign(t,weekStory().rice);
    else if(level){t.ask='“Giao đủ '+stops+' chỗ trước khi cơm nguội nghen!”';t.result='Tới hộp cuối còn nóng hổi. Cô Tư kéo ghế. “Tới phiên con ăn rồi đó.”'}
   }
   t.rule=['Chụp 3 ảnh · '+(locks?locks+' lần khóa nét':'Tự canh nét'),
    '5 nhát · '+widths86[level]*3+' ô',stops+' điểm giao · '+blocks+' rào chắn',flyers+' tờ · '+people+' khách'][i];
   t.benefit=research?'+'+research+' nghiên cứu':gems?'+'+gems+' tinh thể':i===0?'+1 sáng tạo':'+'+coins+' xu';
   t.reward=wages(t).reward;
   t.timing=(next==null?'Hạng S':(level>baseLevel?'Gốc '+('FEDCBAS'[baseLevel])+' · ':'')+done+'/'+next+' lên '+('FEDCBAS'[baseLevel+1]))+(i===1?'':' · 1 lượt');
   return t;
  });
 }
 function shift86(){
  if(!native||!G.Q79Work?.rules||s.run||live||side||G.Q59Tap?.active)return '';
  if(s.dig85)return 'Đào dở · '+(5-s.dig85.dug.length)+' nhát';
  return s.slot===14?'Hết tuần':s.slot%2?'Tối · 1 lượt':'Sáng · 2 lượt';
 }
 function jobs86(tier=0,huntPay=0){
  return errandList(s.dig85?.tier87??tier,false,huntPay).filter(t=>!s.dig85||t.i===1).map(t=>({...t,bg:'assets/'+t.bg+'.webp'}));
 }
 let returning86=null;
 function take86(i,huntPay=0){
  if(mode!=='board'||!shift86()||!index(i,errands)||ldAccepted||dlg.open||G.Q444StreetHub?.active)return;
  const from={offers:ldOffers,calendar:!!pending,hero:chosen,huntPay,tier:tier87(ldOffers[0]?.risk68)};
  menu();
  if(mode!=='menu')return;
  returning86=from;
  if(!offline){sync();if(!offline){s=unpack(raw);reconcile();recover()}}
  clearKeys();audioStart();dlg.showModal();signal('paper');
  if(s.slot===14)goto('home');else goto('viec',i);
 }
 function stamp(id){
  const i=errands.findIndex(t=>t.id===id);
  s.work86[i]++;
  s.favors++;
  if(id==='rice')s.rice85++;
  if(id==='rice'&&s.rice85===5)return 'Đã mở bộ Há Cảo';
  const tier=wins86.indexOf(s.work86[i]);
  return [s.favors===3?'Đã mở bộ Hip Hop':s.favors<3?'Hip Hop · '+s.favors+'/3':'',
   tier>0?'Lên hạng '+'FEDCBAS'[tier]:''].filter(Boolean).join(' · ');
 }
 const stageMix=()=>s.mix||s.tapes.find(m=>m.live);
 const showReady=()=>!!(stageMix()&&s.rep>=2&&!s.encore&&!s.performed);
 const showHint=()=>s.encore?'Đã có +10% · Đi săn':s.performed?'Thu bài tiếp theo':!stageMix()?'Cần 1 bản thu · 2 tiếng tăm':s.rep<2?'Cần thêm '+(2-s.rep)+' tiếng tăm':'+10% sát thương kèo tới';
 const sideAvailable=()=>!!(live&&!live.extra&&s.run&&ldAccepted&&!ldRewarded&&ldContract===live.c&&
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
   if(t.choice==='clue')s.clues++;
   addSound(t.sound);keep(t.gift);
   reward=[t.id==='mine'?'+1 tinh thể · +1 manh mối':'+1 sáng tạo',trust?'+1 tiếng tăm':'',t.bonus?'+'+t.bonus+' xu':'',stamp(t.id)].filter(Boolean).join(' · ');
  }else{
   if(!showReady())return;
   s.rep+=2;s.encore=true;s.performed=true;
   reward='+2 tiếng tăm · +10% sát thương kèo tới';
  }
  e.extra={title:t?t.title:'Diễn live',reward};
  if(!save(!dry&&t?t.bonus:0,!dry&&t?.id==='mine'?1:0)){
   if(!conflict)s=before;
   fieldClose();return;
  }
  live.extra=e.extra;
  const b=side.trigger;b.disabled=true;b.textContent=(dry?'':'✓ ')+reward;
  if(t?.id!=='mine')fieldClose();
  return true;
 }
 function playShow(id){
  const m=stageMix(),field=!!side;
  if(!showReady()||!G.Q794Show){goto(field?'board':'extras');return}
  G.Q794Show.mount(dlg,{title:tracks[m.track].title,field,play:()=>{if(!audio)listen(m)},stop,back:()=>goto(field?'board':'extras'),finish:()=>{
   if(!dlg.open||view!=='show'||!showReady())return;
   if(field){fieldPay(null);return}
   if(!turnOK(id)){goto('home');return}
   stop();s.rep+=2;s.encore=true;s.performed=true;pick=null;
   const e={kind:'show',choice:'mix',sound:m.a,title:'Diễn live',gift:'Đêm diễn · '+tracks[m.track].title,
    text:'Duy hạ mic. Cả hẻm hát nốt câu cuối. Đội trưởng được thêm 10% sát thương trong kèo săn tiếp theo trên đảo.',
    reward:'+2 tiếng tăm · +10% sát thương kèo tới'};
   keep(e.gift);goto(spend(e)?'result':'home');
  }});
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
  return {stone,hint,dug:[],cols,byRow:level===4};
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
  let settled=false;
  function strike(n){
   if(settled||!cell85(n,site.cols)||site.dug.includes(n)||!dlg.open||view!=='viec'||
      (field?owner!==live||!inField():owner!==s||!shiftOK(id)))return;
   const hit=n===site.stone;
   site.dug.push(n);
   if(!hit&&site.dug.length<5){
    if(!field&&!owner.dig85)site.tier87=tier87(returning86?.tier);
    owner.dig85=site;
    if(field)side.trigger.textContent='Đào tiếp · Còn '+(5-site.dug.length)+' nhát';
    else if(!save()){goto('home');return}
    return 'miss';
   }
   // Resolve before revealing the tile. Closing the dialog or tapping the
   // result twice cannot grant another attempt, turn or payout.
   settled=true;
   delete owner.dig85;
   if(field){
    if(!fieldPay(t,!hit))return;
   }else{
    pick={kind:t.kind,index:t.index};
    const ok=hit?help(t):spend({kind:'dry',title:'Đào hụt ở cống B3',
     text:'Năm nhát cuốc chỉ gặp đá vụn. Cả đội về tay không.',reward:'Không có thưởng'});
    if(!ok){goto('home');return}
   }
   return hit?'hit':'dry';
  }
  function finish(hit){
   if(!settled||!dlg.open||view!=='viec')return;
   if(field){fieldClose();return}
   goto(hit?'result':'home');
   if(hit)G.Q79News?.island(dlg,s);
  }
  return {strike,finish,rows:3,cols:site.cols||4,clue:clue86(site),hint:site.hint,dug:site.dug.slice(),pause:field?fieldClose:close,
   reveal:()=>settled?site.stone:null};
 }
 function errandsView(id,first){
  const field=!!side,list=errandList(field?0:s.dig85?tier87(s.dig85.tier87):returning86?.tier,field,returning86?.huntPay);
  const shaft=list[first]?.id==='mine'?dig85(id,list[first],field):null;
  G.Q79Work.mount(dlg,{list,icon,esc,first,field,shaft,back:()=>goto('board',first),done:i=>{
   if(!dlg.open||view!=='viec'||!index(i,errands)||list[i].id==='mine')return;
   const t=list[i];
   if(field){if(i<2)fieldPay(t);return}
   if(!turnOK(id)){goto('home');return}
   pick={kind:t.kind,index:t.index};
   const ok=help(t);
   goto(ok?'result':'home');
   if(ok)G.Q79News?.island(dlg,s);
  }});
 }
 function boardView(first){
  const stage=showReady();
  const card=(code,bg,pic,owner,label,benefit,tag='')=>button(code,
   '<img alt="" src="assets/'+pic+'"><span><small>'+esc(owner)+'</small><b>'+esc(label)+'</b><em>'+esc(benefit)+'</em></span>',
   tag,'style="--scene:url(assets/'+bg+'.webp)"');
  const work=errandList(0,true).slice(0,2).map(t=>card('viec-'+t.i,t.bg,t.sprite+'.webp','Hạng '+t.rank+' · '+t.rule,t.label,t.benefit));
  const music=card(stage?'show':'locked','xuan-ve','ghost/idle.webp',
   stage?'Đã nhận lịch diễn':'Cần thu âm trên đảo','Diễn live',showHint(),stage?'focus794':'');
  dlg.innerHTML='<div class="viec79 keo794 side794" data-screen="board">'+
   '<div class="ve79">'+button('leave',icon('back'),'l72square','aria-label="Về ngã rẽ"')+
   '<h2 id="lifeTitle72">Việc giữa ải</h2><strong>Không mất lượt</strong></div>'+
   '<p>Chọn một việc hoặc đi tiếp. Đào trượt 5 nhát sẽ mất cơ hội.</p><div class="choices79">'+work.join('')+music+'</div>'+
   '<footer>'+button('leave','Bỏ qua · Chọn hướng đi')+'</footer></div>';
  const locked=dlg.querySelector('[data-life=locked]');if(locked)locked.disabled=true;
  (dlg.querySelector('[data-life="viec-'+first+'"]')||dlg.querySelector('.choices79 .focus794')||dlg.querySelector('.choices79 button'))?.focus({preventScroll:true});
 }
 // Read progress directly from the systems that grant each unlock. Following
 // a card never completes a task or reserves a turn.
 const nextRecruit=()=>[2,1,3,4,5].find(i=>!G.Q75?.unlocked(i));
 function milestones(){
  const c=weekStory(),n=Math.min(4,s.clues);
  const lead=G.Q75?.main??s.hero,{level:v,crystals:gem,coins:price}=ldForgePrice(lead);
  const role=nextRecruit();
  const book=G.Q78Album.status(),r=ldRank(),need=LD_THRESH[r+1];
  const stage=showReady(),wear=s.favors>=3;
  const goal=(key,code,title,progress,tip,done,max,cta=tip)=>({
   key,code,title,progress,tip,cta,pct:Math.min(100,Math.floor(100*done/max))
  });
  const team=role==null?'':G.Q75.progress(role).split(' ')[0],nums=team.split('/').map(Number);
  const craft=v>=5?'hq':LD.crystals<gem?'viec-1':LD.coins<price?'viec-2':'forge';
  const show=s.encore?'hunt':stage?'show':'studio';
  return [
   goal('case','mission',['Mắt Xanh','Bến đò','Mặt B','Trao máy'][chapters.indexOf(c)],n+'/4',
    n===4?'Đủ chứng cứ cho Chủ nhật':'Thắng kèo săn hoặc đào trúng đá',n,4),
   goal('jobs86','mission','Hạng nghề',s.work86.filter(n=>n>=21).length+'/4 S',
    'Mỗi việc lên hạng riêng từ F đến S',s.work86.reduce((a,b)=>a+Math.min(21,b),0),84),
   goal('skin',wear?'skin':'board','Bộ Hip Hop',wear?'Đã mở':s.favors+'/3',wear?'Mặc thử bộ của Duy':'Xong 3 kèo ảnh, đá hoặc làm thêm',s.favors,3,wear?'Mặc thử ngay':'Chụp, đào trúng, giao cơm hoặc phát tờ rơi'),
   goal('show',show,'Sân khấu',s.encore?'+10%':stage?'Sẵn sàng':Math.min(s.rep,2)+'/2',
    s.encore?'Săn với +10% sát thương':stage?'Diễn để tăng 10% sát thương':s.rep>=2?'Thu một bài để diễn':'Thu nhạc lấy 2 tiếng tăm',Math.min(2,s.rep)+(stage||s.encore?1:0),3),
   goal('practice',craft.startsWith('viec-')?'mission':craft,'Nâng cấp',v+'/5',v>=5?'Đã tối đa · Luyện chiêu':'Cần '+price+' xu và '+gem+' tinh thể',v,5,
    v>=5?'Luyện chiêu tại Trụ sở':craft==='forge'?'Dùng '+price+' xu, '+gem+' tinh thể · tăng mạnh máu và công':craft==='viec-1'?'Đào đá · Thiếu '+(gem-LD.crystals)+' tinh thể':'Giao cơm · Thiếu '+(price-LD.coins)+' xu'),
   goal('hunt',role===2?'date82':'hunt',role==null?'Đủ đội':'Mở '+['','Dũng','Linh','Thiện','Khang','Dacol'][role],team||'6/6',
    role==null?'Chọn kèo đi săn':['','Quét quái sống rồi thắng','Hẹn đi chơi một tối','Thắng liền, không trúng đòn','Thắng khi Dũng triệu hồi','Tiến hóa 3 đội trưởng'][role],nums[0]||0,nums[1]||1),
   goal('album','album','Tiêu bản',book.count+'/'+book.total,book.count<3?'3 loài · Quét lọ xa hơn':book.count<6?'6 loài · Đánh dấu lấy mẫu':'Tra điểm yếu từng loài',book.count,book.threshold,
    book.count<3?'Quét lọ xanh · Đủ 3 loài quét xa hơn':book.count<6?'Đủ 6 loài · Đánh dấu để lấy mẫu mới':book.count===book.total?'Đã đủ bộ · Săn dị thể':'Săn loài còn thiếu · Quét lọ xanh'),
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
  const row=(period,name,desc,scene)=>'<article style="--bg801:url(assets/'+scene+')"><small>'+period+'</small><b>'+
   esc(name)+'</b><p>'+esc(desc)+'</p></article>';
  const progress=(title,value,total,text,face)=>'<section style="--hero801:url(assets/'+face+')"><strong>'+value+
   '<em> / '+total+'</em></strong><b>'+title+'</b><small>'+text+'</small></section>';
  const example=row('Sáng','Nhận kèo → Săn ảnh','Chụp đủ 3 ảnh để nhận điểm nghiên cứu.','ban71/z3a.webp')+
   row('Tối','Hẹn Linh','Chọn chỗ đi chơi để mở Phương Linh. Đã có Linh thì nhận kèo tiếp.','ban71/z2a.webp');
  const plan='Thắng kèo săn hoặc đào trúng đá để lấy manh mối. Gom 4 trước tối Chủ nhật.';
  dlg.innerHTML='<div class="day801" data-screen="day801">'+
   '<header><small>ĐẢO 444 · MỘT NGÀY MẪU</small>'+
   '<h2 id="lifeTitle72">Mỗi ngày hai lượt</h2><p>Xem kèo miễn phí. Mỗi buổi chọn một việc.</p></header>'+
   '<div class="shifts801">'+example+'</div><p class="plan801">'+esc(plan)+'</p>'+
   '<h3>Mục tiêu dài hạn · Sưu tầm trọn bộ</h3><div class="sets801">'+
   progress('Nhạc lêDUY',c.songs,c.totalSongs,'Thu âm để mở bài','human-face.png')+
   progress('Nhân vật',c.heroes,c.totalHeroes,!G.Q75.unlocked(2)?'Hẹn Linh đi chơi một tối':'Xem điều kiện ở Đội','linh-face.png')+
   progress('Hồ sơ quái',c.samples,c.totalSamples,'Hạ quái, quét lọ xanh','hem77/m0.webp')+
   '</div><footer>'+button('goals','Mục tiêu')+button('home','Về đảo '+icon('next'),'l72primary')+
   '</footer></div>';
  dlg.querySelector('.l72primary').focus({preventScroll:true});
 }
 function goalsView(){
  const next=nextRecruit(),act=chapters.indexOf(weekStory());
  const art={
   case:[heroes[2].face,heroes[3].face,heroes[0].face,heroes[1].face][act],
   jobs86:locals[0].face,skin:heroes[0].face,show:heroes[5].face,
   practice:jobs[2].face,hunt:heroes[next??s.hero].face,album:'assets/hem77/m0.webp',rank:'assets/duy-face.png'
  };
  const list=milestones().map(g=>{
   const active=g.key===LD.goal80;
   return button(g.code,'<b>'+esc(g.title)+'</b><strong>'+esc(g.progress)+'</strong><small>'+esc(g.tip)+'</small><i aria-hidden="true"></i>',
    '', 'data-goal80="'+g.key+'" aria-pressed="'+active+'" style="--pct:'+g.pct+'%;--face80:url('+art[g.key]+')"');
  });
  const why='Đủ 2 hoặc 4 manh mối sẽ mở thêm chi tiết trong bản tin tối Chủ nhật.';
  const rewards=G.Q82?button('quests82','Nhiệm vụ','questLink82'):'';
  dlg.innerHTML='<div class="goals794 track80" data-screen="goals"><header>'+button('home',icon('back'),'l72square','aria-label="Về đảo"')+
   '<h2 id="lifeTitle72">Mục tiêu</h2>'+rewards+button('replay','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6M10 9l5 3-5 3z"/></svg><span>Xem lại phim</span>','replay82','aria-label="Xem lại phim" title="Xem lại phim"')+'</header>'+
   '<p>'+esc(why)+'</p><div>'+list.join('')+'</div><footer>'+button('day','Ngày mẫu')+'<span>Chạm để ghim và đi ngay.</span>'+
   (LD.goal80?button('unpin','Bỏ ghim'):'')+'</footer></div>';
  (dlg.querySelector('[data-goal80][aria-pressed=true]')||dlg.querySelector('[data-goal80]')).focus({preventScroll:true});
 }
 function record(track,a,b,vocal,id=clock(),guest=false){
  if(!turnOK(id)||!mixOK({track,a,b,vocal})||!unlocked(track)||!s.sounds.includes(a)||!s.sounds.includes(b)||
    (vocal&&!tracks[track].vocal)||guest&&LD.coins<12)return false;
  const h=tonight(),witness=matches(h,{kind:'mix',a,b})?h.name:credit({a,b});
  s.performed=false;
  s.mix={track,a,b,vocal,guest:!!guest,witness:witness||''};s.art++;s.rep+=(guest?2:1);
  const gift='Bản thu · '+tracks[track].title;keep(gift);
  return spend({kind:'mix',choice:'mix',a,b,guest:!!guest,title:'Thu cùng Lê Duy',text:(guest?'Dacol gõ thêm nhịp. ':'')+
   (s.mix.vocal?'Duy thu xong phần hát. ':'Duy giữ bản không lời. ')+
   (witness?'Tín ghi tên '+witness+' lên băng. Tuần sau có sẵn 1 manh mối.':'Tín nhắn “Chủ nhật tôi phát bản này cho cả hẻm nghe!”'),
   gift,sound:a,reward:(guest?'−12 xu · ':'')+'+1 sáng tạo · +'+(guest?2:1)+' tiếng tăm'},guest?-12:0);
 }
 function nextWeek(){
  if(mode!=='menu'||s.slot!==14||s.run||s.tapes[0]?.week!==s.week)return false;
  if(G.Q29.pending())return false;
  Object.assign(s,{week:s.week+1,slot:0,clues:s.tapes[0]?.witness?1:0,journal:[],mix:null});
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
  e.text='Trong miệng cá có tấm vé của chú Bảy. Dấu vảy rồng dẫn tới gốc đa.';
  e.reward='+1 manh mối';
  return save();
 }
 function settle(result,persist=true){
  if(!s.run)return;
  const e=s.journal[s.slot-1];
  s.run=false;
  if(e?.kind==='mission'){
   if(result==='win'){
    const lines={
     rush:'Báo đăng Duy tới sớm ba phút. Cô lao công ở lại trễ ba tiếng.',iron:'Máu Duy dính trên lưỡi thép. Biên lai tính thêm tiền lau.',
     rice:'Cô bán cơm ghi sổ phần Duy. Cột người trả tiền vẫn còn trống.',market:'Bụng con quái rao cơm sườn bằng giọng cô Tư. Cô nghe xong, lặng lẽ sờ cổ.',
     film:'Dũng đưa ảnh. “Con quái chết rồi, ông. Khúc này người ta chạy vì ông đó.”',radio:'Bản tin đọc đúng giờ Duy về trước khi anh kịp rời hiện trường.',
     rescue:'Tiếng kêu cứu lọt vào băng. Trên báo, người ta chỉ chép lời Duy.',shadow:'Máy ảnh chụp hai cái bóng. Cả hai cùng đội mũ của Duy.',
     hunters:'Ba thợ săn nộp ba bản tường trình. Bản nào cũng mở đầu bằng “Một mình tôi”.',
     drain:'Nắp cống đậy lại. Dưới đó còn người gõ đúng nhịp bài của Duy.',meteor:'Trên phim, sao băng bay từ mặt đất về trời.',
     repair:'Vy gỡ miếng sắt dưới đế giày Duy. Đó là thẻ tên của người vừa báo mất tích.',plate:'Tấm giáp gò từ bảng số nhà. Duy nhớ đã gõ cửa căn đó.',
     bandage:'Y tá hỏi Duy có người nhà không. Anh mở danh bạ, rồi tự ký.'
    };
    e.text=lines[e.path]||'Tín nhận băng hiện trường. “Được rồi, thêm một bằng chứng để phát tối Chủ nhật.”';
    const early=e.ferry99&&s.ferry99==='found';
    if(e.ferry99){
     s.ferry99='closed';
     e.text='Đã tìm được chú Bảy ở bến bên kia.';
    }
    e.reward='+1 tiếng tăm'+(early?'':' · +1 manh mối');
    s.rep++;if(!early)s.clues++;
    e.gift='Băng hiện trường · '+e.title;keep(e.gift);addSound(e.sound);
   }else{
    e.text=result==='loss'?'Cả đội rút về trụ sở. Để bữa khác gỡ lại.':'Cả đội đã rời hiện trường.';
    delete e.sound;e.lost=true;
   }
   if(e.clue99){
    e.text+=' Cả đội giữ được tấm vé có vảy rồng ở B3.';
    if(!e.lost)e.reward+=' · +1 manh mối ở B3';
   }
   if(e.extra)e.text+=' · '+e.extra.title+' · '+e.extra.reward;
  }
  air();if(persist)save();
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
  if(pending&&mode==='board'){
   const back=by('ldSwap');
   if(back){
    back.onclick=returnHome;
    // Keep Escape on the same node. Also expose it outside the optional filters.
    const more=by('boardMore60');
    if(more&&native){
     back.classList.remove('secondary');back.classList.add('navBoard60','islandReturn72');more.before(back);
     // The board decorator assigns its standard Đổi đội caption on insertion.
     Promise.resolve().then(()=>{if(back.isConnected)back.textContent='‹ Về đảo'});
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
  if(spend({kind:'mission',...(run.c.do99?{ferry99:true}:{}),boost:run.boost,title:String(run.c.title||'Hợp đồng'),sound:[1,5,2,4,3,0][run.hero],
   text:'Đang thám hiểm'}))live=run;
 });
 ldComplete=function(){
  const r=live,watch=r&&ldAccepted&&r.c===ldContract&&!ldRewarded,n=LD.completed;
  if(watch&&s.run)s.journal.at(-1).path=Q4.plan?.[Q4.idx]?.route786?.id;
  const result=complete.apply(this,arguments);
  if(watch&&ldRewarded&&!r.settled&&LD.completed>n&&r.c.a5==='fin')G.Q29.victory();
  if(watch&&ldRewarded){
   if(!r.settled){r.settled=true;settle(LD.completed>n?'win':'loss')}
   if(mode==='end'&&native){
    const report=by('dialog')?.querySelector('.report80');
    if(report&&LD.completed>n&&!r.c.dem&&!q4StoryRoute(r.c)){
     const g=tracked(),proof=weekStory().proof[ending()];
     const lead=g&&g.key!=='case'?g.title+' · '+g.progress:proof;
     report.textContent='Băng hiện trường · '+Math.min(s.clues,4)+'/4 manh mối. '+lead;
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
 function activity992(target,i){
  if(mode!=='menu'||!dlg.open||view!=='home'||!turnOK(clock()))return false;
  if(target==='viec'&&(!index(i,errands)||!G.Q79Work))return false;
  goto(target,i);return true;
 }
 G.Q72Life=Object.freeze({work992:i=>activity992('viec',i),studio992:()=>activity992('studio'),read:()=>({...copy(s),cash:LD.coins}),choose,record,nextWeek,contract,open,setLead,jobs86,shift86,take86,
  beginMonday,collection,openDate,pray99,prayed99,clue99,datedLinh:()=>s.datedLinh82===true,
  guidedHunt:()=>guided()&&(!s.slot&&!!pending||s.slot===1&&s.run&&live?.c===ldContract&&!ldRewarded),
  goal:tracked,favors:()=>s.favors,deliveries:()=>s.rice85,fieldStart,sideOpen,sideAvailable,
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

 const roomBg=['xuan-ve','ban71/z0a','ban71/z2a','ban71/z2b','film69/b3','ghost/thuthiem'];
 const jobBg=['ban71/z2b','ban71/z0b','ban71/z3b','ban71/z2a','ban71/z3a'];
 const weekdayBg=['tape/dawn','ban71/z3a','ban71/z0a','xuan-ve','ban71/z2b','ban71/z3a','tape/dawn'];
 const nightBg=['ban71/z0b','ghost/thuthiem','ban71/z2a','ban71/z1b','story/hem-dem','xuan-ve','ghost/thuthiem'];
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
  const day=Math.min(6,shown>>1),night=shown%2||shown===14,show=view==='story'||view==='result';
  const rec=view==='studio'||view==='radio'||view==='result'&&!pick,p=show&&pick?person():null;
  const bg=rec?'xuan-ve':p?(pick.kind==='job'?jobBg[pick.index]:pick.kind==='hero'?roomBg[pick.index]:nightBg[pick.index]):(night?nightBg:weekdayBg)[day];
  const w=view==='radio'?s.tapes[tape]?.week||s.week:s.week,chapter=weekStory(w);
  const sign=scene!==null?heroes[scene].place:rec?(view==='radio'?'ĐÀI TÍN · 04:44':'PHÒNG THU · XUÂN VỀ'):p?p.place:night?'TÔN ĐẢN · 20:44':'TÔN ĐẢN · 07:44';
  // Dialogue stays with the speaker. A saved report is never spoken by the next visitor.
  const due=view==='story'&&matches(tonight(),pick),m=view==='radio'?s.tapes[tape]:null;
  const news=night?chapter.nights[day]:chapter.days[day];
  let source=days[day]+' · '+(night?'Tối':'Sáng'),quote=news;
  if(albumPage()){source='Khứa Dũng · Lưu trữ';quote='Quét lọ xanh để lưu vào album. Mẫu trùng vẫn được đếm.'}
  else if(view==='mission'){
   source=s.encore?'Đội trưởng · +10% sát thương':'Săn dị thể · 1 lượt khi vào trận';
   quote='Qua ải đầu, nhận kèo giữa ải trước khi chọn đường. Không tốn thêm lượt.';
  }else if(view==='story'){
   source=p.name+(due?' · Đúng hẹn':'');
   quote=tuCase(pick.kind,pick.index)?.line||p.lines[Math.min(2,bond(pick.kind,pick.index))];
  }else if(view==='result'){
   source='Đã xong · '+days[day];
   quote=s.clues>=4?'Đã đủ manh mối cho tuần này.':s.clues+'/4 manh mối · Đi săn hoặc đào đá để tìm thêm.';
  }else if(view==='book'&&tab==='journal'){
   source='Vụ án tuần '+number(s.week);
   quote='Gom 2 hoặc 4 manh mối để nghe thêm chứng cứ trong bản tin tối Chủ nhật.';
  }else if(view==='radio'){
   const recorded=tapeChapter(m);
   source=m?'BĂNG '+number(w)+' · '+(recorded?.title||'Lưu trữ'):'ĐÀI TÍN · 04:44';
   quote=m?(recorded?.lead||'Bản phát thanh đã lưu · Tuần '+w):'Bài ít nghe sẽ được ưu tiên phát trước.';
  }else if(view==='studio'){
   source='Tín Radio · Chủ nhật';
   quote=s.rep>=2?'Có bản thu và 2 tiếng tăm thì diễn live được. Diễn xong, kèo săn tới tăng 10% sát thương.':'Thu một mình +1 tiếng tăm, có Dacol +2. Đủ 2 thì đi diễn.';
  }
  return '<section class="l72scene" style="--picture:url(assets/'+bg+'.webp)">'+
   '<div class="l72sky"'+(scene!==null?' data-scene788="'+scene+'"':'')+'></div><i class="l72glow"></i>'+
   (view==='radio'?station()+'<div class="l72reel">'+cassette(w,m)+'</div>':
   '<div class="l72sign"><i></i>'+esc(sign)+'</div>'+
   (rec?cassette(w,view==='result'?s.mix:edit):'<canvas id="l72actor" aria-hidden="true" width="450" height="340"></canvas>'))+
   '<div class="l72caption"><small>'+esc(source)+'</small><p>'+esc(quote)+'</p></div></section>';
 }
 function cassette(w,m){
  return '<div class="l72cassette'+(m?.cover?' photo72':'')+'"><div><small>XUÂN VỀ &nbsp; / &nbsp; '+String(w).padStart(2,'0')+'</small><b>'+esc(m?tracks[m.track].title:'Tần số 444')+'</b>'+
   '<i><u></u><u></u></i></div><footer>QUẬN 444 &nbsp; ◆ &nbsp; MẶT '+((m?.chapter29??G.Q29.index(w))===2?'B':'A')+'</footer></div>';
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
 // Đi thẳng vào bản đồ. Phim đầu tuần chỉ phát khi chọn xem lại.
 function film(auto=false){
  stopStation();stop();cancelAnimationFrame(sceneFrame);view='cinema';
  G.Q794Scene.play(dlg,s.week,()=>{if(dlg.open&&view==='cinema')goto('home')},auto);
 }
 function offers(){
  const d=dayIndex(),night=s.slot%2;
  return {job:(d+2*(s.week-1)+night*3)%jobs.length,local:(d+s.week-1+night*4)%locals.length};
 }
 const cases86=['Tìm nguồn phát','Tìm 14 hành khách','Nghe cuộn băng gốc','Tìm người cầm máy'];
 // Film the live harbour once per save, after the weekly rollover.
 function arrival93(){
  const root=dlg.querySelector('.home86'),skip=doc.createElement('button');
  const still=G.matchMedia?.('(prefers-reduced-motion: reduce)').matches||G.Q4J?.state?.reduce;
  root.classList.add('landing93');
  const controls=root.querySelectorAll('.skyline72,.pier72,.dock92,.log87');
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
   if(dlg.open)root.querySelector('.mission72').focus({preventScroll:true});
  }
  skip.onclick=finish;dlg.addEventListener('close',finish);
 }
 function island(alert){
  const d=dayIndex(),night=s.slot%2;
  const x=button('exit',icon('x'),'exitIsland72','aria-label="Đóng"');
  const terrain='<div class="terrain72"><div class="plate72"></div><i class="beacon72"></i><i class="wakeIsland72"></i><i class="haze72"></i></div>';
  const week=days.map((_,i)=>'<i class="'+(i<d?'past':i===d?'now':'')+'">'+(i===6?'CN':'T'+(i+2))+'</i>').join('');
  const archive=button('ch29','','','aria-label="Xem cốt truyện Ngày thứ 29 · Tuần '+number(s.week)+' · '+days[d]+'" title="Xem lại cốt truyện" style="position:absolute;inset:0;width:100%;height:100%;padding:0;min-width:0;min-height:0;background:none;box-shadow:none;border:0"');
  const bar='<div class="skyline72">'+x+'<div class="date72" style="position:relative"><small>Tuần '+number(s.week)+' · Truyện ›</small>'+
   '<h2 id="lifeTitle72">'+days[d]+'</h2>'+archive+'</div><div class="week72" aria-hidden="true">'+week+'</div>'+
   '<div class="shift72">'+icon(night?'moon':'sun')+'<span>'+shift86()+'</span></div></div>';
  const n=Math.min(s.clues,4),act=chapters.indexOf(weekStory()),g=tracked();
  const marks=[1,2,3,4].map(v=>'<i class="'+(v<=n?'lit':'')+'"></i>').join('');
  const progress='<section class="case86"><div><small>Vụ án tuần '+number(s.week)+'</small><b>'+cases86[act]+'</b></div>'+
    '<div class="count86"><strong>'+n+'/4 manh mối</strong><div aria-hidden="true">'+marks+'</div></div><p>'+
    (n===4?'Đã đủ chứng cứ. Xem kết quả cuối Chủ nhật.':'Thắng kèo săn hoặc đào trúng đá · +1 manh mối')+'</p></section>';
  // The map uses the same actions as the guide and keyboard shortcuts.
  const spot=(cmd,cls,art,label,detail='')=>button(cmd,
   '<span class="disc72">'+art+'</span><strong>'+esc(label)+(detail?'<small>'+esc(detail)+'</small>':'')+'</strong>',
   'pier72 '+cls,detail?'aria-label="'+esc(label+' · '+detail)+'" title="'+esc(detail)+'"':'');
  const pins=spot('mission','mission72',icon('swords'),'Nhận kèo',s.encore?'Săn quái +10% sát thương':'3 hồ sơ ngẫu nhiên')+
   spot('goals','goals72',icon('mark'),'Mục tiêu','Nhiệm vụ')+
   spot('book','book87',icon('book'),'Sổ tay')+
   (needsDate()?spot('date82','date86',face(heroes[2]),'Hẹn Linh',night?'Mở nhân vật':'Đi chơi buổi tối'):
     spot('crew','crew87',face(heroes[s.hero]),'Gặp đội'))+
   spot('extras','extras86',icon('map'),'Trong hẻm');
  const pin=g&&g.code!=='date82'&&g.key!=='case'?button(g.code,icon('mark')+'<strong>'+esc(g.title)+'</strong><span>'+esc(g.progress)+'</span>'+icon('next'),'pin86'):'';
  const slip=(cmd,art,name,detail)=>button(cmd,icon(art)+'<span><b>'+name+'</b><small>'+esc(detail)+'</small></span>');
  const dock='<nav class="dock92" aria-label="Điểm đến">'+
   slip('hq','fort','Trụ sở','Đội hình')+
   slip('street99','map','Vào phố',G.QDo99?.invitation()||'Chuyến đò')+
   slip('guide92','book','Cách chơi','Dẫn đường')+'</nav>';
  return '<div class="l72wrap l72isle home86 '+(night?'dark72':'')+'" data-screen="home">'+bar+
    '<nav class="map87" aria-label="Bản đồ đảo">'+terrain+pins+'</nav>'+dock+'<nav class="quick997" aria-label="Quản lý nhân vật">'+button('team997','Đổi đội trưởng')+button('stats997','Nâng cấp')+button('skill997','Luyện kỹ năng')+'</nav>'+
    '<div class="log87">'+progress+pin+'</div>'+(alert?'<small role="alert">'+alert+'</small>':'')+'</div>';
 }
 function extras86(){
  const {job,local}=offers(),h=tonight();
  const link=(cmd,pic,name,tip,attrs='')=>button(cmd,pic+'<span><b>'+esc(name)+'</b><small>'+esc(tip)+'</small></span>', '',attrs);
  const saved=h&&s.journal.at(-1)?.choice!=='plan82'?link('meet',icon('talk'),h.label,'Cuộc hẹn đã lưu · +1 manh mối'):'';
  return '<section class="alley86" data-screen="extras"><header>'+button('home',icon('back'),'l72square','aria-label="Về đảo"')+
   '<h2 id="lifeTitle72">Trong hẻm</h2><strong>'+shift86()+'</strong></header><p>Nghe đài miễn phí. Việc khác tốn 1 lượt khi xác nhận.</p><div>'+
   link('radio',icon('tape'),'Radio 444','Nghe nhạc và băng cũ')+
   link('studio',icon('mic'),'Thu âm','+1 tiếng tăm · Mở nhạc')+
   link('show',face(heroes[5]),'Diễn live',showHint(),showReady()?'':'disabled')+
   (needsDate()?link('crew',face(heroes[s.hero]),'Gặp đội','Chọn người trò chuyện'):'')+
   link('job-'+job,face(jobs[job]),jobs[job].name,'Phụ việc · +12 xu')+
   link('local-'+local,face(locals[local]),locals[local].name,locals[local].task)+saved+
   '</div></section>';
 }
 function wrap86(){
  const c=weekStory(),idx=ending();
  return '<section class="end86" data-screen="wrap86"><header>'+button('exit',icon('x'),'l72square','aria-label="Đóng"')+
    '<small>Tổng kết tuần '+number(s.week)+'</small></header><div><strong>'+s.clues+' manh mối</strong>'+
    '<h2 id="lifeTitle72">'+esc(c.title)+'</h2><p>'+esc(G.Q29.pending()?c.lead:c.broadcast[idx])+'</p></div>'+
    '<footer>'+button('radio',icon('tape')+' Nghe lại')+button('week','Sang tuần '+(s.week+1)+icon('next'),'l72primary')+'</footer></section>';
 }
 function crew(mission){
  if(mission&&G.Q75&&!G.Q75.unlocked(s.hero))s.hero=G.Q75.main;
  return title(mission?'Ai dẫn đội?':'Gặp ai hôm nay?',mission?'Xếp hỗ trợ trước khi vào ải':'Chọn 1 người · +1 thân tình')+
   '<div class="l72crew">'+heroes.map((h,i)=>{
    const locked=mission&&G.Q75&&!G.Q75.unlocked(i);
    const date=!mission&&i===2&&needsDate();
    const info=date?(s.slot%2?'Hẹn đi chơi · Mở Linh':'Hẹn tối nay'):locked?'Khóa · '+G.Q75.progress(i):mission?h.place:i===0?'Tìm giọng bè':h.task;
    return button((mission?'lead-':'hero-')+i,face(h)+'<span><b>'+esc(h.name)+'</b><small>'+esc(info)+'</small></span>',
     locked?'lockedLead75':(date&&s.slot%2||!mission&&matches(tonight(),{kind:'hero',index:i}))?'due789':'',mission?'aria-pressed="'+(s.hero===i)+'"'+(locked?' disabled title="'+esc(G.Q75.condition(i))+'"':''):'');
   }).join('')+'</div>'+
   (mission?button('launch','Xem 3 hợp đồng '+icon('next'),'l72primary'):'');
 }
 function story(){
  const who=person(),v=scene(pick.kind,pick.index);
  const due=matches(tonight(),pick);
  const hint=c=>wages({...pick,choice:c.kind}).reward;
  return title(v.task||who.task,due?'Giữ hẹn · +1 manh mối':'Chọn 1 · Tốn 1 lượt')+
   '<div class="l72talk">'+face(who)+'<div><b>'+esc(who.name)+'</b><p>'+esc(v.text)+'</p></div></div>'+
   v.choices.map((c,j)=>button('decision-'+j,'<span>'+esc(c.label)+'</span><small>'+esc(hint(c))+'</small>'+icon('next'),'l72answer')).join('')+
   '<small class="l72note">'+(s.slot%2?'Chọn xong là hết ngày.':'Tối bạn có thể chọn việc khác.')+'</small>';
 }
 function result(){
  const e=s.journal.at(-1),note='Đã ghi vào sổ tay';
  const next=s.slot===14?'Tổng kết tuần':s.slot%2?'Tới buổi tối':'Sang '+days[dayIndex()];
  return title(e.title,s.slot===14?'Hết tuần':s.slot%2?'Còn 1 lượt tối nay':'Đã hết ngày')+
   '<div class="l72talk"><p>'+esc(e.text)+'</p></div>'+
   '<div class="l72receipt"><small>'+esc(note)+'</small><b>'+esc(e.gift)+'</b><span>'+icon('mark')+
   esc(sounds[e.sound])+'</span><span>'+esc(e.reward)+'</span></div>'+
   button('home',esc(next)+' '+icon('next'),'l72primary');
 }
 const playButton=()=>button('listen',icon('mark')+' Nghe thử','', 'id="l72play" aria-pressed="false"');
 function studio(){
  const t=tracks[edit.track],withGuest=edit.guest,count=tracks.filter((_,i)=>unlocked(i)).length;
  const h=tonight(),due=matches(h,{...edit,kind:'mix'}),who=due?h.name:credit(edit);
  const tip=due?'Thu cùng '+who+' để lấy 1 manh mối.':who?'Bản thu có giọng '+who+' · Tuần tới thêm 1 manh mối.':
   'Có thể bấm Thu ngay. '+(withGuest?'Mời Dacol tốn 12 xu, được 2 tiếng tăm.':'Thu một mình được 1 tiếng tăm.');
  const fader=(side,name)=>button('flip-'+side,'<small>'+name+'</small><b>'+esc(sounds[edit[side]])+'</b>'+icon('next'),'l72pad',s.sounds.length<2?'disabled':'');
  return title('Phòng thu','Chỉnh nhạc tùy thích · Thu tốn 1 lượt')+
   button('track','<span><small>BẢN NỀN · '+(edit.track+1)+' / '+count+'</small><b>'+esc(t.title)+'</b></span>'+(count>1?icon('next'):'<small>Thu để mở bài mới</small>'),'l72track',count>1?'':'disabled')+
   more(fader('a','ÂM A')+fader('b','ÂM B'))+
   more(button('voice',edit.vocal?'Có giọng Duy':'Chỉ beat','',t.vocal?'aria-pressed="'+edit.vocal+'"':'disabled')+
    button('guest',withGuest?'Cùng Dacol · +2 tiếng tăm':'Mời Dacol · 12 xu','',LD.coins<12?'disabled':'aria-pressed="'+withGuest+'"'))+
   '<small id="l72status" role="status">'+esc(tip)+'</small>'+
   more(playButton()+button('record','Thu · 1 lượt','l72primary'));
 }
 function pager(list,per=4){
  if(list.length<=per)return '';
  const last=Math.ceil(list.length/per)-1;
  return more(button('prev','‹ Trước','',page===0?'disabled':'')+'<small>'+(page+1)+' / '+(last+1)+'</small>'+
    button('next','Sau ›','',page>=last?'disabled':''));
 }
 function book(){
  const opts={journal:'Nhật ký',items:'Đồ lụm',friends:'Thân tình',album:'Tiêu bản'};
  const tabs=more(Object.entries(opts).map(([k,label])=>button('tab-'+k,label,'','aria-pressed="'+(tab===k)+'"')).join(''));
  if(tab==='album'){
   const list=G.Q78Album.collected();
   return title('Sổ tay',G.Q78Album.progress(list))+tabs+G.Q78Album.grid(list.slice(page*4,page*4+4))+pager(list);
  }
  const arr=tab==='journal'?s.journal.map((e,i)=>[days[i>>1]+' · '+(i%2?'Tối':'Sáng')+' / '+e.title,e.text+(e.signed?' · Đúng hẹn với '+e.signed+' ('+sounds[e.sound]+')':e.missed?' · Lỡ hẹn với '+e.missed:e.invite?' · Hẹn tối nay · '+e.invite.label:'')]).reverse():
   tab==='items'?s.items.map(gift=>[gift,'']):Object.keys(rosters).flatMap(k=>rosters[k].map((h,i)=>[h.name+' · '+bond(k,i)+' lần',bond(k,i)?h.lines[Math.min(2,bond(k,i))]:''])).filter(r=>r[1]);
  // Giữ nguyên số mục khi xoay máy để khỏi nhảy qua một đoạn nhật ký.
  const per=tab==='journal'?2:4;
  return title('Sổ tay','Tuần '+s.week+' · '+s.clues+' manh mối')+tabs+
    '<div class="l72entries">'+(arr.slice(page*per,(page+1)*per).map(([k,v])=>'<div><b>'+esc(k)+'</b><span>'+esc(v)+'</span></div>').join('')||
    '<p>Chưa có gì trong ngăn này. Ghé phố một bữa nghen.</p>')+'</div>'+pager(arr,per);
 }
 function radio(){
  const m=s.tapes[tape],done=s.slot===14;
  if(!m)return title('Radio 444','Nghe miễn phí · Không tốn lượt')+
   '<div class="l72talk"><p>Chọn “Bật đài” để nghe nhạc. Chọn “Bài khác” để chuyển bài hoặc “Dừng” để trở lại nhạc game.</p></div>'+
   '<small class="l72note">Cuối mỗi tuần, đài tự lưu một băng. Bạn có thể trở lại đây nghe bất cứ lúc nào.</small>'+
   more((s.tapes.length?button('tape','Nghe băng cũ'):'')+button('home','Về đảo','l72primary'));
  const t=tracks[m.track];
  return title('Radio 444','Tuần '+m.week+' · '+m.clues+' manh mối')+
    '<div class="l72talk"><p>'+esc(m.broadcast||tapeChapter(m)?.end[m.ending]||'Bản thu lưu trữ · Tuần '+m.week)+'</p></div>'+
    (m.broadcast?'<small class="l72note">'+esc(byline(m))+'</small>':'')+
    '<div class="l72song"><b>'+esc(t.title)+'</b><span>'+esc(sounds[m.a])+' × '+esc(sounds[m.b])+'</span><small id="l72status" role="status">'+
    (m.live?m.vocal?'Vocal · Lê Duy':'Bản thu · Xuân Về':'Tín Radio phối')+(m.guest?' · Dacol':'')+(m.cover?' · Ảnh Dũng':'')+'</small></div>'+
    more(playButton()+(s.tapes.length>1?button('tape','Đổi băng '+icon('next')):''))+
    (done?button('week','Sang tuần '+(s.week+1)+(s.tapes[0]?.witness?' · +1 manh mối':'')+' '+icon('next'),'l72primary'):button('home','Về đảo','l72primary'));
 }
 function render(focusCode){
  if(view!=='viec')returning86=null;
  if(view!=='radio')stopStation();
  stop();cancelAnimationFrame(sceneFrame);
  const map=view==='home';
  const alert=offline?'Máy đang chặn lưu. Tiến độ chỉ giữ tới lúc tải lại.':conflict?'Lịch đã đổi ở tab khác. Kiểm tra lại lượt nha.':'';
  conflict=false;
  dlg.classList.toggle('atlas72',map);
  if(view==='date82'||view==='joined82'){
   G.Q82Date.draw(dlg,{button,icon,esc,alert,day:days[dayIndex()],invite:tonight(),night:!!(s.slot%2),
    entry:view==='joined82'?s.journal.at(-1):null,weekEnd:s.slot===14,recap:false});
   return;
  }
  if(view==='extras'||view==='wrap86'){
   dlg.innerHTML=view==='extras'?extras86():wrap86();
   dlg.querySelector(view==='extras'?'[data-life=radio]':'.l72primary')?.focus({preventScroll:true});
   return;
  }
  if(view==='day801'){dayView();return}
  if(view==='board'){boardView(focusCode);return}
  if(view==='goals'){goalsView();return}
  if(view==='show'){playShow(clock());return}
  if(view==='viec'){errandsView(clock(),focusCode);return}
  if(map){
   dlg.innerHTML=island(alert);
   if(!alert&&s.week>1&&s.slot===0&&s.arrived93!==s.week){
    s.arrived93=s.week;
    if(save()){arrival93();return}
   }
   const target=focusCode||'mission';
   dlg.querySelector('[data-life="'+target+'"]')?.focus?.({preventScroll:true});
   return;
  }
  const back=['radio','studio','story','crew'].includes(view)&&s.slot!==14?'extras':'home';
  const panel=({mission:()=>crew(true),crew:()=>crew(false),story,result,studio,book,radio})[view]();
  const header='<header>'+button(view==='mission'?'board':back,icon('back'),'l72square','aria-label="'+(back==='extras'?'Trong hẻm':'Về đảo')+'"')+
   '<b>'+icon(s.slot%2||s.slot===14?'moon':'sun')+' Tuần '+number(s.week)+'</b>'+
   '<small>Ví <strong>'+LD.coins+' xu</strong></small><small>Sáng tạo <strong>'+s.art+'</strong></small><small>Tiếng tăm <strong>'+s.rep+'</strong></small></header>';
  const footer='<footer>'+button('home',icon('map')+' Về đảo','','aria-pressed="'+(view==='home')+'"')+
   button('book',icon('book')+' Sổ tay','','aria-pressed="'+(view==='book')+'"')+
   (s.slot===14?button('home',icon('book')+' Tổng kết'):button('extras',icon('talk')+' Trong hẻm'))+'</footer>';
  dlg.innerHTML='<div class="l72wrap" data-screen="'+view+'">'+header+cover()+'<section class="l72panel">'+
   (alert?'<small role="alert">'+alert+'</small>':'')+panel+'</section>'+footer+'</div>';
  if(dlg.open){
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
  if(view==='studio'){
   edit=s.mix?{...s.mix,guest:false}:{track:0,a:s.sounds[0],b:s.sounds.at(-1),vocal:true,guest:false};
   const h=tonight(),sound=h?.kind==='mix'?h.audio:s.journal.slice().reverse().find(e=>e.signed)?.sound;
   if(s.sounds.includes(sound)&&(!s.mix||h?.kind==='mix'||focusCode==='suggest'))edit.b=sound;
  }
  render(focusCode);
  if(view==='home'||view==='wrap86')G.Q29.arrive();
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
   if(id==='hd78guide'&&page?.returnValue==='tour92')G.Q78Tour.start();
   else if(id==='missions82'&&view==='home')goto('goals');
   else dlg.querySelector('[data-life=guide92]')?.focus({preventScroll:true});
  };
  if(page?.open)page.addEventListener('close',back,{once:true});
  else back();
 }
 function step(code,id){
  const [cmd,arg]=code.split('-'),i=Number(arg);
  if(cmd==='exit'){close();return}
  if(s.dig85||side&&live?.dig85)return;
  if(cmd==='ch29'&&view==='home')return G.Q29.open();
  if(cmd==='quests82'&&G.Q82)return visit92('missions82',()=>G.Q82.open());
  if(cmd==='guide92')return visit92('hd78guide',()=>G.Q78HuongDan.openGuide('loop'));
  if((cmd==='date82'||cmd==='hero'&&i===2)&&needsDate()){openDate();return}
  if(cmd==='solo82'&&view==='date82'&&s.slot%2===0){pick={kind:'hero',index:2};goto('story');return}
  if(cmd==='plan82'&&view==='date82'){const ok=plan(id);if(ok)signal('leaf');goto(ok?'date82':'home');return}
  if(cmd==='outing82'&&view==='date82'){
   const ok=evening(i,id);
   if(ok)signal('bell');
   goto(ok?'joined82':'home');return;
  }
  if(cmd==='team82'&&view==='joined82'){G.Q75.openTeam();return}
  if(cmd==='day'){goto('day801');return}
  if(cmd==='finish801'&&view==='day801'){
   leaveMonday();goto('home');return;
  }
  if(cmd==='guide801'&&view==='day801'){beginMonday();goto('home');return}
  if(cmd==='goals'&&view==='day801'&&recap())leaveMonday();
  if(cmd==='leave'&&side){fieldClose();return}
  if(cmd==='board'||cmd==='mission'){signal('paper');goto('board');return}
  if(cmd==='hunt'&&!side){contract(G.Q75?.main??s.hero,id);return}
  if(cmd==='lineup'&&!side){goto('mission');return}
  if(cmd==='show'&&(turnOK(id)||inField())&&showReady()){goto('show');return}
  if(cmd==='viec'&&G.Q79Work&&index(i,errands)&&(turnOK(id)||inField()&&i<2)){signal('paper');goto('viec',i);return}
  if(cmd==='unpin'){delete LD.goal80;ldSave();goto('goals');return}
  if(cmd==='forge'){close();ldUpgrade();return}
  if(cmd==='album'){goto('book','tab-album');return}
  if(cmd==='goals'){goto('goals');return}
  if(cmd==='replay'){film();return}
  if(cmd==='witness'){goto('studio','suggest');return}
  if(cmd==='meet'&&tonight()){
   const h=tonight();if(h.kind==='mix')goto('studio');else step(h.kind+'-'+h.i,id);return
  }
  if(cmd==='skin'){G.Q444Skins?.open('hip-hop');return}
  if(cmd==='street99'){close();if(!G.QDo99?.enter(true))ldHQ();return}
  if(cmd==='team997'){close();ldHQ();G.Q75?.openTeam(()=>ldHQ());return}
  if(cmd==='stats997'||cmd==='skill997'){close();ldHQ();setTimeout(()=>{G.Q78Phong?.select(G.Q75?.main??chosen);if(cmd==='skill997')G.Q78Phong?.train();else by('hqUpgrade')?.focus()},80);return}
  if(cmd==='hq'){close();ldHQ();return}
  if(['home','extras','crew','studio','book','radio'].includes(cmd)){
   if(view==='home')signal('leaf');
   goto(cmd);return;
  }
  if(cmd==='launch'){contract(s.hero,id);return}
  if(cmd==='lead'){if(G.Q75&&!G.Q75.unlocked(i))return;s.hero=i;render(code);return}
  if(Object.hasOwn(rosters,cmd)){
   pick={kind:cmd,index:i};goto('story');return;
  }
  if(cmd==='decision'||cmd==='record'){
   const ok=cmd==='decision'?choose(pick.kind,pick.index,i,id):record(edit.track,edit.a,edit.b,edit.vocal,id,edit.guest);
   if(cmd==='record')pick=null;
   goto(ok?'result':'home');
   if(ok)G.Q79News?.island(dlg,s);
   return;
  }
  if(cmd==='station'&&view==='radio'){
   if(mute||!G.Q444Score?.level()){refreshStation('Bật âm thanh trong Cài đặt');return}
   stop();audioStart();
   G.Q444Score.radioStart?.();
   refreshStation(G.Q444Score.radioState?.()?.active?'':'Chưa bắt được sóng. Thử lại nha.');
   return;
  }
  if(cmd==='silence'&&view==='radio'){stopStation();refreshStation();return}
  if(cmd==='listen'){listen(view==='studio'?edit:s.tapes[tape]);return}
  if(cmd==='week'){nextWeek();goto('home');return}
  if(cmd==='track'){
   edit.track=(edit.track+1)%tracks.filter((_,j)=>unlocked(j)).length;
   edit.vocal=!!tracks[edit.track].vocal&&edit.vocal;
  }
  if(cmd==='flip')edit[arg]=s.sounds[(s.sounds.indexOf(edit[arg])+1)%s.sounds.length];
  if(cmd==='voice')edit.vocal=!edit.vocal;
  if(cmd==='guest')edit.guest=!edit.guest;
  if(cmd==='tab'){tab=arg;page=0}
  if(cmd==='prev')page=Math.max(0,page-1);
  if(cmd==='next')page++;
  if(cmd==='tape')tape=(tape+1)%s.tapes.length;
  render(code);
 }
 dlg.addEventListener('click',e=>{
  const b=e.target.closest?.('button[data-life]');
  if(!b||!dlg.open||!dlg.contains(b)||b.disabled)return;
  if(e.isTrusted&&e.detail&&performance.now()-entered<230&&/^(decision-|record$|outing82-)/.test(b.dataset.life))return;
  if(b.dataset.goal80){LD.goal80=b.dataset.goal80;ldSave()}
  step(b.dataset.life,clock());
 });
 dlg.addEventListener('cancel',e=>{if(side){e.preventDefault();fieldClose()}});
 dlg.addEventListener('close',()=>{if(!dlg.open){side=null;clear();dlg.innerHTML=''}});
 // quick60 keeps owning combat. Only the menu entry changes, after the
 // weekly content and native dialog are both ready to display.
 if(native){
  main.title='Bắt đầu hoặc tiếp tục tuần trên đảo Quận 444';
  main.setAttribute('aria-haspopup','dialog');main.setAttribute('aria-controls','life72');
  main.innerHTML='<i class="quickPlay60" aria-hidden="true"></i>CHƠI NGAY<small>Đảo 444 · Có lưu</small>';
  main.onclick=()=>open();
  quick.title='Săn nhanh không tốn lượt. Các kèo khác tính 1 lượt trên đảo.';
  quick.onclick=G.Q60Quick.launch;quick.hidden=false;
 }
})();

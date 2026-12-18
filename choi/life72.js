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
  journal:[],bonds:{},tapes:[],items:[],mix:null,run:false,favors:0,rice85:0,encore:false,performed:false});
 const mixOK=m=>m&&index(m.track,tracks)&&index(m.a,sounds)&&index(m.b,sounds)&&typeof m.vocal==='boolean';
 // Only the next two strikes can be outstanding. Never discard the rest of
 // a valid calendar because an old or interrupted dig has a malformed entry.
 const cell85=n=>Number.isInteger(n)&&n>=0&&n<12;
 const validDig=d=>d&&cell85(d.stone)&&Number.isInteger(d.hint)&&d.hint>=0&&d.hint<7&&
  Array.isArray(d.dug)&&[1,2].includes(d.dug.length)&&d.dug.every(n=>cell85(n)&&n!==d.stone)&&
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
   if(o.run||o.slot===14||!validDig(o.dig85))delete o.dig85;
   if(o.monday801!==true||o.week!==1||o.slot>2)delete o.monday801;
   o.encore=o.encore===true;o.performed=o.performed===true;
   return o;
  }catch{return fresh()}
 }
 let offline=false,raw=null;
 function sync(){
  if(offline)return;
  try{raw=localStorage.getItem(key)}catch{offline=true}
 }
 sync();
 let s=unpack(raw),conflict=false;
 // In 7.x the studio and the hunt had separate wallets. Post each island
 // transaction to the existing hunter save. If the browser closes between
 // the two writes the last receipt is replayed, never the whole journal.
 function post(){
  const tx=s.post80;
  if(!tx||tx.id===LD.receipt80||typeof tx.id!=='string'||tx.id.length>60||
     !Number.isSafeInteger(tx.xu)||tx.xu< -12||![0,1].includes(tx.gem)||
     !Number.isSafeInteger(LD.coins+tx.xu)||LD.coins+tx.xu<0)return;
  LD.coins+=tx.xu;LD.crystals+=tx.gem;LD.receipt80=tx.id;if(ldSave()===false)offline=true;
 }
 function save(xu=0,gem=0){
  if(xu||gem)s.post80={id:s.week+'/'+s.slot+'/'+(s.run?'extra':'turn'),xu,gem};

  if(!offline){
   try{
    const current=localStorage.getItem(key);
    if(current!==raw){raw=current;s=unpack(raw);reconcile();recover();conflict=true;return false}
    const json=JSON.stringify(s);localStorage.setItem(key,json);raw=json;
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
 const weekStory=(w=s.week)=>chapters[(w-1)%chapters.length];
 const unlocked=i=>i===0||i<=Math.max(s.art,s.rep);
 const bond=(kind,i)=>s.bonds[kind+i]||0;
 const turnOK=id=>!s.dig85&&shiftOK(id);
 const shiftOK=id=>s.slot<14&&!s.run&&id===clock()&&mode==='menu'&&!G.Q444StreetHub?.active&&!G.Q59Tap?.active;
 function addSound(n){if(!s.sounds.includes(n))s.sounds.push(n)}
 function keep(gift){
  if(gift&&!s.items.includes(gift)){s.items.unshift(gift);s.items.length=Math.min(s.items.length,80)}
 }
 const ending=()=>s.clues>=4?2:s.clues>=2?1:0;
 // Lời hẹn chỉ kéo dài tới tối cùng ngày. Mở cửa sổ, nghe thử hoặc rời tab không trừ lượt.
 const pins={local:'local',job:'job',hero:'crew',mix:'studio'};
 const tonight=()=>s.slot%2?s.journal.at(-1)?.invite:null;
 const credit=m=>m&&s.journal.slice().reverse().find(e=>e.signed&&(e.sound===m.a||e.sound===m.b))?.signed;
 function invite(e,slot=s.slot){
  if(e.choice==='plan82')return {kind:'hero',i:2,name:heroes[2].name,label:'Đi chơi với Phương Linh',audio:2};
  const d=slot>>1,route=e.path;
  // The first field recording creates a real studio appointment. Only
  // keeping its sound in the mix can grant the usual evening clue.
  if(guided()&&slot===0&&e.kind==='mission'&&!e.lost&&s.sounds.includes(e.sound))
   return {kind:'mix',i:0,name:locals[0].name,label:'Thu âm · '+sounds[e.sound],audio:e.sound};
  const job=(d+2*(s.week-1)+3)%jobs.length,local=(d+s.week-1+4)%locals.length;
  // Mỗi cách giải quyết mở một đầu mối khác trong đúng lịch tối nay.
  let kind={cash:'local',art:'mix',clue:'hero',bond:'job',mix:'local'}[e.choice];
  if(e.kind==='mission')kind=e.lost?'hero':['rush','iron','hunters','plate'].includes(route)?'job':
   ['film','shadow','meteor','radio','drain'].includes(route)?'hero':'local';
  if(!kind)return null;
  let i=kind==='job'?job:kind==='local'?local:([2,4,5,3,1,0][e.sound]??1);
  if(kind==='hero'&&e.kind==='hero'&&i===e.index)i=(i+1)%heroes.length;
  if(kind==='hero'&&!i)i=e.index===1?2:1;
  if(kind==='mix'&&e.kind==='hero'&&!e.index){kind='local';i=local}
  const target=kind==='mix'?rosters[e.kind][e.index]:rosters[kind][i];
  const name=target.name,label=kind==='mix'?'Thu âm · '+sounds[e.sound]:kind==='job'?target.task:kind==='hero'?'Hẹn đội · '+name:'Gặp '+name;
  return {kind,i,name,label,audio:e.sound};
 }
 const matches=(h,e)=>h&&h.kind===e.kind&&(h.kind==='mix'?[e.a,e.b].includes(h.audio):h.i===e.index);
 function follow(e){
  const h=tonight();
  if(!h)return;
  if(!matches(h,e)){e.missed=h.name;return}
  s.clues++;
  e.signed=h.name;e.reward+=' · Giữ hẹn +1 manh mối';
  if(h.kind==='mix')e.sound=h.audio;
 }
 function byline(m){
  const n=m.witness;
  if(!n)return !m.live?'Tín ghép tiếng phố làm nhạc nền.':
   m.vocal?'Duy hát chính. Chưa có nhân chứng.':'Bản không lời. Chưa có nhân chứng.';
  return (m.guest?'Dacol giữ nhịp. ':'')+(m.vocal?'Duy nhường câu chót cho ':'Duy lùi khỏi mic. Tín xướng tên ')+n+'.';
 }
 function air(){
  if(s.slot!==14||s.run||s.tapes[0]?.week===s.week)return;
  const latest=s.journal.filter(e=>Number.isInteger(e.sound)).map(e=>e.sound);
  const mix=s.mix||{track:0,a:latest[0]??0,b:latest.at(-1)??0,vocal:false,guest:false};
  s.tapes.unshift({...mix,week:s.week,ending:ending(),clues:s.clues,
   witness:s.mix?.witness||'',broadcast:weekStory().broadcast[ending()],
   cover:s.journal.some(e=>e.kind==='hero'&&e.index===1),live:!!s.mix});
  s.tapes.length=Math.min(24,s.tapes.length);
 }
 function spend(e,xu=0,gem=0){
  if(e.kind!=='mission'){
   if(s.slot%2)follow(e);
   else e.invite=invite(e);
  }
  s.slot++;s.journal.push(e);air();return save(xu,gem);
 }
 // Keep the counter, the two deliveries and the evening witness on the same case.
 // Read the saved appointment, so other jobs and later visits keep their own dialogue.
 function tuCase(kind,i){
  if(s.week!==1)return null;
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
 function wages({kind,index:i,choice,id}){
  const pay=(kind==='job'?12:0)+(choice==='cash'?12:0),trust=choice==='bond'||bond(kind,i)===1;
  const gains=[id==='mine'&&'+1 tinh thể',pay&&'+'+pay+' xu',trust&&'+1 tiếng tăm',choice==='art'&&'+1 sáng tạo',choice==='clue'&&'+1 manh mối'].filter(Boolean);
  return {pay,trust,reward:gains.join(' · ')||'Thân hơn với '+rosters[kind][i].name};
 }
 function help(task){
  const {kind,index:i,choice,title,result:text,gift,sound}=task,{pay,trust,reward}=wages(task);
  s.bonds[kind+i]=bond(kind,i)+1;
  if(trust)s.rep++;if(choice==='art')s.art++;if(choice==='clue')s.clues++;
  addSound(sound);keep(gift);
  const badge=task.id?stamp(task.id):'';
  return spend({kind,index:i,choice,title,text,gift,sound,reward:reward+(badge?' · '+badge:'')},pay,task.id==='mine'?1:0);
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
  if(s.slot===14){goto('radio');return true}
  goto('date82');return true;
 }
 // One calendar owns the board, recording, side gigs and rewards. No separate job clock.
 function errandList(){
  const h=tonight();
  return errands.map(t=>({...t,...(t.id==='rice'&&s.week===1&&!s.slot?weekStory().rice:{}),who:rosters[t.kind][t.index],reward:wages(t).reward,
   timing:t.id==='mine'?(h?(matches(h,t)?'Trúng mới giữ hẹn':'Lỡ hẹn với '+h.name):s.slot%2?'Lượt cuối ngày':'Trúng mới có hẹn tối'):
    h?matches(h,t)?'Giữ hẹn · +1 manh mối':'Sẽ lỡ hẹn với '+h.name:
      s.slot%2?'Lượt cuối ngày':'Tối nay · '+invite(t).label}));
 }
 function stamp(id){
  s.favors++;
  if(id==='rice')s.rice85++;
  if(id==='rice'&&s.rice85===5)return 'Đã mở bộ Há Cảo';
  return s.favors===3?'Đã mở bộ Hip Hop':s.favors<3?'Hip Hop · '+s.favors+'/3':'';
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
   reward=[t.id==='mine'?'+1 tinh thể · +1 manh mối':'+1 sáng tạo',trust?'+1 tiếng tăm':'',stamp(t.id)].filter(Boolean).join(' · ');
  }else{
   if(!showReady())return;
   s.rep+=2;s.encore=true;s.performed=true;
   reward='+2 tiếng tăm · +10% sát thương kèo tới';
  }
  e.extra={title:t?t.title:'Diễn live',reward};
  if(!save(0,!dry&&t?.id==='mine'?1:0)){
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
  if(!showReady()||!G.Q794Show){goto('board');return}
  G.Q794Show.mount(dlg,{title:tracks[m.track].title,field,play:()=>{if(!audio)listen(m)},stop,back:()=>goto('board'),finish:()=>{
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
 // The stone never moves after generation. Select one of four true
 // observations, each leaving six or eight equally plausible squares.
 function vein85(){
  const stone=Math.floor(Math.random()*12),col=stone%4,row=stone>>2;
  const hints=[col<2?0:1,col===0||col===3?2:3,4+(row+1)%3,4+(row+2)%3];
  return {stone,hint:hints[Math.floor(Math.random()*4)],dug:[]};
 }
 function dig85(id,t,field){
  // On the island the first miss reserves this shift across saves. Between
  // stages the contract already owns the shift and cannot survive a reload.
  const owner=field?live:s,site=owner.dig85||vein85();
  let settled=false;
  function strike(n){
   if(settled||!cell85(n)||site.dug.includes(n)||!dlg.open||view!=='viec'||
      (field?owner!==live||!inField():owner!==s||!shiftOK(id)))return;
   const hit=n===site.stone;
   site.dug.push(n);
   if(!hit&&site.dug.length<3){
    owner.dig85=site;
    if(field)side.trigger.textContent='Đào tiếp · Còn '+(3-site.dug.length)+' nhát';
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
     text:'Ba nhát cuốc chỉ gặp đá vụn. Cả đội về tay không.',reward:'Không có thưởng'});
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
  return {strike,finish,hint:site.hint,dug:site.dug.slice(),pause:field?fieldClose:close,
   reveal:()=>settled?site.stone:null};
 }
 function errandsView(id,first){
  const field=!!side,list=errandList();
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
  const field=!!side,h=tonight(),intro=!s.slot&&s.week===1,stage=showReady(),lesson=intro&&guided()&&!field;
  const card=(code,bg,pic,owner,label,benefit,tag='')=>button(code,
   '<img alt="" src="assets/'+pic+'"><span><small>'+esc(owner)+'</small><b>'+esc(label)+'</b><em>'+esc(benefit)+'</em></span>',
   tag,'style="--scene:url(assets/'+bg+'.webp)"');
  const names=['Chụp quái','Đào đá','Giao cơm','Phát tờ rơi'],help=['+1 sáng tạo · Mở nhạc','3 nhát · Trúng mới có thưởng',intro?'+24 xu · Hẹn dì Hạnh':'+24 xu · Mời Dacol','+12 xu · +1 tiếng tăm'];
  const work=errands.map((t,i)=>card('viec-'+i,t.bg,t.sprite+'.webp',rosters[t.kind][t.index].name,names[i],help[i],
   !field&&((h&&matches(h,t))||intro&&!lesson&&i===2)?'focus794':''));
  const leader=G.Q75?.main??s.hero;
  const portrait=['human-idle.png','motion/dung-idle.webp','motion/linh-idle.webp','duo72/thien.idle.webp','duo72/khang.idle.webp','ghost/idle.webp'][leader];
  const fight=card('hunt','ban71/z3a',portrait,s.encore?'Đội trưởng +10% sát thương':heroes[leader].name+' · 3 kèo','Săn dị thể','Thắng · +1 manh mối',lesson?'focus794 step801':s.encore?'focus794':'');
  const music=card(stage?'show':field?'locked':s.encore?'hunt':'studio','xuan-ve','ghost/idle.webp',
   stage?'Đã nhận lịch diễn':s.encore?'Đã diễn':field?'Cần thu âm trên đảo':'Tới phòng thu','Diễn live',showHint(),stage?'focus794':'');
  // One contextual shortcut in the existing footer. The goals pin stays on the map.
  const shortcut=h?button('meet',h.kind==='mix'?'Tới phòng thu':'Gặp ngay'):
   G.Q75?.count>1?button('lineup',icon('swords')+' Đổi đội'):button('goals',icon('mark')+' Mục tiêu');
  const guide=lesson?'Chọn Săn dị thể → kèo F có dấu sao. Vào trận mới mất lượt sáng.':field?'Làm 1 việc miễn phí rồi chọn hướng đi. Bỏ qua vẫn đánh tiếp.':
   h?'Tối nay hẹn '+h.name+'. Chốt kèo khác sẽ lỡ hẹn.':
   intro?'Giao cơm lấy chữ ký. Tối gặp dì Hạnh làm chứng.':
   s.favors<3?'Xong 3 việc trong xóm để mở bộ Hip Hop. Đào trượt không tính.':'Thắng kèo săn lấy manh mối. Diễn live để đánh mạnh hơn.';
  dlg.innerHTML='<div class="viec79 keo794'+(field?' side794':'')+'" data-screen="board">'+
   '<div class="ve79">'+button(field?'leave':'home',icon('back'),'l72square','aria-label="'+(field?'Về ngã rẽ':'Về đảo')+'"')+
   '<h2 id="lifeTitle72">'+(field?'Việc giữa ải':'Nhận kèo')+'</h2><strong>'+(field?'Không mất lượt':s.slot%2?'Tối · 1 lượt':'Sáng · 2 lượt')+'</strong></div>'+
   '<p>'+esc(guide)+'</p><div class="choices79">'+(field?work[0]+work[1]+music:fight+work[2]+work[0]+work[1]+work[3]+music)+'</div>'+
   '<footer>'+(field?button('leave','Bỏ qua · Chọn hướng đi'):shortcut+'<span>'+esc(s.favors<3?'Hip Hop · '+s.favors+'/3':'Hip Hop ✓')+' · '+s.rep+' tiếng tăm</span>')+'</footer></div>';
  const locked=dlg.querySelector('[data-life=locked]');if(locked)locked.disabled=true;
  (dlg.querySelector('[data-life="viec-'+first+'"]')||dlg.querySelector('.choices79 .focus794')||dlg.querySelector('.choices79 button'))?.focus({preventScroll:true});
 }
 // Read progress directly from the systems that grant each unlock. Following
 // a card never completes a task or reserves a turn.
 const nextRecruit=()=>[2,1,3,4,5].find(i=>!G.Q75?.unlocked(i));
 function milestones(){
  const c=weekStory(),n=Math.min(4,s.clues),h=tonight(),signed=s.journal.some(e=>e.signed);
  const lead=G.Q75?.main??s.hero,v=LD.upgrades[lead]||0,gem=2+v,price=50+35*v;
  const role=nextRecruit();
  const book=G.Q78Album.status(),r=ldRank(),need=LD_THRESH[r+1];
  const stage=showReady(),wear=s.favors>=3,recorded=!!s.mix?.witness;
  const goal=(key,code,title,progress,tip,done,max,cta=tip)=>({
   key,code,title,progress,tip,cta,pct:Math.min(100,Math.floor(100*done/max))
  });
  const proof=h?'meet':recorded?'radio':signed?'witness':s.slot%2?'viec-1':'viec-2';
  const team=role==null?'':G.Q75.progress(role).split(' ')[0],nums=team.split('/').map(Number);
  const craft=v>=5?'hq':LD.crystals<gem?'viec-1':LD.coins<price?'viec-2':'forge';
  const show=s.encore?'hunt':stage?'show':'studio';
  return [
   goal('case',n<4?'seek':'radio',['Cứu hẻm','Bến đò','Tìm giọng'][chapters.indexOf(c)],n+'/4',
    n===4?'Chờ đài phát kết truyện':c===chapters[0]?(n<2?'2 mối giữ quán cô Tư':'4 mối giữ cả hẻm'):'Tìm lời chứng cho Tín',n,4,
    n===4?'Xem lịch phát trên Radio 444':'Chọn câu sáng lên · +1 manh mối'),
   goal('witness',proof,'Lời chứng',recorded?'Đã thu':h?'Tối nay':signed?'Đã gặp':'0/2',
    h?'Giữ hẹn với '+h.name:recorded?'Tuần sau +1 manh mối':signed?'Thu giọng để giữ bằng chứng':s.slot%2?'Đào đá, sáng hẹn bà con':'Giao cơm rồi giữ hẹn tối nay',
    recorded?2:signed?1:0,2),
   goal('skin',wear?'skin':'board','Bộ Hip Hop',wear?'Đã mở':s.favors+'/3',wear?'Mặc thử bộ của Duy':'Hoàn thành 3 việc trong xóm',s.favors,3,wear?'Mặc thử ngay':'Chụp, đào trúng, giao cơm hoặc phát tờ rơi'),
   goal('show',show,'Sân khấu',s.encore?'+10%':stage?'Sẵn sàng':Math.min(s.rep,2)+'/2',
    s.encore?'Săn với +10% sát thương':stage?'Diễn để tăng 10% sát thương':s.rep>=2?'Thu một bài để diễn':'Thu nhạc lấy 2 tiếng tăm',Math.min(2,s.rep)+(stage||s.encore?1:0),3),
   goal('practice',craft,'Xưởng Sắt',v+'/5',v>=5?'Đã tối đa · Luyện chiêu':'Cần '+price+' xu và '+gem+' tinh thể',v,5,
    v>=5?'Luyện chiêu tại Trụ sở':craft==='forge'?'Dùng '+price+' xu, '+gem+' tinh thể · +7 HP, +2 ATK':craft==='viec-1'?'Đào đá · Thiếu '+(gem-LD.crystals)+' tinh thể':'Giao cơm · Thiếu '+(price-LD.coins)+' xu'),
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
 // The evening receipt doubles as the end of the lesson. A player can
 // also look up a sample day from Goals without changing the calendar.
 function dayView(){
  const end=recap(),c=collection(),n=Math.min(4,s.clues);
  const canStart=s.week===1&&!s.slot&&!guided();
  const row=(period,name,desc,scene)=>'<article style="--bg801:url(assets/'+scene+')"><small>'+period+'</small><b>'+
   esc(name)+'</b><p>'+esc(desc)+'</p></article>';
  function entry(e,i){
   const shift=i?'Tối':'Sáng';
   if(e.kind==='mission')return row(shift,e.lost?'Rút khỏi trận':'Thắng kèo săn',
    e.lost?'Đã dùng một lượt. Thử lại với kèo F.':'Có băng hiện trường · +1 manh mối','ban71/z3a.webp');
   if(e.kind==='mix')return row(shift,'Thu âm'+(e.signed?' cùng '+e.signed:''),
    (e.signed?'+1 manh mối · ':e.missed?'Lỡ hẹn · ':'')+'+'+(e.guest?2:1)+' tiếng tăm · +1 sáng tạo','xuan-ve.webp');
   const person=rosters[e.kind]?.[e.index];
   return row(shift,e.signed?'Giữ hẹn với '+e.signed:person?'Gặp '+person.name:e.title,
    e.reward||e.gift||e.title,'ban71/z2b.webp');
  }
  const progress=(title,value,total,text,face)=>'<section style="--hero801:url(assets/'+face+')"><strong>'+value+
   '<em> / '+total+'</em></strong><b>'+title+'</b><small>'+text+'</small></section>';
  const clue=end?(n>=4?'Đủ chứng cứ cứu cả hẻm. Chủ nhật mở Radio 444.':
   n>=2?'Đủ để giữ quán cô Tư. Tìm thêm '+(4-n)+' manh mối để cứu cả hẻm.':
    'Cần '+(2-n)+' manh mối nữa để giữ quán cô Tư. Đủ 4 sẽ cứu cả hẻm.'):
   'Sáng chọn một việc, tối giữ hẹn. Xem trước không tốn lượt.';
  const example=end?s.journal.slice(0,2).map(entry).join(''):
   row('Sáng','Nhận kèo → Săn dị thể','Chọn hạng F. Thắng được 1 manh mối.','ban71/z3a.webp')+
   row('Tối','Giữ hẹn','Chạm lời hẹn trên đảo. Nếu hẹn thu âm, giữ âm đã chọn rồi bấm Thu.','xuan-ve.webp');
  const plan=end?(showReady()?'Mai vào Nhận kèo → Diễn live để tăng 10% sức đánh cho kèo sau.':
   s.mix?'Mai thu thêm để đủ 2 tiếng tăm, rồi vào Nhận kèo → Diễn live.':
   'Mai thử Thu âm. Có bản thu và 2 tiếng tăm là được đi diễn.'):
   'Thắng kèo, giữ hẹn hoặc đào đá để tìm manh mối. Gom 4 trước tối Chủ nhật.';
  dlg.innerHTML='<div class="day801" data-screen="day801">'+
   '<header><small>'+(end?'TUẦN 01 · RADIO 444 LÊN SÓNG TỐI CHỦ NHẬT':'ĐẢO 444 · MỘT NGÀY MẪU')+'</small>'+
   '<h2 id="lifeTitle72">'+(end?'Xong thứ Hai':'Mỗi ngày hai lượt')+'</h2><p>'+(end?'<b>'+n+'/4 manh mối. </b>':'')+esc(clue)+'</p></header>'+
   '<div class="shifts801">'+example+'</div><p class="plan801">'+esc(plan)+'</p>'+
   '<h3>Mục tiêu dài hạn · Sưu tầm trọn bộ</h3><div class="sets801">'+
   progress('Nhạc lêDUY',c.songs,c.totalSongs,'Thu âm để mở bài','human-face.png')+
   progress('Nhân vật',c.heroes,c.totalHeroes,!G.Q75.unlocked(2)?'Hẹn Linh đi chơi một tối':'Xem điều kiện ở Đội','linh-face.png')+
   progress('Hồ sơ quái',c.samples,c.totalSamples,'Hạ quái, quét lọ xanh','hem77/m0.webp')+
   '</div><footer>'+button('goals',end?'Ghim mục tiêu':'Mục tiêu')+
   button(canStart?'guide801':end?'finish801':'home',(canStart?'Học ngày đầu':end?'Sang thứ Ba':'Về đảo')+' '+icon('next'),'l72primary')+
   '</footer></div>';
  dlg.querySelector('.l72primary').focus({preventScroll:true});
 }
 function goalsView(){
  const next=nextRecruit(),act=chapters.indexOf(weekStory());
  const art={
   case:[jobs[0].face,heroes[5].face,heroes[2].face][act],
   witness:locals[0].face,skin:heroes[0].face,show:heroes[5].face,
   practice:jobs[2].face,hunt:heroes[next??s.hero].face,album:'assets/hem77/m0.webp',rank:'assets/duy-face.png'
  };
  const list=milestones().map(g=>{
   const active=g.key===LD.goal80;
   return button(g.code,'<b>'+esc(g.title)+'</b><strong>'+esc(g.progress)+'</strong><small>'+esc(g.tip)+'</small><i aria-hidden="true"></i>',
    '', 'data-goal80="'+g.key+'" aria-pressed="'+active+'" style="--pct:'+g.pct+'%;--face80:url('+art[g.key]+')"');
  });
  const h=tonight(),why=h?'Tối nay hẹn '+h.name+'. Nhận việc khác sẽ lỡ hẹn.':weekStory().lead;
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
   (witness?'Tín ghi tên '+witness+' lên băng. Tuần sau có sẵn 1 manh mối.':'Tín nhắn “Chủ nhật tôi phát bản này. Còn ai làm chứng cho ông?”'),
   gift,sound:a,reward:(guest?'−12 xu · ':'')+'+1 sáng tạo · +'+(guest?2:1)+' tiếng tăm'},guest?-12:0);
 }
 function nextWeek(){
  if(mode!=='menu'||s.slot!==14||s.run||s.tapes[0]?.week!==s.week)return false;
  Object.assign(s,{week:s.week+1,slot:0,clues:s.tapes[0]?.witness?1:0,journal:[],mix:null});
  return save();
 }
 // The contract engine owns payouts, lives, retries and input. Bind by reference
 // only after this calendar launched the board, never by a shared quick-play flag.
 let pending=null,live=null;
 function contract(hero,id=clock()){
  if(!turnOK(id)||!index(hero,heroes)||ldAccepted||pending||(G.Q75&&!G.Q75.unlocked(hero)))return false;
  close();
  pending={hero,id,c:null};chosen=hero;
  G.Q60Quick.launch();
  if(mode!=='board'){pending=null;return false}
  return true;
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
    e.reward='+1 tiếng tăm · +1 manh mối';s.rep++;s.clues++;
    e.gift='Băng hiện trường · '+e.title;keep(e.gift);addSound(e.sound);
   }else{
    e.text=result==='loss'?'Cả đội rút về trụ sở. Để bữa khác gỡ lại.':'Cả đội đã rời hiện trường.';
    delete e.sound;e.lost=true;
   }
   if(e.extra)e.text+=' · '+e.extra.title+' · '+e.extra.reward;
   if(s.slot%2)e.invite=invite(e,s.slot-1);
   else if(s.journal.at(-2)?.invite)e.missed=s.journal.at(-2).invite.name;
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
  if(spend({kind:'mission',boost:run.boost,title:String(run.c.title||'Hợp đồng'),sound:[1,5,2,4,3,0][run.hero],
   text:'Đang thám hiểm'}))live=run;
 });
 ldComplete=function(){
  const r=live,watch=r&&ldAccepted&&r.c===ldContract&&!ldRewarded,n=LD.completed;
  if(watch&&s.run)s.journal.at(-1).path=Q4.plan?.[Q4.idx]?.route786?.id;
  const result=complete.apply(this,arguments);
  if(watch&&ldRewarded){
   if(!r.settled){r.settled=true;settle(LD.completed>n?'win':'loss')}
   if(mode==='end'&&native){
    const report=by('dialog')?.querySelector('.report80');
    if(report&&LD.completed>n&&!r.c.dem&&!q4StoryRoute(r.c)){
     const g=tracked(),proof=weekStory().proof[ending()];
     const lead=g&&g.key!=='case'?g.title+' · '+g.progress:proof;
     report.textContent='Băng hiện trường · '+Math.min(s.clues,4)+'/4 manh mối. '+lead;
    }
    // The island will show the real appointment, including a fallback
    // if the party went down or chose a different action.
    const h=tonight();
    if(report&&guided()&&s.slot===1&&LD.completed>n&&h?.kind==='mix'&&!q4StoryRoute(r.c))
     report.textContent='Đã có băng hiện trường · '+Math.min(s.clues,4)+'/4 manh mối. Tối thu âm với '+h.name+' để lấy thêm 1.';
    // Enter / Escape both use db0. HQ remains available alongside the team picker.
    const back=by('db0'),more=by('db1');
    if(back&&more){
     more.textContent='TRỤ SỞ';more.onclick=back.onclick;
     back.textContent=guided()&&s.slot===1?'VỀ ĐẢO · BUỔI TỐI':recap()?'TỔNG KẾT NGÀY':s.slot===14?'RADIO 444':'VỀ ĐẢO';back.onclick=returnHome;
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
 G.Q72Life=Object.freeze({read:()=>({...copy(s),cash:LD.coins}),choose,record,nextWeek,contract,open,setLead,
  beginMonday,collection,openDate,datedLinh:()=>s.datedLinh82===true,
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
 const earned={cash:'+12 xu',clue:'+1 manh mối',bond:'+1 tiếng tăm',art:'+1 sáng tạo'};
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
  let source=days[day]+' · '+(night?'Tối':'Sáng')+' · Radio 444',quote=news;
  if(albumPage()){source='Khứa Dũng · Lưu trữ';quote='Quét lọ xanh để lưu vào album. Mẫu trùng vẫn được đếm.'}
  else if(view==='mission'){
   source=s.encore?'Đội trưởng · +10% sát thương':'Săn dị thể · 1 lượt khi vào trận';
   quote='Qua ải đầu, mở Việc phụ trước khi chọn đường. Không tốn thêm lượt.';
  }else if(view==='story'){
   source=p.name+(due?' · Đúng hẹn':'');
   quote=tuCase(pick.kind,pick.index)?.line||p.lines[Math.min(2,bond(pick.kind,pick.index))];
  }else if(view==='result'&&s.week===1&&s.slot===2&&s.journal[0].kind==='job'&&s.journal[0].index===0){
   source='Tín Radio · Đài 444';
   const e=s.journal[1];
   quote=e.signed?'Sáng mai thu giọng '+e.signed+' để tuần sau có sẵn 1 manh mối.':'Lỡ hẹn rồi. Vẫn có thể đào đá hoặc thắng kèo săn để tìm manh mối.';
  }else if(view==='radio'){
   source='BĂNG '+number(w)+' · '+chapter.title;
   quote=m?(chapter.broadcast.includes(m.broadcast)?chapter.lead:'Bản phát thanh đã lưu · Tuần '+w):chapter.proof[ending()];
  }else if(view==='studio'&&guided()&&tonight()?.kind==='mix'){
   source='Tối thứ Hai · '+tonight().name;
   quote=s.journal[0]?.kind==='mission'?'“Giấy tờ ghi cả hẻm chết hết. Vậy ai rao cơm sườn trong băng của ông? Đưa lên đài cho họ nghe!”':
    'Thu âm đã hẹn để lấy một manh mối. Bản thu cuối tuần sẽ lên sóng Chủ nhật.';
  }else if(view==='studio'){
   source='Tín Radio · Chủ nhật';
   quote=s.rep>=2?'Thu bài rồi nhận kèo Diễn live để tăng sát thương.':'Thu một mình +1 tiếng tăm, có Dacol +2. Đủ 2 thì đi diễn.';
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
 let arrived=0,whisper=false;
 function land(){
  if(!s.slot&&arrived!==s.week){
   arrived=s.week;
   if(G.Q794Scene&&s.week<=chapters.length){film();return}
   goto('arrival');signal('tape');
  }else goto('home');
 }
 function film(auto=false){
  endBulletin84?.();stopStation();stop();cancelAnimationFrame(sceneFrame);view='cinema';
  G.Q794Scene.play(dlg,s.week,()=>{if(dlg.open&&view==='cinema')goto('home')},auto);
 }
 function opening(){
  const from=s.tapes[0]?.week===s.week-1?s.tapes[0].witness:'';
  const guide=from?from+' giúp bạn có sẵn 1 manh mối.':'Mỗi ngày chọn 2 việc. Gom manh mối để đổi kết truyện Chủ nhật.';
  return '<section class="arrival72">'+
    '<small><i></i> Tuần '+number(s.week)+' &nbsp; / &nbsp; Bến Tôn Đản · 04:44</small>'+
    '<h2 id="lifeTitle72">Quận <b>444</b></h2>'+
    '<strong>'+esc(weekStory().title)+'</strong>'+
    '<p>'+esc(weekStory().lead)+'<br>'+esc(guide)+'</p>'+button('home','Lên đảo '+icon('next'),'sail72')+
    '</section>';
 }
 function offers(){
  const d=dayIndex(),night=s.slot%2;
  return {job:(d+2*(s.week-1)+night*3)%jobs.length,local:(d+s.week-1+night*4)%locals.length};
 }
 // Only point at a clue that is obtainable on this shift with the current bonds.
 function rumor(job,local){
  if(s.clues>=4)return {line:'Đủ 4 manh mối rồi. Chủ nhật nhớ mở Radio 444.',pin:'radio'};
  const h=tonight();
  if(h)return {line:h.label,pin:pins[h.kind],code:h.kind+'-'+h.i};
  const options=[['local',local],['job',job],...heroes.map((_,i)=>['hero',(i+s.slot)%heroes.length])];
  for(const [kind,i] of options){
   if(kind==='hero'&&i===2&&needsDate())continue;
   const clue=scene(kind,i).choices.find(c=>c.kind==='clue');
   if(clue)return {line:rosters[kind][i].name+' · “'+clue.label+'”',pin:kind==='hero'?'crew':kind,code:kind+'-'+i};
  }
  return {line:'Thắng một kèo săn để lấy 1 manh mối.',pin:'mission',code:'hunt'};
 }
 // Mở đúng việc hoặc lời thoại. Chỉ xác nhận ở màn sau mới dùng lượt.
 function suggestion(call,hint){
  const count=Math.min(4,s.clues);
  if(call&&(!hint||count<4)){
   if(call.kind==='hero'&&call.i===2&&needsDate())return ['date82','Hẹn Phương Linh · +1 manh mối','Đi chơi tối nay để mời Linh vào đội'];
   const mix=call.kind==='mix';
   if(guided()&&mix)return ['studio','Tối · Thu âm với '+call.name,'Giữ âm đã chọn rồi bấm Thu · +1 manh mối'];
   if(tuCase(call.kind,call.i))return [call.kind+'-'+call.i,'Hẹn tối nay · +1 manh mối','Gặp '+call.name+' làm chứng cho cô Tư'];
   return [mix?'studio':call.kind+'-'+call.i,'Hẹn tối nay · +1 manh mối',
    (mix?'Thu âm với ':'Gặp ')+call.name+' · '+(mix?'Bấm Thu':'Chọn 1 câu')];
  }
  if(hint){
   if(count===4)return ['radio','Đủ 4 manh mối · Kết thứ ba','Xem lịch phát kết truyện'];
   return [hint.code||'mission','Mốc '+(count<2?2:4)+' đổi kết · Chọn câu sáng lên',hint.line];
  }
  const last=s.journal.at(-1);
  if(guided()&&!s.slot)return ['mission','Sáng · Nhận kèo → Săn dị thể','Tìm 4 manh mối cứu hẻm cô Tư trước tối Chủ nhật.'];
  const pinned=tracked();
  if(pinned)return [pinned.key==='album'?'hunt':pinned.code,pinned.title+' · '+pinned.progress,pinned.cta];
  if(last?.signed&&!s.mix&&s.slot<13&&!s.encore)return ['studio','Thu giọng '+last.signed,'Bấm Thu · Tuần sau +1 manh mối'];
  if(s.encore)return ['hunt','Thưởng đêm diễn · +10% sát thương','Săn dị thể · Dùng thưởng trong kèo này'];
  if(!s.slot&&s.week===1)return ['viec-2','Giao cơm · +24 xu','Lấy 2 chữ ký để cứu quán cô Tư'];
  if(showReady()&&(last?.kind==='mix'||s.journal.at(-2)?.kind==='mix'))return ['show','Đã có lịch diễn · +2 tiếng tăm','Lên sân khấu lấy +10% sát thương'];
  if(last?.kind==='mix'&&s.rep<2)return ['studio','Cần 2 tiếng tăm để đi diễn','Thu thêm 1 bài · +1 tiếng tăm'];
  if(s.week===1&&s.slot===2&&!s.mix)return ['studio','Thu nhạc · +1 tiếng tăm','Thu bài đầu tiên để mở lịch diễn'];
  if(s.slot===13&&s.clues<4)return ['viec-1','Trước giờ phát · Đào đá','Trúng +1 tinh thể · +1 manh mối'];
  if(s.clues<4&&s.slot%2===0){
   const n=Math.min(4,s.clues);
   return [n%2?'seek':'hunt',weekStory().title+' · '+n+'/4',n%2?'Tìm lời chứng · +1 manh mối':'Thắng kèo săn · +1 manh mối'];
  }
  if(showReady())return ['show','Có lịch diễn · +2 tiếng tăm','Lấy +10% sát thương cho kèo săn'];
  if(s.favors<3)return ['board','Mở bộ Hip Hop · '+s.favors+'/3','Chụp, đào trúng, giao cơm hoặc phát tờ rơi'];
  const options=[
   ['viec-1','Nâng cấp ở Trụ sở','Đào trúng · +1 tinh thể'],
   ['viec-0','Giúp Dũng · +1 sáng tạo','Chụp 3 con quái để lấy âm thanh'],
   ['viec-3','Giúp Dì Sen · +1 tiếng tăm','Phát tờ rơi · +12 xu'],
   ['hunt','Đổi gió · Thắng lấy 1 manh mối','Nhận kèo · Chọn hạng vừa sức'],
   ['viec-2','Dành 12 xu mời Dacol thu âm','Giao cơm cho Cô Tư · +24 xu']
  ];
  return options[(dayIndex()+s.week-2+options.length)%options.length];
 }
 function island(alert){
  const intro=view==='arrival',d=dayIndex(),night=s.slot%2;
  const {job,local}=offers(),hint=whisper?rumor(job,local):null;
  const call=tonight(),[,heading,line]=suggestion(call,hint);
  const guide=guided()&&!intro&&!hint&&!s.run&&(call?pins[call.kind]:!night?'mission':null);
  const pin=(code,art,label,tag='')=>{
   const kind=code.split('-')[0];
   return button(code,'<span class="disc72">'+art+'</span><strong>'+esc(label)+'</strong>'+
    (tag?'<em>'+esc(tag)+'</em>':''),'pier72 '+kind+'72'+(guide===kind?' step801':'')+(hint?.pin===kind?' echo72':'')+(!hint&&call&&pins[call.kind]===kind?' due789':''));
  };
  const lights='<i class="beacon72"></i><i class="wakeIsland72"></i><i class="haze72"></i>';
  const chosenPlace=locals[local];
  const spots=intro?'':pin('mission',icon('swords'),'Nhận kèo',s.encore?'+10%':'')+
    pin('job-'+job,face(jobs[job]),['Cô Tư','Anh Hải','Vy Sửa Xe','Dì Sen','Bình Gác Đêm'][job],'+12 xu')+
    pin('local-'+local,face(chosenPlace),'Gặp '+['Tín','chú Bảy','bé Mi','ông Sáu','dì Hạnh','Mai','Minh'][local])+
    pin('crew',face(heroes[night&&needsDate()?2:s.hero]),'Gặp đội',night&&needsDate()?'Hẹn Linh':'')+
    pin('studio',icon('mic'),'Thu âm')+
    pin('goals',icon('mark'),'Mục tiêu');
  const x=button('exit',icon('x'),'exitIsland72','aria-label="Đóng"');
  const terrain='<div class="terrain72"><div class="plate72"></div>'+lights+spots+'</div>';
  const week=days.map((_,i)=>'<i class="'+(i<d?'past':i===d?'now':'')+'">'+(i===6?'CN':'T'+(i+2))+'</i>').join('');
  const bar='<div class="skyline72">'+x+'<div class="date72"><small>Tuần '+number(s.week)+'</small>'+
   '<h2 id="lifeTitle72">'+days[d]+'</h2></div><div class="week72" aria-hidden="true">'+week+'</div>'+
   '<div class="shift72">'+icon(night?'moon':'sun')+'<span>'+(night?'Tối':'Sáng')+' · '+(night?'1':'2')+' lượt</span></div></div>';
  const marks=[1,2,3,4].map(n=>'<i class="'+(s.clues>=n?'lit':'')+'"></i>').join('');
  const caption=button('suggest','<small>'+esc(heading)+'</small><p>'+esc(line)+'</p>'+icon('next'),
   'transmission72'+(guide?' prompt801':'')+(LD.goal80&&!guide&&!call&&!hint?' pinned80':''),'aria-live="polite"');
  const tools='<div class="dock72">'+button('book',icon('book')+' Sổ tay')+
   button('eye','<span class="marks72">'+marks+'</span><small>Manh mối '+Math.min(4,s.clues)+'/4</small>','clues72','aria-pressed="'+whisper+'" aria-label="Dò manh mối · '+s.clues+' đã nhặt"')+
   button('radio',icon('tape')+' Radio 444',hint?.pin==='radio'?'echo72':'')+'</div>';
  return '<div class="l72wrap l72isle '+(night?'dark72':'')+(whisper?' tuned72':'')+'" data-screen="'+view+'">'+
   terrain+(intro?x+opening():bar+caption+tools)+(alert?'<small role="alert">'+alert+'</small>':'')+'</div>';
 }
 function crew(mission){
  if(mission&&G.Q75&&!G.Q75.unlocked(s.hero))s.hero=G.Q75.main;
  const h=tonight();
  return title(mission?'Ai dẫn đội?':'Gặp ai hôm nay?',mission?(h?'Vào trận sẽ lỡ hẹn với '+h.name:'Xếp hỗ trợ trước khi vào ải'):h?.kind==='hero'?'Tối nay · '+h.name:'Chọn 1 người · +1 thân tình')+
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
  const h=tonight(),due=matches(h,pick);
  function hint(c){
   const reward=pick.kind==='job'&&c.kind==='cash'?'Thêm 12 xu':earned[c.kind];
   if(s.slot%2)return reward;
   const at=invite({...pick,choice:c.kind,sound:c.sound});
   if(v===chapters[0].counter)return reward+' · '+at.name;
   return reward+' · Tối '+({job:'làm thêm',hero:'hẹn đội',mix:'thu âm',local:'gặp dân'})[at.kind];
  }
  return title(v.task||who.task,due?'Giữ hẹn · +1 manh mối':'Chọn 1 · Tốn 1 lượt')+
   '<div class="l72talk">'+face(who)+'<div><b>'+esc(who.name)+'</b><p>'+esc(v.text)+'</p></div></div>'+
   v.choices.map((c,j)=>button('decision-'+j,'<span>'+esc(c.label)+'</span><small>'+esc(hint(c))+'</small>'+icon('next'),'l72answer')).join('')+
   '<small class="l72note">'+(pick.kind==='job'?'Công 12 xu. ':'')+
   esc(due?'Cả hai cách đều giữ hẹn. Đủ 2 hoặc 4 manh mối sẽ đổi kết truyện.':h?'Tốn lượt tối. Bạn sẽ lỡ hẹn với '+h.name+'.':s.slot%2?'Chọn xong là hết ngày.':'Làm xong có hẹn tối. Giữ hẹn thêm 1 manh mối.')+'</small>';
 }
 function result(){
  const e=s.journal.at(-1);
  const proof=e.signed&&s.week===1&&s.slot===2&&s.journal[0].kind==='job'&&s.journal[0].index===0;
  const note=proof?'Đã có lời chứng · '+s.clues+'/4 manh mối':e.invite?'Tối nay · '+(e.invite.kind==='mix'?'Thu với ':'Gặp ')+e.invite.name+' (+1 manh mối)':e.signed?'Đúng hẹn · '+e.signed:e.missed?'Lỡ hẹn · '+e.missed:'Thêm vào sổ';
  // A receipt can open the next conversation, never answer it or spend another turn.
  const call=tonight(),track=e.signed&&!s.mix&&s.slot<13&&!s.encore;
  const next=call?(call.kind==='mix'?'Tới phòng thu':'Gặp '+call.name):
   track?'Thu giọng '+e.signed:s.slot===14?'Mở Radio 444':s.slot%2?'Tới buổi tối':'Sang '+days[dayIndex()];
  return title(e.title,s.slot===14?'Hết tuần':s.slot%2?'Còn 1 lượt tối nay':'Đã hết ngày')+
   '<div class="l72talk"><p>'+esc(e.text)+'</p></div>'+
   '<div class="l72receipt"><small>'+esc(note)+'</small><b>'+esc(e.gift)+'</b><span>'+icon('mark')+
   esc(sounds[e.sound])+'</span><span>'+esc(e.reward)+'</span></div>'+
   button(call?'meet':track?'witness':'home',esc(next)+' '+icon('next'),'l72primary');
 }
 const playButton=()=>button('listen',icon('mark')+' Nghe thử','', 'id="l72play" aria-pressed="false"');
 function studio(){
  const t=tracks[edit.track],withGuest=edit.guest,count=tracks.filter((_,i)=>unlocked(i)).length;
  const h=tonight(),due=matches(h,{...edit,kind:'mix'}),who=due?h.name:credit(edit);
  const source=s.journal.slice().reverse().find(e=>e.signed);
  const lesson=guided()&&h?.kind==='mix';
  const tip=lesson&&due?'Bấm Thu · +1 manh mối, +'+(withGuest?2:1)+' tiếng tăm. Đủ 2 thì được đi diễn.':h?.kind==='mix'&&!due?'Hẹn tối nay · Chọn '+sounds[h.audio]+' để giữ hẹn.':
   due?'Đã chọn âm của '+who+'. Bấm Thu để giữ hẹn, +1 manh mối.':who?'Bấm Thu để lên sóng cùng '+who+'. Tuần tới +1 manh mối.':source?'Ghép '+sounds[source.sound]+' để ghi tên '+source.signed+' lên sóng.':'Thu một mình +1 tiếng tăm, thu với Dacol +2. Đủ 2 mở Diễn live.';
  const fader=(side,name)=>button('flip-'+side,'<small>'+name+'</small><b>'+esc(sounds[edit[side]])+'</b>'+icon('next'),'l72pad',s.sounds.length<2?'disabled':'');
  return title('Phòng thu',h&&!due&&h.kind!=='mix'?'Thu sẽ lỡ hẹn với '+h.name:'Bản cuối lên sóng Chủ nhật')+
   button('track','<span><small>BẢN NỀN · '+(edit.track+1)+' / '+count+'</small><b>'+esc(t.title)+'</b></span>'+(count>1?icon('next'):'<small>Thu để mở bài mới</small>'),'l72track',count>1?'':'disabled')+
   more(fader('a','ÂM A')+fader('b','ÂM B'))+
   more(button('voice',edit.vocal?'Có giọng Duy':'Chỉ beat','',t.vocal?'aria-pressed="'+edit.vocal+'"':'disabled')+
    button('guest',withGuest?'Cùng Dacol · +2 tiếng tăm':'Mời Dacol · 12 xu','',LD.coins<12?'disabled':'aria-pressed="'+withGuest+'"'))+
   '<small id="l72status" role="status">'+esc(tip)+'</small>'+
   more(playButton()+button('record',lesson?'Thu · Lượt tối':'Thu · 1 lượt',lesson&&due?'l72primary step801':'l72primary'));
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
  if(!m)return title('Radio 444',s.clues+' manh mối · Còn '+(14-s.slot)+' lượt')+
   '<div class="l72talk"><p>'+esc(weekStory().lead)+' '+(s.clues<4?'Thêm '+((s.clues<2?2:4)-s.clues)+' manh mối để đổi kết truyện.':'Đã đủ 4 manh mối cho kết thứ ba.')+'</p></div>'+
   '<small class="l72note">Giữ hẹn, đào đá hoặc thắng kèo để lấy manh mối. Chủ nhật, Tín phát kết truyện trên đài.</small>'+
   more((s.clues<4?button('seek','Tìm manh mối','l72primary'):'')+button('studio','Thu âm')+(s.tapes.length?button('tape','Nghe tuần cũ'):''));
  const t=tracks[m.track];
  return title('Radio 444','Tuần '+m.week+' · '+m.clues+' manh mối')+
    '<div class="l72talk"><p>'+esc(m.broadcast||weekStory(m.week).end[m.ending])+'</p></div>'+
    (m.broadcast?'<small class="l72note">'+esc(byline(m))+'</small>':'')+
    '<div class="l72song"><b>'+esc(t.title)+'</b><span>'+esc(sounds[m.a])+' × '+esc(sounds[m.b])+'</span><small id="l72status" role="status">'+
    (m.live?m.vocal?'Vocal · Lê Duy':'Bản thu · Xuân Về':'Tín Radio phối')+(m.guest?' · Dacol':'')+(m.cover?' · Ảnh Dũng':'')+'</small></div>'+
    more(playButton()+(s.tapes.length>1?button('tape','Đổi băng '+icon('next')):''))+
    (done?button('week','Sang tuần '+(s.week+1)+(s.tapes[0]?.witness?' · +1 manh mối':'')+' '+icon('next'),'l72primary'):button('home','Về đảo','l72primary'));
 }
 // Headlines follow chapters[].days / nights in calendar order. Appointments
 // take precedence over the night edition, even when Gặp bypasses the map.
 const headlines84=[
  ['Ai ký giấy khai tử?','Tìm người làm chứng','Cô Tư lên phường','Nhìn vào gương đi!','Ai nhận tiền đền bù?','Cả xóm còn mình Duy?',
   'Ai ngồi quán cô Tư?','Phóng lớn cuốn sổ','Đọc kỹ dòng cuối','Ai đồng ý di dời?','Tài xế xe ủi đặt cơm','Mai định ủi ai?','Dây giăng đầu hẻm','Tiếng xe át tiếng cô'],
  ['Vé đò miễn phí?','Ai la dưới sàn?','14 miệng dưới ghế','Xỉa răng bằng vé?','Ghế cắn dây giày','Còn một sợi dây…',
   '14 người, một nhịp','Có tiếng đập cửa','Ai ở trong phim?','Cửa sập theo nhịp','Ghế số ba há miệng','Đừng sửa nhịp tao!','14 đôi dép lên đò','Nối đài vào loa đò'],
  ['Căn 401 tắt đèn','Ai gọi con trong bè?','Gõ cửa căn 402','Giọng ai trên đĩa?','Chung cư im nhất?','Thử tắt giọng Duy',
   'Xin bốn giây thôi','Má nó cười đó!','Dưới chữ ký Duy…','Ai giữ giọng cả khu?','Duy đòi hủy hợp đồng','Xé giấy trước mic','Sân khấu đã dựng','Chờ tiếng má cười']
 ];
 // Each chapter has its own visual motifs: a paper trail, the crossing,
 // then the voices stolen from the apartments.
 const shots84=[
  ['morning','night','route','memory','departure','watch','trace','route','route','departure','morning','embers','departure','wire'],
  ['departure','watch','pulse','night','route','pulse','stage','watch','memory','pulse','trace','stage','departure','wire'],
  ['pulse','wire','route','stage','morning','wire','memory','stage','route','pulse','departure','embers','stage','wire']
 ];
 const editions84=new Set();
 let endBulletin84;
 function bulletin84(){
  if(!dlg.open||!G.Q84Film?.mount)return;
  const h=tonight(),due=h&&(view==='studio'?h.kind==='mix':view==='story'&&matches(h,pick));
  let id=clock(),key,tag,caption;
  if(view==='home'||due){
   if(whisper||s.run||s.slot>=14)return;
   const night=s.slot%2,story=(s.week-1)%chapters.length;
   tag=(night?'Tối ':'Sáng ')+days[dayIndex()].toLowerCase();
   key=h?(h.kind==='mix'?'stage':h.kind==='local'&&h.i===0?'wire':'night'):shots84[story]?.[s.slot];
   caption=h?(h.kind==='mix'?'Thu với ':'Hẹn ')+h.name:headlines84[story]?.[s.slot];
  }else if(view==='radio'){
   const m=s.tapes[tape];
   id=(m?'tape/':'wire/')+(m?.week||s.week);
   key=m?'memory':'wire';tag='Đài 444 · Tuần '+number(m?.week||s.week);
   caption=m?(m.witness?'Cùng '+m.witness:Number.isInteger(m.clues)?m.clues+' manh mối':'Băng đã lưu'):'Phát tối Chủ nhật';
  }else if(view==='studio'){
   id='stage/'+s.week;key='stage';tag='Phòng thu · 444';
   caption=showReady()?'Đã có lịch diễn':'Thu cho đài Chủ nhật';
  }else return;
  if(!caption||editions84.has(id))return;
  const area=dlg.querySelector('.l72isle,.l72scene'),host=doc.createElement('div');
  const target=area.querySelector('.l72reel')||area;
  host.className='island84';
  // Pins animate into view and the live station can change height. Fit the
  // inset to a clear band without ever pushing a button off the screen.
  function fit(){
   const bounds=area.getBoundingClientRect(),rect=sel=>area.querySelector(sel)?.getBoundingClientRect();
   let width=bounds.width-24,top,bottom;
   if(view==='home'){
    const mid=bounds.left+bounds.width/2,pad=bounds.width<350?5:8;
    top=Math.max(rect('.skyline72').bottom,rect('.week72').bottom)+8;
    bottom=Math.min(rect('.dock72').top,rect('.transmission72').top)-pad;
    width=Math.min(388,width,(bottom-top)*.66);
    let above=bottom,below=top;
    for(const el of area.querySelectorAll('.pier72,.pier72 em')){
     const r=el.getBoundingClientRect();
     if(r.right<mid-width/2-8||r.left>mid+width/2+8)continue;
     above=Math.min(above,r.top-18);below=Math.max(below,r.bottom+pad);
    }
    if(above-top>=Math.min(110,width/2.2)||above-top>=bottom-below)bottom=above;
    else top=below;
   }else if(view==='radio'){
    const r=rect('.l72reel');
    top=r.top+5;bottom=r.bottom-5;width=Math.min(462,r.width-12);
   }else{
    top=Math.max(bounds.top,rect('.l72sign').bottom)+8;
    bottom=rect('.l72caption small').top-8;
    width=Math.min(width,462);
   }
   const height=Math.min(bottom-top,width*.54);
   width=Math.min(width,height*2.48);
   if(width<190||height<82)return false;
   host.style.cssText='width:'+width+'px;height:'+height+'px;top:'+((top+bottom-height)/2-target.getBoundingClientRect().top)+'px';
   return true;
  }
  if(!fit())return;
  target.append(host);
  const dispose=G.Q84Film.mount(host,{key,tag,caption,hold:true});
  editions84.add(id);
  target.classList.add('onAir84');
  const watch=new ResizeObserver(()=>{if(!fit())endBulletin84?.()});
  watch.observe(target);
  if(view!=='radio')watch.observe(area.querySelector('.skyline72,.l72caption'));
  const timer=setTimeout(()=>endBulletin84?.(),5900);
  endBulletin84=()=>{
   endBulletin84=null;clearTimeout(timer);watch.disconnect();dispose?.();
   host.remove();target.classList.remove('onAir84');
  };
 }
 function render(focusCode){
  endBulletin84?.();
  if(view!=='radio')stopStation();
  stop();cancelAnimationFrame(sceneFrame);
  const map=view==='home'||view==='arrival';
  const alert=offline?'Máy đang chặn lưu. Tiến độ chỉ giữ tới lúc tải lại.':conflict?'Lịch đã đổi ở tab khác. Kiểm tra lại lượt nha.':'';
  conflict=false;
  dlg.classList.toggle('atlas72',map);
  if(view==='date82'||view==='joined82'){
   G.Q82Date.draw(dlg,{button,icon,esc,alert,day:days[dayIndex()],invite:tonight(),night:!!(s.slot%2),
    entry:view==='joined82'?s.journal.at(-1):null,weekEnd:s.slot===14,recap:recap()});
   return;
  }
  if(view==='day801'){dayView();return}
  if(view==='board'){boardView(focusCode);return}
  if(view==='goals'){goalsView();return}
  if(view==='show'){playShow(clock());return}
  if(view==='viec'){errandsView(clock(),focusCode);return}
  if(map){
   dlg.innerHTML=island(alert);
   const target=focusCode||(view==='arrival'?'home':'suggest');
   dlg.querySelector('[data-life="'+target+'"]')?.focus?.({preventScroll:true});
   if(!alert)bulletin84();
   return;
  }
  const atHome=s.slot===14&&view==='radio';
  const panel=({mission:()=>crew(true),crew:()=>crew(false),story,result,studio,book,radio})[view]();
  const header='<header>'+button(atHome?'exit':view==='mission'?'board':'home',icon(atHome?'x':'back'),'l72square','aria-label="'+(atHome?'Đóng':view==='mission'?'Đổi kèo':'Về đảo')+'"')+
   '<b>'+icon(s.slot%2||s.slot===14?'moon':'sun')+' Tuần '+number(s.week)+'</b>'+
   '<small>Ví <strong>'+LD.coins+' xu</strong></small><small>Sáng tạo <strong>'+s.art+'</strong></small><small>Tiếng tăm <strong>'+s.rep+'</strong></small></header>';
  const footer='<footer>'+button('home',icon('map')+' Bản đồ','','aria-pressed="'+(view==='home')+'"')+
   button('book',icon('book')+' Sổ tay','','aria-pressed="'+(view==='book')+'"')+
   button('radio',icon('tape')+' Radio 444','','aria-pressed="'+(view==='radio')+'"')+'</footer>';
  dlg.innerHTML='<div class="l72wrap" data-screen="'+view+'">'+header+cover()+'<section class="l72panel">'+
   (alert?'<small role="alert">'+alert+'</small>':'')+panel+'</section>'+footer+'</div>';
  if(dlg.open){
   if(view==='radio')refreshStation();
   const target=(focusCode&&dlg.querySelector('[data-life="'+focusCode+'"]'))||dlg.querySelector('[data-life=station],.l72panel button:not(:disabled)');
   target?.focus?.({preventScroll:true});
   if(albumPage())G.Q78Album.illustrate(dlg);
   animateActor();
   if(!alert)bulletin84();
  }
 }
 function goto(k,focusCode){
  if(s.dig85){k='viec';focusCode=1}
  if(recap()&&(k==='result'||k==='home'))k='day801';
  view=k;page=0;whisper=false;entered=performance.now();
  if(k==='mission'&&G.Q75)s.hero=G.Q75.main;
  if(k==='home'&&s.slot===14)view='radio';
  if(view==='home'||view==='radio')pick=null;
  if(view==='radio')tape=s.slot===14?0:-1;
  if(view==='book')tab=focusCode==='tab-album'?'album':'journal';
  if(view==='studio'){
   edit=s.mix?{...s.mix,guest:false}:{track:0,a:s.sounds[0],b:s.sounds.at(-1),vocal:true,guest:false};
   const h=tonight(),sound=h?.kind==='mix'?h.audio:s.journal.slice().reverse().find(e=>e.signed)?.sound;
   if(s.sounds.includes(sound)&&(!s.mix||h?.kind==='mix'||focusCode==='suggest'))edit.b=sound;
  }
  render(focusCode);
 }
 function clear(){endBulletin84?.();stopStation();stop();cancelAnimationFrame(sceneFrame);clearKeys();cache=null}
 function close(){if(dlg.open){clear();dlg.close()}}
 function open(resume=false){
  if(!native||mode!=='menu'||dlg.open||G.Q59Tap?.active||G.Q444StreetHub?.active)return;
  if(!offline){sync();if(!offline){s=unpack(raw);reconcile();recover()}}
  clearKeys();audioStart();dlg.showModal();
  if(s.dig85||resume||guided()||recap())goto('home');else land();
 }
 function step(code,id){
  const [cmd,arg]=code.split('-'),i=Number(arg);
  if(cmd==='exit'){close();return}
  if(s.dig85||side&&live?.dig85)return;
  if(cmd==='quests82'&&G.Q82){close();G.Q82.open();return}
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
  // Radio and Goals already state the intent. The island can still preview the trail.
  if(cmd==='seek'||(cmd==='suggest'&&view==='home')){
   const trail=cmd==='seek'||whisper;
   const {job,local}=offers();
   const [dest]=suggestion(tonight(),trail?rumor(job,local):null);
   const clue=trail&&!tonight()&&s.clues<4;
   if(dest==='studio'){goto('studio','suggest');return}
   step(dest,id);
   if(clue&&view==='story'){
    const at=scene(pick.kind,pick.index).choices.findIndex(c=>c.kind==='clue');
    const target=dlg.querySelector('[data-life="decision-'+at+'"]');
    if(target){
     dlg.querySelector('.l72head small').textContent='Chọn câu sáng lên · +1 manh mối';
     target.classList.add('heard74');target.focus({preventScroll:true});
    }
   }
   return;
  }
  if(cmd==='leave'&&side){fieldClose();return}
  if(cmd==='board'||cmd==='mission'){signal('paper');goto('board');return}
  if(cmd==='hunt'&&!side){contract(G.Q75?.main??s.hero,id);return}
  if(cmd==='lineup'&&!side&&view==='board'){goto('mission');return}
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
  if(cmd==='hq'){close();ldHQ();return}
  if(cmd==='eye'){
   whisper=!whisper;signal(whisper?'tape':'leaf');render('eye');return;
  }
  if(['home','crew','studio','book','radio'].includes(cmd)){
   if(view==='arrival')signal('bell');
   else if(view==='home')signal('leaf');
   const spot=offers();
   const clue=whisper&&cmd==='crew'?rumor(spot.job,spot.local):null;
   goto(cmd,clue?.pin==='crew'?clue.code:undefined);return;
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
  if(cmd==='week'){if(nextWeek())land();else goto('home');return}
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
  quick.title='Vào thẳng 3 hợp đồng, không tốn lượt trên đảo';
  quick.onclick=G.Q60Quick.launch;quick.hidden=false;
 }
})();

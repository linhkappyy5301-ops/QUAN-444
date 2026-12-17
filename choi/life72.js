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
  journal:[],bonds:{},tapes:[],items:[],mix:null,run:false});
 const mixOK=m=>m&&index(m.track,tracks)&&index(m.a,sounds)&&index(m.b,sounds)&&typeof m.vocal==='boolean';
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
 function save(){
  if(!offline){
   try{
    const current=localStorage.getItem(key);
    if(current!==raw){raw=current;s=unpack(raw);recover();conflict=true;return false}
    const json=JSON.stringify(s);localStorage.setItem(key,json);raw=json;
   }catch{offline=true}
  }
  return true;
 }
 const weekStory=(w=s.week)=>chapters[(w-1)%chapters.length];
 const unlocked=i=>i===0||i<=Math.max(s.art,s.rep);
 const bond=(kind,i)=>s.bonds[kind+i]||0;
 const turnOK=id=>s.slot<14&&!s.run&&id===clock()&&mode==='menu'&&!G.Q444StreetHub?.active&&!G.Q59Tap?.active;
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
  const d=slot>>1,route=e.path;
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
  if(!n)return !m.live?'Tín ghép băng. Mục người làm chứng bị để trống.':
   m.vocal?'Tên Duy chiếm trọn nhãn đĩa. Phần “giọng khác” ghi tiếng ồn.':'Duy tắt giọng mình. Lần đầu tiên, anh nghe rõ tiếng người gõ cửa.';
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
 function spend(e){
  if(e.kind!=='mission'){
   if(s.slot%2)follow(e);
   else e.invite=invite(e);
  }
  s.slot++;s.journal.push(e);air();return save();
 }
 function scene(kind,i){
  const who=rosters[kind][i];
  return who.scenes[(bond(kind,i)+s.week-1)%who.scenes.length];
 }
 function choose(kind,i,opt,id=clock()){
  if(!turnOK(id)||!Object.hasOwn(rosters,kind)||!index(i,rosters[kind]))return false;
  const who=rosters[kind][i],options=scene(kind,i).choices;
  if(!index(opt,options))return false;
  const c=options[opt];
  return help({kind,index:i,choice:c.kind,title:who.task,result:c.result,gift:c.gift,sound:c.sound});
 }
 function wages({kind,index:i,choice,id}){
  const pay=(kind==='job'?12:0)+(choice==='cash'?12:0),trust=choice==='bond'||bond(kind,i)===1;
  const gains=[id==='mine'&&'+1 tinh thể',pay&&'+'+pay+' xu quỹ',trust&&'+1 tiếng tăm',choice==='art'&&'+1 sáng tạo',choice==='clue'&&'+1 manh mối'].filter(Boolean);
  return {pay,trust,reward:gains.join(' · ')||'Thân hơn với '+rosters[kind][i].name};
 }
 function help(task){
  const {kind,index:i,choice,title,result:text,gift,sound}=task,{pay,trust,reward}=wages(task);
  s.bonds[kind+i]=bond(kind,i)+1;
  s.cash+=pay;if(trust)s.rep++;if(choice==='art')s.art++;if(choice==='clue')s.clues++;
  addSound(sound);keep(gift);
  if(!spend({kind,index:i,choice,title,text,gift,sound,reward}))return false;
  if(task.id==='mine'){LD.crystals=(LD.crystals||0)+1;ldSave()}
  return true;
 }
 function errandsView(id,first){
  const h=tonight();
  const list=errands.map(t=>({...t,who:rosters[t.kind][t.index],reward:wages(t).reward,
   timing:h?matches(h,t)?'Giữ hẹn · +1 manh mối':'Sẽ lỡ hẹn với '+h.name:
      s.slot%2?'Lượt cuối ngày':'Tối nay · '+invite(t).label}));
  G.Q79Work.mount(dlg,{list,button,icon,esc,first,done:i=>{
   if(!dlg.open||view!=='viec'||!index(i,errands))return;
   const t=errands[i];
   if(!turnOK(id)){goto('home');return}
   pick={kind:t.kind,index:t.index};
   const ok=help(t);
   goto(ok?'result':'home');
   if(ok)G.Q79News?.island(dlg,s);
  }});
 }
 function record(track,a,b,vocal,id=clock(),guest=false){
  if(!turnOK(id)||!mixOK({track,a,b,vocal})||!unlocked(track)||!s.sounds.includes(a)||!s.sounds.includes(b)||
    (vocal&&!tracks[track].vocal)||guest&&s.cash<12)return false;
  if(guest)s.cash-=12;
  const h=tonight(),witness=matches(h,{kind:'mix',a,b})?h.name:credit({a,b});
  s.mix={track,a,b,vocal,guest:!!guest,witness:witness||''};s.art++;s.rep++;
  const gift='Bản thu · '+tracks[track].title;keep(gift);
  return spend({kind:'mix',choice:'mix',a,b,title:'Thu cùng Lê Duy',text:(guest?'Dacol gõ thêm nhịp. ':'')+
   (s.mix.vocal?'Giọng Duy ra khỏi loa. ':'Beat vô rồi. ')+(s.clues>=2?'Ủa, ai đếm nhịp trong tai nghe bên trái vậy?':'Tín Radio nhắn “Để đó, Chủ nhật anh cho lên sóng!”'),
   gift,sound:a,reward:'+1 sáng tạo · +1 tiếng tăm'});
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
     rice:'Cô bán cơm ghi sổ phần Duy. Cột người trả tiền vẫn còn trống.',market:'Cô Tư nhận ra tiếng rao của mình trong bụng con quái.',
     film:'Trong ảnh của Dũng, đám đông đang chạy tránh cả Duy.',radio:'Bản tin đọc đúng giờ Duy về trước khi anh kịp rời hiện trường.',
     rescue:'Tiếng kêu cứu lọt vào băng. Trên báo, người ta chỉ chép lời Duy.',shadow:'Máy ảnh chụp hai cái bóng. Cả hai cùng đội mũ của Duy.',
     hunters:'Nhóm thợ săn nộp thêm một bản tường trình. Ai cũng nhận mình là người đến trước.',
     drain:'Nắp cống đậy lại. Dưới đó còn người gõ đúng nhịp bài của Duy.',meteor:'Trên phim, sao băng bay từ mặt đất về trời.',
     repair:'Người thợ gỡ được một cái tên khỏi đế giày Duy.',plate:'Tấm giáp gò từ bảng số nhà. Duy nhớ đã gõ cửa căn đó.',
     bandage:'Y tá hỏi Duy có người nhà không. Anh mở danh bạ, rồi tự ký.'
    };
    e.text=lines[e.path]||'Máy ghi âm còn chạy. Sau tiếng vỗ tay là tiếng người đi tìm nhau.';
    e.reward='+1 tiếng tăm · +1 manh mối';s.rep++;s.clues++;
    e.gift='Băng hiện trường · '+e.title;keep(e.gift);addSound(e.sound);
   }else{
    e.text=result==='loss'?'Cả đội rút về trụ sở. Để bữa khác gỡ lại.':'Cả đội đã rời hiện trường.';
    delete e.sound;e.lost=true;
   }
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
  s.run=true;s.hero=run.hero;
  if(spend({kind:'mission',title:String(run.c.title||'Hợp đồng'),sound:[1,5,2,4,3,0][run.hero],
   text:'Đang thám hiểm'}))live=run;
 });
 ldComplete=function(){
  const r=live,watch=r&&ldAccepted&&r.c===ldContract&&!ldRewarded,n=LD.completed;
  if(watch&&s.run)s.journal.at(-1).path=Q4.plan?.[Q4.idx]?.route786?.id;
  const result=complete.apply(this,arguments);
  if(watch&&ldRewarded){
   if(!r.settled){r.settled=true;settle(LD.completed>n?'win':'loss')}
   if(mode==='end'&&native){
    // Enter / Escape both use db0. HQ remains available alongside the team picker.
    const back=by('db0'),more=by('db1');
    if(back&&more){
     more.textContent='TRỤ SỞ';more.onclick=back.onclick;
     back.textContent=s.slot===14?'RADIO 444':'VỀ ĐẢO';back.onclick=returnHome;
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
 G.Q72Life=Object.freeze({read:()=>copy(s),choose,record,nextWeek,contract,open,setLead});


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
   if(!dlg.open||doc.hidden||mute||mode!=='menu'||c.state!=='running'){stop();return}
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
 G.addEventListener('pagehide',stop);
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
 const earned={cash:'Tiền công',clue:'Manh mối',bond:'Thân tình',art:'Sáng tạo'};
 const roomBg=['xuan-ve','ban71/z0a','ban71/z2a','ban71/z2b','film69/b3','ghost/thuthiem'];
 const jobBg=['ban71/z2b','ban71/z0b','ban71/z3b','ban71/z2a','ban71/z3a'];
 const weekdayBg=['tape/dawn','ban71/z3a','ban71/z0a','xuan-ve','ban71/z2b','ban71/z3a','tape/dawn'];
 const nightBg=['ban71/z0b','ghost/thuthiem','ban71/z2a','ban71/z1b','story/hem-dem','xuan-ve','ghost/thuthiem'];
 const albumPage=()=>view==='book'&&tab==='album';
 function cover(){
  const scene=albumPage()?1:view==='mission'?s.hero:null;
  const shown=view==='result'?s.slot-1:s.slot;
  const day=Math.min(6,shown>>1),night=shown%2||shown===14,show=view==='story'||view==='result';
  const rec=view==='studio'||view==='radio'||view==='result'&&!pick,p=show&&pick?person():null;
  const bg=rec?'xuan-ve':p?(pick.kind==='job'?jobBg[pick.index]:pick.kind==='hero'?roomBg[pick.index]:nightBg[pick.index]):(night?nightBg:weekdayBg)[day];
  const w=view==='radio'?s.tapes[tape]?.week||s.week:s.week,chapter=weekStory(w);
  const sign=scene!==null?heroes[scene].place:rec?(view==='radio'?'ĐÀI TÍN · 04:44':'PHÒNG THU · XUÂN VỀ'):p?p.place:night?'TÔN ĐẢN · 20:44':'TÔN ĐẢN · 07:44';
  const due=view==='story'&&matches(tonight(),pick),am=due?s.journal.at(-1):null;
  const reply=am&&(am.kind==='mission'?am.text:am.kind==='mix'?'“Bài nghe hay. Sao tên người ta trong đó mà trên bìa có mình ông?”':
   am.choice==='clue'?['“Đưa đây, tui rọi phim. Coi ai đứng ngoài khung hình.”','“Đá nhớ cả hơi tay. Anh chắc muốn coi chứ?”','“Tôi cho tụi nhỏ vẽ lại. Người lớn quên nhanh lắm.”','“Để dưới kính đi. Thử coi ai đang nhìn lại mình.”','“Khỏi mở loa. Cái cầu này nghe giùm được.”'][pick.index-1]:
   am.choice==='bond'?'“Hồi sáng có người nói con chịu làm. Tối nay thử coi.”':
   ['“Tiền công sáng nay có số sê-ri trùng với tiền chuộc.”','“Đừng đưa tiền. Chú chở đi coi người trả lương cho con.”','“Chú cho con xin đồng xu. Con chỉ chú chỗ họ giấu tên.”','“Tờ này mới in. Sao trên băng cũ đã nghe tiếng đếm?”','“Xu dính mỡ của cô Tư hả? Dì quét ra cả nắm bên miệng cống.”','“Tui cá một đĩa ốc. Tờ này mai trả về tay ông.”','“Có chữ ký của anh trên phiếu trả công. Từ năm ngoái.”'][pick.index]);
  const quote=reply|| (albumPage()?'Quét lọ xanh để lưu vào album. Mẫu trùng vẫn được đếm.':p?p.lines[Math.min(2,bond(pick.kind,pick.index))]:rec?chapter.title:night?nightSignals[(w-1)%nightSignals.length][day]:chapter.days[day]);
  return '<section class="l72scene" style="--picture:url(assets/'+bg+'.webp)">'+
   '<div class="l72sky"'+(scene!==null?' data-scene788="'+scene+'"':'')+'></div><i class="l72glow"></i><div class="l72sign"><i></i>'+esc(sign)+'</div>'+
   (rec?cassette(w,view==='radio'?s.tapes[tape]:view==='result'?s.mix:edit):'<canvas id="l72actor" aria-hidden="true" width="450" height="340"></canvas>')+
   '<div class="l72caption"><small>'+esc(albumPage()?'Khứa Dũng · Lưu trữ':p?p.name:rec?'BĂNG SỐ '+String(w).padStart(2,'0'):'TUẦN '+w+' · '+chapter.title)+'</small><p>'+esc(quote)+'</p></div></section>';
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
   arrived=s.week;goto('arrival');signal('tape');
  }else goto('home');
 }
 function opening(){
  const from=s.tapes[0]?.week===s.week-1?s.tapes[0].witness:'';
  const log=from?from+' đem tới manh mối đầu tiên. “Bữa rồi trên đài, lần đầu tui nghe tên mình mà không phải đi trình diện.”':[
   '“Muốn cả hẻm nhớ tên con hả?” Chú lái đò cười. “Thử nhớ tên họ trước đi.”',
   'Tối qua đò nghỉ chạy. Vậy mà sáng nay, ghế nào cũng ướt.',
   'Từ chung cư vọng ra giọng Duy. Bài này mai mới thu mà.'
  ][(s.week-1)%3];
  return '<section class="arrival72">'+
    '<small><i></i> Tuần '+number(s.week)+' &nbsp; / &nbsp; Bến Tôn Đản · 04:44</small>'+
    '<h2 id="lifeTitle72">Quận <b>444</b></h2>'+
    '<strong>Mỗi ngày chọn 2 việc. Gom manh mối để đổi kết truyện Chủ nhật.</strong>'+
    '<p>'+esc(log)+'</p>'+button('home','Lên đảo '+icon('next'),'sail72')+
    '</section>';
 }
 function offers(){
  const d=dayIndex(),night=s.slot%2;
  return {job:(d+2*(s.week-1)+night*3)%jobs.length,local:(d+s.week-1+night*4)%locals.length};
 }
 // The second visit each day answers that morning's transmission.
 const nightSignals=[
  [
   'Duy tắt mic. Giọng bè hỏi nhỏ “Rồi chừng nào tới tui?”',
   'Dũng đem hình ra coi lại. Đôi dép thứ tư quay mũi vô nhà.',
   'Mở bản lưu lúc cúp điện. Nghe nguyên con hẻm đếm ngược.',
   'Linh lượm được chữ T. Cầm lên nghe nóng ran cả tay.',
   'Dì Hạnh lấy bút vẽ lại đường. Mực cứ trôi ra sông.',
   'Quán cô Tư đóng rồi. Trong hộp cơm có cái bảng số nhà.',
   'Cả xóm vặn lớn radio. Có người đang dò từng số nhà.'
  ],[
   'Vé nào cũng ghế số 4. Bán kiểu này ai ngồi, trời?',
   'Chú Bảy nói nhỏ “Xe chú còn đậu bên kia. Có ai chạy về kìa.”',
   'Nước rút. Mấy vạch phấn cũng thấp xuống một gang.',
   'Có tiếng kéo ghế sát bên. Đứng lên thì nó kéo theo.',
   'Dũng treo phim lên phơi. Nước sông nhỏ tong tong.',
   'Dacol nhắn qua “Tui chụp lại rồi. Bên này cũng có mấy ông.”',
   'Tín rút điện. Tiếng còi thứ tư vẫn còn ngân.'
  ],[
   'Lật băng lần nữa. Trên nhãn có nét chữ của mình.',
   'Thang máy báo tới nhà. Cửa mở ra ngay sân khấu.',
   'Duy đổi một chữ. Bên kia vách có đứa gõ nhịp, cười khì.',
   'Dì Hạnh nối băng bằng keo dán thùng. Nghe rõ ghê.',
   'Cửa nào cũng có dép. Chẳng đôi nào quay ra.',
   'Có cái ghế ghi tên Duy. Ngồi xuống, cả tòa nhà vỗ tay.',
   'Tín mở sổ yêu cầu. Cột người nhận toàn là tên mình.'
  ]
 ];
 // Only point at a clue that is obtainable on this shift with the current bonds.
 function rumor(job,local){
  if(s.clues>=4)return {line:'Nghe đủ bốn giọng rồi. Chủ nhật nhớ mở Radio 444.',pin:'radio'};
  const h=tonight();
  if(h)return {line:h.label,pin:pins[h.kind],code:h.kind+'-'+h.i};
  const options=[['local',local],['job',job],...heroes.map((_,i)=>['hero',(i+s.slot)%heroes.length])];
  for(const [kind,i] of options){
   const clue=scene(kind,i).choices.find(c=>c.kind==='clue');
   if(clue)return {line:rosters[kind][i].name+' · “'+clue.label+'”',pin:kind==='hero'?'crew':kind,code:kind+'-'+i};
  }
  return {line:'Thắng một hợp đồng. Nhớ giữ lại cuộn băng hiện trường.',pin:'mission'};
 }
 // Mở đúng việc hoặc lời thoại. Chỉ xác nhận ở màn sau mới dùng lượt.
 function suggestion(call,hint){
  const count=Math.min(4,s.clues);
  if(call&&(!hint||count<4)){
   const mix=call.kind==='mix';
   return [mix?'studio':call.kind+'-'+call.i,'Hẹn tối nay · +1 manh mối',
    (mix?'Thu âm với ':'Gặp ')+call.name+' · '+(mix?'Bấm Thu':'Chọn 1 câu')];
  }
  if(hint){
   if(count===4)return ['radio','Đủ 4 manh mối · Kết thứ ba','Xem lịch phát kết truyện'];
   return [hint.code||'mission','Mốc '+(count<2?2:4)+' đổi kết truyện · Chọn câu sáng',hint.line];
  }
  const last=s.journal.at(-1);
  if(last?.signed&&!s.mix&&s.slot<13)return ['studio','Thu giọng '+last.signed,'Bấm Thu · Tuần sau +1 manh mối'];
  if(!s.slot&&s.week===1)return ['viec-2','Thử trước · +1 thân tình','Giao cơm cho Cô Tư · +24 xu quỹ'];
  if(s.slot===13&&s.clues<4)return ['viec-1','Trước giờ phát · +1 manh mối','Đào đá với Linh · +1 tinh thể'];
  const options=[
   ['viec-1','Nâng cấp ở Trụ sở','Đào với Linh · +1 tinh thể'],
   ['viec-0','Giúp Dũng · +1 sáng tạo','Chụp 3 con quái để lấy âm thanh'],
   ['viec-3','Giúp Dì Sen · +1 tiếng tăm','Phát tờ rơi · +12 xu quỹ'],
   ['mission','Đổi gió · Thắng lấy 1 manh mối','Nhận kèo · Chọn hạng vừa sức'],
   ['viec-2','Dành 12 xu mời Dacol thu âm','Giao cơm cho Cô Tư · +24 xu quỹ']
  ];
  return options[(dayIndex()+s.week-2+options.length)%options.length];
 }
 function island(alert){
  const intro=view==='arrival',d=dayIndex(),night=s.slot%2;
  const {job,local}=offers(),hint=whisper?rumor(job,local):null;
  const call=tonight(),[,heading,line]=suggestion(call,hint);
  const pin=(code,art,label,tag='')=>{
   const kind=code.split('-')[0];
   return button(code,'<span class="disc72">'+art+'</span><strong>'+esc(label)+'</strong>'+
    (tag?'<em>'+esc(tag)+'</em>':''),'pier72 '+kind+'72'+(hint?.pin===kind?' echo72':'')+(!hint&&call&&pins[call.kind]===kind?' due789':''));
  };
  const lights='<i class="beacon72"></i><i class="wakeIsland72"></i><i class="haze72"></i>';
  const chosenPlace=locals[local];
  const spots=intro?'':pin('mission',icon('swords'),'Nhận kèo','3')+
    pin('job-'+job,icon('cash'),jobs[job].task,'+12 xu')+
    pin('local-'+local,face(chosenPlace),'Gặp '+['Tín','chú Bảy','bé Mi','ông Sáu','dì Hạnh','Mai','Minh'][local])+
    pin('crew',face(heroes[s.hero]),'Gặp đội')+
    pin('studio',icon('mic'),'Thu âm')+
    button('eye','<i></i>','eye72','aria-label="Mắt đảo · Dò manh mối" aria-pressed="'+whisper+'"')+
    (G.Q79Work?pin('viec',icon('talk'),'Giúp xóm'):'');
  const x=button('exit',icon('x'),'exitIsland72','aria-label="Đóng"');
  const terrain='<div class="terrain72"><div class="plate72"></div>'+lights+spots+'</div>';
  const week=days.map((_,i)=>'<i class="'+(i<d?'past':i===d?'now':'')+'">'+(i===6?'CN':'T'+(i+2))+'</i>').join('');
  const bar='<div class="skyline72">'+x+'<div class="date72"><small>Tuần '+number(s.week)+'</small>'+
   '<h2 id="lifeTitle72">'+days[d]+'</h2></div><div class="week72" aria-hidden="true">'+week+'</div>'+
   '<div class="shift72">'+icon(night?'moon':'sun')+'<span>'+(night?'Tối':'Sáng')+' · '+(night?'1':'2')+' lượt</span></div></div>';
  const marks=[1,2,3,4].map(n=>'<i class="'+(s.clues>=n?'lit':'')+'"></i>').join('');
  const caption=button('suggest','<small>'+esc(heading)+'</small><p>'+esc(line)+'</p>'+icon('next'),
   'transmission72','aria-live="polite"');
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
    const info=locked?'Khóa · '+G.Q75.progress(i):mission?h.place:i===0?'Tìm giọng bè':h.task;
    return button((mission?'lead-':'hero-')+i,face(h)+'<span><b>'+esc(h.name)+'</b><small>'+esc(info)+'</small></span>',
     locked?'lockedLead75':!mission&&matches(tonight(),{kind:'hero',index:i})?'due789':'',mission?'aria-pressed="'+(s.hero===i)+'"'+(locked?' disabled title="'+esc(G.Q75.condition(i))+'"':''):'');
   }).join('')+'</div>'+
   (mission?button('launch','Xem 3 hợp đồng '+icon('next'),'l72primary'):'');
 }
 function story(){
  const who=person(),v=scene(pick.kind,pick.index);
  const h=tonight(),due=matches(h,pick);
  return title(who.task,due?'Giữ hẹn · +1 manh mối':'Chọn 1 · Tốn 1 lượt')+
   '<div class="l72talk">'+face(who)+'<div><b>'+esc(who.name)+'</b><p>'+esc(v.text)+'</p></div></div>'+
   v.choices.map((c,j)=>button('decision-'+j,'<span>'+esc(c.label)+'</span><small>'+earned[c.kind]+(s.slot%2?'':' · Tối '+({job:'làm thêm',hero:'hẹn đội',mix:'thu âm',local:'gặp dân'})[invite({...pick,choice:c.kind,sound:c.sound}).kind])+'</small>'+icon('next'),'l72answer')).join('')+
   '<small class="l72note">'+(pick.kind==='job'?'Tiền công 12 xu. ':'')+
   esc(due?'Chọn câu nào cũng giữ hẹn. Mốc 2 và 4 manh mối đổi kết truyện Chủ nhật.':h?'Tốn lượt tối. Bạn sẽ lỡ hẹn với '+h.name+'.':s.slot%2?'Chọn một cách đáp để khép lại ngày hôm nay.':'Chọn việc sáng để mở hẹn tối. Giữ hẹn được thêm 1 manh mối.')+'</small>';
 }
 function result(){
  const e=s.journal.at(-1);
  const note=e.invite?'Tối nay · '+(e.invite.kind==='mix'?'Thu với ':'Gặp ')+e.invite.name+' (+1 manh mối)':e.signed?'Âm của '+e.signed+' · '+sounds[e.sound]:e.missed?'Lỡ hẹn · '+e.missed:'Thêm vào sổ';
  return title(e.signed?'Đúng hẹn':'Đã ghi sổ',s.slot===14?'Hết tuần':s.slot%2?'Còn 1 lượt tối nay':'Đã hết ngày')+
   '<div class="l72talk"><p>'+esc(e.text)+'</p></div>'+
   '<div class="l72receipt"><small>'+esc(note)+'</small><b>'+esc(e.gift)+'</b><span>'+icon('mark')+
   esc(sounds[e.sound])+'</span><span>'+esc(e.reward)+'</span></div>'+
   button('home',(s.slot===14?'Mở Radio 444':s.slot%2?'Tới buổi tối':'Sang '+days[dayIndex()])+' '+icon('next'),'l72primary');
 }
 const playButton=()=>button('listen',icon('mark')+' Nghe thử','', 'id="l72play" aria-pressed="false"');
 function studio(){
  const t=tracks[edit.track],withGuest=edit.guest,count=tracks.filter((_,i)=>unlocked(i)).length;
  const h=tonight(),due=matches(h,{...edit,kind:'mix'}),who=due?h.name:credit(edit);
  const source=s.journal.slice().reverse().find(e=>e.signed);
  const tip=h?.kind==='mix'&&!due?'Hẹn tối nay · Chọn '+sounds[h.audio]+' để giữ hẹn.':
   due?'Đã chọn âm của '+who+'. Bấm Thu để giữ hẹn, +1 manh mối.':who?'Bấm Thu để lên sóng cùng '+who+'. Tuần tới +1 manh mối.':source?'Ghép '+sounds[source.sound]+' để ghi tên '+source.signed+' lên sóng.':'Giữ hẹn để có âm thanh của người làm chứng.';
  const fader=(side,name)=>button('flip-'+side,'<small>'+name+'</small><b>'+esc(sounds[edit[side]])+'</b>'+icon('next'),'l72pad',s.sounds.length<2?'disabled':'');
  return title('Phòng thu',h&&!due&&h.kind!=='mix'?'Thu sẽ lỡ hẹn với '+h.name:'Bản cuối lên sóng Chủ nhật')+
   button('track','<span><small>BẢN NỀN · '+(edit.track+1)+' / '+count+'</small><b>'+esc(t.title)+'</b></span>'+(count>1?icon('next'):'<small>Thu để mở bài mới</small>'),'l72track',count>1?'':'disabled')+
   more(fader('a','ÂM A')+fader('b','ÂM B'))+
   more(button('voice',edit.vocal?'Có giọng Duy':'Chỉ beat','',t.vocal?'aria-pressed="'+edit.vocal+'"':'disabled')+
    button('guest',withGuest?'Dacol · Đã mời':'Mời Dacol · 12 xu','',s.cash<12?'disabled':'aria-pressed="'+withGuest+'"'))+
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
  if(!m)return title('Radio 444','Còn '+(14-s.slot)+' lượt tới cuối tuần')+
   '<div class="l72talk"><p>Chủ nhật, Tín kể kết truyện của tuần. Bạn có '+s.clues+' manh mối. '+
   (s.clues<4?'Cần thêm '+((s.clues<2?2:4)-s.clues)+' để mở kết truyện '+(s.clues<2?'thứ hai.':'thứ ba.'):'Đã mở kết truyện thứ ba.')+'</p></div>'+
   '<small class="l72note">Giữ hẹn, đào đá hoặc thắng kèo để lấy manh mối. Thu âm người giữ hẹn để tuần sau có sẵn 1 mối.</small>'+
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
 function render(focusCode){
  stop();cancelAnimationFrame(sceneFrame);
  const map=view==='home'||view==='arrival';
  const alert=offline?'Máy đang chặn lưu. Tiến độ chỉ giữ tới lúc tải lại.':conflict?'Lịch đã đổi ở tab khác. Kiểm tra lại lượt nha.':'';
  conflict=false;
  dlg.classList.toggle('atlas72',map);
  if(view==='viec'){errandsView(clock(),focusCode);return}
  if(map){
   dlg.innerHTML=island(alert);
   const target=focusCode||(view==='arrival'?'home':'suggest');
   dlg.querySelector('[data-life="'+target+'"]')?.focus?.({preventScroll:true});
   return;
  }
  const atHome=s.slot===14&&view==='radio';
  const panel=({mission:()=>crew(true),crew:()=>crew(false),story,result,studio,book,radio})[view]();
  const header='<header>'+button(atHome?'exit':'home',icon(atHome?'x':'back'),'l72square','aria-label="'+(atHome?'Đóng':'Về đảo')+'"')+
   '<b>'+icon(s.slot%2||s.slot===14?'moon':'sun')+' Tuần '+number(s.week)+'</b>'+
   '<small>Quỹ <strong>'+s.cash+' xu</strong></small><small>Sáng tạo <strong>'+s.art+'</strong></small><small>Tiếng tăm <strong>'+s.rep+'</strong></small></header>';
  const footer='<footer>'+button('home',icon('map')+' Bản đồ','','aria-pressed="'+(view==='home')+'"')+
   button('book',icon('book')+' Sổ tay','','aria-pressed="'+(view==='book')+'"')+
   button('radio',icon('tape')+' Radio 444','','aria-pressed="'+(view==='radio')+'"')+'</footer>';
  dlg.innerHTML='<div class="l72wrap" data-screen="'+view+'">'+header+cover()+'<section class="l72panel">'+
   (alert?'<small role="alert">'+alert+'</small>':'')+panel+'</section>'+footer+'</div>';
  if(dlg.open){
   const target=(focusCode&&dlg.querySelector('[data-life="'+focusCode+'"]'))||dlg.querySelector('.l72panel button:not(:disabled)');
   target?.focus?.({preventScroll:true});
   if(albumPage())G.Q78Album.illustrate(dlg);
   animateActor();
  }
 }
 function goto(k,focusCode){
  view=k;page=0;whisper=false;entered=performance.now();
  if(k==='mission'&&G.Q75)s.hero=G.Q75.main;
  if(k==='home'&&s.slot===14)view='radio';
  if(view==='home'||view==='radio')pick=null;
  if(view==='radio')tape=s.slot===14?0:-1;
  if(view==='book')tab='journal';
  if(view==='studio'){
   edit=s.mix?{...s.mix,guest:false}:{track:0,a:s.sounds[0],b:s.sounds.at(-1),vocal:true,guest:false};
   const h=tonight(),sound=h?.kind==='mix'?h.audio:s.journal.slice().reverse().find(e=>e.signed)?.sound;
   if(s.sounds.includes(sound)&&(!s.mix||h?.kind==='mix'||focusCode==='suggest'))edit.b=sound;
  }
  render(focusCode);
 }
 function clear(){stop();cancelAnimationFrame(sceneFrame);clearKeys();cache=null}
 function close(){if(dlg.open){clear();dlg.close()}}
 function open(resume=false){
  if(!native||mode!=='menu'||dlg.open||G.Q59Tap?.active||G.Q444StreetHub?.active)return;
  if(!offline){sync();if(!offline){s=unpack(raw);recover()}}
  clearKeys();audioStart();dlg.showModal();
  if(resume)goto('home');else land();
 }
 function step(code,id){
  const [cmd,arg]=code.split('-'),i=Number(arg);
  if(cmd==='exit'){close();return}
  if(cmd==='seek'){goto('home');step('eye',id);return}
  if(cmd==='suggest'&&view==='home'){
   const {job,local}=offers();
   const [dest]=suggestion(tonight(),whisper?rumor(job,local):null);
   const clue=whisper&&!tonight()&&s.clues<4;
   if(dest==='studio'){goto('studio','suggest');return}
   step(dest,id);
   if(clue&&view==='story'){
    const at=scene(pick.kind,pick.index).choices.findIndex(c=>c.kind==='clue');
    const target=dlg.querySelector('[data-life="decision-'+at+'"]');
    if(target){
     dlg.querySelector('.l72head small').textContent='Chọn câu sáng · +1 manh mối';
     target.classList.add('heard74');target.focus({preventScroll:true});
    }
   }
   return;
  }
  if(cmd==='viec'&&G.Q79Work&&turnOK(id)){signal('paper');goto('viec',i);return}
  if(cmd==='eye'){
   whisper=!whisper;signal(whisper?'tape':'leaf');render('eye');dlg.querySelector('.clues72')?.focus({preventScroll:true});return;
  }
  if(['home','mission','crew','studio','book','radio'].includes(cmd)){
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
  if(e.isTrusted&&e.detail&&performance.now()-entered<230&&/^(decision-|record$)/.test(b.dataset.life))return;
  step(b.dataset.life,clock());
 });
 dlg.addEventListener('close',()=>{if(!dlg.open){clear();dlg.innerHTML=''}});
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

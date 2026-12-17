// Quận 444 · Nhịp sống Tôn Đản. One turn is one decision, never wall time.
(()=>{
 'use strict';
 const G=globalThis,D=G.Q72Days,doc=document,by=id=>doc.getElementById(id);
 const dlg=by('life72'),opener=by('life72Open');
 if(!D||!dlg||!opener)return;
 const {heroes,jobs,locals,tracks,sounds,chapters}=D;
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
 function air(){
  if(s.slot!==14||s.run||s.tapes[0]?.week===s.week)return;
  const latest=s.journal.filter(e=>Number.isInteger(e.sound)).map(e=>e.sound);
  const mix=s.mix||{track:0,a:latest[0]??0,b:latest.at(-1)??0,vocal:false,guest:false};
  s.tapes.unshift({...mix,week:s.week,ending:ending(),clues:s.clues,
   cover:s.journal.some(e=>e.kind==='hero'&&e.index===1),live:!!s.mix});
  s.tapes.length=Math.min(24,s.tapes.length);
 }
 function spend(e){s.slot++;s.journal.push(e);air();return save()}
 function scene(kind,i){
  const who=rosters[kind][i];
  return who.scenes[(bond(kind,i)+s.week-1)%who.scenes.length];
 }
 function choose(kind,i,opt,id=clock()){
  if(!turnOK(id)||!Object.hasOwn(rosters,kind)||!index(i,rosters[kind]))return false;
  const who=rosters[kind][i],options=scene(kind,i).choices;
  if(!index(opt,options))return false;
  const c=options[opt],k=kind+i,level=bond(kind,i),pay=(kind==='job'?12:0)+(c.kind==='cash'?12:0);
  s.bonds[k]=level+1;
  const trust=c.kind==='bond'||level===1;
  s.cash+=pay;if(trust)s.rep++;if(c.kind==='art')s.art++;if(c.kind==='clue')s.clues++;
  addSound(c.sound);keep(c.gift);
  const gains=[pay&&'+'+pay+' xu quỹ',trust&&'+1 tiếng tăm',c.kind==='art'&&'+1 sáng tạo',c.kind==='clue'&&'+1 manh mối'].filter(Boolean);
  return spend({kind,index:i,title:who.task,text:c.result,gift:c.gift,sound:c.sound,reward:gains.join(' · ')||'Thân hơn với '+who.name});
 }
 function record(track,a,b,vocal,id=clock(),guest=false){
  if(!turnOK(id)||!mixOK({track,a,b,vocal})||!unlocked(track)||!s.sounds.includes(a)||!s.sounds.includes(b)||
    (vocal&&!tracks[track].vocal)||guest&&s.cash<12)return false;
  if(guest)s.cash-=12;
  s.mix={track,a,b,vocal,guest:!!guest};s.art++;s.rep++;
  const gift='Bản thu · '+tracks[track].title;keep(gift);
  return spend({kind:'mix',title:'Thu cùng Lê Duy',text:(guest?'Dacol gõ thêm nhịp. ':'')+
   (s.mix.vocal?'Giọng Duy ra khỏi loa. ':'Beat vô rồi. ')+(s.clues>=2?'Ủa, ai đếm nhịp trong tai nghe bên trái vậy?':'Tín Radio nhắn “Để đó, Chủ nhật anh cho lên sóng!”'),
   gift,sound:a,reward:'+1 sáng tạo · +1 tiếng tăm'});
 }
 function nextWeek(){
  if(mode!=='menu'||s.slot!==14||s.run||s.tapes[0]?.week!==s.week)return false;
  Object.assign(s,{week:s.week+1,slot:0,clues:0,journal:[],mix:null});
  return save();
 }
 // The contract engine owns payouts, lives, retries and input. Bind by reference
 // only after this calendar launched the board, never by a shared quick-play flag.
 let pending=null,live=null;
 function contract(hero,id=clock()){
  if(!turnOK(id)||!index(hero,heroes)||ldAccepted||pending)return false;
  close();
  pending={hero,id,c:null};chosen=hero;
  by('start').click();
  if(mode!=='board'){pending=null;return false}
  return true;
 }
 function settle(result,persist=true){
  if(!s.run)return;
  const e=s.journal[s.slot-1];
  s.run=false;
  if(e?.kind==='mission'){
   if(result==='win'){
    e.text='Kèo xong. Máy ghi âm còn chạy tới tận lúc cả đội kéo cửa cuốn.';
    e.reward='+1 tiếng tăm · +1 manh mối';s.rep++;s.clues++;
    e.gift='Băng hiện trường · '+e.title;keep(e.gift);addSound(e.sound);
   }else{
    e.text=result==='loss'?'Cả đội rút về trụ sở. Để bữa khác gỡ lại.':'Cả đội đã rời hiện trường.';
    delete e.sound;
   }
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
   if(back){back.textContent='VỀ LỊCH';back.onclick=returnHome}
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
  const result=complete.apply(this,arguments);
  if(watch&&ldRewarded){
   if(!r.settled){r.settled=true;settle(LD.completed>n?'win':'loss')}
   if(mode==='end'){
    const b=doc.createElement('button');b.id='lifeBack72';b.type='button';
    b.textContent=s.slot===14?'RADIO 444':'VỀ LỊCH';b.onclick=returnHome;
    by('db0')?.before(b);
   }
  }
  return result;
 };
 function returnHome(){menu();open()}
 G.Q72Life=Object.freeze({read:()=>copy(s),choose,record,nextWeek,contract,open});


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
   a.src.onended=null;
   try{a.src.stop()}catch{}
   a.bus.disconnect();
   master.gain.setTargetAtTime(mute?.0001:G.Q444Score.level(),ctx.currentTime,.1);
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
  const song=tracks[m.track],url=(m.vocal&&song.vocal||song.beat)+'?mix=66';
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
   bus.gain.value=G.Q444Score.level()*.68;
   M.master.gain.setTargetAtTime(.0001,c.currentTime,.03);
   const n=[59,52,57,52,57][m.track],bar=buf.duration/16;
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
 const tile=(code,ico,title,sub,tag='')=>button(code,icon(ico)+'<span><b>'+esc(title)+'</b><small>'+esc(sub)+'</small></span>'+(tag?'<em>'+esc(tag)+'</em>':icon('next')),'l72tile');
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
 function cover(){
  const day=dayIndex(),night=s.slot%2||s.slot===14,show=view==='story'||view==='result';
  const rec=view==='studio'||view==='radio',p=show&&pick?person():null;
  const bg=rec?'xuan-ve':p?(pick.kind==='job'?jobBg[pick.index]:pick.kind==='hero'?roomBg[pick.index]:nightBg[pick.index]):(night?nightBg:weekdayBg)[day];
  const w=view==='radio'?s.tapes[tape]?.week||s.week:s.week,chapter=weekStory(w);
  const sign=rec?(view==='radio'?'ĐÀI TÍN · 04:44':'PHÒNG THU · XUÂN VỀ'):p?p.place:night?'TÔN ĐẢN · 20:44':'TÔN ĐẢN · 07:44';
  const quote=p?p.lines[Math.min(2,bond(pick.kind,pick.index))]:rec?chapter.title:chapter.days[day];
  return '<section class="l72scene" style="--picture:url(assets/'+bg+'.webp)">'+
   '<div class="l72sky"></div><i class="l72glow"></i><div class="l72sign"><i></i>'+esc(sign)+'</div>'+
   (rec?cassette(w,view==='radio'?s.tapes[tape]:edit):'<canvas id="l72actor" aria-hidden="true" width="450" height="340"></canvas>')+
   '<div class="l72caption"><small>'+esc(p?p.name:rec?'BĂNG SỐ '+String(w).padStart(2,'0'):'TUẦN '+w+' · '+chapter.title)+'</small><p>'+esc(quote)+'</p></div></section>';
 }
 function cassette(w,m){
  return '<div class="l72cassette'+(m?.cover?' photo72':'')+'"><div><small>XUÂN VỀ &nbsp; / &nbsp; '+String(w).padStart(2,'0')+'</small><b>'+esc(m?tracks[m.track].title:'Tần số 444')+'</b>'+
   '<i><u></u><u></u></i></div><footer>QUẬN 444 &nbsp; ◆ &nbsp; MẶT A</footer></div>';
 }
 function animateActor(){
  const cv=by('l72actor');if(!cv||!cv.ownerDocument||!G.Q73Rig)return;
  const c=cv.getContext('2d'),still=G.Q4J?.state.reduce||G.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const people=pick?.kind==='hero'&&['story','result'].includes(view)&&pick.index!==s.hero?[s.hero,pick.index]:[s.hero];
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


 function home(){
  const d=dayIndex(),a=(d+2*(s.week-1)+(s.slot%2)*3)%jobs.length,b=(d+s.week-1+(s.slot%2)*4)%locals.length;
  const strip=days.map((name,j)=>'<i class="'+(j===d?'now':j<d?'past':'')+'"><b>'+(j===6?'CN':'T'+(j+2))+'</b>'+
   '<span><u></u><u'+(j===d&&s.slot%2?' class="lit"':'')+'></u></span></i>').join('');
  return title(days[d],s.slot%2?'Buổi tối · Còn 1 lượt':'Buổi sáng · Còn 2 lượt')+
   '<div class="l72days" aria-hidden="true">'+strip+'</div><div class="l72list">'+
    tile('mission','map','Nhận hợp đồng','Chọn đội · 3 kèo','Thám hiểm')+
    tile('job-'+a,'cash',jobs[a].task,jobs[a].place,'+12 xu')+
    tile('local-'+b,'talk','Gặp '+locals[b].name,locals[b].place)+
    tile('crew','crew','Hẹn đồng đội','6 người · 6 câu chuyện')+
    tile('studio','mic','Thu cùng Lê Duy','Xuân Về · '+s.sounds.length+'/6 âm thanh')+'</div>';
 }
 function crew(mission){
  return title(mission?'Ai dẫn đội?':'Hẹn ai bữa nay?',mission?'Vào ải mới tính 1 lượt':'Chọn người để nghe chuyện')+
   '<div class="l72crew">'+heroes.map((h,i)=>button((mission?'lead-':'hero-')+i,
   face(h)+'<span><b>'+esc(h.name)+'</b><small>'+esc(mission?h.place:h.task)+'</small></span>','',mission?'aria-pressed="'+(s.hero===i)+'"':'')).join('')+'</div>'+
   (mission?button('launch','Xem 3 hợp đồng '+icon('next'),'l72primary'):'');
 }
 function story(){
  const who=person(),v=scene(pick.kind,pick.index);
  return title(who.task,'Chọn 1 · Tốn 1 lượt')+
   '<div class="l72talk">'+face(who)+'<div><b>'+esc(who.name)+'</b><p>'+esc(v.text)+'</p></div></div>'+
   v.choices.map((c,j)=>button('decision-'+j,'<span>'+esc(c.label)+'</span><small>'+earned[c.kind]+'</small>'+icon('next'),'l72answer')).join('')+
   (pick.kind==='job'?'<small class="l72note">Tiền công 12 xu vào quỹ phòng thu.</small>':'');
 }
 function result(){
  const e=s.journal.at(-1);
  return title('Lụm rồi!',s.slot===14?'Hết tuần':s.slot%2?'Còn 1 lượt tối nay':'Đã hết ngày')+
   '<div class="l72talk"><p>'+esc(e.text)+'</p></div>'+
   '<div class="l72receipt"><small>THÊM VÀO SỔ</small><b>'+esc(e.gift)+'</b><span>'+icon('mark')+
   esc(sounds[e.sound])+'</span><span>'+esc(e.reward)+'</span></div>'+
   button('home',(s.slot===14?'Mở Radio 444':s.slot%2?'Tới buổi tối':'Sang '+days[dayIndex()])+' '+icon('next'),'l72primary');
 }
 const playButton=()=>button('listen',icon('mark')+' Nghe thử','', 'id="l72play" aria-pressed="false"');
 function studio(){
  const t=tracks[edit.track],withGuest=edit.guest,count=tracks.filter((_,i)=>unlocked(i)).length;
  const fader=(side,name)=>button('flip-'+side,'<small>'+name+'</small><b>'+esc(sounds[edit[side]])+'</b>'+icon('next'),'l72pad',s.sounds.length<2?'disabled':'');
  return title('Phòng thu','Bản cuối lên sóng Chủ nhật')+
   button('track','<span><small>BẢN NỀN · '+(edit.track+1)+' / '+count+'</small><b>'+esc(t.title)+'</b></span>'+(count>1?icon('next'):'<small>Thu để mở bài mới</small>'),'l72track',count>1?'':'disabled')+
   more(fader('a','ÂM A')+fader('b','ÂM B'))+
   more(button('voice',edit.vocal?'Có giọng Duy':'Chỉ beat','',t.vocal?'aria-pressed="'+edit.vocal+'"':'disabled')+
    button('guest',withGuest?'Dacol · Đã mời':'Mời Dacol · 12 xu','',s.cash<12?'disabled':'aria-pressed="'+withGuest+'"'))+
   '<small id="l72status" role="status">'+(s.sounds.length<2?'Làm thêm hoặc gặp dân để lấy âm mới.':unlocked(4)?'Chạm tên bài hoặc âm để đổi.':'Tăng sáng tạo hoặc tiếng tăm để mở bài mới.')+'</small>'+
   more(playButton()+button('record','Thu · 1 lượt','l72primary'));
 }
 function pager(list){
  if(list.length<=4)return '';
  const last=Math.ceil(list.length/4)-1;
  return more(button('prev','‹ Trước','',page===0?'disabled':'')+'<small>'+(page+1)+' / '+(last+1)+'</small>'+
    button('next','Sau ›','',page>=last?'disabled':''));
 }
 function book(){
  const opts={journal:'Nhật ký',items:'Đồ lụm',friends:'Thân tình'};
  const tabs=more(Object.entries(opts).map(([k,label])=>button('tab-'+k,label,'','aria-pressed="'+(tab===k)+'"')).join(''));
  const arr=tab==='journal'?s.journal.map((e,i)=>[days[i>>1]+' · '+(i%2?'Tối':'Sáng')+' / '+e.title,e.text]).reverse():
   tab==='items'?s.items.map(gift=>[gift,'']):Object.keys(rosters).flatMap(k=>rosters[k].map((h,i)=>[h.name+' · '+bond(k,i)+' lần',bond(k,i)?h.lines[Math.min(2,bond(k,i))]:''])).filter(r=>r[1]);
  return title('Sổ tay','Tuần '+s.week+' · '+s.clues+' manh mối')+tabs+
    '<div class="l72entries">'+(arr.slice(page*4,page*4+4).map(([k,v])=>'<div><b>'+esc(k)+'</b><span>'+esc(v)+'</span></div>').join('')||
    '<p>Chưa có gì trong ngăn này. Ghé phố một bữa nghen.</p>')+'</div>'+pager(arr);
 }
 function radio(){
  const m=s.tapes[tape],done=s.slot===14;
  if(!m)return title('Radio 444','Chủ nhật · Sau lượt thứ 14')+
   '<div class="l72talk"><p>Tín đang chờ băng mới. Thu một bản ở Xuân Về hoặc để Tín ghép lại những âm thanh mày lụm trong tuần.</p></div>'+
   '<small class="l72note">Lụm 2 hoặc 4 manh mối để nghe một cái kết khác.</small>'+button('studio','Vào phòng thu','l72primary');
  const t=tracks[m.track];
  return title('Radio 444','Tuần '+m.week+' · '+m.clues+' manh mối')+
    '<div class="l72talk"><p>'+esc(weekStory(m.week).end[m.ending])+'</p></div>'+
    '<div class="l72song"><b>'+esc(t.title)+'</b><span>'+esc(sounds[m.a])+' × '+esc(sounds[m.b])+'</span><small id="l72status" role="status">'+
    (m.live?m.vocal?'Vocal · Lê Duy':'Bản thu · Xuân Về':'Tín Radio phối')+(m.guest?' · Dacol':'')+(m.cover?' · Ảnh Dũng':'')+'</small></div>'+
    more(playButton()+(s.tapes.length>1?button('tape','Đổi băng '+icon('next')):''))+
    (done?button('week','Sang tuần '+(s.week+1)+' '+icon('next'),'l72primary'):button('home','Về lịch','l72primary'));
 }
 function render(focusCode){
  stop();cancelAnimationFrame(sceneFrame);
  const atHome=view==='home'||s.slot===14&&view==='radio';
  const panel=({home,mission:()=>crew(true),crew:()=>crew(false),story,result,studio,book,radio})[view]();
  const header='<header>'+button(atHome?'exit':'home',icon(atHome?'x':'back'),'l72square','aria-label="'+(atHome?'Đóng':'Về lịch')+'"')+
   '<b>'+icon(s.slot%2||s.slot===14?'moon':'sun')+' Sống ở 444</b>'+
   '<small>Quỹ <strong>'+s.cash+' xu</strong></small><small>Sáng tạo <strong>'+s.art+'</strong></small><small>Tiếng tăm <strong>'+s.rep+'</strong></small></header>';
  const footer='<footer>'+button('home',icon('map')+' Lịch','','aria-pressed="'+(view==='home')+'"')+
   button('book',icon('book')+' Sổ tay','','aria-pressed="'+(view==='book')+'"')+
   button('radio',icon('tape')+' Radio 444','','aria-pressed="'+(view==='radio')+'"')+'</footer>';
  const alert=offline?'Máy đang chặn lưu. Tiến độ chỉ giữ tới lúc tải lại.':conflict?'Lịch đã đổi ở tab khác. Kiểm tra lại lượt nha.':'';
  dlg.innerHTML='<div class="l72wrap" data-screen="'+view+'">'+header+cover()+'<section class="l72panel">'+
   (alert?'<small role="alert">'+alert+'</small>':'')+panel+'</section>'+footer+'</div>';
  conflict=false;
  if(dlg.open){
   const target=(focusCode&&dlg.querySelector('[data-life="'+focusCode+'"]'))||dlg.querySelector('.l72panel button:not(:disabled)');
   target?.focus?.({preventScroll:true});
   animateActor();
  }
 }
 function goto(k,focusCode){
  view=k;page=0;entered=performance.now();
  if(k==='home'&&s.slot===14)view='radio';
  if(view==='home'||view==='radio')pick=null;
  if(view==='radio')tape=0;
  if(view==='book')tab='journal';
  if(view==='studio')edit=s.mix?{...s.mix,guest:false}:{track:0,a:s.sounds[0],b:s.sounds.at(-1),vocal:true,guest:false};
  render(focusCode);
 }
 function clear(){stop();cancelAnimationFrame(sceneFrame);clearKeys();cache=null}
 function close(){if(dlg.open){clear();dlg.close()}}
 function open(){
  if(mode!=='menu'||dlg.open||G.Q59Tap?.active||G.Q444StreetHub?.active)return;
  if(!offline){sync();if(!offline){s=unpack(raw);recover()}}
  clearKeys();audioStart();dlg.showModal();goto('home');
 }
 function step(code,id){
  const [cmd,arg]=code.split('-'),i=Number(arg);
  if(cmd==='exit'){close();return}
  if(['home','mission','crew','studio','book','radio'].includes(cmd)){goto(cmd);return}
  if(cmd==='launch'){contract(s.hero,id);return}
  if(cmd==='lead'){s.hero=i;render(code);return}
  if(Object.hasOwn(rosters,cmd)){
   pick={kind:cmd,index:i};goto('story');return;
  }
  if(cmd==='decision'||cmd==='record'){
   const ok=cmd==='decision'?choose(pick.kind,pick.index,i,id):record(edit.track,edit.a,edit.b,edit.vocal,id,edit.guest);
   if(cmd==='record')pick=null;
   goto(ok?'result':'home');return;
  }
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
  if(e.isTrusted&&e.detail&&performance.now()-entered<230&&/^(decision-|record$)/.test(b.dataset.life))return;
  step(b.dataset.life,clock());
 });
 dlg.addEventListener('close',()=>{if(!dlg.open){clear();dlg.innerHTML=''}});
 opener.onclick=open;opener.hidden=false;
})();

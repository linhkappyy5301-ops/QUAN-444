// QUẬN 444 · Radio 444 · Một dòng nhạc xuyên suốt từ đảo vào trận.
(()=>{
 'use strict';
 const G=globalThis, qm=G.Q4Music;
 if(!qm)return;
 const songs={
  save:['SAVE MY SOUL!',152,'e0Ce6s5Ja8M'],
  tron:['TRỐN KHỎI…',170],
  ran:['RẮN ĐEN FREESTYLE ft. Dacol',131],
  sao:['SAO BĂNG XÉ TRỜI!',130],
  vndna:['VNDNA ft. Akira',164,'ogVAxPNhKHE'],
  tet:['TẾT ĐẾN RỒI! ft. BIG GRIMM',133,'U-ER9RV3aDk'],
  xac:['XÁC THIÊN THẦN',170,'1-m3QYfOj0U'],
  cui:['CÚI XUỐNG!',158,'fByHGWEzV4A'],
  than:['THẦN CHẾT KHÔNG CÓ MIỆNG!',164,'lok-42r0Acw']
 };
 const chapters={vndna:'vndna',taivisao:'xac',randen:'ran',tet:'tet',saobang:'sao',
    savemysoul:'save',xacthienthan:'xac',cuixuong:'cui',thanchet:'than'};
 // Count song starts separately from individual sections. The saved order
 // and the unplayed set survive short sessions, including reloads mid-fade.
 const rotation=['save','than','tron','xac','vndna','cui','tet','sao','ran'];
 const old=qm._M.rot?.catalog;
 const valid=k=>rotation.includes(k);
 const perm=a=>Array.isArray(a)&&a.length===rotation.length&&rotation.every(k=>a.includes(k));
 const rand=n=>{
  if(!n||!G.crypto?.getRandomValues)return 0;
  return G.crypto.getRandomValues(new Uint32Array(1))[0]%n;
 };
 let order=perm(old?.order)?old.order.slice():rotation.slice();
 if(!perm(old?.order)){
  const i=rand(order.length);if(rand(2))order.reverse();
  order.push(...order.splice(0,i));
 }
 const dict=()=>Object.create(null),counts=dict(),beats=dict(),parts=dict(),verses=dict();
 const number=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 for(const k of rotation){
  counts[k]=number(old?.counts?.[k]);
  beats[k]=old?.beats?.[k]==='alt'?'alt':old?.beats?.[k]==='bed'?'bed':'';
  parts[k]=['a','b','hook'].filter(t=>old?.parts?.[k]?.includes?.(t));
  verses[k]=['a','b'].includes(old?.verses?.[k])?old.verses[k]:'';
 }
 let bag=new Set(Array.isArray(old?.bag)?old.bag.filter(valid):order);
 const song=id=>(id||'').split('-')[0];
 const section=id=>(id||'').split('-')[1];
 const useVoice=id=>/-(a|b|hook)$/.test(id);
 const mixGain=id=>id==='xac-bed'?.84:useVoice(id)?.50:.60;
 const title=id=>songs[song(id)]?.[0]||'';
 const featured=scene=>scene==='story'?'xac':scene==='duel'?'vndna':
  scene.startsWith('bai_')?chapters[scene.slice(4)]:null;
 const parts803=new Set(["save-alt","save-hook","save-a","tron-alt","tron-hook","tron-a","ran-alt","ran-hook","ran-a","sao-alt","sao-hook","vndna-alt","vndna-hook","vndna-a","xac-alt","xac-hook","xac-a","xac-b","than-alt","than-hook","than-a","than-b","cui-alt","cui-hook","cui-a","cui-b","tet-bed","tet-alt","tet-hook","tet-a","tet-b"]);
 // Radio edit: opening beat, first verse, first hook, then the next song.
 // Xác Thiên Thần: the soft opening, then the beat. No verse, no hook.
 const path=id=>id==='xac-bed'?'nhac/803/xac-intro.mp3':song(id)==='tron'?('nhac/803/tron-'+(id==='tron-hook'?'hook':useVoice(id)?'a':'alt')+'.mp3'):
  'nhac/'+(parts803.has(id)?'803/':'783/')+id+'.mp3';
 let last='',radio=false,relay=false,tune='',pick='',pickFor='',previousSkip='',featureSeen='';
 const activeRadio=()=>({active:radio,title:radio?title(last||tune):'',tuning:!!(radio&&tune&&tune!==last)});
 function notifyRadio(){
  if(G.document?.dispatchEvent&&typeof Event==='function')document.dispatchEvent(new Event('q444radio'));
 }
 function nowPlaying(id){
  const b=document.getElementById('mute');
  if(b)b.title='♪ '+title(id)+' · QUÁI! lêDUY';
  if(typeof G.Q444SongTitle==='function')G.Q444SongTitle(title(id),radio);
 }
 function heard(id){
  const k=song(id),part=section(id);
  if(!valid(k))return;
  if(useVoice(id)){
   if(part!=='hook')verses[k]=part;
   if(parts[k].length>=3)parts[k]=[];
   if(!parts[k].includes(part))parts[k].push(part);
  }else beats[k]=part;
  if(k!==last){
   if(!bag.size)bag=new Set(order);
   bag.delete(k);counts[k]++;
   order.splice(order.indexOf(k),1);order.push(k);
   last=k;pick=pickFor='';
   if(tune===k){tune='';relay=false}
   previousSkip='';
   nowPlaying(id);notifyRadio();
  }
  qm.saveRotation?.({order,verses,beats,counts,bag:[...bag],parts});
 }
 const ok=id=>!(missed.get(id)>Date.now());
 const lead=k=>{
  if(k==='tron')return 'tron-alt';
  if(k==='xac')return ok('xac-bed')?'xac-bed':'xac-alt';
  const alt=beats[k]==='bed';
  const id=k+(alt?'-alt':'-bed');
  return ok(id)?id:k+(alt?'-bed':'-alt');
 };
 const usable=k=>ok(lead(k));
 const prefer={
  rain:['save','xac','tron'],storm:['than','sao','ran'],fog:['xac','than','cui'],dawn:['tet','save','vndna'],
  tide:['tron','vndna','cui'],wind:['sao','xac','save'],heat:['ran','than','cui'],
  b3:['ran','than','cui'],market:['tet','cui','vndna'],port:['sao','tron','save'],street:['vndna','tron','ran'],
  combat:['ran','cui','tron'],boss:['than','vndna','sao'],critical:['save','cui','than'],meteor:['sao'],clear:['tet','xac','save']
 };
 const context=scene=>G.Q444MusicScene?.(scene)||{place:scene,weather:'clear',action:'calm'};
 function chooseSong(current,env,station=radio){
  // Avoid the last opener when a reload lands on a round boundary.
  if(!current&&!bag.size&&counts[order.at(-1)])current=order.at(-1);
  const available=order.filter(k=>k!==current&&usable(k));
  if(station){
   // Draw once for each handoff, even when choose() polls a pending fetch.
   let pool=available.filter(k=>k!==previousSkip);
   if(!pool.length)pool=available;
   const min=Math.min(...pool.map(k=>counts[k]));
   const least=pool.filter(k=>counts[k]===min);
   return least[rand(least.length)]||current||order[0];
  }
  let pool=available.filter(k=>bag.has(k));
  if(!pool.length)pool=available;
  // FIFO at the title screen. On location the oldest unheard suitable
  // candidate wins, with absolute priority for completing this round.
  if(env.place==='menu'||env.place==='hq')return pool[0]||current||order[0];
  const rank=k=>(env.weather!=='clear'&&prefer[env.weather]?.includes(k)?3:0)+
    (prefer[env.place]?.includes(k)?3:0)+(prefer[env.action]?.includes(k)?(env.action==='meteor'?12:4):0);
  return pool.reduce((a,b)=>!a||rank(b)>rank(a)?b:a,'')||current||order[0];
 }
 function next(current,env){
  if(!pick||pickFor!==current||!usable(pick)){
   pick=chooseSong(current,env);pickFor=current;
  }
  return lead(pick);
 }
 function radioStart(){
  if(!volume||typeof mute!=='undefined'&&mute)return '';
  radio=true;relay=false;previousSkip=tune||'';
  const current=last||song(live?.id||qm._M.curId);
  tune=chooseSong(current,{});
  pick=pickFor='';request='';ending=0;
  notifyRadio();qm.refresh?.(true);return title(tune||last);
 }
 // The street receiver requests one least-played song, then goes back
 // to following the weather and the fight. Never displace a story chapter.
 function radioOnce(){
  if(radio||relay||!volume||typeof mute!=='undefined'&&mute||featured(qm.sceneOf?.()||''))return;
  const current=last||song(live?.id||qm._M.curId);
  const choice=chooseSong(current,{},true);
  if(!choice||choice===current)return;
  relay=true;tune=choice;pick=pickFor=request='';
  qm.refresh?.(true);
 }
 if(typeof ldBuyLocation==='function'){
  const visit=ldBuyLocation;
  ldBuyLocation=function(place){
   const result=visit.apply(this,arguments);
   if(result&&place?.id==='radio')radioOnce();
   return result;
  };
 }
 if(typeof ldFireEvent==='function'){
  const signal=ldFireEvent;
  ldFireEvent=function(){
   const news=ldEvent,resultWasPending=news?.type==='radio'&&!news.done;
   const result=signal.apply(this,arguments);
   if(resultWasPending&&news.done)radioOnce();
   return result;
  };
 }
 function radioStop(){
  if(!radio)return;
  // Fade the tuned station out, then let the next normal track take over.
  const M=qm._M;
  stop(.38);
  if(M.hadMedia){
   clearTimeout(M.mediaTimer);M.mediaTimer=null;M.mediaRequest=null;
   M.hadMedia=false;
  }
  M.curId=M.context=null;
  qm.refresh?.(true);
 }
 function select({scene,current}){
  if((radio||relay)&&tune&&usable(tune))return lead(tune);
  const fixed=!radio&&featured(scene);
  if(fixed&&usable(fixed)&&(scene.startsWith('bai_')||featureSeen!==scene))return lead(fixed);
  return current&&valid(song(current))?current:next('',context(scene));
 }
 // Pausing and choosing a route should not cut a phrase or change the mission song.
 const modal=new Set(['route786','case77','entry69','pause','perk','demTalk','demEnd','demReceipt','encounter5','archive5','rival','shop','dying','archive','help','dialog']);
 const modeNow=()=>typeof mode==='string'?mode:'';
 const hold=()=>!radio&&modal.has(modeNow())&&(typeof ldAccepted==='undefined'||ldAccepted||modeNow()==='pause');
 const urgent=a=>['boss','critical','meteor'].includes(a);
 function vocal(k,env){
  if(k==='xac')return '';
  if(k==='tron')return ok('tron-a')?'tron-a':'';
  const ab=verses[k]==='a'?['b','a']:['a','b'];
  const all=urgent(env.action)||env.action==='clear'?['hook',...ab]:[ab[0],'hook',ab[1]];
  const ready=all.filter(t=>ok(k+'-'+t));
  const t=ready.find(t=>!parts[k].includes(t))||ready[0];
  return t?k+'-'+t:'';
 }
 function cue(scene){
  const M=qm._M,current=live?.id||(M.hadMedia?M.curId:null);
  if(hold()&&(current||desired))return current||desired;
  if(['duel5','duelEnd5'].includes(modeNow()))scene='duel';
  if(scene!==featureSeen)featureSeen='';
  if(relay&&(featured(scene)||!usable(tune))){relay=false;tune=''}
  if(radio&&tune&&!usable(tune)){tune=chooseSong(song(current),{});notifyRadio()}
  const initial=select({scene,current}),k=song(initial);
  if(!current||song(current)!==k)return initial;
  const pinned=!radio&&scene.startsWith('bai_')&&featured(scene)===k;
  if(!radio&&featured(scene)===k)featureSeen=scene;
  const env=radio?{action:'calm',place:'hq',weather:'clear'}:context(scene);
  const bars=live?(live.c.currentTime-live.at)/live.bar:(Date.now()-M.mediaSince)*songs[k][1]/240000;
  // Keep a beat-only lead-in. In combat bring the vocal forward at the
  // next four-bar boundary, then finish the phrase before changing tracks.
  const voice=useVoice(current);
  const dataSaver=G.navigator?.connection?.saveData&&!radio;
  const length=voice||k==='xac'?16:dataSaver?32:urgent(env.action)?4:env.action==='combat'||radio?8:env.action==='clear'?12:16;
  if(bars<(k==='tron'&&!voice?8:length)-1.6)return current;
  if(current==='tron-a'&&ok('tron-hook'))return 'tron-hook';
  if(current==='xac-bed'&&ok('xac-alt'))return 'xac-alt';
  if(!voice){
   const phrase=vocal(k,env);
   if(phrase)return phrase;
  }
  return pinned?lead(k):next(k,env);
 }
 const cache=new Map(),loading=new Map(),missed=new Map(),voices=new Set();
 let desired='',live=null,pending='',seq=0,request='',since=0,settled=0,ending=0;
 let volume=60;
 const key='q444-music-level';
 try{const n=localStorage.getItem(key);if(n!==null&&Number.isFinite(+n))volume=Math.min(100,Math.max(0,+n))}catch{}
 const volumeInput=document.getElementById('scoreVolume63');
 const label=document.getElementById('scoreValue63');
 function volumeUI(){
  if(volumeInput)volumeInput.value=String(volume);
  if(label)label.textContent=volume+'%';
 }
 function setVolume(value){
  if(!Number.isFinite(+value))return;
  volume=Math.min(100,Math.max(0,+value));volumeUI();
  try{localStorage.setItem(key,volume)}catch{}
  if(qm._M.ctx||qm._M.hadMedia)qm.refresh(true);
 }
 if(volumeInput){
  volumeUI();
  volumeInput.oninput=()=>{
   setVolume(volumeInput.value);
   if(volume&&!qm._M.ctx&&typeof audioStart==='function')audioStart();
  };
 }
 function level(){
  const t=qm._M.ctx?.currentTime||0;
  return .58*volume/100*(hold()?.55:(t<ending||modeNow()==='end')?.65:1);
 }
 // Cache the three last decoded passages; stale fetches may fill this cache but never take over playback.
 async function load(c,id){
  if(cache.has(id)){const b=cache.get(id);cache.delete(id);cache.set(id,b);return b}
  if(loading.has(id))return loading.get(id);
  const job=(async()=>{
   const response=await fetch(path(id)+'?mix=783',{cache:'force-cache'});
   if(!response.ok)throw new Error('audio '+response.status);
   const bytes=await response.arrayBuffer();
   const decoded=await new Promise((ok,no)=>c.decodeAudioData(bytes,ok,no));
   if(!decoded.duration)throw new Error('Empty audio');
   cache.set(id,decoded);
   while(cache.size>3)cache.delete(cache.keys().next().value);
   return decoded;
  })();
  loading.set(id,job);
  try{return await job}finally{loading.delete(id)}
 }
 function stop(fade=.15){
  ++seq;desired=pending=request='';last=pick=pickFor=featureSeen=previousSkip=tune='';
  relay=false;
  if(radio){radio=false;notifyRadio()}
  G.Q444SongTitle?.('');since=settled=ending=0;
  for(const v of voices){
   const now=v.c.currentTime,a=v.out.gain;
   if(a.cancelAndHoldAtTime)a.cancelAndHoldAtTime(now);
   else{const current=now<=v.at?0:a.value;a.cancelScheduledValues(now);a.setValueAtTime(current,now)}
   a.linearRampToValueAtTime(0,now+fade);v.node.stop(now+fade+.03);
  }
  voices.clear();live=null;
 }
 function finish(){
  ending=(qm._M.ctx?.currentTime||0)+3.6;
  request=pending='';desired=live?.id||'';seq++;
 }
 function ramp(gain,start,duration,base,enter,cross,aligned){
  for(let i=0;i<=32;i++){
   const f=enter?i/32:1-i/32;
   const t=cross?Math.max(0,(f-.22)/.78):f;
   // Complementary gains prevent a bump when the instrumental is shared.
   const x=base*(aligned?t*t*(3-2*t):Math.sin(t*Math.PI*.5));
   if(!i)gain.setValueAtTime(x,start);else gain.linearRampToValueAtTime(x,start+duration*i/32);
  }
 }
 function schedule(c,master,id,buf){
  const now=c.currentTime,old=live,bar=buf.duration/16;
  const cross=!!old&&song(old.id)!==song(id);
  const aligned=old&&!cross&&(old.id.endsWith('-bed')||old.id==='tron-alt')&&id.endsWith('-a');
  const elapsed=old?(now+.03-old.at)/old.bar:0;
  const count=tune?Math.ceil(elapsed):Math.ceil(elapsed/4)*4;
  const at=old?old.at+count*old.bar:now+.03;
  const fade=old?old.bar*(tune?1:cross?2:1):1.6;
  const node=c.createBufferSource(),out=c.createGain();
  node.buffer=buf;node.loop=true;node.connect(out);
  // Smooth the attack of a different tempo as if it were coming round a corner.
  let filter;
  if(c.createBiquadFilter){
   filter=c.createBiquadFilter();filter.type='lowpass';filter.Q.value=.45;
   filter.frequency.setValueAtTime(aligned?12700:cross?1050:3300,at);
   filter.frequency.exponentialRampToValueAtTime(12700,at+fade);
   out.connect(filter);filter.connect(master);
  }else out.connect(master);
  const gain=mixGain(id);
  const v={id,node,c,out,filter,at,bar,gain};
  node.onended=()=>{voices.delete(v);node.disconnect();out.disconnect();filter?.disconnect()};
  ramp(out.gain,at,fade,gain,true,cross,aligned);
  node.start(at);
  if(old){
   ramp(old.out.gain,at,fade,old.gain,false,cross,aligned);
   if(cross&&old.filter){
    const f=old.filter.frequency;f.setValueAtTime(12700,at);
    f.exponentialRampToValueAtTime(820,at+fade*.84);
   }
   old.node.stop(at+fade+.035);
  }
  voices.add(v);live=v;settled=at+fade;
  // A crossfade may be scheduled several seconds ahead. Closing the game
  // before that bar should leave the unheard song at the front of the queue.
  if(old)v.queued=true;else heard(id);
 }
 function choose(scene,now){
  const id=cue(scene);
  if(!live)return id;
  if(hold()||now<ending){request='';return live.id}
  if(id!==request){request=id;since=now}
  if(id===live.id||now<settled)return live.id;
  const different=song(id)!==song(live.id);
  const delay=tune?0:different&&featured(scene)?2.4:.18;
  const minimum=tune?0:different?6:0;
  if(now-since<delay||now-live.at<minimum)return live.id;
  return id;
 }
 // Ease the colour into place immediately, even in a short room that
 // finishes before the next bar. Use one filter per voice and keep SFX dry.
 function colour(scene,c){
  if(!live?.filter||live.queued||c.currentTime<settled||hold())return;
  const {weather,place,action}=radio?{}:context(scene);
  const cutoff={rain:9200,storm:7000,fog:5300,dawn:13800,wind:10800,tide:8200,heat:11400}[weather]||12700;
  const tint={b3:.52,market:1.12,port:.94,hq:.88}[place]||1;
  const intensity=action==='combat'?1.23:urgent(action)?1.6:action==='clear'?.8:1;
  const freq=Math.max(3900,Math.min(15600,cutoff*tint*intensity));
  if(live.colour!==freq){
   live.filter.frequency.setTargetAtTime?.(freq,c.currentTime,.65);
   live.colour=freq;
  }
 }
 function update(scene,c,master){
  if(c?.state!=='running'||!master||!c.createBufferSource||!c.decodeAudioData||typeof fetch!=='function')return '';
  if(live?.queued&&c.currentTime>=live.at){live.queued=false;heard(live.id)}
  colour(scene,c);
  const id=choose(scene,c.currentTime);
  if(id!==desired){desired=id;seq++;pending=''}
  if((missed.get(id)||0)>Date.now())return live?.id||'';
  if(live?.id!==id&&pending!==id){
   const serial=seq;pending=id;
   load(c,id).then(buf=>{
    if(serial!==seq)return;
    pending='';
    if(c.state!=='running'||(live&&choose(qm.sceneOf?qm.sceneOf():scene,c.currentTime)!==id))return;
    schedule(c,master,id,buf);
   }).catch(()=>{
    if(serial!==seq)return;
    pending='';missed.set(id,Date.now()+30000);
    if(!live)qm._M.curId=qm._M.context=null;
   });
  }
  return live?.id||id;
 }
 for(const [id,info] of Object.entries(songs))for(const part of ['bed','alt','hook','a','b']){
  const k=id+'-'+part;
  qm.TRACKS[k]={name:info[0],bpm:info[1],genre:'QUÁI! lêDUY',official:true,file:path(k)};
 }
 // Pause uses the existing eyebrow so the active HUD stays clear.
 if(typeof pause==='function'){
  const original=pause;
  pause=function(){
   const out=original.apply(this,arguments);
   const tag=document.querySelector('#dialog .dialogtag');
   const playing=live?.id||qm._M.curId;
   const item=songs[playing?.split('-')[0]];
   if(mode==='pause'&&tag&&item&&typeof tag.replaceChildren==='function'){
    const a=document.createElement('a');a.textContent='♪ '+item[0]+(useVoice(playing)?' · Vocal':'')+' ›';
    a.href=item[2]?'https://www.youtube.com/watch?v='+item[2]:'https://www.youtube.com/@QUAILEDUY';a.target='_blank';a.rel='noopener noreferrer';
    a.style.cssText='color:inherit;display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:none';
    a.title='Nghe bản phát hành của QUÁI! lêDUY trên YouTube';
    tag.replaceChildren(a);
   }
   return out;
  };
 }
 const toggle=document.getElementById('mute');
 if(toggle&&typeof toggleMute==='function')toggle.onclick=()=>toggleMute();
 G.Q444Score={radioOnce,radioStart,radioStop,radioState:activeRadio,update,stop,finish,hold,level,mixGain,setVolume,select,cue,path,title,chapters,songs,heard,state:()=>({desired,now:live?.id||'',heard:last,counts:{...counts},pending,buffers:cache.size,voices:voices.size,volume})};
})();

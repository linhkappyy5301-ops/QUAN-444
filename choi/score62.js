// QUẬN 444 · 8.0.2 · Một dòng nhạc xuyên suốt từ đảo vào trận.
(()=>{
 'use strict';
 const G=globalThis, qm=G.Q4Music;
 if(!qm)return;
 const songs={
  save:['SAVE MY SOUL!',152,'e0Ce6s5Ja8M'],
  tron:['TRỐN KHỎI QUẬN 4',170],
  ran:['RẮN ĐEN FREESTYLE ft. Dacol',131],
  sao:['SAO BĂNG XÉ TRỜI!',130],
  vndna:['VNDNA ft. Akira',164],
  tet:['TẾT ĐẾN RỒI! · Beat',133,'U-ER9RV3aDk'],
  xac:['XÁC THIÊN THẦN',170,'1-m3QYfOj0U'],
  cui:['CÚI XUỐNG!',158,'fByHGWEzV4A'],
  than:['THẦN CHẾT KHÔNG CÓ MIỆNG!',164,'lok-42r0Acw']
 };
 const chapters={vndna:'vndna',taivisao:'xac',randen:'ran',tet:'tet',saobang:'sao',
    savemysoul:'save',xacthienthan:'xac',cuixuong:'cui',thanchet:'than'};
 // Neighbouring tempos form a ring. Vary the starting point and direction
 // independently of combat RNG, then play the least recently heard song.
 const rotation=['save','than','tron','xac','vndna','cui','tet','sao','ran'];
 const old=qm._M.rot?.catalog;
 let order=rotation.slice();
 if(Array.isArray(old?.order)&&old.order.length===order.length&&order.every(k=>old.order.includes(k))){
  order=old.order.slice();
 }else if(G.crypto?.getRandomValues){
  const [start,reverse]=G.crypto.getRandomValues(new Uint32Array(2));
  if(reverse&1)order.reverse();
  order.push(...order.splice(0,start%order.length));
 }
 const verses={};
 for(const k of rotation)if(['a','b'].includes(old?.verses?.[k]))verses[k]=old.verses[k];
 const song=id=>id.split('-')[0];
 const intro=k=>k==='tet'?'tet-high':k+'-bed';
 const path=id=>(id.startsWith('tet-')?'nhac/444/':'nhac/783/')+id+'.mp3';
 const useVoice=id=>/-[ab]$/.test(id);
 const mixGain=id=>useVoice(id)?.50:.60;
 const title=id=>songs[id.split('-')[0]][0];
 const featured=scene=>scene==='story'?'xac':scene==='duel'?'vndna':
  scene.startsWith('bai_')?chapters[scene.slice(4)]:null;
 // Only commit actual starts, never lookups, abandoned requests or previews.
 function heard(id){
  const k=song(id);
  if(!rotation.includes(k))return;
  if(useVoice(id))verses[k]=id.slice(-1);
  order.splice(order.indexOf(k),1);order.push(k);
  qm.saveRotation?.({order,verses});
 }
 function next(current){
  const k=order.find(k=>k!==current&&!(missed.get(intro(k))>Date.now()));
  return k?intro(k):intro(current||order[0]);
 }
 function select({scene,current}){
  const fixed=featured(scene);
  if(fixed)return intro(fixed);
  return current&&rotation.includes(song(current))?current:next();
 }
 // Keep one musical timeline when looking at the case file, pausing or talking.
 const modal=new Set(['route786','case77','entry69','pause','perk','demTalk','demEnd','demReceipt','encounter5','archive5','rival','shop','dying','archive','help','dialog']);
 const modeNow=()=>typeof mode==='string'?mode:'';
 const hold=()=>modal.has(modeNow())&&(typeof ldAccepted==='undefined'||ldAccepted||modeNow()==='pause');
 function cue(scene){
  const M=qm._M,current=live?.id||(M.hadMedia?M.curId:null);
  if(hold()&&(current||desired))return current||desired;
  if(['duel5','duelEnd5'].includes(modeNow()))scene='duel';
  const initial=select({scene,current}),k=song(initial);
  if(!current||song(current)!==k)return initial;
  const fixed=featured(scene);
  if(fixed&&k==='tet')return initial;
  // Request the next section two bars early. Web Audio starts it on the
  // sixteen-bar boundary. The media fallback waits for its own fade.
  const bars=live?(live.c.currentTime-live.at)/live.bar:(Date.now()-M.mediaSince)*songs[k][1]/240000;
  if(bars<14)return current;
  // A full beat and one quieter verse per visit. On Save-Data connections
  // let the beat run twice without downloading more. Tết has no verse.
  if(!fixed&&!useVoice(current)&&G.navigator?.connection?.saveData&&bars<30)return current;
  if(k==='tet'||useVoice(current))return fixed?intro(k):next(k);
  const verse=k+(k!=='cui'&&verses[k]==='a'?'-b':'-a');
  return !fixed&&missed.get(verse)>Date.now()?next(k):verse;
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
  ++seq;desired=pending=request='';since=settled=ending=0;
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
  const aligned=old&&!cross&&!old.id.endsWith("-b")&&!id.endsWith("-b");
  const elapsed=old?(now+.03-old.at)/old.bar:0;
  const count=elapsed>=14?Math.ceil(elapsed/4)*4:Math.ceil(elapsed);
  const at=old?old.at+count*old.bar:now+.03;
  const fade=old?old.bar*(cross?4:3):2.2;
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
  const offset=aligned?(count+old.offset)%16:0;
  const v={id,node,c,out,filter,at,bar,offset,gain};
  node.onended=()=>{voices.delete(v);node.disconnect();out.disconnect();filter?.disconnect()};
  ramp(out.gain,at,fade,gain,true,cross,aligned);
  node.start(at,bar*offset);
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
  const b=document.getElementById('mute');
  if(b)b.title='♪ '+title(id)+' · QUÁI! lêDUY';
 }
 function choose(scene,now){
  const id=cue(scene);
  if(!live)return id;
  if(hold()||now<ending){request='';return live.id}
  if(id!==request){request=id;since=now}
  if(id===live.id||now<settled)return live.id;
  const different=song(id)!==song(live.id);
  const delay=different&&featured(scene)?2.4:.18;
  const minimum=different?6:0;
  if(now-since<delay||now-live.at<minimum)return live.id;
  return id;
 }
 function update(scene,c,master){
  if(c?.state!=='running'||!master||!c.createBufferSource||!c.decodeAudioData||typeof fetch!=='function')return '';
  if(live?.queued&&c.currentTime>=live.at){live.queued=false;heard(live.id)}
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
 for(const [id,info] of Object.entries(songs))for(const part of (id==='tet'?['high']:id==='cui'?['bed','a']:['bed','a','b'])){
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
    const a=document.createElement('a');a.textContent='♪ '+item[0]+(useVoice(playing)?' · Vocal':'')+' ↗';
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
 G.Q444Score={update,stop,finish,hold,level,mixGain,setVolume,select,cue,path,title,chapters,songs,heard,state:()=>({desired,now:live?.id||'',pending,buffers:cache.size,voices:voices.size,volume})};
})();

// QUẬN 444 • QUÁI! lêDUY. 6.3 • Instrumental edits of the artist's supplied recordings.
// Each cue starts on a downbeat. The next cue enters on the next downbeat.
(()=>{
 'use strict';
 const G=globalThis, qm=G.Q4Music;
 if(!qm)return;
 const songs={
  save:['SAVE MY SOUL! · Beat',152,'e0Ce6s5Ja8M'],
  tet:['TẾT ĐẾN RỒI! · Beat',133,'U-ER9RV3aDk'],
  xac:['XÁC THIÊN THẦN',170,'1-m3QYfOj0U'],
  cui:['CÚI XUỐNG!',158,'fByHGWEzV4A'],
  than:['THẦN CHẾT KHÔNG CÓ MIỆNG!',164,'lok-42r0Acw']
 };
 const chapters={vndna:'cui',taivisao:'xac',randen:'than',tet:'tet',saobang:'save',
    savemysoul:'save',xacthienthan:'xac',cuixuong:'cui',thanchet:'than'};
 const districts=['cui','tet','cui','xac'];
 const vocal=new Set(['cui-low','cui-high','xac-low','xac-high','than-low','than-peak']);
 const path=(id,withVocals=false)=>'nhac/444/'+id.replace(/:v$/,'')+(withVocals||id.endsWith(':v')?'-vocal':'')+'.mp3';
 const useVoice=id=>{const k=id.replace(/:v$/,'');return id.endsWith(':v')||vocal.has(k)&&!k.endsWith('-low')};
 const clean=id=>id.replace(/:v$/,'');
 const mixPath=id=>path(id,useVoice(id));
 const title=id=>songs[id.split('-')[0]][0];
 function select({scene,hub,zone,theme,battle,awake}){
  if(Number.isInteger(hub))return (districts[hub]||'save')+'-low';
  if(scene==='menu'||scene==='hq')return 'save-low';
  if(scene==='duel')return 'tet-high';
  if(scene==='story')return 'xac-low';
  const named=scene.startsWith('bai_')?chapters[scene.slice(4)]:null;
  if(awake||scene==='boss')return (named||'than')+'-peak';
  const local=({hem:'save',xe:'cui',san:'save',kenh:'xac',cho:'tet',bat:'tet',kho:'cui',
   ray:'xac',cont:'cui',lanh:'xac',ong:'than',bom:'than',loc:'than',xa:'than'})[theme];
  const song=named||local||['save','than','tet','xac'][zone]||'save';
  return song+(battle||scene==='combat'?'-high':'-low');
 }
 // Keep one musical timeline when looking at the case file, pausing or talking.
 const modal=new Set(['pause','perk','demTalk','demEnd','demReceipt','encounter5','archive5','rival','shop','dying','archive','help','dialog']);
 const modeNow=()=>typeof mode==='string'?mode:'';
 const hold=()=>modal.has(modeNow())&&(typeof ldAccepted==='undefined'||ldAccepted||modeNow()==='pause');
 let area=null;
 let audiblePlace=null;
 // Vocals come in on a stable quiet stretch, then give the street back its
 // instrumental. State follows the location, not every enemy activation.
 function colorCue(id,place){
  const now=qm._M.ctx?.currentTime||0;
  if(!audiblePlace||audiblePlace.place!==place)
   audiblePlace={place,since:now};
  if(!vocal.has(id)||!id.endsWith('-low'))return id;
  const age=now-audiblePlace.since;
  return age>=8&&(age-8)%67<22?id+':v':id;
 }
 function cue(scene){
  let zone,theme,hub,awake=false;
  const h=G.Q444StreetHub;
  if(h?.active){hub=h.position.zone;area=null}
  else if(hold()&&(live||desired))return live?.id||desired;
  else if(['duel5','duelEnd5'].includes(modeNow()))return 'tet-high';
  try{
   zone=Q4.zone;theme=Q4.spec?.theme;awake=!!(boss?.awake&&!boss.dead);
   if(modeNow()==='play'&&typeof ldContract!=='undefined'&&ldContract){
    // Adjacent rooms of one district share its opening theme.
    if(!area||area.contract!==ldContract||area.zone!==zone)area={contract:ldContract,zone,theme};
    theme=area.theme;
   }
  }catch{}
  const id=select({scene,hub,zone,theme,battle:qm._M.inCombat,awake});
  return colorCue(id,Number.isInteger(hub)?'hub'+hub:modeNow()==='play'?'mission'+(area?.contract?.id||'')+zone:scene);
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
   const response=await fetch(mixPath(id)+'?mix=66',{cache:'force-cache'});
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
  ++seq;desired=pending=request='';since=settled=ending=0;area=null;audiblePlace=null;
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
 const song=id=>id.split('-')[0];
 function ramp(gain,start,duration,base,enter,cross){
  // Equal-power for related stems. Different tempi get a dip in the middle.
  for(let i=0;i<=32;i++){
   const f=i/32,angle=(enter?f:1-f)*Math.PI*.5;
   const x=base*Math.sin(angle)*(1-(cross?.33:.055)*Math.sin(Math.PI*f)**2);
   if(!i)gain.setValueAtTime(x,start);else gain.linearRampToValueAtTime(x,start+duration*f);
  }
 }
 function schedule(c,master,id,buf){
  const now=c.currentTime,old=live,bar=buf.duration/16;
  const cross=!!old&&song(old.id)!==song(id);
  const count=old?Math.ceil((now+.03-old.at)/old.bar):0;
  const at=old?old.at+count*old.bar:now+.03;
  const fade=old?(cross?Math.max(3.4,2*old.bar):old.bar*2):1.65;
  const node=c.createBufferSource(),out=c.createGain();
  node.buffer=buf;node.loop=true;node.connect(out);
  // Smooth the attack of a different tempo as if it were coming round a corner.
  let filter;
  if(c.createBiquadFilter){
   filter=c.createBiquadFilter();filter.type='lowpass';filter.Q.value=.45;
   filter.frequency.setValueAtTime(cross?1050:3300,at);
   filter.frequency.exponentialRampToValueAtTime(clean(id).endsWith('-low')?8700:12700,at+fade);
   out.connect(filter);filter.connect(master);
  }else out.connect(master);
  const part=clean(id);
  const gain=part.endsWith('-low')?(useVoice(id)?.56:.606):part.endsWith('-high')?.60:.635;
  const offset=old&&!cross?((count+old.offset)%4):0;
  const v={id,node,c,out,filter,at,bar,offset,gain};
  node.onended=()=>{voices.delete(v);node.disconnect();out.disconnect();filter?.disconnect()};
  ramp(out.gain,at,fade,gain,true,cross);
  node.start(at,bar*offset);
  if(old){
   ramp(old.out.gain,at,fade,old.gain,false,cross);
   if(cross&&old.filter){
    const f=old.filter.frequency;f.setValueAtTime(clean(old.id).endsWith('-low')?8700:12700,at);
    f.exponentialRampToValueAtTime(820,at+fade*.84);
   }
   old.node.stop(at+fade+.035);
  }
  voices.add(v);live=v;settled=at+fade;
  const b=document.getElementById('mute');
  if(b)b.title='♪ '+title(id)+' · QUÁI! lêDUY';
 }
 function choose(scene,now){
  const id=cue(scene);
  if(!live)return id;
  if(hold()||now<ending){request='';return live.id}
  if(id!==request){request=id;since=now}
  if(id===live.id||now<settled)return live.id;
  const peak=clean(id).endsWith('-peak'),different=song(id)!==song(live.id);
  const delay=peak?1.7:different?1.85:id.endsWith('-high')?2.8:2.3;
  const minimum=peak?0:different?4.5:8;
  if(now-since<delay||now-live.at<minimum)return live.id;
  return id;
 }
 function update(scene,c,master){
  if(c?.state!=='running'||!master||!c.createBufferSource||!c.decodeAudioData||typeof fetch!=='function')return '';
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
 for(const [id,info] of Object.entries(songs))for(const part of ['low','high','peak']){
  const k=id+'-'+part;
  qm.TRACKS[k]={name:info[0],bpm:info[1],genre:'QUÁI! lêDUY',official:true,file:mixPath(k)};
  if(vocal.has(k)&&part==='low')qm.TRACKS[k+':v']={...qm.TRACKS[k],file:mixPath(k+':v')};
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
    a.href='https://www.youtube.com/watch?v='+item[2];a.target='_blank';a.rel='noopener noreferrer';
    a.style.cssText='color:inherit;display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-decoration:none';
    a.title='Nghe bản phát hành của QUÁI! lêDUY trên YouTube';
    tag.replaceChildren(a);
   }
   return out;
  };
 }
 const toggle=document.getElementById('mute');
 if(toggle&&typeof toggleMute==='function')toggle.onclick=()=>toggleMute();
 G.Q444Score={update,stop,finish,hold,level,setVolume,select,cue,path,title,chapters,songs,state:()=>({desired,now:live?.id||'',pending,buffers:cache.size,voices:voices.size,volume})};
})();

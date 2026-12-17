// QUẬN 444 • QUÁI! lêDUY. Only short game edits of the artist's supplied recordings.
// Each cue starts on a downbeat. The next cue enters on the outgoing pulse.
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
 const districts=['save','tet','cui','xac'];
 const path=id=>'nhac/444/'+id+'.mp3';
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
 function cue(scene){
  let zone,theme,hub,awake=false;
  const h=G.Q444StreetHub;
  if(h?.active)hub=h.position.zone;
  if(typeof mode!=='undefined'&&mode==='pause'&&desired)return desired;
  try{zone=Q4.zone;theme=Q4.spec?.theme;awake=!!(boss?.awake&&!boss.dead)}catch{}
  return select({scene,hub,zone,theme,battle:qm._M.inCombat,awake});
 }
 const cache=new Map(), missed=new Map();
 let desired='',live=null,pending='',seq=0;
 // Keep only two decoded passages alongside the sounding one on memory-limited phones.
 async function load(c,id){
  if(cache.has(id)){const b=cache.get(id);cache.delete(id);cache.set(id,b);return b}
  const response=await fetch(path(id),{cache:'force-cache'});
  if(!response.ok)throw new Error('audio '+response.status);
  const bytes=await response.arrayBuffer();
  const decoded=await new Promise((ok,no)=>c.decodeAudioData(bytes,ok,no));
  if(!decoded.duration)throw new Error('Empty audio');
  cache.set(id,decoded);
  while(cache.size>3)cache.delete(cache.keys().next().value);
  return decoded;
 }
 function retire(v,t,d){
  if(!v)return;
  const a=v.out.gain;
  a.cancelScheduledValues(t);a.setValueAtTime(a.value,t);a.linearRampToValueAtTime(0,t+d);
  v.node.stop(t+d+.03);
 }
 function stop(fade=.15){
  if(!desired&&!live&&!pending)return;
  ++seq;desired=pending='';
  if(live){retire(live,live.c.currentTime,fade);live=null}
 }
 function schedule(c,master,id,buf){
  const now=c.currentTime,old=live;
  const pulse=old?60/songs[old.id.split('-')[0]][1]:0;
  const at=old?Math.max(now+.014,old.at+Math.ceil((now+.014-old.at)/pulse)*pulse):now+.014;
  const fade=old?(id.endsWith('-peak')?.16:id.endsWith('-high')?.24:.48):.26;
  const node=c.createBufferSource(),out=c.createGain();
  node.buffer=buf;node.loop=true;node.connect(out);out.connect(master);
  out.gain.setValueAtTime(0,at);
  out.gain.linearRampToValueAtTime(id.endsWith('-low')?.64:.74,at+fade);
  node.onended=()=>{node.disconnect();out.disconnect()};
  node.start(at);retire(old,at,fade);
  live={id,node,c,out,at};
  const b=document.getElementById('mute');
  if(b)b.title='♪ '+title(id)+' · QUÁI! lêDUY';
 }
 function update(scene,c,master){
  const id=cue(scene);
  if(c?.state!=='running'||!master||!c.createBufferSource||!c.decodeAudioData||typeof fetch!=='function')return '';
  if((missed.get(id)||0)>Date.now()){stop();return ''}
  if(id!==desired){desired=id;seq++;pending=''}
  if(live?.id!==id&&pending!==id){
   const serial=seq;pending=id;
   load(c,id).then(buf=>{
    if(serial!==seq)return;
    pending='';
    schedule(c,master,id,buf);
   }).catch(()=>{
    if(serial!==seq)return;
    pending='';missed.set(id,Date.now()+30000);
    // Try the ordinary media element (e.g. browsers that can't decode this MP3 in Web Audio).
    qm._M.curId=null;qm._M.context=null;
   });
  }
  return id;
 }
 for(const [id,info] of Object.entries(songs))for(const part of ['low','high','peak']){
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
    const a=document.createElement('a');a.textContent='♪ '+item[0]+' ↗';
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
 G.Q444Score={update,stop,select,cue,path,title,chapters,songs,state:()=>({desired,now:live?.id||'',pending,buffers:cache.size})};
})();

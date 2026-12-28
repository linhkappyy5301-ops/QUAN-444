// QUẬN 444 · Tiếng đế giày và giáp sắt. Reuse the exact foot plants from
// sample59, including backpedals, jumps and collision stops. No second clock.
(()=>{
 'use strict';
 const G=globalThis,S=G.Q59Sound;
 if(!S||!G.Q81Weather||typeof hitEnemy!=='function')return;
 const tau=Math.PI*2,rate=22050;
 const surfaces={
  stone:'san xe bong88 lo doc hem',
  metal:'phao81 lo81 bom nap demEcho demCable can lanh',
  wood:'cau kho bat lan88 bai_savemysoul_0',
  wet:'kenh ca cho81 rap88 da88 cho',
  water:'xa loc'
 };
 const floors=new Map();
 for(const [kind,places] of Object.entries(surfaces)){
  for(const id of places.split(' '))floors.set(id,kind);
 }
 function ground(at){
  const id=Q4.spec?.theme,field=G.Q81Weather.current();
  // Follow the elliptical footprints already used by the water simulation.
  const inside=p=>((at.x-p.x)/p.rx)**2+((at.y-p.y)/p.ry)**2<=1;
  if(field&&(field.sewer||id==='cho81'||id==='phao81'&&field.phase==='active')&&
     field.patches.some(inside))return 'water';
  if(id==='da88'&&G.Q88Field?.current()?.patches.some(inside))return 'metal';
  const v=at.y-(Q4.R.y0+Q4.R.y1)*.5;
  if(id==='rap88'&&Math.abs(v)<98)return 'carpet';
  if(id==='ong')return Math.abs(v)<=18?'water':'metal';
  if(id==='ray'||id==='cont'){
   return Math.abs(v+111)<23||Math.abs(v-139)<23?'metal':'wet';
  }
  return floors.get(id)||(Q4.spec?.z||Q4.spec?.zone===3?'wet':'stone');
 }
 // Render each sound once as a short, mono PCM impulse. Each strike and
 // every droplet uses a private seed, never the map or combat random stream.
 function render(c,kind,left){
  const broken=kind==='break',len=broken?.46:kind==='water'?.28:.21;
  const b=c.createBuffer(1,Math.ceil(rate*len),rate),a=b.getChannelData(0);
  let seed=left?144479:414409;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function ring(start,hz,life,vol,bend=0){
   const freq=tau*hz/rate,k=Math.exp(-1/(rate*life));
   let angle=0,env=vol;
   for(let i=Math.floor(start*rate);i<a.length;i++){
    angle+=freq*(1+bend*env/vol);a[i]+=env*Math.sin(angle);env*=k;
   }
  }
  // Noise between two one-pole filters. Impact grit has a fast attack,
  // fabric and fine water spray enter after the weight of the sole.
  function grain(start,lo,hi,life,vol,rise=.001){
   const l=1-Math.exp(-tau*lo/rate),h=1-Math.exp(-tau*hi/rate);
   const k=Math.exp(-1/(rate*life)),s=Math.exp(-1/(rate*rise));
   let low=0,high=0,env=vol,r=1;
   for(let i=Math.floor(start*rate);i<a.length;i++){
    const x=random()*2-1;
    low+=l*(x-low);high+=h*(x-high);
    a[i]+=(high-low)*env*(1-r);env*=k;r*=s;
   }
  }
  if(broken){
   // A brittle fast crack, the plate splitting, then fragments coming to rest.
   grain(0,300,7400,.016,.78);ring(.002,117,.046,.35,1.2);
   ring(.004,765,.077,.22);ring(.004,1534,.058,.11);
   for(let j=0;j<7;j++){
    const at=.024+j*j*.006+random()*.009;
    grain(at,1300,6500,.008,.27/(1+j*.48));
    ring(at,1770+2200*random(),.031,.105/(1+j*.55));
   }
  }else{
   const timber=kind==='wood',steel=kind==='metal',water=kind==='water';
   const toe=left?.032:.041;
   ring(0,timber?118:steel?151:104,.018,.39,.57);
   grain(0,42,850,.019,.92);
   grain(toe,110,1340,.009,.42);
   grain(toe+.01,550,3300,.034,.12,.014);
   if(steel){
    grain(.001,1030,4900,.012,.38);
    ring(.002,441,.054,.14);ring(.004,967,.037,.081);ring(.006,1617,.026,.06);
   }else if(timber){
    grain(.003,510,2150,.012,.47);
    ring(.002,231,.026,.23,.07);ring(.005,531,.018,.13,-.04);
    ring(toe,310,.02,.091);
   }else if(kind==='carpet'){
    grain(.006,190,1350,.043,.45,.018);
   }else if(kind==='stone'){
    grain(0,860,6200,.008,.58);
    for(let j=0;j<6;j++)grain(toe+random()*.033,1200,4900,.003,.24);
   }else{
    const wet=water?1:.53;
    grain(.001,610,3700,.021,.51);
    grain(.019,1510,6400,water?.048:.027,.63*wet,.008);
    for(let j=0;j<(water?8:4);j++){
     const at=.016+random()*(water?.129:.064);
     grain(at,800,5200,.005,.28*wet);
     ring(at,920+random()*2130,.006,.14*wet,-.39);
    }
   }
  }
  // Taper both ends; equalise peak headroom while preserving the tails.
  let peak=.1;
  for(let i=0;i<a.length;i++){
   a[i]*=Math.min(i/10,1,(a.length-1-i)/96);
   peak=Math.max(peak,Math.abs(a[i]));
  }
  for(let i=0;i<a.length;i++)a[i]/=peak;
  return b;
 }
 const cache=new Map(),live=new Map();
 let audio,last=-1,next=0,busy=0,dash=0,breakAt=0;
 const clock=()=>G.Q4Music?._M?.ctx?.state==='running'?G.Q4Music._M.ctx:
  typeof ac==='undefined'?null:ac;
 function dispose(src){
  const lane=live.get(src);
  if(!lane)return;
  live.delete(src);src.onended=null;
  src.disconnect();lane.level.disconnect();lane.pan?.disconnect();
 }
 function silence(){
  for(const n of live.keys()){try{n.stop()}catch{}dispose(n)}
  last=-1;busy=dash=breakAt=0;
 }
 function ready(){
  if(mute||document.hidden||mode!=='play')return false;
  const c=clock();
  if(c?.state!=='running'||!c.createBufferSource||!c.createGain)return false;
  if(audio!==c){silence();audio=c;cache.clear()}
  return true;
 }
 function emit(kind,left,rate,gain,pan){
  const id=kind+(left?'L':'R');
  if(!cache.has(id))cache.set(id,render(audio,kind,left));
  const src=audio.createBufferSource(),level=audio.createGain();
  const lane={level};
  src.buffer=cache.get(id);src.playbackRate.value=rate;
  level.gain.value=gain*(G.Q140Mix?.side(audio,kind==='break'?'break':'foot')??1);src.connect(level);
  if(audio.createStereoPanner){
   const node=lane.pan=audio.createStereoPanner();node.pan.value=pan;level.connect(node);node.connect(audio.destination);
  }else level.connect(audio.destination);
  live.set(src,lane);src.onended=()=>dispose(src);
  try{src.start()}catch(e){dispose(src);throw e}
  return true;
 }
 const previous=S.play;
 S.play=function(event,hero,o){
  const plant=(event==='step'||event==='land')&&Number.isFinite(o?.x)&&Number.isFinite(o.y)&&!o.material;
  if(plant&&mode==='play'){
   try{
    if(ready()){
     const t=audio.currentTime,landing=event==='land';
     if(t-last<(landing?.058:.111)||!landing&&(o.speed<16||t<dash)||live.size>=4)return false;
     const left=(next&1)===0;
     const pitch=[.965,1.02,1.075,1.04,.92,.99][hero]||1;
     const pressure=landing?1.6:Math.max(.39,Math.min(1.14,(o.speed||150)/190));
     const material=ground(o);
     const gain=.043*pressure*(t<busy?.55:1)*(material==='carpet'?.66:1);
     const value=emit(material,left,pitch*(landing?.83:1+((next*7)%11-5)*.009),gain,left?-.085:.085);
     next++;last=t+(landing?.045:0);return value;
    }
   }catch{} // Unsupported Web Audio nodes use the previous material cue.
  }
  const value=previous.apply(this,arguments);
  if(value&&audio){
   if(event==='dash')dash=audio.currentTime+.13;
   if(event==='hit'||event==='skill'||event==='evolve'||event==='ult')busy=audio.currentTime+.17;
  }
  return value;
 };
 const hit=hitEnemy;
 hitEnemy=function(e){
  const guarded=e?.c80?.armour&&!(e.c80.open>0);
  const result=hit.apply(this,arguments);
  // Only the first hit opening real armour rings out; rear hits and damage
  // dealt during the weak window do not replay it.
  if(guarded&&e.c80?.open>0)try{
   if(ready()&&audio.currentTime>=breakAt&&live.size<5){
    const dx=e.x-player.x,dy=e.y-player.y;
    const pan=Math.max(-.68,Math.min(.68,(dx*.96+dy*.28)/380));
    emit('break',false,1,.108/(1+Math.hypot(dx,dy)*.0013),pan);
    breakAt=audio.currentTime+.21;
   }
  }catch{}
  return result;
 };
 const stop=S.stop;
 S.stop=function(){silence();return stop.apply(this,arguments)};
 const toggle=toggleMute;
 toggleMute=function(){const r=toggle.apply(this,arguments);if(mute)silence();return r};
 const button=document.getElementById('mute');
 if(button?.onclick===toggle)button.onclick=toggleMute;
 document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
})();

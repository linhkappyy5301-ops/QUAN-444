// TIẾNG PHỐ 444. Audio clock, deterministic foley, no gameplay RNG.
(()=>{
 'use strict';
 const G=globalThis,D=document,M=G.Q4Music?._M;
 if(!M||!G.Q59Sound)return;
 // Prefer the context that already plays the music. Safari can suspend a
 // second AudioContext while keeping the score audible.
 const audio=()=>M.ctx?.state==='running'?M.ctx:
  typeof ac==='undefined'?null:ac;
 const on=()=>!mute&&!D.hidden;
 const playMode=()=>mode==='play';
 // Rain sits behind the street. Let the score and warning transients
 // come forward by drawing the street back, never boosting the master.
 const rainGain=.040;
 const rainByPlace={drain:.15,market:.40,street:.36,title:.25,quiet:.12};
 // [rain, cars and neighbours]. The short release follows a room clear.
 const space={calm:[1,1],dialogue:[.52,.46],combat:[.64,.73],boss:[.40,.46],
  critical:[.28,.36],meteor:[.28,.36],clear:[.72,.86]};
 let world=null, scoreBus=null, tNext=0;
 let rng=44465;
 const rand=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296);
 const socket=()=>G.Q444StreetHub?.active? 'street':playMode()?(['ong','bom','loc','xa'].includes(Q4.spec?.theme)||Q4.zone===1&&Q4.spec?.z?'drain':'street'):mode==='menu'?'title':'quiet';
 const scene=()=>{const s=socket(),base=(s==='street'&&(G.Q444StreetHub?.active?G.Q444StreetHub.position.zone===1:/cho|bat/.test(Q4.spec?.theme||'')))?'market':s;return G.Q444SFX?.scene(base)||base};
 const buffers=new Map(), pending=new Map();
 function clip(c,id){
  if(buffers.has(id))return Promise.resolve(buffers.get(id));
  if(pending.has(id))return pending.get(id);
  const p=fetch('nhac/pho65/'+id+'.mp3?v=65').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})
   .then(a=>new Promise((ok,no)=>c.decodeAudioData(a,ok,no))).then(b=>{buffers.set(id,b);return b}).finally(()=>pending.delete(id));
  pending.set(id,p);return p;
 }
 const makeNoise=(c,seconds)=>{const b=c.createBuffer(1,Math.round(seconds*c.sampleRate),c.sampleRate),a=b.getChannelData(0);for(let j=0;j<a.length;j++)a[j]=rand()*2-1;return b};
 const param=(p,n,t,k=.18)=>{p.cancelAndHoldAtTime?.(t);p.setTargetAtTime(n,t,k)};
 function makeWorld(c){
  const master=c.createGain(),bed=c.createGain(),events=c.createGain(),cap=c.createDynamicsCompressor(),at=c.currentTime;
  master.gain.value=0;bed.gain.value=0;events.gain.value=.58;
  cap.threshold.value=-14;cap.ratio.value=4;cap.attack.value=.009;cap.release.value=.22;
  const soft=c.createBiquadFilter();soft.type='lowpass';soft.frequency.value=3100;soft.Q.value=.55;
  bed.connect(master);events.connect(soft).connect(master);master.connect(cap).connect(c.destination);
  const noise=makeNoise(c,3.5);
  const hum=c.createBufferSource(),lp=c.createBiquadFilter(),air=c.createBiquadFilter(),airGain=c.createGain();
  hum.buffer=noise;hum.loop=true;lp.type='lowpass';lp.frequency.value=245;
  air.type='bandpass';air.frequency.value=1180;air.Q.value=.61;airGain.gain.value=.055;
  hum.connect(lp).connect(bed);hum.connect(air).connect(airGain).connect(bed);hum.start(at);
  return {c,master,bed,events,soft,noise,lp,airGain,hum,air,cap,place:'',motion:new Set()};
 }
 function mixed(){
  const c=audio();if(!c||c.state!=='running')return null;
  if(!world||world.c!==c){
   // The unlocked context can change on mobile. Retire the old rain loop
   // and graph instead of leaving silent sources running on each switch.
   if(world){
    quiet();
    try{world.hum.stop()}catch{}
    for(const node of [world.hum,world.lp,world.air,world.airGain,world.bed,world.events,world.soft,world.master,world.cap])node.disconnect();
   }
   world=makeWorld(c);populate(world);
  }
  return world;
 }
 function duck(seconds=.7,level=.62){
  if(M.ctx?.state!=='running'||!M.master||!M.comp||G.Q444Score?.radioState?.().active)return;
  const c=M.ctx,t=c.currentTime;
  // Music-only bus; the game score keeps its position and crossfade schedule.
  if(!scoreBus||scoreBus.c!==c){
   const out=c.createGain();M.master.disconnect(M.comp);M.master.connect(out).connect(M.comp);
   scoreBus={c,out,end:0};
  }
  // A weaker cue mustn't bring the music up during a transformation.
  if(t<scoreBus.end&&level>=scoreBus.level)return;
  const a=scoreBus.out.gain,end=Math.max(scoreBus.end,t+seconds);
  if(a.cancelAndHoldAtTime)a.cancelAndHoldAtTime(t);else{a.cancelScheduledValues(t);a.setValueAtTime(a.value,t)}
  a.setTargetAtTime(level,t,.028);
  a.setTargetAtTime(1,end,.29);
  scoreBus.end=end;scoreBus.level=level;
 }
 function withPan(q,node,to,from,end,sec){
  if(!q.c.createStereoPanner){node.connect(to);return}
  const pan=q.c.createStereoPanner(),t=q.c.currentTime;pan.pan.setValueAtTime(from,t);pan.pan.linearRampToValueAtTime(end,t+sec);node.connect(pan).connect(to);
  return pan;
 }
 function sample(q,id,to,gain,from=0,panTo=from){
  const b=buffers.get(id);if(!b)return false;
  const c=q.c,t=c.currentTime,n=c.createBufferSource(),g=c.createGain();
  n.buffer=b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(gain,t+.028);
  g.gain.setValueAtTime(gain,t+Math.max(.031,b.duration-.085));g.gain.linearRampToValueAtTime(0,t+b.duration);
  n.connect(g);const pan=withPan(q,g,to,from,panTo,b.duration);
  n.onended=()=>{n.disconnect();g.disconnect();pan?.disconnect();q.motion.delete(n)};
  q.motion.add(n);n.start();return n;
 }
 function swell(q,kind,vol,pan){
  const c=q.c,t=c.currentTime,n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
  const dur=kind==='car'?2.65+.5*rand():kind==='growl'?.82:.92;
  n.buffer=q.noise;f.type='bandpass';f.Q.value=kind==='growl'?2.1:.8;
  f.frequency.setValueAtTime((kind==='car'?365:kind==='growl'?440:1650)*(.96+.08*rand()),t);
  f.frequency.exponentialRampToValueAtTime(kind==='car'?115:kind==='growl'?120:650,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.23);
  g.gain.exponentialRampToValueAtTime(.00005,t+dur);
  n.connect(f).connect(g);const p=withPan(q,g,q.events,pan,kind==='car'?-pan:pan,dur);
  n.onended=()=>{for(const x of [n,f,g,p])x?.disconnect();q.motion.delete(n)};
  q.motion.add(n);n.start(t,rand()*.5);n.stop(t+dur+.01);
  if(kind==='growl'){
   const a=c.createOscillator(),b=c.createOscillator(),m=c.createGain(),s=c.createGain();
   a.type='triangle';a.frequency.setValueAtTime(111,t);a.frequency.exponentialRampToValueAtTime(47,t+.77);
   b.type='triangle';b.frequency.value=38;m.gain.value=17;b.connect(m).connect(a.frequency);
   s.gain.setValueAtTime(0,t);s.gain.linearRampToValueAtTime(vol*.32,t+.09);s.gain.exponentialRampToValueAtTime(.00005,t+.84);
   a.connect(s).connect(q.events);a.onended=()=>{for(const x of [a,b,m,s])x.disconnect();q.motion.delete(b);q.motion.delete(a)};
   q.motion.add(a);q.motion.add(b);a.start(t);b.start(t);a.stop(t+.86);b.stop(t+.86);
  }
 }
 function populate(q){
  for(const id of ['pho-1','pho-2','pho-3'])clip(q.c,id).catch(()=>{});
 }
 function tick(){
  const q=mixed();if(!q)return;
  // Scripted scenes carry their own rain, including intentional silence.
  const t=q.c.currentTime,s=on()&&mode!=='pause'&&!G.Q35Tieng?.active?scene():'silent';
  const action=s==='silent'?'silent':D.getElementById('q25lines')?.open?'dialogue':
   playMode()?G.Q444MusicScene?.(M.context||'street')?.action||'calm':'calm';
  if(s!==q.place||action!==q.action){
   const [rain,street]=space[action]||space.calm;
   const level=rainGain*(rainByPlace[s]||0)*rain;
   param(q.bed.gain,level,t,level<q.bed.gain.value?.16:.67);
   param(q.events.gain,.58*street,t,action==='calm'?.56:.14);
   q.action=action;
  }
  if(s!==q.place){
   if(s==='silent')quiet();
   q.place=s;
   param(q.master.gain,s==='silent'?0:1,t,.14);
   param(q.lp.frequency,s==='drain'?118:s==='market'?295:245,t,.6);
   param(q.airGain.gain,s==='drain'?.025:s==='market'?.075:.055,t,.6);
   tNext=t+1.3+rand();
  }
  if(G.Q444SFX?.space(q,s,t))return;
  if(G.Q98Foley?.space(q,s,t))return;
  if(t<tNext||q.motion.size>5||!['street','market','title','drain'].includes(s))return;
  const pan=(rand()-.5)*1.45,r=rand();
  const crowd=s==='market'||s==='street'&&(
   G.Q444StreetHub?.active||(G.Q444LivingWorld?.state.npcs||[]).some(b=>Math.hypot(b.x-player.x,b.y-player.y)<200));
  if(crowd&&r<.66){
   const num=1+Math.floor(rand()*3);
   if(!sample(q,'pho-'+num,q.events,s==='market'?.26:.18,pan,pan*.6))swell(q,'cloth',.065,pan);
  }else if(s==='drain')swell(q,'cloth',.055,pan);
  else if(r>.88&&s!=='title')swell(q,'growl',.085,pan);
  else swell(q,'car',s==='title'?.10:.15,pan);
  tNext=t+(s==='market'?2.8:4.4)+rand()*3.4;
 }
 function wake(){
  if(!on())return;
  if(audio()?.state==='running'&&M.ctx?.state==='running')return;
  audioStart();
  const c=audio();
  if(c)c.resume().then(tick).catch(()=>{})
 }
 // The first normal action is the unlock on Safari/Chrome; no separate prompt.
 for(const e of ['pointerup','click','keydown'])D.addEventListener(e,e=>{
  if(!e.isTrusted||e.repeat||e.target?.closest?.('#mute'))return;
  wake();
 },{capture:true,passive:true});
 // Leave the score running and make a little room for the transformation.
 const accents={danger:[.18,.76],boss:[.42,.62],ult:[.24,.75],clear:[.30,.70]};
 G.Q444StreetAudio={bus(){return on()?mixed():null},crowd(q,id,vol,pan){return sample(q,id,q.events,vol,pan,pan*.6)},accent(event){
  if(on()&&playMode()&&!G.Q444StreetHub?.active&&accents[event])duck(...accents[event]);
 },evolve(hero){
  if(on()&&playMode())duck(hero===0?1.36:.58,hero===0?.62:.77);
 }};
 const oldMute=toggleMute;
 toggleMute=function(){
  const r=oldMute.apply(this,arguments);
  G.QBell99?.mute(!!mute);if(mute)quiet();else wake();
  return r;
 };
 D.getElementById('mute').onclick=toggleMute;
 function quiet(){
  G.Q444SFX?.hush();G.Q98Foley?.hush();
  if(!world)return;
  const t=world.c.currentTime;param(world.master.gain,0,t,.052);world.place='silent';
  for(const n of world.motion)try{n.stop(t+.10)}catch{}
 }
 D.addEventListener('visibilitychange',()=>{G.QBell99?.mute(!!mute||D.hidden);D.hidden?quiet():tick()});
 setInterval(tick,220);
})();

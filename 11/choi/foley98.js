// MÁU & SẮT · Tiếng Phường Rỉ Sét. One short, cached mono impulse per material.
// Position and gain live on the source, never on the score or its output.
(()=>{
 'use strict';
 const G=globalThis,D=G.document,S=G.Q59Sound;
 if(!D||!S||!D.defaultView)return;
 const tau=2*Math.PI,rate=22050;
 const duration={negative98:.64,unlock:.166,latch:.119,select:.081,drip:.81,chain:1.04,stall:.61,projector:.77,wire:1.12,pipe:.86};
 const bank=new Map(),live=new Map(),pending=new Set();
 function makePCM(c,id){
  if(bank.has(id))return bank.get(id);
  const length=Math.ceil(rate*duration[id]);
  const b=c?c.createBuffer(1,length,rate):new AudioBuffer({numberOfChannels:1,length,sampleRate:rate}),a=b.getChannelData(0);
  let seed=981444;
  // A tapered, damped resonator. A sweep preserves phase as the metal flexes.
  function ring(at,f,tail,vol,drop=0,rise=.001){
   const start=Math.floor(at*rate),n=Math.min(a.length,start+Math.ceil(tail*7*rate));
   const decay=Math.exp(-1/(tail*rate)),attack=Math.exp(-1/(rise*rate)),hz=tau*f/rate;
   let angle=0,e=1,r=1;
   for(let j=start;j<n;j++){
    angle+=hz*(1-drop*(1-e));a[j]+=vol*(1-r)*e*Math.sin(angle);e*=decay;r*=attack;
   }
  }
  function rasp(at,lo,hi,tail,vol,rise=.0005){
   const start=Math.floor(at*rate),n=Math.min(a.length,start+Math.ceil(tail*7*rate));
   const k=1-Math.exp(-tau*lo/rate),h=1-Math.exp(-tau*hi/rate);
   const decay=Math.exp(-1/(tail*rate)),attack=Math.exp(-1/(rise*rate));
   let l=0,u=0,e=1,r=1;
   for(let j=start;j<n;j++){
    const x=(seed=Math.imul(seed,1664525)+1013904223|0)/2147483648;
    l+=k*(x-l);u+=h*(x-u);a[j]+=vol*(u-l)*(1-r)*e;e*=decay;r*=attack;
   }
  }
  switch(id){
   case 'negative98':
    // Mirror, front curtain, latch. The trophy turns brass at 260 ms.
    rasp(0,540,7600,.009,1.02);ring(0,372,.022,.51,.55);ring(.002,1145,.012,.29);
    rasp(.017,210,2400,.012,.75);rasp(.054,880,6280,.016,.84);
    ring(.055,577,.028,.29,.29);ring(.058,1795,.019,.13);
    rasp(.089,370,2730,.01,.27);ring(.095,179,.026,.145,.24);
    rasp(.145,650,4600,.09,.23,.043);
    for(const [at,f,v] of [[.196,1910,.10],[.255,1264,.15],[.309,855,.15],[.358,589,.085]]){
     ring(at,f,.075,v,.014,.004);ring(at+.003,f*2.44,.037,v*.41,.026);
    }
    ring(.259,431,.11,.155,.033,.008);ring(.265,435,.092,.105,.031,.008);break;
   case 'unlock':
    rasp(0,480,3960,.014,.88);ring(.001,168,.029,.38,.38);
    ring(.019,704,.025,.16);ring(.056,1023,.032,.105);break;
   case 'latch':
    rasp(0,390,3690,.012,.69);ring(.001,305,.017,.36,.32);
    rasp(.031,920,5200,.006,.47);ring(.031,825,.012,.082);break;
   case 'select':
    rasp(0,1050,6500,.007,.61);ring(0,552,.012,.25,.35);ring(.004,1550,.01,.062);break;
   case 'drip':
    // The second echo falls back through the tunnel after a short slap.
    for(const [at,v] of [[0,1],[.097,.29],[.205,.12],[.424,.47],[.533,.14]]){
     const f=at<.4?702:931;
     ring(at,f,.032,.33*v,-.62);ring(at,f*2.03,.012,.14*v,-.38);
     rasp(at,640,4900,.023,.49*v);ring(at,248,.074,.095*v);
    }break;
   case 'chain':
    for(const at of [0,.062,.113,.317,.462]){
     const f=at===0?628:538+Math.sin(at*260)*86;
     rasp(at,770,6600,.009,.59);ring(at,f,.049,.24);ring(at+.002,2.76*f,.069,.115);
    }
    ring(.47,120,.113,.13,.31);rasp(.456,170,1200,.15,.44,.016);break;
   case 'stall':
    rasp(0,370,3700,.105,.4,.046);
    for(const [at,f] of [[.057,1130],[.125,963],[.309,1625]]){
     rasp(at,1130,7470,.012,.65);ring(at,f,.042,.13);ring(at,f*1.67,.028,.11);
    }break;
   case 'projector':
    for(let i=0;i<12;i++){
     const at=i/18,v=Math.sin((i+1)*Math.PI/13);
     rasp(at,430,3800,.009,.63*v);ring(at,247,.011,.28*v,.25);
     rasp(at+.017,1410,5680,.005,.19*v);
    }break;
   case 'wire':
    rasp(0,143,828,.31,.9,.132);ring(0,376,.246,.24,-.205,.14);
    ring(.104,750,.166,.15,-.112,.14);ring(.464,436,.125,.075,.13,.043);break;
   case 'pipe':
    for(const [at,v] of [[0,1],[.107,.31],[.295,.64],[.407,.24]]){
     rasp(at,342,3450,.018,.54*v);ring(at,158,.061,.37*v,.046);
     ring(at,451,.084,.21*v);ring(at,906,.044,.094*v);
    }break;
  }
  let peak=.01;
  for(let j=0;j<a.length;j++){
   a[j]=Math.tanh(1.48*a[j])*Math.min(1,j/7,(a.length-1-j)/385);
   peak=Math.max(peak,Math.abs(a[j]));
  }
  for(let j=0;j<a.length;j++)a[j]/=peak;
  bank.set(id,b);return b;
 }
 // Prepare the stamp before combat, even when the browser has not unlocked
 // audio yet. AudioBuffers are transferable between playback contexts.
 function warm(id,c){
  if(bank.has(id)||pending.has(id)||(!c&&!G.AudioBuffer))return;
  pending.add(id);
  const build=()=>{
   pending.delete(id);
   if(!D.hidden)try{makePCM(c,id)}catch{}
  };
  if(G.requestIdleCallback)G.requestIdleCallback(build,{timeout:850});
  else if(D.readyState!=='complete')G.addEventListener('load',build,{once:true});
  else G.requestAnimationFrame(build);
 }
 warm('negative98');
 let clock=null,actionUntil=0,stampUntil=0,clickUntil=0,room='',next=0,sequence=0,knob=0;
 const audio=()=>G.Q4Music?._M?.ctx?.state==='running'?G.Q4Music._M.ctx:typeof ac==='undefined'?null:ac;
 function retire(n,stop=false){
  const s=live.get(n);if(!s)return;
  n.onended=null;live.delete(n);
  if(stop)try{n.stop()}catch{}
  n.disconnect();s.g.disconnect();s.pan?.disconnect();
 }
 function hush(){
  for(const n of live.keys())retire(n,true);
  room='';actionUntil=stampUntil=clickUntil=next=0;
 }
 function ready(c){
  if(!c||c.state!=='running'||mute||D.hidden||mode==='pause'||!c.createBuffer||!c.createBufferSource||!c.createGain)return false;
  if(clock!==c){hush();clock=c}
  return true;
 }
 function emit(c,id,vol,side,rate=1,to=c.destination,glide=0){
  if(live.size>=4)return false;
  const b=makePCM(c,id),n=c.createBufferSource(),g=c.createGain();
  const pan=c.createStereoPanner?.(),at=c.currentTime;
  n.buffer=b;n.playbackRate.value=rate;g.gain.value=vol;
  n.connect(g);
  if(pan){
   pan.pan.setValueAtTime(side,at);
   if(glide)pan.pan.linearRampToValueAtTime(side+glide,at+b.duration/rate);
   g.connect(pan);pan.connect(to);
  }else g.connect(to);
  live.set(n,{id,g,pan});n.onended=()=>retire(n);
  try{n.start(at)}catch{retire(n);return false}
  return true;
 }
 function veil(t,seconds){
  actionUntil=Math.max(actionUntil,t+seconds);
  for(const [n,s] of live){
   if(!isRoom(s.id))continue;
   s.g.gain.setTargetAtTime(0,t,.035);n.stop(t+.16);
  }
 }
 function negative(){
  const c=audio();if(!ready(c)||c.currentTime<stampUntil)return false;
  const t=c.currentTime;
  for(const [n,s] of live)if(!isRoom(s.id))retire(n,true);
  veil(t,.92);
  if(!emit(c,'negative98',.184,-.055,1,c.destination,.125))return false;
  stampUntil=t+.65;return true;
 }
 const play=S.play,stop=S.stop;
 const ui=new Set(['leaf','paper','fan','bell','pin','unpin','welcome']);
 const foreground=new Set(['boss','evolve','skill','support','ult','entry','clear']);
 S.play=function(event){
  if(event==='negative98'){try{return negative()}catch{return false}}
  if(event==='clear'&&clock&&clock.currentTime<stampUntil)return true;
  const value=play.apply(this,arguments);
  if(!value)return value;
  if(event==='step'||event==='land'||event==='pickup')return value;
  try{
   const c=audio();if(!ready(c))return value;
   const t=c.currentTime;
   if(event==='boss')warm('negative98',c);
   if(event==='danger')veil(t,.4);
   if(ui.has(event))clickUntil=t+.096;
   else if(foreground.has(event))veil(t,event==='boss'?1.8:.76);
   else if(event==='hit'||event==='attack'||event==='dash')actionUntil=Math.max(actionUntil,t+.32);
  }catch{}
  return value;
 };
 S.stop=function(){hush();return stop.apply(this,arguments)};
 const isRoom=id=>id!=='negative98'&&id!=='latch'&&id!=='unlock'&&id!=='select';
 const themes={ong:'drip',bom:'pipe',loc:'drip',xa:'drip',kenh:'drip',da88:'drip',phao81:'chain',
  rap88:'projector',mai81:'wire',lo81:'pipe',cho81:'stall',cho:'stall',bat:'stall',kho:'stall',ray:'chain',
  cont:'chain',lanh:'pipe',lan88:'pipe'};
 // Called by the existing ambience clock. Never add a timer or a browser context.
 function space(q,place,t){
  if(place==='silent'||mode==='pause'){hush();return}
  const c=q.c;
  if(!ready(c))return;
  const hub=G.Q444StreetHub?.active,playing=!hub&&mode==='play',island=!playing&&!hub&&D.querySelector('#life72[open] .home86');
  const theme=playing?Q4.spec?.theme:null;
  const id=playing?(themes[theme]||(place==='drain'?'drip':place==='market'?'stall':'wire')):
   hub?(place==='market'?'stall':'chain'):island?'chain':place==='title'&&!D.querySelector('dialog[open]')?'drip':'';
  const key=(theme||place)+id;
  if(room!==key){
   for(const [n,s] of live)if(isRoom(s.id))retire(n,true);
   room=key;next=t+1.05;if(id)warm(id,c);
  }
  // Defer the next passing car or crowd clip until the sound clears.
  // Rain and the current clip continue on their original buses.
  if(t<stampUntil||live.size)return true;
  if(!id||t<next||t<actionUntil||q.motion.size)return false;
  const turn=++sequence;
  // Place sources at fixed points on the street so the field crosses the
  // listener as they move past. The map and title use opposite edges.
  let side=turn%2?-.49:.55,attenuation=1;
  if(playing&&player&&Q4.R){
   const r=Q4.R,x=r.x0+(r.x1-r.x0)*(turn%2 ? .31 : .73),y=r.y0+(r.y1-r.y0)*.35;
   const dx=x-player.x,dy=y-player.y;
   side=Math.max(-.76,Math.min(.76,(dx*.96+dy*.28)/345));
   attenuation=1/(1+Math.hypot(dx,dy)*.0015);
  }
  if(emit(c,id,(playing ? .057*(G.Q140Mix?.side(c,'detail')??1) : .035)*attenuation,side,.935+.019*((turn*3)%8),q.events,id==='wire'?-side*.58:0)){
   next=t+5.7+(turn*17%7)*.69;
   return true;
  }
  return false;
 }
 G.Q98Foley={space(q,place,t){try{return space(q,place,t)}catch{return false}},hush};
 // Listen only to definite, previously silent actions. Contracts, pickups,
 // casting and navigation with paper or bell sounds keep their original cues.
 D.addEventListener('click',e=>{
  const b=e.target?.closest?.('button');
  if(!b||b.disabled||b.getAttribute('aria-disabled')==='true')return;
  let id='';
  if(b.matches('.stay98,#prefs57,#skinExit444,#hd78done,#shPlaces,#shHide,#hqSkin,#hqBag,#hqUpgrade,#hqCards,#hqFriends,#hqHome,[data-life=hq],[data-life=guide92],[data-life=goals]'))id='latch';
  else if(b.matches('#tk77claim,#skinApply444,#tk77guest,#tk77gate .tk77acc'))id='unlock';
  else if(b.matches('[data-skin],[data-who],[data-station],[data-move],.tabs78 button,#shStoreTab,#shMissionTab,.gear'))id='select';
  if(!id)return;
  try{
   const c=audio();if(!ready(c))return;
   const t=c.currentTime;if(t<clickUntil||t<stampUntil)return;
   const side=e.detail&&innerWidth?(e.clientX/innerWidth-.5)*.35:0;
   const level=id==='select' ? .039 : id==='unlock' ? .072 : .058;
   if(emit(c,id,level,side,.97+.013*(++knob%6)))clickUntil=t+.065;
  }catch{}
 },{capture:true,passive:true});
 D.addEventListener('visibilitychange',()=>{if(D.hidden)hush()});
})();

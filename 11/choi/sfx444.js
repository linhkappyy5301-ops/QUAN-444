/* QUAN 444 original, non-musical environmental foley. No external assets. */
(()=>{
 'use strict';
 const G=globalThis,D=document,R=22050,TAU=Math.PI*2;
 let seed=0x4443,sceneSeed=0xb444,graph=null,explicit='',last=new Map(),fxLive=new Set(),next=0;
 const rnd=()=>((sceneSeed=Math.imul(sceneSeed,1664525)+1013904223>>>0)/4294967296);
 const noise=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)*2-1;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 // Dedicated foley only: no music or voice bus changes.
 const mix=Object.freeze({bed:.48,detail:.42,incidental:.44,crowd:.42,action:.58});
 // [duration, lowpass character, grain, irregular modulation, transient roughness]
 const formats={
  wind:[3.2,.024,.075,.31,0],water:[3.2,.085,.19,.70,0],city:[3.2,.014,.075,.14,0],
  motor:[3.2,.028,.11,.44,.03],vent:[3.2,.06,.16,.15,.02],cave:[3.2,.025,.08,.49,0],
  tank:[3.2,.045,.11,.61,0],garden:[3.2,.13,.22,.32,0],traffic:[3.2,.036,.07,.54,.02],
  drip:[.47,.22,.23,0,.45],rope:[.66,.028,.26,0,.40],hull:[.81,.038,.11,0,.52],
  steam:[.67,.22,.30,0,.14],plate:[.36,.21,.11,0,.90],ratchet:[.26,.38,.28,0,.74],
  scooter:[1.23,.018,.10,0,.21],scuttle:[.32,.30,.22,0,.54],
  cast:[.43,.21,.4,0,.12],splash:[.68,.14,.29,0,.52],bite:[.26,.29,.30,0,.48],
  reel:[.16,.35,.24,0,.68],strain:[.30,.030,.20,0,.32],snap:[.22,.41,.31,0,.82],
  catch:[.76,.12,.29,0,.77],rare:[.92,.09,.23,0,.62],
  strike:[.34,.24,.20,0,.95],crystal:[.45,.30,.16,0,.70],ore:[.22,.31,.22,0,.82],
  valve:[.38,.19,.19,0,.50],glass:[.38,.35,.09,0,.80],wet:[.55,.08,.36,0,.42],
  soil:[.41,.17,.31,0,.50],stem:[.22,.27,.24,0,.51],paper:[.42,.36,.38,0,.17],
  coins:[.37,.40,.18,0,.70],pet:[.44,.037,.18,0,.22],harness:[.35,.19,.21,0,.52],
  hammer:[.59,.21,.20,0,.96],badge:[.28,.32,.18,0,.70],shutter:[.18,.39,.29,0,.78],
  motorstart:[.68,.017,.11,0,.28],bag:[.29,.12,.23,0,.47],step:[.18,.09,.27,0,.74],
  click:[.08,.45,.18,0,.63],warning:[.35,.045,.24,0,.61],growl:[.79,.023,.13,0,.37]
 };
 // Inharmonic resonances are physical impacts, not musical pitches.
 const resonances={plate:[337,711,1043],ratchet:[164,407,781],strike:[223,491,1087],crystal:[428,971,2039],
  ore:[281,674,1249],glass:[673,1711,2743],coins:[971,1673,2399],hammer:[101,293,641],shutter:[277,877,1391],
  badge:[361,853,1123],hull:[73,151,317],snap:[307,911],reel:[251,733],rope:[96,179],stem:[239,691],
  drip:[447,911],splash:[93,213],bite:[187,383],catch:[89,171],rare:[119,379,791],
  pet:[97,159],harness:[343,793],motorstart:[41,87],scooter:[46,93],growl:[47,101],warning:[81,173]};
 function pcm(id){
  const a=formats[id];if(!a)return null;const [dur,filter,grain,mod,attack]=a,N=Math.ceil(R*dur),out=new Float32Array(N);
  let slow=0,fast=0,top=0,max=.001,soft=0,soft2=0;seed=0x4443;for(const c of id)seed=(Math.imul(seed,33)+c.charCodeAt(0))>>>0;
  for(let i=0;i<N;i++){
   const t=i/R,p=i/N,n=noise();slow+=filter*(n-slow);fast+=.31*(n-fast);top+=.7*(n-top);
   let x=(slow*.78+(fast-slow)*grain);
   const drift=.65+.18*Math.sin(TAU*p*2)+.13*Math.sin(TAU*p*5+.7);
   if(mod){
    x*=1-mod+mod*drift;
    if(id==='motor'||id==='traffic'||id==='vent')x+=.018*Math.sin(TAU*(41*t+(.11*Math.sin(TAU*p))))*(.6+.4*drift);
    if(id==='water'||id==='tank')x*=.65+.35*Math.sin(TAU*p*7)**2;
    if(id==='garden')x+=.018*(fast-slow)*Math.sin(TAU*p*13)**6;
   }else{
    const e=Math.min(1,t/.009)*Math.exp(-p*(id==='steam'||id==='cast'||id==='wet'?2.4:5.8));
    const env=(id==='cast'||id==='scooter'||id==='growl'||id==='motorstart')?Math.sin(Math.PI*p)**.8:e;
    x*=env;
    if(attack)x+=attack*.085*(top-fast)*Math.exp(-t*(id==='hammer'?39:78))*Math.min(1,t/.002);
    const modes=resonances[id]||[];
    for(let j=0;j<modes.length;j++){
     const f=modes[j],bend=['growl','pet','scooter','motorstart','strain','rope'].includes(id)?(.7*p*p):0;
     x+=.052/(j+1)*(1/(1+(f/1350)**2))*Math.sin(TAU*f*t*(1-bend))*(id==='growl'||id==='motorstart'||id==='scooter'?env:e);
    }
    if(['ratchet','reel','hammer','catch','shutter','scuttle'].includes(id))
     x*=.33+.67*Math.max(0,Math.cos(TAU*(id==='shutter'?17:9)*t))**5;
   }
   // Loop head/tail are zero at boundary, small fade prevents clicks.
   const fade=mod?Math.min(1,i/(R*.09),(N-i-1)/(R*.09)):Math.min(1,(N-i-1)/(R*.035));
   // Two gentle, deterministic low-pass stages; impact identity remains below 2 kHz.
   const k=mod?.18:.32;soft+=k*(x-soft);soft2+=k*(soft-soft2);
   out[i]=(.22*x+.78*soft2)*fade;max=Math.max(max,Math.abs(out[i]));
  }
  for(let i=0;i<N;i++)out[i]=out[i]/max*.64;
  return out;
 }
 const defs={
  'island08':{bed:['wind',.042],detail:['water',.032],events:['hull','rope','drip','growl'],gap:[6,13]},
  'street.ocvo':{bed:['city',.038],detail:['traffic',.027],events:['scooter','plate','paper','step'],gap:[4,9],crowd:true},
  'street.hamca':{bed:['water',.050],detail:['motor',.016],events:['rope','hull','drip','scooter'],gap:[5,11],crowd:true},
  'street.cuamang':{bed:['water',.041],detail:['wind',.041],events:['hull','rope','plate','scuttle'],gap:[6,13]},
  'street.riset':{bed:['vent',.040],detail:['city',.021],events:['plate','steam','ratchet','growl'],gap:[4,9]},
  'street.cokhi':{bed:['motor',.032],detail:['vent',.024],events:['ratchet','hammer','plate','steam'],gap:[4,10]},
  'activity.fish':{bed:['water',.060],detail:['wind',.018],events:['drip','rope','hull','splash'],gap:[6,13]},
  'activity.photo':{bed:['water',.038],detail:['city',.014],events:['scuttle','rope','growl','hull'],gap:[7,15]},
  'activity.pump':{bed:['motor',.049],detail:['vent',.024],events:['plate','steam','drip','ratchet'],gap:[5,11]},
  'activity.cave':{bed:['cave',.042],detail:['water',.019],events:['drip','scuttle','ore','growl'],gap:[4,11]},
  'activity.lab':{bed:['tank',.047],detail:['vent',.015],events:['drip','valve','glass','wet'],gap:[5,12]},
  'activity.garden':{bed:['garden',.030],detail:['water',.022],events:['pet','drip','stem','soil'],gap:[6,14]},
  'activity.ride':{bed:['traffic',.038],detail:['motor',.025],events:['scooter','harness','bag'],gap:[4,9]},
  'activity.build':{bed:['city',.025],detail:['vent',.014],events:['hammer','plate','ratchet'],gap:[6,13]}
 };
 const sceneNames=['street.ocvo','street.hamca','street.cuamang','street.riset','street.cokhi'];
 const cue={
   'fish.cast':['cast',.14],'fish.splash':['splash',.17],'fish.bite':['bite',.18],'fish.reel':['reel',.07,.19],
   'fish.strain':['strain',.11,.7],'fish.snap':['snap',.20],'fish.catch':['catch',.22],'fish.rare':['rare',.19],
   'mine.hit':['strike',.22],'mine.break':['crystal',.21],'mine.pickup':['ore',.18],'mine.brew':['glass',.15],
   'mine.lamp':['valve',.14],'mine.winch':['ratchet',.19],'mine.gate':['hull',.15],
   'garden.pump':['valve',.15],'garden.sow':['soil',.13],'garden.water':['splash',.14],'garden.help':['pet',.13],
   'garden.mutate':['wet',.16],'garden.pick':['stem',.16],'garden.sell':['coins',.17],'garden.pack':['paper',.14],
   'garden.feed':['pet',.16],'garden.follow':['harness',.14],'lab.hatch':['wet',.20],'lab.forge':['hammer',.20],
   'lab.sell':['coins',.15],'lab.gift':['paper',.13],'lab.cook':['steam',.14],
   'city.build':['hammer',.20],'city.service':['ratchet',.17],'city.hire':['badge',.14],'city.claim':['coins',.18],
   'city.plan':['paper',.12],'photo.shutter':['shutter',.18],'photo.accept':['paper',.16],
   'ride.start':['motorstart',.15],'ride.complete':['bag',.16],'ride.board':['harness',.13],'pet.visit':['pet',.12],
   'ui.click':['click',.038],'world.step':['step',.075,.13]
 };
 function retire(g,now,fade=.22){
  if(!g)return;
  for(const v of g.loops){try{v.g.gain.cancelScheduledValues(now);v.g.gain.setTargetAtTime(0,now,fade);v.n.stop(now+fade*5)}catch{}}
  g.loops=[];
 }
 function buffer(q,id){
  const cache=graph.cache;let b=cache.get(id);if(b){cache.delete(id);cache.set(id,b);return b}
  const v=pcm(id);if(!v)return null;b=q.c.createBuffer(1,v.length,R);b.getChannelData(0).set(v);cache.set(id,b);
  while(cache.size>12)cache.delete(cache.keys().next().value);
  return b;
 }
 function state(q){
  if(graph?.q===q)return;
  if(graph)retire(graph,graph.q.c.currentTime,.06);
  graph={q,cache:new Map(),loops:[],key:'',events:[]};fxLive=new Set();last.clear();
 }
 function source(q,id,level,loop=false,pan=0){
  if(!q||q.c.state!=='running')return null;state(q);const b=buffer(q,id);if(!b)return null;
  const c=q.c,t=c.currentTime,n=c.createBufferSource(),g=c.createGain();n.buffer=b;n.loop=loop;
  const p=c.createStereoPanner?.();if(p){p.pan.value=pan;n.connect(g).connect(p).connect(q.events)}else n.connect(g).connect(q.events);
  g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(level,t,loop?.23:.009);
  n.onended=()=>{n.disconnect();g.disconnect();p?.disconnect();fxLive.delete(n)};
  n.start();return {n,g};
 }
 function choose(base){
  if(D.getElementById('pumpReview444')?.open)return explicit==='activity.cave'?'activity.cave':'activity.pump';
  if(D.getElementById('photoReview444')?.open)return 'activity.photo';
  const b=D.getElementById('ben444');if(b?.open)return ['fish','river'].includes(b.dataset.view)?'activity.fish':b.dataset.view==='garden'?'activity.garden':'activity.lab';
  if(D.getElementById('pho143')?.open)return 'activity.build';
  if(G.QDo99?.active){if(G.QDo99.riding)return 'activity.ride';const a=G.QDo99.state?.area;return sceneNames[a]||base}
  if(G.Q444StreetHub?.active)return ['street.riset','street.ocvo','street.cokhi','street.hamca'][G.Q444StreetHub.position?.zone]||base;
  if(D.getElementById('life72')?.open)return 'island08';
  return base;
 }
 function space(q,key,t){
  state(q);
  if(key!==graph.key){
   retire(graph,t,.21);graph.key=key;graph.events=[];next=t+2;
   const def=defs[key];if(def){
    G.Q98Foley?.hush();const a=source(q,def.bed[0],def.bed[1]*mix.bed,true,0),b=source(q,def.detail[0],def.detail[1]*mix.detail,true,0);
    graph.loops=[a,b].filter(Boolean)
   }
  }
  const def=defs[key];if(!def)return false;
  if(t>=next&&fxLive.size<3){
   const pan=(rnd()-.5)*1.2;
   const crowd=def.crowd&&q.motion.size<3&&rnd()<.37&&G.Q444StreetAudio?.crowd(q,'pho-'+(1+Math.floor(rnd()*3)),.10*mix.crowd,pan);
   if(!crowd){const id=def.events[Math.floor(rnd()*def.events.length)],v=source(q,id,.055*mix.incidental,false,pan);if(v)fxLive.add(v.n)}next=t+def.gap[0]+rnd()*(def.gap[1]-def.gap[0]);
  }
  return true;
 }
 function emit(id){
  if(D.hidden||typeof mute!=='undefined'&&mute)return false;
  const def=cue[id],q=G.Q444StreetAudio?.bus?.();if(!def||!q||q.c.state!=='running')return false;
  const t=q.c.currentTime;if(t-(last.get(id)??-999)<(def[2]||.045)||fxLive.size>=6)return false;
  last.set(id,t);const a=source(q,def[0],def[1]*mix.action);if(a)fxLive.add(a.n);return !!a;
 }
 function hush(){if(graph){retire(graph,graph.q.c.currentTime,.055);graph.key='';for(const n of fxLive)try{n.stop(graph.q.c.currentTime+.06)}catch{}}}
 G.Q444SFX=Object.freeze({scene:choose,space,emit,hush,setScene:id=>explicit=id,stats:()=>({scene:graph?.key,live:fxLive.size,loops:graph?.loops.length||0,cache:graph?.cache.size||0}),pcm,mix});
 G.addEventListener('shipper444.shift.closed.v1',()=>emit('ride.complete'));
})();

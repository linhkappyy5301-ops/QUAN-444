// 11.1 · Tiếng trong không gian. Every emitter sits at its own spot in the
// street: HRTF for left/right/behind, distance roll-off, and a wall between
// you and the source takes the top end away. One shared room per district.
// The murmur is synthesised syllables with Vietnamese-like tone glides and
// carries no words, no recording and no real voice.
(()=>{
 'use strict';
 const G=globalThis,D=document;
 if(!G.Q59Sound||G.Q30Sound)return;
 const ctxOf=()=>G.Q4Music?._M?.ctx?.state==='running'?G.Q4Music._M.ctx:typeof ac==='undefined'?null:ac;
 let q=null,seed=31337,nextGrowl=0,nextRoom='';
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const audible=()=>!mute&&!D.hidden&&mode!=='pause';

 // ---- Rooms: early slaps plus a filtered tail ----
 const rooms={hem:[.9,.42,5200],cho:[.55,.3,6400],ben:[1.5,.32,3600],cong:[2.6,.62,2300]};
 const placeOf=()=>{
  const t=Q4?.spec?.theme||'';
  return Q4?.zone===1||/^(ong|bom|loc|xa|lo81|phao81)$/.test(t)?'cong':/cho|bat/.test(t)?'cho':/cont|kenh|ben|lanh|kho/.test(t)?'ben':'hem';
 };
 function impulse(c,id){
  const [sec,,cut]=rooms[id],n=Math.round(sec*c.sampleRate),b=c.createBuffer(2,n,c.sampleRate);
  const k=1-Math.exp(-6.283*cut/c.sampleRate);
  for(let ch=0;ch<2;ch++){
   const d=b.getChannelData(ch);let low=0;
   for(let i=0;i<n;i++){low+=k*(rnd()*2-1-low);d[i]=low*Math.pow(1-i/n,2.6)*.5}
   for(let j=0;j<6;j++){const at=Math.floor((.009+j*.013*(1+sec*.3)+rnd()*.008)*c.sampleRate);if(at<n)d[at]+=(j%2?-1:1)*.55/(1+j)}
  }
  return b;
 }

 // ---- Murmur: glottal pulses through moving vowel formants ----
 // Six contours follow ngang, huyền, sắc, hỏi, ngã, nặng.
 const tones=[u=>1,u=>1-.2*u,u=>1+.28*u*u,u=>1-.24*Math.sin(3.14*u)+.05*u,u=>1+.2*u-.12*Math.exp(-((u-.45)**2)*90),u=>1-.26*u*u];
 const vowels=[[780,1250],[420,2050],[330,2350],[560,980],[380,760],[600,1700],[500,1450]];
 function babble(c,{base,seconds,air}){
  const rate=16000,n=Math.round(seconds*rate),out=new Float32Array(n);
  const band=()=>{let y1=0,y2=0;return (x,f,w)=>{const r=Math.exp(-3.1416*w/rate),y=(1-r)*x+2*r*Math.cos(6.2832*f/rate)*y1-r*r*y2;y2=y1;y1=y;return y}};
  const A=band(),B=band(),C=band();
  let t=.05,phase=0,f1=600,f2=1400;
  while(t<seconds-.35){
   const words=2+Math.floor(rnd()*5),drift=.94+rnd()*.14;
   for(let w=0;w<words&&t<seconds-.3;w++){
    const len=.13+rnd()*.12,tone=tones[Math.floor(rnd()*6)],v=vowels[Math.floor(rnd()*vowels.length)],hit=rnd()<.55?.02:0;
    const from=Math.floor(t*rate),m=Math.floor(len*rate),loud=.6+rnd()*.4;
    for(let i=0;i<m&&from+i<n;i++){
     const u=i/m,f=base*drift*tone(u)*(1-.05*w/words)*(1+.008*Math.sin(i*.0021));
     phase=(phase+f/rate)%1;
     f1+=(v[0]-f1)*.004;f2+=(v[1]-f2)*.004;
     const noise=rnd()*2-1,pulse=(phase<.4?Math.sin(phase*7.854):-.35*(1-phase))*(1-air)+noise*(.05+.5*air);
     const s=pulse+(u<.12?noise*hit*14:0);
     const env=Math.min(1,u*9)*Math.pow(Math.max(0,1-u),.55);
     out[from+i]+=(A(s,f1,95)*1.6+B(s,f2,140)*1.1+C(s,2700,260)*.35)*env*loud;
    }
    t+=len+.018+rnd()*.03;
   }
   t+=.22+rnd()*.75;
  }
  let peak=.001;for(const x of out)peak=Math.max(peak,Math.abs(x));
  const b=c.createBuffer(1,n,rate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=Math.tanh(out[i]/peak*1.3)*.8*Math.min(1,i/900,(n-i)/900);
  return b;
 }
 const cast=[{base:118,seconds:6.4,air:.12},{base:206,seconds:5.7,air:.16},{base:232,seconds:6.9,air:.2},{base:96,seconds:6.1,air:.1},{base:160,seconds:5.2,air:.72}];

 function growl(c){
  const rate=c.sampleRate,n=Math.round(1.1*rate),b=c.createBuffer(1,n,rate),d=b.getChannelData(0);
  let p=0,l=0;
  for(let i=0;i<n;i++){
   const u=i/n,f=62-22*u+9*Math.sin(i*.0011);p=(p+f/rate)%1;
   l+=.09*(((p*2-1)*(.7+.3*Math.sin(i*.017))+(rnd()*2-1)*.5)-l);
   d[i]=Math.tanh(l*2.4)*Math.sin(3.1416*Math.pow(u,.6));
  }
  return b;
 }
 function hum(c){
  const rate=c.sampleRate,n=rate*2,b=c.createBuffer(1,n,rate),d=b.getChannelData(0);
  for(let i=0;i<n;i++){const t=i/rate*6.28318;d[i]=.4*Math.sin(100*t)+.22*Math.sin(200*t)+.1*Math.sin(300*t)*(1+.5*Math.sin(3*t))+.05*Math.sin(700*t)}
  return b;
 }

 function build(c){
  const out=c.createGain(),wet=c.createGain(),room=c.createConvolver(),send=c.createGain(),cap=c.createDynamicsCompressor();
  out.gain.value=.9;wet.gain.value=.3;send.gain.value=.2;
  cap.threshold.value=-16;cap.ratio.value=5;cap.attack.value=.006;cap.release.value=.2;
  out.connect(cap);send.connect(room);room.connect(wet).connect(cap);cap.connect(c.destination);
  q={c,out,wet,room,send,cap,bank:{},spots:new Map(),irs:{},jobs:[()=>q.bank.growl=growl(c),()=>q.bank.hum=hum(c),...cast.map((v,i)=>()=>q.bank['noi'+i]=babble(c,v))]};
  const warm=()=>{if(!q||q.c!==c)return;q.jobs.shift()?.();if(q.jobs.length)G.requestIdleCallback?G.requestIdleCallback(warm,{timeout:1100}):setTimeout(warm,200)};
  setTimeout(warm,900);
 }
 function tap(node,c){ // Attacks, steps and hits share the same room.
  try{if(!q||q.c!==c)build(c);node.connect(q.send)}catch{}
 }
 function setRoom(id){
  if(id===nextRoom)return;nextRoom=id;
  q.room.buffer=q.irs[id]??=impulse(q.c,id);
  q.wet.gain.setTargetAtTime(rooms[id][1],q.c.currentTime,.2);
 }
 // One metre in the audio world is 26 world units. Screen right is +x, away is −z.
 const M=26,face=(x,y)=>[(IX*(x-player.x)+IY*(y-player.y))/M,(-IY*(x-player.x)+IX*(y-player.y))/M];
 function spot(key,buffer,{gain,loop=true,ref=2.4,roll=1.25,rate=1,offset=0}){
  const c=q.c,n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),p=c.createPanner(),s=c.createGain();
  n.buffer=buffer;n.loop=loop;n.playbackRate.value=rate;f.type='lowpass';f.frequency.value=9000;
  g.gain.value=0;g.gain.setTargetAtTime(gain,c.currentTime,.18);
  p.panningModel=G.U4?.touch||G.Q30Light?.level?'equalpower':'HRTF';p.distanceModel='inverse';p.refDistance=ref;p.rolloffFactor=roll;p.maxDistance=40;
  s.gain.value=.55;
  n.connect(f).connect(g).connect(p);p.connect(q.out);g.connect(s).connect(q.send);
  const e={key,n,f,g,p,s,gain,done:false};
  n.onended=()=>{drop(e)};n.start(c.currentTime,offset%Math.max(.1,buffer.duration));
  q.spots.set(key,e);return e;
 }
 function drop(e){if(e.done)return;e.done=true;q?.spots.delete(e.key);for(const x of [e.n,e.f,e.g,e.p,e.s])try{x.disconnect()}catch{}}
 function fade(e){if(e.dying)return;e.dying=true;const t=q.c.currentTime;e.g.gain.setTargetAtTime(0,t,.12);try{e.n.stop(t+.6)}catch{drop(e)}}
 function place(e,x,y,h=1.4){
  const t=q.c.currentTime,[a,b]=face(x,y),P=e.p;
  if(P.positionX){P.positionX.setTargetAtTime(a,t,.05);P.positionY.setTargetAtTime(h-1.4,t,.05);P.positionZ.setTargetAtTime(b,t,.05)}else P.setPosition(a,h-1.4,b);
  const wall=typeof visible==='function'&&!visible(player,{x,y});
  e.f.frequency.setTargetAtTime(wall?750:9000,t,.12);
  e.g.gain.setTargetAtTime(e.gain*(wall?.55:1),t,.15);
 }
 function people(){
  const out=[];
  for(const b of G.Q444LivingWorld?.state?.npcs||[]){
   const d=Math.hypot(b.x-player.x,b.y-player.y);
   if(d<330&&!b.lw?.gripped64&&!(b.lw?.panic>0))out.push([d,b]);
  }
  return out.sort((a,b)=>a[0]-b[0]).slice(0,G.U4?.touch?3:5).map(a=>a[1]);
 }
 const ids=new WeakMap();let count=0;
 const idOf=o=>{if(!ids.has(o))ids.set(o,++count);return ids.get(o)};
 function tick(){
  const c=ctxOf();
  if(!c||c.state!=='running'||typeof c.createPanner!=='function')return;
  if(!q||q.c!==c)build(c);
  const live=audible()&&mode==='play'&&player&&ldAccepted&&!G.Q444StreetHub?.active;
  const keep=new Set();
  if(live){
   setRoom(placeOf());
   const fighting=enemies.some(e=>!e.dead&&dist(e,player)<240)||boss&&!boss.dead&&boss.awake;
   for(const b of people()){
    const id=idOf(b),k='n'+id,v=id%cast.length,buf=q.bank['noi'+v];if(!buf)continue;
    keep.add(k);
    const e=q.spots.get(k)||spot(k,buf,{gain:.3,ref:1.6,roll:1.7,rate:.94+(id*37%13)/100,offset:id*1.73});
    e.gain=fighting?.1:.3;place(e,b.x,b.y,1.5);
   }
   const star=G.Q64Meteor?.state;
   if(star?.active&&star.entity&&q.bank.hum){keep.add('star');const e=q.spots.get('star')||spot('star',q.bank.hum,{gain:.34,ref:3,rate:1.9});place(e,star.entity.x,star.entity.y,1)}
   if(boss&&!boss.dead&&q.bank.hum){keep.add('boss');const e=q.spots.get('boss')||spot('boss',q.bank.hum,{gain:.26,ref:3.4,rate:.52});place(e,boss.x,boss.y,1.6)}
   if(q.bank.hum)for(const [i,l] of (ldLocations||[]).slice(0,2).entries()){keep.add('den'+i);const e=q.spots.get('den'+i)||spot('den'+i,q.bank.hum,{gain:.045,ref:1.2,roll:2});place(e,l.x,l.y,2.4)}
   // An enemy you cannot see yet gives itself away from its own direction.
   if(q.bank.growl&&c.currentTime>nextGrowl){
    const near=enemies.filter(e=>!e.dead&&!e.stun&&dist(e,player)<420).sort((a,b)=>dist(a,player)-dist(b,player));
    const e=near.find(e=>!visible(player,e))||near[Math.floor(rnd()*Math.min(3,near.length))];
    nextGrowl=c.currentTime+2.1+rnd()*2.6;
    if(e){const k='g'+count++,s=spot(k,q.bank.growl,{gain:.42,loop:false,ref:2.6,rate:.82+rnd()*.5});place(s,e.x,e.y,.8)}
   }
  }
  for(const [k,e] of q.spots)if(!live||!keep.has(k)&&k[0]!=='g'&&k[0]!=='c')fade(e);
 }
 setInterval(()=>{try{tick()}catch{}},120);
 // A short greeting from the person you are actually talking to.
 function hello(b){
  const c=ctxOf();if(!c||c.state!=='running'||!audible()||!q||!b)return;
  const v=idOf(b)%4,buf=q.bank['noi'+v];if(!buf)return;
  const e=spot('chao'+count++,buf,{gain:.5,loop:false,ref:3,offset:rnd()*3});
  place(e,b.x??player.x,b.y??player.y,1.5);try{e.n.stop(c.currentTime+1.1)}catch{}
 }
 if(typeof ldTryInteract==='function'){
  const talk=ldTryInteract;
  ldTryInteract=function(){
   const b=G.Q444LivingWorld?.nearResident?.()||ldNearby?.();
   const r=talk.apply(this,arguments);if(r&&b)hello(b);return r;
  };
 }
 function whoosh(up=true,vol=.12){ // Used by the entrance shot and the celebration.
  const c=ctxOf();if(!c||c.state!=='running'||mute)return;if(!q||q.c!==c)build(c);
  const t=c.currentTime,o=c.createOscillator(),g=c.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(up?46:150,t);o.frequency.exponentialRampToValueAtTime(up?92:38,t+.9);
  const f=c.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(180,t);f.frequency.exponentialRampToValueAtTime(1300,t+.5);f.frequency.exponentialRampToValueAtTime(120,t+1.3);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.16);g.gain.exponentialRampToValueAtTime(.0001,t+1.4);
  o.connect(f).connect(g);g.connect(q.out);g.connect(q.send);o.start(t);o.stop(t+1.45);o.onended=()=>{o.disconnect();f.disconnect();g.disconnect()};
 }
 function fanfare(){
  const c=ctxOf();if(!c||c.state!=='running'||mute)return;if(!q||q.c!==c)build(c);
  // Gong ngũ cung: D F G A C, struck bronze rather than a synth jingle.
  [[0,293.7],[.11,349.2],[.22,392],[.33,440],[.5,587.3],[.5,440],[.5,293.7]].forEach(([d,f])=>{
   for(const [m,a,l] of [[1,.1,1.5],[2.01,.045,.8],[2.76,.028,.42],[5.4,.012,.16]]){
    const t=c.currentTime+d,o=c.createOscillator(),g=c.createGain();o.frequency.value=f*m;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+l);
    o.connect(g);g.connect(q.out);g.connect(q.send);o.start(t);o.stop(t+l+.05);o.onended=()=>{o.disconnect();g.disconnect()};
   }
  });
 }
 G.Q30Sound={tap,tick,whoosh,fanfare,get state(){return {room:nextRoom,spots:q?[...q.spots.keys()]:[],bank:q?Object.keys(q.bank):[]}}};
})();

// Quận 444 · 5.9. Short original, non-musical cues on the game's unlocked SFX context.
// Hero order follows chars[]. No second audio context, network, timer or gameplay RNG.
(()=>{
 'use strict';
 const G=globalThis,voices=new Set(),last=new Map(),MAX=28;
 const gap={step:.105,land:.14,dash:.12,attack:.065,hit:.061,skill:.14,ult:.1,support:.14,evolve:.4,entry:.6,tape:.12,bell:.3,boss:.4,clear:.5};
 let audio=null,noise=null,serial=0;
 const limit=(v,a,b)=>Math.max(a,Math.min(b,v));
 function stop(){
  for(const src of voices){try{src.stop();src.disconnect()}catch{}}
  voices.clear();last.clear();
 }
 function ready(){
  return typeof mute!=='undefined'&&!mute&&typeof ac!=='undefined'&&ac?.state==='running'&&
   !G.document?.hidden&&!!ac.createBuffer&&!!ac.createBiquadFilter;
 }
 function prepare(c){
  if(audio===c)return;
  stop();
  const b=c.createBuffer(1,Math.ceil(c.sampleRate*.8),c.sampleRate),d=b.getChannelData(0);
  let r=444;
  for(let i=0;i<d.length;i++){r=Math.imul(r,1664525)+1013904223|0;d[i]=r/2147483648}
  audio=c;noise=b;
 }
 function cue(event,hero,o){
  const c=ac;prepare(c);
  const t=c.currentTime;
  // Simultaneous area hits share a contact accent. Leave headroom for skills.
  const key=event==='support'?event+hero:event;
  if(t-last.get(key)<gap[event])return false;
  if(event==='step'&&(o.speed<16||t-last.get('land')<.135||t-last.get('dash')<.13))return false;
  if(voices.size>=(event==='step'?14:event==='hit'||event==='attack'?21:MAX))return false;
  const area=o.stage??G.Q4Street?.scene?.()??0;
  const p=typeof player!=='undefined'?player:null;
  const dx=Number.isFinite(o.x)&&p?o.x-p.x:0,dy=Number.isFinite(o.y)&&p?o.y-p.y:0;
  const side=limit((dx*.96+dy*.28)/380,-.74,.74);
  let dest=c.destination;
  if(c.createStereoPanner&&Math.abs(side)>.04){
   const pan=c.createStereoPanner();pan.pan.value=side;pan.connect(dest);dest=pan;
  }
  const power=(o.strong?1.18:1)/(1+Math.hypot(dx,dy)*.0013);
  const detune=1+((++serial*7)%17-8)*.004;
  const first=voices.size;
  // All timing is absolute on the audio clock. A hit stop never delays a tail.
  function layer(type,delay,a,b,len,vol,rise=.002,q=.8){
   if(voices.size>=MAX)return;
   const at=t+delay,end=at+len,g=c.createGain(),hiss=type==='bandpass'||type==='lowpass';
   const src=hiss?c.createBufferSource():c.createOscillator();
   let filter=src;
   if(hiss){
    src.buffer=noise;filter=c.createBiquadFilter();filter.Q.value=q;src.connect(filter);
   }
   filter.type=type;filter.frequency.setValueAtTime(a*detune,at);
   if(a!==b)filter.frequency.exponentialRampToValueAtTime(b*detune,end);
   g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol*power,at+rise);
   g.gain.exponentialRampToValueAtTime(.00005,end);
   filter.connect(g);g.connect(dest);
   src.onended=()=>{voices.delete(src);src.disconnect();if(hiss)filter.disconnect();g.disconnect()};
   if(hiss)src.start(at,(serial%7)*.017);else src.start(at);
   src.stop(end+.004);voices.add(src);
  }
  const tone=(...args)=>layer('sine',...args);
  const air=(...args)=>layer('bandpass',...args);
  const thud=(at,vol,base=172)=>tone(at,base,50,.185,vol,.003);
  const shutter=at=>{
   air(at,3100,920,.038,.11);tone(at,990,370,.033,.031);
   air(at+.052,1450,4200,.045,.071);
  };
  function tape(at,v){
   if(area===1){
    // Hollow pipe. The second knock travels back from farther down the tunnel.
    [235,198].forEach((f,n)=>{
     const a=at+n*.232;
     tone(a,f*1.1,f,.202,.056*v);air(a,1450,1120,.04,.082*v);
     tone(a+.083,f*2.47,f*2.46,.136,.014*v);
    });
   }else if(area===2){
    // Bell with beating upper partials.
    tone(at,1460,1460,.485,.042*v);tone(at+.003,1466,1466,.402,.022*v);
    tone(at+.146,1840,1820,.35,.026*v);air(at,3980,2100,.038,.048*v);
   }else{
    [920,920,1160].forEach((f,n)=>{
     tone(at+n*.165,f*1.058,f,.135,.044*v);air(at+n*.165,3710,1800,.038,.059*v);
    });
   }
  }
  const crystal=limit((o.crystal??G.Q444Next?.state?.crystal??0)|0,0,2);
  const glass=[1036,697,854][crystal];
  switch(event){
   case 'step':case 'land':{
    const landing=event==='land',force=landing?1.65:limit((o.speed||150)/190,.39,1.14);
    const floor=o.material??['wet','metal','wood'][area];
    const foot=[148,178,194][hero]||155;
    tone(0,foot,63,landing?.15:.083,.026*force);
    if(floor==='metal'){
     air(.004,1930,535,.091,.038*force);
     tone(.011,451,446,.156,.008*force);
    }else if(floor==='wood'){
     layer('triangle',.01,273,184,.084,.013*force);
     air(0,1280,687,.058,.037*force);
    }else{
     air(.006,3550,640,landing?.22:.107,.044*force,.013);
     if(landing)air(.046,1520,4430,.14,.035,.028);
    }
    break;
   }
   case 'dash':
    air(0,470,3020,.145,.102,.039);air(.044,1700,210,.139,.097,.019);break;
   case 'attack':
    if(hero===0){
     // The jab snaps, the hook sweeps low and the uppercut rises before a
     // short release. A real body impact still comes from the hit event.
     const s=o.step||0;
     if(s===2){
      air(0,530,3410,.146,.111,.041);
      layer('triangle',.018,123,332,.103,.026);
      air(.079,2450,319,.156,.087,.012);
     }else if(s===1){
      air(0,2120,273,.157,.099,.022);
      layer('triangle',.012,175,59,.175,.034);
     }else{
      air(0,3590,566,.108,.086,.012);
      layer('triangle',.009,262,91,.103,.028);
     }
     if(o.strong&&s!==2)air(.053,1900,378,.153,.09);
    }else if(hero===1)shutter(0);
    else{
     layer('triangle',0,380,735,.057,.025);
     air(.012,4800,720,.135,.055,.009);
     tone(.019,glass*1.46,glass*1.392,.185,.018);
    }
    break;
   case 'hit':
    thud(0,o.strong?.066:.046,hero===0?213:175);
    if(hero===0)tone(.006,874,754,.095,.013);
    else if(hero===1)air(.009,2580,645,.082,.072);
    else{tone(.003,glass*1.87,glass*1.64,.145,.021);air(0,5100,1630,.064,.041)}
    break;
   case 'ult':
    // V cycles the photo or crystal for the other two leads.
    if(hero===1){air(0,3560,1210,.046,.087);air(.045,2340,765,.032,.063);break}
    if(hero===2){tone(0,glass,glass,.2,.032);tone(.025,glass*2.13,glass*2.13,.14,.012);break}
    for(let i=0;i<3;i++)air(.034*i,3780-i*380,365,.12,.082,.01);
    thud(.067,.072,237);tone(.075,638,587,.293,.026);break;
   case 'skill':case 'support':case 'evolve':{
    const large=event==='evolve';
    if(large){air(0,220,2440,.49,.102,.13);thud(.137,.076,286)}
    if(hero===0){
     // Bowed steel, two inharmonic partials and a passing pressure wave.
     layer('triangle',0,93,262,.232,.047,.045);
     air(0,424,3380,.22,.109,.075);air(.063,2400,237,.224,.124,.04);
     tone(.042,615,510,.37,.024);tone(.049,1013,947,.28,.016);
    }else if(hero===1){
     shutter(0);
     if(event==='support'){shutter(.18);break}
     // A second, reversed breath emerges after the mechanical shutter closes.
     air(.052,950,240,.49,.146,.138,2.3);
     layer('triangle',.052,83,197,.51,.048,.145);
     tone(.113,224,103,.54,.056,.09);air(.196,3600,615,.209,.034);
    }else{
     const f=event==='support'?1036:glass;
     air(0,3470,980,.25,.07,.025);
     tone(0,f*.503,f*.5,.539,.042);tone(.022,f,f,.478,.031);
     tone(.041,f*2.13,f*2.12,.386,.018);
     if(crystal===1&&event==='skill')thud(.044,.057,246);
     else tone(.092,f*1.487,f*1.494,.46,.017,.064);
    }
    break;
   }
   case 'entry':
    // Recorder transport and a quiet advance echo of the local tape.
    air(0,2130,730,.058,.095);air(.056,776,4680,.33,.042,.041);
    tape(.106,.47);break;
   case 'bell':
    for(const [i,f] of [1590,2070,1480,1810].entries()){
     const at=[0,.085,.31,.51][i];
     air(at,4000,1680,.022,.026);tone(at,f,f*.996,.54,.045-i*.007);
     tone(at,f*2.37,f*2.36,.27,.008);
    }break;
   case 'tape':tape(0,1);break;
   case 'boss':
    layer('triangle',0,108,38,.617,.049,.012);
    air(0,340,2100,.447,.094,.112);thud(.142,.064,235);break;
   case 'clear':
    air(0,750,3590,.19,.067,.029);
    tone(.058,660,661,.368,.028);tone(.157,990,988,.446,.021);break;
  }
  if(voices.size===first)return false;
  last.set(key,t);return true;
 }
 function play(event,hero=0,options={}){
  if(!ready()||!Object.prototype.hasOwnProperty.call(gap,event))return false;
  try{return cue(event,hero,options)}catch{return false}
 }
 // Preserve legacy sounds for older browsers and for every unrelated UI action.
 if(typeof sound==='function'){
  const prior=sound;
  sound=function(f,d,type,volume=.06){
   return prior(f,d,type,ready()&&G.Q59FX?.casting?.()?volume*.18:volume);
  };
 }
 if(typeof toggleMute==='function'){
  const toggle=toggleMute;
  toggleMute=function(){const r=toggle.apply(this,arguments);if(mute)stop();return r};
  const button=G.document?.getElementById?.('mute');
  if(button?.onclick)button.onclick=toggleMute; // game.js captured the original reference
 }
 G.document?.addEventListener?.('visibilitychange',()=>{if(G.document.hidden)stop()});
 G.Q59Sound={play,stop};
})();

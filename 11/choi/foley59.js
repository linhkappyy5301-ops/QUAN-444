// Quận 444 · 5.9. Short original, non-musical cues on the game's unlocked SFX context.
// Hero order follows chars[]. No second audio context, network, timer or gameplay RNG.
(()=>{
 'use strict';
 const G=globalThis,voices=new Map(),idle=[],last=new Map(),MAX=28;
 const gap={scanAir:.18,scanMark:.18,scanFile:.18,evade:.13,pin:.11,unpin:.11,welcome:.5,paper:.2,fan:.18,leaf:.08,step:.105,land:.14,dash:.12,attack:.065,hit:.052,pickup:.09,skill:.14,ult:.1,support:.14,evolve:.4,entry:.6,tape:.12,bell:.3,boss:.4,clear:.5,danger:.34};
 let audio=null,noise=null,mix=null,bed=null,duckUntil=0,seed=0x444076;
 const soft=()=>G.document?.body?.classList.contains('ui57-softCombat')===true;
 const field=()=>typeof mode!=='undefined'&&mode==='play';
 const limit=(v,a,b)=>Math.max(a,Math.min(b,v));
 // Keep pitch and sample offsets independent of combat rolls and saved maps.
 function vary(){
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;
  return (seed>>>0)/4294967296;
 }
 // Sources are one-shot by design. Reuse their filter, gain and stereo pan
 // nodes once an envelope ends, with at most MAX lanes per active context.
 function retire(src){
  const lane=voices.get(src);
  if(!lane)return;
  voices.delete(src);src.onended=null;src.disconnect();
  lane.filter?.disconnect();lane.g.disconnect();lane.pan?.disconnect();
  idle.push(lane);
 }
 function stop(){
  for(const src of voices.keys()){
   try{src.stop()}catch{}
   retire(src);
  }
  last.clear();duckUntil=0;
  if(bed){bed.gain.cancelScheduledValues(0);bed.gain.value=1}
 }
 function connect(src,side,hiss=false,priority=false){
  const output=priority?mix:bed;
  const lane=idle.pop()||{g:audio.createGain()};
  const g=lane.g;
  g.gain.cancelScheduledValues?.(0);
  if(hiss){
   const f=lane.filter??=audio.createBiquadFilter();
   f.frequency.cancelScheduledValues?.(0);
   src.connect(f);f.connect(g);
  }else src.connect(g);
  if(audio.createStereoPanner&&Math.abs(side)>.04){
   const node=lane.pan??=audio.createStereoPanner();
   node.pan.value=side;g.connect(node);node.connect(output);
  }else g.connect(output);
  voices.set(src,lane);src.onended=()=>retire(src);
  return lane;
 }
 // A memoryless soft knee preserves the leading edge of a punch. The
 // limiter belongs solely to these cues, never the score or street ambience.
 function bus(c){
  if(!c.createWaveShaper)return c.destination;
  const out=c.createWaveShaper(),curve=new Float32Array(1025);
  for(let k=0;k<curve.length;k++){
   const x=k/512-1;
   curve[k]=Math.abs(x)<=.32?x:Math.sign(x)*.32*(1+Math.tanh((Math.abs(x)-.32)/.32));
  }
  out.curve=curve;out.connect(c.destination);return out;
 }
 function context(){
  // Mobile Safari sometimes keeps only the music context running.
  const score=G.Q4Music?._M?.ctx;
  return score?.state==='running'?score:typeof ac==='undefined'?null:ac;
 }
 function ready(){
  const c=context();
  return typeof mute!=='undefined'&&!mute&&!G.document?.hidden&&
   c?.state==='running'&&!!c.createBuffer&&!!c.createBiquadFilter;
 }
 // Duy's open-jaw roar folds down into a slower throat rattle. Two irregular
 // pulse trains and turbulent air excite moving resonances. Cache the result
 // once, using a local seed so this never changes combat or encounter rolls.
 let roar=null;
 function makeBeast(){
  if(roar)return roar;
  const tau=2*Math.PI,rate=12000,out=new Float32Array(2*rate);
  let seed=44467,phase=0,sub=0,wander=0,tremor=0;
  function resonator(width){
   const r=Math.exp(-Math.PI*width/rate);
   let a=0,z=0;
   return (x,hz)=>{
    const y=(1-r)*x+2*r*Math.cos(tau*hz/rate)*a-r*r*z;
    const signal=y-z;z=a;a=y;return signal;
   };
  }
  const chest=resonator(132),jaw=resonator(210),teeth=resonator(515);
  for(let i=0;i<out.length;i++){
   const t=i/rate,n=(seed=Math.imul(seed,1664525)+1013904223|0)/2147483648;
   wander+=405/rate*(n-wander);
   const open=limit(Math.min(t/.145,(.92-t)/.59),0,1);
   const snarl=limit(Math.min((t-.72)/.26,(2-t)/.52),0,1);
   const f=49+67*open+14*snarl+78*wander+4*Math.sin(29*t)+3*Math.sin(11*t);
   phase=(phase+f/rate)%1;
   sub=(sub+f*(.546+wander)/rate)%1;
   tremor+=tau*(24+9*open+27*wander+3*Math.sin(8*t))/rate;
   const pulse=2*phase-1+1.45*(sub-.5);
   const rasp=.71+.27*Math.sin(tremor)+.15*Math.sin(tremor*1.61);
   const air=pulse*rasp+n*(.5+.45*open);
   const body=chest(air,155+105*open)+1.35*jaw(air,364+294*open+110*wander)
    +.62*teeth(air,1230+392*open);
   const level=open*(1-.44*t)+snarl*(.32+.05*Math.sin(17*t));
   out[i]=.29*level*Math.tanh(2.15*body);
  }
  return roar=out;
 }
 // Do the synthesis while the title screen is idle when possible.
 G.requestIdleCallback?.(makeBeast);
 function prepare(c){
  if(audio===c)return;
  stop();
  idle.length=0;
  if(mix&&mix!==audio?.destination)mix.disconnect();
  bed?.disconnect();
  mix=bus(c);
  // Duck the existing tails as well as new contact sounds during a warning.
  bed=c.createGain();bed.connect(mix);
  // One mono sound bank. The first 800 ms hold noise for the short
  // transients, the next two seconds hold the full transformation.
  const b=c.createBuffer(1,Math.ceil(c.sampleRate*2.81),c.sampleRate),d=b.getChannelData(0);
  let r=444;
  const offset=Math.round(c.sampleRate*.8);
  for(let i=0;i<offset;i++){r=Math.imul(r,1664525)+1013904223|0;d[i]=r/2147483648}
  const clip=makeBeast(),step=clip.length/(2*c.sampleRate);
  for(let i=0;i<2*c.sampleRate;i++){
   const x=i*step,j=x|0;
   d[offset+i]=clip[j]+((clip[j+1]||0)-clip[j])*(x-j);
  }
  audio=c;noise=b;
 }
 function cue(event,hero,o){
  const c=context();prepare(c);
  const t=c.currentTime;
  // Simultaneous area hits share a contact accent. Leave headroom for skills.
  const pickup=event==='pickup',impact=event==='hit';
  const kind=pickup?(o.kind==='health'?'health':o.kind==='blood'?'blood':'iron'):'';
  const key=pickup?event+kind:['support','evolve','skill','ult'].includes(event)?event+hero:event;
  // A pickup chord replaces the legacy beep. A merged pickup is handled
  // too, otherwise a stack of crystals would still fire a row of beeps.
  if(t-last.get(key)<gap[event])return pickup;
  if(event==='step'&&(o.speed<16||t-last.get('land')<.135||t-last.get('dash')<.13))return false;
  // Reserve space for the transformation, even during rapid multi-target hits.
  const urgent=event==='danger';
  // Leave two independent voices for a hazard even during transformation.
  const capacity=urgent?MAX:event==='evolve'?MAX-2:impact||pickup?MAX-3:MAX-6;
  if(voices.size>=(event==='step'?12:event==='attack'?18:capacity))return pickup;
  const area=o.stage??G.Q4Street?.scene?.()??0;
  const p=typeof player!=='undefined'?player:null;
  const dx=Number.isFinite(o.x)&&p?o.x-p.x:0,dy=Number.isFinite(o.y)&&p?o.y-p.y:0;
  const side=limit((dx*.96+dy*.28)/380,-.74,.74);
  const headroom=1/(1+.032*Math.max(0,voices.size-8));
  const level=(field()&&soft() ? (urgent ? .8 : .52) : 1)*(G.Q140Mix?.weight(c,event,o.strong)??1);
  const power=urgent?level:level*headroom*(o.strong?1.18:1)/(1+Math.hypot(dx,dy)*.0013);
  // One detune for the entire event preserves the pitch relationships of
  // the bell, shutter and glass layers. Impacts vary by at most 48 cents.
  const cents=impact?48:event==='attack'?35:pickup?12:24;
  const detune=2**((vary()-vary())*cents/1200);
  const first=voices.size;
  // All timing is absolute on the audio clock. A hit stop never delays a tail.
  function layer(type,delay,a,b,len,vol,rise=.002,q=.8){
   if(voices.size>=capacity)return;
   const at=t+delay,end=at+len,hiss=type==='bandpass'||type==='lowpass';
   const src=hiss?c.createBufferSource():c.createOscillator();
   const lane=connect(src,side,hiss,urgent),g=lane.g,filter=hiss?lane.filter:src;
   if(hiss){src.buffer=noise;filter.Q.value=q}
   filter.type=type;filter.frequency.setValueAtTime(a*detune,at);
   if(a!==b)filter.frequency.exponentialRampToValueAtTime(b*detune,end);
   g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol*power,at+rise);
   g.gain.exponentialRampToValueAtTime(.00005*level,end);
   g.gain.linearRampToValueAtTime(0,end+.003);
   if(hiss)src.start(at,Math.min(.18,Math.max(0,.79-len))*vary());else src.start(at);
   src.stop(end+.004);
  }
  const tone=(...args)=>layer('sine',...args);
  const air=(...args)=>layer('bandpass',...args);
  const thud=(at,vol,base=172)=>tone(at,base,50,.185,vol,.003);
  const shutter=(at,v=1)=>{
   // Mirror slap, metal catch and trailing curtain.
   air(at,3900,925,.045,.19*v);tone(at,760,311,.051,.057*v);
   air(at+.011,1180,785,.047,.115*v,.001,2.1);
   air(at+.058,1690,5130,.055,.155*v);
   tone(at+.061,1850,1320,.038,.031*v);
  };
  const chime=(at,f,v)=>{
   // Inharmonic glass partials and a detuned pair leave a beating tail.
   tone(at,f,f,1.04,.051*v);tone(at+.004,f*1.006,f*1.006,.93,.027*v);
   tone(at,f*2.16,f*2.16,.59,.023*v);
   tone(at+.011,f*3.72,f*3.72,.30,.009*v);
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
   case 'scanAir':
    // Dry mechanical return. Never play the resolved notes on a miss.
    air(0,1880,380,.078,.075);tone(.008,291,161,.089,.023);break;
   case 'scanMark':
    air(0,2200,980,.041,.071);tone(0,524,519,.103,.036);
    tone(.048,657,657,.136,.025);break;
   case 'scanFile':
    air(0,2200,980,.041,.071);tone(0,524,519,.103,.036);
    tone(.048,657,657,.136,.025);tone(.121,784,787,.28,.027);break;
   case 'evade':
    air(0,3100,640,.054,.07);tone(.008,884,655,.087,.042);break;
   case 'pin':case 'unpin':{
    const out=event==='unpin';
    air(0,2480,770,.034,.086);tone(0,331,210,.063,.043);
    tone(.042,out?440:660,out?330:661,.13,.027);break;
   }
   case 'welcome':
    // Resolve the pin's 660 Hz partial with a quiet brass response.
    for(const [i,f] of [440,660,784].entries()){
     const at=[0,.095,.236][i];
     tone(at,f,f*.998,.43,.035);tone(at+.003,2.31*f,2.3*f,.19,.008);
    }
    air(0,2150,540,.059,.069);break;
   // Palm on a stack of papers, followed by the clipped corners bouncing.
   case 'paper':
    thud(0,.14,192);tone(.008,247,109,.128,.049);
    air(0,1030,415,.127,.21,.004,.67);air(.02,4800,1200,.136,.106);
    air(.081,1700,3640,.087,.072);tone(.088,965,841,.065,.012);
    break;
   case 'fan':
    for(const at of [0,.085,.17]){
     air(at,1350,3670,.142,.067,.03);air(at+.043,3100,810,.12,.059);
     tone(at+.057,344,145,.066,.021);
    }
    break;
   case 'leaf':
    air(0,3600,600,.159,.085,.011);
    air(.046,900,4800,.128,.06,.027);
    break;
   case 'step':case 'land':{
    const landing=event==='land',force=landing?1.65:limit((o.speed||150)/190,.39,1.14);
    const floor=o.material??['wet','metal','wood'][area];
    const foot=[148,178,194,202,126][hero]||155;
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
    if(hero===4){
     for(const at of [0,.047,.097])air(at,1070,360,.12,.055,.013);
     tone(.022,207,89,.16,.028);break;
    }
    air(0,470,3020,.145,.102,.039);air(.044,1700,210,.139,.097,.019);break;
   case 'attack':
    if(hero===5){
     air(0,1430,4420,.095,.07,.008,1.7);
     layer('triangle',.017,186,73,.14,.028);break;
    }
    if(hero===3){
     // A blade cuts through air. In swallow form it whistles on the rise.
     air(0,4800,900,.113,.093,.012);
     tone(.008,o.strong?740:1510,o.strong?1870:1090,.105,.019);break;
    }
    if(hero===4){
     for(const at of [0,.037,.079])air(at,1740,680,.072,.061,.014,1.5);
     layer('triangle',.024,197,304,.112,.021);break;
    }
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
   case 'pickup':{
    // Blood pulses twice, iron rings against a second partial, health
    // resolves upward. No delay before the first contact on any material.
    if(kind==='health'){
     tone(0,349,392,.134,.037,.006);
     tone(.064,489,587,.228,.031,.012);
    }else if(kind==='blood'){
     tone(0,310,143,.119,.063,.003);tone(.088,418,246,.149,.037,.005);
     air(.009,1650,318,.09,.045,.013);
    }else{
     const chain=G.Q4J?.state;
     const step=chain?(chain.pickT>0?Math.min(6,chain.pickPitch+1):0):limit((o.count|0)-1,0,6);
     const f=[659,740,831,988,1109,1245,1319][step];
     tone(0,f*1.13,f,.156,.044);tone(.021,f*2.43,f*2.39,.126,.012);
     air(.001,4600,1920,.041,.041);
    }
    break;
   }
   case 'danger':{
    // Short rising doublet, dry and centered. Retain the shared soft limiter.
    const gain=bed.gain;
    gain.cancelScheduledValues(t);gain.setValueAtTime(1,t);
    gain.linearRampToValueAtTime(.43,t+.007);
    gain.setValueAtTime(.43,t+.138);gain.linearRampToValueAtTime(1,t+.245);
    duckUntil=t+.19;
    tone(0,835,814,.072,.059,.004);
    tone(.076,1249,1260,.092,.054,.004);
    break;
   }
   case 'hit':
    // Bé Hồng's ceramic chime and BRINGHEAVENTOYOU's drum rim used to
    // fall through to Linh's crystal sound, even on a normal contact.
    if(hero===6){
     air(0,1330,418,.053,.058);tone(.004,704,679,.115,.042);
     tone(.014,1402,1378,.079,.014);break;
    }
    if(hero===7){
     air(0,2100,750,.04,.082);thud(.002,.046,189);
     tone(.005,474,380,.064,.023);break;
    }
    if(hero===8||hero===9){
     // A delayed hit retains the form that cast it, even after Q has ended.
     const origin=o.form||G.Q1393Origin;
     const shifted=typeof over!=='undefined'&&over>0;
     const alt=hero===8?(origin==='an'||(origin!=='uni'&&shifted)):
       (origin==='spirit'||(origin!=='slime'&&shifted));
     // Calibrated on the same 300 ms window, before spatial attenuation.
     if(hero===8&&alt){air(0,2450,570,.056,.034);thud(.006,.0395,197)}
     else if(hero===8){air(0,3600,820,.044,.081);tone(.006,772,492,.08,.057)}
     else if(alt){tone(0,345,520,.096,.0525);tone(.016,691,1037,.08,.0185)}
     else {thud(0,.0365,150);tone(.012,210,425,.073,.020)}
     break;
    }
    // The heavy strike has a short dry crack and a lower body, distinct
    // from the unconfirmed swing. Avoid adding layers to the weakest hits.
    thud(0,o.strong?.090:.055,(hero===0?213:175)*(o.strong?.79:1));
    if(o.strong)air(.001,2640,285,.071,.094,.002,1.3);
    if(hero===5){air(.004,3360,540,.088,.064,.004,1.4);break}
    if(hero===3){air(0,3950,1750,.071,.062);tone(.009,1330,817,.081,.015);break}
    if(hero===4){air(.008,1340,281,.138,.075);tone(.014,294,137,.18,.018);break}
    if(hero===0)tone(.006,874,754,.095,.013);
    else if(hero===1)air(.009,2580,645,.082,.072);
    else{tone(.003,glass*1.87,glass*1.64,.145,.021);air(0,5100,1630,.064,.041)}
    break;
   case 'ult':
    if(hero===5){
     air(0,2620,303,.28,.118,.043);
     tone(.06,391,125,.23,.035);thud(.159,.065,135);break;
    }
    if(hero===3){
     air(0,605,4200,.182,.125,.052);air(.073,3100,392,.199,.124,.015);
     thud(.13,.062,235);tone(.094,1680,683,.14,.019);break;
    }
    if(hero===4){
     // Two knocks under the pavement and a scraping answer.
     thud(0,.074,130);thud(.115,.061,116);
     air(.085,432,1240,.43,.086,.13,2);
     layer('triangle',.143,118,68,.52,.046,.085);break;
    }
    // V cycles the photo or crystal for the other two leads.
    if(hero===1){air(0,3560,1210,.046,.087);air(.045,2340,765,.032,.063);break}
    if(hero===2){tone(0,glass,glass,.2,.032);tone(.025,glass*2.13,glass*2.13,.14,.012);break}
    for(let i=0;i<3;i++)air(.034*i,3780-i*380,365,.12,.082,.01);
    thud(.067,.072,237);tone(.075,638,587,.293,.026);break;
   case 'evolve':{
    // HQ form preview uses the same cast as support, never a borrowed bow.
    if(hero>=6&&hero<=9){
     const f=[704,189,494,332][hero-6];
     air(0,280,2750,.34,.085,.052);
     tone(.023,f*.5,f,.293,.051);tone(.11,f*1.5,f*1.52,.33,.024);break;
    }
    if(hero===5){
     // Two ringing bridge cables. A low answer travels under the deck.
     air(0,408,3270,.37,.086,.064);
     tone(.025,585,554,.47,.028);tone(.13,884,832,.46,.023);
     layer('triangle',.128,80,134,.41,.043,.073);
     thud(.244,.079,154);air(.238,3610,223,.49,.085,.036);
     thud(.39,.045,129);break;
    }
    if(hero===3){
     air(0,262,4060,.38,.103,.068);
     for(const at of [.04,.152,.281]){
      tone(at,970,2250,.09,.023,.009);
      tone(at+.053,2020,1120,.111,.019);
     }
     air(.323,4270,560,.33,.1,.018);thud(.33,.054,140);break;
    }
    if(hero===4){
     layer('triangle',0,83,165,.67,.056,.09);
     for(const at of [.018,.096,.173,.242,.298,.34])
      air(at,620+at*2300,1830-at*3000,.16,.076,.021);
     tone(.243,436,331,.59,.039);tone(.246,767,631,.41,.023);
     thud(.32,.078,170);break;
    }
    if(hero===0){
     const source=c.createBufferSource(),{g}=connect(source,side);
     source.buffer=noise;g.gain.setValueAtTime(headroom*level,t);
     source.start(t,.8);source.stop(t+2);
     thud(.035,.087,215);air(0,238,1790,.43,.089,.092);
    }else if(hero===1){
     shutter(0,1.41);shutter(.214,1.26);
     air(.085,772,2090,.13,.065,.043,2.9);
     air(.291,1840,372,.30,.087,.08,2.4);
     layer('triangle',.291,295,110,.30,.024,.08);
    }else{
     chime(0,glass*.75,1.04);chime(.09,glass*1.125,.87);chime(.21,glass*1.5,.72);
     air(.022,422,5210,.47,.096,.13);
    }
    break;
   }
   case 'skill':case 'support':{
    if(hero>=6&&hero<=9){
     // Support from an off-field hero carries their own material.
     const f=[704,189,494,332][hero-6];
     air(0,1920,570,.086,.068);
     tone(.009,f*.78,f,.17,.035);tone(.046,f*1.5,f*1.5,.211,.021);break;
    }
    if(hero===5){
     layer('triangle',0,253,94,.29,.037,.017);
     air(.01,384,3190,.217,.079,.025,1.7);
     tone(.07,584,548,.321,.023);break;
    }
    if(hero===3){
     air(0,3480,193,.26,.11,.032);
     layer('triangle',.061,260,113,.223,.036);
     tone(.128,1280,1450,.117,.014);break;
    }
    if(hero===4){
     // Brass lantern latch with the low breath of the fire underneath.
     air(0,1980,745,.051,.108);tone(.011,467,438,.41,.029);
     tone(.019,883,854,.24,.015);air(.034,276,1630,.36,.095,.084);
     thud(.054,.056,156);break;
    }
    if(hero===0){
     // Bowed steel, two inharmonic partials and a passing pressure wave.
     layer('triangle',0,93,262,.232,.047,.045);
     air(0,424,3380,.22,.109,.075);air(.063,2400,237,.224,.124,.04);
     tone(.042,615,510,.37,.024);tone(.049,1013,947,.28,.016);
    }else if(hero===1){
     shutter(0,1.2);
     if(event==='support'){shutter(.18,.92);break}
     // A second, reversed breath emerges after the mechanical shutter closes.
     air(.052,950,240,.49,.146,.138,2.3);
     layer('triangle',.052,83,197,.51,.048,.145);
     tone(.113,224,103,.54,.056,.09);air(.196,3600,615,.209,.034);
    }else{
     const f=event==='support'?1036:glass;
     air(0,3470,980,.25,.07,.025);
     tone(0,f*.503,f*.5,.539,.042);chime(.022,f,.81);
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
   if(field()){
    if(soft())volume*=.52;
    if(typeof active!=='undefined'&&(active===8||active===9))volume*=.62;
    if(duckUntil&&audio?.state==='running'&&audio.currentTime<duckUntil)volume*=.43;
   }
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
 G.Q59Sound={play,stop,hasImpact:()=>ready()&&!!G.Q59FX};
})();

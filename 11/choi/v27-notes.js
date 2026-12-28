// PHỈ THÚY · Bring Heaven to You. 96 BPM, 16 beats. All sounds are synthesized here.
window.Q27Notes = (() => {
  'use strict';
  const T = 60 / 96, S = T * .557, R = 24000, tau = Math.PI * 2;
  const { sin, exp, min, max, abs, tanh } = Math;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const scale = n => 2 ** (n / 12);
  let ac, volume, master, room, muted = false, last = 0, jab = 0, rand = 44427;
  const bank = Object.create(null), live = new Set();
  const noise = () => (rand = Math.imul(rand, 1664525) + 1013904223 >>> 0) / 2147483648 - 1;

  // A small instrument bank, reused by the sequencer and by all seven attacks.
  function make(key, length, voice) {
    const n = Math.round(R * length), b = ac.createBuffer(1, n, R), out = b.getChannelData(0);
    let slow = 0, mid = 0, prev = 0;
    for (let i = 0; i < n; i++) {
      const t = i / R, a = noise();
      slow += .07 * (a - slow); mid += .39 * (a - mid);
      out[i] = voice(t, a - prev, mid - slow, slow) * min(1, i / 34, (n - 1 - i) / 480);
      prev = a;
    }
    bank[key] = b;
  }
  function instruments() {
    make('kick', .46, (t, x, m) => {
      const p = tau * (46 * t + 2.8 * (1 - exp(-50*t)) + .39 * (1 - exp(-350*t)));
      return tanh(1.6 * sin(p) + .28 * sin(p*2)) * exp(-10.4*t) + .65*m*exp(-180*t);
    });
    make('clap', .244, (t, x, m) => {
      const flick = t < .028 ? .43 + .17 * sin(668*t) : .37;
      return .52 * sin(tau * (181*t + .69*(1-exp(-80*t)))) * exp(-28*t)
        + (.32*x + .92*m) * flick * exp(-13*t) + .34*m*exp(-48*abs(t-.026));
    });
    make('tick', .105, (t, x) => (.38*x + .16*sin(40820*t)*sin(29113*t)) * exp(-45*t));
    make('hat', .25, (t, x, m) => (.28*x + .18*m + .09*sin(35020*t)) * exp(-13*t));
    make('rim', .144, (t,x,m) => (sin(3670*t)*.47 + .21*sin(9210*t) + .59*m) * exp(-43*t));
    make('sub', 1.1, t => {
      const p = tau * (55*t + .095*(1-exp(-81*t)));
      return tanh(.9*sin(p)+.34*sin(2*p)+.18*sin(3*p)+.14*sin(4*p)*exp(-9*t)) * exp(-1.7*t);
    });
    make('pluck', .825, (t,x,m) => {
      // Tight upward grace note, followed by the pitch slowly settling.
      const p = tau*440*(t-.00094*(1-exp(-43*t)))+.048*sin(35*t);
      return (.56*sin(p)+.23*sin(p*2.002)+.18*sin(p*3.011)*exp(-6*t)+.21*m*exp(-56*t))*exp(-6.6*t);
    });
    make('glass', 1.72, t => {
      const p=tau*880*t;
      return (.45*sin(p)+.19*sin(1.0035*p))*exp(-2.65*t)
        + (.23*sin(p*2.739)+.12*sin(p*4.071)+.08*sin(p*5.912))*exp(-10*t);
    });
    make('hymn', 2.75, (t,x,m,z) => {
      const p=tau*220*t+.064*sin(31*t), breath=min(1,t*8)*(1-exp(-16*t));
      // Drawbar 8′ + 4′, a quiet fifth, two detuned choir voices.
      return breath*exp(-.63*t)*(.36*sin(p)+.2*sin(p*.996)+.19*sin(p*1.005)
        +.14*sin(p*2)+.09*sin(p*3)+.11*sin(p*4.004)+.034*sin(p*6.01)+.036*z);
    });
    make('air', .43, (t,x,m,z) => sin(Math.PI*t/.43)**2 * (.54*z+.22*m+.14*sin(tau*(150*t+1060*t*t))));
    make('snap', .262, (t,x,m,z) => tanh((1.1*m+.4*x)*exp(-36*t) + (.74*sin(tau*(84*t+1.9*(1-exp(-55*t))))+.7*z)*exp(-16*t)));
  }
  function connectRoom() {
    const bus=ac.createGain(), wet=ac.createGain();
    bus.connect(master);
    // Two short stereo reflections. No feedback survives a pause.
    for (const [time, pan] of [[T*.496, -.79],[T*.756,.79]]) {
      const d=ac.createDelay(1), g=ac.createGain(), f=ac.createBiquadFilter();
      d.delayTime.value=time;g.gain.value=pan<0?.17:.11;f.type='lowpass';f.frequency.value=3400;
      wet.connect(f);f.connect(d);d.connect(g);
      if (ac.createStereoPanner) {
        const s=ac.createStereoPanner();s.pan.value=pan;g.connect(s);s.connect(bus);
      } else g.connect(bus);
    }
    room = {bus,wet};
  }
  let pulseLevel = .22, awake = false;
  function resume(clock) {
    try {
      if (!ac || ac.state==='closed') {
        if (!clock || clock.state!=='running') return; ac=clock;
        volume=ac.createGain();volume.gain.value=muted?0:pulseLevel;volume.connect(ac.destination);
        const lim=ac.createDynamicsCompressor();
        lim.threshold.value=-12;lim.knee.value=6;lim.ratio.value=8;
        lim.attack.value=.003;lim.release.value=.115;lim.connect(volume);
        master=ac.createGain();master.connect(lim);connectRoom();instruments();
      }
      awake=true;
    } catch (_) { ac=null; }
  }
  function mute(b,level=pulseLevel) {
    if(muted===!!b&&level===pulseLevel)return;
    pulseLevel=level;muted=!!b;
    if (ac && volume) {
      volume.gain.cancelScheduledValues(ac.currentTime);
      volume.gain.setTargetAtTime(muted?0:pulseLevel, ac.currentTime, .007);
    }
    return muted;
  }
  function hush() {
    if(!awake||!ac)return;
    awake=false;
    const now=ac.currentTime, old=room, stop=now+.016;
    old.bus.gain.setValueAtTime(1,now);
    old.bus.gain.linearRampToValueAtTime(0,stop);
    for (const node of live) {try{node.stop(stop)}catch(_){}}
    live.clear(); jab=0; last=0; connectRoom();
    setTimeout(()=>{old.bus.disconnect();old.wet.disconnect()},40);
  }
  let accentGain=1;
  function hit(id,t,gain,ratio=1,len=0,space=false){
    gain*=accentGain;
    const n=ac.createBufferSource(),g=ac.createGain();
    n.buffer=bank[id];n.playbackRate.value=ratio;
    g.gain.setValueAtTime(gain,t);
    if(len){
      g.gain.setValueAtTime(gain,t+len*.78);
      g.gain.linearRampToValueAtTime(0,t+len);
    }
    n.connect(g);g.connect(room.bus);if(space)g.connect(room.wet);
    live.add(n);
    n.onended=()=>{live.delete(n);n.disconnect();g.disconnect()};
    n.start(t);if(len)n.stop(t+len+.003);
  }
  // Em9, Cmaj9, Am9, B7sus. Gently different colour on the turnaround.
  const chords=[[55,59,62,66],[52,55,59,62],[55,59,60,64],[54,57,59,64]];
  const root=[40,36,45,35];
  const melody=[76,0,74,71, 67,69,0,71, 72,0,76,79, 78,74,0,71];
  const grace=[0,69,0,74, 0,71,76,0, 0,74,0,0, 0,71,69,75];
  const tone=(m,t,amt=.11,glass=false)=>hit(glass?'glass':'pluck',t,amt,scale(m-(glass?81:69)),0,true);
  const choir=(bar,t,level,len,stagger=.01)=>chords[bar].forEach((note,k)=>hit('hymn',t+k*stagger,level,scale(note-57),len,true));

  function schedule(index,delay=0,masked=false){
    if(!ac)return;
    const i=((index|0)%16+16)%16,j=i%4,bar=i>>2,t=ac.currentTime+max(0,+delay||0);
    last=i;
    hit('tick',t,.078+(j===0?.02:0),1+j*.012);
    hit(i%8===7?'hat':'tick',t+S,.06+(i&1)*.017,1.12);
    if(!j || i===6 || i===14)hit('kick',t,.52);
    if(j===1 || j===3){
      hit('clap',t+.014,.395); hit('rim',t+.029,.115,bar===3?1.18:.91);
      if(i===7 || i===15)hit('clap',t+S+.128,.114,1.22);
    }
    if([1,2,5,8,10,13].includes(i))hit('kick',t+S,.34,.972);
    if(i===3||i===11)hit('rim',t+S,.136,1.35);
    if(j===0 || j===2){
      const note=root[bar]+((j===2&&bar!==2)?7:0);
      hit('sub',t+.047,.27,scale(note-33),T*(j?1.03:1.48));
      if(!j||masked)choir(bar,t+.012,masked?.078:.053,T*(masked?2.32:2.08));
    }
    if(j===3)hit('sub',t+S,.183,scale(root[(bar+1)%4]-32),.265);
    if(melody[i])tone(melody[i],t+.006,masked?.082:.154);
    if(grace[i])tone(grace[i],t+S,.092);
    if(masked){
      const top=[88,83,86,90, 91,88,86,83, 81,84,88,91, 90,86,83,87];
      tone(top[i],t+.04,.119,true);
      if(i%4===2)tone(top[i]+5,t+S,.069,true);
    }
  }
  function fx(key,masked=false,perfect=false){
    if(!ac)return;
    accentGain=window.Q140Mix?.side(ac,'lead')??1;
    try{return gestures(key,masked,perfect)}finally{accentGain=1}
  }
  function gestures(key,masked,perfect){
    if(!ac)return;
    const t=ac.currentTime+.002,b=last>>2,a=masked?1.1:1;
    switch(key){
      case 'j':
        hit('snap',t,.321*a,[1.16,1.37,.84][jab++%3]);hit('rim',t+.018,.14*a,1.14);
        if(masked)tone(chords[b][jab%4]+24,t+.02,.125,true);break;
      case 'l':
        hit('air',t,.5,.74); hit('air',t+.116,.24,1.23);
        [67,71,76,79,83,88].forEach((n,i)=>tone(n,t+i*T/8,.17,i>2));break;
      case 'k':
        hit('air',t,.42,1.32);hit('tick',t+.094,.12,1.28);
        if(masked)tone(88,t+.068,.11,true);break;
      case 'u':
        for(let k=0;k<4;k++){
          hit('sub',t+k*T*.5,.22*a,scale(root[b]-33),.294);
          hit('rim',t+k*T*.5,.14*a,.74+k*.14);
        }
        hit('air',t,.29,.78);break;
      case 'i':
        hit('air',t,.36,1.46);choir(b,t,.135*a,1.04,.019);
        [88,83,79,76].forEach((n,i)=>tone(n,t+i*.046,.137,true));
        hit('kick',t+.18,.459,.84);hit('snap',t+.176,.24,.87);break;
      case 'q':
        hit('kick',t,.46,.77);hit('air',t,.51,.63);
        [64,67,71,74,78,83,88].forEach((n,i)=>tone(n,t+i*.074,.172,i>2));
        choir(0,t,.157,2.38,.054);hit('kick',t+T,.52,.97);hit('clap',t+T+.022,.24);
        break;
      case 'hit':hit('snap',t,.41,.61);hit('clap',t+.017,.173,.56);return;
      case 'end':
        [71,78,79,83,88].forEach((n,i)=>tone(n,t+i*T*.25,.207,true));
        choir(0,t,.116,2.16,.063);hit('sub',t+T,.21,scale(7),.6);return;
      default:return;
    }
    if(perfect){tone(83,t+.038,.13,true);tone(88,t+.118,.122,true)}
  }
  return Object.freeze({resume,mute,hush,schedule,fx,get playing(){return awake}});
})();

// Bring Heaven to You · 96 bpm. Ivory, soot, damaged brass and oxidised silver.
window.Q27Organ=function(c,x,y,s,t,kind,mask=false){
 const rise=kind==='rise'
 if(t<0||t>=(rise?10:1.25))return
 const {abs,cos,sin,PI}=Math,T=2*PI,k='#201912',ink='#100e0c',wax='#e2c697',bone='#fff3ce',gold='#bb8a47',jade='#8ed9c6'
 const f=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),ease=(a,b)=>{let q=f(a,b);return q*q*(3-2*q)}
 function poly(p,col,st,n=1){
  c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
  if(col){c.closePath();c.fillStyle=col;c.fill()}
  if(st){c.strokeStyle=st;c.lineWidth=n;c.stroke()}
 }
 const l=(p,col,n=1)=>poly(p,null,col,n)
 function ring(x0,y0,a,b,col,w=1,fill=null){
  c.beginPath();c.ellipse(x0,y0,a,b,0,0,T)
  if(fill){c.fillStyle=fill;c.fill()}
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 function star(a,b,v,clr=bone){poly([a,b-v*2,a+v*.3,b-v*.32,a+v,b,a+v*.29,b+v*.28,a,b+v*2,a-v*.22,b+v*.24,a-v,b,a-v*.25,b-v*.29],clr)}
 function shine(cx,cy,r,col){
  let h=c.createRadialGradient(cx,cy,0,cx,cy,r);h.addColorStop(0,col);h.addColorStop(1,'#6dffde00')
  c.fillStyle=h;c.fillRect(cx-r,cy-r,2*r,2*r)
 }
 function feathers(expand,breath){
  // Ivory naturals are broad tips, sharps pivot from the root.
  for(let d of [-1,1]){
   c.save();c.scale(d,1);c.translate(18,-74);c.rotate(.62*(1-expand)+breath)
   for(let j=0;j<7;j++){
    let q=j/6,z=(63+57*q)*(1+q*.31),a=(.52-1.32*q)*expand,w=8+4*q
    c.save();c.rotate(a);c.translate(4,-3*j)
    poly([2,1,z*.52,-w*.55,z-7,-w,z,-w*.42,z-3,w*.54,z-19,w,z*.41,w*.58],wax,ink,3.3)
    poly([9,0,z-4,-w*.2,z-5,w*.45,z-19,w,z*.42,w*.53],'#b18d5c')
    poly([z*.44,0,z-11,-w+2,z-4,-w*.35,z-16,0],bone)
    l([z-10,-w*.71,z-16,w*.46],gold,1.75)
    l([z-26,-2,z-37,2,z-32,-1,z-48,3],'#755739',1.3)
    if(j!==2&&j!==6){
     poly([8,-2,z*.6,-w,z*.67,-w*.6,z*.64,0,7,5],ink,k,1)
     l([19,-1,z*.57,-w+2,z*.62,-w*.53],'#71604b',1.9)
    }
    c.restore()
   }
   for(let j=0;j<4;j++){
    c.beginPath();c.arc(-7,-6,45+j*2.6,-1.35,.74);c.strokeStyle=j===2?bone:gold;c.lineWidth=j===2?1:1.7;c.stroke()
   }
   poly([4,-26,26,-33,41,-26,29,-20,42,-15,20,-10,29,-5,35,10,10,8,5,22,1,0],k,gold,2)
   ring(21,-15,10,10,gold,2,ink);star(21,-15,4,jade)
   c.restore()
  }
 }
 c.save();c.lineJoin='round';c.lineCap='round';c.translate(x,y)
 if(rise){
  c.scale(s,s)
  const a=ease(0,.54),b=1-ease(.59,1.2),h=1-ease(9.4,10),m=a*b
  const breath=sin(t*T/.625/4)
  c.globalAlpha*=ease(0,.22)*h
  if(m>0){
   shine(0,-95,189,'#ffe7a688')
   ring(0,-100,101,101,gold,1.6)
   for(let j=0;j<24;j++){
    let v=(j+.5)*T/24,z=108+34*sin(j*13+t*4)
    l([cos(v)*93,-100+sin(v)*93,cos(v)*z,-100+sin(v)*z],j%3?'#c793488c':bone,j%3?1:2)
   }
  }
  c.save();c.translate(0,-74);let w=(.64+.49*b+.017*breath)*(.14+.86*a)*h
  c.scale(w,w);c.translate(0,74)
  feathers(a*h,.047*breath)
  c.restore()
  if(t<1.3)for(let j=0;j<16;j++){
   let v=f(.17+j%4*.06,1.3)
   star((j%2?1:-1)*(45+91*v+26*sin(11*j)), -52-156*v+31*cos(j*29),sin(PI*v)*(j%4?3:6),j%4?bone:jade)
  }
 }else{
  // Ring matches the real damage radius. Its outer edge is independent of avatar scale.
  const radius=mask?180:135,span=radius/135,q=f(0,.625),u=f(.625,1.25)
  c.scale(span,1)
  c.globalAlpha*=ease(0,.095)*(1-ease(1.01,1.25))
  ring(0,0,135,21,mask?jade:gold,2,'#17130f8f')
  ring(0,0,129,18,'#cfad77',1)
  if(t<.625){
   ring(0,0,125-109*q,17-14*q,bone,2)
   for(let j=0;j<20;j++){
    let a=T*j/20,bright=j<20*q
    l([cos(a)*119,sin(a)*15,cos(a)*132,sin(a)*20],bright?bone:'#897047',bright?3:1)
   }
   for(let j=-4;j<=4;j++){
    let g=1-abs(j)/5,z=74+140*g
    l([j*24,-6,j*24,-z*q],mask?'#abf1e066':'#f5d79450')
    star(j*24,-z*q,3+g*2,mask?jade:bone)
   }
   shine(0,-15,70,'#ffe8b581')
  }else{
   let b=1-ease(.8,1.21),p=(1-ease(.625,.84)),lift=ease(.625,.755)
   shine(0,-74,152,'#f5c88479')
   if(mask){
    ring(0,-117,101,101,jade,1.1)
    for(let j=0;j<7;j++)star(101*cos(PI*j/6),-117-101*sin(PI*j/6),j%2?5:3)
   }
   for(let d of [-1,1]){
    c.save();c.scale(d,1)
    for(let j=0;j<5;j++){
     let a=(.2+j*.12)*(1-u*.35),v=(106+55*u+16*j)*(p*.26+.74)
     c.save();c.translate(30,-15);c.rotate(-a)
     poly([0,0,v*.68,-14,v,-13,v*.82,-6,v*.98,-4,v*.45,3],j%2?'#ecc68391':'#fff3d4a8',mask?jade:gold,1)
     c.restore()
    }
    c.restore()
   }
   for(let j=-4;j<=4;j++){
    const a=abs(j),z=(202-a*33+15*(a%2))*(.62+.38*lift)*(mask?1.1:1)*b
    if(z<20)continue
    c.save();c.translate(j*23,-1)
    poly([-11,0,-11,-z+9,-3,-z,9,-z-2,11,-z+4,11,-3,8,0],wax,ink,2)
    poly([-10,0,-10,-z+10,-5,-z+7,-3,-46,-5,-3],'#937448')
    l([6,-4,6,-z+6],bone,3)
    poly([-8,-z+11,9,-z+1,9,-z+10,-8,-z+18],k,ink,1)
    l([-9,-z+21,9,-z+14],gold,2)
    let h=z*.48
    poly([-8,-h+6,0,-h-6,7,-h+5,7,-10,-8,-10],k,gold,1.6)
    l([-5,-h+8,-5,-19],'#827260',1.5)
    l([-10,-8,10,-8],gold,2)
    if(a<3)star(0,-z-8,4,mask?jade:bone)
    c.restore()
   }
   let v=Math.sqrt(u)
   ring(0,0,33+119*v,4+22*v,'#ffe6ada5',3-2*v)
   for(let j=0;j<32;j++){
    let a=PI*(j+.4)/32,r=(62+66*abs(sin(j*41)))*v
    star(cos(a)*r,-sin(a)*r*1.8-7+48*v*v,(1-u)*(j%4?2:6),j%3?bone:mask?jade:gold)
   }
   shine(0,-34,87,'#fff1c7ad')
  }
 }
 c.restore()
}
;

/* Chuyến đò 0 giờ • tiếng chuông, giấy, mái chèo và bước chân. */
(function () {
  'use strict';
  let engine, context, muted=false, paused=false;

  const hz=n=>440*2**((n-69)/12), tau=2*Math.PI, rate=24000;

  // Each instrument is struck once into an in-memory sample. Keep sound
  // generation off the critical path during play and render bends at audio rate.
  // 14.7.9: mỗi nhạc cụ là một nhịp, không dồn hơn 100 ms vào đúng lúc bấm vào phố.
  function* atelier(c) {
    let seed=673544;
    function noise() {seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1}
    const bank={};
    function body(name,n,len,attack,modes,extra) {
      const buf=c.createBuffer(1,Math.ceil(len*rate),rate), v=buf.getChannelData(0), N=v.length, f=hz(n);
      for(const [ratio,level,decay,phase=0] of modes) {
        const a=tau*f*ratio/rate, d=Math.exp(-1/(decay*rate)), co=2*Math.cos(a)*d, dd=d*d;
        let p=level*Math.sin(phase), q=level*Math.sin(phase-a)/d;
        for(let i=0,m=Math.min(N,Math.ceil(decay*6*rate));i<m;i++){
          v[i]+=p; const s=p*co-q*dd; q=p; p=s;
        }
      }
      if(extra)extra(v,noise);
      let max=.01;
      for(let i=0;i<N;i++){
        v[i]*=Math.min(1,i/(attack*rate),(N-i)/Math.min(N*.2,rate*.12));
        max=Math.max(max,Math.abs(v[i]));
      }
      for(let i=0;i<N;i++)v[i]/=max;
      bank[name]={buf,n};
    }
    function air(level,fall,smooth,low,slow=0) {
      return (v,r)=>{
        let a=0,b=0,e=slow?0:level;
        const d=Math.exp(-1/(fall*rate)), delay=slow*rate;
        for(let i=0;i<v.length;i++){
          a+=smooth*(r()-a); b+=low*(a-b);
          if(i<delay)e+=level/delay; else e*=d;
          v[i]+=(a-b)*e;
        }
      };
    }
    yield;body('tranh',69,2.7,.0018,[
      [1,1,.70],[1.002,.35,.64],[2.001,.70,.38],[3.008,.44,.45,1.2],
      [4.015,.22,.22],[5.029,.15,.16],[6.06,.19,.10,2],[8.09,.13,.045],[11.2,.1,.03]
    ],air(.42,.016,.83,.21));
    yield;body('bau',69,4,.064,[
      [1,1,5],[2,.23,2],[3,.05,1.1],[4,.016,1],[5,.014,.4]
    ]);
    yield;body('piano',62,5.1,.004,[
      [1,.58,1.21],[.9988,.55,1.04],[1.0017,.49,1.22],[2.002,.54,.79],[1.999,.33,.64,1.7],
      [3.004,.31,.54],[4.013,.18,.39,1],[5.03,.065,.33],[6.04,.07,.25],[7.085,.06,.15]
    ],air(.22,.019,.38,.07));
    yield;body('bass',38,5,.012,[[1,1,1.5],[2,.49,.72],[3,.16,.35],[4,.1,.28,2],[6,.055,.14]]);
    yield;body('bow',55,6,.35,[
      [.995,.38,7],[1,.55,6,2],[1.004,.42,5],[2.001,.22,4],[1.99,.12,6,2],
      [3.009,.12,4,1],[3.001,.07,3],[3.988,.036,2],[5.01,.02,2]
    ]);
    yield;body('ferry',38,3.8,.41,[
      [1,.3,8],[1.007,.26,4],[1.49,.43,4],[2,.45,3],[2.013,.36,5,2],
      [3.002,.28,4],[3.98,.17,3],[4.46,.17,3],[5,.05,5]
    ],air(.18,1.7,.11,.02,.4));
    yield;body('bronze',64,4.6,.002,[
      [.502,.25,1.52],[1,1,1.3],[1.006,.35,1],[1.197,.23,.8],[1.5,.36,.52],
      [2.014,.29,.48],[2.71,.29,.51],[3.25,.22,.24],[4.17,.15,.13],[5.38,.1,.14]
    ],air(.18,.038,.7,.06));
    yield;body('gong',43,3.9,.028,[
      [1,.90,.97],[.986,.7,.90],[1.122,.57,.83],[1.99,.37,.8],[2.05,.26,.89],
      [2.99,.18,.58],[3.45,.21,.74],[4.19,.28,.44],[5.97,.22,.36],[7.1,.17,.22]
    ],air(.52,.28,.27,.06,.075));
    yield;body('wood',69,.3,.001,[[1,1,.031],[1.62,.62,.024],[3.31,.34,.012],[4.99,.8,.007]],air(.75,.01,.89,.22));
    yield;body('stick',69,.3,.001,[[.52,.54,.046],[.9,.36,.023]],air(1,.031,.92,.18));
    yield;body('sand',69,.32,.0008,[],air(1,.051,1,.56));
    yield;body('swish',69,.5,.004,[],air(1,.063,.32,.025,.104));
    yield;body('iron',69,.77,.001,[[1,.43,.068],[1.46,.33,.14],[2.17,.29,.081],[3.08,.35,.16],
      [4.04,.33,.12],[4.46,.24,.06],[5.29,.23,.16],[8.56,.26,.04]],air(.78,.044,.85,.24));
    yield;body('drum',38,1.3,.002,[[1,1,.26],[1.51,.48,.16],[2.13,.36,.097],[3.07,.17,.052]],air(.56,.035,.64,.06));
    yield;body('kick',38,.84,.0019,[],(v,r)=>{
      let a=0,e=1,drop=1;
      for(let i=0;i<v.length;i++){
        a+=(52+125*drop)*tau/rate;
        v[i]=e*(Math.sin(a)+.23*Math.sin(2*a)+.37*drop*r()); e*=.999742; drop*=.99785;
      }
    });
    yield;const ir=c.createBuffer(2,Math.floor(c.sampleRate*1.84),c.sampleRate);
    for(let ch=0;ch<2;ch++){
      yield;const v=ir.getChannelData(ch);
      let a=0,b=0,energy=0;
      for(let i=Math.round(.023*c.sampleRate);i<v.length;i++){
        const x=i/c.sampleRate;
        a+=.41*(noise()-a); b+=.042*(a-b);
        v[i]=(a-b)*Math.exp(-3.55*x)*Math.min(1,x*19);
        energy+=v[i]*v[i];
      }
      const k=.38/Math.sqrt(energy);
      for(let i=0;i<v.length;i++)v[i]*=k;
      for(const [t,h] of [[.038,.24],[.069,.16],[.129,.092],[.192,.065]])v[Math.round((t+.005*noise())*c.sampleRate)]+=h;
    }
    return {bank,ir};
  }

  function mix(c,{bank,ir}) {
    const bus=c.createGain(), master=c.createGain(), limiter=c.createDynamicsCompressor();
    limiter.threshold.value=-11; limiter.knee.value=7; limiter.ratio.value=7;
    limiter.attack.value=.003; limiter.release.value=.18;
    master.gain.value=0;
    const soften=c.createBiquadFilter();soften.type='lowpass';soften.frequency.value=2550;soften.Q.value=.54;
    bus.connect(soften).connect(limiter); limiter.connect(master); master.connect(c.destination);
    const room=c.createConvolver(), send=c.createGain(), wet=c.createGain();
    room.normalize=false; room.buffer=ir; wet.gain.value=.31;
    send.connect(room); room.connect(wet); wet.connect(bus);
    const pan=[];
    for(let i=0;i<7;i++) {
      const p=c.createStereoPanner?c.createStereoPanner():c.createGain();
      if(p.pan)p.pan.value=(i-3)*.245;
      p.connect(bus);p.connect(send);pan.push(p);
    }
    let playing=null,sleep=0;
    const last=Object.create(null);
    function note(track,id,n,when,vol,dur,side=0,bend=0,answer=0) {
      const def=bank[id], voice=c.createBufferSource(), env=c.createGain();
      const speed=2**((n-def.n)/12), t=Math.max(c.currentTime,when);
      voice.buffer=def.buf;
      const len=Math.min(dur||12,def.buf.duration/speed), stop=t+len;
      const pitch=voice.playbackRate;
      pitch.setValueAtTime(speed*2**(bend/12),t);
      const slide=Math.min(.21,len*.3,id==='drum'||id==='kick'?.035:.15);
      if(bend)pitch.exponentialRampToValueAtTime(speed,t+slide);
      if(answer&&len>.38){
        pitch.setValueAtTime(speed,t+len*.56);
        pitch.exponentialRampToValueAtTime(speed*2**(answer/12),t+len*.70);
        pitch.exponentialRampToValueAtTime(speed*2**(answer*.25/12),t+len*.90);
      }
      if((id==='bau'||id==='ferry')&&voice.detune){
        const depth=id==='bau'?16:5;
        const cents=voice.detune;
        for(let s=.19;s<len;s+=.051)
          cents.linearRampToValueAtTime(depth*Math.min(1,(s-.19)*3)*Math.sin((id==='bau'?31.1:13)*s),t+s);
      }
      const g=env.gain,fade=Math.min(len*.44,id==='bow'||id==='ferry'?.8:id==='bau'?.195:.14);
      g.value=0; g.setValueAtTime(0,t);
      g.linearRampToValueAtTime(vol,t+Math.min(len*.17,.003));
      g.setValueAtTime(vol,stop-fade); g.linearRampToValueAtTime(0,stop);
      voice.connect(env);env.connect(pan[side+3]);
      voice.onended=()=>{voice.disconnect();env.disconnect();voice.onended=null};
      voice.start(t);voice.stop(stop+.006);
    }
    function enable(on) {
      if(on===playing){
        if(on&&c.state!=='running')c.resume().catch(()=>{});
        return;
      }
      playing=on;clearTimeout(sleep);
      const now=c.currentTime;
      const target=master.gain;target.cancelScheduledValues(now);
      target.setTargetAtTime(on?.24:0,now,on?.045:.012);
      if(on){
        if(c.state!=='running')c.resume().catch(()=>{});
        
      } else {
        // Borrowed music context: never suspend it. Master gain alone mutes this bus.
      }
    }
    function fx(id) {
      if(!playing)return;
      const now=c.currentTime;
      if(now-(last[id]??-1)<(id==='step'?.115:id==='select'?.055:.032))return;
      last[id]=now;
      const sound=(key,n,vol,dur,delay=0,side=0,bend=0,ans=0)=>note(false,key,n,now+.004+delay,vol,dur,side,bend,ans);
      switch(id) {
        case 'select':
          sound('wood',76,.139,.1);sound('tranh',81,.052,.17,.007);break;
        case 'page':
          sound('swish',74,.101,.21);sound('sand',68,.043,.13,.072,1);sound('wood',65,.062,.11,.102);break;
        case 'chime':
          [74,81,86].forEach((n,i)=>sound('tranh',n,.151-i*.018,.88,i*.082,i-1,-.75));
          sound('bronze',74,.086,1.8,.152);break;
        case 'step':
          sound('drum',53,.045,.118,0,0,5);
          sound('sand',63+Math.random()*6,.043,.106,.009,Math.random()>.5?1:-1);
          sound('wood',85+Math.random()*5,.025,.081,.035,-1,-3);break;
        case 'splash':
          sound('swish',57,.214,.61);sound('sand',55,.126,.38,.11,2);
          for(let i=0;i<7;i++)sound('wood',69+Math.random()*20,.048,.123,.056+i*.039,(i%5)-2,-6);
          break;
        case 'win':
          [62,65,69,72,74,81,86].forEach((n,i)=>sound('tranh',n,.164,1.46,[0,.07,.14,.21,.34,.54,.77][i],(i%5)-2,i===4?-1.2:0));
          sound('bronze',74,.154,2,.78);sound('piano',50,.196,2.2,.78);break;
        case 'lose':
          sound('gong',39,.21,2.8);[69,65,64,62].forEach((n,i)=>sound('piano',n,.174,1.7,i*.28,i-2));
          sound('bow',50,.124,2.4,.25);break;
        case 'low': case 'high': case 'mid':{
          let pitch={low:57,mid:64,high:72}[id];sound('bronze',pitch,.26,1.75);sound('tranh',pitch+12,.1,.88,.012);break;
        }
        case 'bell':
          sound('bronze',62,.255,3.85);sound('bronze',74,.116,1.7,.038,-1);break;
        case 'shutter':
          sound('stick',72,.215,.05);sound('wood',58,.174,.072);sound('sand',73,.104,.085,.054);
          sound('wood',65,.167,.087,.099);sound('stick',79,.113,.055,.104);break;
      }
    }

    return {enable,fx};
  }

  function sync(){if(engine)engine.enable(!muted&&!paused)}
  // Dựng xong bộ tiếng thì mở tiếng, và trả lại tiếng vừa bị hụt nếu còn mới.
  let viec=null,hut=null;
  function dung(c){
    if(viec?.c===c)return;
    const w=viec={c};
    w.xong=(async()=>{
      const g=atelier(c);let r;
      for(;;){const t=performance.now();do r=g.next();while(!r.done&&performance.now()-t<6);if(r.done)break;await new Promise(k=>setTimeout(k))}
      if(viec!==w||context!==c)return;
      engine=mix(c,r.value);viec=null;sync();
      if(hut&&performance.now()-hut[1]<400)window.QBell99.fx(hut[0]);hut=null;
    })().catch(()=>{if(viec===w)viec=engine=context=null});
  }
  window.QBell99={
    ready(){return viec?.xong},
    start(){
      try {
        const shared=globalThis.Q4Music?._M?.ctx || (typeof ac==='undefined'?null:ac);
        if(!shared)return;
        if(engine&&context!==shared){engine.enable(false);engine=null}
        if(!engine&&!(viec&&context===shared)){
          context=shared;
          if(context.state!=='running'&&!muted&&!paused)context.resume().catch(()=>{});
          dung(context);
        }
        sync();
      } catch(_) {
        // Never close the borrowed music context.
        engine=null;context=null;
      }
    },
    mute(on){muted=!!on;sync()},
    pause(on){paused=!!on;sync()},
    fx(id){if(!engine&&viec){hut=[id,performance.now()];return}if(engine&&!document.hidden&&!(typeof mute!=='undefined'&&mute))engine.fx(id)}
  };
})();

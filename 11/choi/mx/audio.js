/* Sắt gõ, van thở, tim đập. All voices are local, mono and made on demand. */
(() => {
 'use strict'
 const rate=24000, tau=2*Math.PI, clips=new Map(), recent=new Map(), voices=new Set()
 let ac,main,armed=false,away=false
 const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2147483648-1)
 const random=rng(444)
 const audible=()=>armed&&!away&&!document.hidden
 // A short, damped chirp. Each 'plate' mixes modes of a piece of bent metal.
 function sample(key){
   if(typeof key!=='string')return null
   if(clips.has(key))return clips.get(key).getChannelData(0).slice()
   const random=rng([...key].reduce((v,c)=>Math.imul(v,31)+c.charCodeAt(0),444))
   const data=new Float32Array(rate*2)
   let end=0
   function part(start,dur,f,gain,to=f,air=0,rise=.002){
     const base=Math.round(rate*start),n=Math.min(data.length-base,Math.round(rate*dur))
     end=Math.max(end,base+n)
     let phase=0,ring=0,prev=0
     const decay=Math.exp(-6/n),slope=tau*(to-f)/(n*rate),omega=tau*f/rate
     for(let i=0,e=gain;i<n;i++,e*=decay){
       const inc=omega+i*slope
       phase+=inc
       let value=Math.sin(phase)
       if(air){
         // Damped, swept band of noise for wind, grit and rattling links.
         const dry=random(),q=air
         prev+=(Math.min(.85,inc))*(dry-ring-q*prev)
         ring+=Math.min(.85,inc)*prev
         value=prev
       }
       data[base+i]+=e*value*Math.min(1,i/(rate*rise),(n-i)/96)
     }
   }
   function plate(t,f,g,d=.28){
     part(t,d,f,g)
     part(t,d*.68,1.51*f,g*.52)
     part(t,d*.46,2.73*f,g*.28)
     part(t,.07,2200,g*.9,1200,.78)
   }
   function tooth(t,g){plate(t,750+random()*100,g,.085);part(t,.05,440,g*.5,127)}
   function thump(t,g,d=.32){part(t,d,116,g,33);part(t,d*.54,355,g*.56,53,.8)}
   function link(t,g){
     plate(t,452,g,.33)
     plate(t+.037,562,g*.84,.2)
     plate(t+.097,392,g*.65,.41)
   }
   function water(t,g){
     part(t,.134,235,g,827,.0,.008)
     part(t+.024,.19,635,g*.35,340,.56,.009)
     part(t+.097,.16,378,g*.64,1054,.0,.009)
   }
   switch(key){
     case 'generate':{
       // One 0.88 s print cycle. The rack draws power from the same low D as the quay.
       part(0,.18,151,.15,84)
       part(.004,.32,210,.145,1060,.72,.044)
       tooth(.009,.071)
       // Four hinges seating in pairs. A ratchet winds forward between the two pairs.
       for(const [t,hz] of [[.077,294],[.107,440],[.193,349],[.226,584]]){
         plate(t,hz,.076,.15)
         part(t+.006,.085,201,.087,69)
       }
       // The two resonances meet at the iris. Ramp into the impact instead of
       // piling a second transient on top of it.
       const n=Math.round(rate*.203),i0=Math.round(rate*.147)
       for(let i=0;i<n;i++){
         const p=i/n,t=i/rate
         const v=Math.sin(tau*t*(146.832+p*148.584))+.35*Math.sin(tau*t*(659.255-p*107.6275))
         data[i0+i]+=.124*p*p*Math.min(1,(n-i)/180)*v
       }
       // Brass impression, recoil and released valve at the beam's landing.
       thump(.35,.28,.27)
       plate(.351,293.665,.154,.39)
       plate(.359,444,.076,.32)
       part(.352,.245,1760,.152,276,.69)
       tooth(.402,.065)
       part(.412,.216,217,.103,870,.48,.018)
       // A small, slightly rough heartbeat answers from inside the copy.
       for(const [t,g,d] of [[.55,.265,.33],[.686,.155,.194]]){
         thump(t,g,d)
         part(t+.004,d*.75,178,g*.33,111)
         part(t+.008,d*.64,396,g*.27,182,.59)
       }
       break
     }
     case 'traceHit':
       // Short and dark enough to layer five summoned strikes under the hero.
       part(0,.12,224,.055,88)
       part(.001,.074,1254,.048,385,.8)
       plate(.006,444,.028,.103)
       break
     case 'dance':{
       // Một ô nhịp 4/4, 120 BPM. Phách lẻ hơi trễ, nhát va đến sớm.
       const bass=(t,hz,d)=>{
         part(t,d,hz,.224,.98*hz,0,.006)
         part(t,d*.77,hz*2,.098,1.97*hz)
         part(t,d*.38,hz*3,.039,2.88*hz)
       }
       for(const t of [0,.388,.92,1.257,1.77]){
         part(t,.091,164,.19,40)
         part(t+.007,.386,74,.227,37)
         part(t,.042,1360,.108,511,.72)
       }
       for(const t of [.5,1.5]){
         part(t,.17,203,.149,151)
         for(const offset of [0,.012,.031])part(t+offset,.162,1740,.11,610,.91)
         plate(t+.003,421,.076,.105)
       }
       for(let i=0;i<16;i++){
         if(i===6||i===7||i===15)continue
         const t=i*.125+(i%2?.016:0)
         part(t,i%4===2?.131:.05,3660,i%2?.038:.073,2140,.8)
       }
       bass(.01,73.42,.62);bass(.391,110,.184);bass(.638,87.31,.289)
       bass(.92,55,.79);bass(1.25,82.41,.32);bass(1.633,77.78,.2);bass(1.755,73.42,.281)
       for(const [t,hz,g] of [[0,587.33,.16],[.142,880,.11],[.253,739.99,.092],
         [.517,659.26,.064],[.64,698.46,.14],[.766,440,.121],[.92,293.66,.172],
         [.931,880,.112],[1.14,523.25,.104],[1.25,554.37,.118],[1.388,587.33,.155],
         [1.628,880,.105],[1.757,440,.12],[1.885,293.66,.118],[1.95,587.33,.113]]){
         plate(t,hz,g,.355)
         part(t+.001,.183,hz*.501,g*.65,hz*.483)
       }
       tooth(.92,.127);tooth(1.95,.084)
       break
     }
     case 'burst':
       thump(0,.365,.46);part(.02,.58,79,.19,36)
       part(.002,.39,1220,.258,80,.64)
       for(let i=0;i<4;i++){
         const t=.017+i*.039
         part(t,.215,275+i*48,.131,66,.44)
         tooth(t+.021,.069-i*.011)
       }
       break
     case 'wake':plate(0,587.33,.138,.283);tooth(.031,.071);break
     case 'tap': tooth(0,.14);part(.011,.084,267,.08,139);break
     case 'swing':part(0,.19,1280,.24,189,.7,.028);part(.019,.144,210,.076,71);break
     case 'hit':thump(0,.31,.23);tooth(.007,.13);part(0,.111,1900,.174,355,1);break
     case 'crack':thump(.004,.36,.41);plate(0,308,.145);tooth(.027,.11);tooth(.064,.088);break
     case 'hurt':part(0,.35,171,.26,38);part(0,.21,462,.38,94,.56);tooth(.045,.092);break
     case 'chain':link(0,.104);link(.134,.089);part(.04,.43,1650,.072,555,.37,.052);break
     case 'guard':tooth(0,.1);part(0,.47,178,.133,357,.4,.092);plate(.035,370,.086,.49);break
     case 'record':water(0,.18);plate(.139,554.37,.1,.62);plate(.27,830.61,.052,.52);break
     case 'open':part(0,.29,260,.218,890,.57,.07);water(.037,.136);tooth(.105,.114);break
     case 'read':tooth(0,.105);tooth(.07,.112);part(.068,.46,271,.184,401,.23,.077);break
     case 'warn':part(0,.595,132,.156,214,0,.071);plate(.035,288,.093,.334);part(.065,.44,265,.15,812,.46,.097);break
     case 'dash':part(0,.33,270,.32,1850,.75,.039);part(.055,.3,606,.16,142,.79);break
     case 'brake':part(0,.184,1515,.18,475,.65);part(.023,.153,176,.135,65);tooth(.066,.087);break
     case 'slash':part(0,.213,1990,.27,180,.61,.018);part(.028,.162,465,.16,94);break
     case 'quake':thump(0,.378,.67);part(.013,.78,246,.36,38,.66);plate(.012,223,.103,.49);link(.146,.078);break
     case 'assist':plate(0,415,.113,.54);plate(.082,622,.068,.52);part(.031,.28,275,.16,1365,.8,.039);break
     case 'heart':
       for(let i=0;i<3;i++){const t=i*.444;thump(t,.325);thump(t+.136,.194,.228);tooth(t+.01,.057)}
       part(0,1.76,91,.19,149,.21,.38);break
     case 'victory':link(0,.109);thump(.08,.24);
       [184.997,277.183,369.994,554.366].forEach((f,i)=>plate(.075+i*.135,f,.159-i*.017,1.27));break
     case 'lost':thump(0,.3,.64);part(.12,.99,178,.18,45,.35);plate(.17,155.56,.107,.79);plate(.36,116.54,.126,.88);break
     default:return null
   }
   return data.subarray(0,end)
 }
 function bake(key){
   if(clips.has(key))return clips.get(key)
   const pcm=sample(key)
   if(!pcm)return null
   const buf=ac.createBuffer(1,pcm.length,rate)
   buf.getChannelData(0).set(pcm);clips.set(key,buf)
   return buf
 }
 function init(){
   const Context=window.AudioContext||window.webkitAudioContext
   if(!Context)return false
   ac=new Context()
   main=ac.createGain();main.gain.value=0; main.connect(ac.destination)
   // The quay drone beats a little out of tune, like neighbouring pump motors.
   for(const f of [73.416,73.86,146.832]){
     const o=ac.createOscillator(),g=ac.createGain()
     o.frequency.value=f;g.gain.value=f>100?.004:.011
     o.connect(g);g.connect(main);o.start()
   }
   // Prewarm one short sample at a time between frames. Samples take about 1.4 MB.
   if(window.requestIdleCallback){
     const pending='tap swing hit generate traceHit dance burst wake dash warn slash hurt guard record crack brake open read assist chain quake heart lost victory'.split(' ')
     const warm=deadline=>{
       if(deadline.timeRemaining()>7)bake(pending.shift())
       if(pending.length)requestIdleCallback(warm)
     }
     requestIdleCallback(warm)
   }
   return true
 }
 function hush(){
   for(const s of voices){s.onended=null;try{s.stop()}catch{}s.disconnect()}
   voices.clear();recent.clear()
 }
 let silence
 function gate(){
   if(!ac)return
   clearTimeout(silence)
   const active=audible(),v=main.gain
   v.cancelScheduledValues(ac.currentTime);v.setTargetAtTime(active?.62:0,ac.currentTime,.007)
   if(!active){
     silence=setTimeout(()=>{if(!audible()){hush();ac.suspend().catch(()=>{})}},62)
   }else if(ac.state!=='running')ac.resume().catch(()=>{})
 }
 function enable(flag){
   try{
     const next=!!flag
     if(next&&!ac&&!init())return false
     if(armed===next&&ac?.state==='running'&&!away)return armed
     armed=next
     if(next)away=false
     gate()
   }catch{armed=false}
   return armed
 }
 function play(key){
   if(!ac||!audible())return
   const t=ac.currentTime
   if(t-(recent.get(key)??-2)<(key==='dance'?1.95:key==='traceHit'?.097:.058)||voices.size>=12)return
   const buf=bake(key)
   if(!buf)return
   recent.set(key,t)
   const s=ac.createBufferSource()
   s.buffer=buf
   if(['hit','traceHit','crack','chain','swing','slash','hurt','dash'].includes(key))s.playbackRate.value=1+random()*.065
   s.connect(main);voices.add(s)
   s.onended=()=>{voices.delete(s);s.disconnect()}
   s.start()
 }
 window.addEventListener('blur',()=>{away=true;gate()})
 window.addEventListener('focus',()=>{away=false;gate()})
 document.addEventListener('visibilitychange',gate)
 window.addEventListener('pagehide',()=>{away=true;gate()})
 window.addEventListener('pageshow',()=>{away=false;gate()})
 window.MXAudio=Object.freeze({enable,play,sample,rate})
})()

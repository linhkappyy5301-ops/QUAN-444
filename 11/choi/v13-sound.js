// Quận 444 • Bữa cơm để phần. The bell at the ferry, the ceramic bowl
// in the photo and the departing whistle share the same three pitches.
(() => {
 'use strict';
 const W=globalThis,D=W.document,foley=W.Q98Foley;
 if (!D || !W.V10Private || !foley || W.Q13Sound) return;
 const cache=new Map(), voices=new Map(), rate=22050, tau=2*Math.PI;
 const durations={bowl:1.18,whistle:1.47,gate:.37,breath:1.08,impact:.39};
 const stats={motifs:0,breaths:0,impacts:0,faults:0};
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const audio=()=>W.Q4Music?._M?.ctx?.state==='running'?W.Q4Music._M.ctx:
    typeof ac!=='undefined'&&ac?.state==='running'?ac:null;
 const enabled=()=>!D.hidden && typeof mute!=='undefined' && !mute && mode!=='pause';
 const score=D.getElementById('scoreVolume63');
 const musicLevel=()=>clamp((score?Number(score.value):60)/60,0,1.35);
 const isRadio=()=>!!W.Q444Score?.radioState?.().active;
 let clock=null, nextBreath=0, nextHit=0, reserve=0, room=null, eventNo=0;
 let pending=null, phrase='', lastPhrase=-10;

 // One mono sample per material, about 385 kB. The pole pair is damped
 // independently for each resonance. The air is seeded locally, never from
 // the random stream that decides contracts and drops.
 function sample(c,id){
   if(cache.has(id))return cache.get(id);
   const b=c.createBuffer(1,Math.ceil(rate*durations[id]),rate),x=b.getChannelData(0);
   let seed=0x4441313;
   function modeAt(at,hz,gain,decay,attack=.001,slide=0){
     const start=Math.round(at*rate),end=Math.min(x.length,start+Math.round(7*decay*rate));
     const f=tau*hz/rate, down=Math.exp(-1/(decay*rate)),rise=Math.exp(-1/(attack*rate));
     let phase=0,env=1,damp=1;
     for(let i=start;i<end;i++){
       phase+=f*(1+slide*env); x[i]+=gain*Math.sin(phase)*env*(1-damp);env*=down;damp*=rise;
     }
   }
   function air(at,lo,hi,gain,decay,attack){
     const start=Math.round(at*rate),end=Math.min(x.length,start+Math.round(7*decay*rate));
     const a=1-Math.exp(-tau*lo/rate),b=1-Math.exp(-tau*hi/rate);
     const down=Math.exp(-1/(decay*rate)),rise=Math.exp(-1/(attack*rate));
     let l=0,h=0,env=1,damp=1;
     for(let i=start;i<end;i++){
       const w=(seed=Math.imul(seed,1664525)+1013904223|0)/2147483648;
       l+=a*(w-l);h+=b*(w-h);x[i]+=gain*(h-l)*env*(1-damp);env*=down;damp*=rise;
     }
   }
   if(id==='bowl'){
     // Porcelain lip struck with a chopstick and the quieter wooden rebound.
     modeAt(0,392,.71,.245,.004);modeAt(.002,395,.29,.187,.006);
     modeAt(.001,784,.36,.128);modeAt(.001,1059,.28,.079);
     modeAt(0,1714,.13,.023);air(0,1130,7120,.72,.009,.0006);
     modeAt(.052,220,.11,.039);air(.052,310,2800,.24,.019,.002);
   }else if(id==='whistle'){
     modeAt(0,97.99,.64,.42,.12,-.047);modeAt(0,195.99,.76,.36,.09,-.038);
     modeAt(.016,197.2,.34,.38,.14,-.035);modeAt(.03,294,.21,.31,.14,-.036);
     modeAt(.025,392,.14,.26,.145,-.027);air(.011,290,1850,.29,.46,.045);
   }else if(id==='gate'){
     // Two old contacts closing in sequence.
     for(const [at,v] of [[0,1],[.081,.54],[.094,.27]]){
       modeAt(at,225,.34*v,.041,.002,.36);modeAt(at,855,.19*v,.031);
       modeAt(at,1870,.041*v,.036);air(at,340,5100,.78*v,.012,.001);
     }
   }else if(id==='breath'){
     // Pressurised gill. First the catch, then the long broad exhale.
     modeAt(.005,178,.12,.044,.001,.57);air(0,720,4660,.33,.015,.0006);
     air(.024,410,2390,1,.26,.032);air(.091,120,690,1.2,.31,.09);
     modeAt(.038,129,.115,.28,.092,.35);modeAt(.258,104,.045,.19,.098,.19);
     air(.498,390,1390,.32,.129,.058);
   }else if(id==='impact'){
     // Offset the body by 18 ms. The existing blade is the leading edge.
     modeAt(.018,46,.94,.058,.006,1.92);modeAt(.017,101,.42,.042,.006,1.21);
     air(.025,128,650,1.9,.051,.008);air(.078,302,1900,.54,.052,.026);
     modeAt(.105,182,.12,.057,.047,-.33);modeAt(.15,368,.054,.05,.036,-.36);
   }
   let peak=.001;
   for(let i=0;i<x.length;i++){
     x[i]*=Math.min(i/12,1,(x.length-1-i)/850);peak=Math.max(peak,Math.abs(x[i]));
   }
   for(let i=0;i<x.length;i++)x[i]/=peak;
   cache.set(id,b);return b;
 }
 function release(n,stop=false){
   const v=voices.get(n);if(!v)return;
   voices.delete(n);n.onended=null;
   if(stop)try{n.stop()}catch{}
   n.disconnect();v.env.disconnect();v.pan?.disconnect();
 }
 function clear(){
   pending=null;
   for(const n of voices.keys())release(n,true);
   nextHit=nextBreath=reserve=0;phrase='';lastPhrase=-10;room=null;
 }
 function fade(group,releaseDelay=0){
   if(!clock)return;
   const t=clock.currentTime+releaseDelay;
   for(const [n,v] of voices)if(v.group===group&&!v.fading){
     v.fading=true;v.env.gain.setTargetAtTime(0,t,.013);n.stop(t+.068);
   }
 }
 function emit(group,id,level,side,pitch=1,delay=0,glide=0){
   const c=clock;
   if(!level||!c||c.state!=='running')return;
   if(voices.size>=7){
     const old=[...voices].find(([,v])=>v.fading);if(!old)return;
     release(old[0],true);
   }
   const src=c.createBufferSource(),env=c.createGain(),pan=c.createStereoPanner?.();
   const at=c.currentTime+delay;
   src.buffer=sample(c,id);src.playbackRate.value=pitch;
   // Keep the unscaled coefficient so subsequent slider changes are
   // absolute, never a second multiplication of the initial level.
   env.gain.value=level*(group==='story'?musicLevel():(W.Q140Mix?.side(c,'detail')??1));src.connect(env);
   if(pan){
     pan.pan.setValueAtTime(side,at);
     if(glide)pan.pan.linearRampToValueAtTime(side+glide,at+src.buffer.duration/pitch);
     env.connect(pan);pan.connect(c.destination);
   }else env.connect(c.destination);
   voices.set(src,{group,env,pan,level});src.onended=()=>release(src);
   try {src.start(at)}catch(e){release(src,true);throw e}
 }
 function ready(){
   if(!enabled()){clear();return false}
   const c=audio();
   if(!c)return false;
   if(c!==clock){
     clear();clock=c;
     // Work only after the score's own unlock and never spin a new context.
     const jobs=['gate','bowl','whistle','impact','breath'].filter(id=>!cache.has(id));
     function warm(){
       if(c!==clock||!enabled()||!jobs.length)return;
       try{sample(c,jobs.shift())}catch{stats.faults++}
       if(jobs.length)later();
     }
     function later(){
       if(W.requestIdleCallback)W.requestIdleCallback(warm,{timeout:520});
       else W.requestAnimationFrame(warm);
     }
     if(jobs.length)later();
   }
   return true;
 }

 // Follow the playing backing track. Their shared scale degrees are
 // 5 → 2 → 1. The saved photo reverses the first two to ask a question.
 const roots={save:0,than:2,tron:1,xac:4,vndna:4,cui:4,tet:0,sao:-2,ran:0};
 function story(phase){
   pending=null;
   if(phase==='quiet'){
     // The glass shot starts on the very frame of the photo choice.
     // Leave the fold and the first 116 ms of the bowl, then cut to air.
     fade('story',phrase==='keep'?.208:0);
     phrase='';reserve=clock?clock.currentTime+.31:0;lastPhrase=-10;return;
   }
   if(!['lights','note','boat','keep','home'].includes(phase)||!enabled()||isRadio())return;
   if(!ready()){
     // Only bridge an unlock already in flight. Never replay an intro cue
     // seconds later, when the listener has just reached a different page.
     pending={phase,until:performance.now()+380};return;
   }
   const t=clock.currentTime,vol=musicLevel();
   if(!vol||t-lastPhrase<.083||phase===phrase&&t-lastPhrase<2.3)return;
   fade('story');fade('air');
   const track=(W.Q444Score?.state().now || W.Q4Music?.state().track || 'save').split('-')[0];
   const pitch=2**((roots[track]||0)/12);
   const ring=(delay,semi,level,side=0)=>emit('story','bowl',level,side,pitch*2**(semi/12),delay);
   const ship=phase==='boat', sign=phase==='lights';
   if(ship||sign){
     if(ship)emit('story','whistle',.043,-.38,pitch,0,.34);
     else emit('story','gate',.042,.24);
     ring(.088,7,.042,.26);ring(.435,2,.034,.075);ring(.87,0,.052,-.12);
   }else if(phase==='note'){
     ring(.04,2,.055,-.17);ring(.36,7,.047,-.04);ring(.86,0,.06,.12);
   }else if(phase==='home'){
     ring(.156,7,.059,-.16);ring(.53,2,.047,-.085);ring(1.2,0,.057);
     ring(1.22,-12,.035,.09);
   }else{
     // Folding a photo answers the question with one muted tap.
     emit('story','gate',.036,-.12,.71);ring(.092,0,.049,.06);
   }
   phrase=phase;lastPhrase=t;reserve=t+(phase==='keep'?.88:2.14);stats.motifs++;
 }
 function breath({x=0,power=1}){
   const nearby=room?.motion?.size||0;
   if(mode!=='play'||!ready()||clock.currentTime<Math.max(nextBreath,reserve)||
       nearby>2||isRadio())return;
   const i=eventNo++%5;
   // The first traffic swell often coincides with the valve opening.
   // Keep the visible release in sync, with less hiss under a busy street.
   const gain=.046*clamp(power,0,1)*[1,.78,.88,.94,.72][i]/(1+nearby*.35);
   if(gain<.008)return;
   emit('air','breath',gain,.72*clamp(x,-1,1),[1,.96,1.045,1.02,.94][i]);
   reserve=clock.currentTime+.94;nextBreath=clock.currentTime+6.05;stats.breaths++;
 }
 function contact({x,y,power=1}){
   if(mode!=='play'||!ready()||clock.currentTime<nextHit)return;
   let side=0;
   if(typeof pr==='function'&&Number.isFinite(x)&&Number.isFinite(y)&&typeof VW==='number'&&VW>0)
     side=clamp(pr(x,y)[0]/VW-.5,-.47,.47);
   fade('air');
   emit('attack','impact',.104*clamp(power,0,1),side,1+((stats.impacts*3)%7-3)*.012);
   reserve=clock.currentTime+.58;nextHit=clock.currentTime+.85;stats.impacts++;
 }
 function guarded(cb){return e=>{try{cb(e.detail||{})}catch{stats.faults++}}}
 W.addEventListener('q13:story',guarded(o=>story(o.phase)));
 W.addEventListener('q13:hit',guarded(contact));
 W.addEventListener('q13:breath',guarded(breath));
 W.addEventListener('pagehide',clear);
 D.addEventListener('visibilitychange',()=>{if(D.hidden)clear()});
 score?.addEventListener('input',()=>{
   const level=musicLevel();if(!level)fade('story');
   else for(const [,v] of voices)if(v.group==='story'&&!v.fading)
     v.env.gain.setTargetAtTime(v.level*level,clock.currentTime,.024);
 });
 // Reuse Tiếng phố's 220 ms mixer clock and honour its mute hook. A new
 // detail occupies one ambience slot instead of layering over a passing car.
 const space=foley.space,hush=foley.hush;
 foley.hush=function(){clear();return hush.apply(this,arguments)};
 foley.space=function(q,scene,t){
   try{
     const cue=pending;
     if(scene==='silent'||!enabled())clear();
     else if(ready()){
       room=q;
       if(cue&&performance.now()<=cue.until)story(cue.phase);
       else pending=null;
       if(voices.size&&(!musicLevel()||isRadio()))fade('story');
       if(mode!=='play'&&voices.size)fade('air');
       if(t<reserve)return true;
     }
   }catch{stats.faults++}
   return space.apply(this,arguments);
 };
 W.Q13Sound=Object.freeze({state:()=>({...stats,voices:voices.size,cached:cache.size,phrase})});
})();

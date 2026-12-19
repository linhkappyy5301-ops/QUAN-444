'use strict';

// Validate the actual Web Audio schedule. No output device or network required.
const assert = require('node:assert');
const { c, run, intervals } = require('./harness.cjs')();
const noop = () => {};
const param=()=>new Proxy({}, {get:(o,k)=>o[k]||noop})
let clock=10, started=[], cancelled=[], urls=[], speech=[];
const node=()=>({connect(dest){return dest},disconnect(){},gain:param(),frequency:param(),Q:param(),pan:param(),threshold:param(),ratio:param(),attack:param(),release:param(),start(t=clock,offset=0){this.at=t;this.offset=offset;started.push(this)},stop(t){if(t==null)cancelled.push(this);else this.end=t}})
const audio={state:'running',sampleRate:48000,get currentTime(){return clock},createBuffer(ch,n){let d=new Float32Array(n);return{getChannelData(){return d}}},createBufferSource:node,createBiquadFilter:node,createGain:node,createOscillator:node,createDynamicsCompressor:node,createStereoPanner:node,destination:{},resume:()=>Promise.resolve()}
c.speechSynthesis={speak:u=>speech.push(u),cancel:noop};c.fetch=u=>{urls.push(u);return Promise.resolve({ok:false,status:404})};
c.audio=audio;
assert(c.Q444StreetAudio,'street sound loaded')
assert(!c.Q444CastAudio,'deprecated spoken callout hook removed')
run('ac=audio;Object.assign(Q4Music._M,{ctx:audio,master:audio.createGain(),comp:audio.createDynamicsCompressor()});mute=false; LD.voice=true;')
const played=[]; const prev=c.Q59Sound.play;c.Q59Sound.play=(k,i,o)=>{const ok=prev(k,i,o);played.push({k,i,ok});return ok};
run('Q4S.state.seen.push(0);chosen=0;selectHero();Q59Tap.start()');
assert(run('mode==="play"&&Q59Tap.active'))
intervals.forEach(f=>f());assert.equal(new Set(urls.filter(u=>u.includes('pho65/'))).size,3);console.log('Street assets',urls.filter(u=>u.includes('pho65/')))
function advance(){clock+=3;started.forEach(e=>e.onended?.());started=[]}
for(let i=0;i<5;i++){
 c.i=i;
 run('Q59Tap.swap(i);Q59Tap.regroup();')
 advance()
 run('overload();overload()');
 assert(run('over>0'))
 const evos=played.filter(a=>a.k==='evolve'&&a.i===i)
 assert.equal(evos.length,1);assert(evos[0].ok);
 if(i===0)assert(started.some(n=>n.offset===.8&&n.end===clock+2&&n.buffer),'Duy 2-second roar');
 if(i===1)assert(started.some(n=>Math.abs(n.at-clock-.214)<1e-5),'Dũng double mechanical shutter');
 if(i===2)assert(started.some(n=>n.end-clock>1),'Linh long crystal overtones');
 advance();assert(run('Q444Next.useSkill(0)'));assert(!run('Q444Next.useSkill(0)'));
 assert(played.filter(a=>a.k==='skill'&&a.i===i&&a.ok).length===1);
 advance();run('Q59Tap.regroup()');assert(run('Q444Next.useSkill(1)'));
 assert(played.filter(a=>a.k==='ult'&&a.i===i&&a.ok).length===1);
 advance();run('support((i+1)%3)');assert(played.some(a=>a.k==='support'&&a.i===(i+1)%3&&a.ok));
}
for(const cue of ['paper','fan','leaf']){
 advance();
 assert(c.Q59Sound.play(cue));
 assert(started.length && started.every(node=>node.end-clock < .4), 'bounded paper sounds');
}
run('toggleMute()');assert(run('mute'));assert(!c.Q59Sound.play('paper'));assert(!run('Q59Sound.play("skill",1)'));assert(cancelled.length);
run('toggleMute()');assert(!run('mute'));advance();
run('ac={state:"suspended"}');assert(run('Q59Sound.play("evolve",0)'),'fallback to running music context')
assert.equal(speech.length,0);assert(!urls.some(u=>/pho65\/(?!pho-)/.test(u)));
console.log('PASS full game training: one successful cast for each skill/evolution/support x 5 heroes, no spoken callouts, mute, suspended SFX context fallback; triggered events',played.length)

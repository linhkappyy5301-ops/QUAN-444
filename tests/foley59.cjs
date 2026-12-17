// Exercise the real cue scheduler against a strict mock of the Web Audio clock.
// Run separately or include in tests/*.cjs as usual.
'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync('dist/foley59.js','utf8');
let seeds=0,clock=0,events=[],vol=0,button={onclick(){}},visibility;
const document={hidden:false,getElementById:()=>button,addEventListener(k,fn){if(k==='visibilitychange')visibility=fn}};
const param=()=>({
 setValueAtTime(value,t){assert(Number.isFinite(value)&&t>=clock);this.value=value},
 linearRampToValueAtTime(value,t){assert(Number.isFinite(value)&&value>0&&t>clock)},
 exponentialRampToValueAtTime(value,t){assert(Number.isFinite(value)&&value>0&&t>clock)}
});
function node(){return {
 frequency:param(),Q:param(),gain:param(),pan:param(),
 connect(destination){this.to=destination;return destination},disconnect(){this.to=null},
 start(t,offset=0){
  assert(t>=clock&&this.to&&this.to.to);
  this.startT=t;this.offset=offset;events.push(this);
 },
 stop(end){
  if(end===undefined){this.cancelled=true;return}
  assert(end>this.startT);
  if(this.buffer)assert(end-this.startT+this.offset<this.buffer.length/ac.sampleRate);
  this.end=end;
 }
}}
const ac={state:'running',get currentTime(){return clock},sampleRate:44100,destination:{},
 createOscillator:node,createBufferSource:node,createGain:node,createBiquadFilter:node,createStereoPanner:node,
 createBuffer(ch,n,rate){assert.equal(ch,1);assert.equal(rate,44100);seeds++;return {length:n,getChannelData:()=>new Float32Array(n)}}};
const g={ac,player:{x:30,y:60},mute:false,document,sound:(f,d,t,v)=>vol=v,Q59FX:{casting:()=>true}};
g.toggleMute=()=>{g.mute=!g.mute};
vm.runInNewContext(src,g);
const {play,stop}=g.Q59Sound;
function signature(event,hero,options={}){
 clock+=1;
 events=[];
 assert(play(event,hero,options),event+' '+hero);
 assert(events.every(e=>Number.isFinite(e.end)));
 const result=events.map(e=>e.frequency.value||e.to.frequency.value).map(x=>Math.round(x/10)*10).join('/');
 for(const e of events)e.onended();
 return result;
}
for(const event of ['attack','hit','skill','ult','support','evolve','dash','land','step','entry','boss','clear','tape']){
 const signatures=[0,1,2].map(i=>signature(event,i,{x:220,speed:150,stage:i,strong:true}));
 if(['skill','attack','tape'].includes(event))assert.equal(new Set(signatures).size,3);
 if(event==='tape')assert(events.every(e=>e.end-clock<=.5));
}
const tones=[0,1,2].map(crystal=>signature('skill',2,{crystal}));
assert.equal(new Set(tones).size,3);
assert.equal(seeds,1);
assert(!play('step',0,{speed:0}));
assert(play('land',0));assert(!play('step',0,{speed:150}));
clock+=1;
events=[];
assert(play('hit',0));assert(!play('hit',0));
g.sound(400,.1,'sine',.2);assert(vol<.05);
g.Q59FX.casting=()=>false;g.sound(400,.1,'sine',.2);assert.equal(vol,.2);
button.onclick();assert(g.mute&&events.every(e=>e.cancelled&&!e.to));assert(!play('skill',1));
g.toggleMute();assert(!g.mute);
events=[];
for(const event of ['skill','evolve','clear','support','attack','ult','tape','boss'])play(event,1);
assert(events.length>0&&events.length<=28);
document.hidden=true;visibility();assert(events.every(e=>e.cancelled));assert(!play('entry',2));
document.hidden=false;assert(play('tape',0));
ac.state='suspended';assert(!play('step',1));stop();
const noAudio={};vm.runInNewContext(src,noAudio);assert.equal(noAudio.Q59Sound.play('skill',1),false);
console.log('PASS foley59: 13 event types, 3 heroes, all tape cues, crystal tones, bounded polyphony and mute.');

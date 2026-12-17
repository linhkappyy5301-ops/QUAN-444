const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const g={Q4Music:{TRACKS:{},_M:{}},document:{getElementById(){return null}},mode:'play'};
vm.createContext(g);
vm.runInContext(fs.readFileSync('dist/score62.js','utf8'),g);
const s=g.Q444Score;
const choose=(scene,data={})=>s.select({scene,...data});
assert.equal(choose('menu'),'save-low');
assert.deepEqual([0,1,2,3].map(hub=>choose('menu',{hub})),['save-low','tet-low','cui-low','xac-low']);
assert.equal(choose('boss',{zone:1}),'than-peak');
assert.equal(choose('combat',{theme:'cho'}),'tet-high');
assert.equal(choose('port',{theme:'lanh'}),'xac-low');
for(const [map,k] of Object.entries(s.chapters)){
 const sc='bai_'+map;
 assert.equal(choose(sc),k+'-low');
 assert.equal(choose(sc,{battle:true}),k+'-high');
 assert.equal(choose(sc,{awake:true,battle:true}),k+'-peak');
}
assert.equal(Object.keys(s.chapters).length,9);
for(const [id,t] of Object.entries(g.Q4Music.TRACKS)){
 const file='dist/'+t.file;assert(t.official&&fs.statSync(file).size<490000&&fs.statSync(file).size>100000);
 assert.equal(t.file,s.path(id));
}
const waiting=[],started=[],stopped=[],voices=[],filters=[];
g.fetch=url=>new Promise(resolve=>waiting.push(()=>resolve({ok:true,arrayBuffer:()=>url})));
const param=()=>({value:0,ramps:[],cancelScheduledValues(){},setValueAtTime(v,t){this.value=v;this.ramps.push([v,t])},
 linearRampToValueAtTime(v,t){this.ramps.push([v,t])},exponentialRampToValueAtTime(v,t){this.ramps.push([v,t])}});
const c={state:'running',currentTime:2,decodeAudioData:(file,ok)=>ok({duration:3840/s.songs[file.split('/').pop().split('-')[0]][1],file}),
 createBufferSource:()=>({connect(){},disconnect(){},start(t,o){started.push([this.buffer.file,t,this.loop,o])},stop(t){stopped.push(t)}}),
 createBiquadFilter:()=>{const b={connect(){},disconnect(){},frequency:param(),Q:param()};filters.push(b);return b},
 createGain:()=>{const o={connect(){},disconnect(){},gain:param()};voices.push(o);return o}};
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const run=(scene,at=c.currentTime)=>{c.currentTime=at;return s.update(scene,c,{})};
async function play(sc,at){run(sc,at);while(waiting.length)waiting.pop()();await tick()}
(async()=>{
 run('menu');run('menu');assert.equal(waiting.length,1);
 run('bai_tet');waiting.pop()();await tick();waiting.pop()();await tick();
 assert.equal(s.state().now,'tet-low');assert.equal(started.length,1);
 run('boss',3);run('boss',4);run('bai_tet',4.1);assert.equal(waiting.length,0,'short boss ignored');
 g.mode='pause';assert.equal(s.cue('menu'),'tet-low');assert(s.level()<.25);
 g.mode='play';assert.equal(s.state().volume,60);s.setVolume(0);assert.equal(s.level(),0);s.setVolume(60);
 run('boss',6);await play('boss',8);
 assert.equal(s.state().now,'than-peak');
 assert(stopped[0]>started[1][1]+3.3);assert(started.every(v=>v[2]));
 const bars=(started[1][1]-started[0][1])*133/240;
 assert(Math.abs(Math.round(bars)-bars)<1e-6,'transition on a bar');
 assert(filters[0].frequency.ramps.at(-1)[0]<900);
 for(const a of voices){assert(a.gain.ramps.every(([v])=>v>=0&&v<=.68));assert(a.gain.ramps.length>=33)}
 run('bai_cuixuong',19);run('bai_cuixuong',22);assert.equal(waiting.length,1);
 s.stop();waiting.pop()();await tick();assert.equal(s.state().now,'');assert.equal(started.length,2);
 assert(stopped.length>=3,'mute includes the old sources as well as the new one');
 let t=25;
 for(const k of Object.keys(s.chapters)){t+=11;await play('bai_'+k,t);await play('bai_'+k,t+2.6);assert.equal(s.state().now,s.chapters[k]+'-low');assert(s.state().buffers<=3)}
 g.Q4Music._M.inCombat=true;run('bai_thanchet',t+12);await play('bai_thanchet',t+15.1);
 assert.equal(s.state().now,'than-high');
 assert(stopped.at(-1)-started.at(-1)[1]>2.8);
 const before=started.length;s.finish();await play('menu',t+15.4);assert.equal(started.length,before);
 console.log('PASS music • 15 cues, races, downbeats, fades, source retirement, pause, silence, LRU');
})().catch(e=>{console.error(e);process.exitCode=1});

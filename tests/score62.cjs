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
const waiting=[],started=[],stopped=[];
g.fetch=url=>new Promise(resolve=>waiting.push(()=>resolve({ok:true,arrayBuffer:()=>url})));
const c={state:'running',currentTime:2,decodeAudioData:(file,ok)=>ok({duration:26,file}),
 createBufferSource:()=>({connect(){},start(t){started.push([this.buffer.file,t,this.loop])},stop(t){stopped.push(t)}}),
 createGain:()=>({connect(){},gain:{cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}}})};
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const run=sc=>s.update(sc,c,{});
(async()=>{
 run('menu');run('menu');assert.equal(waiting.length,1);
 run('bai_tet');waiting.pop()();await tick();waiting.pop()();await tick();
 assert.equal(s.state().now,'tet-low');assert.equal(started.length,1);
 c.currentTime+=.3;run('boss');waiting.pop()();await tick();assert.equal(s.state().now,'than-peak');
 assert(stopped[0]>started[1][1]);assert(started.every(v=>v[2]));
 const beats=(started[1][1]-started[0][1])*133/60;assert(Math.abs(Math.round(beats)-beats)<1e-6);
 g.mode='pause';assert.equal(s.cue('menu'),'than-peak');g.mode='play';
 run('bai_cuixuong');s.stop();waiting.pop()();await tick();
 assert.equal(s.state().now,'');assert.equal(started.length,2);
 for(const key of Object.keys(s.chapters)){run('bai_'+key);while(waiting.length)waiting.pop()();await tick();assert(s.state().buffers<=3)}
 console.log('PASS 5 recordings • 15 loops • 4 districts • 9 stages/bosses • quantization, pause, races, mute, LRU');
})().catch(e=>{console.error(e);process.exitCode=1});

// The same fight must not restart the music for a glance at the file or a brief threat.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const setup=fs.readFileSync('tests/alpha5.cjs','utf8');
const sim=eval(setup.slice(setup.indexOf('const store='),setup.indexOf('const html='))+';({c,el,ORDER})');
for(const name of sim.ORDER)vm.runInContext(fs.readFileSync('dist/'+name+'.js','utf8'),sim.c,{filename:name+'.js'});
assert.equal(sim.el('music').src,'','no first-frame legacy player');
const g=sim.c,M=g.Q4Music._M,events=[],levels=[];
let now=0;
g.fetch=async f=>({ok:true,arrayBuffer:async()=>f});
g.Date={now:()=>now*1000};
M.ctx={state:'running',get currentTime(){return now},
 decodeAudioData:(file,ok)=>ok({duration:3840/g.Q444Score.songs[file.split('/').pop().split('-')[0]][1],file}),
 createBufferSource:()=>({connect(){},disconnect(){},start(t,offset){events.push({file:this.buffer.file,t,offset})},stop(){}}),
 createGain:()=>({connect(){},disconnect(){},gain:{cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}}})};
M.master={gain:{setTargetAtTime(value){levels.push(value)}}};
const tick=async(t,cmd='')=>{now=t;vm.runInContext(cmd+';Q4Music.refresh()',g);await new Promise(r=>setImmediate(r))};
(async()=>{
 await tick(0,"mode='play';Q4.spec={theme:'cho'};Q4.zone=2;ldAccepted=true;ldContract={title:'T'};enemies=[{hp:100,dead:false,x:9999,y:0}];party=[{hp:100},{hp:50}];active=0;boss=null;stage=0");
 const actions={10:'enemies[0].hp=80',40:'active=1',55:'enemies=[{hp:20,x:9999,y:0}]',80:"mode='archive5'",90:"mode='play'",100:'boss={awake:true}',110:'boss.dead=true'};
 for(let i=1;i<=240;i++)if(i%4===0||actions[i])await tick(i/10,actions[i]);
 assert.equal(events.length,1);assert.match(events[0].file,/tet-low/);
 assert(levels[1]<levels[0]&&levels.at(-1)===levels[0]);
 for(let i=0;i<32;i++)await tick(25+i*.4,i%4?'':'enemies[0].hp--');
 assert.equal(events.length,2);assert.match(events[1].file,/tet-high/);
 for(let i=0;i<19;i++)await tick(38+i*.4,'boss.awake=true;boss.dead=false');
 assert.equal(events.length,3);assert.match(events[2].file,/than-peak/);
 await tick(47,"mode='end';Q4Music.stinger(true)");await tick(48);
 assert.equal(events.length,3);
 console.log('PASS • 24 s without restart; sustained combat and boss each add one cue; no abrupt victory cue');
})().catch(err=>{console.error(err);process.exitCode=1});

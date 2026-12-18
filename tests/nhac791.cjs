// Accelerate the audio clock without changing the mixer or using game RNG.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../choi'),starts=[];
const context={
 state:'running',currentTime:0,
 createBufferSource:()=>({connect(){},start(t){starts.push(t)},stop(){}}),
 createGain:()=>({connect(){},gain:{setValueAtTime(){},cancelAndHoldAtTime(){},linearRampToValueAtTime(n){assert(n>=0&&n<=.60)}}}),
 decodeAudioData(buf,ok){ok({duration:24})}
};
const env={Q4Music:{TRACKS:{},_M:{ctx:context}},document:{getElementById:()=>null},Q4:{onEnter:[],zone:0},mode:'play',active:0,ldAccepted:true,
 fetch:async url=>({ok:fs.existsSync(path.join(root,url.split('?')[0])),arrayBuffer:async()=>null})};
vm.runInNewContext(fs.readFileSync(path.join(root,'score62.js'),'utf8'),env);
const q=env.Q444Score;
(async()=>{
 const ids=[];
 async function tick(scene){
  q.update(scene,context,{});await new Promise(setImmediate);
  const id=q.state().now;if(id!==ids.at(-1))ids.push(id);
  context.currentTime+=.4;
 }
 const scenes=['menu','hq','street','market','combat','b3','port','boss'];
 for(let j=0;j<2080;j++){
  env.Q4.zone=j%4;env.active=j%6;env.Q64Meteor={active:j%2,state:{phase:'hunt'}};
  await tick(scenes[j%scenes.length]);
 }
 const order=['save','than','tron','xac','vndna','cui','tet','sao','ran'];
 const expected=['a','b'].flatMap(verse=>order.flatMap(s=>
  s==='tet'?['tet-high']:[s+'-bed',s+'-'+(s==='cui'?'a':verse)]));
 assert.deepEqual(ids,[...expected,'save-bed']);
 starts.slice(1).forEach((t,i)=>assert(Math.abs(t-starts[i]-24)<.001));
 assert(q.mixGain('save-a')<q.mixGain('save-bed'));
 for(let i=0;i<12;i++)await tick('bai_tet');
 assert.equal(ids.at(-1),'tet-high');
 env.mode='pause';for(let i=0;i<100;i++)await tick('menu');
 assert.equal(ids.at(-1),'tet-high');
 env.mode='play';for(let i=0;i<14;i++)await tick('story');
 assert.equal(ids.at(-1),'xac-bed');
 for(let i=0;i<180;i++)await tick('story');
 assert.deepEqual(ids.slice(-4),['xac-bed','xac-a','xac-bed','xac-b']);
 env.mode='duel5';for(let i=0;i<34;i++)await tick('menu');
 assert.equal(ids.at(-1),'vndna-bed');
 q.stop();assert.equal(q.state().voices,0);
 env.mode='menu';env.navigator={connection:{saveData:true}};
 const count=starts.length;
 for(let i=0;i<100;i++)await tick('menu');
 assert.equal(starts.length,count+1);
 for(let i=0;i<30;i++)await tick('menu');
 assert(Math.abs(starts.at(-1)-starts.at(-2)-48)<.001);
 const oldSong=ids.at(-1).split('-')[0];
 for(let i=0;i<65&&ids.at(-1).startsWith(oldSong+'-');i++)await tick('menu');
 assert(starts.at(-1)>context.currentTime);
 const scheduled=q.state().now;
 q.stop();await tick('menu');
 assert.equal(q.state().now,scheduled,'an unheard queued song stays next');
 console.log('PASS 9 songs per rotation, 34 passages over two rotations, named level, pause, story, duel, mute, Save-Data and interrupted crossfade');
})().catch(e=>{console.error(e);process.exitCode=1});

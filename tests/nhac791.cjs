// Drive the production score and map reader at the mixer's 400 ms cadence.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../choi');
const keys=['save','than','tron','xac','vndna','cui','tet','sao','ran'];
const song=id=>id.split('-')[0];
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
function fixture(catalog={}){
 const starts=[],titles=[],filters=[];
 const ctx={
  state:'running',currentTime:0,
  createBufferSource:()=>({connect(){},start(t){starts.push(t)},stop(){}}),
  createGain:()=>({connect(){},gain:{setValueAtTime(){},cancelAndHoldAtTime(){},linearRampToValueAtTime(n){assert(n>=0&&n<=.60)}}}),
  createBiquadFilter:()=>({connect(){},Q:{},frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(v){filters.push(v)}}}),
  decodeAudioData(buf,ok){ok({duration:24})}
 };
 const qm={TRACKS:{},_M:{ctx,rot:{catalog}},saveRotation(data){this._M.rot.catalog=data}};
 const env={Q4Music:qm,document:{getElementById:()=>null},Q4:{zone:0,spec:{}},mode:'play',ldAccepted:true,
  Q444SongTitle:name=>{if(name)titles.push(name)},
  fetch:async url=>({ok:fs.existsSync(path.join(root,url.split('?')[0])),arrayBuffer:async()=>null})};
 vm.createContext(env);
 for(const name of ['nhac-canh.js','score62.js'])vm.runInContext(read(name),env,{filename:name});
 const q=env.Q444Score,ids=[];
 async function tick(scene='menu',n=1){
  for(let i=0;i<n;i++){
   q.update(scene,ctx,{});await new Promise(setImmediate);
   const id=q.state().now;
   if(id&&id!==ids.at(-1))ids.push(id);
   ctx.currentTime+=.4;
  }
 }
 return {q,qm,tick,env,ctx,starts,titles,filters,ids};
}
(async()=>{
 const normal=fixture(),{q,qm,ids,tick,starts,titles}=normal;
 const expected=keys.flatMap(k=>['bed','alt','a','b','hook'].map(part=>k+'-'+part));
 assert.equal(new Set(expected.map(id=>q.path(id))).size,45);
 for(const id of expected){
  assert.equal(qm.TRACKS[id].file,q.path(id));
  assert(fs.statSync(path.join(root,q.path(id))).size>1000,id);
  if(/-(a|b|hook)$/.test(id))assert(q.mixGain(id)<q.mixGain(song(id)+'-bed'));
 }
 // Two sections per visit. Three cycles expose both beats and all three vocals.
 await tick('menu',54*60-10);
 assert.equal(ids.length,54,ids.join(','));
 assert.deepEqual(new Set(ids),new Set(expected));
 assert.equal(titles.length,27,'one title per song, not per passage');
 for(let i=0;i<54;i+=2){
  assert.match(ids[i],/-(bed|alt)$/);assert.match(ids[i+1],/-(a|b|hook)$/);
  assert.equal(song(ids[i]),song(ids[i+1]));
  assert.equal(titles[i/2],q.title(ids[i]));
 }
 for(let i=0;i<54;i+=18)assert.deepEqual(new Set(ids.slice(i,i+18).map(song)),new Set(keys));
 for(const k of keys)assert.equal(q.state().counts[k],3);
 starts.slice(1).forEach((t,i)=>assert(Math.abs(t-starts[i]-24)<.001));
 const named=fixture();
 await named.tick('bai_tet',350);
 assert.deepEqual(new Set(named.ids),new Set(expected.filter(k=>song(k)==='tet')));
 assert.equal(named.q.state().counts.tet,1);
 named.env.mode='pause';const last=named.ids.at(-1);
 await named.tick('menu',110);assert.equal(named.ids.at(-1),last);
 named.env.mode='play';await named.tick('story',40);
 assert.equal(named.q.state().heard,'xac');
 await named.tick('story',145);assert.notEqual(named.q.state().heard,'xac','story may return to the rotation');
 named.env.mode='duel5';await named.tick('menu',40);assert.equal(named.q.state().heard,'vndna');
 named.q.stop();assert.equal(named.q.state().voices,0);
 const map=fixture();
 map.env.Q4.spec.weather='mưa';
 await map.tick('street',10);
 assert.equal(map.q.state().heard,'tron','rain and street overlap');
 const rain=map.filters.at(-1);await map.tick('b3',1);assert(map.filters.at(-1)<rain);
 await map.tick('boss',10);assert.match(map.ids[1],/-hook$/);
 assert.equal(map.starts[1]-map.starts[0],6,'boss vocal after four bars');
 const fight=fixture();await fight.tick('combat',40);
 assert.equal(fight.starts[1]-fight.starts[0],12,'combat vocal after eight bars');
 const meteor=fixture();meteor.env.Q64Meteor={active:true};await meteor.tick('street');
 assert.equal(meteor.q.state().heard,'sao');
 const saver=fixture();saver.env.navigator={connection:{saveData:true}};
 await saver.tick('menu',100);assert.equal(saver.starts.length,1);
 await saver.tick('menu',30);assert(Math.abs(saver.starts[1]-saver.starts[0]-48)<.001);
 for(let i=0;i<65&&saver.starts.length<3;i++)await saver.tick();
 assert(saver.starts.at(-1)>saver.ctx.currentTime);
 const scheduled=saver.q.state().now;
 assert.equal(saver.q.state().counts[song(scheduled)],0,'a pending crossfade does not count');
 saver.q.stop();await saver.tick();
 assert.equal(saver.q.state().now,scheduled,'an interrupted crossfade leaves the unheard song next');
 // Radio uses full listening counts, independent of the regular shuffle bag.
 const counts=Object.fromEntries(keys.map(k=>[k,k==='tet'?0:k==='ran'?1:4]));
 const r=fixture({order:keys,counts,bag:['than','save','vndna']});
 await r.tick('menu',10);
 const radio=r.q;assert.equal(radio.radioStart(),radio.title('tet'));
 assert.equal(radio.state().counts.tet,0);
 await r.tick('menu',14);assert.equal(radio.state().heard,'tet');
 assert.equal(radio.state().counts.tet,1);
 await r.tick('menu',90);assert.equal(radio.state().heard,'ran');
 assert.equal(radio.state().counts.ran,2);
 assert.equal(radio.radioStart(),radio.title('tet'));
 await r.tick('menu',14);assert.equal(radio.state().counts.tet,2);
 radio.radioStop();assert.equal(radio.radioState().active,false);
 assert.equal(r.qm._M.rot.catalog.counts.tet,2);
 const street=fixture({order:keys,counts:{...counts},bag:['save','cui','vndna']});
 await street.tick('menu',12);street.q.radioOnce();
 await street.tick('street',16);assert.equal(street.q.state().heard,'tet');
 assert.equal(street.q.radioState().active,false);
 await street.tick('street',125);
 assert.equal(street.q.state().heard,'vndna','a street broadcast returns to the local soundtrack');
 const draws=new Set();
 for(const n of [0,1]){
  const tie=fixture({order:keys,counts:{...counts,tet:0,ran:0}});
  tie.env.crypto={getRandomValues:a=>a.fill(n)};
  draws.add(tie.q.radioStart());
 }
 assert.deepEqual(draws,new Set([radio.title('tet'),radio.title('ran')]),'random ties stay within the least-heard group');
 console.log('PASS 45 passages, three full rotations, weather, combat, titles, chapters, pause, story, duel, Save-Data, crossfade and least-heard Radio 444');
})().catch(e=>{console.error(e);process.exitCode=1});

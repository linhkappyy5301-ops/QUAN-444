#!/usr/bin/env node
// Node 18+ with no packages. Only run against a trusted checkout.
// Usage: node dao1393.cjs <repository-root> [--baseline] [--bundle]
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const args=process.argv.slice(2);
const root=args[0]&&!args[0].startsWith("--")?args.shift():path.resolve(__dirname,"..");
if(!root||args.some(s=>!['--bundle','--baseline'].includes(s)))
  throw Error('Usage: node dao1393.cjs <repo> [--baseline] [--bundle]');
const baseline=args.includes('--baseline'),bundle=args.includes('--bundle');
const dir=path.resolve(root,'11/choi');
const read=file=>fs.readFileSync(path.join(dir,file),'utf8');
const copies={};
if(bundle){
  for(const name of fs.readdirSync(dir).filter(f=>/^gom-\d+\.js$/.test(f))){
    const src=read(name),key='Object.assign(Q37.k,';
    assert.ok(src.includes(key),'unexpected bundle format');
    Object.assign(copies,JSON.parse(src.slice(src.indexOf(key)+key.length,src.lastIndexOf(');'))));
  }
}
const scripts=['life72-data.js','life72.js'].map(filename=>{
  const code=bundle?copies[filename]:read(filename);
  assert.ok(code,'missing '+filename);
  return new vm.Script(code,{filename});
});
const plain=obj=>JSON.parse(JSON.stringify(obj));
const key='qt444-life-v1',noop=()=>{},expected=[1,5,2,4,3,0,0,5,4,2];
function launch(raw=null) {
  // Keep the island module and its JSON load/save, deployment and result handlers intact.
  // Only the surrounding game, DOM and storage device are simulated.
  let writes=0;
  const local={
    getItem(k){assert.equal(k,key);return raw},
    setItem(k,v){assert.equal(k,key);assert.equal(typeof v,'string');writes++;raw=v}
  };
  const c=vm.createContext({
    document:{getElementById:id=>['life72','life72Open','start'].includes(id)?{addEventListener:noop}:null,addEventListener:noop},
    addEventListener:noop,Q98Save:{local},Q4:{onEnter:[]},Q75:{unlocked:()=>true},
    Q60Quick:{launch:()=>c.ldBoard()},
    LD:{coins:0,completed:0},mode:'menu',chosen:0,ldAccepted:false,ldRewarded:false,
    ldResetMenu:noop,ldHQ:noop,selectHero:noop,ldSave:noop,
    ldBoard(){c.mode='board'},
    ldBrief(contract){c.ldContract=contract;c.mode='brief'},
    ldComplete(win){if(c.ldRewarded)return;c.ldRewarded=true;if(win)c.LD.completed++;c.mode='end'}
  });
  for(const script of scripts)script.runInContext(c);
  assert.ok(c.Q72Life,'calendar did not initialise');
  function deploy(hero,from=hero){
    assert.equal(c.Q72Life.contract(from),true,'failed to reserve contract');
    const contract={title:'Local test',rank:'D'};
    c.ldBrief(contract);
    if(from!==hero){c.Q72Life.setLead(contract,hero);c.chosen=hero}
    c.mode='play';c.ldAccepted=true;
    for(const hook of c.Q4.onEnter)hook({},0);
    assert.equal(c.Q72Life.read().run,true,'entry handler missed the contract');
  }
  function finish(result){
    if(result==='left')c.ldResetMenu();
    else c.ldComplete(result==='win');
  }
  return {c,deploy,finish,read:()=>plain(c.Q72Life.read()),raw:()=>raw,writes:()=>writes};
}
const fresh=launch().read();
const start=(changes={})=>JSON.stringify({...fresh,week:5,...changes});
let passed=0,failed=0;
function check(title,test){
  try{test();passed++}
  catch(err){failed++;console.error('FAIL',title,err.message.slice(0,450))}
}
if(!baseline)check('old pair name in the journal, before and after reload',()=>{
  const row={kind:'mission',title:'An & Uni',text:'Đã gặp An & Uni.',reward:'An & Uni · +20',extra:{title:'An & Uni',reward:'Đội An & Uni'}};
  const raw=start({hero:8,slot:1,rep:8,journal:[row]});
  const game=launch(raw);
  game.c.LD.coins=310;
  const next=JSON.parse(raw.replaceAll('An & Uni','An & U Nhi').replaceAll('An & Unhi','An & U Nhi'));
  assert.deepEqual(game.read(),{...next,cash:310});
  assert.equal(game.writes(),0);
  game.deploy(8);game.finish('loss');
  assert.deepEqual(launch(game.raw()).read().journal[0],next.journal[0]);
});
for(const hero of expected.keys())for(const result of ['win','loss','left','interrupted']){
  check('hero '+hero+' '+result,()=>{
    const game=launch(start());game.deploy(hero);
    if(result!=='interrupted')game.finish(result);
    const current=JSON.parse(game.raw()),reloaded=launch(game.raw()),after=reloaded.read();
    assert.equal(current.week,5);assert.equal(current.slot,1);
    if(result==='win'&&hero>=8&&baseline){
      assert.deepEqual(current.sounds,[0,null]);
      assert.equal(after.week,1);assert.equal(after.slot,0);
      console.log('Confirmed baseline reset for hero '+hero+', week 5/1 -> 1/0');
      return;
    }
    assert.equal(after.week,5);assert.equal(after.slot,1);assert.equal(after.hero,hero);
    assert.equal(after.run,false);assert.equal(after.journal.length,1);
    assert.equal(after.clues,Number(result==='win'));
    assert.equal(reloaded.writes(),0,'reload wrote to storage');
    if(result==='win'){
      assert.equal(after.journal[0].sound,expected[hero]);
      assert.deepEqual(after.sounds,[...new Set([0,expected[hero]])]);
      const saved=game.raw();game.finish('win');
      assert.equal(game.raw(),saved,'duplicate result changed save');
    }else{
      assert.deepEqual(after.sounds,[0]);assert.equal(after.journal[0].lost,true);
      assert.equal(after.journal[0].sound,undefined);
    }
  });
}
const old={
  week:5,hero:8,slot:1,rep:9,clues:1,art:2,sounds:[0,3,null,5],
  journal:[{kind:'mission',title:'Prior victory',text:'Done',reward:'Paid'}],
  items:['First gift'],bonds:{hero2:1},favors:2,work86:[2,1,0,5],fullStamps25:1,
  tapes:[{week:4,track:0,a:0,b:3,vocal:false,clues:4}],mix:{track:0,a:5,b:3,vocal:true}
};
for(const sounds of [[0,null],[0,3,null,5],[0,null,3,null,5],[0,3,5]]){
  check('old save '+JSON.stringify(sounds),()=>{
    const raw=start({...old,sounds}),game=launch(raw);
    assert.equal(game.writes(),0);assert.equal(game.raw(),raw);
    if(baseline&&sounds.includes(null)){assert.deepEqual(game.read(),fresh);return}
    const cleaned=sounds.filter(n=>n!==null);
    assert.deepEqual(game.read(),{...JSON.parse(raw),sounds:cleaned});
    game.deploy(1);game.finish('loss');
    const again=launch(game.raw()).read();
    assert.deepEqual(again.sounds,cleaned);assert.equal(again.week,5);assert.equal(again.slot,2);
    assert.equal(again.clues,old.clues);assert.equal(again.rep,old.rep);
    for(const field of ['items','tapes','mix','bonds','work86'])assert.deepEqual(again[field],old[field]);
    assert.deepEqual(again.journal[0],old.journal[0]);
  });
}
for(const bad of [null,[],[null,0],[1,0],[0,6],[0,-1],[0,1.5],[0,'2'],[0,null,6],[0,null,{}]]){
  check('invalid sound list '+JSON.stringify(bad),()=>{
    const raw=start({...old,sounds:bad}),game=launch(raw);
    assert.deepEqual(game.read(),fresh);assert.equal(game.writes(),0);assert.equal(game.raw(),raw);
  });
}
for(const bad of [{v:2},{slot:10},{hero:100},{journal:[{title:'x',text:'y',sound:9}]},{tapes:[{}]}]){
  check('unrelated corruption '+JSON.stringify(bad),()=>{
    assert.deepEqual(launch(start({...old,...bad})).read(),fresh);
  });
}
check('invalid JSON',()=>assert.deepEqual(launch('{broken').read(),fresh));
if(!baseline){
  for(const hero of [8,9]){
    check('repeat win and week rollover '+hero,()=>{
      const game=launch(start({slot:13,journal:Array.from({length:13},()=>({kind:'mission',title:'x',text:'ok'})),sounds:[0,expected[hero]]}));
      game.deploy(hero,0);game.finish('win');
      const next=launch(game.raw()),end=next.read();
      assert.equal(end.slot,14);assert.equal(end.hero,hero);
      assert.equal(end.tapes[0].b,expected[hero]);assert.deepEqual(end.sounds,[0,expected[hero]]);
      assert.equal(next.c.Q72Life.nextWeek(),true);
      const after=launch(next.raw()).read();
      assert.equal(after.week,6);assert.equal(after.slot,0);assert.equal(after.clues,0);
      assert.deepEqual(after.tapes,end.tapes);assert.deepEqual(after.sounds,end.sounds);
    });
    check('matches an authored sound in first scene '+hero,()=>{
      const days=launch().c.Q72Days;
      assert.equal(days.heroes[hero].scenes[0].choices[0].sound,expected[hero]);
    });
  }
  check('future hero missing from mapping',()=>{
    const game=launch(start());
    const heroes=game.c.Q72Days.heroes;
    heroes.push(heroes[0]);game.deploy(heroes.length-1);game.finish('win');
    // A future hero can have no journal sound. The unlocked list must stay valid.
    assert.deepEqual(JSON.parse(game.raw()).sounds,[0]);
  });
}
console.log([bundle?'bundle':'source',baseline?'baseline':'candidate',passed+' pass',failed+' fail'].join(' | '));
if(failed)process.exitCode=1;

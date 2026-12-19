// node tests/ngaytuan992.cjs — exercise the real local-account calendar and
// contract ledger in memory, with a device clock that can cross midnight.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=name=>fs.readFileSync(path.join(__dirname,'../choi',name+'.js'),'utf8');
const storage=()=>{
 const data=new Map();
 return {setItem:(k,v)=>data.set(k,v),getItem:k=>data.get(k)??null,removeItem:k=>data.delete(k),keys:()=>[...data.keys()]};
};
const local=storage(),session=storage();
let now=new Date(2026,11,20,23,58),snapshot={coins:0,xp:0,crystals:0},writes=0;
class Clock extends Date{
 constructor(...args){super(...(args.length?args:[+now]))}
 static now(){return +now}
}
function load(){
 const messages=[],listeners={};
 const g=vm.createContext({
  Date:Clock,URLSearchParams,location:{search:'?khach'},setInterval(){},addEventListener(){},
  document:{readyState:'loading',addEventListener:(k,fn)=>listeners[k]=fn,getElementById:()=>null,querySelector:()=>null},
  Q98Save:{local,session,directory:()=>({accounts:{}})},Q75:{trial:{lead:0},unlocked:()=>true},
  Q4:{spec:{},onEnter:[]},LD:structuredClone(snapshot),chars:Array(6).fill({}),active:0,over:0,
  mode:'play',ldContract:{rank:'F'},ldAccepted:true,ldRewarded:false,boss:null,enemies:[],
  q4Final:()=>true,ldReady:()=>true,messages,toast:msg=>messages.push(msg),
  ldUpgradeCoins:(base,level)=>{assert.equal(level,0);return base*10},
  ldSave(){writes++;snapshot=structuredClone(g.LD);return true}
 });
 for(const name of ['taikhoan77','progress82'])vm.runInContext(source(name),g);
 listeners.DOMContentLoaded();
 return g;
}
const daily=g=>g.Q77Acc.daily,kill=(g,marked=0)=>g.Q82.defeat({dead:true,hp:0,marked});
const win=(g,rank='F')=>{
 g.ldContract={rank};g.ldRewarded=true;
 g.Q82.event('win');g.Q82.event('win'); // duplicate settlement
 g.ldRewarded=false;
};
const wallet=g=>[g.LD.coins,g.LD.xp,g.LD.crystals,g.Q82.state.done,g.Q82.state.weeks];
const port=g=>g.Q82.outfit('ben-cang').have;
let game=load();
daily(game).orders=['kill','scan','gem'].map(id=>({id,have:0,done:false}));
game.Q4.spec.practice=true;
kill(game,5);game.Q82.event('skill');game.Q82.event('scan',3);win(game);
game.Q4.spec.practice=false;
assert.ok([...game.Q82.rows(),...game.Q82.weekRows()].every(o=>!o.have));
game.Q82.event('scan',3);
for(let i=0;i<8;i++)game.Q82.event('gem');
for(let i=0;i<12;i++)game.Q82.event('skill');
for(let i=0;i<3;i++)win(game);
for(let i=0;i<24;i++)kill(game,i<5?1:0);
assert.deepEqual(wallet(game),[280,40,0,4,0]);
assert.equal(port(game),0);
game=load();
assert.equal(daily(game).orders[0].have,24);
const before=writes;
const last={dead:true,hp:0,marked:1};
game.Q82.defeat(last);game.Q82.defeat(last);
assert.equal(writes,before+1,'a kill with a mark is a single transaction');
assert.match(game.messages.at(-1),/Đủ việc ngày · Đủ việc tuần · \+380 xu/);
assert.deepEqual(wallet(game),[660,60,1,6,1]);
assert.equal(port(game),3);
assert.ok(daily(game).chest&&game.Q82.state.daily.chest);
game=load();
assert.deepEqual(wallet(game),[660,60,1,6,1]);
assert.ok([...game.Q82.rows(),...game.Q82.weekRows()].every(o=>o.done));
game.mode='end';
assert.equal(game.Q82.price,1800);
assert.equal(game.Q82.unlock(0),false,'660 coins no longer cover a second skill');
game.LD.coins+=game.Q82.price-180; // Additional hunt income leaves the same calendar balance.
assert.ok(game.Q82.unlock(0));
assert.equal(game.Q82.unlock(0),false);
assert.equal(game.Q82.used,1);
game.mode='play';
now=new Date(2026,11,21,0,0); // Monday
game.Q77Acc.tick();
assert.ok([...game.Q82.rows(),...game.Q82.weekRows()].every(o=>!o.have));
assert.equal(snapshot.missions82.daily.day,'2026-12-21');
assert.equal(snapshot.missions82.daily.chest,false);
assert.equal(port(game),3);
assert.deepEqual(wallet(game),[480,60,1,6,1]);
for(let i=0;i<12;i++)game.Q82.event('skill');
now=new Date(2026,11,22,0,1); // midweek rollover
game=load();
assert.ok(game.Q82.weekRows()[1].done);
assert.equal(game.Q82.hasSecond(0),true);
assert.deepEqual(wallet(game),[550,60,1,7,1]);
assert.equal(port(game),3);
now=new Date(2026,11,28,0,0);
game.Q77Acc.tick();
assert.ok(game.Q82.weekRows().every(o=>!o.have));
assert.equal(port(game),3);
assert.deepEqual(wallet(game),[550,60,1,7,1]);
win(game,'S');
assert.equal(port(game),4);
const paid=wallet(game);
delete snapshot.missions82.done; // legacy save missing its lifetime counter
game=load();
assert.ok(game.Q82.state.done>=3);
assert.deepEqual(wallet(game).slice(0,3),paid.slice(0,3));
const repaired=wallet(game);
game=load();
assert.deepEqual(wallet(game),repaired);
console.log('PASS daily/weekly orders, combined receipts, save recovery, midnight, Monday, outfits and skill credits');

// node tests/ghim1393.cjs — Q75 persistence and settlement, no browser required.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const script=new vm.Script(fs.readFileSync(path.join(__dirname,'../11/choi/tuyen75.js'),'utf8'));
const noop=()=>{};
let disk=null,conflict=false;
function boot(){
 const c=vm.createContext({
  LD:JSON.parse(disk||'null')||{coins:8,completed:0,upgrades:Array(10).fill(0)},
  chars:Array.from({length:10},(_,i)=>({name:'Hero '+i})),
  chosen:0,mode:'play',ldDeploy:noop,ldAccepted:true,ldRewarded:false,
  ldSave(){if(conflict)return false;disk=JSON.stringify(c.LD);return true},
  Q4:{onEnter:[],spec:{}},Q444Next:{state:{}},portraitURL72:i=>'avatar'+i,toast:noop,queueMicrotask:noop
 });
 script.runInContext(c);
 c.hunt=({won=true,rank='D',scan=false,cast=false,evolve=false,hit=false,extra={}}={})=>{
  c.ldContract={rank,...extra};c.Q4.onEnter[0](c.Q4.spec,0);
  if(hit)c.Q75.enemyDamage(10);
  if(scan)c.Q75.scanned();
  if(cast)c.Q75.action('skill',c.chosen);
  if(evolve)c.Q75.action('evolve',c.chosen);
  if(won)c.LD.completed++;
  const msg=c.Q75.settle(won);c.ldSave();
  assert.equal(c.Q75.settle(won),'');
  return msg;
 };
 return c;
}
let c=boot();
for(const i of [0,10,-1,2.1,'8',NaN])assert.equal(c.Q75.setPin(i),false);
assert.equal(c.Q75.pin(),null);assert(c.Q75.setPin(8));
assert.equal(c.LD.goal80,'hunt');assert.equal(c.Q75.main,0);
const saved=JSON.parse(disk);
c=boot();assert.equal(c.Q75.pin(),8);assert.deepEqual(JSON.parse(JSON.stringify(c.LD)),saved);
conflict=true;assert.equal(c.Q75.setPin(9),false);assert.equal(c.Q75.pin(),8);
assert.equal(c.Q75.unpin(),false);assert.equal(c.Q75.pin(),8);conflict=false;
assert(c.Q75.unpin());assert.equal(boot().Q75.pin(),null);assert(!c.LD.goal80);
assert(c.Q75.setPin(2));assert.match(c.hunt({rank:'F'}),/0 → 1\/2/);
assert.match(c.hunt({rank:'F'}),/1 → 2\/2/);assert(c.Q75.unlocked(2));
assert.equal(c.Q75.pin(),null);assert(!('goal80' in c.LD));
c=boot();assert.equal(c.Q75.pin(),null);assert(!c.Q75.setPin(2));
assert(c.Q75.setPin(8));const merits={scan:true,cast:true,evolve:true};
assert.match(c.hunt({...merits,won:false}),/Cần thắng/);
assert.match(c.hunt({...merits,rank:'E'}),/Cần hạng D/);
assert.match(c.hunt({cast:true}),/Đánh trúng quái hoặc nhặt vật chứng/);
assert.equal(c.LD.roster75.takes139,0,'Dùng chiêu mà không ghi vật chứng không đủ điều kiện');
assert.match(c.hunt({scan:true}),/Cần dùng chiêu/);
assert.equal(c.LD.roster75.takes139,0,'Có vật chứng mà không dùng chiêu không đủ điều kiện');
for(const extra of [{practice:true},{gate22:true},{arena999:true}]){
 assert(!c.hunt({...merits,extra}).includes('Đã ghim'));
}
assert.match(c.hunt(merits),/0 → 1\/3/);assert.match(c.hunt(merits),/1 → 2\/3/);
assert.equal(c.LD.roster75.stars139,2);
assert(c.Q75.setPin(9));assert.equal(c.Q75.pin(),9);
assert.match(c.hunt({cast:true,scan:true}),/Cần tiến hóa/);
assert(c.Q75.unlocked(8));assert(!c.Q75.unlocked(9));
c=boot();assert.equal(c.Q75.pin(),9);assert.equal(c.LD.coins,8);
assert.match(c.hunt({rank:'S+',evolve:true}),/2 → 3\/3/);
assert(c.Q75.unlocked(9));assert(!('pin1393' in c.LD.roster75));assert(!c.LD.goal80);
c=boot();assert.equal(c.Q75.pin(),null);assert(c.Q75.unlocked(8));assert(c.Q75.unlocked(9));
disk=JSON.stringify({completed:4,roster75:{v:1,joined:[0,2,1],main:1,bench:[2,0]}});
c=boot();assert(c.Q75.setPin(3));c.hunt();assert.match(c.hunt({hit:true}),/1 → 0\/3 · Chuỗi đã ngắt/);
console.log('Pins • validation, rollback, reload, separate epic tallies, excluded trials, loss, joining and streak reset passed');

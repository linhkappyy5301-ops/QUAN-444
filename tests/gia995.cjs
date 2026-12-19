// node tests/gia995.cjs · The six heroes use the same forge and skill wallet.
// Combat992 loads the real page scripts against an isolated in-memory profile.
'use strict';
const vm=require('node:vm'),world=require('./combat992.cjs');

function exercise(){
 const price=[500,1020,1800,2790,3800],gem=[2,3,4,5,6];
 const plan=id=>QPlan991.list().find(x=>x.id===id);
 const saved=()=>ldRead(JSON.parse(Q98Save.local.getItem('qt444-living-v1')));
 const wallet=()=>[LD.coins,LD.crystals,...LD.upgrades,...Q82.state.second];
 const denied=fn=>{
  const before=wallet();
  assert.equal(fn(),false);
  assert.deepEqual(wallet(),before,'Rejected purchase must leave all balances intact');
 };
 assert.equal(Q82.price,1800);
 assert.equal(LD.coins,120);
 assert.equal(plan('forge-0').action,'mine992');
 const jobs=Q72Life.jobs86(),mine=jobs.find(j=>j.id==='mine'),rice=jobs.find(j=>j.id==='rice');
 assert(mine.gems>=gem[0]&&rice.coins>0);
 assert(Math.ceil((price[0]-LD.coins)/rice.coins)+1<=14,'Tier 1 can be funded via starter errands');
 LD.crystals=gem[0];
 assert.equal(plan('forge-0').action,'rice992');
 assert.match(plan('forge-0').advice,/380 xu/);
 assert.match(plan('skill-0').advice,/1680 xu/);
 mode='hq';LD.coins=price[0];
 assert.equal(plan('forge-0').action,'forge992');
 assert.match(plan('forge-0').advice,/500 xu/);
 denied(()=>ldForge(3)); // locked hero
 LD.roster75.joined=[0,1,2,3,4,5];
 const originalSave=ldSave;
 try{
  ldSave=()=>false;
  denied(()=>ldForge(0));
  Q82.state.done=1;LD.coins=Q82.price;
  denied(()=>Q82.unlock(0));
 }finally{ldSave=originalSave}
 Q82.state.done=0;
 denied(()=>Q82.unlock(0)); // lacks a quest credit

 for(let i=0;i<6;i++){
  let spent=0;
  for(let level=0;level<5;level++){
   const quote=ldForgePrice(i);
   assert.equal(quote.level,level);
   assert.equal(quote.coins,price[level]);
   assert.equal(quote.crystals,gem[level]);
   LD.coins=price[level]-1;LD.crystals=gem[level];
   denied(()=>ldForge(i));
   LD.coins++;LD.crystals--;
   denied(()=>ldForge(i));
   LD.crystals++;
   const before=LD.coins;
   assert(ldForge(i));
   spent+=before-LD.coins;
   assert.equal(LD.coins,0);
   assert.equal(LD.crystals,0);
   assert.equal(LD.upgrades[i],level+1);
   assert.equal(saved().upgrades[i],level+1);
   assert.equal(saved().coins,0);
  }
  assert.equal(spent,9910);
  LD.coins=50000;LD.crystals=200;
  denied(()=>ldForge(i)); // cap survives the price change
  Q82.state.done=i+1;
  LD.coins=Q82.price-1;
  assert(!Q82.buyable(i));
  denied(()=>Q82.unlock(i));
  LD.coins++;
  assert(Q82.buyable(i));
  assert(Q82.unlock(i));
  assert.equal(LD.coins,0);
  assert.equal(saved().missions82.second[i],true);
  LD.coins=Q82.price;
  denied(()=>Q82.unlock(i));
 }
 assert.equal(Q82.used,6);
 // Resuming an old profile neither removes levels nor bills the difference.
 const legacy=ldRead({upgrades:[1,2,3,4,5,0],coins:44,crystals:7});
 assert.deepEqual(legacy.upgrades,[1,2,3,4,5,0]);
 assert.equal(legacy.coins,44);
 assert.equal(legacy.crystals,7);
 // Crystal-only training, reputation and free branch swaps are unchanged.
 LD.coins=0;LD.crystals=4;ldSave();
 assert.deepEqual(Q78Phong.COST,[4,6,8,11,15]);
 assert.deepEqual(Q78Phong.REP,[0,2,4,7,10]);
 assert(Q78Phong.learn(0,0,0));
 assert.equal(LD.crystals,0);
 assert(Q78Phong.learn(0,0,1));
 assert.equal(Q78Phong.level(0),1);
 assert.equal(LD.crystals,0);
 assert.equal(LD.coins,0);
 console.log('PASS 6 heroes · 9910 xu + 20 crystals to 5/5 · slot I 1800 xu · wallet, saves, hints and free swaps');
}
vm.runInContext('('+exercise.toString()+')()',world,{filename:'gia995',timeout:15000});

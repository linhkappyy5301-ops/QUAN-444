// node tests/rank992.cjs · Isolated guest. Exercise the actual launch
// wrappers, script order, calendar, skill-tree save and ferry contracts.
'use strict';
const vm=require('node:vm'),world=require('./combat992.cjs');
function run(){
 const rank=QRank992;
 function train(lv,picks){
  Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv,picks}));
  Q78Phong.reload();
 }
 train([5]);
 assert(!rank.ready(0),'Legacy paid levels do not select a branch');
 for(let n=0;n<=5;n++)for(const stats of [0,4,5]){
  LD.upgrades[0]=stats;
  train([5],[Array(n).fill(1)]);
  assert.equal(rank.ready(0),n>=3);
  assert.equal(rank.progress(0).max,n===5&&stats===5);
 }
 LD.xp=1500;LD.completed=14;
 LD.roster75.joined=[0,1,2];
 LD.upgrades=[5,4,0,5,5,5];
 // Count only learned picks in paid tiers on recruited characters.
 train([5,2,3,5],[
  [-1,-1,-1,0,1],[1,0,0,0,1],[1,0,1],[0,0,0,0,0]
 ]);
 assert(!rank.ready(0));assert(!rank.ready(1));assert(rank.ready(2));assert(!rank.ready(3));
 assert.equal(rank.progress(1).count,2);assert.equal(rank.progress(2).count,3);
 assert.equal(rank.ferryRank(0),5);assert.equal(rank.ferryRank(2),6);
 assert.equal(ldRank(),6);
 const before=Q72Life.read();
 function untouched(){
  assert.equal(Q72Life.read().slot,before.slot);assert(!ldAccepted);assert(!Q72Life.read().run);
 }
 function quick(c,i){chosen=i;ldBrief(c);Q75.launchReady(c)}
 globalThis.Q69Film=null;
 const contract=ldMake('S');
 quick(contract,0);untouched();assert.equal(mode,'brief');
 quick(Q4B.contract(8,6),1);untouched();
 quick({...ldMake('A'),rank:'S'},1);untouched();
 quick({...ldMake('A'),ri:6},0);untouched();
 mode='prepare';ldDeploy();untouched();
 // Replace only the browser team picker. Confirming the final captain
 // goes through the real rule, team selection and deployment.
 let team;
 globalThis.Q75Team={open:arg=>{team=arg},active:false};
 ldDeploy();assert(team?.rankS);
 team.onConfirm(0,[2]);untouched();assert.equal(Q75.main,0);
 menu();assert(Q72Life.contract(0));
 ldBrief(contract);ldPrepare();ldDeploy();assert(team?.rankS);
 team.onConfirm(2,[0,1]);assert(ldAccepted);assert.equal(active,2);
 assert.equal(Q72Life.read().slot,before.slot+1);assert(Q72Life.read().run);
 assert.equal(Q72Life.read().hero,2);
 // No dead end on a previous save at rank S. The lower option pays A.
 ldComplete(false);menu();chosen=0;LD.roster75.main=0;
 const slot=Q72Life.read().slot;
 assert(QRun99.start());assert.equal(ldContract.rank,'A');assert.equal(ldContract.ri,5);
 assert.equal(ldContract.xp,Math.round(Q4H.H.xp[5]*1.6));
 assert.equal(ldContract.coins,Math.round(Q4H.H.coins[5]*1.5));
 assert.equal(Q72Life.read().slot,slot+1);
 ldComplete(false);menu();chosen=2;LD.roster75.main=2;
 assert(QRun99.start());assert.equal(ldContract.ri,6);assert.equal(Q72Life.read().slot,slot+2);
 ldComplete(false);menu();LD.roster75.main=0;chosen=0;
 for(const level of ['F','E','D','C','B','A']){
  quick(ldMake(level),0);assert(ldAccepted,'allowed '+level);
  ldComplete(false);menu();
 }
 console.log('PASS rank S from three chosen tiers, final leader, lower ranks, calendar and ferry');
}
vm.runInContext('('+run.toString()+')()',world,{filename:'rank992',timeout:15000});

// node tests/thu-thach993.cjs — guest profile in a private in-memory world.
'use strict';
const vm=require('node:vm'),world=require('./combat992.cjs');
function run(){
 const id='thien-menh-anh-hung',outfit=()=>Q82.outfit(id),trial=()=>Q82.lampRun993;
 const objective=()=>QPlan991.list().find(o=>o.skin===id);
 const marks=()=>JSON.parse(Q98Save.local.getItem('qt444-living-v1')).missions82.tailor85[id];
 assert.equal(outfit().tier,5);assert.equal(outfit().hero,0);assert.equal(outfit().rarity,'S+');
 assert.equal(Q82.lamps993.length,6);assert.equal(outfit().have,0);
 assert.equal(Q82.skin(id),false);assert(!objective());
 LD.xp=2500;LD.completed=10;LD.roster75.joined=[0,1,2];LD.upgrades[0]=5;
 LD.missions82.second[0]=true;
 assert(!objective(),'Do not send an ineligible captain to an S hunt');
 Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv:[5,5,5],picks:Array.from({length:3},()=>Array(5).fill(1))}));
 Q78Phong.reload();
 assert.equal(objective().hero,0);assert.equal(objective().action,'mission');
 const slot=Q72Life.read().slot;
 assert(QHard991.set(false));assert.equal(objective().action,'armour993');
 const island=document.getElementById('life72');island.open=true;
 assert(QPlan991.follow(objective()));
 assert.equal(mode,'board');assert.equal(chosen,0);
 assert(QHard991.enabled&&ldOffers.length&&ldOffers.every(o=>o.rank==='S'));
 assert.equal(Q72Life.read().slot,slot);assert(!ldAccepted);
 island.open=false;menu();
 function start({leader=0,rank='S',hard=true}={}){
  ldAccepted=ldRewarded=false;assert(QHard991.set(hard));
  chosen=leader;
  ldContract={...ldMake(rank),mod:'thuong',evt:'none',risk68:0,do99:true,boss:true};
  mode='play';ldAccepted=true;reset(0);mute=true;
  Object.assign(player,{x:boss.x-40,y:boss.y,inv:0});
  shield=0;Q4J.state.crit=0;
 }
 function evolve(){
  charge=100;combatHits=10;overload();
  assert(Q75.trial.evolved);
 }
 function finish(expected,won=true){
  if(won){
   if(!q4Final())q4Enter(Q4.plan.length-1);
   hitBoss(1e9,false);
   assert(ldReady());
  }
  ldComplete(won);
  assert.equal(outfit().have,expected);
  ldComplete(won);Q82.event('win');
  assert.equal(outfit().have,expected,'Only one lamp for a completed contract');
  assert.equal(trial(),null);
  assert.equal(marks(),expected,'Only earned lamps persist');
 }
 function hit(count,own=true){
  for(let i=0;i<count;i++){elapsed+=.3;hitBoss(10,own)}
 }
 function dodge(){
  // Simulate a valid dash and an incoming attack inside its timing window.
  player.inv=player.dash=dashCD=0;
  const n=Q76Beat.count;
  dash();hurt(1);assert.equal(Q76Beat.count,n+1);
  player.inv=player.dash=0;
 }
 function counter(){dodge();hit(1)}
 function wound(){
  player.dash=player.inv=shield=0;hurt(1);assert(Q75.trial.hit);
 }
 // Refuse easy modes, a non-Duy captain, a practice target or no evolution.
 for(const options of [{rank:'A'},{hard:false},{leader:2}]){
  start(options);assert.equal(trial(),null);evolve();hit(12);finish(0);
 }
 start();Q4.spec.practice=true;
 evolve();hit(12);assert.equal(trial(),null);delete Q4.spec.practice;
 assert.equal(trial().best,0);finish(0);
 start();hit(12);assert.equal(trial().best,12);assert(!trial().met);finish(0);
 // A spread or support volley must not manufacture extra combo beats.
 start();evolve();hit(4,false);assert.equal(trial().best,0);
 hit(1);hitBoss(10,true);assert.equal(trial().chain,1);
 hit(8);elapsed+=2.81;assert.equal(trial().chain,0);
 hit(1);wound();assert.equal(trial().chain,0);hit(4);
 assert.equal(trial().best,9);assert(!trial().met);finish(0); // 9.9.9: Tia lửa cần 10
 start();evolve();hit(20);counter();counter();assert(trial().met);finish(1);
 // Expired counters, damage by an ally, and losses cannot advance lamp 2.
 start();evolve();dodge();update(.016);elapsed+=2.1;hit(1);assert.equal(trial().counters,0);
 dodge();hit(1,false);assert.equal(trial().counters,0);
 hit(1);hit(1);assert.equal(trial().counters,1);finish(1);
 start();evolve();counter();counter();assert(trial().met);finish(1,false);
 start();assert.equal(trial().counters,0);evolve();
 dodge();elapsed+=.3;hitBoss(1e9,true);
 assert(QRun99.continueClue());assert.equal(trial().counters,1);
 counter();assert(trial().met);finish(2);
 // Only valid energy spends count. Failed repeats are ignored.
 start();evolve();const use=Q444Next.useSkill;
 assert(use(1));assert(!use(1));assert.equal(trial().casts,1);
 assert(use(0));assert.equal(trial().casts,2);assert(!trial().met);
 Q444Next.state.cool[1]=0;party[0].energy=100;
 assert(use(1));assert.equal(trial().casts,3);assert(trial().met);finish(3);
 start();evolve();hit(15);assert(!trial().met);hit(1);assert(trial().met);finish(4); // 9.9.9: Rực cháy cần 16
 start();evolve();wound();assert(!trial().met);finish(4);
 start();evolve();assert(trial().met);finish(5);
 start();evolve();hit(10);counter();assert(!trial().met);counter();assert(trial().met); // 9.9.9: Bình minh cần 12 đòn, 1 phản đòn
 wound();assert(!trial().met);finish(5);
 start();evolve();hit(15);counter();counter();assert(trial().met);finish(6);
 assert(Q82.skin(id));assert(outfit().owned);assert(!objective());
 assert.equal(outfit().goal,'Ánh đèn hy vọng · Hóa thân sáu tay');
 start();assert.equal(trial(),null);finish(6);
 console.log('PASS six S+ lamps, eligible Duy captain, real skill and counter hooks, chain, no-hit, fail, duplicate, save and objectives');
}
vm.runInContext('('+run.toString()+')()',world,{filename:'thu-thach993',timeout:15000});

// Confirm the last lamp is attainable without directly touching damage,
// cooldowns, combat clocks, HP, positions, charge or objective values.
function play(){
 const id='thien-menh-anh-hung';
 LD.xp=2500;LD.completed=10;LD.roster75.joined=[0,1,2];LD.upgrades[0]=5;
 Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv:[5],picks:[[1,0,1,1,1]]}));
 Q78Phong.reload();LD.missions82.tailor85[id]=5;LD.missions82.second[0]=true;
 // 9.9.9: trùm S trâu hơn ×1,6 nên trận dài hơn; bot thử tối đa 4 trận để có một trận không trúng đòn.
 let trial=null;
 for(let attempt=0;attempt<4;attempt++){
 chosen=0;ldContract={...ldMake('S'),mod:'thuong',evt:'none',risk68:0,boss:true,do99:true};
 ldAccepted=true;ldRewarded=false;mode='play';reset(0);mute=true;
 assert.equal(QHard991.multiplier,80);
 for(let room=0;room<2;room++){
  for(let z=0;z<60*60&&mode==='play'&&party[0].hp>0&&!boss.dead;z++){
   const dx=boss.x-player.x,dy=boss.y-player.y,d=Math.hypot(dx,dy);
   joy.x=d>40?(dx*IX+dy*IY)/d:0;
   joy.y=d>40?(dy*IX-dx*IY)/d:0;
   keys.j=true;
   const f=Q4B.fx.find(f=>!f.done&&f.delay<=0&&f.t<.07&&f.dmg>0&&!f.hot);
   if(f&&player.inv<=0&&player.ground){
    if(dashCD<=0&&party[0].energy>=18)dash();
    else if(!Q444Next.useSkill(0)&&!Q444Next.useSkill(1)&&f.t>.045)jump();
   }
   if(charge>=100)overload();
   if(Q82.lampRun993.counters>=2){
    if(d<150){support(2);support(1)}
    if(z%3===0&&party[0].energy>=45){Q444Next.useSkill(1);Q444Next.useSkill(0)}
   }
   update(1/60);
  }
  assert(boss.dead&&party[0].hp>0);
  if(!room)assert(QRun99.continueClue());
 }
 trial=Q82.lampRun993;
 if(trial.met)break;
 ldComplete(false);keys.j=false;joy.x=joy.y=0;
 }
 assert(ldReady()&&trial.met&&trial.evolved&&!trial.hit&&trial.counters>=1&&trial.best>=12);
 ldComplete(true);assert(Q82.skin(id));
 console.log('PASS S ×80 B3, six lamps, no-hit, chain '+trial.best+', counters '+trial.counters);
}
// A fresh seeded simulation, independent of earlier fixtures and interface.
delete require.cache[require.resolve('./combat992.cjs')];
vm.runInContext('('+play.toString()+')()',require('./combat992.cjs'),{filename:'b3-993',timeout:15000});

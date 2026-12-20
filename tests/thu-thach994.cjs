// node tests/thu-thach994.cjs · two in-memory guest profiles, no network.
'use strict';
const vm=require('node:vm');
function check(fn){
 delete require.cache[require.resolve('./combat992.cjs')];
 vm.runInContext('('+fn.toString()+')()',require('./combat992.cjs'),{filename:fn.name,timeout:30000});
}
check(function boundaries994(){
 const id='khong-ngay-tro-ve',sun='thien-menh-anh-hung',trial=()=>Q82.curseRun994;
 const outfit=()=>Q82.outfit(id),objective=()=>QPlan991.list().find(o=>o.skin===id);
 assert.equal(outfit().tier,5);assert.equal(outfit().hero,0);assert.equal(outfit().rarity,'S+');
 assert.equal(Q82.curses994.length,4);assert.equal(outfit().have,0);
 assert(!objective()&&!trial()&&!Q82.skin(id));
 LD.xp=2500;LD.completed=10;LD.roster75.joined=[0,1,2];LD.upgrades[0]=0;
 LD.missions82.second[0]=true;
 assert(!objective());
 // A captain with three choices can work on this S+ skin, even with zero
 // forge upgrades. Prior completion of the other S+ never blocks progress.
 Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv:[3,0,3],picks:[[0,1,1],[],[0,1,1]]}));
 Q78Phong.reload();assert(QRank992.ready(0));assert.equal(objective().hero,0);
 LD.missions82.tailor85[sun]=6;
 assert(QHard991.set(false));assert.equal(objective().action,'armour993');
 const island=document.getElementById('life72');island.open=true;
 assert(QPlan991.follow(objective()));
 assert.equal(mode,'board');assert.equal(chosen,0);
 assert(QHard991.enabled&&ldOffers.length&&ldOffers.every(o=>o.rank==='S'));
 assert.equal(Q72Life.read().slot,0);assert(!ldAccepted);island.open=false;menu();
 function start(rank='S',hard=true,leader=0){
  ldAccepted=ldRewarded=false;assert(QHard991.set(hard));chosen=leader;
  ldContract={...ldMake(rank),mod:'thuong',evt:'none',risk68:0,do99:true,boss:true};
  mode='play';ldAccepted=true;reset(0);mute=true;
  Object.assign(player,{x:boss.x-40,y:boss.y,inv:0});
  assert.equal(Q82.lampRun993,null);
 }
 function win(n){
  q4Enter(1);hitBoss(1e9,false);assert(ldReady());ldComplete(true);
  ldComplete(true);Q82.event('win');
  assert.equal(outfit().have,n);assert.equal(trial(),null);
 }
 function strikes(count,own=true){for(let i=0;i<count;i++){elapsed+=.3;hitBoss(10,own)}}
 function evolve(){charge=100;combatHits=10;overload();assert(Q75.trial.evolved)}
 function dodgeHit(){player.inv=player.dash=dashCD=0;dash();hurt(1);player.inv=player.dash=0;elapsed+=.1;hitBoss(10,true)}
 for(const cfg of [['A'],['S',false],['S',true,2]]){
  start(...cfg);assert(!trial());evolve();strikes(18);win(0);
 }
 start();Q4.spec.practice=true;assert(!trial());evolve();strikes(20);
 delete Q4.spec.practice;assert.equal(trial().hits,0);win(0);
 start();strikes(18);assert(Q444Next.useSkill(1));
 assert(!trial().inForm&&trial().hits===0&&trial().casts===0);
 evolve();strikes(8,false);assert.equal(trial().hits,0);
 strikes(1);hitBoss(10,true);assert.equal(trial().hits,1,'One beat per area attack');
 elapsed+=3;strikes(8);assert(!trial().met);strikes(1);assert(trial().met); // 9.9.9b: Đói khát cần 10
 ldComplete(false);assert.equal(outfit().have,0);
 start();assert.equal(trial().hits,0);evolve();strikes(16);win(1);
 start();evolve();assert(Q444Next.useSkill(1));assert(!Q444Next.useSkill(1));
 assert.equal(trial().casts,1);assert(!trial().met);ldComplete(false);assert.equal(outfit().have,1);
 assert.equal(LD.missions82.tailor85[sun],6);
 // An eligible finish can become ineligible again if Duy heals at the gate.
 LD.missions82.tailor85[id]=3;
 start();evolve();strikes(30);
 for(let j=0;j<4;j++){
  party[0].energy=100;Q444Next.state.cool[1]=0;assert(Q444Next.useSkill(1));
 }
 // 9.9.9: Tận diệt cần phản đòn 1 lần thay cho điều kiện máu.
 assert(!trial().met);dodgeHit();assert(trial().met);win(4);
 console.log('PASS S+ curse eligibility, ×1, allies, practice, cost, form, failure, duplicate and saved lamps');
});

// Play the entire challenge with actual S ×80 B3 offers. Repeat the same
// encounter seed to compare the two finishes. No scripted damage, timers,
// teleports, HP changes, reward grants or objective overrides.
check(function hunt994(){
 const id='khong-ngay-tro-ve',sun='thien-menh-anh-hung';
 LD.xp=2500;LD.completed=10;LD.roster75.joined=[0,1,2];LD.upgrades[0]=5;
 Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv:[5],picks:[[1,0,1,1,1]]}));
 Q78Phong.reload();LD.missions82.second[0]=true;
 globalThis.Q69Film=null;mute=true;
 for(let attempt=0;attempt<4;attempt++){
  testSeed992=812;
  assert(QRun99.start());assert.equal(mode,'play');assert.equal(ldContract.rank,'S');
  assert.equal(QHard991.multiplier,80);assert.equal(Q72Life.read().slot,attempt+1);
  assert.equal(Q82.curseRun994.index,Math.min(3,attempt));
  for(let room=0;room<2;room++){
   for(let z=0;z<60*60&&mode==='play'&&party[0].hp>0&&!boss.dead;z++){
    const dx=boss.x-player.x,dy=boss.y-player.y,d=Math.hypot(dx,dy);
    joy.x=d>40?(dx*IX+dy*IY)/d:0;joy.y=d>40?(dy*IX-dx*IY)/d:0;keys.j=true;
    const f=Q4B.fx.find(f=>!f.done&&f.delay<=0&&f.t<.07&&f.dmg>0&&!f.hot);
    // On the last attempt risk one incoming hit before starting to dodge.
    if(f&&player.inv<=0&&player.ground&&(attempt<4||Q75.trial.hit)){
     if(dashCD<=0&&party[0].energy>=18)dash();
     else if(!Q444Next.useSkill(0)&&!Q444Next.useSkill(1)&&f.t>.045)jump();
    }
    if(charge>=100)overload();
    if(Q82.curseRun994.counters>=1){
     if(d<150){support(2);support(1)}
     if(z%3===0&&party[0].energy>=45){Q444Next.useSkill(1);Q444Next.useSkill(0)}
    }
    update(1/60);
   }
   assert(boss.dead&&party[0].hp>0);
   if(!room)assert(QRun99.continueClue());
  }
  const a=Q82.curseRun994,earned=[1,2,3,4][attempt];
  assert(ldReady()&&a.evolved);
  assert(a.met,'Each S victory meeting the step banks one curse');
  if(attempt===3)assert(a.hits>=24&&a.casts>=3&&a.counters>=1);
  ldComplete(true);ldComplete(true);
  assert.equal(Q82.outfit(id).have,earned);
  const saved=JSON.parse(Q98Save.local.getItem('qt444-living-v1'));
  assert.equal(saved.missions82.tailor85[id],earned);
  assert.equal(Q82.skin(id),attempt===3);
  console.log('PASS S ×80 hunt '+(attempt+1)+', transformed hits '+a.hits+', casts '+a.casts+
   ', counters '+a.counters+', HP '+a.hpPct+'%, curses '+earned+'/4');
  menu();
 }
 assert(Q82.outfit(id).owned&&!Q82.skin(sun),'Independent unlock paths');
 assert(!QPlan991.list().some(o=>o.skin===id));
});

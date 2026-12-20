// node tests/thu-thach995.cjs · independent in-memory guest profiles.
'use strict';
const vm=require('node:vm');
function check(fn){
 delete require.cache[require.resolve('./combat992.cjs')];
 vm.runInContext('('+fn.toString()+')()',require('./combat992.cjs'),{filename:fn.name,timeout:35000});
}
check(function eligibility995(){
 const jet='en-sieu-thanh',spring='thien-dieu-xuan-ve',trial=()=>Q82.flightRun995;
 const plan=()=>QPlan991.list().find(t=>t.skin===jet),item=()=>Q82.outfit(jet);
 assert.equal(item().tier,3);assert.equal(item().hero,3);assert.equal(item().rarity,'Huyền thoại');
 assert.equal(item().need,4);assert.equal(Q82.sorties995.length,4);
 assert(!trial()&&!plan()&&!Q82.skin(jet));
 LD.xp=2500;LD.completed=10;LD.roster75.joined=[0,1,2,3];LD.upgrades[3]=0;
 LD.missions82.tailor85[spring]=3;
 assert(!plan()&&!Q82.skin(jet));
 // S hunts are recommended as soon as there are three chosen tiers.
 Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv:[0,0,0,3],picks:[[],[],[],[1,1,1]]}));
 Q78Phong.reload();assert(QRank992.ready(3));
 assert(QHard991.set(false));assert.equal(plan().action,'armour993');
 const island=document.getElementById('life72');island.open=true;
 LD.missions82.hunts.hoa=2;
 assert(Q82.equip(3,0,'hoa'));assert.equal(plan().action,'skills');
 assert(!QPlan991.follow(plan()));assert.equal(mode,'menu');assert(!QHard991.enabled);
 assert(Q82.equip(3,0,null));assert.equal(plan().hero,3);
 assert(QPlan991.follow(plan()));assert.equal(mode,'board');assert.equal(chosen,3);
 assert(QHard991.enabled&&ldOffers.length&&ldOffers.every(o=>o.rank==='S'));
 assert.equal(Q72Life.read().slot,0);assert(!ldAccepted);island.open=false;menu();
 function start(rank='S',hard=true,leader=3){
  ldAccepted=ldRewarded=false;assert(QHard991.set(hard));chosen=leader;
  ldContract={...ldMake(rank),mod:'thuong',evt:'none',risk68:0,do99:true,boss:true};
  mode='play';ldAccepted=true;reset(0);mute=true;
  Object.assign(player,{x:boss.x-40,y:boss.y,inv:0});
 }
 function end(n){
  q4Enter(1);hitBoss(1e9,false);assert(ldReady());ldComplete(true);
  ldComplete(true);Q82.event('win');assert.equal(item().have,n);assert.equal(trial(),null);
 }
 function throwKnife(cloak=true){
  elapsed+=.5;party[3].energy=100;Q444Next.state.cool[0]=0;
  if(cloak)assert(Q444Next.useSkill(0));
  Q72Duo.fire(3,22);const projectile=projectiles.pop();
  assert.equal(projectile.empowered,cloak);Q72Duo.collide(projectile,boss);
  assert(!projectile.empowered);
 }
 for(const setup of [['A'],['S',false],['S',true,0]]){
  start(...setup);assert(!trial());for(let j=0;j<4;j++)Q82.technique('knife');end(0);
 }
 start();Q4.spec.practice=true;assert(!trial());for(let j=0;j<4;j++)Q82.technique('knife');
 delete Q4.spec.practice;assert.equal(trial().knives,0);end(0);
 start();assert(!Q82.lampRun993&&!Q82.curseRun994);
 throwKnife(false);assert.equal(trial().knives,0);
 for(let j=0;j<2;j++)throwKnife(); // 9.9.9: Dao khuất cần 3
 assert.equal(trial().knives,2);assert(!trial().met);
 throwKnife();assert(trial().met);
 ldComplete(false);assert.equal(item().have,0);assert(!trial());
 start();assert.equal(trial().knives,0);
 for(let j=0;j<4;j++)throwKnife();end(1);
 start();for(let j=0;j<2;j++)Q82.strike993(true); // 9.9.9: Lách sóng cần 3
 assert(!trial().met);Q82.strike993(true);assert(trial().met);end(2);
 start();for(let j=0;j<25;j++){elapsed+=.25;hitBoss(10,true)}
 assert.equal(trial().hits,0);
 charge=100;combatHits=10;overload();assert(trial().inForm);
 for(let j=0;j<25;j++){elapsed+=.25;hitBoss(10,false)}
 assert.equal(trial().hits,0,'Allied damage must not register as bird hits');
 for(let j=0;j<17;j++){elapsed+=.25;hitBoss(10,true);hitBoss(10,true)} // 9.9.9: Phá âm cần 18
 assert.equal(trial().hits,17,'At most one beat per volley');
 Q82.strike993(true);Q82.strike993(true);assert(!trial().met);
 elapsed+=.25;hitBoss(10,true);assert(trial().met);end(3);
 assert.equal(Q82.outfit(spring).have,2); // 9.9.9: skin Huyền thoại cần 2 kèo S
 console.log('PASS flight rank, captain, ×80, swaps, cloak, form, no assists, loss and duplicate settlement');
});
check(function hunt995(){
 const id='en-sieu-thanh';
 LD.xp=2500;LD.completed=10;LD.roster75.joined=[0,1,2,3];LD.upgrades[3]=5;
 LD.roster75.main=3;LD.roster75.bench=[2,1];
 Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv:[0,0,0,5],picks:[[],[],[],[1,1,1,1,1]]}));
 Q78Phong.reload();LD.missions82.second[3]=true;
 globalThis.Q69Film=null;mute=true;
 // A different encounter seed in each slot. On the fourth hunt, take one
 // hit and meet every offensive condition. Only a clean fifth win counts.
 for(let attempt=0;attempt<5;attempt++){
  testSeed992=[812,911,1012,444,812][attempt];
  assert(QRun99.start());assert.equal(mode,'play');assert.equal(ldContract.rank,'S');
  assert.equal(QHard991.multiplier,80);assert.equal(Q72Life.read().slot,attempt+1);
  assert.equal(active,3);
  assert.equal(Q82.flightRun995.index,Math.min(3,attempt));
  for(let room=0;room<2;room++){
   for(let z=0;z<120*60&&mode==='play'&&party[3].hp>0&&!boss.dead;z++){
    const dx=boss.x-player.x,dy=boss.y-player.y,d=Math.hypot(dx,dy);
    joy.x=d>40?(dx*IX+dy*IY)/d:0;joy.y=d>40?(dy*IX-dx*IY)/d:0;keys.j=true;
    const f=Q4B.fx.find(f=>!f.done&&f.delay<=0&&f.t<.07&&f.dmg>0&&!f.hot);
    if(f&&player.inv<=0&&player.ground){
     if(dashCD<=0&&party[3].energy>=18)dash();
     else if(!Q444Next.useSkill(1)&&f.t>.045)jump();
    }
    if(charge>=100)overload();
    if(z%3===0&&party[3].energy>=45&&d<195)Q444Next.useSkill(0);
    if(Q82.flightRun995.counters>=2&&d<150){support(2);support(1)}
    update(1/60);
   }
   assert(boss.dead&&party[3].hp>0);
   if(!room)assert(QRun99.continueClue());
  }
  const a=Q82.flightRun995,earned=[1,2,3,3,4][attempt];
  assert(ldReady()&&a.evolved);
  if(attempt>=3){
   assert(a.knives>=4&&a.counters>=3&&a.hits>=30);
   assert.equal(a.hit,attempt===3);
  }
  assert.equal(a.met,attempt!==3);
  ldComplete(true);ldComplete(true);
  assert.equal(Q82.outfit(id).have,earned);
  const saved=JSON.parse(Q98Save.local.getItem('qt444-living-v1'));
  assert.equal(saved.missions82.tailor85[id],earned);
  assert.equal(Q82.skin(id),attempt===4);
  console.log('PASS S ×80 hunt '+(attempt+1)+', bird hits '+a.hits+', knives '+a.knives+
   ', counters '+a.counters+', no-hit '+!a.hit+', sorties '+earned+'/4');
  menu();
 }
 assert(Q82.outfit(id).owned&&!Q82.skin('khong-ngay-tro-ve'),'Independent unlock paths');
 assert(!QPlan991.list().some(o=>o.skin===id));
});

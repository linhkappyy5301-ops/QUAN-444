// Exercise the game as shipped, including real hero windups, projectiles and exit rules.
const fs=require('node:fs');
const harness=fs.readFileSync('tests/quick60.cjs','utf8').split('const original=')[0];
const {run}=Function('require',harness+';return {run}')(require);
run(`(()=>{
 const hunt=Q64Meteor,tick=(frames)=>{for(let i=0;i<frames;i++)update(1/30)};
 const labels=[];ctx.fillText=s=>labels.push(s);
 function room(index=0,rank='F'){
  ldAccepted=false;ldContract={...ldMake(rank),zone:0,boss:false};chosen=index;ldDeploy();
  assert.equal(mode,'play');
  enemies=[];buildings=[];crystals=[];specimens=[];heals=[];boss=null;
  Q4.spawns=[];Q4.waves=[];Q4.spec.boss=false;ldEvent=ldRival=null;
  Q444LivingWorld.state.npcs=[];
  player.x=ixCam=(Q4.R.x0+Q4.R.x1)/2;player.y=iyCam=(Q4.R.y0+Q4.R.y1)/2;
  player.inv=0;shield=0;
 }
 function start(){
  assert(hunt.force());assert(!hunt.force());assert.equal(hunt.state.phase,'fall');
  draw(0);tick(35);assert(!targets(player,500).includes(hunt.state.entity));
  tick(1);draw(1.2);assert.equal(hunt.state.phase,'hunt');
  assert(labels.includes('GIỜ SĂN SAO BĂNG BẮT ĐẦU'));assert(labels.includes('30s'));
  return hunt.state.entity;
 }
 room();const before=LD.coins,f=start();
 assert(f.meteor64&&hunt.active&&!enemies.includes(f)&&targets(player,500).includes(f));
 Q4.spec.needC=Q4.spec.needS=0;
 assert(q4StageClear());assert(q4NextWave(q4Challenge()));
 mode='pause';const prev=hunt.state.remaining;tick(60);assert.equal(hunt.state.remaining,prev);
 hitEnemy(f,10000);assert.equal(f.hp,f.max);
 mode='play';tick(899);assert(hunt.active);tick(1);
 assert.equal(hunt.state.phase,'fled');assert(f.dead&&!hunt.active);
 assert(!hunt.force());hitEnemy(f,1e6);assert.equal(LD.coins,before);
 assert(!targets(player,500).includes(f));draw(34);
 room();const foe=start(),hp=party[0].hp;
 player.x=foe.x+45;player.y=foe.y;attack();tick(8);
 assert(foe.hp<foe.max&&foe.awake,'Duy lands real windup');
 assert.equal(party[0].hp,hp);
 tick(26);assert(hunt.state.warn);draw(2.2);
 tick(32);assert(party[0].hp<hp,'staying in the red circle hurts');
 hitEnemy(foe,foe.hp*.55);tick(49);
 assert(hunt.state.warn?.nova);draw(4);
 const after=party[0].hp;
 player.x=foe.x-165;tick(40);assert.equal(party[0].hp,after,'escaping the nova works');
 const oldKills=kills,old=LD.coins;
 hitEnemy(foe,10000);hitEnemy(foe,10000);assert.equal(kills,oldKills);
 assert.equal(LD.coins,old+16);assert.equal(hunt.state.phase,'won');
 assert.equal(JSON.parse(localStorage.getItem('qt444-living-v1')).coins,LD.coins);
 assert(!hunt.force());draw(6);
 const paid=LD.coins;
 for(const index of [1,2]){
  room(index,'S');const e=start();assert(e.hp>f.max);
  attack();tick(26);assert(e.hp<e.max,'hero '+index+' projectile hits');
  if(index===1)assert(e.marked>0);
  q4Enter(0);assert(!hunt.active&&e.dead&&!hunt.force(),'abandoned hunt never restarts');
  hitEnemy(e,1e5);assert.equal(LD.coins,paid);
 }
 room();Q4.spec.z=1;assert(!hunt.force());Q4.spec.z=0;Q4.spec.practice=true;assert(!hunt.force());Q4.spec.practice=false;
 ldContract.song=0;assert(!hunt.force());delete ldContract.song;
 ldContract.a5='tut';assert(!hunt.force());delete ldContract.a5;
 ldContract.dem=true;assert(!hunt.force());delete ldContract.dem;
 Q4.spec.boss=true;assert(!hunt.force());Q4.spec.boss=false;
 const random=Math.random;
 try{Math.random=()=>0;tick(1)}finally{Math.random=random}
 assert.equal(hunt.state.phase,'waiting');Q64Infection.state.seeded=true;
 Q4.spec.needC=100;Q4.clear=false;tick(260);assert(!hunt.active);
 Q64Infection.state.seeded=false;tick(2);assert.equal(hunt.state.phase,'fall');
 q4Enter(0);assert(!hunt.active&&!hunt.force());
 console.log('PASS meteor • optional roll, pause, no quota, timeout, kill once, save, all heroes, dodge, room changes, mode isolation');
})()`);

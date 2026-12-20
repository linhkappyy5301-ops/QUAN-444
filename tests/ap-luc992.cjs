// node tests/ap-luc992.cjs · Full game scripts, no network or live saves.
'use strict';
const vm=require('node:vm');
const game=require('./combat992.cjs');

function test(){
 const oldClear=clearAt;
 const close=(a,b,label)=>assert(Math.abs(a-b)<.001,label+' '+a+' / '+b);
 LD.roster75.joined=[0,1,2,3,4,5];
 LD.xp=3400;LD.completed=9;
 function build(tiers=5,stats=5){
  const picks=Array.from({length:6},()=>Array.from({length:5},(_,i)=>i<tiers?1:-1));
  Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv:Array(6).fill(5),picks}));
  Q78Phong.reload();
  LD.upgrades[0]=stats;
 }
 function start(rank,hard=true,room='normal'){
  clearAt=oldClear;
  ldAccepted=false;ldRewarded=false;assert(QHard991.set(hard));
  chosen=0;
  const ri=LD_RANKS.indexOf(rank),do99=room==='fish'||room==='king';
  const base=room==='reaper'?Q4B.contract(8,ri):ldRoll(rank)[0];
  ldContract={...base,rank,ri,v:'fs',mod:'thuong',evt:'none',risk68:0,do99,boss:room!=='normal'};
  ldAccepted=true;mode='play';reset(0);
  if(room==='king')q4Enter(1);
  if(room==='reaper')q4Enter(Q4.plan.length-1);
  clearAt=()=>true;
  Object.assign(player,{x:450,y:350,inv:0});
  buildings=[];enemies=[];projectiles=[];mute=true;
  if(room==='normal')boss=null;
  Q4J.state.crit=0;Q4J.state.fin=false;Q4J.state.hitstop=0;
  shield=0;ldGear='boots';
  return party[0];
 }
 build();
 let loss=0;
 for(const rank of LD_RANKS){
  const actor=start(rank);
  const mob=Object.assign(q4Enemy('crawler',player.x+180,player.y,0),{lwSpawn:0,stun:0});
  const npc={x:0,y:0};
  enemies=[mob];
  const old=mob.x;
  moveO(mob,-1,0,16);moveO(npc,1,0,10);
  const n=Math.max(0,ldContract.ri-2),pace=1.38**n;
  close(old-mob.x,pace,'Chase');close(npc.x,1,'NPC');
  const base=Q4_CHALLENGE[ldContract.ri][0],c=q4Challenge();
  close(c.force/base.force,pace,'Power');
  close(QPressure992.breakScale(),1/1.31**n,'Armour');
  close((c.recovery+100)/(base.recovery+100),pace,'Cooldown');
  const hp=actor.hp;
  hurt(8);
  assert(hp-actor.hp>loss,'Incoming damage should grow with rank');
  loss=hp-actor.hp;
  const q={enemy:true,x:0,y:0,vx:150,vy:20,life:3},ally={...q,enemy:false},near={...q,x:430,y:350};
  projectiles=[q,ally,near];
  q4Recovery(.01,c);q4Recovery(.01,c);
  close(q.vx,150*pace,'Shot');close(q.life,3/pace,'Life');
  close(ally.vx,150,'Ally');close(near.vx,150,'Point-blank');
  Q4.spec.practice=true;
  assert(!q4Challenge());close(QPressure992.breakScale(),1,'Practice');
  const before=mob.x;
  moveO(mob,-1,0,16);close(before-mob.x,1,'Training speed');
  delete Q4.spec.practice;
 }
 for(const room of ['fish','king','reaper'])for(const rank of ['C','S']){
  start(rank,false,room);
  const hp=boss.max;
  start(rank,true,room);
  const b=boss,c=q4Challenge();
  assert.equal(b.max,hp*80);
  b.awake=true;
  if(room==='reaper'){
   assert.equal(b.song,8);b.i=1;b.st='idle';b.t=2;
   q4Recovery(.04,c);
   assert(b.t<1.94,'Reaper idle');
  }else{
   const prev=b.ferry.wait;
   q4Recovery(.04,c);
   assert(b.ferry.wait<prev,'Ferry recovery');
   const fx=Q4B.strike({caster:b,t:.94,x:b.x,y:b.y,dmg:8});
   q4Recovery(.04,c);const t=fx.t;q4Recovery(.04,c);
   assert(t>=.54&&t<.94&&fx.t===t,'Warning must remain readable and only shorten once');
  }
 }
 for(const hard of [false,true]){
  let baseline,lastLoss=0;
  for(const [tiers,stats] of [[5,5],[4,5],[3,5],[3,4],[3,0]]){
   build(tiers,stats);
   const actor=start('S',hard,'fish'),c=q4Challenge();
   const factor=[1,.7,.45][5-tiers]*.92**(5-stats);
   const received=1+.16*(5-tiers)+.05*(5-stats);
   assert(QRank992.ready(0));
   close(QPressure992.dealt(),factor,'S outgoing');
   close(c.force/Q4_CHALLENGE[6][0].force,1.38**4*received,'S incoming');
   const hp=boss.hp;
   hitBoss(100,false);close(hp-boss.hp,100*factor,'Support vs boss');
   const oldBoss=boss.hp;
   for(let j=0;j<3;j++){elapsed+=.3;hitBoss(7,true)}
   const dealt=oldBoss-boss.hp;
   if(factor===1)baseline=dealt;
   if(hard)assert(dealt>boss.max*.002,'Third hit should break armour');
   close(dealt,baseline*factor,'Three-hit combo');
   const e=Object.assign(q4Enemy('crawler',player.x+30,player.y,0),{lwSpawn:0,hp:600,max:600});
   enemies=[e];hitEnemy(e,100,false);
   close(e.max-e.hp,100*factor,'Support vs mob');
   const oldHp=actor.hp;hurt(200);
   const lost=oldHp-actor.hp;
   assert(lost<oldHp&&lost>lastLoss,'Heavy hit must be more dangerous and survivable');
   lastLoss=lost;
  }
  build(2,0);assert(!QRank992.ready(0));
  start('A',hard);close(QPressure992.dealt(),1,'A has no S penalty');
 }
 // Simulate a player holding attack without dodging on the ferry.
 build();
 for(const rank of ['F','C','S']){
  const hero=start(rank,true,'fish'),b=boss;
  Object.assign(player,{x:b.x-42,y:b.y});b.awake=true;
  keys.j=true;
  let low=hero.hp; // 9.9.9: Máu Sắt có thể hồi đầy, nên đo máu thấp nhất trong trận
  for(let t=0;t<30*60&&mode==='play'&&hero.hp>0&&b.hp>0;t++){update(1/60);low=Math.min(low,hero.hp)}
  assert(b.hp<b.max&&low<hero.maxhp,'Both sides should engage '+JSON.stringify([rank,b.hp,b.max,low,hero.maxhp,mode,hero.hp]));
  if(rank==='F')assert(b.dead&&hero.hp>0,'Basic attacks should work on F');
  else if(rank==='S')assert(!hero.hp&&b.hp>0,'Standing still should lose on '+rank); // 9.9.9: đủ 5/5 + Máu Sắt 25% có thể đứng đánh kèo C
 }
 console.log('PASS F–S pressure, S tiers and stats, ×1/×80 armour, ferry and reaper');
}

vm.runInContext('('+test.toString()+')()',game,{filename:'ap-luc992',timeout:15000});

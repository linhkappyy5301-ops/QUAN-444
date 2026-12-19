'use strict';
const boot=require('./harness.cjs');
const {run}=boot();
run(`(()=>{
 const ratios=[2,2.5,3],tempo=[1.6,1.72,1.8],force=[1.56,1.75,1.85],limits=[.36,.39,.42],bossHp=[1.7,2,2.4];
 function deploy(c){
  menu();ldContract=c;ldAccepted=false;chosen=2;ldGearChoice='medkit';ldDeploy();assert.equal(mode,'play');
 }
 function capTest(tier,rank){
  const p=party[active],start=p.maxhp;
  const hit=(n,inv=0,dash=0,sh=0,arm=0)=>{
   player.inv=inv;player.dash=dash;shield=sh;ldTemp.armor=arm;p.hp=start;hurt(n);return start-p.hp;
  };
  const limit=Math.floor(start*limits[tier]);
  assert.equal(hit(999),limit,'hit cap');
  assert.equal(hit(999,0,0,0,1),Math.round(limit*.7),'armour after cap');
  assert.equal(hit(999,.1),0,'invulnerable');
  assert.equal(hit(999,0,.1),0,'dash');
  assert.equal(hit(999,0,0,1),0,'shield');
  assert.equal(hit(10),Math.round(10*(1.1+.02*rank)*force[tier]*ldDifficulty()),'outgoing damage');
  p.hp=start;player.inv=0;
 }
 for(const [i,rank] of LD_RANKS.entries()){
  LD.xp=LD_THRESH[i];
  for(let tier=0;tier<3;tier++){
   const order={...ldMake(rank),risk68:tier,mod:'thuong',evt:'none',boss:false};
   deploy(order);
   const challenge=q4Challenge();
   assert.equal(challenge.tier,tier);assert.equal(challenge.rank,rank);
   assert.equal(q4Challenge(),challenge);
   const shielded=e=>q4Reinforce(e,challenge);
   const e=q4Enemy('crawler',player.x+25,player.y,1);
   const base=Math.round(e.max*(112+4*i)/100);shielded(e);
   assert.equal(e.max,Math.round(base*ratios[tier]));
   e.hp--;shielded(e);assert.equal(e.hp,e.max-1,'reinforcement repeated');
   e.stun=e.lwSpawn=0;e.atk=4;enemies=[e];
   q4Recovery(.1,challenge);
   assert(Math.abs(e.atk-(4-.1*((1.06+i*.03)*tempo[tier]-1)))<1e-6,'idle acceleration');
   e.stun=1;
   const saved=e.atk;
   q4Recovery(.1,challenge);assert.equal(e.atk,saved,'stun duration');
   const pounce=q4Enemy('pounce',player.x+69,player.y,1);
   pounce.st='crouch';pounce.t=.60;pounce.lwSpawn=pounce.stun=0;pounce.cool=1;
   enemies=[pounce];q4Recovery(.08,challenge);
   assert.equal(pounce.t,.6);assert.equal(pounce.cool,1);
   assert(Q4.spawns[0].t>=.75);
   capTest(tier,i);
   const z0=q4Enemy('zombie64',player.x+100,player.y,0);
   const z=Q64Infection.spawn(z0.x,z0.y);
   assert.equal(z.max,Math.round(Math.round(z0.max*(112+4*i)/100)*ratios[tier]));
   Q4.spec.practice=true;assert(!q4Challenge());Q4.spec.practice=false;
   ldRewarded=true;assert(!q4Challenge());ldRewarded=false;
   ldAccepted=false;assert(!q4Challenge());ldAccepted=true;
   for(const bad of [undefined,null,-1,3,'2',NaN]){
    order.risk68=bad;assert.equal(q4Challenge().tier,0);
   }
   order.risk68=tier;
   deploy({...Q4DEM.contract(),risk68:tier});
   const guardian=q4Enemy('dem0',player.x+50,player.y,2);
   assert.equal(guardian.dem,0);
   const baseGuardian=Math.round(guardian.max*(106+2*i)/100);
   shielded(guardian);assert.equal(guardian.max,Math.round(baseGuardian*bossHp[tier]));

  }
 }
 for(let tier=0;tier<3;tier++){
  deploy({...Q4B.contract(0),risk68:tier});
  q4Enter(Q4.plan.length-1);
  const base=Math.round(Math.round(Math.round(390*ldDifficulty())*(Q4B.SONGS[0].hp*q4Scale()))*1.18);
  assert.equal(boss.max,Math.round(base*bossHp[tier]));
  boss.awake=true;boss.action='warn';boss.timer=.85;
  q4Recovery(.1,q4Challenge());
  assert.equal(boss.timer,.85,'boss warning remains');
  deploy({...ldMake('F'),risk68:tier,boss:false,zone:0,evt:'none'});
  assert(Q64Meteor.force());const m=Q64Meteor.state;
  assert.equal(m.entity.max,Math.round(Math.round(450*clamp(q4Scale(),.9,1.25))*(1.1+.05*tier)));
  assert.equal(m.remaining,30);
 }
 menu();mode='select';Q59Tap.start();assert(Q59Tap.active&&Q4.spec.practice&&!q4Challenge());
 const hp=party[active].hp;for(let i=0;i<240;i++)update(1/30);
 assert.equal(party[active].hp,hp);
 console.log('PASS 7 ranks × 3 risk levels, power/armour/caps and invulnerability, spawn and windup timing, cooldowns, no duplicate scaling, off-contract guards, guardians, bosses, infection, timed hunt and practice');
})()`);

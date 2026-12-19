'use strict';
// Hold a pack member on one unobstructed lane. Exercise the normal room
// clock, warning renderer, line hit test and damage path independently of RNG.
const boot=require('./harness.cjs');
for(const [hero,action] of [[0,'melee'],[1,'hold'],[2,'step'],[1,'stun'],[2,'freeze']]){
 const {run,c}=boot();
 c.testHero=hero;c.testAction=action;
 run(`(()=>{
 const order={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none'};
 function setup(hero){
  menu();ldContract=order;ldAccepted=false;chosen=hero;ldDeploy();
  Q4.spawns=[];Q4.waves=[];
  const e=q4Enemy('crawler',player.x+190,player.y,1);
  enemies=[e];e.lwSpawn=e.stun=e.frozen=0;e.atk=10;
  for(let y=160;y<580;y+=10){
   player.x=160;player.y=e.y=y;e.x=350;
   if(clearAt(e.x,y,18)&&clearAt(player.x,y,18)&&clearAt(player.x,y+75,18)&&visible(e,player))break;
  }
  assert(visible(e,player));
  for(let i=0;i<65;i++){
   // An increase in the attack clock models a completed attack.
   if(i===22||i===48)atkCD=.55;
   if(i===36)assert(!Q64Brains.alert,'one shot is safe');
   e.x=350;e.y=player.y;player.inv=i<61?1:0;
   update(1/30);
  }
  return e;
 }
  const e=setup(testHero),action=testAction;
  if(!testHero){assert(!Q64Brains.alert,'melee never triggers a volley');return}
  assert(Q64Brains.alert,'repeated long-range fire');
  const f=Q4B.fx.find(x=>x.intercept69);
  assert(f&&!f.hot&&f.t0>=.85&&f.source===e,'intercept warning');
  assert.equal(Q4B.fx.filter(x=>!x.done&&x.dmg).length,1);
  const hp=party[active].hp,angle=f.a;
  if(action==='step')player.y+=75;
  if(action==='stun')e.stun=.8;
  if(action==='freeze')e.frozen=.8;
  draw(.05);
  for(let i=0;i<32;i++){
   e.x=350;
   update(1/30);
   assert.equal(f.a,angle,'never re-aim a visible line');
   if(!f.hot)assert.equal(party[active].hp,hp);
  }
  assert.equal(!!f.hot,action==='hold'||action==='step');
  assert.equal(party[active].hp<hp,action==='hold');
  q4Enter(0);assert(!Q64Brains.alert,'no memory across rooms');
 })()`);
}
console.log('PASS ranged pursuit, two shots, melee exemption, warning, fixed aim, sidestep, stun, freeze and room reset');

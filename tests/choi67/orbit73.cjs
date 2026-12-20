'use strict';
// Standalone balance replay. Run "node tests/choi67/orbit73.cjs" from the repo.
// To compare revisions, run this file against the other revision's harness.
const boot=require('./harness.cjs');
function replay(hero,radius,direction,sprint,response){
 const {run,c}=boot(444);
 Object.assign(c,{hero,radius,direction,sprint,response});
 return run(`(()=>{
  menu();
  ldContract={...ldMake('F'),risk68:2,boss:false,zone:0,evt:'none',mod:'thuong'};
  ldAccepted=false;chosen=hero;ldDeploy();
  Q4.spawns=[];Q4.waves=[];buildings=[];heals=[];
  player.x=450+radius;player.y=350;
  enemies=[[432,350],[480,330],[421,378]].map(([x,y],i)=>{
   const e=q4Reinforce(q4Enemy('spit',x,y,i),q4Challenge());
   e.lwSpawn=e.stun=e.frozen=0;return e;
  });
  let hit=false,warn,turn=direction;
  const damage=hurt;
  hurt=function(n){
   const hp=party[active].hp;
   damage(n);
   if(n===18&&warn?.hot&&party[active].hp<hp)hit=true;
  };
  keys.attack=true;keys.shift=sprint;
  for(let j=0;j<300;j++){
   const a=Math.atan2(player.y-350,player.x-450)+turn*Math.PI/2-Math.atan2(IY,IX);
   U4.stick.x=turn?Math.cos(a):0;U4.stick.y=turn?Math.sin(a):0;
   update(1/60);
   const f=Q4B.fx.find(f=>f.intercept69);
   if(f&&!warn){
    warn=f;
    if(response==='brake')turn=0;
    if(response==='reverse')turn=-turn;
   }
   if(warn&&(warn.hot||warn.done))break;
  }
  return {warned:!!warn,fired:!!warn?.hot,hit};
 })()`);
}
for(const response of ['continue','reverse','brake']){
 const cases=[];
 for(const hero of [1,2])for(const radius of [154,186,215,238])
  for(const dir of [-1,1])for(const sprint of [true,false])
   cases.push(replay(hero,radius,dir,sprint,response));
 console.log(response,{cases:cases.length,warnings:cases.filter(c=>c.warned).length,
   fired:cases.filter(c=>c.fired).length,hits:cases.filter(c=>c.hit).length});
}

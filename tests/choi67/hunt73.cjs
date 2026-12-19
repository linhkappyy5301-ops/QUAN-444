'use strict';
const boot=require('./harness.cjs');
const {run}=boot();
run(`(()=>{
 function setup(hero,tutorial=false){
  menu();ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',a5:tutorial?'tut':undefined};
  ldAccepted=false;chosen=hero;ldDeploy();
  Q4.spawns=[];Q4.waves=[];buildings=[];heals=[];player.x=200;player.y=335;
  enemies=[q4Enemy('fly',200,115,1),q4Enemy('crawler',277,515,2),q4Enemy('crawler',120,500,0)];
  for(const e of enemies)Object.assign(e,{lwSpawn:0,stun:0,frozen:0,atk:100,hp:1000,max:1000});
 }
 // Hold the three witnesses at known ranges to isolate the red line. Actual
 // movement, windup, arrow/camera fire, hit stop, line timing and damage run.
 function place(){
  for(const [i,e] of enemies.entries()){
   e.x=player.x+[0,95,-105][i];e.y=player.y+[-235,170,150][i];
  }
 }
 const cuts=()=>enemies.map(e=>Q64Brains.inspect(e)?.cut).filter(Boolean);
 for(const hero of [1,2])for(const fps of [30,60,120])for(const bait of [false,true]){
  setup(hero);
  const hp=party[hero].hp;
  keys.d=keys.attack=true;
  let shots=0,runner,first,warning,angle;
  for(let j=0;j<fps*3.5;j++){
   place();
   const cd=atkCD;
   update(1/fps);
   if(atkCD>cd)shots++;
   const cut=cuts();
   assert(cut.length<=1,'one flanker only');
   if(shots<3)assert(!cut.length,'two shots keep the old response');
   if(cut.length){
    if(!first){
     assert.equal(shots,3);
     first=cut[0];runner=enemies.find(e=>Q64Brains.inspect(e)?.cut);
     assert(first.x>player.x+64&&first.until-areaTime>.7);
     assert(Q4J.state.nums.some(n=>n.txt==='ĐÓN ĐẦU'));
    }
    assert.deepStrictEqual(cut[0],first,'flank point is committed');
   }
   const f=Q4B.fx.find(f=>f.intercept69);
   if(f&&!warning){
    assert(!f.hot&&f.t0>=.85);
    assert.equal(Q4B.fx.filter(f=>!f.done&&f.dmg).length,1);
    assert(Math.abs((player.x-f.x)*Math.sin(f.a)-(player.y-f.y)*Math.cos(f.a))>50,
     'the red line cuts ahead and leaves the current position safe');
    if(Q64Brains.inspect(runner)?.cut)assert.notEqual(f.source,runner);
    warning=f;angle=f.a;
    if(bait)keys.d=false;
   }
   if(warning)assert.equal(warning.a,angle,'no last-second tracking');
  }
  assert(first&&warning?.hot);
  assert.equal(party[hero].hp<hp,!bait,'holding course loses HP, braking baits the line');
  assert.equal(cuts().length,0,'flank expires');
 }
 // Keep the same moving witnesses while varying only the shot history.
 function sample(hero,variant){
  setup(hero,variant==='tutorial');
  for(let j=0;j<=72;j++){
   player.x+=variant==='step'?.44:variant==='turn'&&j>36?-1.6:1.6;
   if(variant==='dash')player.dash=j===52?.1:0;
   place();
   if(variant==='hide'&&j===50)buildings=[{x:player.x-150,y:player.y-65,w:300,d:25},
    {x:player.x-150,y:player.y+45,w:300,d:25}];
   else if(variant==='wall'&&j===72)buildings=[{x:player.x+65,y:player.y-14,w:18,d:28}];
   else buildings=[];
   atkCD=j%36===0?.5:0;
   q4Recovery(1/60,q4Challenge());areaTime+=1/60;
  }
  return cuts().length;
 }
 for(const hero of [0,3,4])assert.equal(sample(hero,''),0,'unaffected leader');
 for(const variant of ['tutorial','step','turn','dash','hide','wall'])
  assert.equal(sample(2,variant),0,variant);
 assert.equal(sample(1,''),1);
 const runner=enemies.find(e=>Q64Brains.inspect(e)?.cut);
 runner.stun=.7;q4Recovery(1/60,q4Challenge());
 assert(!Q64Brains.inspect(runner),'stun ends a flank');
 q4Enter(0);assert(!Q64Brains.alert&&!Q64Brains.intercept());
})()`);
console.log('PASS Dũng and Linh at 30/60/120 Hz, three-shot ambush, fixed commitment, braking, sight, cover, turn, stun, dash, tutorial and other leaders');

// Smooth gamepad circles against a moving, fully armed pack. Use paired seeds
// so the only change between a hold and a feint is a reversed stick.
for(const hero of [1,2])for(const direction of [-1,1])for(const reverse of [false,true]){
 const {run,c}=boot(444);
 Object.assign(c,{hero,direction,reverse});
 run(`(()=>{
  menu();ldContract={...ldMake('F'),risk68:2,boss:false,zone:0,evt:'none',mod:'thuong'};
  ldAccepted=false;chosen=hero;ldDeploy();
  Q4.spawns=[];Q4.waves=[];buildings=[];heals=[];player.x=665;player.y=350;
  enemies=[[432,350],[480,330],[421,378]].map(([x,y],i)=>{
   const e=q4Reinforce(q4Enemy('spit',x,y,i),q4Challenge());
   e.lwSpawn=e.stun=e.frozen=0;return e;
  });
  let turn=direction,shots=0,warning,angle;
  keys.attack=keys.shift=true;
  for(let frame=0;frame<240;frame++){
   const a=Math.atan2(player.y-350,player.x-450)+turn*Math.PI/2-Math.atan2(IY,IX);
   U4.stick.x=Math.cos(a);U4.stick.y=Math.sin(a);
   const cd=atkCD,hp=party[active].hp;
   update(1/60);
   if(atkCD>cd)shots++;
   const f=Q4B.fx.find(f=>f.intercept69);
   if(f&&!warning){
    assert.equal(shots,4);assert(Q4J.state.nums.some(n=>n.txt==='CẮT VÒNG'));
    assert.equal(Q4B.fx.filter(x=>!x.done&&x.dmg).length,1);
    assert(!f.hot&&f.t0>=.85&&visible(f.source,player));
    assert(Math.abs((player.x-f.x)*Math.sin(f.a)-(player.y-f.y)*Math.cos(f.a))>48);
    warning=f;angle=f.a;
    if(reverse)turn=-turn;
   }
   if(warning)assert.equal(warning.a,angle);
   if(warning?.hot){
    assert.equal(party[active].hp<hp,!reverse,'a reversed stick baits the committed cut');
    break;
   }
  }
  assert(warning?.hot);
 })()`);
}
run(`(()=>{
 function trace(variant){
  menu();ldContract={...ldMake('F'),risk68:1,boss:false,zone:0,evt:'none'};
  ldAccepted=false;chosen=2;ldDeploy();buildings=[];
  const e=q4Enemy('fly',450,350,1);
  e.lwSpawn=e.stun=e.frozen=0;e.atk=100;enemies=[e];
  for(let j=0;j<=108;j++){
   const a=variant==='zigzag'&&j>72?(144-j)*.01:j*.01;
   player.x=450+180*Math.cos(a);player.y=350+180*Math.sin(a);
   e.x=variant==='empty'?player.x-185:450;e.y=variant==='empty'?player.y:350;
   if(variant==='dash')player.dash=j===89?.05:0;
   if(variant==='cover')buildings=j===85?[{x:470,y:360,w:42,d:80}]:[];
   if(variant==='frozen')e.frozen=j===80?.05:0;
   atkCD=j%36===0?.5:0;
   q4Recovery(1/60,q4Challenge());areaTime+=1/60;
   if(j===72){
    Q64Brains.intercept();
    assert(!Q4J.state.nums.some(n=>n.txt==='CẮT VÒNG'),'one curved dodge is safe');
   }
  }
  Q64Brains.intercept();
  return Q4J.state.nums.some(n=>n.txt==='CẮT VÒNG');
 }
 for(const v of ['empty','zigzag','cover','dash','frozen'])assert(!trace(v),v);
 assert(trace('orbit'));
})()`);
console.log('PASS four-shot orbit read, both directions, two heroes, live spitters, braking clearance, reversal, single curve, empty centre, zigzag, cover, dash and freeze');

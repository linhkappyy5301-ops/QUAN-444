const fs=require('fs'),{run,c}=Function('require',fs.readFileSync('tests/living-world.cjs','utf8')+';return {run,c}')(require);
c.document.visibilityState='visible';let now=0;c.performance={now:()=>now};
run(`
Q4S.reset();selectHero();ldBoard(true);
assert.equal(ldOffers[0].a5,'tut');
ldBrief(ldOffers[0]);ldDeploy();
assert.equal(mode,'play');assert(ldAccepted);
assert(!Q444LivingWorld.state.scene,'room entry must not start a cinematic');
assert(!document.body.classList.contains('lw-cinematic'));
const start60={x:player.x,y:player.y};
keys.d=true;
`);
for(let i=0;i<68;i++){
 now=(i+1)*1000/24;
 run(`(()=>{
  const t=areaTime;update(1/24);draw(${now/1000});
  assert(areaTime>t,'room clock must advance from the first frame');
  assert.equal(mode,'play');assert(!Q444LivingWorld.state.scene);
  assert.strictEqual(Q4S.ui.playing(),null);
 })()`);
 if(i===0)run("assert(dist(player,start60)>0,'movement must respond on the first frame');keys.d=false");
}
run(`(()=>{
 assert(enemies.length>0,'enemy spawns must advance during room entry');
 const hunt=ldMake('S');hunt.boss=true;ldBrief(hunt);ldDeploy();
 assert(Q4.plan.length>1);
 for(let i=0;i<Q4.plan.length;i++){
  if(i>0)q4Enter(i);
  assert(!Q444LivingWorld.state.scene);assert(!document.body.classList.contains('lw-cinematic'));
  const t=areaTime;update(1/24);
  assert.equal(mode,'play');assert(areaTime>t,'later rooms must also run immediately');
  assert.strictEqual(Q4S.ui.playing(),null);
 }
 assert(Q4.spec.boss&&boss,'checked the boss room');
})()`);
console.log('PASS 68 uninterrupted frames, immediate movement, live timer and spawns through boss entry');
// Archive replays never auto-choose or change the field story.
let render;
c.requestAnimationFrame=f=>{render=f;return 1};
run('menu();Q4S.reset();selectHero();assert.equal(mode,"select");assert.equal(Q4S.ui.playing(),null)');
run('const replayState60=JSON.stringify(Q4S.state)');
for(let id=0;id<=7;id++){
 run('Q4S.play('+id+',null,{replay:true});assert.equal(mode,"tape")');
 for(let i=0;i<170&&run('Q4S.ui.playing()!==null');i++){
  now+=1000/24;render(now);
 }
 if(id===3||id===6){
  run('assert(Q4S.ui.choice());assert.equal(Q4S.ui.choice().t,0)');
  now+=60000;render(now);
  run('assert(Q4S.ui.choice());Q4S.ui.choose(1)');
 }
 run('assert.equal(Q4S.ui.playing(),null);assert.equal(mode,"select");assert.equal(Q4S.state.path,"");assert.equal(Q4S.state.seen.length,0);assert.equal(JSON.stringify(Q4S.state),replayState60)');
}
console.log('PASS pixel staging for seven chapters and optional prologue, no changes on replay');

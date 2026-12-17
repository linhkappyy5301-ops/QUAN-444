const fs=require('fs'),{run,c,docListeners}=Function('require',fs.readFileSync('tests/living-world.cjs','utf8')+';return {run,c,docListeners}')(require);
c.document.visibilityState='visible';let now=0;c.performance={now:()=>now};
run(`
Q444LivingWorld.state.seen.clear();
Q4.spawns=[{type:"pounce"}]; Q4.onEnter.at(-1)(Q4.spec,1);
assert(Q444LivingWorld.state.scene);
const before60=[player.x,player.y,player.hp,player.z,areaTime];
`);
for(let i=0;i<68;i++){now=i*1000/24;run("update(1/24);draw("+i+"/24);assert.deepEqual(before60,[player.x,player.y,player.hp,player.z,areaTime]);")}
now=2801;run('update(1/30);assert(!Q444LivingWorld.state.scene)');
for(const [ev,key] of [['pointerdown',null],['keydown','Escape'],['keydown','Enter'],['keydown',' ']]){
 run("Q444LivingWorld.state.seen.clear();Q4.onEnter.at(-1)(Q4.spec,1);assert(Q444LivingWorld.state.scene)");
 const cb=docListeners[ev].find(f=>String(f).includes('endScene('));cb({key,stopImmediatePropagation(){},preventDefault(){}});
 run("assert(!Q444LivingWorld.state.scene)");
}
console.log('PASS 68 frames integrated, player & clock locked, skip pointerdown / Esc / Enter / space');
// The prologue is replay-only. No auto-choice, even after a long idle period.
let render;
c.requestAnimationFrame=f=>{render=f;return 1};
run('menu();Q4S.reset();selectHero();assert.equal(mode,"select");assert.equal(Q4S.ui.playing(),null)');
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
 run('assert.equal(Q4S.ui.playing(),null);assert.equal(mode,"select");assert.equal(Q4S.state.path,"");assert.equal(Q4S.state.seen.length,0)');
}
console.log('PASS pixel staging for seven chapters and optional prologue, no changes on replay');

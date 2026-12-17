// Run the same ordered scripts as the title screen. Never mock field choices.
const fs=require('fs'),assert=require('assert');
const {run,c,pressEnter,docListeners}=Function('require',fs.readFileSync('tests/quick60.cjs','utf8').split('const original=')[0]+';return {run,c,pressEnter,docListeners}')(require);
c.document.visibilityState='visible';
pressEnter();
run(`
assert.equal(mode,'play');
assert(Q61.state && Q61.state.id===0);
assert.equal(BEATS61.length,11);
for(const [chapter,group] of BEATS61.entries()){
 assert.equal(group.length,3);
 for(const beat of group){
  assert(beat.line.length<=55 && beat.actions.length===2);
  for(const [i,a] of beat.actions.entries()){
   assert(a.label.length<=20 && a.reply.length<=45 && a.echo.length<=38);
   assert.equal(a.choice,chapter===3?['hoi','giau'][i]:chapter===6?['giao','nho'][i]:null)
  }
 }
}
const wait61=()=>{for(let i=0;i<300&&Q61.state.phase!=='ask';i++){update(1/30);if(!(i%12))draw(i/30)}assert.equal(Q61.state.phase,'ask');assert.equal(mode,'play')};
wait61();const initial=Q61.state,clock=areaTime;
for(let j=0;j<50;j++)update(.03);
assert(areaTime>clock+1 && !Q4S.state.trail.length && Q61.state.phase==='ask');
player.inv=30;
for(let j=0;j<380;j++)update(.03);
assert.equal(Q61.state.phase,'fold');
assert.equal(Q4S.state.trail.length,0);
`);
const shortcut=k=>{for(const f of docListeners.keydown)f({key:k,preventDefault(){},stopImmediatePropagation(){},stopPropagation(){}})};
shortcut('c');
run(`
assert.equal(Q61.state.phase,'ask');
assert.equal(Q4S.state.trail.length,0);
u4Expand(true);assert.equal(Q61.pick(0),false);u4Expand(false);
`);
shortcut('z');
run(`
assert.equal(Q61.state.phase,'answer');
assert.equal(Q61.pick(1),false);
assert.equal(Q4S.state.seen[0],0);
assert.equal(JSON.parse(localStorage.getItem('qt444-story-v1')).trail.length,1);
const second61=rank=>{menu();ldContract=ldMake(rank);ldGearChoice='medkit';ldDeploy();assert.equal(mode,'play');assert.equal(ldContract.rank,rank);assert.equal(Q61.state.contract,ldContract)};
for(const rank of ['F','E','D','C','B','A','S']){
 second61(rank);
 assert.equal(Q61.state.prev.echo,initial.beat.actions[0].echo);
 for(let j=0;j<55;j++)update(.03);
 assert.equal(Q61.state.phase,'echo');
 wait61();assert.notEqual(Q61.state.v,initial.v);
 assert(!Q4S.ui.playing()&&!Q4K.pending);
}
assert.equal(Q4S.state.trail.length,1);
for(const [n,id] of [[1,1],[2,2],[3,3],[5,4],[6,5],[8,6]]){
 LD.completed=n;second61('F');wait61();assert.equal(Q61.state.id,id);
 if(id===5)assert(Q61.state.beat.line.toLowerCase().includes('xu'));
 assert(Q61.pick(1));assert(Q4S.state.seen.includes(id));
}
assert.equal(Q4S.state.path,'nho');assert(Q4S.flag('giau'));
assert.equal(JSON.parse(localStorage.getItem('qt444-story-v1')).path,'nho');
menu();ldBoard(true);assert.equal(ldOffers[0].a5,'fin');
ldContract=ldOffers[0];ldDeploy();wait61();assert(Q61.pick(0));
assert(!Q4S.state.seen.includes(7),'no ending before winning B3');
menu();assert(!Q61.pick(0));assert(!Q4S.state.seen.includes(7));
ldBoard(true);ldContract=ldOffers[0];ldDeploy();wait61();assert(Q61.pick(1));
for(let r=0;r<Q4.plan.length;r++){
 for(let j=0;j<250&&!q4StageClear();j++){
  if(boss&&!boss.dead){boss.awake=true;hitBoss(9999,false)}
  for(const e of enemies)if(!e.dead)hitEnemy(e,9999,false);
  player.inv=9;found=Math.max(found,Q4.spec.needC);kills=Math.max(kills,ldContract.k);
  while(archive.length<Q4.spec.needS)archive.push({type:'T',name:'T',desc:'T'});
  update(.05)
 }
 assert(q4StageClear());player.x=EXIT.x;player.y=EXIT.y;update(.03);
 if(mode==='perk')Q4K.api.choose(0)
}
assert.equal(mode,'end');assert(Q4S.state.seen.includes(7));assert(Q4S.state.endings.length);
ldHQ();assert.equal(mode,'hq');assert.equal(Q4S.ui.playing(),null);
`);
console.log('PASS 33 encounters, 66 choices, Z, F through S, in-play clock, skip, echoes, branch persistence and B3 gate');

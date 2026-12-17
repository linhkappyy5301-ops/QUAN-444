'use strict';

const { c, el, run, pressEnter, docListeners, pageEvents } = require('./harness.cjs')();
const doc = c.document;
const all=el('dialog');
const roots=['db0','db1','db2'].map(id=>el(id));
roots[2].textContent='ĐỂ SAU';
for(const b of roots){
 b.tagName='BUTTON';b.matches=()=>false;b.getClientRects=()=>[{}];b.scrollIntoView=()=>{};
 b.focus=()=>doc.activeElement=b;
}
all.querySelectorAll=()=>roots.filter(b=>all.innerHTML.includes('id="'+b.id+'"'));
const query=all.querySelector;
all.querySelector=key=>key==='details[open]'||key==='.benefit61'&&!all.innerHTML.includes('benefit61')?null:query(key);
function key(k){
 const event={key:k,preventDefault(){},stopPropagation(){},stopImmediatePropagation(){this.halt=true}};
 for(const f of [...pageEvents.keydown,...docListeners.keydown]){f(event);if(event.halt)break}
}
pressEnter();
run("assert.equal(mode,'board');$('boardMore60').click();$('intro68').click();$('db0').click();$('db0').click();");
run(`
assert.equal(mode,'play');
assert.equal(Q61.state.id,0);assert.equal(Q61.state.beat.who,'Chú Bảy');
assert.equal(BEATS61.length,11);
for(const [chapter,beats] of BEATS61.entries()){
 assert.equal(beats.length,3);
 for(const beat of beats){
  assert(beat.line.length<=55&&beat.actions.length===2);
  for(const [i,a] of beat.actions.entries()){
   assert(a.label.length<=20&&a.reply.length<=45&&a.echo.length<=38);
   assert.equal(a.choice,chapter===3?['hoi','giau'][i]:chapter===6?['giao','nho'][i]:null);
  }
 }
}
const blocked=()=>{
 assert(!Q61.canTalk()&&!Q61.open()&&!Q61.pick(0));
 assert(!ldTryInteract(true)&&!ldTryInteract(false)&&!ldNearby());
 assert(!Q4DEM.nearResident()&&!Q444LivingWorld.nearResident());
 u4Frame(.02);assert.notEqual(U4.ctxKind,'talk');
};
const clearCombat=()=>{
 for(let i=0;i<1100&&!Q61.canTalk();i++){
  for(const e of enemies)if(!e.dead)hitEnemy(e,9999,false);
  if(boss&&!boss.dead){boss.awake=true;hitBoss(99999,false)}
  player.inv=5;update(.035);
 }
 assert.equal(mode,'play');assert(Q61.canTalk());
 update(.03);
};
const closeReply=()=>{assert.equal(mode,'encounter5');$('db0').onclick();assert.equal(mode,'play')};
const locals=Q444LivingWorld.state;
ldEvent={type:'rival',done:false};
const loc={id:'com',name:'CƠM',x:player.x,y:player.y};
ldLocations.push(loc);
ldFireEvent();assert(!ldEvent.done&&!ldRival);blocked();
for(let i=0;i<310;i++){player.inv=5;update(1/30);if(!(i%15))draw(i/30)}
assert.equal(Q61.state.phase,'waiting');assert(!Q61.showing);blocked();
assert(!ldRival&&!ldEvent.done&&mode==='play');
// A real scan is never consumed by the shop during battle.
specimens.push({...player,name:'test',got:false});scanCD=0;scan();assert(specimens.at(-1).got);
const oldSpawns=Q4.spawns,oldWaves=Q4.waves,oldEnemies=enemies;
enemies=[];Q4.spawns=[];Q4.waves=[['crawler']];blocked();
Q4.waves=[];Q4.spawns=[{t:.5}];blocked();
Q4.spawns=[];boss={dead:false,awake:false};blocked();boss=null;
projectiles=[{enemy:true,life:.05}];blocked();projectiles=[];
Q4B.fx.push({dmg:5,done:false});blocked();Q4B.fx.pop();
Q4.spawns=oldSpawns;Q4.waves=oldWaves;enemies=oldEnemies;
ldLocations=[];clearCombat();
assert(ldRival&&ldEvent.done);assert(Q61.showing);
assert.equal(Q61.state.phase,'fold');
assert.equal(Q4S.state.trail.length,0);
u4Expand(true);assert(!Q61.open());u4Expand(false);
`);
key('z');
run(`
assert.equal(mode,'encounter5');assert.equal(Q61.state.phase,'ask');
const clock=areaTime;
for(let i=0;i<200;i++)loop(2000+i*100);
assert.equal(clock,areaTime);assert.equal(Q61.state.phase,'ask');
`);
key('Escape');
run(`assert.equal(mode,'play');update(.03);assert(Q61.showing&&!Q4S.state.trail.length)`);
key('c');key('z');
run(`
assert.equal(Q61.state.phase,'answer');assert.equal(Q61.state.picked,0);assert(!Q61.pick(1));
assert.equal(Q4S.state.seen[0],0);
assert.equal(JSON.parse(localStorage.getItem('qt444-story-v1')).trail.length,1);
const initial=Q61.state;
closeReply();update(.03);assert(!Q61.showing);
ldRival=null;ldLocations=[];Q444Next.state.people=[];
const npc={kind:'lwNPC',x:player.x,y:player.y,lw:{actor:Q4SG.ACT['co-tu']}};
locals.npcs.push(npc);ldLocations=[loc];
u4Frame(.03);assert.equal(U4.ctxKind,'talk');
assert(Q444LivingWorld.interactAt(npc));assert.equal(mode,'encounter5');closeReply();
assert(locals.seen.has(npc)&&Q444LivingWorld.selected===null);
assert(!Q444LivingWorld.interactAt(npc),'spent NPC cannot open the shop by mistake');
const second=rank=>{menu();ldContract=ldMake(rank);ldGearChoice='medkit';ldDeploy();assert.equal(mode,'play');assert.equal(ldContract.rank,rank)};
for(const rank of LD_RANKS){
 second(rank);blocked();
 assert.equal(Q61.state.prev.echo,initial.beat.actions[0].echo);
 clearCombat();assert(Q61.open());assert.notEqual(Q61.state.v,initial.v);
 $('db2').onclick();assert.equal(Q61.state.picked,null);
 if(Q4.plan.length>1){
  q4Enter(1);update(.03);blocked();assert(!Q61.showing);
  clearCombat();assert(Q61.showing);
 }
}
assert.equal(Q4S.state.trail.length,1);
menu();ldContract={...ldMake('F'),zone:0,boss:false};ldDeploy();
enemies=[];buildings=[];crystals=[];specimens=[];heals=[];boss=null;
Q4.spawns=[];Q4.waves=[];Q4.spec.boss=false;ldEvent=ldRival=null;
Q444LivingWorld.state.npcs=[];projectiles=[];
player.x=ixCam=(Q4.R.x0+Q4.R.x1)/2;player.y=iyCam=(Q4.R.y0+Q4.R.y1)/2;
assert(Q64Meteor.force());blocked();assert.equal(Q64Meteor.state.phase,'fall');
for(let i=0;i<39;i++)update(1/30);
assert.equal(Q64Meteor.state.phase,'hunt');blocked();
hitEnemy(Q64Meteor.state.entity,99999);clearCombat();
assert(Q61.showing);
const invitation=$('viewport').children.find(b=>b.id==='signal61');
assert(invitation&&!invitation.hidden);invitation.onclick({stopPropagation(){}});
assert.equal(Q61.state.phase,'ask');$('db2').onclick();assert.equal(mode,'play');
for(const [n,id] of [[1,1],[2,2],[3,3],[5,4],[6,5],[8,6]]){
 LD.completed=n;second('F');clearCombat();assert(Q61.open());assert.equal(Q61.state.id,id);
 if(id===5)assert(Q61.state.beat.line.toLowerCase().includes('xu'));
 assert(Q61.pick(1));assert(Q4S.state.seen.includes(id));closeReply()
}
assert.equal(Q4S.state.path,'nho');assert(Q4S.flag('giau'));
assert.equal(JSON.parse(localStorage.getItem('qt444-story-v1')).path,'nho');
menu();ldBoard(true);assert.equal(ldOffers[0].a5,'fin');
ldContract=ldOffers[0];ldDeploy();clearCombat();assert(Q61.open());assert(Q61.pick(0));closeReply();
assert(!Q4S.state.seen.includes(7),'no ending before winning B3');
menu();assert(!Q61.pick(0));assert(!Q4S.state.seen.includes(7));
ldBoard(true);ldContract=ldOffers[0];ldDeploy();clearCombat();assert(Q61.open());assert(Q61.pick(1));closeReply();
for(let r=0;r<Q4.plan.length;r++){
 clearCombat();found=Math.max(found,Q4.spec.needC);kills=Math.max(kills,ldContract.k);
 while(archive.length<Q4.spec.needS)archive.push({type:'T',name:'T',desc:'T'});
 assert(q4StageClear());player.x=EXIT.x;player.y=EXIT.y;update(.03);
 if(mode==='perk')Q4K.api.choose(0);
}
assert.equal(mode,'end');assert(Q4S.state.seen.includes(7));assert(Q4S.state.endings.length);
ldHQ();assert.equal(mode,'hq');assert.equal(Q4S.ui.playing(),null);
`);
console.log('PASS 33 encounters, 66 choices, deferred access, real meteor + scan, tap target, paused Z/C, skip, F–S, dialogue persistence, B3');

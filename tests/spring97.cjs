// Accelerated S contracts in an isolated local profile. Use actual mission
// objectives, exits, settlement, roster selection and persisted wardrobe.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href+'?khach';
const ids=['thien-dieu-xuan-ve','tiet-thanh-minh'];

function contract({lead,rank,win,evolve=false,drill}){
 const verify=(ok,msg)=>{if(!ok)throw Error(lead+' / '+rank+' / '+msg)};
 menu();chosen=lead;LD.xp=5000;LD.completed=Math.max(10,LD.completed);
 LD.roster75.bench=[3,4];
 const source=(rank==='S'?S_CONTRACTS:A_CONTRACTS).find(row=>!row[8]);
 const offer={...ldMake(rank,0,source),quick60:true,risk68:0,mod:'thuong',evt:'none'};
 ldAccepted=false;ldBrief(offer);$('ready792').click();
 document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
 verify(mode==='play'&&Q75.trial?.lead===lead,'captain at launch '+mode);
 if(!lead)verify(supports().includes(3)&&supports().includes(4),'missing supports');
 // Accelerate the cooldown clock, never award progress directly.
 if(drill){
  const q=Q444Next.state;
  const target=Object.assign(q4Enemy('pounce',player.x+10,player.y,0),{lwSpawn:0,hp:5000,max:5000});
  const cast=slot=>{q.cool[slot]=0;verify(Q444Next.useSkill(slot),'cast '+slot)};
  const shoot=()=>{
   atkCD=0;Q72Duo.fire(active,party[active].atk);const bullet=projectiles.pop();
   verify(bullet?.duo===lead,'weapon');
   Q72Duo.collide(bullet,target)
  };
  enemies.push(target);
  if(drill==='training')Q4.spec.practice=true;
  if(lead===3){
   cast(0);shoot();
   if(drill!=='partial')cast(0);
   shoot()
  }
  if(lead===4){
   if(drill!=='partial')cast(1);
   if(drill!=='plain')shoot();
   cast(0)
  }
  if(lead===5){
   shoot();shoot();if(drill!=='partial')shoot();
   cast(1)
  }
  if(lead===2){
   const ice=[target];
   for(let i=1;i<3;i++){
    const mob=Object.assign(q4Enemy('pounce',player.x+10*i,player.y,i),{lwSpawn:0});
    enemies.push(mob);ice.push(mob)
   }
   q.crystal=0;cast(0);
   for(const [i,e] of ice.entries()){
    verify(e.frozen>0,'missing ice');
    hitEnemy(e,99999,i!==2||drill!=='partial');
    Q82.defeat(e,true);
   }
  }
  if(lead===0&&drill==='hurt'){player.inv=shield=0;hurt(10);verify(Q75.trial.hit,'damage')}
  if(drill==='training')Q4.spec.practice=false;
  if(lead!==2)enemies.splice(enemies.indexOf(target),1)
 }
 if(evolve){
  charge=100;combatHits=4;overload();
  verify(Q75.trial.evolved,'evolution receipt');
 }
 const was=LD.completed,move=t=>Object.assign(player,{x:t.x,y:t.y,z:0,dash:0});
 if(!win)ldComplete(false);
 else for(let i=0;i<Q4.plan.length;i++){
  const task=Q80Director.state?.task;
  for(let f=0;f<800&&(!Q61.canTalk()||task&&!task.done);f++){
   player.inv=10;
   if(task&&!task.wait&&!task.done)move(task.target);
   update(.04);
   for(const e of enemies)if(!e.dead)hitEnemy(e,99999,false);
   if(Q64Meteor.state?.phase==='hunt')hitEnemy(Q64Meteor.state.entity,99999,false);
  }
  for(const o of crystals)if(!o.got){move(o);collect()}
  for(const o of specimens)if(!o.got){move(o);scanCD=0;scan()}
  verify(ldReady()&&LD.completed===was,'room '+i+' '+q4Need());
  move(EXIT);collect();
  if(i<Q4.plan.length-1){
   document.querySelector('#route786[open] [data-route]')?.click();
   verify(Q4.idx===i+1,'route '+mode);
  }
 }
 verify(ldRewarded&&LD.completed===was+Number(win),'settlement');
 Q82.event('win');
 return {combo:Q4J.state.maxCombo}

}
async function run(p){
 const owned=()=>p.evaluate(ids=>ids.map(id=>Q82.skin(id)),ids);
 const play=(lead,rank,win=true,drill='full')=>p.evaluate(contract,{lead,rank,win,drill});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  const next=requestAnimationFrame;window.requestAnimationFrame=f=>f.name==='loop'?0:next.call(window,f);
  let seed=982;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 });
 await p.goto(url);
 // Newly recruited heroes plus stale local preferences cannot bypass a receipt.
 await p.evaluate(ids=>{
  LD.roster75.joined.push(1,2,3,4);LD.missions82.second[4]=true;ldSave();
  Q98Save.local.setItem('q444-skin-thien-v1',ids[0]);
  Q98Save.local.setItem('q444-skin-khang-v1',ids[1]);
 },ids);
 await p.reload();
 for(const [j,id] of ids.entries()){
  const item=await p.evaluate(id=>{
   const item=Q82.outfit(id),api=Q444Skins;
   if(api.currentGuest(item.hero)!=='original'||api.setGuest(item.hero,id))throw Error('equip bypass');
   menu();ldHQ();api.open(id);
   return item;
  },id);
  assert.deepEqual([item.hero,item.owned,item.have,item.need],[3+j,false,0,3]);
  assert.match(item.goal,j?/Lên đèn/:/Ẩn mình/);
  assert.equal(item.steps,'Thắng 0/3 kèo S');
  assert.equal(await p.locator('#skinDetail444').textContent(),item.goal);
  assert.equal(await p.locator('#grade85').textContent(),'Huyền thoại');
  for(const selector of ['#grade85','#skinDetail444','#meter85'])assert(await p.locator(selector).isVisible());
  assert(await p.locator('#skinApply444').isDisabled());
  await p.locator('#skinExit444').click();
 }
 await play(3,'A');await play(4,'S',false);await play(0,'S');
 assert.deepEqual(await owned(),[false,false],'low rank, loss or support credited');
 for(const [j,id] of ids.entries()){
  for(const attempt of ['partial','training',...(j?['plain']:[])]){
   await play(j+3,'S',true,attempt);
   assert.equal(await p.evaluate(id=>Q82.outfit(id).have,id),0,attempt);
  }
  for(let target=1;target<=3;target++){
   await play(3+j,'S');
   if(target===1)await p.reload();
   assert.equal(await p.evaluate(id=>Q82.outfit(id).have,id),target,id);
  }
  assert.deepEqual(await owned(),[true,j===1],'captain award');
  assert(await p.evaluate(id=>Q444Skins.setGuest(Q82.outfit(id).hero,id),id));
  await p.reload();
  assert.equal(await p.evaluate(i=>Q444Skins.currentGuest(i),3+j),id);
 }
 // Missing receipts in this season never mint old recruitment gifts.
 await p.evaluate(ids=>{
  for(const id of [...ids,'xuan-ve','ultimate98'])delete LD.missions82.tailor85[id];
  LD.roster75.joined=LD.roster75.joined.filter(i=>i!==4);ldSave();
 },ids);
 await p.reload();assert.deepEqual(await owned(),[false,false]);
 await p.evaluate(()=>{LD.roster75.joined.push(4);ldSave()});
 await p.reload();assert.deepEqual(await owned(),[false,false]);
 assert.deepEqual(errors,[]);
 console.log('PASS S captain rewards, loss, supports, wardrobe, persistence and missing receipts');
}
module.exports={contract};
if(require.main===module)(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--allow-file-access-from-files']});
 try{await run(await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true}))}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

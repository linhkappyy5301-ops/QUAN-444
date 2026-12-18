// Accelerated S contracts in an isolated local profile. Use actual mission
// objectives, exits, settlement, roster selection and persisted wardrobe.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href+'?khach';
const ids=['thien-dieu-xuan-ve','tiet-thanh-minh'];

function contract({lead,rank,win,evolve=false}){
 const verify=(ok,msg)=>{if(!ok)throw Error(lead+' / '+rank+' / '+msg)};
 menu();chosen=lead;LD.xp=5000;LD.completed=Math.max(10,LD.completed);
 LD.roster75.bench=[3,4];
 const source=(rank==='S'?S_CONTRACTS:A_CONTRACTS).find(row=>!row[8]);
 const offer={...ldMake(rank,0,source),quick60:true,risk68:0,mod:'thuong',evt:'none'};
 ldAccepted=false;ldBrief(offer);$('ready792').click();
 document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
 verify(mode==='play'&&Q75.trial?.lead===lead,'captain at launch '+mode);
 if(!lead)verify(supports().includes(3)&&supports().includes(4),'missing supports');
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
}
async function run(p){
 const owned=()=>p.evaluate(ids=>ids.map(id=>Q82.skin(id)),ids);
 const play=(lead,rank,win=true)=>p.evaluate(contract,{lead,rank,win});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url);
 // Newly recruited heroes plus stale local preferences cannot bypass a receipt.
 await p.evaluate(ids=>{
  LD.roster75.joined.push(1,2,3,4);ldSave();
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
  assert.deepEqual([item.hero,item.owned,item.have,item.need],[3+j,false,0,1]);
  assert.match(item.goal,/dẫn đội thắng kèo hạng S/);
  assert.equal(await p.locator('#skinDetail444').textContent(),item.goal);
  assert.equal(await p.locator('#grade85').textContent(),'Huyền thoại');
  for(const selector of ['#grade85','#skinDetail444','#meter85'])assert(await p.locator(selector).isVisible());
  assert(await p.locator('#skinApply444').isDisabled());
  await p.locator('#skinExit444').click();
 }
 await play(3,'A');await play(4,'S',false);await play(0,'S');
 assert.deepEqual(await owned(),[false,false],'low rank, loss or support credited');
 for(const [j,id] of ids.entries()){
  await play(3+j,'S');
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

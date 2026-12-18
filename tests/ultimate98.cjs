// CHROMIUM_PATH=/tmp/chromium node tests/ultimate98.cjs
// Isolated season saves plus real ranked exits, transformations and drops.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const {contract}=require('./spring97.cjs');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href+'?khach';
const ids=['xuan-ve','ben-cang','trang-non'];
const owned=p=>p.evaluate(ids=>ids.map(id=>Q82.skin(id)),ids);
const initial=[false,false,false];

async function migrate(p){
 const seed=async(ledger,eq)=>{
  await p.evaluate(({ledger,eq})=>{
   const m=LD.missions82;
   m.weeks=ledger.weeks||0;m.counts=[0,0,0];m.hunts=ledger.hunts||{};
   m.gear[0]={slot:0,id:'hoa'};
   m.tailor85={port:false,moon:false,sea:ledger.sea||0,'thien-dieu-xuan-ve':0,'tiet-thanh-minh':0};
   LD.roster75.joined=[0,1,2,3,4];ldSave();
   Q98Save.local.setItem('q444-skin-v1',eq);
  },{ledger,eq});await p.reload();
 };
 await seed({weeks:1,sea:1,hunts:{hoa:2,meteor:1}},ids[0]);
 assert.deepEqual(await owned(p),initial);
 assert.equal(await p.evaluate(()=>Q444Skins.current),'original');
 await p.evaluate(()=>Q444Skins.set('original'));await p.reload();
 assert.deepEqual(await owned(p),initial);
 assert.equal(await p.evaluate(()=>Q82.equipped(0,0)),'hoa','lost current season skill');
 await seed({weeks:4,hunts:{hoa:2,mom:1}},'original');
 assert.deepEqual(await owned(p),initial);
 await p.evaluate(()=>Q98Save.local.setItem('q444-skin-v1','xuan-ve'));await p.reload();
 assert.equal(await p.evaluate(()=>Q444Skins.current),'original','forged preference accepted');
 assert.deepEqual(await p.evaluate(()=>[Q82.state.weeks,Q82.state.hunts.hoa,Q82.state.hunts.mom]),[4,2,1]);
}

async function victories(p){
 await p.evaluate(()=>{LD.missions82.counts=[2,12,6];ldSave()});
 const play=(lead,rank,evolve,win=true)=>p.evaluate(contract,{lead,rank,evolve,win});
 await play(0,'S',true,false);
 await play(3,'S',true);
 await play(0,'A',true);
 assert.deepEqual(await p.evaluate(()=>[Q82.state.weeks,Q82.state.tailor85.sea,Q82.outfit('xuan-ve').have]),[5,0,0]);
 await play(0,'S',false);
 for(let i=1;i<=5;i++){
  await play(0,'S',true);
  await p.evaluate(()=>{Q82.event('win');ldComplete(true)});
  if(i===2)await p.reload();
  assert.deepEqual(await owned(p),[i===5,i>=4,false],'win '+i);
  assert.equal(await p.evaluate(()=>Q82.outfit('xuan-ve').have),i);
 }
 await p.reload();
 assert.deepEqual(await owned(p),[true,true,false]);
}

// Ten copies of one species cannot satisfy the diversity rule, and a
// partial second batch never counts. A full ledger cannot reuse this week.
function boundaries(){
 const s=Q82.state;
 const old={hunts:s.hunts,counts:s.counts,weeks:s.weeks};
 try{
  s.hunts={...s.hunts,meteor:10,hoa:1};
  if(Q82.skin('trang-non'))throw Error('single species');
  s.hunts={...s.hunts,meteor:4,hoa:12};
  if(Q82.skin('trang-non'))throw Error('missing S+');
  s.hunts.meteor++;
  if(!Q82.skin('trang-non'))throw Error('fifth S+');
  s.weeks=4;s.counts=[3,12,6];
  if(Q82.outfit('ben-cang').have!==12)throw Error('week counted twice');
 }finally{Object.assign(s,old)}
}

// Fast-forward to real song bosses. A second call on a corpse and a second
// copy of the boss in the same contract must not pay out twice.
function captures(){
 const verify=(ok,msg)=>{if(!ok)throw Error(msg)};
 menu();chosen=0;globalThis.Q69Film=null;
 const main=ldMake('S');ldBrief(main);Q75.launchReady(main);
 if(mode==='perk')$('a5pick0')?.click();
 verify(mode==='play','launch '+mode);
 const visit=(song,evolve=true,practice=false)=>{
  ldContract=Q4B.contract(song,6);Q4.plan=q4MakePlan(ldContract);
  const room=Q4.plan.length-1;
  for(let i=0;i<2;i++){
   q4Enter(room);Q4.spec.practice=practice;boss.awake=true;over=evolve?4:0;
   hitBoss(999999,false);verify(boss.dead,'undefeated boss '+song);
   Q82.defeat(boss);
  }
 };
 const part=()=>Q82.outfit('trang-non'),h=Q82.state.hunts;
 visit(8,false);visit(8,true,true);
 verify(!h.thanchet,'practice or wrong form');
 for(let i=1;i<=5;i++){
  visit(8);verify(h.thanchet===i,'duplicate S+ '+h.thanchet);
 }
 for(let i=1;i<=8;i++){
  visit(2);
  verify(h.randen===i,'repeat S '+h.randen);
  verify(part().owned===(i===8),'partial batch '+i+' '+part().steps);
 }
 verify(Q82.got('thanchet')&&Q82.got('randen'),'lost skill');
}
async function ui(p){
 for(const [width,height] of [[320,568],[844,390],[1366,768]]){
  await p.setViewportSize({width,height});
  await p.evaluate(ids=>{
   const check=(ok,msg)=>{if(!ok)throw Error(msg)};
   const close=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   menu();ldHQ();
   for(const id of ids){
    const item=Q82.outfit(id);
    check(item.tier===4&&!item.owned&&item.steps,id+' unavailable');
    Q444Skins.open(id);
    check($('meter85').textContent.includes(item.steps),id+' progress');
    check($('skinApply444').disabled,id+' equip');
    check(!(item.hero===2?Q444Skins.setLinh(id):Q444Skins.set(id)),id+' direct equip');
    close();Q82.open('prizes');
    document.querySelector('[data-do=p-hero-'+item.hero+']').click();
    document.querySelector('[data-do=p-id-'+id+']').click();
    check(document.querySelector('.progress85').textContent.includes(item.steps),id+' ledger');
    close();
   }
  },ids);
 }
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--allow-file-access-from-files']});
 try{
  const errors=[],p=await b.newPage({hasTouch:true,isMobile:true});
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   const next=requestAnimationFrame;window.requestAnimationFrame=f=>f.name==='loop'?0:next.call(window,f);
   let n=98;Math.random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  });
  await p.goto(url);assert.deepEqual(await owned(p),initial);await p.evaluate(boundaries);await ui(p);
  console.log('PASS fresh locks, wardrobe and rewards');
  await migrate(p);console.log('PASS no old grants or forged preferences');
  await victories(p);console.log('PASS five sets, S exits, captain and evolution');
  await p.evaluate(captures);await p.reload();assert.deepEqual(await owned(p),[true,true,true]);
  assert.deepEqual(errors,[]);console.log('PASS repeated specimens, partial batches and anti-duplication');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

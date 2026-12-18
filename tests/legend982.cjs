// CHROMIUM_PATH=/tmp/chromium node tests/legend982.cjs
// Every scenario uses a private guest context. Run with spring97.cjs for
// Khang's lamp / Thiện's knives and ultimate98.cjs for the other tier.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const {contract}=require('./spring97.cjs');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href+'?khach';
const names=['anh-hung','linh-hoang','thien-dieu-xuan-ve','tiet-thanh-minh','bach-kim','bao-luc-va-nghe-thuat'];
const counts=p=>p.evaluate(ids=>ids.map(id=>Q82.outfit(id).have),names);
const wearing=p=>p.evaluate(()=>[Q444Skins.current,Q444Skins.currentLinh,Q444Skins.currentGuest(3),Q444Skins.currentGuest(4),Q444Skins.currentDacol]);
async function migration(p){
 const seed=async data=>{
  await p.evaluate(({names,data})=>{
   LD.roster75.joined=[0,1,2,3,4,5];
   LD.missions82.tailor85=Object.fromEntries(names.map((id,i)=>[id,data[i]]));
   LD.missions82.tailor85.ultimate98=true;
   ldSave();
   ['','-linh','-thien','-khang','-dacol'].forEach((name,i)=>Q98Save.local.setItem('q444-skin'+name+'-v1',names[i]));
  },{names,data});
  await p.reload()
 };
 await seed([3,4,1,1,3,3]);
 assert.deepEqual(await counts(p),[2,3,3,3,3,0]);
 assert.deepEqual(await wearing(p),names.slice(0,5));
 await p.evaluate(()=>ldSave());await p.reload();
 assert.deepEqual(await wearing(p),names.slice(0,5));
 await seed([2,3,0,2,2,99]);
 assert.deepEqual(await counts(p),[0,0,0,0,0,0]);
 assert.deepEqual(await wearing(p),Array(5).fill('original'));
 console.log('PASS earned 9.8 receipts, equipped skins, partial and invalid marks')
}
async function victories(p){
 await p.evaluate(()=>{LD.missions82.second[5]=true;ldSave()});
 const play=async(lead,drill='full',evolve=false,rank='S',win=true)=>{
  const stats=await p.evaluate(contract,{lead,drill,evolve,rank,win});
  if(lead===0&&win&&evolve)assert(stats.combo>=5,'Frenzy x5 on real S waves: '+stats.combo);
 };
 await play(0,'full',false,'A');
 await play(0,'hurt');
 await play(2,'partial');
 await play(5,'partial',true);
 await play(5,'full',false);
 await play(0,'full',true,'S',false);
 assert.deepEqual(await counts(p),[0,0,0,0,0,0]);
 for(let i=1;i<=3;i++){
  await play(0,i===1?'hurt':'full',true);
  await play(2);
  await play(5,'full',true);
  await p.reload();
  assert.deepEqual(await counts(p),[i-1,i,0,0,i,i]);
 }
 assert(await p.evaluate(()=>Q82.outfits().filter(o=>o.tier===3).length===6));
 assert(await p.evaluate(id=>{
  const item=Q82.outfit(id);
  return item.hero===0&&item.tier===3&&item.owned&&Q444Skins.set(id);
 },names[5]));
 await p.reload();assert.equal(await p.evaluate(()=>Q444Skins.current),names[5]);
 console.log('PASS S-only receipts, cold kills, 3 marks, no-hit, Frenzy x5 and persistence')
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--allow-file-access-from-files']});
 try{
  const errors=[],p=await b.newPage({viewport:{width:1280,height:720}});
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   const next=requestAnimationFrame;window.requestAnimationFrame=f=>f.name==='loop'?0:next.call(window,f);
   let n=982;Math.random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  });
  await p.goto(url);await migration(p);await victories(p);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

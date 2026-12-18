'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const page=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(6200);
 const snap=async n=>{
  // Give each new decision panel time to unlock even when screenshots are off.
  await page.waitForTimeout(350);
  if(process.env.Q444_SHOTS)await page.screenshot({path:path.join(process.env.Q444_SHOTS,n+'.png')});
 };
 const read=()=>page.evaluate(()=>Q72Life.read());
 await page.goto(url);
 await page.tap('#start');await page.tap('#skipTraining80');await page.tap('.job72');await snap('789am');
 await page.tap('[data-life=decision-0]');await page.waitForSelector('[data-screen=result]');await snap('789result');
 const h=(await read()).journal[0].invite;
 assert.equal(h.kind,'local');assert.equal(h.name,'Dì Hạnh');
 await page.reload();await page.tap('#start');await page.waitForSelector('.due789');await snap('789pm');
 await page.tap('.due789');await snap('789scene');
 await page.tap('[data-life=decision-1]');await page.waitForSelector('[data-screen=result]');
 const v=await read();assert.equal(v.slot,2);assert.equal(v.journal[1].signed,h.name);assert.equal(v.clues,1);
 await page.tap('.l72primary[data-life=witness]');await snap('789studio');
 await page.evaluate(()=>{
  const life=Q72Life,voice=life.read().journal[1].sound;
  if(!life.record(0,0,voice,true))throw Error('recording failed');
  if(!life.choose('hero',3,1))throw Error('missed meeting');
  for(let i=4;i<14;i++)if(!life.choose('hero',i%6,0))throw Error('no action');
 });
 const saved=await read();assert.equal(saved.journal[3].missed,'Mai Kính Gỉ');
 assert.equal(saved.tapes[0].witness,h.name);assert.equal(saved.tapes[0].ending,2);
 await page.reload();await page.tap('#start');await page.waitForSelector('[data-screen=radio]');await snap('789ending');
 await page.tap('[data-life=week]');await snap('789week');assert.equal((await read()).clues,1);
 await page.evaluate(()=>{
  const life=Q72Life;
  for(let i=0;i<14;i++)life.record(0,0,0,true);
  if(life.read().tapes[0].witness||!life.nextWeek()||life.read().clues)throw Error('phantom credit');
  const outcomes=new Set();
  for(let w=0;w<9;w++){
   const clues=[0,2,4][Math.floor(w/3)];
   for(let i=0;i<14;i++){
    if(i%2===0&&life.read().clues<clues){
     const state=life.read();
     const options=[['hero',Q72Days.heroes],['local',Q72Days.locals],['job',Q72Days.jobs]];
     const acts=options.flatMap(([kind,people])=>people.map((person,n)=>{
      const scene=person.scenes[((state.bonds[kind+n]||0)+state.week-1)%person.scenes.length];
      return [kind,n,scene.choices.findIndex(c=>c.kind==='clue')];
     }));
     const choice=acts.find(([,n,j])=>j>=0);
     if(choice&&life.choose(...choice))continue;
    }
    life.record(0,0,0,false);
   }
   const tape=life.read().tapes[0];
   if(!tape.broadcast||tape.clues!==clues||!life.nextWeek())throw Error('episode failed '+w+' '+tape.clues);
   outcomes.add(tape.broadcast);
  }
  if(outcomes.size!==9)throw Error('missing weekly endings');
 });
 await page.evaluate(()=>{
  menu();chosen=0;ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong',dem:null};ldAccepted=false;ldDeploy();$('doi75Confirm').click();document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  enemies=[];specimens=[];player.inv=60;scanCD=0;scan();
  if(document.getElementById('print789'))throw Error('empty scan');
  specimens=[{x:player.x,y:player.y,z:0,name:'HOA HUYẾT',type:'Máu',desc:'',got:false}];scanCD=0;scan();
  if(!document.getElementById('print789')?.innerText.includes('HOA HUYẾT'))throw Error('mission sample');
  const e=q4Enemy('mai',player.x+34,player.y,1);delete e.sg;enemies.push(e);scanCD=0;scan();
  if(!document.getElementById('print789')?.innerText.includes('Mai Sắt'))throw Error('live dossier');
 });
 await snap('789live');assert.deepEqual(errors,[]);
 console.log('PASS weekly morning/evening, saved credits, missed calls, 3 chapters, real specimen scans');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

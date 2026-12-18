'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 for(const [width,height] of [[355,629],[568,320],[320,568]]){
  const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5500);
  const tap=s=>p.tap(s),read=()=>p.evaluate(()=>Q72Life.read());
  async function map(name){
   await p.waitForSelector('.transmission72');await p.waitForTimeout(450);
   if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,name+width+'.png')});
   const bad=await p.evaluate(()=>{
    const buttons=[...document.querySelectorAll('.l72isle button')].filter(b=>b.clientWidth);
    return buttons.filter(b=>{
     const a=b.getBoundingClientRect();
     return a.left< -1||a.right>innerWidth+1||a.bottom>innerHeight+1||a.top< -1||
      buttons.some(n=>{
       const r=n.getBoundingClientRect();
       return n!==b&&Math.min(a.right,r.right)-Math.max(a.left,r.left)>3&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>3;
      });
    }).map(b=>b.className);
   });
   assert.deepEqual(bad,[],JSON.stringify(bad)+' at '+name+' '+width);
  }
  await p.goto(url);await tap('#start');await tap('.skip794');await tap('[data-tour=skip]');await map('first');
  await tap('.transmission72');await tap('[data-life=viec-2]');await p.waitForSelector('.road79');
  await tap('[data-work=back]');await tap('.viec79 [data-life=home]');
  await tap('.dock72 [data-life=radio]');await tap('[data-life=seek]');await map('seek');
  await tap('.transmission72');await p.waitForSelector('.heard74');
  assert.equal((await read()).slot,0);
  await p.waitForTimeout(280);await tap('.heard74');await tap('.l72primary');await map('meet');
  await tap('.transmission72');await p.waitForSelector('.l72answer');await p.waitForTimeout(280);
  await tap('.l72answer:first-of-type');await tap('.l72primary');
  assert((await read()).journal[1].signed);await map('witness');
  await tap('.transmission72');await p.waitForSelector('[data-life=record]');await p.waitForTimeout(280);
  await tap('[data-life=record]');await p.waitForSelector('[data-screen=result]');
  assert.equal((await read()).mix.witness,(await read()).journal[1].signed);
  await p.evaluate(()=>{$('life72').close();menu();chosen=0;ldBoard(true);$('skip71')?.click();$('ldOffer0').click();$('ready792').click();
   $('doi75Confirm')?.click();document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   q4Enter(Q4.plan.length-1);Q4.spawns=[];Q4.waves=[];enemies=[];found=ldContract.c+6;kills=ldContract.k+20;
   if(boss)boss.dead=true;while(archive.length<ldContract.s+5)archive.push({name:'Test',type:'Test',desc:''});ldComplete(true);
  });
  await p.waitForSelector('.summary75');await p.waitForTimeout(150);
  assert(await p.evaluate(()=>$('dialog').clientWidth>innerWidth*.75&&!$('titleScreen').clientWidth));
  await p.evaluate(()=>menu());await p.waitForTimeout(170);
  assert(await p.evaluate(()=>!$('dialog').clientWidth&&$('titleScreen').clientWidth>=innerWidth*.95));
  assert.deepEqual(errors,[]);await p.close();
  console.log('PASS',width,height,'suggestion, clues, appointment, radio, end → menu');
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

// Run against an isolated guest profile. Exercise real settlement and hunt handlers.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
async function run(browser,width,height,win){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:win?'no-preference':'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(11500);
 async function snap(name){
  if(process.env.Q444_SHOTS){
   await p.waitForTimeout(420);
   await p.screenshot({path:path.join(process.env.Q444_SHOTS,name+width+'.png')});
  }
 }
 await p.goto(url);
 await p.tap('#start');await p.tap('#skipTraining80');await p.tap('.job72');await p.waitForTimeout(330);
 assert.equal(await p.locator('#bond790').count(),0);
 await p.tap('[data-life=decision-0]');const bond=p.locator('#bond790');
 assert.match(await bond.textContent(),/Thân tình \+1Cô Tư/);
 await snap('bond');
 await p.tap('.l72primary[data-life=meet]');assert.equal(await bond.count(),0);
 await p.waitForTimeout(340);await p.tap('[data-life=decision-1]');
 assert.match(await bond.textContent(),/Dì HạnhGiữ hẹn/);
 await snap('meet');
 await p.reload();
 await p.evaluate(()=>{
  menu();chosen=0;ldContract={...ldMake('F'),ri:0,rank:'F',npc:'bay',risk68:0,boss:false,zone:0,evt:'none',mod:'thuong',dem:null,song:null,a5:false,special:false};
  LD.trust.bay=2;ldAccepted=false;ldDeploy();
 });
 const note=p.locator('#wire790');
 assert.equal(await note.count(),0);
 await p.tap('#doi75Confirm');
 await p.evaluate(()=>document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click());
 await p.waitForFunction(()=>mode==='play');
 await note.waitFor();
 assert.match(await note.textContent(),/Chú Bảy Xe Ôm/);
 assert.equal(await note.evaluate(e=>getComputedStyle(e).pointerEvents),'none');
 if(!win)assert.equal(await note.evaluate(e=>getComputedStyle(e).animationName),'none');
 await snap('client');
 const coins=await p.evaluate(()=>{
  Q4.spec.z=0;Q4.spec.boss=false;Q4.spec.song=null;boss=null;player.inv=60;
  Q4.spec.needC=10;found=0;Q4.clear=false;
  if(!Q64Meteor.force())throw Error('landing');
  return LD.coins;
 });
 assert.match(await note.textContent(),/30 giây · \+16 xu/);
 await p.evaluate(()=>{document.getElementById('visit77').hidden=false;
   const a=document.getElementById('visit77').getBoundingClientRect(),b=document.getElementById('wire790').getBoundingClientRect();
   if(a.bottom>b.top&&a.right>b.left&&a.left<b.right)throw Error('visit overlaps star');
   document.getElementById('visit77').hidden=true;
 });
 await snap('star');
 assert(await note.locator('canvas').evaluate(c=>c.dataset.frame788==='meteor'&&Q67Art.frame('meteor').width>0));
 await p.waitForFunction(()=>Q64Meteor.state.phase==='hunt');
 await p.evaluate(win=>{
  const r=Q64Meteor.state;
  if(win){hitEnemy(r.entity,99999,true);hitEnemy(r.entity,99999,true)}
  else r.remaining=.001;
 },win);
 await p.waitForFunction(w=>Q64Meteor.state.phase===(w?'won':'fled'),win);
 assert.match(await note.textContent(),win?/Đã nhận \+16 xu/:/Sao đã vụt qua/);
 const paid=coins+(win?16:0);
 assert.deepEqual(await p.evaluate(()=>[LD.coins,Q72Life.read().cash]),[paid,paid]);
 await snap('starEnd');
 await p.evaluate(()=>{
  const random=Math.random;
  Q4.plan[1].route786={id:'hunters'};
  try{Math.random=()=>.22;q4Enter(1)}finally{Math.random=random}
 });
 assert.match(await note.textContent(),/Thợ săn trở mặt/);
 const bonus=await p.evaluate(()=>{
  Q4.plan[1].route786={id:'radio',bonus:8};
  // Put both radio sources in reach and let the real objective tick twice.
  const spot=q4Spot,old=ldEventBonus;
  try{
   q4Spot=function(range,...args){return (range===150||range===155)?{x:player.x,y:player.y}:spot(range,...args)};
   q4Enter(1);update(.01);update(.01);update(.01);
  }finally{q4Spot=spot}
  return ldEventBonus-old;
 });
 assert.equal(bonus,8);
 assert.match(await note.textContent(),/Đừng tin tiếng rao.*8 xu nếu thắng/);
 await snap('radio');
 await p.evaluate(win=>{
  if(win){
   q4Enter(Q4.plan.length-1);Q4.spawns=[];Q4.waves=[];enemies=[];
   found=ldContract.c+6;kills=ldContract.k+20;if(boss)boss.dead=true;
   while(archive.length<ldContract.s+5)archive.push({name:'Thử',type:'Thử',desc:''});
   if(!ldReady())throw Error('invalid settlement');
  }
  ldComplete(win);
 },win);
 assert.equal(await note.count(),0);
 assert.equal(await p.evaluate(()=>Q72Life.read().cash),await p.evaluate(()=>LD.coins));
 assert.equal(await p.evaluate(()=>ldTrust('bay')),win?3:2);
 const result=p.locator('.trust790');
 if(win)assert.match(await result.textContent(),/3\/10Mở tin mật · Giảm 15%/);
 else assert.equal(await result.count(),0);
 await snap('trust');assert.deepEqual(errors,[]);
 console.log('PASS',width,height,win?'won':'lost');await p.close();
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{await run(browser,390,844,true);await run(browser,568,320,false)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

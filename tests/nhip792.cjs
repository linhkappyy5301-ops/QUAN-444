'use strict';
// Real mobile contract flow, with accelerated room fixtures for score and route checks.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 p.setDefaultTimeout(8000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url);const tap=s=>p.tap(s);
 await tap('#start');await tap('#skipTraining80');await tap('.mission72');await tap('[data-life=hunt]');
 if(await p.locator('#skip71:visible').count())await tap('#skip71');
 await tap('.first788');await p.waitForSelector('#ready792');
 const target=await p.evaluate(()=>Q4J.assignment(ldContract).key);
 assert.equal(await p.evaluate(()=>Q72Life.read().slot),0);
 for(const [width,height] of [[568,320],[320,568],[844,390],[390,844]]){
  await p.setViewportSize({width,height});await p.waitForTimeout(220);
  const fit=await p.evaluate(()=>{
   const d=$('dialog');
   return d.scrollHeight<=d.clientHeight+2&&d.scrollWidth<=d.clientWidth+2&&
    ['ready792','db0','db1'].every(k=>{const r=$(k).getBoundingClientRect();return r.width>0&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1});
  });
  assert(fit,'brief '+width);
 }
 await tap('#ready792');await p.waitForFunction(()=>mode==='play');
 assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,Q4J.state.style.key,ldGear,!!Q75Team.active]),[1,target,'medkit',false]);
 const verified=await p.evaluate(()=>{
  const check=(v,msg)=>{if(!v)throw Error(msg)};
  const styles=new Set(),routes=new Set();
  const skip=()=>document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  const begin=c=>{ldBrief(c);$('ready792').click();skip();check(mode==='play','play')};
  for(let i=0;i<20;i++){
   menu();LD.completed=3;chosen=0;
   const c={...ldMake('F'),risk68:0,quick60:true,boss:false,zone:i%4,evt:'none',mod:'thuong'};
   begin(c);
   const j=Q4J.state,a=j.style;
   styles.add(a.key);
   check(a.n===0&&!a.won,'reset challenge');
   check(!Q4J.assignment({...c,boss:true})&&!Q4J.assignment({...c,song:0}),'fixed rooms');
   const kill=marked=>{
    // A ground strike should connect regardless of the new bat's flight height.
    const e=q4Enemy('crawler',player.x+26,player.y,0);enemies.push(e);e.marked=marked;hitEnemy(e,99999);
    check(e.dead,'ground strike missed');
   };
   if(a.key==='skill'){
    Q4J.progressStyle('skill',0);Q4J.progressStyle('skill',0);check(a.n===1,'repeated skill');
    Q4J.progressStyle('skill',1);
   }else if(a.key==='dodge'){
    player.inv=0;Q76Beat.begin();player.dash=.1;Q76Beat.contact();player.dash=0;
   }else if(a.key==='mark'){
    kill(0);check(a.n===0,'unmarked');kill(5);kill(5);
   }else{
    kill(0);kill(0);
    if(a.key==='clean'){Q4J.progressStyle('hurt');check(a.n===0,'damage');kill(0);kill(0)}
    kill(0);
   }
   check(a.won,a.key);
   const score=j.score;Q4J.progressStyle('kill',true);Q4J.progressStyle('dodge');check(j.score===score,'paid twice');
   enemies=[];Q4.spawns=[];Q4.waves=[];found=20;archive.length=10;party[active].hp=i%2?20:party[active].maxhp;
   q4Advance();
   const opts=[...document.querySelectorAll('#route786[open] [data-action]')];
   const ids=opts.map(b=>b.dataset.action);
   check(opts.length===2&&ids.some(x=>['hunters','meteor','drain','shadow','radio','rescue'].includes(x)),ids.join(','));
   if(i%2)check(opts.some(b=>b.classList.contains('rest')),'low hp');
   ids.forEach(x=>routes.add(x));
   opts.find(b=>!['meteor','shadow'].includes(b.dataset.action))?.click();
   if(mode==='route786')opts[0].click();
   check(j.style===a&&a.won&&j.score===score,'kept across rooms');
   menu();begin(c);check(j.style.key===a.key&&!j.style.won,'same target on retry');
  }
  return [Array.from(styles),routes.size];
 });
 assert(verified[0].length===5,JSON.stringify(verified));assert.deepEqual(errors,[]);
 console.log('PASS play with current squad, 1 island turn, 20 contracts, grades, 2 routes, retries',verified);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

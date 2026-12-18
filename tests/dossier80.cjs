// Fresh, private Chromium pages. No deployed site or player storage is touched.
'use strict';
const assert=require('node:assert/strict'),path=require('node:path');
const {pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
async function run(browser){
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 const errors=[];
 let reloading=false;
 const reload=async()=>{reloading=true;try{await page.reload()}finally{reloading=false}};
 page.on('pageerror',error=>errors.push(error.message));
 page.on('requestfailed',r=>{
  if(reloading&&r.failure()?.errorText==='net::ERR_ABORTED')return;
  if(/\.(png|webp)(\?|$)/.test(r.url()))errors.push(r.url());
 });
 page.setDefaultTimeout(8000);
 const snap=async id=>{if(process.env.Q444_SHOTS)await page.screenshot({path:path.join(process.env.Q444_SHOTS,'dossier'+id+'.png')})};
 await page.goto(url);
 const starting=await page.evaluate(()=>Q78Album.status());
 assert.deepEqual([starting.count,starting.total,starting.threshold],[0,47,3]);
 const report=await page.evaluate(()=>{
  menu();chosen=0;ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong',dem:null};
  ldAccepted=false;ldDeploy();$('doi75Confirm').click();document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  if(mode!=='play')throw Error(mode);
  Q4.spawns=[];Q4.waves=[];specimens=[];enemies=[];Q4.spec.needC=2;Q4.spec.needS=0;
  player.inv=60;U4.ctxKind='scan';
  const direction=[0,Math.PI/2,Math.PI,-Math.PI/2].map(a=>({x:Math.cos(a),y:Math.sin(a)}))
   .find(v=>visible(player,{x:player.x+v.x*110,y:player.y+v.y*110}));
  const spot=d=>({x:player.x+d*direction.x,y:player.y+d*direction.y});
  const spawn=(id,d=44)=>{
   const {x,y}=spot(d),e=q4Enemy('crawler',x,y,0);
   delete e.sg;delete e.hem62;e.qKind=id;
   enemies.push(e);return e;
  };
  const kill=(e,roll=.01)=>{
   const old=Math.random;try{Math.random=()=>roll;hitEnemy(e,99999,true);hitEnemy(e,99999,true)}finally{Math.random=old}
   enemies=enemies.filter(o=>o!==e);
  };
  const take=()=>{scanCD=0;scan()};
  const progress=()=>[Q78Album.status().count,Q78Album.status().threshold,Q78Album.status().range];
  const always=()=>JSON.stringify([LD.cards,LD.coins,LD.xp,archive,Q444Next.scans(),ldResearch,Q4.spec.needS,LD.upgrades]);
  const before=always();
  kill(spawn('bo'));kill(spawn('gac'));take();
  const two=progress();
  kill(spawn('hoa',108));if(Q78Album.inReach())throw Error('Range unlocked early');
  kill(spawn('meo'));take();
  if(!Q78Album.inReach())throw Error('Range missing');
  const three=progress();
  // A mission sample beyond its own range must not block the expanded blue-bottle range.
  specimens=[{...spot(108),got:false,name:'Dữ liệu',type:'Dữ liệu'}];
  take();if(specimens[0].got||Q78Album.pending())throw Error('Campaign range changed');specimens=[];
  ldTemp.photo=1;if(Q78Album.status().range!==170)throw Error('Photography perk lost');delete ldTemp.photo;
  kill(spawn('bao'));kill(spawn('loc'));take();
  const six=progress();
  if(always()!==before)throw Error('Album mutated mission or card rewards');
  kill(spawn('cot'),.99);if(Q78Album.pending())throw Error('Unmarked target guaranteed');
  const target=spawn('cot');take();if(!(target.marked>0))throw Error('Scan did not mark');
  const live=always();kill(target,.9999);if(!Q78Album.inReach())throw Error('Marked target missing');
  take();if(Q78Album.pending()||always()!==live)throw Error('Ink not isolated');
  const duplicate=spawn('cot');duplicate.marked=3;kill(duplicate,.08);if(Q78Album.pending())throw Error('Guaranteed duplicate');
  const rows=Q78Album.collected();
  if(Q78Album.profile('cot').chance!==.08||Q78Album.profile('mai').chance!==.25)throw Error('Wrong drop odds');

  showArchive(true);
  return {two,three,six,rows:rows.map(m=>[m.id,m.count])};
 });
 assert.deepEqual(report.two,[2,3,82]);
 assert.deepEqual(report.three,[3,6,122]);
 assert.deepEqual(report.six,[6,47,122]);
 assert.equal(report.rows.length,7);assert.ok(report.rows.every(([,amount])=>amount===1));
 await page.tap('.album788 summary');await page.waitForTimeout(300);
 await page.tap('.album788 .index80');
 await page.waitForSelector('#file80[open]');
 await page.tap('[data-done80]');await page.waitForSelector('#file80',{state:'detached'});
 await reload();assert.equal(await page.evaluate(()=>Q78Album.status().count),7);
 await page.click('#start');if(await page.locator('#skipTraining80').count())await page.click('#skipTraining80');if(await page.locator('.skip794').count())await page.click('.skip794');if(await page.locator('#tour788').count())await page.click('[data-tour=skip]');
 await page.tap('.dock72 [data-life=book]');await page.tap('[data-life=tab-album]');
 const issues=[];
 assert.ok(await page.evaluate(()=>Q78Album.profile('mai').weak===Q80Combat.profile('mai').weak&&Q78Album.profile('mai').place.includes('Phá giáp')));

 for(const [width,height] of [[390,844],[568,320],[320,568],[844,390],[1280,720]]){
  await page.setViewportSize({width,height});await page.waitForTimeout(200);
  const grid=await page.evaluate(()=>{
   const el=document.querySelector('#life72 .l72panel');
   return [el.clientHeight,el.scrollHeight,el.clientWidth,el.scrollWidth];
  });
  if(grid[1]>grid[0]+2||grid[3]>grid[2]+2)issues.push({width,height,grid});
  await snap('book'+width);
  await page.tap('#life72 [data-file80=cot]');
  assert.equal(await page.locator('#file80 .print80 small').textContent(),'Đã thu ×1');
  await page.tap('[data-filter80]');
  assert.equal(await page.locator('#file80 output').textContent(),'1 / 40');
  await page.tap('[data-filter80]');
  await page.tap('[data-step80="1"]');
  const measured=await page.evaluate(()=>{
   const root=document.querySelector('#file80'),bad=[],all=new Set();
   const total=Q78Album.status().total;
   for(let j=0;j<total;j++){
    const name=root.querySelector('h2').textContent;all.add(name);
    const notes=root.querySelectorAll('dd');
    if(root.scrollHeight>root.clientHeight+2||root.scrollWidth>root.clientWidth+2||!Array.from(notes).every(n=>n.textContent.trim())||/undefined|Theo dõi/.test(root.innerText))bad.push([name,root.scrollHeight,root.clientHeight]);
    root.querySelector('[data-step80="1"]').click();
   }
   return [bad,all.size];
  });
  if(measured[0].length||measured[1]!==starting.total)issues.push({width,height,measured});
  await page.selectOption('#file80 select','neo81');
  assert.equal(await page.locator('#file80 h2').textContent(),'Mỏ Neo');
  await page.waitForFunction(()=>document.querySelector('#file80 canvas[data-frame788=neo81]')&&Q67Art.frame('neo81')?.width>0);
  await snap('neo'+width);
  await page.selectOption('#file80 select','mai');
  assert.equal(await page.locator('#file80 h2').textContent(),'Mai Sắt');
  await snap(width);
  await page.keyboard.press('Escape');await page.waitForSelector('#file80',{state:'detached'});
  assert.ok(await page.locator('#life72[open] .index80').isVisible());
 }
 assert.deepEqual(errors,[]);assert.deepEqual(issues,[]);
 // Load an existing completed album and scan the new species, keeping
 // live sightings, old quest evidence, summoning and bottles distinct.
 await page.tap('#life72 [data-file80=cot]');
 await page.evaluate(()=>{
  const old=[...document.querySelectorAll('#file80 option')].map(o=>o.value).filter(k=>!Q81Atlas.byId[k]);
  if(old.length!==37)throw Error('Original species lost');
  localStorage.setItem('qt444-album-v1',JSON.stringify(Object.fromEntries(old.map(k=>[k,2]))));
 });
 await reload();
 const expanded=await page.evaluate(()=>{
  if(Q78Album.status().count!==37||Q78Album.status().threshold!==47)throw Error('Legacy save');
  menu();chosen=0;ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong',dem:null};
  ldAccepted=false;ldDeploy();$('doi75Confirm').click();document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  Q4.spawns=[];Q4.waves=[];specimens=[];Q4.spec.needC=2;Q4.spec.needS=0;
  player.inv=60;U4.ctxKind='scan';
  const check=()=>JSON.stringify([LD.cards,LD.coins,LD.xp,archive,Q444Next.scans(),ldResearch]);
  const old=check();
  for(const [i,m] of Q81Atlas.list.entries()){
   const e=q4Enemy(m.id,player.x+18,player.y,0);
   if(e.qKind!==m.id)throw Error('Wrong enemy '+m.id);
   e.lwSpawn=0;enemies=[e];scanCD=0;scan();
   if(!(e.marked>0)||Q78Album.status().count!==37+i||!$('print789')?.innerText.includes(m.name))throw Error('Live scan '+m.id);
   hitEnemy(e,99999,true);
   if(!e.dead||!Q78Album.inReach())throw Error('No drop '+m.id);
   scanCD=0;scan();
   if(Q78Album.profile(m.id).count!==1||Q78Album.pending())throw Error('Bottle '+m.id);
  }
  if(old!==check())throw Error('New species affected other rewards');
  return Q78Album.status().count;
 });
 assert.equal(expanded,47);
 await reload();
 assert.deepEqual(await page.evaluate(()=>[Q78Album.status().count,Q78Album.profile('bo').count,Q78Album.profile('ren81').count]),[47,2,1]);
 assert.deepEqual(errors,[]);
 console.log('PASS 47 species x 5 sizes, touch, keyboard, archive, live scan, rewards, range and marked sample, reload');
 await page.close();
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{await run(browser)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

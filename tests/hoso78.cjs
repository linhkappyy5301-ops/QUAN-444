// Run this in a fresh offline Chromium profile, never against a player's save.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
async function run(browser,width,height){
 const mobile=width<900;
 const page=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(5900);
 const snap=async n=>{if(process.env.Q444_SHOTS)await page.screenshot({path:path.join(process.env.Q444_SHOTS,n+width+'.png')})};
 await page.goto(url);
 await page.evaluate(()=>{
  menu();chosen=0;ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong',dem:null};
  ldAccepted=false;ldDeploy();$('doi75Confirm').click();document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  if(mode!=='play')throw Error(mode);
  Q4.spawns=[];Q4.waves=[];specimens=[];enemies=[];Q4.spec.needC=2;Q4.spec.needS=0;
  player.inv=60;
  window.dropTest=(id,die,odds,x=54)=>{
   const m=q4Enemy('crawler',player.x+x,player.y,0);
   delete m.sg;delete m.qKind;delete m.hem62;
   if(Q4SG.USABLE.some(o=>o.id===id))m.sg=id;
   else if(Q62Hem.byId[id])m.hem62=id;
   else if(Q444Next.variants[id])m.qKind=id;
   else m.type=id;
   enemies.push(m);
   // Exercise real death handlers, keeping the variants independent of the random stage seed.
   // Use a ranged hit so the real wing-height and melee obstruction checks stay enabled.
   const roll=Math.random,shot={vx:1,vy:0};
   try{Math.random=()=>odds;hitEnemy(m,die?99999:1,true,shot);if(die)hitEnemy(m,99999,true,shot)}
   finally{Math.random=roll}
   enemies=enemies.filter(e=>e!==m);
  };
  window.snapshot=()=>JSON.stringify([LD.cards,LD.roster75,archive,Q444Next.scans(),ldResearch,Q4.spec.needS,LD.upgrades,Q4SG.state.seen,[...Q62Hem.seen]]);
  dropTest('bat',false,.01);dropTest('mai',true,.25);
  if(Q78Album.pending())throw Error('drop on nonlethal or missed roll');
  dropTest('bat',true,.249);scanCD=0;
 });
 const before=await page.evaluate(()=>snapshot());
 assert.deepEqual(await page.evaluate(()=>[Q78Album.pending(),Q78Album.inReach(),Q78Album.collected().length]),[true,true,0]);
 await page.waitForTimeout(530);await snap('drop');
 if(mobile)await page.tap('#u4act');else await page.keyboard.press('e');
 await page.waitForTimeout(120);
 assert.deepEqual(await page.evaluate(()=>[Q78Album.pending(),Q78Album.collected()[0]?.id, Q78Album.collected()[0]?.count]),[false,'bat',1]);
 assert.equal(await page.evaluate(()=>snapshot()),before);
 const outcome=await page.evaluate(()=>{
  dropTest('bat',true,.08);if(Q78Album.pending())throw Error('duplicate threshold');
  dropTest('bat',true,.079);dropTest('cua-kim-sat',true,.01);dropTest('hu-tieu',true,.01);dropTest('mai',true,.01);
  scanCD=0;scan();
  const rows=Q78Album.collected();
  if(rows.length!==4||rows.find(r=>r.id==='bat').count!==2)throw Error(JSON.stringify(rows));
  if(Q78Album.pending())throw Error('remaining drop');
  dropTest('spit',true,.01,480);scanCD=0;scan();if(!Q78Album.pending())throw Error('out of range');
  return snapshot();
 });
 assert.equal(outcome,before);
 await page.evaluate(()=>{found=Q4.spec.needC;scanCD=0;U4.expanded=false});
 await page.waitForFunction(()=>Q4.clear);await page.waitForTimeout(1050);
 assert.equal(await page.evaluate(()=>mode),'play');
 if(mobile)await page.tap('#u4act');else await page.keyboard.press('e');
 await page.waitForSelector('#route786[open]');assert.equal(await page.locator('[data-route]').count(),2);
 assert.equal(await page.evaluate(()=>Q78Album.collected().length),5);
 await page.click('[data-route="0"]');await page.waitForTimeout(300);
 assert.deepEqual(await page.evaluate(()=>[Q4.idx,Q78Album.pending()]),[1,false]);
 await page.evaluate(()=>showArchive(true));assert.equal(await page.locator('.album788 article').count(),5);
 await page.reload();await page.click('#start');if(await page.locator('#skipTraining80').count())await page.click('#skipTraining80');if(await page.locator('.skip794').count())await page.click('.skip794');if(await page.locator('#tour788').count())await page.click('[data-tour=skip]');
 await page.click('.dock72 [data-life=book]');await page.click('[data-life=tab-album]');await page.waitForTimeout(600);
 await snap('book');
 assert.equal(await page.locator('.samples788 article').count(),4);
 assert.equal(await page.evaluate(()=>[...document.querySelectorAll('.samples788 img')].every(im=>im.naturalWidth>0)),true);
 await page.click('[data-life=next]');assert.equal(await page.locator('.samples788 article').count(),1);
 assert.equal(await page.evaluate(()=>Q72Life.read().slot),0);
 const isolation=await page.evaluate(()=>{
  Q77Acc.login('albumtest@example.org','Album');const clean=localStorage.getItem('qt444-album-v1');
  Q77Acc.login('khach','Khách');return [clean,JSON.parse(localStorage.getItem('qt444-album-v1')).bat];
 });
 assert.deepEqual(isolation,[null,2]);assert.deepEqual(errors,[]);
 console.log('PASS',width,height,'drop rates, controls, save, duplicate, archive, route, account isolation');
 await page.close();
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const [w,h] of [[390,844],[1280,720],[568,320]])await run(b,w,h)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

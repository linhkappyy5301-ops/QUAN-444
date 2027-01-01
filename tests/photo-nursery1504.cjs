// Actual browser pilot: Dũng's accepted ordinary photos -> native farm inventory.
// Run source or bundled. No synthetic receipts, kills, or saved profile mutation.
'use strict';
const fs=require('fs'),http=require('http'),path=require('path'),assert=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(process.env.Q444_ROOT||path.join(__dirname,'..')),source=process.argv.includes('--source')||process.env.Q444_SOURCE,out=process.env.Q444_SHOTS;
const mime={'.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.resolve(root,'.'+new URL(q.url,'http://localhost').pathname);if(!f.startsWith(root+path.sep))return r.writeHead(403).end();fs.readFile(f,(e,b)=>r.writeHead(e?404:200,{'content-type':mime[path.extname(f)]||'application/octet-stream','cache-control':'no-store'}).end(e?'':b))});
(async()=>{
 await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const tally=[];
 try{
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc':'index')+'.html?reviewQA=1&khach=1';
 for(const mobile of [false,true]){
  const p=await browser.newPage({isMobile:mobile,hasTouch:mobile,viewport:mobile?{width:390,height:699}:{width:1280,height:800},deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&m.text().includes('Săn ảnh'))console.log(m.text())});
  const start=async(trial=true)=>{await p.goto(url+(trial?'&trial=gardenflow1504&gardenflow=1':'&trial=legacyphoto1504'),{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.QReview444&&window.Q14Story&&window.Q77Acc?.account&&window.Q78Album&&window.QBen444,{timeout:60000});await p.evaluate(()=>{Q14Story.skipIntro(true);QCompass991?.skip?.();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});};
  const tap=s=>p.locator(s).click({timeout:12000});
  const pose=()=>p.locator('#photoReview444').evaluate(h=>JSON.parse(h.dataset.pose));
  const wait=async(key,value,timeout=35000)=>p.waitForFunction(([key,value])=>{const d=document.getElementById('photoReview444')?.dataset.pose;return d&&JSON.parse(d)[key]===value},[key,value],{timeout});
  const enter=async()=>{await tap('#jobsTitle444');await tap('#jobTitle444photo');await wait('locked',false)};
  const shot=async name=>{if(out)await p.screenshot({path:path.join(out,(mobile?'mobile':'desktop')+'-'+name+'.png')})};
  const fitReview=async()=>{
   const initial=p.viewportSize();
   for(const [width,height] of [[320,568],[390,699],[844,390],[1280,800]]){
    await p.setViewportSize({width,height});await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const bad=await p.evaluate(()=>{
     const roots=[document];for(let i=0;i<roots.length;i++)for(const e of roots[i].querySelectorAll('*'))if(e.shadowRoot)roots.push(e.shadowRoot);
     const scope=roots.flatMap(r=>Array.from(r.querySelectorAll('#photoFocus1457')))[0];if(!scope)return ['missing photo scope'];
     const visible=e=>e?.checkVisibility({visibilityProperty:true,opacityProperty:true})&&e.getBoundingClientRect().width>0;
     const overflow=[];
     for(const e of scope.querySelectorAll('button,header,#reviewNote1457')){
      if(!visible(e))continue;
      const a=e.getBoundingClientRect(),walk=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;
      while(n=walk.nextNode()){if(!n.textContent.trim()||!visible(n.parentElement)||n.parentElement.closest('svg,[aria-hidden=true]'))continue;const r=document.createRange();r.selectNodeContents(n);
       for(const b of r.getClientRects())if(b.width>0&&b.height>0&&(b.left<a.left-2.1||b.right>a.right+2.1||b.top<a.top-2.1||b.bottom>a.bottom+2.1))overflow.push((e.id||e.tagName)+': '+n.textContent);}
      if(a.left<-2.1||a.right>innerWidth+2.1)overflow.push('outside viewport '+(e.id||e.tagName));
     }
     const back=scope.querySelector('#cityReturn'),r=back?.getBoundingClientRect();if(r&&visible(back)){const hit=back.getRootNode().elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(!hit?.closest('#cityReturn'))overflow.push('return intercepted');}
     return [...new Set(overflow)];
    });
    assert.deepEqual(bad,[],width+'×'+height+' pilot photo labels/controls');
   }
   await p.setViewportSize(initial);
  };
  const samples=()=>p.evaluate(()=>Object.fromEntries(['cua-kim-sat','ma-ao-mua'].map(id=>[id,Q78Album.available(id)])));
  const ledger=()=>p.evaluate(()=>({book:Q98Save.local.getItem('qt444-album-v1'),status:Q78Album.status().count,pets:QReview444.snapshot().pets,muc:QReview444.petProgress('muc-am-ban').ready,w:[LD.coins,LD.crystals,Q72Life.read().slot]}));
  await start();const initial=await ledger();assert.equal(await p.evaluate(()=>Q444Trial),'gardenflow1504');
  await enter();await shot('field');
  const subjects=new Set();let first;
  const rounds=mobile?3:1;
  for(let i=0;i<rounds;i++){
   const a=await pose();const id=a.subject;assert.match(a.route,/^research-/);assert(['cua-kim-sat','ma-ao-mua'].includes(id));subjects.add(id);first||=id;
   await tap('#primary1457');await wait('mode','aim');await wait('grade',true);await shot('aim-'+i);
   await tap('#primary1457');await p.waitForSelector('#give1457:visible');
   // The captured JPEG and matching pose exist, but no sample is awarded until accepting it.
   const record=await p.evaluate(()=>QReview444.snapshot().photo.shots[0]);assert.equal(record.id,id);assert.match(record.img,/^data:image\/jpeg;base64,/);
   const before=await samples();assert.equal(await p.locator('#give1457').textContent(),before[id]===0?'In mẫu ươm':'Hoàn tất kèo');
   if(mobile&&i===0){await tap('#cityReturn');await p.waitForSelector('#jobsDesk444');await tap('#jobTitle444photo');await p.waitForSelector('#give1457:visible');assert.deepEqual(await samples(),before)}
   await tap('#give1457');await p.waitForFunction(()=>QReview444.snapshot().photo.focusNursery1504.status==='done');
   assert.equal(await p.locator('#give1457').isVisible(),false);
   const now=await samples();assert.equal(now[id],1);assert.equal(now[Object.keys(now).find(x=>x!==id)],before[Object.keys(now).find(x=>x!==id)]);
   assert.match(await p.locator('#reviewNote1457').innerText(),before[id]===0?/Dùng tại Vườn ươm/:/Không cấp lại/);
   assert.deepEqual(await ledger(),initial,'ordinary research photo must not alter combat history, wallet or pets');
   const data=await p.evaluate(()=>QReview444.snapshot().photo);assert.equal(Object.keys(data.receipts).length,subjects.size);assert.equal(data.livingEvidence,undefined);
   await shot('accepted-'+i);
   if(mobile)await fitReview();
   if(i<rounds-1){await tap('#again1457');await wait('locked',false)}
  }
  if(mobile)assert.equal(subjects.size,2);
  await tap('#cityReturn');await p.waitForSelector('#jobsDesk444');
  // Reload proves the trial identity remains and the real receipt survived local saving.
  await start();assert.equal((await samples())[first],1);assert.equal(await p.evaluate(()=>Q444Trial),'gardenflow1504');
  await tap('#gardenTitle444');await p.waitForSelector('.beds444[data-estate=painted1452]',{timeout:40000});
  await p.evaluate(()=>document.querySelector('.stationB[data-site="21"]').click());
  await p.waitForFunction(()=>document.querySelector('.gardentools [data-ben=do]')?.textContent==='Chọn dị thể',{timeout:40000});
  await tap('.gardentools [data-ben=do]');await p.waitForSelector('#farmSpecies444[open]');
  const label=await p.evaluate(id=>Q78Album.profile(id).name,first);
  const card=p.locator('#farmSpecies444 .farmChoice444').filter({hasText:label});await card.waitFor({state:'visible'});assert.equal(await card.count(),1);assert.equal(await card.isEnabled(),true);await shot('picker');
  await card.click();await p.waitForFunction(id=>LD.ben444?.garden?.ranch?.[0]?.egg?.species===id,first);
  assert.equal((await samples())[first],0);assert.equal(await p.evaluate(id=>LD.specimenSpent[id],first),1);await shot('tube');
  await start();assert.equal((await samples())[first],0);assert.equal(await p.evaluate(id=>LD.ben444.garden.ranch[0].egg.species===id,first),true);
  assert.deepEqual(await ledger(),initial);
  const repeatCapture=await p.evaluate(id=>{const w={specimenSpent:{...LD.specimenSpent}};return Q78Album.farmDebit(w,id,1)},first);assert.equal(repeatCapture,false);
  // Same browser, different isolated storage and normal photo module: no new species or credit.
  await start(false);await enter();assert.equal((await pose()).subject==='cua-kim-sat'||(await pose()).subject==='ma-ao-mua',false);assert.deepEqual(await samples(),{'cua-kim-sat':0,'ma-ao-mua':0});
  assert.deepEqual(errors,[]);await p.close();tally.push(mobile?'mobile 2 species + repeat':'desktop 1 species');console.log(tally.at(-1),'PASS');
 }
 }finally{await browser.close();srv.close()}
 console.log('PASS nursery1504 · accepted photo → persisted sample → real picker → incubation; repeat, reload, profile isolation');
})().catch(e=>{console.error(e);process.exitCode=1});

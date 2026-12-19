// Playwright: 7.8.4 "Dãy phòng của đội" on the public build.
// HQ rooms for all six heroes, locked doors, grouped buttons, crystal training,
// damage actually applied in combat, persistence per account, no "Trả ký ức" button.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=new URL(process.argv[2]||pathToFileURL(path.resolve(__dirname,'../index.html')));
url.searchParams.set('khach','1');
const IDS=['hqMissions','streetHubBtn','hqBag','hqCards','hqFriends','hqSkin','hqHome'];
async function test(b,width,height){
 const touch=width<900;
 const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(8000);
 const press=s=>touch?p.locator(s).tap():p.locator(s).click();
 try{
  await p.goto(url.href,{timeout:90000});await p.evaluate(()=>document.fonts.ready);
  await press('#start');await press('[data-tour=skip]');await press('.dock92 [data-life=hq]');await p.waitForSelector('#hqSkin');
  const hq=await p.evaluate(ids=>({
   title:document.querySelector('#dialog h2').textContent,
   rooms:[0,1,2,3,4,5].map(i=>!!document.getElementById('talk57-'+i)),
   locked:[3,4,5].map(i=>document.getElementById('talk57-'+i).classList.contains('locked78')),
   doorText:document.querySelector('#talk57-3 .door78 small')?.textContent||'',
   give:!!document.getElementById('a5give'),
   inDock:ids.map(id=>!!document.querySelector('#hqDock78 #'+id)),
   main:[...document.querySelectorAll('#hqDock78 > .main78')].map(b=>b.id)
  }),IDS);
  assert.equal(hq.title,'DÃY PHÒNG CỦA ĐỘI');
  assert.deepEqual(hq.rooms,[true,true,true,true,true,true]);
  assert.deepEqual(hq.locked,[true,true,true],'fresh profile: recruits locked');
  assert.match(hq.doorText,/thắng/);
  assert.equal(hq.give,false,'Trả ký ức button removed');
  assert.deepEqual(hq.inDock,IDS.map(()=>true));assert.deepEqual(hq.main,['hqMissions','streetHubBtn']);
  for(const id of IDS)assert(await p.locator('#'+id).isVisible(),id+' visible');
  // Locked door: text in the speech box, training disabled.
  if(await p.locator('#hallNext78').isVisible())await p.locator('#hallNext78').tap();
  await press('#talk57-4');
  assert.match(await p.locator('#room57 .comm57 p').textContent(),/Cửa còn khóa/);
  assert.equal(await p.locator('#train78btn').isDisabled(),true);
  // Duy trains once with crystals.
  assert.equal(await p.locator('#hqUpgrade').isDisabled(),true);
  await p.evaluate(()=>{LD.crystals=22;LD.coins=132;ldSave()});
  if(await p.locator('#hallPrev78').isVisible())await p.locator('#hallPrev78').tap();
  await press('#talk57-0');
  assert.equal(await p.locator('#train78btn').isDisabled(),false);
  assert(await p.locator('#train78 #hqUpgrade').isEnabled());
  if(touch)await press('#hqUpgrade');
  else{
   await p.keyboard.press('3');
   assert.deepEqual(await p.evaluate(()=>[document.activeElement.id,LD.coins]),['hqUpgrade',132]);
   await p.keyboard.press('Enter')
  }
  assert.deepEqual(await p.evaluate(()=>[mode,LD.coins,LD.crystals,LD.upgrades[0]]),['hq',82,20,1]);
  assert(await p.locator('#hqUpgrade').isDisabled());
  await press('#train78btn');
  await press('#tree992 [data-tier="0"][data-side="1"]');
  assert.equal(await p.evaluate(()=>LD.crystals),20);
  await press('#treeLearn992');
  await press('#treeExit992');
  assert.deepEqual(await p.evaluate(()=>[LD.crystals,Q78Phong.level(0),JSON.parse(Q98Save.local.getItem('qt444-phong-v1')).lv[0],
   JSON.parse(Q98Save.local.getItem('qt444-living-v1')).crystals]),[16,1,1,16]);
  // Combat: the same hit deals exactly +5% per level for the training hero only.
  const dmg=await p.evaluate(()=>{
   menu();QHard991.set(false);chosen=0;globalThis.Q69Film=null;
   const c={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
   ldBrief(c);Q75.launchReady(c);if(mode==='perk')$('a5pick0')?.click();
   // Pin random crits/procs so only the training multiplier differs between hits.
   // juice444 keeps its own Math.random: a negative perk crit removes its 10% crits.
   const hit=own=>{const rnd=Math.random,crit=Q4K.crit;Math.random=()=>.999;Q4K.crit=-1;try{const foe=q4Enemy('crawler',player.x+35,player.y,1);Object.assign(foe,{hp:5000,max:5000,lwSpawn:0,dead:false,marked:0});enemies=[foe];
    hitEnemy(foe,100,own);return 5000-foe.hp}finally{Math.random=rnd;Q4K.crit=crit}};
   const out=[mode,active,hit(true),hit(false)];
   Q98Save.local.setItem('qt444-phong-v1',JSON.stringify({v:1,lv:[0,0,0,0,0,0]}));Q78Phong.reload();out.push(hit(true));
   Q98Save.local.setItem('qt444-phong-v1',JSON.stringify({v:1,lv:[5,0,0,0,0,0]}));Q78Phong.reload();out.push(hit(true));
   Q98Save.local.setItem('qt444-phong-v1',JSON.stringify({v:1,lv:[1,0,0,0,0,0]}));Q78Phong.reload();
   return out
  });
  assert.equal(dmg[0],'play');assert.equal(dmg[1],0);
  assert(Math.abs(dmg[2]/dmg[4]-1.05)<1e-6,'level 1 = +5% '+dmg);
  assert(Math.abs(dmg[5]/dmg[4]-1.25)<1e-6,'level 5 = +25% '+dmg);
  assert.equal(dmg[3],100,'support / non-own damage untouched');
  // Persistence through reload and per-account isolation (taikhoan77 swaps qt444-* keys).
  await p.reload({timeout:90000});
  assert.deepEqual(await p.evaluate(()=>[Q78Phong.level(0),LD.upgrades[0]]),[1,1]);
  await p.evaluate(()=>{const s=Q72Life.read();s.rep=10;s.cash=0;
   Q98Save.local.setItem('qt444-life-v1',JSON.stringify(s));
   Q72Life.open(true);document.querySelector('#life72 [data-life=hq]').click();
   LD.coins=600;LD.crystals=80;ldSave()});
  await p.waitForSelector('#train78 #hqUpgrade');
  const max=await p.evaluate(()=>{
   for(let n=0;n<7;n++)$('hqUpgrade').click();
   $('train78btn').click();
   for(let n=1;n<5;n++){
    document.querySelector('#tree992 [data-tier="'+n+'"][data-side="1"]').click();
    $('treeLearn992').click();
   }
   $('treeExit992').click();
   return [Q78Phong.level(0),LD.upgrades[0],LD.coins,LD.crystals,$('hqUpgrade').disabled,$('train78btn').disabled]
  });
  assert.deepEqual(max,[5,5,50,22,true,false]);
  assert.deepEqual(await p.evaluate(()=>{
   Q77Acc.login('phong78@test.vn','Phong Test');const other=Q98Save.local.getItem('qt444-phong-v1');
   Q77Acc.login('khach','Khách');return [other,JSON.parse(Q98Save.local.getItem('qt444-phong-v1')).lv[0]]
  }),[null,5]);
  assert.deepEqual(errors,[]);
  console.log('PASS',width,height,'6 rooms, locked doors, grouped buttons, training +5%/level in combat, reload, accounts');
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{for(const size of [[960,540],[568,320],[390,844]])await test(b,...size)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

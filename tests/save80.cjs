// Single-profile campaign receipts. Real guest flow. Only the last combat room
// is fast-forwarded, after exercising defeat and reloading a running hunt.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const url=new URL(process.env.Q444_URL||require('node:url').pathToFileURL(path.resolve(__dirname,'../choi/index.html')));
url.searchParams.set('khach','1');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,ignoreHTTPSErrors:!!process.env.Q444_URL});
 const tap=s=>p.tap(s),errors=[];
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
 p.setDefaultTimeout(process.env.Q444_URL?45000:8000);
 const read=()=>p.evaluate(()=>{
  const s=Q72Life.read();
  return {xu:LD.coins,gem:LD.crystals,research:LD.research,won:LD.completed,xp:LD.xp,
   clues:s.clues,slot:s.slot,running:s.run,lost:!!s.journal.at(-1)?.lost};
 });
 const reload=async()=>{await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('#start')};
 const accept=async()=>{
  const before=await read();
  await tap('#start');await tap('#life72 [data-life="mission"]');
  // The hunt may occupy any of the three slots on the mixed job board.
  const hunt=p.locator('button[data-kind87="hunt"]').first();
  await hunt.waitFor();await p.waitForSelector('#skip71',{state:'detached'});
  assert.equal(await p.locator('button[data-kind87]').count(),3);
  await hunt.tap();assert.deepEqual(await read(),before);
  await tap('#ready792');
  await p.evaluate(()=>document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click());
  await p.waitForFunction(()=>mode==='play');
  const s=await read();assert(s.running&&s.slot===before.slot+1);
  assert(await p.evaluate(()=>{
   player.inv=60;
   const [lead,...ai]=Q80.squad();
   return lead.controlled&&lead.stats===party[active]&&lead.hero===active&&ai.every(a=>!a.controlled)&&
    Q80.contributor(player,5,()=>true)===lead&&!Q80.contributor(player,5,()=>true,false,[{...lead,controlled:false}])&&
    !Q80.contributor(player,5,()=>false);
  }));
 };
 try{
  await p.goto(url.href,{waitUntil:'domcontentloaded'});await p.waitForSelector('#start');
  const start=await read();await accept();
  await reload();
  const left=await read();assert.deepEqual(left,{...start,slot:1,running:false,lost:true});
  await reload();assert.deepEqual(await read(),left);
  await accept();
  await p.evaluate(()=>{player.inv=0;shield=0;party[active].hp=1;hurt(99999)});
  await p.waitForSelector('#a5retry');
  const dead=await read();assert.deepEqual(dead,{...left,slot:2});
  await p.evaluate(()=>{ldComplete(true);ldComplete(false)});assert.deepEqual(await read(),dead);
  await reload();assert.deepEqual(await read(),dead);
  await accept();
  await p.evaluate(()=>{
   q4Enter(Q4.plan.length-1);enemies=[];Q4.spawns=[];Q4.waves=[];
   found=ldContract.c+4;kills=ldContract.k+20;if(boss)boss.dead=true;
   while(archive.length<ldContract.s+6)archive.push({name:'Mẫu thử',type:'Máu',desc:''});
   if(!ldReady())throw Error('unmet goal '+q4Need());ldComplete(true);
  });
  await p.waitForSelector('.summary75');
  const win=await read();assert(!win.running&&!win.lost&&win.won===1&&win.xu>dead.xu&&win.clues===1&&win.slot===3);
  assert(win.xp>dead.xp&&win.gem>dead.gem&&win.research>=6);
  assert.match(await p.locator('.report80').innerText(),/1\/4 manh mối/);
  await p.evaluate(()=>{ldComplete(true);ldComplete(false)});assert.deepEqual(await read(),win);
  await reload();assert.deepEqual(await read(),win);
  await p.evaluate(()=>ldInventory());await p.waitForSelector('#buy-lens');
  assert.match(await p.locator('#buy-lens').innerText(),/MIỄN PHÍ/);
  await tap('#buy-lens');await reload();assert.deepEqual(await read(),win);
  assert.equal(await p.evaluate(()=>LD.equipment.filter(i=>i==='lens').length),1);
  assert.deepEqual(errors,[]);console.log('PASS leave, repeated reload, death, re-entry, win once, clue, gear and action ownership',win);
 }catch(e){
  console.error(await read(),await p.evaluate(()=>[mode,document.querySelector('#dialog')?.innerText?.slice(0,170)]));throw e;
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

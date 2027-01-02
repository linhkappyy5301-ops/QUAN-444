// Thiên Mệnh: real guest entry + committed native casts. A disposable
// fixture unlocks the approved skin, holds one enemy nearby and never awards a win.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR||'/tmp/sun-battle',baseline=process.env.BASELINE==='1';
const entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((req,res)=>{let u=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(u.endsWith('/'))u+='index.html';const f=path.resolve(root,'.'+u);if(!f.startsWith(root+path.sep))return res.writeHead(404).end();fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)})});
const id='thien-menh-anh-hung';
async function open(b,width,height,reduce='no-preference'){
 const ctx=await b.newContext({viewport:{width,height},hasTouch:width<500,isMobile:width<500,reducedMotion:reduce,serviceWorkers:'block'}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+srv.address().port+'/11/'+entry+'?khach=1&fresh=1',{waitUntil:'domcontentloaded',timeout:90000});
 await p.waitForFunction(()=>window.Q19Press&&window.Q16Skins&&window.Q993Sun&&window.Q82&&window.Q75&&window.Q18Book&&window.Q77Acc?.account,null,{timeout:70000});
 await p.evaluate(async id=>{
  QCompass991.skip();Q14Story.skipIntro();
  Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  LD.roster75.joined=[0,1,2];LD.completed=40;Q82.state.second.fill(true);
  Q82.state.tailor85[id]=Q82.outfit(id).need;
  await Promise.all([Q19Press.ready,Q19Press.patchReady,(window.Q39Tai?.goi?.(),Q16Skins.ready),window.QSunLegend?.ready,document.fonts.ready]);
  menu();if(!Q444Skins.set(id))throw Error('skin unlock fixture unsuccessful');
  ldSave();
 },id);
 assert.deepEqual(await p.evaluate(()=>[Q16Skins.current(0),Q18Book.id(0),Q18Book.id(0,0),Q18Book.id(0,1)]),Array(4).fill(id));
 return {ctx,p,errors};
}
async function launch(p){
 await p.evaluate(()=>{
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  const c={...ldMake('A',0),evt:'none',boss:false,cat:'Săn dị thể',zone:0,k:6,c:3,s:1};chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c);
 });
 for(let j=0;j<60&&!await p.evaluate(()=>mode==='play');j++){
  await p.keyboard.press('Enter');
  await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))if(d.id!=='pauseDialog')d.close()});
  await p.waitForTimeout(180);
 }
 await p.waitForFunction(()=>mode==='play',null,{timeout:20000});
 await p.evaluate(()=>{
  // The combat system itself creates and hits this enemy. Only the QA
  // fixture positions it in range and keeps the encounter from ending.
  const pt=freeNear(player.x+55,player.y);
  const e=q4Enemy('crawler',pt.x,pt.y,0);enemies=[e];Q4.spawns=[];Q4.waves=[];
  window.sunTestEnemy=e; e.hp=e.max=e.maxhp=100000; e.stun=1000;e.frozen=1000;e.lwSpawn=false;e.hide=false;
  e.x=pt.x;e.y=pt.y;e.z=0;e.qKind=null;
  for(const x of enemies)if(x!==e){x.stun=1000;x.frozen=1000}
  player.inv=1000;party[0].energy=100;charge=100;combatHits=4;active=0;atkCD=0;
 });
}
async function act(p,kind){
 const row=await p.evaluate(kind=>{
  const e=sunTestEnemy; const a=party[0],start=e.hp,energy=a.energy,cool=[...Q444Next.state.cool];a.energy=100;atkCD=0;
  Q444Next.state.cool.fill(0);
  // Same actions used by keyboard/touch; no new combat implementation.
  let ok;
  if(kind==='evolve'){charge=100;combatHits=4;overload();ok=over>0}
  else if(kind==='attack'){attack();ok=atkCD>0||!!Q444LivingWorld.state.pending||player.attack>0}
  else ok=Q444Next.useSkill(kind==='U'?0:1);
  return {kind,ok,start,energyBefore:100,energyAfter:a.energy,over:over>0,cool:[...Q444Next.state.cool],skin:Q16Skins.current(0),target:[Math.round(e.x-player.x),Math.round(e.y-player.y)],atkCD};
 },kind);
 assert.ok(row.ok,JSON.stringify(row));await p.waitForTimeout(kind==='evolve'?380:kind==='attack'?90:kind==='U'?250:350);
 await p.screenshot({path:path.join(out,'battle-'+p.viewportSize().width+'-'+kind+'.png')});
 await p.waitForTimeout(kind==='evolve'?900:kind==='attack'?300:1000);
 Object.assign(row,await p.evaluate(start=>({damage:Math.round(start-sunTestEnemy.hp),energyAfterContact:party[0].energy,mode,overRemain:over}),row.start));
 return row;
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox','--mute-audio','--disable-dev-shm-usage']});try{
 const res=[];
 for(const [w,h] of [[1280,720],[390,844]]){
 const {ctx,p,errors}=await open(b,w,h);
 await launch(p);
 const stateBefore=await p.evaluate(()=>({coins:LD.coins,samples:LD.crystals,history:LD.history.length,complete:LD.completed}));
 const rows=[];for(const k of ['evolve','attack','U','I'])rows.push(await act(p,k));
 for(const k of rows.slice(1))assert.ok(k.damage>0,JSON.stringify(k));
 const stateAfter=await p.evaluate(()=>({coins:LD.coins,samples:LD.crystals,history:LD.history.length,complete:LD.completed}));
 assert.deepEqual(stateBefore,stateAfter,'fixture must not award or overwrite progress');
 assert.deepEqual(errors,[]);
 const ready=await p.evaluate(()=>window.QSunLegend?.isReady?.()??false);
 if(!baseline)assert.equal(ready,true,'approved rig is not ready');
 res.push({w,h,ready,actions:rows,errors});await ctx.close();console.log('PASS',w,h,JSON.stringify(rows));
 }
 fs.writeFileSync(path.join(out,'battle-report.json'),JSON.stringify(res,null,2));
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

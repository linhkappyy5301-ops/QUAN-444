// node tests/epic139.cjs · In a fresh browser profile, exercise the deployed
// bundles, both disposable sparring rooms, and independent campaign receipts.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{
 const f=path.resolve(root,'.'+new URL(q.url,'http://localhost').pathname);
 if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)});
});
(async()=>{
 await new Promise(d=>srv.listen(0,'127.0.0.1',d));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const base='http://127.0.0.1:'+srv.address().port+'/index.html';
  await p.goto(base+'?khach&thu=epic');
  assert.equal(await p.locator('#trial139,#epic139').count(),0);
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();ldHQ()});
  await p.waitForSelector('#practice140');
  if(await p.locator('#chi30 [data-c30=off]').isVisible()){
   await p.locator('#chi30 [data-c30=off]').click({timeout:4000});
  }
  for(const [i,form,alt] of [[8,'uni','an'],[9,'slime','spirit']]){
   await p.evaluate(i=>Q78Phong.select(i),i);
   await p.locator('#practice140').click();
   await p.locator('[data-free140]').click();
   const iframe=await p.waitForSelector('#practice18[data-ready] iframe'),f=await iframe.contentFrame();
   await f.waitForFunction(key=>window.QEpicFight?.state?.form===key,form);
   assert.deepEqual(await f.evaluate(()=>[active,Q444Next.skillSpec(1).locked,Q25Volatile]),[i,false,true]);
   await f.locator('#epicUlt').click();
   await f.waitForFunction(()=>Q59Tap.chain.damage>0&&QEpicFight.state.progress===1);
   await f.evaluate(()=>overload());
   await f.waitForFunction(key=>QEpicFight.state.form===key,alt);
   await f.waitForFunction(()=>!QEpicFight.state.lock);
   assert.ok(await f.evaluate(()=>Q444Next.useSkill(0)));
   await f.locator('#tap59exit').click();
   await p.waitForSelector('#practice140');
   assert.deepEqual(await p.evaluate(()=>[Q75.unlocked(8),Q75.unlocked(9)]),[false,false]);
  }
  await p.goto(base);
  await p.evaluate(runChecks);
  await p.reload();
  assert.deepEqual(await p.evaluate(()=>[Q75.unlocked(8),Q75.unlocked(9),chars[7].name]),[true,true,'BRINGHEAVENTOYOU']);
  assert.deepEqual(errors,[]);
  console.log('13.9 · đấu thử, đổi dạng, nhận đội và lưu tiến độ đều đạt');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>srv.close());
function runChecks(){
const require=(ok,msg)=>{if(!ok)throw Error(msg)}
const scores=()=>[LD.roster75.takes139,LD.roster75.stars139]
const checkRecruit=(a,b)=>{
 require(scores().join()==[a,b].join(),'missing counters '+scores()+' vs '+[a,b]);
 require(Q75.unlocked(8)===(a>=3)&&Q75.unlocked(9)===(b>=3),'eligibility '+LD.roster75.joined)
 return {scores:scores(),joined:LD.roster75.joined,count:Q75.count,deck:[Q75.progress(8),Q75.progress(9)]}
}
const recruitHunt=(opts={})=>{
 const {hero=0,rank='D',scanHit=true,use=0,evolve=true,won=true,extras={},accept=true}=opts
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 QCompass991?.skip();Q14Story?.skipIntro();
 mode='brief';chosen=hero;ldAccepted=true;ldRewarded=false;ldGear='medkit';ldTemp={};ldEventBonus=ldSecret=ldResearch=0;
 ldContract={...ldMake(rank,0),rank,evt:'none',boss:false,...extras}
 reset(0)
 require(Q75.trial?.lead===hero,'trial failed '+JSON.stringify(Q75.trial))
 mode='play'
 buildings=[];ldLocations=[];Q444Next.state.people=[];specimens=[];boss=null
 const foe=q4Enemy('mai',player.x+44,player.y,0)
 Object.assign(foe,{max:9999,hp:9999,z:0,stun:0,dead:false,hide:false,lwSpawn:false})
 enemies=scanHit?[foe]:[];scanCD=0;scan()
 if(scanHit)require(foe.marked>0,'scan did not mark fixture '+scanCD+' '+mode+' '+document.getElementById('notice').textContent)
 enemies=[foe]; Q444Next.state.cool=[0,0]
 if(use!=null){
  if(use===1)Q82.state.second[hero]=true
  if(!accept)party[hero].energy=0
  const ok=Q444Next.useSkill(use)
  require(ok===accept,'cast failed '+[use,hero,ok,accept,mode,document.getElementById('notice').textContent])
 }
 if(evolve){
  party[hero].energy=100;over=0;charge=100;combatHits=4;overload()
  require(Q75.trial.evolved,'evolution failed '+[over,hero,mode])
 }
 // Skip movement and the remaining encounters. Enter the normal reward flow.
 Q4.spawns=[];Q4.waves=[];foe.dead=true;found=ldContract.c||0;kills=ldContract.k||0;archive=Array.from({length:ldContract.s||0},()=>({name:'Dấu thử'}))
 Q4.idx=Q4.plan.length-1;Q4.spec.needC=Q4.spec.needS=0;Q4.spec.boss=false
 if(Q80Director?.state?.task)Q80Director.state.task.done=true
 if(extras.arena999)QArena999.state.down=[0,1,2]
 require(ldReady(),'not ready '+JSON.stringify(ldObjective(ldContract,true)))
 const before=LD.completed
 ldComplete(won)
 require(ldRewarded===true&&LD.completed===before+Number(won),'settle failed '+[ldRewarded,before,LD.completed,mode])
 const score=scores().join()
 ldComplete(won)
 require(scores().join()===score,'double claim')
 const saved=JSON.parse(Q98Save.local.getItem('qt444-living-v1')).roster75
 require([saved.takes139,saved.stars139].join()===score,'save mismatch')
 return [opts,scores(),LD.roster75.joined,mode]
}
 checkRecruit(0,0);
 recruitHunt({rank:'E'});recruitHunt({won:false});
 for(const extras of [{practice:true},{arena999:true},{gate22:true}])recruitHunt({extras});
 recruitHunt({scanHit:false,evolve:false});recruitHunt({use:null,evolve:false});
 recruitHunt({evolve:false,accept:false});checkRecruit(0,0);
 recruitHunt({use:1,evolve:false});checkRecruit(1,0);
 recruitHunt({rank:'C',use:null,scanHit:false});checkRecruit(1,1);
 recruitHunt({rank:'D',hero:2});checkRecruit(2,2);
 recruitHunt({rank:'B'});checkRecruit(3,3);
}

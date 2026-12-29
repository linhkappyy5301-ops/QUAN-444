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
// node tests/nhip1393.cjs · real game bundles in a fresh mobile profile.
// Run each sequence synchronously in the live trial frame. Only control elapsed
// time. The game owns input routing, energy, delayed events, paint and audio.
function inputs(){
 const state=()=>QEpicFight.state;
 const check=(ok,label)=>{
  if(!ok)throw Error(label+' '+JSON.stringify({action:state()?.action,lock:state()?.lock,
   pending:QEpicFight.pending,energy:party[active].energy,cool:Q444Next.state.cool}));
 };
 const prior=Object.getOwnPropertyDescriptor(performance,'now');
 let elapsed=performance.now();
 const tick=n=>{for(let i=0;i<n;++i){elapsed+=1000/60;update(1/60)}};
 const reset=()=>{Q59Tap.regroup();tick(4)};
 const tap=key=>{
  for(const type of ['keydown','keyup'])canvas.dispatchEvent(new KeyboardEvent(type,
   {key,code:'Key'+key.toUpperCase(),bubbles:true,cancelable:true}));
 };
 const touch=(btn,type)=>btn.dispatchEvent(new PointerEvent(type,
  {pointerId:51,bubbles:true,button:0,pointerType:'touch',isPrimary:true,cancelable:true}));
 const queue=()=>{
  reset();tap('u');tick(6);tap('i');
  check(QEpicFight.pending==='i'&&document.querySelector('#q4skill1.pending1393'),'I should queue');
 };
 const canceled=why=>{
  tick(12);
  check(!QEpicFight.pending&&!document.querySelector('.pending1393')&&Q444Next.state.cool[1]===0,why);
 };
 try{
  Object.defineProperty(performance,'now',{configurable:true,value:()=>elapsed});
  reset();
  check(active===8&&Q25Volatile&&Q59Tap.fullCosts&&Q18Practice.liveCost&&charge===0,'full-cost practice');
  queue();tick(10);
  check(!QEpicFight.pending&&state().action==='i'&&party[active].energy<=70&&Q444Next.state.cool[1]>4,'U then I');
  reset();tap('u');tick(2);tap('i');canceled('too early');
  queue();tap('k');canceled('dodge priority');
  queue();party[active].energy=0;canceled('energy spent');
  queue();elapsed+=200;canceled('stale wall clock');
  queue();mode='pause';try{tick(1)}finally{mode='play'}canceled('pause');
  reset();tap('u');tick(6);
  const btn=document.getElementById('q4skill1');
  touch(btn,'pointerdown');check(QEpicFight.pending==='i','touch queue');
  touch(btn,'pointercancel');canceled('touch cancel');
  reset();
  const ult=document.getElementById('epicUlt');
  touch(ult,'pointerdown');touch(ult,'pointerup');
  ult.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}));tick(2);
  check(state().ultCD>11.8&&state().ultCD<=12&&party[active].energy>=68&&party[active].energy<75,'single L debit');
  queue();tick(22);draw(gameTime);
  check(Q1393.compact&&Q1393.groups>0&&Q1393.groups<=2,'grouped hits');
  return Q1393.groups;
 }finally{
  if(prior)Object.defineProperty(performance,'now',prior);
  else delete performance.now;
 }
}
function origins(){
 const old=Q59Sound.play,hits=[];
 const tap=key=>{
  for(const type of ['keydown','keyup'])canvas.dispatchEvent(new KeyboardEvent(type,{key,bubbles:true,cancelable:true}));
 };
 const tick=n=>{for(let i=0;i<n;i++)update(1/60)};
 Q59Tap.regroup();tick(4);
 if(active!==9||!Q25Volatile||Q59Tap.fullCosts||Q18Practice.liveCost)throw Error('default trial should be free');
 for(const key of ['individualHits','noForecast','softCombat']){
  if(!document.body.classList.contains('ui57-'+key))throw Error('lost preference '+key);
 }
 if(Q1393.compact)throw Error('individual hits ignored');
 Q59Sound.play=function(event,id,opt){
  if(event==='hit')hits.push([id,QEpicFight.state.form,opt?.form,window.Q1393Origin]);
  return old.apply(this,arguments);
 };
 try{
  tap('u');tick(12);tap('q');tick(90);draw(gameTime);
  if(!hits.length||hits.some(([id,live,audio,origin])=>id!==9||live!=='spirit'||audio!=='slime'||origin!=='slime'))
   throw Error('delayed cast attributed to wrong form '+JSON.stringify(hits));
  if(window.Q1393Origin!=null||Q1393.groups)throw Error('origin or damage groups leaked');
  return hits.length;
 }finally{Q59Sound.play=old}
}
async function main(){
 await new Promise(d=>srv.listen(0,'127.0.0.1',d));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const base='http://127.0.0.1:'+srv.address().port+'/index.html?khach&thu=epic';
  async function trial(id,test){
   await p.evaluate(i=>Q78Phong.select(i),id);
   await p.locator('#practice140').click();
   await p.locator(id===8?'[data-cost140]':'[data-free140]').click();
   const iframe=await p.waitForSelector('#practice18[data-ready] iframe'),f=await iframe.contentFrame();
   await f.waitForFunction(i=>window.QEpicFight?.state?.id===i,id);
   const count=await f.evaluate(test);
   await f.locator('#tap59exit').click();
   await p.waitForSelector('#practice140');
   assert.deepEqual(await p.evaluate(()=>[Q75.unlocked(8),Q75.unlocked(9)]),[false,false]);
   return count;
  }
  await p.goto(base);
  assert.equal(await p.locator('#trial139,#epic139').count(),0);
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();ldHQ()});
  await p.waitForSelector('#practice140');
  if(await p.locator('#chi30 [data-c30=off]').isVisible()){
   await p.locator('#chi30 [data-c30=off]').click({timeout:4000});
  }
  const groups=await trial(8,inputs);
  await p.goto(base);
  await p.locator('#prefs57').click();
  for(const key of ['individualHits','noForecast','softCombat']){
   await p.locator('#settings57 .prefTabs142 [data-pref142="'+(key==='softCombat'?'sound':'battle')+'"]').click();
   const option=p.locator('#toggle-'+key);
   assert.equal(await option.isChecked(),false);
   await option.check();
  }
  await p.locator('#done57').click();
  await p.goto(base);
  assert.equal(await p.locator('#trial139,#epic139').count(),0);
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();ldHQ()});
  await p.waitForSelector('#practice140');
  if(await p.locator('#chi30 [data-c30=off]').isVisible()){
   await p.locator('#chi30 [data-c30=off]').click({timeout:4000});
  }
  const hits=await trial(9,origins);
  assert.deepEqual(errors,[]);
  console.log('13.9.3 · Các lệnh nối chiêu và hủy lệnh đều đạt · '+groups+' nhóm · '+hits+' đòn trễ đúng dạng');
 }finally{await b.close()}
}
module.exports={inputs,origins};
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>srv.close());

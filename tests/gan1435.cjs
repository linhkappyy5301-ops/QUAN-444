// Local guest profile, actual boss creation and loss receipt. No production save.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)});
});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+srv.address().port+'/goc.html?khach=1',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.QUI143&&window.Q30Coach&&window.Q75);
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro();
   LD.completed=35;LD.xp=18000;ldSave();
   window.offer1435={...ldMake('S'),boss:true,evt:'none',risk68:0,mod:'thuong',loss68:0};
  });
  async function loss(left,change={},test=''){
   const frame=await p.evaluate(({left,change,test})=>{
    for(const d of document.querySelectorAll('dialog[open]'))d.close();
    ldContract={...offer1435,...change};ldAccepted=true;ldRewarded=false;chosen=0;reset(0);mode='play';
    q4Enter(Q4.plan.length-1);
    if(test==='multi')Q4.plan[0].boss=true;
    if(test==='practice')Q4.spec.practice=true;
    if(test==='foreign')boss={...boss};
    if(test==='arena')boss.ar=true;
    if(test==='dem')boss.dem=1;
    if(test==='unknown')boss.qKind='different';
    if(boss)boss.hp=boss.max*left/100;
    if(test!=='escape')party[active].hp=0;
    const cash=LD.coins;ldComplete(false);
    return {cash,after:LD.coins};
   },{left,change,test});
   await p.locator('#dialog .receipt143').waitFor({timeout:4500});
   const data=await p.locator('.gan1435 span').allTextContents();
   assert.equal(await p.evaluate(()=>LD.coins),frame.after,'receipt must leave settled wallet untouched');
   if(!change.loss68)assert.equal(frame.cash,frame.after);
   return data;
  }
  const labels=(left,best)=>['Trùm còn '+left+'% máu','Tốt nhất phiên '+best+'%'];
  assert.deepEqual(await loss(8),labels(8,8));
  for(const [width,height] of [[320,568],[667,375]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(400);
   await p.locator('dialog[open]').evaluateAll(ds=>ds.forEach(e=>e.close()));
   for(const selector of ['.gan1435','.lesson143','.level143','#a5retry','#db0']){
    const ok=await p.locator(selector).evaluate(e=>{
     const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
     return r.top>=0&&r.bottom<=innerHeight+1&&r.left>=0&&r.right<=innerWidth+1&&e.contains(hit)&&e.scrollWidth<=e.clientWidth+1;
    });
    assert(ok,width+' '+selector+' hidden, covered or overflowing');
   }
   await p.locator('.report143 summary').click();
   assert(await p.locator('.gan1435').isHidden());
   await p.locator('#a5retry').click({trial:true,timeout:2000});
   await p.locator('.report143 summary').click();
   assert(await p.locator('.gan1435').isVisible());
   console.log('PASS',width,height,'loss receipt, details and retry');
  }
  assert.deepEqual(await loss(35),labels(35,8));
  assert.deepEqual(await loss(4),labels(4,4));
  assert.deepEqual(await loss(32,{risk68:2,loss68:12,injury68:10}),labels(32,32));
  assert.deepEqual(await loss(27,{id:'other'}),labels(27,27));
  assert.deepEqual(await loss(36,{boss997:'nhan'}),labels(36,36));
  assert.deepEqual(await loss(.2),labels('<1','<1'));
  assert.deepEqual(await loss(99.9),labels('>99','<1'));
  for(const left of [0,100])assert.deepEqual(await loss(left),[]);
  for(const t of ['escape','multi','practice','foreign','arena','dem','unknown'])assert.deepEqual(await loss(12,{},t),[],t);
  assert.deepEqual(await loss(15),labels(15,'<1'));
  await p.locator('dialog[open]').evaluateAll(ds=>ds.forEach(e=>e.close()));
  await p.locator('#a5retry').click({timeout:3000});
  assert(await p.locator('#rank992[open]').isVisible(),'S retry still verifies captain eligibility');
  assert.deepEqual(await loss(22,{rank:'A',ri:5,boss997:'ret'}),labels(22,22));
  await p.locator('dialog[open]').evaluateAll(ds=>ds.forEach(e=>e.close()));
  await p.locator('#a5retry').click({timeout:3000});
  assert(await p.evaluate(()=>ldContract.id===offer1435.id&&!ldRewarded&&Q75Team.active));
  assert.deepEqual(errors,[]);
  console.log('PASS best by contract, risk and boss, sub-percent HP and exclusions');
 }finally{await browser?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

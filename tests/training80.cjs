// Real inputs through the district simulator; no synthetic attack or mission success.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../choi');
const url=process.env.Q444_URL||'https://game.test/index.html?khach';
async function check(browser,touch){
 const kind=touch?'touch':'desktop',errors=[];
 const p=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:720},hasTouch:touch,isMobile:touch,ignoreHTTPSErrors:!!process.env.Q444_URL});
 p.setDefaultTimeout(process.env.Q444_URL?45000:12000);
 p.on('pageerror',e=>errors.push(e.message));
 if(!process.env.Q444_URL)await p.route('**/*',route=>{
  const u=new URL(route.request().url()),file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
  if(u.origin!=='https://game.test'||!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
  return route.fulfill({path:file});
 });
 const press=s=>touch?p.tap(s):p.click(s);
 const snap=async n=>{if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'training-'+kind+'-'+n+'.png')})};
 const step=async name=>{
  await p.waitForSelector('#training80[data-step="'+name+'"]');
  assert.equal(await p.locator('#tour788,dialog[open],#gamebar:visible,#tap59bar:visible,#u4top:visible').count(),0);
  assert.equal(await p.evaluate(()=>Q80Training.active&&Q59Tap.active&&!ldAccepted),true);
  const id=name==='move'&&touch?'u4stick':name==='skill'?'q4skill0':name==='attack'&&touch?'u4attack':null;
  assert(await p.evaluate(id=>{
   const screen=el=>{const r=el.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&r.width>0&&r.height>0};
   if(!screen($('training80'))||!screen($('skipTraining80')))return false;
   if(!id)return true;
   const el=$(id),r=el.getBoundingClientRect(),focus=id==='u4stick'?el.querySelector('.u4ring'):el;
   return screen(el)&&r.top>$('training80').getBoundingClientRect().bottom&&getComputedStyle(focus).outlineStyle==='solid'&&
    (id==='u4stick'||document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===el);
  },id),kind+' '+name+' fits and only the requested control is highlighted');
 };
 const profile=()=>p.evaluate(()=>[Q72Life.read().slot,LD.crystals,LD.completed,LD.training80,LD.coins,LD.discovered.length]);
 const restart=async()=>{await p.reload({waitUntil:'domcontentloaded'});await press('#start')};
 const replay=async()=>{await press('#how');await press('#hd78again');await step('move')};
 const move=async()=>{
  if(touch){
   const c=await p.context().newCDPSession(p);
   const r=await p.locator('#u4stick').boundingBox();
   const finger={id:1,x:r.x+r.width/2,y:r.y+r.height/2};
   const send=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
   await send('touchStart',finger);await send('touchMove',{...finger,x:finger.x+54});
   await step('attack');await send('touchEnd');await c.detach();
  }else{
   await p.keyboard.down('d');await step('attack');await p.keyboard.up('d');
  }
  assert(await p.evaluate(()=>dist(player,{x:480,y:453})>70&&U4.stick.id===null&&!keys.attack&&enemies.length===1));
 };
 const attack=async()=>{
  if(touch)await press('#u4attack');else await p.keyboard.press('j');
  await step('skill');
  assert(await p.evaluate(()=>enemies[0].hp<enemies[0].max&&Q59Tap.chain.hits===1));
 };
 const cast=async()=>{
  if(touch)await press('#q4skill0');else await p.keyboard.press('u');
  await step('reward');
  assert(await p.evaluate(()=>!enemies.length&&Q444Next.state.cool[0]>0));
 };
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});
  const first=await profile();
  await press('#start');await step('move');
  for(const k of ['j','u','i','q','b','3','c','?'])await p.keyboard.press(k);
  await step('move');await snap('move');
  if(touch){
   await press('#skipTraining80');await p.waitForSelector('.transmission72.nextTraining80');
   assert.deepEqual(await profile(),[0,first[1],0,'skipped',first[4],0]);
   await restart();await press('.skip794');await press('.exitIsland72');await replay();
   await p.setViewportSize({width:568,height:320});await step('move');await snap('landscape');
  }
  await move();await snap('attack');
  assert.equal(await p.evaluate(()=>Q444Next.useSkill(0)),false,'a skill before the basic hit is rejected');
  if(!touch){await restart();await step('attack')}
  await attack();await snap('skill');
  if(!touch){await restart();await step('skill')}
  else {await p.setViewportSize({width:320,height:568});await step('skill');await snap('portrait')}
  await p.keyboard.press('i');await step('skill');
  await cast();await snap('reward');
  const end=[0,first[1]+2,0,'done',first[4],0];
  assert.deepEqual(await profile(),end);
  assert.match(await p.locator('#training80').innerText(),/2 TINH THỂ/);
  if(touch)await press('#skipTraining80');else await p.keyboard.press('Enter');
  await p.waitForSelector('.nextTraining80');await p.waitForTimeout(390);await snap('next');
  assert.match(await p.locator('.transmission72').innerText(),touch?/giao cơm/i:/săn dị thể/i);
  assert(await p.evaluate(()=>!Q59Tap.active&&!Q80Training.active&&mode==='menu'));
  await press('.goals72');await press('[data-life=replay]');await press('.skip794');
  await p.waitForSelector('.help788');
  assert.equal(await p.locator('#tour788').count(),0);
  await restart();if(touch)await press('.skip794');await press('.exitIsland72');
  assert.deepEqual(await profile(),end);
  await replay();await move();await attack();await cast();
  assert.deepEqual(await profile(),end);
  assert.doesNotMatch(await p.locator('#training80').innerText(),/\+2/);
  await p.keyboard.press('Escape');await press('.exitIsland72');await replay();await press('#skipTraining80');
  assert.deepEqual(await profile(),end);
  await p.evaluate(()=>{delete LD.training80;LD.completed=3;LD.roster75.joined=[0,2];LD.roster75.main=2;ldSave()});
  await restart();if(touch)await press('.skip794');await press('.exitIsland72');
  await replay();await move();await attack();await cast();await p.keyboard.press('Escape');
  assert.deepEqual(await p.evaluate(()=>[chosen,LD.roster75.main,LD.completed,LD.crystals,Q72Life.read().slot]),[2,2,3,first[1]+4,0]);
  await press('.exitIsland72');await press('#story60');await press('#tap59start');
  assert(await p.evaluate(()=>!Q80Training.active&&Q59Tap.active&&enemies.length===3));
  await press('#tap59exit');
  assert.deepEqual(errors,[]);console.log('PASS',kind,'lesson, real hit + rush, save, skip, repeat, returning team, no turn');
 }catch(e){await snap('failed');console.error(kind,errors,await profile());throw e}
 finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{await check(b,true);await check(b,false)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

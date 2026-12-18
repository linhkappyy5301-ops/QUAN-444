// Run from the repository with Playwright and Chromium installed:
// node tests/choi74.cjs
// Optional environment variables: CHROMIUM_PATH, Q444_SHOTS.
'use strict';
const {chromium}=require('playwright');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../choi'),shots=process.env.Q444_SHOTS;
const origin='https://game.test';
async function check(browser,width,height,reduce=false){
 const touch=width<980;
 const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:touch,hasTouch:touch,
  serviceWorkers:'block',offline:true,reducedMotion:reduce?'reduce':'no-preference'});
 const errors=[];
 try{
  await ctx.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.origin!==origin)return route.abort();
   const file=path.resolve(root,'.'+decodeURIComponent(url.pathname));
   if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){
    errors.push(url.pathname);return route.fulfill({status:404,body:'Missing'});
   }
   return route.fulfill({path:file});
  });
  const p=await ctx.newPage();
  p.setDefaultTimeout(10000);
  p.on('pageerror',e=>errors.push(e.message));
  const hit=el=>touch?el.tap():el.click();
  async function snap(key){
   if(shots)await p.screenshot({path:path.join(shots,key+width+(reduce?'r':'')+'.png')});
  }
  await p.goto(origin+'/index.html?khach');await p.evaluate(()=>document.fonts.ready);
  await p.waitForSelector('#titleScreen.ticket74');
  if(!reduce){
   await p.waitForSelector('.flight74',{state:'attached'});
   await p.evaluate(()=>{const a=document.querySelector('.flight74').getAnimations()[0];a.pause();a.currentTime=2390});
  }else assert.equal(await p.locator('.flight74').count(),0);
  const buttons=await p.locator('#nav57 button:visible').evaluateAll(nodes=>nodes.map(n=>{
   const r=n.getBoundingClientRect();
   return r.top>=0&&r.bottom<=innerHeight+1&&r.left>=0&&r.right<=innerWidth+1&&n.scrollWidth<=n.clientWidth+2;
  }));
  assert.equal(buttons.length,7);assert(buttons.every(Boolean),JSON.stringify(buttons));
  await snap('menu');
  const read=()=>p.evaluate(()=>Q72Life.read()),start=await read();
  if(touch)await hit(p.locator('#start'));else await p.keyboard.press('Enter');
  await hit(p.locator('#skipTraining80'));
  assert.equal(await p.locator('.scene794,#tour788').count(),0);
  await p.waitForSelector('.clues72');await snap('life');
  await hit(p.locator('.clues72'));await p.waitForSelector('.wave74');
  await p.waitForTimeout(680);await snap('trace');
  assert.equal((await read()).slot,start.slot);
  if(reduce)assert.equal(await p.locator('.wave74').evaluate(el=>el.getAnimations({subtree:true}).length),0);
  await hit(p.locator('.pier72.echo72'));
  await p.waitForSelector('.heard74');await snap('hint');
  assert.equal((await read()).slot,start.slot);
  // A new decision intentionally ignores touches for 230 ms after a panel change.
  await p.waitForTimeout(260);
  await hit(p.locator('.l72answer.heard74'));
  await p.waitForFunction(slot=>Q72Life.read().slot===slot+1,start.slot);
  assert.equal((await read()).clues,1);
  await p.reload();await p.waitForSelector('#titleScreen.ticket74');
  assert.equal((await read()).slot,start.slot+1);
  assert.match(await p.locator('#start small').textContent(),/Tối thứ Hai/);
  await hit(p.locator('#nav57 button').filter({hasText:'CHỌN ĐỘI'}).first());
  assert.deepEqual(await p.evaluate(()=>LD.roster75.joined),[0]);
  await hit(p.locator('#pick3'));
  assert(await p.locator('#enterHero').isDisabled());
  assert(await p.locator('#tap59start').isDisabled());
  await hit(p.locator('#pick0'));
  await hit(p.locator('#bench75'));await p.waitForSelector('#doi75[open]');
  await hit(p.locator('#doi75 [data-hero="4"]'));await snap('locked');
  await hit(p.locator('#doi75Cancel'));
  assert.equal(await p.evaluate(()=>chosen),0);
  // Keep the original all-hero FX check on a fully recruited profile.
  await p.evaluate(()=>{
   localStorage.setItem('qt444-living-v1',JSON.stringify({...LD,completed:9,
    roster75:{v:1,joined:[0,1,2,3,4,5],main:0,bench:[5,3]}}));
  });
  await p.reload();await p.waitForSelector('#titleScreen.ticket74');
  await hit(p.locator('#story60'));
  await hit(p.locator('#tap59start'));await p.waitForFunction(()=>Q59Tap.active);
  await hit(p.locator('#tap59hero3'));
  await p.evaluate(()=>{Q59Tap.regroup();for(const e of enemies)e.stun=9});
  if(touch)await hit(p.locator('#q4skill0'));else await p.keyboard.press('u');
  await p.waitForFunction(()=>Q72Duo.hidden());await p.waitForTimeout(320);
  await snap('cloak');
  if(touch)await hit(p.locator('#u4attack'));else await p.keyboard.press('j');
  await p.waitForFunction(()=>!Q72Duo.hidden());
  const state=await p.evaluate(()=>{
   const ok=[];
   for(let i=0;i<chars.length;i++){
    Q59Tap.swap(i);Q59Tap.regroup();overload();
    const before=Q59FX.evolution(i);
    draw(gameTime);
    Q59Tap.regroup();
    ok.push(!!before&&before.i===i&&Q59FX.evolution(i)===null);
   }
   return ok;
  });
  assert.deepEqual(state,Array(6).fill(true));assert.deepEqual(errors,[]);
  console.log('PASS',width,height,reduce?'reduced':'motion','menu, signal, one turn, reload, stealth, all six resets');
 }finally{await ctx.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true});
 try{for(const dims of [[390,844],[844,390],[1280,720],[320,568,true]])await check(browser,...dims)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

// Playwright · check the real controls at touch coordinates, including a held joystick.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs'),root=path.resolve(__dirname,'../choi');
const url=process.env.Q444_URL||'https://game.test/index.html?khach';
async function check(browser,touch){
 const p=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:720},hasTouch:touch,isMobile:touch,ignoreHTTPSErrors:!!process.env.Q444_URL});
 p.setDefaultTimeout(process.env.Q444_URL?45000:9000);
 const errors=[],press=s=>touch?p.tap(s):p.click(s);
 const snap=async n=>{if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'hand-'+n+'.png')})};
 p.on('pageerror',e=>errors.push(e.message));
 if(!process.env.Q444_URL)await p.route('**/*',route=>{
  const u=new URL(route.request().url()),file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
  if(u.origin!=='https://game.test'||!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
  return route.fulfill({path:file});
 });
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await press('#start');await press('.skip794');await press('[data-tour=skip]');
 await press('.goals72');await press('[data-life=seek]');await p.waitForSelector('.heard74');
 await press('footer [data-life=home]');
 if(touch){
  // Use a guest with two unlocked supports and confirm switching lead is still optional.
  await p.evaluate(()=>{LD.roster75.joined=[0,1,2];LD.roster75.bench=[1,2]});
  await press('.mission72');await press('[data-life=lineup]');await press('[data-life=lead-2]');
  await press('[data-life=launch]');await p.waitForSelector('.first788');
  assert.equal(await p.evaluate(()=>chosen),2);await press('#ldSwap');
 }
 await press('.mission72');await press('[data-life=hunt]');await p.waitForSelector('.first788');
 assert.deepEqual(await p.evaluate(()=>[chosen,Q72Life.read().slot]),[0,0]);
 if(await p.locator('#skip71:visible').count())await press('#skip71');
 await press('.first788');await press('#ready792');await p.waitForFunction(()=>mode==='play');
 assert.equal(await p.evaluate(()=>Q72Life.read().slot),1);
 await p.evaluate(()=>{
  player.inv=500;Q4.waves=[];Q4.spawns=[];enemies=[];
  charge=100;combatHits=4;U4.combat=true;U4.combatT=100;
  const e=q4Enemy('bat',player.x+36,player.y,0);e.hp=9999;e.stun=100;enemies.push(e);
 });
 await p.waitForTimeout(2200);
 if(touch){
  for(const [width,height,side=0,bottom=0] of [[320,568],[355,629],[390,844,0,34],[412,915],[568,320],[667,375],[844,390,47,21],[932,430,54,21],[768,1024],[1024,768],[390,844]]){
   await p.setViewportSize({width,height});
   await p.evaluate(([side,bottom])=>{
    for(const [edge,value] of Object.entries({left:side,right:side,bottom}))
     document.body.style.setProperty('--hh-safe-'+edge,value+'px');
    window.dispatchEvent(new Event('resize'));
   },[side,bottom]);
   await p.waitForTimeout(225);
   const result=await p.evaluate(()=>{
    const rect=id=>document.getElementById(id).getBoundingClientRect();
    const keys=[...document.querySelectorAll('#u4cluster button,#q4skills button')].filter(b=>b.offsetWidth);
    const failures=[],overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
    for(const b of keys){
     const r=rect(b.id);
     if(r.width<48||r.height<48||r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight)failures.push('bounds '+b.id);
     for(const n of keys)if(b!==n&&overlap(r,rect(n.id)))failures.push(b.id+' vs '+n.id);
     const x=r.x+r.width/2,y=r.y+r.height/2;
     for(const [dx,dy] of [[0,0],[15,0],[0,15],[-15,0],[0,-15]]){
      const hit=document.elementFromPoint(x+dx,y+dy);
      if(hit?.closest('button')!==b)failures.push(b.id+' hit '+hit?.id);
     }
    }
    if(document.querySelector('#signal61:not([hidden])')&&overlap(rect('beat792'),rect('signal61')))failures.push('covered objective');
    const a=rect('u4attack');
    const reach=['q4skill0','q4skill1','u4dash'].map(id=>{const b=rect(id);return Math.round(Math.hypot(a.x+a.width/2-b.x-b.width/2,a.y+a.height/2-b.y-b.height/2))});
    return [failures,keys.length,reach];
   });
   await snap(width+'x'+height+'-'+bottom);
   assert.deepEqual(result[0],[],width+' '+JSON.stringify(result));assert.equal(result[1],11);
   assert(Math.max(...result[2])<=86);console.log('touch',width,height,result[2]);
  }
  const c=await p.context().newCDPSession(p);
  const point=async(id,n)=>p.locator('#'+id).evaluate((b,id)=>{const r=b.getBoundingClientRect();return {id,x:r.x+r.width/2,y:r.y+r.height/2}},n);
  const send=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
  const stick=await point('u4stick',1),claw=await point('q4skill1',2);
  await send('touchStart',stick);await send('touchStart',stick,claw);
  assert(await p.evaluate(()=>U4.stick.id!==null&&Q444Next.state.cool[1]>0));
  await send('touchEnd');await p.tap('#q4skill0');
 }else{
  await p.keyboard.press('i');await p.keyboard.press('u');
 }
 await snap(touch?'cool':'keyboard');
 assert(await p.evaluate(()=>Q444Next.state.cool.every(v=>v>0)));
 if(touch){
  await p.evaluate(()=>{Q444Next.state.cool.fill(0);party[active].energy=0});
  await p.waitForSelector('#q4skill0[data-verb=low]');await snap('low');
 }
 assert.deepEqual(errors,[]);await p.close();
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{await check(b,true);await check(b,false);console.log('PASS touch, multitouch, saved crew, one shift, keyboard')}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

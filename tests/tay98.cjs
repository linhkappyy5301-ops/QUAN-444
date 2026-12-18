// CHROMIUM_PATH=/path/to/chromium node tests/tay98.cjs
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?khach';
async function check(browser,touch){
 const errors=[],viewport=touch?{width:390,height:844}:{width:1366,height:768};
 const p=await browser.newPage({viewport,isMobile:touch,hasTouch:touch,offline:true,reducedMotion:touch?'reduce':'no-preference'});
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
 await p.addInitScript(()=>{
  const next=window.requestAnimationFrame;
  window.requestAnimationFrame=fn=>fn.name==='loop'?0:next.call(window,fn);
 });
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});
  assert.equal(await p.locator('#u4attack').isVisible(),false);
  await p.evaluate(()=>{
   menu();chosen=0;
   ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
   ldAccepted=false;ldDeploy();document.querySelector('#doi75Confirm')?.click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   Q4.fade=0;Q4.spawns=[];Q4.waves=[];enemies=[];boss=null;heals=[];projectiles=[];
   ldEvent=ldRival=null;ldAIAt=Infinity;ldTemp={};
   window.tick98=n=>{while(n-->0)update(1/60);updateHUD()};
   tick98(6);
  });
  const hit=sel=>touch?p.tap(sel):p.click(sel);
  const sizes=touch?[[320,568],[844,390],[390,844]]:[[1366,768],[1024,640],[800,530],[715,465],[1366,768]];
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});await p.waitForTimeout(160);
   const info=await p.evaluate(()=>{
    const rect=id=>$(id).getBoundingClientRect();
    const records=[],failures=[];
    for(const id of ['u4attack','u4dash','u4jump']){
     const r=rect(id);
     records.push(id+' '+[r.x,r.y,r.width,r.height].map(Math.round));
     if(r.left<0||r.top<0||r.bottom>innerHeight||r.right>innerWidth||Math.min(r.width,r.height)<(U4.touch?48:38))failures.push('bounds '+id);
     for(const other of ['u4attack','u4dash','u4jump','q4skill0','q4skill1','scan','overload','q4dossierBtn']){
      if(other===id)continue;
      const b=rect(other);
      if(b.width&&r.right>b.left&&r.left<b.right&&r.bottom>b.top&&r.top<b.bottom)failures.push(id+' overlaps '+other+' '+[b.x,b.y,b.width,b.height]);
     }
     if(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')?.id!==id)failures.push('hit '+id);
    }
    return {records,failures};
   });
   console.log(width,info.records);assert.deepEqual(info.failures,[]);
  }
  // The lesson must retain its dedicated layout. One control is shown on
  // touch; desktop keeps the keyboard-only prompt from training80.
  await p.evaluate(()=>document.body.dataset.training80='move');
  assert.equal(await p.locator('#u4cluster button:visible').count(),0);
  await p.evaluate(()=>document.body.dataset.training80='attack');
  assert.equal(await p.locator('#u4cluster button:visible').count(),touch?1:0);
  await p.evaluate(()=>delete document.body.dataset.training80);
  if(!touch)assert(await p.evaluate(()=>{
   const hero=party[active];hero.energy=1;Q59Verbs.refresh();
   const b=$('q4skill0'),rect=b.getBoundingClientRect(),label=b.querySelector('small').getBoundingClientRect();
   hero.energy=100;Q59Verbs.refresh();
   return label.left>=rect.left&&label.right<=rect.right&&label.height>0;
  }));
  await p.keyboard.down('j');assert(await p.locator('#u4attack.keyed98').count());
  await p.keyboard.up('j');assert.equal(await p.locator('#u4attack.keyed98').count(),0);
  // A held mouse and a cancelled touch both travel through the existing
  // capture handler. Neither may leave the attack button armed.
  const attack=await p.locator('#u4attack').boundingBox();
  const point={x:attack.x+attack.width/2,y:attack.y+attack.height/2};
  const cdp=touch?await p.context().newCDPSession(p):null;
  if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
  else{await p.mouse.move(point.x,point.y);await p.mouse.down()}
  assert(await p.evaluate(()=>keys.attack&&$('u4attack').classList.contains('pressed')));
  if(touch)await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
  else{await p.mouse.move(10,190);await p.mouse.up()}
  assert(await p.evaluate(()=>!keys.attack&&!$('u4attack').classList.contains('pressed')));
  await p.evaluate(()=>{clearKeys();Q444LivingWorld.cancelAttack();party[active].energy=100;dashCD=0});
  await hit('#u4dash');
  assert.deepEqual(await p.evaluate(()=>{
   updateHUD();return [dashCD,party[active].energy,$('u4dash').dataset.recovery];
  }),[.8,82,'wait']);
  await hit('#u4dash');
  assert.equal(await p.evaluate(()=>party[active].energy),82);
  await p.evaluate(()=>tick98(55));
  assert.equal(await p.locator('#u4dash').getAttribute('data-recovery'),'ready');
  for(const used of [1,2,2]){
   await hit('#u4jump');
   assert.deepEqual(await p.evaluate(()=>{updateHUD();return [player.jumps,$('u4jump').dataset.used]}),[used,String(used)]);
  }
  const states=await p.evaluate(()=>{
   tick98(90);
   const c=party[active],d=$('u4dash'),hp=$(U4.touch?'u4hp':'hp').parentElement;
   c.hp=10;c.energy=7;player.inv=player.dash=0;updateHUD();
   const out=[d.dataset.recovery,hp.classList.contains('critical98'),$('u4jump').dataset.used];
   const sample=()=>{updateHUD();out.push(d.classList.contains('alarm98'))};
   const {x,y}=player;
   Q76Danger.disc(x,y,80,'red',.8,25);sample();
   Q76Danger.disc(x-30,y,80,'red',.8,25);sample();
   gameTime+=.15;sample();
   Q98Grip.ray(x-30,y,50,0,.5,.9);sample();
   Q98Grip.ray(x-30,y,50,0,1,.9);sample();
   c.hp=c.maxhp;c.energy=100;gameTime+=.15;sample();
   out.push(d.dataset.recovery,hp.classList.contains('critical98'));
   if(U4.touch)out.push(hp.getAnimations({subtree:true}).filter(a=>a.animationName==='trail98').length);
   return out;
  });
  assert.deepEqual(states,['low',true,'0',false,true,false,false,true,false,'ready',false,...(touch?[0]:[])]);
  await p.evaluate(()=>menu());
  assert.equal(await p.locator('#u4attack').isVisible(),false);
  assert.deepEqual(errors,[]);console.log(touch?'Touch OK':'PC OK');
 }finally{await p.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--allow-file-access-from-files','--disable-dev-shm-usage']});
 try{for(const t of [false,true])await check(browser,t)}finally{await browser.close()}
})();

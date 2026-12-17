// Playwright checks for the public /choi/ build, local or already deployed.
// All profile and battle fixtures run inside a fresh temporary browser context.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=new URL(process.argv[2]||pathToFileURL(path.resolve(__dirname,'../choi/index.html')));
url.searchParams.set('khach','1');
async function test(b,width,height){
 const touch=width<1000;
 const p=await b.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
 p.on('response',res=>{if(res.status()>=400&&/hem77|quai77/.test(res.url()))errors.push(res.url())});
 const press=s=>touch?p.locator(s).tap():p.locator(s).click();
 const snap=async id=>{if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,id+width+'.png')})};
 await p.addInitScript(()=>{
  const next=window.requestAnimationFrame;
  window.requestAnimationFrame=fn=>fn.name==='loop'?0:next.call(window,fn);
 });
 try{
  await p.goto(url.href,{timeout:90000});await p.evaluate(()=>document.fonts.ready);
  await press('#open77');await snap('case');
  await press('#h77 .acts77 [data-a=talk]');await press('#h77 .acts77 [data-a=hint]');await press('#h77 .acts77 [data-a=solve]');
  await press('#h77 .acts77 [data-a=bad]');await press('#h77 .acts77 [data-a=solve]');await press('#h77 .acts77 [data-a=ok]');
  await press('#h77 [data-a=gift2]');await snap('reward');
  await press('#h77 [data-a=play]');assert.equal(await p.evaluate(()=>mode),'board');
  await p.reload({timeout:90000});
  assert.deepEqual(await p.evaluate(()=>[LD.hem78.done,LD.hem78.next]),[[0],2]);
  const result=await p.evaluate(async()=>{
   const act=a=>document.querySelector('#h77 [data-a="'+a+'"]').click();
   const check=(v,msg)=>{if(!v)throw Error(msg)};
   const start=LD.coins,imgs=new Set();
   $('open77').click();
   for(let i=1;i<=15;i++){
    for(const im of document.querySelectorAll('#h77 img')){await im.decode();imgs.add(im.src)}
    act('talk');act('hint');act('solve');act('bad');act('solve');act('ok');
    check(document.querySelector('#h77 strong'),'receipt '+i);
    if(i<15)act('next');
   }
   act('all');act('shift');
   const seen=new Set();
   for(let k=0;k<15;k++){
    const id=document.querySelector('#h77 .receipt78 img').src.split('/').at(-1).slice(1,-5);
    seen.add(id);act('pick'+id)
   }
   check(seen.size===15&&LD.hem78.best===15,'night shift repeats');
   act('shift');
   const id=document.querySelector('#h77 .receipt78 img').src.split('/').at(-1).slice(1,-5);
   [...document.querySelectorAll('#h77 .suspects78 button')].find(b=>b.dataset.a!=='pick'+id).click();
   check(document.querySelector('#h77 [data-a=shift]')&&LD.hem78.best===15,'night shift retry');
   act('all');const first=document.querySelector('#h77 .grid77 button');first.click();
   act('solve');act('ok');act('close');
   return [imgs.size,new Set(LD.hem78.done).size,LD.coins-start]
  });
  assert.deepEqual(result,[50,15,134]);
  assert.deepEqual(await p.evaluate(()=>{
   const deploy=()=>{
    menu();chosen=0;ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
    ldAccepted=false;ldDeploy();$('doi75Confirm').click();
    document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click()
   };
   deploy();const me=party[active];me.energy=50;dashCD=0;dash();
   const out=[mode,Q78Hem.active,LD.hem78.next,me.energy];dash();out.push(me.energy);return out
  }),['play',2,null,38,38]);
  const state=await p.evaluate(()=>{
   enemies=[];boss=null;Q4.spawns=[];Q4.waves=[];projectiles=[];Q4.clear=true;Q4.fade=0;
   player.x=EXIT.x-180;player.y=EXIT.y-35;ixCam=player.x;iyCam=player.y;
   update(1/60);draw(gameTime);return [mode,$('visit77').hidden,Q4.plan.length]
  });
  assert.equal(state[0],'play');assert.equal(state[1],false);
  await snap('field');if(touch)await press('#visit77');else await p.keyboard.press('y');
  assert.equal(await p.evaluate(()=>mode),'case77');
  await press('#h77 .acts77 [data-a=solve]');await press('#h77 .acts77 [data-a=ok]');await press('#h77 [data-a=gift1]');
  await press('#h77 .actions78 [data-a=close]');
  assert.deepEqual(await p.evaluate(()=>[mode,$('visit77').hidden,Q78Hem.active,LD.hem78.next]),state[2]>1?['play',true,1,null]:['play',true,2,1]);
  const perks=await p.evaluate(()=>{
   const out=[],act=a=>document.querySelector('#h77 [data-a="'+a+'"]').click();
   for(const n of [0,1]){
    menu();$('open77').click();act('solve');act('ok');act('gift'+n);act('close');
    ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
    ldAccepted=false;chosen=0;ldDeploy();$('doi75Confirm').click();document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
    const c=party[active];c.hp=60;
    const foe=q4Enemy('crawler',player.x+35,player.y,1);
    Object.assign(foe,{hp:600,max:600,lwSpawn:0,dead:false,frozen:0});enemies=[foe];
    hitEnemy(foe,1,false);
    if(n===0){hitEnemy(foe,1000,true);hitEnemy(foe,1000,true);out.push(c.hp)}
    else{
     for(let i=0;i<3;i++)hitEnemy(foe,1,true);
     out.push(foe.frozen);hitEnemy(foe,1,true);out.push(foe.frozen)
    }
    ldComplete(false);out.push(Q78Hem.active);
   }
   return out
  });
  assert.deepEqual(perks,[64,null,0,1,null]);assert.deepEqual(errors,[]);
  console.log('PASS',width,height,'50 sprites, 15 cases, wrong answers, 5 one-time milestones, board, reload, field, buffs, defeat')
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const size of [[844,390],[390,844],[1280,720],[320,568],[568,320]])await test(b,...size)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

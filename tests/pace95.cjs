// Run with CHROMIUM_PATH=/path/to/chromium. Pass a prior index.html to measure a reference build.
'use strict';
const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const reference=process.argv[2];
const url=pathToFileURL(reference?path.resolve(reference):path.join(__dirname,'../choi/index.html')).href+'?khach';
async function check(browser,touch){
 const viewport=touch?{width:390,height:844}:{width:1280,height:720};
 const p=await browser.newPage({viewport,hasTouch:touch,isMobile:touch});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  const next=window.requestAnimationFrame;
  window.requestAnimationFrame=f=>f.name==='loop'?0:next.call(window,f);
 });
 await p.goto(url);
 // The HQ's free-roam map schedules its own frames, independently of update().
 const street=await p.evaluate(()=>{
  menu();ldHQ();
  const saved=window.requestAnimationFrame,hub=Q444StreetHub;
  let frame,t=100;
  window.requestAnimationFrame=f=>{frame=f;return 0};
  try{$('streetHubBtn').click()}finally{window.requestAnimationFrame=saved}
  if(!hub.active||frame?.name!=='frame')throw Error('open street');
  const tick=n=>{for(let i=0;i<n;i++)frame(t+=50)};
  const measure=()=>{
   tick(8);const x=hub.position.x;tick(2);
   return Math.round((hub.position.x-x)*10);
  };
  window.dispatchEvent(new KeyboardEvent('keydown',{key:'d'}));
  const walk=measure();$('shPace').click();const run=measure();
  window.dispatchEvent(new KeyboardEvent('keyup',{key:'d'}));$('shExit').click();
  return {walk,run};
 });
 console.log('street',street);
 if(!reference)assert.deepEqual(street,{walk:220,run:310});
 const stats=await p.evaluate(touch=>{
  const ok=(v,msg)=>{if(!v)throw Error(msg)};
  menu();chosen=0;LD.completed=40;LD.xp=50000;
  ldContract={...ldMake('E'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
  ldAccepted=false;ldDeploy();document.querySelector('#doi75Confirm')?.click();
  document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
  ok(mode==='play'&&q4Challenge(),'start '+mode);
  Object.assign(Q4.spec,{pattern:null,sg:null,dem:null,boss:false,practice:true});
  Q4.spawns=[];Q4.waves=[];Q4.fade=0;Q4.R={x0:20,y0:20,x1:920,y1:760};
  boss=null;buildings=[];ldLocations=[];heals=[];crystals=[];specimens=[];ldEvent=ldRival=null;ldAIAt=Infinity;
  Q444LivingWorld.state.npcs=[];U4.grid=false;U4.touch=touch;
  const J=Q4J.state,rows=[],tick=(n=1)=>{while(n--)update(1/60)};
  function reset(i){
   clearKeys();u4Cancel();Q444LivingWorld.cancelAttack();
   Object.assign(U4.stick,{x:0,y:0,mag:0});
   Object.assign(J,{stop:0,slow:0,crit:0,duyLast:-9,duyStep:0});
   active=i;over=atkCD=dashCD=0;buffs=[];enemies=[];projectiles=[];
   ixCam=360;iyCam=400;
   Object.assign(player,{x:360,y:400,z:0,vz:0,dx:1,dy:0,face:1,vx:0,vy:0,attack:0,ground:true,dash:0});
   party[i].hp=party[i].maxhp;party[i].energy=100;
  }
  function trigger(down){
   if(touch)$('u4attack').dispatchEvent(new PointerEvent(down?'pointerdown':'pointerup',
    {pointerId:8,pointerType:'touch',button:0,bubbles:true,cancelable:true}));
   else document.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{key:'j',code:'KeyJ',bubbles:true}));
   ok(!!(keys.j||keys.attack)===down,'trigger '+down);
  }
  for(let i=0;i<6;i++){
   reset(i);
   if(touch)Object.assign(U4.stick,{x:1,mag:1});else keys.d=true;
   const clock=gameTime;tick(60);
   ok(Math.abs(gameTime-clock-1)<1e-6,'global clock changed');
   const speed=Math.hypot(player.vx,player.vy),factor=speed/party[i].speed/(touch?1.47:1);
   if(touch)U4.stick.x=-1;else{keys.d=false;keys.a=true}
   tick();ok(IX*player.vx+IY*player.vy<0,'one-tick reversal '+i);
   clearKeys();tick(10);ok(!player.vx&&!player.vy,'brake '+i);
   reset(i);
   const e=q4Enemy('crawler',416,400,0);delete e.qKind;
   Object.assign(e,{lwSpawn:0,stun:50,frozen:50,hp:100000,max:100000,atk:50});enemies=[e];
   const hits=[],steps=[];
   trigger(true);
   for(let f=1;f<=180&&hits.length<5;f++){
    const before=atkCD;
    e.x=player.x+56;e.y=player.y;
    tick();
    if(atkCD>before){hits.push(f);if(i===0)steps.push(player.q4step)}
   }
   trigger(false);
   ok(hits.length===5&&e.hp<e.max,'held '+i+' '+hits+' '+e.hp);
   if(i===0)ok(steps.join()==='0,1,2,0,1','combo '+steps);
   tick(40);ok(atkCD===0&&!Q444LivingWorld.state.pending,'release '+i);
   rows.push({hero:chars[i].key,speed:+speed.toFixed(2),factor:+factor.toFixed(2),hits,interval:(hits[4]-hits[0])/4});
  }
  reset(0);trigger(true);tick(45);
  ok(!atkCD&&!Q444LivingWorld.state.pending,'no repeats on empty street');trigger(false);
  reset(0);atkCD=.1;trigger(true);trigger(false);tick(14);
  ok(atkCD>0&&party[0].energy<100,'tap buffered through recovery');
  reset(0);party[0].energy=4;trigger(true);trigger(false);
  ok(!Q444LivingWorld.state.pending,'low energy');
  reset(0);J.duyStep=1;J.duyLast=J.clock;trigger(true);trigger(false);
  tick(5);ok(!atkCD&&Q444LivingWorld.state.pending,'finisher anticipation');
  tick(3);ok(atkCD>0&&player.q4step===2,'finisher');
  reset(0);trigger(true);trigger(false);tick(8);const normal=atkCD;
  reset(0);ldTemp.haste=9;trigger(true);trigger(false);tick(8);
  ok(atkCD>0&&atkCD<normal,'haste still stacks');delete ldTemp.haste;
  reset(0);trigger(true);trigger(false);tick(1);dash();tick(9);
  ok(dashCD>0&&atkCD===0&&!Q444LivingWorld.state.pending,'dash cancelled attack');
  reset(0);trigger(true);tick();pause();
  ok(mode!=='play'&&!keys.attack&&!keys.j&&!Q444LivingWorld.state.pending,'pause released input');
  return rows;
 },touch);
 console.log(touch?'touch sprint':'keyboard',JSON.stringify(stats));
 assert.deepEqual(errors,[]);
 if(!reference)for(const row of stats){
  assert.equal(row.factor,1.36,row.hero);
  assert.equal(row.hits[0],4,row.hero);
  // Allow one fixed tick for rounding and the unchanged hit stops.
  const old={duy:27.5,dung:28,linh:29,thien:28,khang:31,ghost:28};
  assert(Math.abs(row.interval-old[row.hero]/1.2)<1,row.hero+' held interval');
 }
 await p.close();
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const t of [false,true])await check(b,t)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

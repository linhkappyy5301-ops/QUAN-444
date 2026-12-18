// Exercise counters in isolation, then native spawns and terrain in the five districts.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const url=process.env.Q444_URL||require('node:url').pathToFileURL(path.join(__dirname,'../choi/index.html')).href+'?khach';
async function test(browser,width,height){
 const touch=width<1000,p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,ignoreHTTPSErrors:!!process.env.Q444_URL});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.addInitScript(()=>{
   const schedule=requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:schedule.call(window,fn);
  });
  await p.goto(url,{timeout:90000});
  const summary=await p.evaluate(()=>{
   const ok=(b,why)=>{if(!b)throw Error(why)};
   let seed=685;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   menu();chosen=0;LD.completed=40;LD.xp=50000;
   ldContract={...ldMake('E'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
   ldAccepted=false;ldDeploy();$('doi75Confirm').click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   ok(mode==='play'&&q4Challenge(),'start '+mode);
   // Detach the random room so weather and local errands cannot affect this fixture.
   Q4.spec={...Q4.spec,pattern:null,sg:null,dem:null,boss:false,theme:'hem'};
   Q4.spawns=[];Q4.waves=[];Q4.fade=0;Q4.R={x0:20,y0:20,x1:920,y1:760};
   clearKeys();u4Cancel();heals=[];boss=null;crystals=[];specimens=[];ldEvent=ldRival=null;ldAIAt=Infinity;
   Q444LivingWorld.state.npcs=[];buildings=[];ldLocations=[];ixCam=460;iyCam=400;
   const stats={},hero=party[0],tick=(n=1)=>{for(let i=0;i<n;i++)update(1/60);draw(gameTime)};
   const spawn=(id,d=66,y=400)=>{
    const e=q4Enemy(id,460+d,y,0);
    ok(e.qKind===id&&e.type==='crawler'&&Q80Combat.profile(id)?.weak,'missing '+id);
    Object.assign(e,{lwSpawn:0,stun:0,hp:1000,max:1000});
    enemies.push(e);return e;
   };
   const reset=(id,d)=>{
    Q4J.state.stop=Q4J.state.crit=0;active=0;atkCD=dashCD=scanCD=shield=0;enemies=[];projectiles=[];buildings=[];
    Object.assign(player,{x:460,y:400,z:0,vz:0,dx:1,dy:0,face:1,vx:0,vy:0,inv:0,dash:0,ground:true,jumps:0});
    hero.hp=hero.maxhp;hero.energy=100;
    return spawn(id,d);
   };
   const until=(e,phase,max=135)=>{
    let n=0;
    while(e.c80?.phase!==phase&&n++<max)update(1/60);
    draw(gameTime);
    ok(e.c80?.phase===phase,e.qKind+' expected '+phase+' got '+e.c80?.phase+' '+mode);
   };
   for(const cfg of Q81Atlas.list){
    const e=reset(cfg.id,28);
    until(e,'warn81');ok(hero.hp===hero.maxhp&&e.c80.time>=.69,'no surprise contact '+cfg.id);
    e.frozen=1;tick(10);ok(e.c80.phase==='open'&&hero.hp===hero.maxhp,'freeze retires '+cfg.id);
   }
   let e=reset('hut81');until(e,'strike81');tick(24);ok(hero.energy<100&&hero.energy>=18,'siphon');
   const energy=hero.energy;hitEnemy(e,1);tick(20);ok(hero.energy>energy&&e.c80.open>0,'siphon cut');stats.hut81=energy;
   e=reset('hut81');until(e,'strike81');player.x-=230;tick(1);ok(e.c80.open>0,'break by range');
   e=reset('neo81',174);until(e,'warn81');until(e,'open');
   ok(player.x>460&&player.x<=532.01&&hero.hp<hero.maxhp,'pull');stats.neo81=player.x-460;
   e=reset('neo81',174);until(e,'warn81');buildings=[{x:492,y:340,w:15,d:128,solid:true}];until(e,'open');
   ok(player.x===460&&hero.hp===hero.maxhp,'wall breaks hook');
   e=reset('luoi81',112);until(e,'strike81');until(e,'open');ok(hero.hp<hero.maxhp,'net hits');
   e=reset('luoi81',112);until(e,'strike81');jump();until(e,'open');ok(hero.hp===hero.maxhp,'jump through net');
   e=reset('dieu81',116);until(e,'warn81');const origin=e.x;player.y+=90;until(e,'strike81');until(e,'warn81');
   ok(e.c80.second&&e.x<460,'return telegraphed');until(e,'open');ok(Math.abs(e.x-origin)<.2&&hero.hp===hero.maxhp,'side dodge both');
   e=reset('loa81');until(e,'warn81');hitEnemy(e,2);tick(58);ok(hero.hp===hero.maxhp&&e.c80.open>0,'interrupt speaker');
   e=reset('loa81');until(e,'warn81');player.x=e.x+22;until(e,'open');ok(hero.hp===hero.maxhp,'flank speaker');
   e=reset('sac81',158);tick(3);hitEnemy(e,2);until(e,'warn81');ok(e.c80.radius===103,'battery primed');
   player.x=e.x-111;until(e,'open');ok(hero.hp===hero.maxhp,'leave charge radius');
   e=reset('cau81');until(e,'warn81');scan();tick(2);ok(e.c80.open>0&&hero.hp===hero.maxhp,'scan cuts wire');
   e=reset('xi81');tick(1);hitEnemy(e,10);const hot=1000-e.hp;until(e,'warn81');player.x-=144;until(e,'open');
   const cooled=e.hp;hitEnemy(e,10);ok(cooled-e.hp>hot*2,'punish cooled shell');stats.xi81=[hot,cooled-e.hp];
   e=reset('ren81',100);until(e,'warn81');const first=e.c80.target,second=e.c80.next;
   ok(dist(first,second)>48,'offset slams');player.y+=150;tick(60);
   ok(e.c80.second&&e.c80.target===second&&hero.hp===hero.maxhp,'second mark locked');
   until(e,'open');ok(hero.hp===hero.maxhp,'both slams missed');
   e=reset('loa81',100);const other=spawn('cau81',88,320);until(e,'warn81');
   ok(!other.c80.hold,'casts stagger');until(e,'open');until(other,'warn81');
   const t=other.c80.time;Q80Combat.step(0);ok(other.c80.time===t,'clock held');
   // Keep each generated room intact. Isolate one queued specialist on a real
   // weather patch, with the hero in view on the same walkable component.
   delete ldContract.mission80;delete ldContract.street81;
   stats.rooms=0;
   for(const {id,theme} of Q81Atlas.list){
    const {z}=Q4_THEMES[theme],zone=Q4_THEMES[theme].zone??z;
    const kinds=Q81Atlas.maps[theme]?.kinds.slice()||['cabinet','pump'];
    Q4J.state.stop=Q4J.state.crit=0;active=0;atkCD=dashCD=scanCD=shield=0;
    clearKeys();u4Cancel();hero.hp=hero.maxhp;hero.energy=100;
    ldContract.zone=zone;
    Q4.plan[0]={i:0,n:2,zone,z,theme,kinds,boss:false,kill:3,needC:1,needS:1,addC:1,addS:1};
    q4Enter(0);
    const field=Q81Weather.current();
    ok(field?.theme===theme&&field.patches.length&&buildings.length,'terrain '+id);
    const pile=field.patches[0],crab=id==='rac81';
    const pos=Q4.cells.map(([x,y])=>({x,y})).find(p=>{
     const d=dist(pile,p);
     return (crab?d>pile.rx+93&&d<214&&!Q81Weather.inPatch(p):d>=32&&d<=55)
       &&clearAt(p.x,p.y,16)&&Q76Danger.open(pile,p)&&u4LineClear(pile,p);
    });
    ok(pos,'reachable hero '+id);
    Object.assign(player,pos,{inv:0});ixCam=pos.x;iyCam=pos.y;
    ldRival=null;ldEvent={type:'none',done:true};ldAIAt=Infinity;
    Q4.spawns=[];Q4.waves=[];q4QueueWave([id]);
    Object.assign(Q4.spawns[0],{x:pile.x,y:pile.y});
    tick(48);
    const local=enemies.find(u=>u.qKind===id);
    ok(local&&field.clock>0,'spawn '+id);
    if(crab){
     for(let n=0;!local.c80&&n<90;n++)update(1/60);
     ok(local.c80&&!local.c80.open&&Q81Weather.inPatch(local),'crab on litter');
     const full=local.hp;hitEnemy(local,10);const guard=full-local.hp;
     for(let n=0;Q81Weather.inPatch(local)&&n<240;n++)update(1/60);
     ok(!Q81Weather.inPatch(local)&&!local.c80.open&&dist(local,pos)<dist(pile,pos),'crab pursues off litter');
     const before=local.hp;hitEnemy(local,10);const exposed=before-local.hp;
     ok(guard>0&&exposed>guard*2,'crab armor '+guard+'/'+exposed);
     stats.rac81=[guard,exposed];
    }
    until(local,'warn81',300);
    ok(local.c80.hold&&clearAt(local.x,local.y,16),'grounded cast '+id);
    until(local,'open',240);
    ok(!local.dead&&clearAt(local.x,local.y,16)&&clearAt(player.x,player.y,16),'safe recovery '+id);
    stats.rooms++;
   }
   ok(mode==='play'&&Q81Atlas.list.length===10,'complete');return stats;
  });
  assert.deepEqual(errors,[]);console.log('PASS',width,height,'10 local species',summary);
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{for(const a of [[390,844],[844,390],[1280,720]])await test(b,...a)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

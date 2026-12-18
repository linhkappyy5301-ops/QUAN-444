// Exercise the live placement, steering, collision, scan and interaction code
// in isolated browser contexts. Set Q444_SHOTS to capture the in-game markings.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=new URL(process.argv[2]||pathToFileURL(path.resolve(__dirname,'../choi/index.html')));
url.searchParams.set('khach','1');
async function test(browser,width,height){
 const touch=width<1000;
 const p=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
 const errors=[];p.on('pageerror',e=>errors.push(e.stack));
 try{
  await p.addInitScript(()=>{
   const schedule=window.requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:schedule.call(window,fn);
   localStorage.setItem('qt444-tour-v3','done');
  });
  await p.goto(url.href,{timeout:90000});
  const nav=await p.evaluate(touch=>{
   const check=(test,name)=>{if(!test)throw Error(name)};
   let seed=touch?8192+innerWidth:444;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   menu();chosen=0;
   ldContract={...ldMake('F'),rank:'F',ri:0,boss:false,zone:0,risk68:0,evt:'none',mod:'thuong'};
   ldAccepted=false;ldDeploy();$('doi75Confirm').click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   check(mode==='play','deploy '+mode);
   delete ldContract.mission80;
   const enter=(theme,trial=0)=>{
    const z=Q4_THEMES[theme].z,zone=Q4_THEMES[theme].zone??z;
    const sg=theme.startsWith('sg_')?theme.slice(3):null;
    const kinds=sg?[]:Q4_ZONEKINDS[zone].filter(k=>!Q4_KINDS[k].shop).slice(0,trial%3);
    Q4.plan[0]={i:0,n:2,zone,z,theme,sg,kinds,boss:false,kill:3,needC:1,needS:1,addC:1,addS:1};
    q4Enter(0);
    check(Q80Streets.current()?.point,'street '+theme);
    return Q80Streets.current();
   };
   let count=0,checks=0;
   const walk=(target,label)=>{
    const pts=u4FindPath(START,target),me={...START};
    check(pts,'No path to '+label);
    for(const goal of pts){
     // Integrate using hero collision and steering-sized steps, including
     // every smoothed corner, rather than testing grid connectivity alone.
     for(let i=0;dist(me,goal)>.25&&i<500;i++){
      const scale=Math.min(1,3/dist(me,goal)),x=me.x,y=me.y;
      moveO(me,(goal.x-x)*scale,(goal.y-y)*scale,16);
      check(clearAt(me.x,me.y,16),'overlap '+label);
      check(x!==me.x||y!==me.y,'corner '+label+' '+JSON.stringify({me,goal}));
     }
    }
    check(dist(me,target)<28&&visible(me,target),'missed '+label+' '+dist(me,target));
    checks++;
   };
   const themes=[...Object.values(Q4_ZONETHEMES).flat(),...Object.keys(Q81Atlas.maps),'sg_hem-khoi-444','sg_bai-xe-vo-chu'];
   const actions=new Set(),shops=new Set();
   for(let k=0;k<(touch?2:6);k++)for(const theme of themes){
    const r=enter(theme,k);count++;actions.add(r.id);
    check(clearAt(r.point.x,r.point.y,44),'blocked '+theme);
    for(const shop of ldLocations)shops.add(shop.id);
    for(const [label,targets] of Object.entries({exit:[EXIT],action:[r.point],spawn:Q4.spawns,
        doors:ldLocations,objectives:[...heals,...crystals,...specimens]})){
     for(const goal of targets)walk(goal,theme+' / '+label);
    }
    if(!k)draw(gameTime);
   }
   window.field80={check,enter};
   return {actions:actions.size,shops:[...shops].sort(),count,checks};
  },touch);
  assert.equal(nav.actions,7);assert.deepEqual(nav.shops,['com','radio','repair']);
  const run=await p.evaluate(()=>{
   const {check,enter}=field80;
   function fixture(theme,type='crawler'){
    const r=enter(theme),p=r.point;
    Object.assign(player,p,{inv:0,ground:true,z:0,vx:0,vy:0,dash:0,dx:1,dy:0});
    ixCam=p.x;iyCam=p.y;
    const e=q4Enemy(type,p.x+23,p.y,0);
    Object.assign(e,{stun:0,frozen:0,dead:false,hp:1000,max:1000,lwSpawn:0,hit:0,cool:99,atk:99});
    enemies=[e];shield=dashCD=scanCD=0;Q4.spawns=[];Q4.waves=[];projectiles=[];
    crystals=[];heals=[];specimens=[];Q4.fade=0;Q4.clear=false;
    ldRival=null;ldEvent={type:'none',done:true};Q64Infection.state.seeded=false;
    party[active].energy=70;
    return {r,p,e};
   }
   const step=(n=1)=>{for(let k=0;k<n;k++)update(1/60)};
   let f=fixture('hem');
   dash();step();check(dashCD<.25&&f.r.wait>5&&party[active].energy>=70,'dash reset');
   f=fixture('cho','zombie64');
   const b=Q444LivingWorld.state.npcs[0];check(b,'market resident');
   Object.assign(b,{x:f.e.x+10,y:f.e.y});b.lw.gripped64=true;
   Object.assign(f.e,{bite64:b,st:'warn',t:.55,wind64:1});
   step(2);check(shield>3.5&&!b.lw.gripped64&&!f.e.bite64,'rescue');
   f=fixture('bom');
   const shot={x:f.p.x,y:f.p.y+44,z:28,enemy:true,life:2,vx:0,vy:0,dmg:5};
   const friendly={...shot,enemy:false};
   projectiles=[shot,friendly];step();
   check(!shot.life&&friendly.life>0&&f.r.wait>2,'deflect');
   const reveal=(theme,type)=>{
    const f=fixture(theme,type);
    const points=Q4.cells.map(([x,y])=>({x,y}));
    const q=points.find(o=>dist(o,player)>205&&dist(o,player)<300&&Q76Danger.open(player,o));
    const blocked=points.find(o=>dist(o,player)>170&&dist(o,player)<300&&!Q76Danger.open(player,o));
    if(blocked)enemies.push(q4Enemy(type,blocked.x,blocked.y,0));
    check(q,'no sightline');Object.assign(f.e,q);
    scan();check(f.e.marked>=5&&f.e.stun>=(type==='bat'?1.5:.75),'scan '+theme);
    if(blocked)check(!enemies[1].marked,'scanned through wall');
    if(type==='bat'){step();check(f.e.z<22,'did not land')}
   };
   reveal('doc','bat');reveal('kho','crawler');
   f=fixture('lanh');step();check(f.r.armed>=1.3,'cold wind-up');
   f.e.stun=1.55;step(90);check(f.e.frozen>1,'frozen');
   f=fixture('ray');step();check(!f.r.hot&&f.r.armed>1,'rank F grace');
   ldContract.rank='D';ldContract.ri=2;
   f=fixture('ray');f.e.stun=1.7;step(2);check(f.r.hot&&f.r.armed>1,'arc wind-up');
   step(78);check(f.r.hot&&party[active].energy>90,'early shock');
   step(12);check(f.r.wait>8&&party[active].energy<94&&f.e.stun>1,'pulse');
   f=fixture('ray');f.e.stun=1.7;step();check(f.r.hot,'arm');
   Q64Infection.state.seeded=true;step();check(!f.r.hot,'hazard not suspended');
   Q64Infection.state.seeded=false;step(90);check(party[active].energy>96,'hazard resumed too soon');
   f=fixture('ray');f.e.stun=1.7;step(81);dash();
   const afterDash=party[active].energy;check(player.dash>0&&f.r.hot,'dash in wind-up');step(10);
   check(party[active].energy>=afterDash&&f.r.wait>8,'dash immunity');
   f=fixture('ray');f.e.stun=1.7;step(55);draw(gameTime);
   return {mode,id:f.r.id,hot:f.r.hot};
  });
  assert.deepEqual(run,{mode:'play',id:'arc',hot:true});
  if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'streets'+width+'.png')});
  const safe=await p.evaluate(()=>{
   const {check,enter}=field80;
   const tile=enter('hem').point;
   Q4.waves=[];Q4.spawns=[];enemies=[];projectiles=[];Q4.clear=false;
   let arrived=false;
   check(u4Go(tile,()=>{arrived=true}),'tap path rejected');
   for(let i=0;i<480&&!arrived;i++)update(1/60);
   check(arrived&&dist(player,tile)<28,'auto-walk '+dist(player,tile));
   LD.coins=120;ldUsed.clear();
   for(const [theme,id] of [['san','com'],['hem','radio'],['xe','repair']]){
    enter(theme);
    const shop=ldLocations.find(l=>l.id===id);
    Object.assign(player,shop);
    check(!ldNearby(),'shop in combat');
    Q4.waves=[];Q4.spawns=[];enemies=[];projectiles=[];
    check(ldNearby()===shop,'shop unreachable '+id);
    const h=party[active],price=ldCost(shop),coins=LD.coins,research=ldResearch;
    h.hp=30;
    check(ldTryInteract(true)&&mode==='shop','interact '+id);
    $('ldBuy').click();
    check(mode==='play'&&ldUsed.has(id)&&LD.coins===coins-price,'buy '+id);
    check(id==='radio'?ldResearch===research+1:h.hp>30,'benefit '+id);
    check(!ldBuyLocation(shop)&&LD.coins===coins-price,'repeat '+id);
   }
   const route=Q4.spec={...Q4.spec,theme:'cho',zone:2,route786:{map:'cho'},kinds:['stall','hall']};
   q4Layout(route);
   check(route.kinds.join()==='stall,hall'&&Q80Streets.current()?.id==='aid','route lots changed');
   for(const skip of [{practice:true},{boss:true},{song:1},{relay:1}]){
    const s=Q4.spec={...Q4.spec,kinds:[],theme:'hem',...skip};
    q4Layout(s);check(!Q80Streets.current()&&!s.kinds.length,'authored room');
   }
   ldContract.a5='tut';Q4.spec={theme:'hem',kinds:[],z:0,zone:0};q4Layout(Q4.spec);
   check(!Q80Streets.current()&&!Q4.spec.kinds.length,'tutorial');
   return true;
  });
  assert.equal(safe,true);assert.deepEqual(errors,[]);
  console.log('PASS streets',width,height,nav,'activation, cooldown, rescue, radio, shops, encounter priority, authored rooms');
 }finally{await p.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const size of [[1280,720],[390,844],[844,390]])await test(browser,...size)}
 finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});

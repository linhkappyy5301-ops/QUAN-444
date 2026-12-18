// Fresh guest. Exercise the real board, mission director, street art and collision fields.
'use strict';
const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict');
const url=process.env.Q444_URL||require('node:url').pathToFileURL(path.join(__dirname,'../choi/index.html')).href+'?khach';
async function test(b,width,height){
 const touch=width<1000,p=await b.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,ignoreHTTPSErrors:!!process.env.Q444_URL});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.stack));p.on('response',r=>{if(r.status()>=400&&/81\.(webp|js)/.test(r.url()))errors.push(r.url())});
 try{
  await p.addInitScript(()=>{
   const schedule=requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:schedule.call(window,fn);
   localStorage.setItem('qt444-tour-v3','done');
  });
  await p.goto(url,{timeout:90000});await p.evaluate(()=>document.fonts.ready);
  const seen=await p.evaluate(()=>{
   let seed=innerWidth+4;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   window.check81=(v,msg)=>{if(!v)throw Error(msg)};
   menu();chosen=0;LD.xp=LD_THRESH[6];LD.completed=12;
   const seen=new Set();
   window.oldHunt81=(c,n)=>c.street81&&!Q81Atlas.maps[c.street81].field88&&$('ldOffer'+n)?.dataset.kind87==='hunt';
   for(let i=0;i<95;i++){
    ldBoard(true,'F');
    for(const [n,c] of ldOffers.entries())if(oldHunt81(c,n)){
     const loc=Q81Atlas.featured(c);
     check81(loc&&document.querySelector('#ldOffer'+n).textContent.includes(loc.short.toUpperCase()),'card '+c.street81);
     check81(q4MakePlan(c)[0].theme===c.street81,'wrong destination '+c.street81);
     seen.add(c.street81);
    }
    if(seen.size===4&&ldOffers.some(oldHunt81))break;
   }
   return [...seen];
  });
  assert.equal(seen.length,4);
  const screen=async id=>{
   if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'wet-'+width+'-'+id+'.png')});
  };
  await p.waitForTimeout(300);await screen('board');
  await p.evaluate(()=>{window.offer81=ldOffers.findIndex(oldHunt81);$('ldOffer'+offer81).click()});
  await p.waitForTimeout(210);await screen('brief');
  const board=await p.evaluate(()=>{
   const c=ldOffers[offer81];$('ready792').click();
   document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
   const actual=Q4.spec.theme;
   check81(mode==='play'&&actual===c.street81&&Q81Weather.current(),'deploy '+mode+' '+actual);
   check81(Q80Director.active(),'director');
   const locals=Q4.spawns.map(x=>x.type).concat(Q4.waves.flat()).filter(t=>Q81Atlas.byId[t]);
   check81(locals.length&&locals.every(t=>Q81Atlas.byId[t].theme===actual),'species '+actual);
   const protect=[{boss:true},{practice:true},{dem:true},{song:0}];
   for(const flag of protect){
    const test=[{theme:'hem',...flag}];Q81Atlas.apply(c,test);check81(test[0].theme==='hem','protected '+JSON.stringify(flag));
   }
   window.room81=theme=>{
    const m=Q81Atlas.terrain(theme),zone=m.zone,z=Q4_THEMES[theme].z;
    const kinds=m.kinds?.slice()||['pump','cabinet'];
    Q4.plan[0]={i:0,n:2,zone,z,theme,kinds,boss:false,kill:4,needC:1,needS:1,addC:1,addS:1};
    q4Enter(0);
    const r=Q81Weather.current();
    check81(r?.theme===theme&&r.patches.length>=2,'patch count '+theme+' '+r?.patches.length);
    check81(r.patches.every(pt=>clearAt(pt.x,pt.y,18)&&u4FindPath(START,pt)),'path '+theme);
    check81((m.kinds||Q4.spec.kinds).every(k=>buildings.some(b=>b.kind===k)),'lots '+theme+' '+kinds+' '+buildings.filter(x=>x.solid!==false).map(x=>x.kind));
    return r;
   };
   return {actual,locals};
  });
  const summary=await p.evaluate(()=>{
   const hits={};
   for(const theme of [...Object.keys(Q81Atlas.maps).filter(id=>!Q81Atlas.maps[id].field88),'ong','bom','loc','nap']){
    for(let i=0;i<5;i++)room81(theme);
    const r=room81(theme),hot=r.patches[0],hero=party[active];
    Q4.spawns=[];Q4.waves=[];Q4.clear=false;Q4.fade=0;ldRival=ldEvent=null;ldAIAt=Infinity;
    clearKeys();u4Cancel();shield=0;
    Object.assign(player,{x:hot.x,y:hot.y,z:0,dash:0,vx:0,vy:0,vz:0,inv:0,ground:true});
    const e=q4Enemy('crawler',hot.x+25,hot.y,0);
    Object.assign(e,{stun:1,lwSpawn:0,hp:100,max:100});enemies=[e];hero.energy=65;
    if(r.sewer){
     check81(Q81Weather.pace(1,0)===.56,'slow');
     player.z=14;check81(Q81Weather.pace(1,0)===1,'jump');
     player.z=0;player.dash=.2;check81(Q81Weather.pace(1,0)===1,'dash');
     player.dash=0;player.x=hot.x+hot.rx+.001;check81(Q81Weather.pace(1,0)===1,'edge');
     hits[theme]=r.patches.length;continue;
    }
    r.clock=theme==='mai81'?3.7:theme==='phao81'?5.7:6.5;
    update(1/60);check81(r.phase==='warn'&&hero.energy>=65,'warning '+theme);
    r.clock+=.32;update(1/60);
    check81(r.phase==='active','phase '+theme+' '+r.phase);
    if(theme==='phao81'){
     check81(e.y>hot.y&&player.y>hot.y,'current '+[e.y,player.y,hot.y,r.safe]);hits.water=e.y-hot.y;
    }else if(theme==='mai81'){
     check81(Q81Weather.pace(1,0)>1.4&&Q81Weather.pace(-1,0)<.6,'gust');
     r.clock+=7;update(1/60);check81(Q81Weather.pace(-1,0)>1.4,'reverse');hits.gust=r.dir;
    }else{
     const left=hero.energy;
     check81(left<=(theme==='cho81'?51:57)&&left>=49,'energy '+[theme,left,r.safe,player.inv]);
     update(1/60);check81(hero.energy>=left,'double charge '+theme);
     if(theme==='cho81')check81(e.stun>1.4&&e.marked>2,'electricity');
     else{
      check81(e.hp===82&&e.marked>3,'burn '+e.hp);
      const cool=r.patches.find(x=>x.cool);
      Object.assign(player,{x:cool.x,y:cool.y});r.clock=.2;
      update(1/60);check81(hero.energy>left+.3,'restore');
     }
     hits[theme]=Math.round(65-left);
    }
    const before=r.clock;Q4.clear=true;update(1/60);check81(before===r.clock,'freeze');
   }
   return hits;
  });
  for(const theme of seen.concat(['ong'])){
   await p.evaluate(id=>{
    const r=room81(id);Q4.fade=0;
    Q81Scenery.vista(id);Q81Materials.tile(id,2);
    const spot=r.patches[0];
    ixCam=player.x=spot.x;iyCam=player.y=spot.y;
    const types=Q81Atlas.list.filter(m=>m.theme===id);
    enemies=types.map((m,i)=>{
     const e=q4Enemy(m.id,spot.x+105+i*62,spot.y-40+i*98,i);
     e.lwSpawn=0;return e;
    });
    r.clock=6;r.phase='warn';r.power=.72;
    draw(4);
   },theme);
   await p.waitForFunction(id=>Q81Atlas.list.filter(m=>m.theme===id).every(m=>Q81Art.frame(m.id)),theme,{timeout:30000});
   if(theme!=='ong')await p.waitForFunction(id=>Q81Scenery.vista(id)&&[0,1,2].every(n=>Q81Materials.tile(id,n)),theme,{timeout:30000});
   await p.waitForTimeout(170);await p.evaluate(()=>{draw(4);draw(4.1)});await screen(theme);
  }
  await p.evaluate(()=>{
   const s=Q4.plan[0];Q4.plan[0]={...s,theme:'san',zone:0,z:0,kinds:[]};q4Enter(0);
   check81(!Q81Weather.current()&&Q81Weather.pace(1,0)===1,'leaked');
  });
  assert.deepEqual(errors,[]);console.log('PASS',width,height,board,summary);
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{for(const [w,h] of [[844,390],[390,844],[1280,720]])await test(b,w,h)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

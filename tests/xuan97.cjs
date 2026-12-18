// Playwright / Chromium. Use CHROMIUM_PATH to choose a local executable.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href+'?khach';
// --fury exercises the new Legendary with the same checks and play inputs.
const fury=process.argv.includes('--fury');
const id=fury?'bao-luc-va-nghe-thuat':'xuan-ve';

function previewsPainted(ids){
 return ids.every(name=>{
  const c=document.getElementById(name);
  return c.offsetWidth>0&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>100);
 });
}

// Render the real atlas in both directions, independent of wardrobe VFX.
// This detects missing atlas cells even when effects are still visible.
function checkArt(id){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=320;
 const c=canvas.getContext('2d',{willReadFrequently:true});
 for(const [form,count] of [['human',9],['quai',4]]){
  const cells=Q444_SKIN_DATA[id][form];
  if(cells.length!==count)throw Error(form+' pose count '+cells.length);
  for(let k=0;k<count;k++)for(const facing of [-1,1]){
   c.clearRect(0,0,320,320);
   if(!Q444Skins.ink(c,id,form==='quai',k,160,260,150,facing,1,.35))return false;
   const pixels=c.getImageData(0,0,320,320).data;
   let ink=0;
   for(let i=3;i<pixels.length;i+=4)if(pixels[i]>127)ink++;
   if(ink<1000)throw Error(form+' pose '+k+' facing '+facing+' is empty');
  }
 }
 return true;
}
function checkCombat(layerKey){
 // One practice room with a reachable target and a deterministic clock.
 menu();chosen=0;LD.completed=40;LD.xp=50000;LD.missions82.second[0]=true;
 ldContract={...ldMake('E'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
 ldAccepted=false;ldDeploy();document.querySelector('#doi75Confirm')?.click();
 document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
 if(mode!=='play'||active!==0)throw Error('deploy '+mode);
 Object.assign(Q4.spec,{pattern:null,sg:null,dem:null,boss:false,practice:true});
 Q4.spawns=[];Q4.waves=[];Q4.fade=0;Q4.R={x0:20,y0:20,x1:920,y1:760};
 clearKeys();u4Cancel();boss=null;projectiles=[];buildings=[];ldLocations=[];
 ldEvent=ldRival=null;ldAIAt=Infinity;Q444LivingWorld.state.npcs=[];
 Object.assign(player,{x:460,y:400,z:0,dx:1,dy:0,face:1,vx:0,vy:0,ground:true,dash:0});
 ixCam=460;iyCam=400;party[0].energy=100;atkCD=over=0;
 const target=q4Enemy('crawler',517,400,0);delete target.qKind;
 Object.assign(target,{lwSpawn:0,hp:9999,max:9999,stun:50,atk:1});enemies=[target];
 const fx=globalThis[layerKey],seen=new Set(),step=n=>{for(let i=0;i<n;i++)update(1/60);draw(gameTime)};
 globalThis[layerKey]={...fx,draw(c,part,o){
  if(!o.preview&&!o.reel)seen.add([o.evo?'beast':'human',o.action,part].join('/'));
  return fx.draw(c,part,o);
 }};
 try{
  step(2);attack();step(9);
  if(target.hp===target.max)throw Error('basic attack missed');
  step(36);target.x=player.x+95;target.y=player.y;
  if(!Q444Next.useSkill(0))throw Error('rush failed');
  step(4);step(55);charge=100;combatHits=4;overload();step(10);
  if(!(over>0))throw Error('transformation failed');
  step(90);target.x=player.x+60;target.y=player.y;
  if(!Q444Next.useSkill(1))throw Error('claw failed');
  step(14);
  const effects=[...seen];
  seen.clear();
  if(!Q444Skins.set('original'))throw Error('unequip failed');
  step(6);
  if(seen.size)throw Error('effects leaked into another outfit');
  return effects;
 }finally{globalThis[layerKey]=fx}
}
async function check(b,width,height){
 const touch=width<1000,p=await b.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});
 const errors=[],press=s=>p.locator(s)[touch?'tap':'click']();
 const wallet=()=>p.evaluate(()=>[LD.coins,LD.crystals,LD.xp,LD.completed]);
 p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.goto(url);
  // The unlock path is covered by ultimate98. Use a completed profile to
  // isolate artwork, combat rendering and equip persistence in this test.
  await p.evaluate(id=>{LD.missions82.tailor85[id]=Q82.outfit(id).need;ldSave()},id);
  await p.reload();await press('#start');await press('.dock92 [data-life=hq]');await press('#hqSkin');
  const before=await wallet();
  const item=await p.evaluate(id=>Q82.outfit(id),id);
  assert.deepEqual([item.name,item.hero,item.tier,item.rarity,item.owned],fury?['Bạo Lực Và Nghệ Thuật',0,3,'Huyền thoại',true]:['Xuân Về',0,4,'Ultimate',true]);
  const covered=await p.locator('#skin444 [data-skin]').evaluateAll(list=>list.filter(btn=>{
   const r=btn.getBoundingClientRect();
   return !btn.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
  }).map(b=>b.dataset.skin));
  assert.deepEqual(covered,[],'unreachable outfit');
  await press('#skin444 [data-skin="ben-cang"]');
  assert(await p.locator('#skinApply444').isDisabled(),'weekly outfit became free');
  await press('#skin444 [data-skin="'+id+'"]');
  await p.locator('#reel83').waitFor({state:'visible'});
  await p.waitForFunction(checkArt,id);
  await p.waitForFunction(previewsPainted,['reel83']);
  await press('#skin444 [data-move=idle]');
  await p.waitForFunction(previewsPainted,['skinHuman444','skinQuai444']);
  assert.equal(await p.evaluate(()=>Q444Skins.current),'original','preview equipped a skin');
  await press('#skinApply444');
  assert.equal(await p.evaluate(()=>Q444Skins.current),id);
  assert.deepEqual(await wallet(),before);
  await p.addInitScript(()=>{
   const next=window.requestAnimationFrame;
   window.requestAnimationFrame=f=>f.name==='loop'?0:next.call(window,f);
  });
  await p.reload();
  assert.equal(await p.evaluate(()=>Q444Skins.current),id,'outfit lost on reload');
  await p.waitForFunction(()=>!!Q444Skins.evolvedFace(0));
  const effects=await p.evaluate(checkCombat,fury?'Q982Fury':'Q97Blossom');
  for(const move of ['human/hit','human/rush','beast/evolve','beast/idle','beast/claw']){
   for(const layer of ['back','front'])assert(effects.includes(move+'/'+layer),move+' / '+effects.join(', '));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',width,height,item.name,'· wardrobe, poses, equip, reload, rush and transformation');
 }finally{await p.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--allow-file-access-from-files']});
 try{for(const [w,h] of [[320,568],[844,390],[1366,768]])await check(b,w,h)}
 finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

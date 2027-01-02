// Real guest UI, synthetic earned stacks. Keep legacy items, kit and combat limits.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(err?'':data)});
});
const sizes=[[320,568],[390,700],[844,390],[1280,800]];
function inventoryState(){
 const g=LD.ben444?.garden;
 return [LD.coins,LD.crystals,Q72Life.read().slot,g?.rev,g?.stock,g?.packed,g?.doseUsed,LD.equipment];
}
function overflow(){
 const panel=document.querySelector('#dialog'),bad=[];
 for(const e of panel.querySelectorAll('article,button,.nhan1506,.ten1506,.nguon1506,.cach1506,.cap1506,.cu1506,#kho1506,#keo1506')){
  if(e.clientWidth&&e.scrollWidth>e.clientWidth+1)bad.push(e.innerText);
  const r=e.getBoundingClientRect(),range=document.createRange(),texts=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);
  for(let n;n=texts.nextNode();){
   range.selectNodeContents(n);
   for(const q of range.getClientRects())if(q.width&&q.height&&(q.left<r.left-2||q.right>r.right+2||q.top<r.top-2||q.bottom>r.bottom+2))bad.push([n.textContent,Math.floor(q.left-r.left),Math.floor(r.right-q.right),Math.floor(q.top-r.top),Math.floor(r.bottom-q.bottom)]);
  }
 }
 if(panel.scrollWidth>panel.clientWidth+1||panel.scrollHeight>panel.clientHeight+2)bad.push('dialog');
 return bad;
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const errors=[];
 try{
  const mobile=!process.env.Q444_UI_DESKTOP;
  const p=await b.newPage({viewport:mobile?{width:390,height:700}:{width:1280,height:800},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:1,reducedMotion:mobile?'reduce':'no-preference'});
  p.setDefaultTimeout(18000);p.on('pageerror',e=>errors.push(e.message));
  const ready=async()=>{
   await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.QPumpReview444&&window.QStick1502);
   await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro(true);for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});
  };
  const tap=selector=>mobile?p.locator(selector).tap():p.locator(selector).click();
  const open=async()=>{await p.evaluate(()=>ldHQ());await tap('#hqBag');await p.waitForSelector('#kho1506')};
  const check=async tag=>{
   for(const [width,height] of mobile?sizes:[sizes[3]]){
    await p.setViewportSize({width,height});
    await p.evaluate(()=>document.fonts.ready);
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    await p.waitForTimeout(170);
    if(process.env.Q444_QA)await p.screenshot({path:path.join(process.env.Q444_QA,'kho-'+tag+'-'+width+'.png')});
    const bad=await p.evaluate(overflow);
    assert.deepEqual(bad,[],tag+' @ '+width+' '+JSON.stringify(bad));
   }
   if(mobile)await p.setViewportSize({width:390,height:700});
  };
  const restart=async()=>{await p.reload({waitUntil:'domcontentloaded'});await ready()};
  const start=async()=>{
   await p.evaluate(()=>{
    LD.completed=8;Q75.recruitLinh?.();Q75.main=chosen=0;
    ldContract={...ldMake('F',0),evt:'none'};ldAccepted=false;ldDeploy();
   });
   for(let i=0;i<48;i++){
    if(await p.evaluate(()=>mode==='play'))break;
    await p.keyboard.press('Enter');await p.waitForTimeout(250);
   }
   await p.waitForFunction(()=>mode==='play');
   await p.evaluate(()=>{const c=party[active];c.hp=Math.ceil(c.maxhp*.5);player.inv=80});
  };
  const bag=async()=>{
   if(mobile)await tap('#u4bag');else await p.keyboard.press('h');
   await p.waitForSelector('#keo1506');
   const kit=p.locator('#kit1506');if(await kit.count())assert(await kit.evaluate(i=>i.complete&&i.naturalWidth>0&&i.src.endsWith('tui-cuu-thuong1507.svg')),'túi trong trận thiếu hình');
  };
  const select=id=>'#kho1506 [data-stack="'+id+'"] button';
  const use=name=>p.locator('#dialog button').filter({hasText:name}).click();
  await p.goto('http://127.0.0.1:'+srv.address().port+'/'+(process.env.Q444_SOURCE?'goc':'index')+'.html?khach=1',{waitUntil:'domcontentloaded'});
  await ready();
  const empty=await p.evaluate(inventoryState);
  await open();await check('empty');
  assert(await p.locator('#thuoc1506 img').evaluate(i=>i.complete&&i.naturalWidth>0&&i.src.endsWith('tui-cuu-thuong1507.svg')),'túi cứu thương thiếu hình');
  assert.equal(await p.locator('#kho1506 article').count(),3);
  assert.equal(await p.locator('#kho1506 button').count(),0);
  assert.equal(await p.locator('#kho1506 img').evaluateAll(a=>a.every(i=>i.naturalWidth>0)),true);
  await tap('#dialog #db0');assert.deepEqual(await p.evaluate(inventoryState),empty);
  await p.evaluate(()=>{
   LD.ben444={v:1,garden:QVuon444.recover(null)};LD.ben444.garden.packed=[99,2];LD.ben444.garden.stock=[2,2];
   LD.review444=QReview444.snapshot();
   LD.review444.mine={rev:9,ore:[3,3,3],bag:[0,0,0],district:1,heals:4,incubator:1,ids:[]};
   LD.equipment.push('armor','lens','boots');
   if(!ldSave())throw Error('fixture');
  });
  const before=await p.evaluate(inventoryState);
  await tap('#hqBag');await check('full');
  assert.match(await p.locator('#kho1506').innerText(),/Áo giáp phế liệu/);
  assert.equal(await p.locator('#kho1506 [data-packed=true]').count(),3);
  assert.equal(await p.evaluate(()=>{
   const save=ldSave;
   try{
    ldSave=()=>false;
    document.querySelector('#kho1506 [data-stack="tuy-den"] button').click();
    return !LD.stowed1506&&document.querySelectorAll('#kho1506 [data-packed=true]').length===3;
   }finally{ldSave=save}
  }),true,'Failed write should keep all stacks selected');
  await tap(select('nam-mang'));await check('stowed');
  assert.deepEqual(await p.evaluate(inventoryState),before);
  await restart();await open();
  assert.deepEqual(await p.evaluate(()=>LD.stowed1506),['nam-mang']);
  assert.equal(await p.locator('#kho1506 [data-packed=true]').count(),2);
  await tap('#dialog #db0');await start();await bag();
  assert.doesNotMatch(await p.locator('#dialog').innerText(),/NẤM MANG/);
  assert.doesNotMatch(await p.locator('#dialog').innerText(),/CÀI ĐẶT/);
  assert.equal(await p.locator('#dialog>button').last().getAttribute('id'),'db0');
  assert.match(await p.locator('#db0').innerText(),/CHƠI TIẾP/);
  const health=()=>p.evaluate(()=>[party[active].hp,party[active].maxhp,ldKitUsed]);
  const low=await health();
  await p.keyboard.press('Escape');await p.waitForFunction(()=>mode==='play');
  assert.deepEqual(await health(),low);
  await bag();await use('TỦY ĐÈN');
  assert.deepEqual(await health(),[low[0]+Math.round(low[1]*.12),low[1],false]);
  assert.deepEqual(await p.evaluate(()=>[QFood444.available(),LD.ben444.garden.doseUsed]),[false,1]);
  if(mobile)await tap('#u4bag');else await p.keyboard.press('h');
  assert.deepEqual(await health(),[Math.min(low[1],low[0]+Math.round(low[1]*.12)+35),low[1],true]);
  await restart();await open();await tap(select('nam-mang'));await tap('#dialog #db0');
  await start();await bag();await check('hunt');
  const low2=await health();
  await use('NẤM MANG');
  assert.deepEqual(await health(),[low2[0]+Math.round(low2[1]*.12),low2[1],false]);
  assert.deepEqual(await p.evaluate(()=>[QFood444.available(),LD.ben444.garden.packed,LD.ben444.garden.doseUsed]),[false,[98,2],1]);
  await restart();await start();
  const pace=await p.evaluate(()=>{
   // Spawn a sewer room through the native generator, then stand on a real slowing patch.
   Object.assign(Q4.plan[0],{theme:'ong',z:1,zone:1,sg:false,dem:false,song:null,boss:false,special:false});
   q4Enter(0);
   const tile=Q81Weather.current()?.patches[0];
   if(!tile)throw Error('Missing slow tile');
   player.inv=80;player.x=tile.x;player.y=tile.y;
   return Q81Weather.pace(1,0);
  });
  assert.equal(pace,.56);await bag();await use('LÁ GỈ');
  assert(Math.abs((await p.evaluate(()=>Q81Weather.pace(1,0)))-.648)<1e-6);
  assert.deepEqual(await p.evaluate(()=>[LD.ben444.garden.packed,QFood444.available()]),[[98,1],false]);
  await restart();
  await p.evaluate(()=>{Q98Save.local.setItem('qt444-chuyendo99',JSON.stringify({stage:7,area:1,x:-476,z:40,dir:1,started:true,tipsOff:true}));if(!QDo99.enter())throw Error('Không vào được phố')});
  await p.locator('#doHUD').waitFor({state:'visible',timeout:45000});
  for(const sel of ['#doMap','[data-do=atlas-service]','[data-do=shops]','[data-do=gear]','[data-do=openService]'])await tap(sel);
  await p.waitForSelector('#kho1506');
  assert.match(await p.locator('#kho1506').innerText(),/Nấm mang ×98/);
  for(const id of ['nam-mang','la-gi','tuy-den'])await tap(select(id));
  await restart();await start();
  const preKit=await health();
  assert.equal(await p.evaluate(()=>QFood444.available()),false);
  if(mobile)await tap('#u4bag');else await p.keyboard.press('h');
  assert.deepEqual(await health(),[Math.min(preKit[1],preKit[0]+35),preKit[1],true]);
  assert.deepEqual(await p.evaluate(()=>[mode,LD.ben444.garden.packed,LD.ben444.garden.doseUsed]),['play',[98,1],1]);
  assert.deepEqual(errors,[]);
  console.log('PASS kho · first tap, street, legacy, reload, 3 carried buffs, 1 use/hunt, free kit, Escape, '+(mobile?'4 mobile sizes':'desktop'));
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

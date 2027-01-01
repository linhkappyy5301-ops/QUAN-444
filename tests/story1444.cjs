// 14.4.4 · browser regression for the new canon. Controlled boss result hooks
// exercise real mounted battles/scene transitions without claiming a human win.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(p.endsWith('/'))p=path.join(p,'index.html');fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(p)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{
 await new Promise(r=>srv.listen(0,r));const url='http://localhost:'+srv.address().port+'/11/index.html?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const errors=[];
 const context=async(viewport)=>{const c=await b.newContext({viewport,reducedMotion:'reduce'});const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))errors.push(r.status()+' '+r.url())});return {p,c}};
 const open=async p=>{await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.Q25Campaign&&window.Q11&&window.Q36Canh&&window.Q30Coach,null,{timeout:60000});await p.waitForTimeout(500);assert.equal(await p.title(),require('./ban-nay.cjs').title);};
 const seed=async(p,extra={})=>{await p.evaluate(extra=>{Q25Campaign.start();const L=Q98Save.local,s=JSON.parse(L.getItem('qt444-mvs25'));Object.assign(s,{started:true,seen:['weeks','heart','star','argue','hien'],fell:true,round:40,visit:40,next:999,gate:false,picks:[],won:false,final:0,pending:'',copy:false},extra);L.setItem('qt444-mvs25',JSON.stringify(s));L.setItem('qt444-q25-clock-v1',JSON.stringify({v:1,turn:44,prior:44,rewinds:0,finished:false,reason:'',last:44,reset:-1}));LD.upgrades[0]=4;ldSave();},extra);await open(p)};
 const st=p=>p.evaluate(()=>JSON.parse(Q98Save.local.getItem('qt444-mvs25')));
 const frame=async(p,word)=>{let f;for(let i=0;i<450&&!f;i++){f=p.frames().find(f=>f.url().includes(word));if(!f)await p.waitForTimeout(100)}assert(f,word);return f};
 // 14.7.6: trận Mắt Xanh chạy trên đấu trường chính trong ban-sao.html. Hạ trùm bằng đòn thật để đi qua đúng đường báo thắng.
 const hamatxanh=async p=>{
  const f=await frame(p,'ban-sao.html');
  await p.waitForFunction(()=>document.querySelector('#story25 iframe')?.q11stage==='mx-native'&&document.querySelector('#story25 [data-escape]')?.hidden,null,{timeout:60000});
  assert.match(await f.evaluate(()=>boss.name),/MẮT XANH/i);
  for(let i=0;i<60&&!f.isDetached();i++){await f.evaluate(()=>{player.inv=99;for(let k=0;k<25;k++)if(boss&&!boss.dead)hitBoss(100000)}).catch(()=>{});await p.waitForTimeout(400)}
  await p.waitForFunction(()=>!document.querySelector('#story25 iframe'),null,{timeout:20000});
 };
 const skipLines=async(p,id)=>{await p.waitForFunction(id=>Q25Lines.active===id,id,{timeout:30000});await p.locator('#q25lines [data-q25=skip]').click();await p.waitForFunction(()=>!Q25Lines.active,null,{timeout:30000})};
 try{
  const fresh=await context({width:390,height:844});await open(fresh.p);await fresh.p.evaluate(()=>Q14Story.begin(()=>{}));await fresh.p.waitForFunction(()=>Q25Lines.active==='boat',null,{timeout:25000});assert.equal(await fresh.p.evaluate(()=>Q36Canh.active),false);await fresh.p.locator('#q25lines [data-q25=skip]').click();await fresh.p.waitForFunction(()=>Q25Campaign.started(),null,{timeout:25000});await fresh.c.close();console.log('PASS fresh portrait: direct opening and skip');
  const {p,c}=await context({width:1280,height:720});await open(p);await seed(p);
  assert(await p.evaluate(()=>Q25Campaign.gateReady()));await p.evaluate(()=>Q25Campaign.go('gate'));
  await p.waitForFunction(()=>document.querySelector('#hem111')?.dataset.view==='intro',null,{timeout:45000});
  await p.locator('#hem111 [data-do=skip]').click();await p.waitForFunction(()=>document.querySelector('#hem111')?.dataset.view==='fight',null,{timeout:60000});
  await p.evaluate(()=>document.querySelector('#hem111 > iframe').gate22.result(true,50,100));
  await skipLines(p,'regret');assert.equal((await st(p)).gate,true);assert(!p.frames().some(f=>f.url().includes('low-poly')||f.url().includes('dau-di-ban')));console.log('PASS Bảy Móc actual mounted arena, win transition, no Rách Dị Bản');
  await p.evaluate(()=>Q25Campaign.go('copy'));await skipLines(p,'chosen');
  let f=await frame(p,'ban-sao.html');await f.waitForFunction(()=>!!window.Q33Diban&&window.Q31Bong?.active,null,{timeout:60000});
  assert.match(await f.locator('#bong31').innerText(),/Duy/);assert.equal(await f.evaluate(()=>Q25Volatile),true);
  const wallet=await p.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,LD.completed,LD.upgrades]));
  await f.locator('#bong31 .qua').click();await f.waitForFunction(()=>!Q33Diban.talking&&mode==='play'&&!!boss,null,{timeout:30000});assert.match(await f.evaluate(()=>boss.name),/BẢN SAO/);
  await f.evaluate(()=>Q33Diban.end(false));await p.waitForFunction(()=>document.querySelector('#rift11')?.open&&document.querySelector('#rift11')?.textContent.includes('Đánh lại'),null,{timeout:30000});assert.equal((await st(p)).copy,false);
  await p.locator('#rift11 button').filter({hasText:'Đánh lại'}).click();f=await frame(p,'ban-sao.html');await f.waitForFunction(()=>!!window.Q33Diban&&!Q33Diban.talking&&mode==='play'&&!!boss,null,{timeout:60000});
  await f.evaluate(()=>Q33Diban.end(true));await f.waitForFunction(()=>Q31Bong.active,null,{timeout:20000});await f.locator('#bong31 .qua').click();await p.waitForFunction(()=>Q25Campaign.copyDone(),null,{timeout:30000});
  assert.equal(await p.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,LD.completed,LD.upgrades])),wallet);assert.equal((await st(p)).copy,true);await p.locator('#story25 button').filter({hasText:'Nghe Mắt Xanh'}).click();
  await p.waitForFunction(()=>Q25Lines.active==='choice',null,{timeout:30000});for(let i=0;i<20;i++){if(await p.locator('#q25lines [data-q25=rush]').isVisible())break;await p.locator('#q25lines [data-q25=next]').click();}
  await p.locator('#q25lines [data-q25=hold]').click();await hamatxanh(p);await p.waitForFunction(()=>JSON.parse(Q98Save.local.getItem('qt444-mvs25')).picks.includes('hold'),null,{timeout:30000});assert((await st(p)).picks.includes('hold'));console.log('PASS copy actual current world, loss/retry/win, isolated wallet, Mắt Xanh launched and hold recorded');
  await skipLines(p,'hold');await p.locator('#story25 button').filter({hasText:'Thử nhánh còn lại'}).click();
  await p.waitForFunction(()=>Q25Lines.active==='choice',null,{timeout:30000});for(let i=0;i<20;i++){if(await p.locator('#q25lines [data-q25=rush]').isVisible())break;await p.locator('#q25lines [data-q25=next]').click();}
  await p.locator('#q25lines [data-q25=rush]').click();await hamatxanh(p);await p.waitForFunction(()=>JSON.parse(Q98Save.local.getItem('qt444-mvs25')).picks.includes('rush'),null,{timeout:30000});
  await skipLines(p,'rush');assert.equal(await p.evaluate(()=>Q25Awards.collection().full),false,'true ending no longer needs all 21 skins');
  await p.locator('#story25 button').filter({hasText:'Về nhà'}).click();await skipLines(p,'return');
  await hamatxanh(p);await p.waitForFunction(()=>Q25Campaign.owned(),null,{timeout:30000});
  for(let i=0;i<4;i++){await p.waitForFunction(()=>!!Q36Canh.active,null,{timeout:30000});await p.locator('.canh36 [data-do=skip]').click();await p.waitForTimeout(250)}
  await p.waitForFunction(()=>Q25Lines.active==='credits',null,{timeout:30000});await p.locator('#q25lines [data-q25=continue]').click();await p.waitForFunction(()=>Q25Campaign.watched(),null,{timeout:30000});assert(await p.evaluate(()=>Q25Campaign.owned()&&Q25Campaign.watched()));console.log('PASS both choices and True Ending, Mắt Xanh unlock, no wardrobe grind or Ngày 29');
  await c.close();
  const mctx=await context({width:844,height:390});await open(mctx.p);await seed(mctx.p,{gate:true,copy:false,seen:['weeks','heart','star','argue','hien','regret','chosen'],picks:['rush'],branch:'rush'});assert(await mctx.p.evaluate(()=>Q25Campaign.copyDone()));assert.equal(await mctx.p.evaluate(()=>Q25Campaign.gateDone()),true);await mctx.c.close();console.log('PASS migrated landscape profile: no repeat of cleared bosses');
  assert.deepEqual(errors,[]);console.log('PASS no page errors or missing resources in exercised route');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)})

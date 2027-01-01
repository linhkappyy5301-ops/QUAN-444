// Sạp Đồ Nghề — one main-wallet write for stock, sale, gift; keep legacy backup.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const base=process.env.Q444_ROOT||path.resolve(__dirname,'..'),source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(base,'.'+p);if(!f.startsWith(base+path.sep)){r.writeHead(404);return r.end()}fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
(async()=>{
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:695}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc.html':'')+'?khach=1&trial=sapAtomic1504';
 const ready=async()=>{await p.waitForFunction(()=>window.QQuan1500&&window.Q77Acc?.account&&window.QCompass991);await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()})};
 const restart=async()=>{await p.reload({waitUntil:'domcontentloaded'});await ready()};
 const wallet=()=>p.evaluate(()=>({ram:[LD.coins,QQuan1500.stock,QQuan1500.gift],disk:JSON.parse(Q98Save.local.getItem('qt444-living-v1')),legacy:Q98Save.local.getItem(QQuan1500.KEY)}));
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});await ready();
  const legacy=await p.evaluate(()=>{
   const raw=JSON.stringify({co:[6,0,0,0],hang:['000000','','',''],anh:{'ma-lon':2},hangAnh:{'ma-lon':'00'},dem:3,khach:2,qua:'dien'});
   Q98Save.local.setItem(QQuan1500.KEY,raw);delete LD.sapNghe1500;LD.coins=120;
   if(!ldSave())throw Error('Fixture');return raw
  });
  await restart();
  let s=await wallet();assert.deepEqual(s.ram,[120,[6,0,0,0],'dien']);assert.equal(s.legacy,legacy);assert.equal(s.disk.sapNghe1500,undefined);
  await p.evaluate(()=>QQuan1500.enter());await p.tap('[data-mo]');
  await p.waitForFunction(()=>QQuan1500.state.seats.some(x=>x?.m===0&&x.eat<0&&x.t>.3&&x.t<4.5));
  const failure=await p.evaluate(()=>{
   const before=Q98Save.local.getItem('qt444-living-v1'),old=Storage.prototype.setItem;
   try{Storage.prototype.setItem=function(k,v){if(k.endsWith('/qt444-living-v1'))throw Error('QA disk full');return old.call(this,k,v)};document.querySelector('[data-mon="0"]').click()}finally{Storage.prototype.setItem=old}
   return [LD.coins,QQuan1500.stock,QQuan1500.state.coins,before===Q98Save.local.getItem('qt444-living-v1'),LD.sapNghe1500===undefined];
  });
  assert.deepEqual(failure,[120,[6,0,0,0],0,true,true]);
  const success=await p.evaluate(()=>{
   const writes=[],old=Storage.prototype.setItem;
   try{Storage.prototype.setItem=function(k,v){writes.push(k);return old.call(this,k,v)};document.querySelector('[data-mon="0"]').click()}finally{Storage.prototype.setItem=old}
   return [LD.coins,QQuan1500.stock,QQuan1500.state.coins,writes.filter(k=>k.endsWith('/qt444-living-v1')).length,writes.some(k=>k.endsWith('/'+QQuan1500.KEY))];
  });
  assert.deepEqual(success,[125,[5,0,0,0],5,1,false]);s=await wallet();
  assert.equal(s.disk.sapNghe1500.v,1);assert.equal(s.disk.sapNghe1500.khach,3);assert.equal(s.disk.sapNghe1500.hang[0],'00000');assert.equal(s.legacy,legacy);
  await restart();s=await wallet();assert.deepEqual(s.ram,[125,[5,0,0,0],'dien']);assert.equal(s.legacy,legacy);
  const gift=await p.evaluate(()=>{
   const p=Storage.prototype.setItem,raw=Q98Save.local.getItem('qt444-living-v1');let blocked=false;
   try{Storage.prototype.setItem=function(k,v){if(k.endsWith('/qt444-living-v1'))throw Error('QA disk full');return p.call(this,k,v)};blocked=!QQuan1500.take()&&QQuan1500.gift==='dien'&&raw===Q98Save.local.getItem('qt444-living-v1')}finally{Storage.prototype.setItem=p}
   return [blocked,QQuan1500.take(),QQuan1500.take(),QQuan1500.gift];
  });
  assert.deepEqual(gift,[true,true,false,'']);
  // Return from Tiêu Bản Chiến uses the same main save and must preserve stock.
  await p.tap('#tbcTitle444');await p.waitForURL(/tieu-ban-chien/);await p.waitForSelector('.homeMoney444');
  assert.equal(await p.evaluate(()=>TBCUI.kho.ketQua('sap-test','ca-phe',0).ok),true);
  await p.tap('[data-tbc-return]');await p.waitForURL(/\/11\/index.html/);await ready();s=await wallet();
  assert.deepEqual(s.ram,[155,[5,0,0,0],'']);assert.equal(s.legacy,legacy);
  // An old tab / account must not overwrite a newer balance or use old stock.
  const conflict=await p.evaluate(()=>{
   const key='qt444-living-v1',a=JSON.parse(Q98Save.local.getItem(key)),b={...a,coins:a.coins+100};Q98Save.local.setItem(key,JSON.stringify(b));QQuan1500.add([1,0,0,0],[]);
   const disk=JSON.parse(Q98Save.local.getItem(key));return [LD.coins,QQuan1500.stock,disk.coins,disk.sapNghe1500.co]
  });
  assert.deepEqual(conflict,[155,[5,0,0,0],255,[5,0,0,0]]);
  await restart();
  const owner=await p.evaluate(()=>{
   const key='qt444-tk77-v1',old=Q98Save.local.getItem(key),registry=JSON.parse(old),before=Q98Save.local.getItem('qt444-living-v1');
   if(!registry.cur)throw Error('Missing test account');
   Q98Save.local.setItem(key,JSON.stringify({...registry,cur:'qa-other@invalid.example'}));
   try{QQuan1500.add([1,0,0,0],[]);return [LD.coins,QQuan1500.stock,before===Q98Save.local.getItem('qt444-living-v1')]}finally{Q98Save.local.setItem(key,old)}
  });
  assert.deepEqual(owner,[255,[5,0,0,0],true]);assert.deepEqual(errors,[]);
  console.log('PASS Sạp: migrate once, one-write sale, disk-full rollback, reload, gift one-time, card wallet, stale tab and account guard');
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

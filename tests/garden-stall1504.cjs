// Vườn → Sạp private pilot. Actual UI collect, send, sell; artificial fed pen fixture.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const base=process.env.Q444_ROOT||path.resolve(__dirname,'..'),source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(base,'.'+p);if(!f.startsWith(base+path.sep)){r.writeHead(404);return r.end()}fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
(async()=>{
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:699}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc.html':'')+'?reviewQA=1&khach=1&trial=';
 const ready=async()=>{await p.waitForFunction(()=>window.QQuan1500&&window.QVuon444&&window.Q77Acc?.account&&window.QCompass991);await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro(true);for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()})};
 const goto=async trial=>{await p.goto(url+trial,{waitUntil:'domcontentloaded'});await ready()};
 const restart=async()=>{await p.reload({waitUntil:'domcontentloaded'});await ready()};
 const shot=async key=>{if(process.env.Q444_GARDEN_STALL_SHOT)await p.screenshot({path:process.env.Q444_GARDEN_STALL_SHOT+'-'+key+'.png'})};
 const fit=async (label,sizes=[{width:320,height:568},{width:844,height:390},{width:1280,height:800},{width:390,height:699}])=>{
  for(const size of sizes){
   await p.setViewportSize(size);await p.waitForTimeout(200);
   const rects=await p.evaluate(()=>{
    const box=document.querySelector('#ben444').getBoundingClientRect();
    return [...document.querySelectorAll('#ben444 .gardentools button:not([hidden]),#ben444 .gardentools output')].filter(n=>n.getClientRects().length).map(n=>{
     const b=n.getBoundingClientRect(),range=document.createRange();range.selectNodeContents(n);
     return {name:n.textContent,inside:b.left>=box.left-1&&b.right<=box.right+1&&b.top>=box.top-1&&b.bottom<=box.bottom+1&&b.left>=-1&&b.right<=innerWidth+1&&b.top>=-1&&b.bottom<=innerHeight+1,text:[...range.getClientRects()].every(t=>t.left>=b.left-1&&t.right<=b.right+1&&t.top>=b.top-1&&t.bottom<=b.bottom+1),scroll:n.scrollWidth-n.clientWidth};
    });
   });
   assert.ok(rects.some(r=>r.name==='Gửi Sạp'||r.name.includes('Đã gửi 1 món')),JSON.stringify(rects));assert.ok(rects.every(r=>r.inside&&r.text&&r.scroll<=1),JSON.stringify({label,size,rects}));
   await shot(label+'-'+size.width);
  }
 };
 const view=()=>p.evaluate(()=>[LD.coins,LD.crystals,LD.ben444.garden.ranch[1].goods,QQuan1500.stock,LD.ben444.garden.growTurn]);
 try{
  await goto('garden-control1504');assert.equal(await p.evaluate(()=>QQuan1500.gardenQuote('cua-kim-sat')),null);
  await goto('gardenflow1504');
  const maps=await p.evaluate(()=>['cua-kim-sat','ma-ao-mua','ho-kim-giay'].map(id=>QQuan1500.gardenQuote(id)));
  assert.deepEqual(maps,[{i:1,name:'Nón mai',can:true},{i:0,name:'Đèn nhớt',can:true},null]);
  const before=await p.evaluate(()=>{
   const legacy=JSON.stringify({co:[0,0,0,0],anh:{},hang:['','','','']});
   Q98Save.local.setItem(QQuan1500.KEY,legacy);
   const s={v:1,garden:QVuon444.recover(null)},b=s.garden.ranch[1];
   Object.assign(b,{species:'cua-kim-sat',count:3,fed:true,due:0,goods:0});
   if(!QReview444.commitPatch({ben444:s}))throw Error('seed');
   return [LD.coins,LD.crystals,legacy];
  });
  await p.tap('#gardenTitle444');await p.waitForSelector('#ben444[open] .beds444');
  await p.tap('.farmHop button:nth-of-type(2)');await p.waitForFunction(()=>document.querySelector('#ben444 .beds444').dataset.pose.endsWith(',18'));
  await p.waitForFunction(()=>document.querySelector('#ben444 [data-ben=do]').textContent==='Thu sản phẩm');
  await p.tap('#ben444 [data-ben=do]');await p.waitForFunction(()=>LD.ben444.garden.ranch[1].goods===3);
  const initial=await view();assert.deepEqual(initial,[before[0],before[1],3,[0,0,0,0],1]);
  await p.waitForFunction(()=>document.querySelector('#ben444 [data-ben=alt]').textContent==='Gửi Sạp');
  await p.waitForTimeout(380);await shot('chuong');await fit('chuong-fit');
  const fake=await p.evaluate(()=>{
   const stock=QQuan1500.stageGardenTransfer('cua-kim-sat');
   return QReview444.commitPatch({ben444:structuredClone(LD.ben444),sapNghe1500:stock});
  });assert.equal(fake,false);
  const fail=await p.evaluate(()=>{
   const before=Q98Save.local.getItem('qt444-living-v1'),set=Storage.prototype.setItem;
   try{Storage.prototype.setItem=function(k,v){if(k.endsWith('/qt444-living-v1'))throw Error('disk full');return set.call(this,k,v)};document.querySelector('#ben444 [data-ben=alt]').click()}finally{Storage.prototype.setItem=set}
   return [before===Q98Save.local.getItem('qt444-living-v1'),LD.ben444.garden.ranch[1].goods,QQuan1500.stock,LD.sapNghe1500===undefined];
  });
  assert.deepEqual(fail,[true,3,[0,0,0,0],true]);
  for(let i=0;i<3;i++){
   const size=[{width:320,height:568},{width:844,height:390},{width:1280,height:800}][i];await p.setViewportSize(size);await p.waitForTimeout(200);
   await p.tap('#ben444 [data-ben=alt]');await p.waitForFunction(i=>LD.ben444.garden.ranch[1].goods===2-i,i);
   assert.deepEqual(await view(),[before[0],before[1],2-i,[0,i+1,0,0],1]);
   await p.waitForFunction(()=>/Đã gửi 1 món/i.test(document.querySelector('#ben444 .gardentools output')?.textContent||''));
   await fit('feedback',[size]);if(i===0)await shot('gui-sap');
  }
  await p.setViewportSize({width:390,height:699});
  assert.equal(await p.evaluate(()=>Q98Save.local.getItem(QQuan1500.KEY)),before[2]);
  assert.equal(await p.evaluate(()=>LD.sapNghe1500.hang[1]),'000');
  assert.equal(await p.locator('#ben444 [data-ben=alt]').innerText().catch(()=>'' )==='Gửi Sạp'&&await p.locator('#ben444 [data-ben=alt]').isVisible(),false);
  const stale=await p.evaluate(()=>{const b=structuredClone(LD.ben444),w={coins:LD.coins};return QVuon444.action(b,'ben444:garden:v1:2','ranch-send',18,1,w)});
  assert.equal(stale,false);
  await p.tap('#ben444 [data-ben=back]');await restart();assert.deepEqual(await view(),[before[0],before[1],0,[0,3,0,0],1]);
  await p.tap('#jobsTitle444');await p.tap('#jobTitle444quan');await p.waitForSelector('[data-mo]');
  assert.equal(await p.locator('#quan1500 [data-mon="1"] span').innerText(),'×3');await shot('sap');
  await p.tap('[data-mo]');await p.waitForFunction(()=>QQuan1500.state.seats.some(x=>x?.m===1&&x.eat<0&&x.t>.4));
  await p.tap('#quan1500 [data-mon="1"]');
  const sold=await p.evaluate(()=>[QQuan1500.state.served,QQuan1500.state.coins,LD.coins,QQuan1500.stock,LD.sapNghe1500.khach,LD.sapNghe1500.hang[1]]);
  assert.equal(sold[0],1);assert.equal(sold[2],before[0]+sold[1]);assert.ok(sold[1]===3||sold[1]===5);assert.deepEqual(sold.slice(3),[[0,2,0,0],1,'00']);
  await shot('sold');await p.tap('#quan1500 .q15x');await restart();assert.deepEqual(await view(),[before[0]+sold[1],before[1],0,[0,2,0,0],1]);
  const cap=await p.evaluate(()=>{
   QQuan1500.add([0,99,0,0],[]);const b=structuredClone(LD.ben444);b.garden.ranch[1].goods=1;
   const q=QQuan1500.gardenQuote('cua-kim-sat');const w={coins:LD.coins};
   return [q.can,QQuan1500.stock[1],QVuon444.action(b,'ben444:garden:v1:'+(b.garden.rev+1),'ranch-send',18,1,w),b.garden.ranch[1].goods,w.sapNghe1500??null];
  });assert.deepEqual(cap,[false,99,false,1,null]);
  assert.deepEqual(errors,[]);
  console.log('PASS garden-stall1504 · actual collect/transfer/sale · default-off · only approved maps · atomic rollback · stale receipt · no duplicate sale · cap · reload');
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

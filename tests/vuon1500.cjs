// Bản gom và nguồn đều phải vào được vườn từ menu khi thiếu ảnh hoặc bộ trang phục còn tải.
// node tests/vuon1500.cjs [--source]
'use strict';
const {chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.env.Q444_ROOT||path.resolve(__dirname,'..');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mjs':'text/javascript','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const source=process.argv.includes('--source')||process.env.Q444_SOURCE;
let hits=0,hold=true,reject=false;
const pending=[];
const server=http.createServer((req,res)=>{
 const raw=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+decodeURIComponent(raw)+(raw.endsWith('/')?'index.html':''));
 if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return}
 const send=()=>fs.readFile(file,(error,data)=>{
  res.writeHead(error?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':file.endsWith('farm-estate1452.webp')?'no-store':'max-age=600'});res.end(data);
 });
 if(file.endsWith('farm-estate1452.webp')){
  hits++;
  if(reject){res.writeHead(503);res.end();return}
  if(hold){pending.push(send);return}
 }
 send();
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const page=await browser.newPage({viewport:{width:390,height:700},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(30000);
  const url='http://127.0.0.1:'+server.address().port+'/11/'+(source?'goc.html':'')+'?khach=1';
  const open=async()=>{
   await page.goto(url,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>window.QBen444&&window.Q75&&window.QFarm1445&&window.Q16Skins&&window.Q14Story);
   await page.evaluate(()=>{
    performance.setResourceTimingBufferSize(4096);
    Q14Story.skipIntro(true);for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();
    // Mô phỏng kho trang phục còn tải, vẫn dùng hoạt ảnh thật.
    window.Q16Skins={...Q16Skins,ready:new Promise(()=>{})};
   });
   await page.tap('#gardenTitle444');
   await page.waitForSelector('#ben444[open] .beds444[data-estate=preview1452]');
   assert.equal(await page.locator('#ben444 .stationB:not([hidden])').count(),22);
  };
  const save=()=>page.evaluate(()=>JSON.stringify(QBen444.snapshot()));
  const full=()=>page.waitForSelector('#ben444[open] .beds444[data-estate=painted1452]');
  await open();const before=await save();
  await page.tap('.farmHop button:first-of-type');
  await page.waitForFunction(()=>document.querySelector('#ben444 .beds444').dataset.pose.endsWith(',11'));
  await page.waitForSelector('[data-ben=do]:enabled');
  assert.equal(hits,1);
  hold=false;for(const send of pending.splice(0))send();
  await full();assert.equal(await save(),before);
  await page.setViewportSize({width:844,height:390});await page.tap('[data-ben=focus]');
  await page.waitForSelector('.beds444[data-view=map]');await page.tap('[data-ben=back]');
  await page.waitForSelector('#ben444[open]',{state:'detached'});await page.tap('#gardenTitle444');await full();
  assert.equal(hits,1,'mở lại không tải lại nền');assert.equal(await save(),before);
  reject=true;await page.setViewportSize({width:390,height:700});await open();
  await page.tap('.farmHop button:nth-of-type(2)');await page.waitForFunction(()=>document.querySelector('#ben444 .beds444').dataset.pose.endsWith(',18'));
  await page.waitForFunction(()=>performance.getEntriesByType('resource').filter(e=>e.name.endsWith('farm-estate1452.webp')).length===2);
  assert.equal(hits,3,'lỗi tải chỉ tự thử thêm một lần');
  reject=false;await page.evaluate(()=>window.dispatchEvent(new Event('online')));await full();assert.equal(hits,4);
  assert.deepEqual(errors,[]);console.log('PASS vuon1500 · vào vườn, 22 điểm, chạm khi tải, xoay máy, mở lại, lỗi ảnh, có mạng trở lại, giữ dữ liệu');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

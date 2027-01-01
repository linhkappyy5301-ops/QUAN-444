// Chuyện riêng của điện thoại (14.7.9). node tests/xk-iphone1479.cjs [--source]
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(err?'':data)});
});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||process.env.CHROMIUM,args:['--no-sandbox','--mute-audio']});
 const errors=[];
 try{
  const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:1}),p=await c.newPage();
  p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));
  const ready=()=>p.waitForFunction(()=>window.QIphone1479&&window.QPho143&&window.Q14Story&&window.QCompass991);
  await p.goto(`http://127.0.0.1:${srv.address().port}/${entry}?khach=1`,{waitUntil:'domcontentloaded'});await ready();
  const before=await p.evaluate(()=>Q98Save.local.getItem('qt444-living-v1'));
  await p.evaluate(()=>toggleMute());await p.reload({waitUntil:'domcontentloaded'});await ready();
  assert.equal(await p.evaluate(()=>mute),true,'nhớ tắt tiếng');
  await p.evaluate(()=>toggleMute());assert.equal(await p.evaluate(()=>Q98Save.local.getItem(QIphone1479.KEY)),null,'mở tiếng thì bỏ ghi nhớ');
  const touch=(sel,x)=>p.evaluate(([s,x])=>{const el=document.querySelector(s),e=new TouchEvent('touchstart',{bubbles:true,cancelable:true,touches:[new Touch({identifier:1,target:el,clientX:x,clientY:500})]});el.dispatchEvent(e);return e.defaultPrevented},[sel,x]);
  assert.equal(await touch('#game',4),false,'ngoài trận không chặn vuốt mép');
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();QDo99.enter(true)});await p.waitForTimeout(2500);
  assert.equal(await touch('#doCanvas',4),true,'trong phố chặn vuốt mép');
  assert.equal(await touch('#doCanvas',200),false,'giữa màn chạm bình thường');
  assert.ok(before===null||typeof before==='string');
  assert.deepEqual(errors,[]);console.log('PASS xk-iphone1479');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

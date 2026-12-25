// node tests/gon137.cjs · 13.7: link cũ dẫn đúng, hồ sơ cũ còn nguyên, bản gom chạy như bản rời, tấm nền dùng lại.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0].replace(/\/$/,'/index.html'))),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0].replace(/\/$/,'/index.html'))]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/index.html?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await(await b.newContext({viewport:{width:900,height:600}})).newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  const goc='http://localhost:'+srv.address().port;let soFile=0;p.on('request',q=>{if(['script','stylesheet'].includes(q.resourceType()))soFile++});await p.goto(url);await p.waitForFunction(()=>globalThis.Q11&&globalThis.Q30Coach&&Q39Tai.con===0,null,{timeout:90000});await p.evaluate(()=>Q15Team.ready);
  assert.ok(soFile<20,'số file code phải ít: '+soFile);
  const ten=()=>Object.getOwnPropertyNames(window).filter(k=>k!=='Q37'&&!/^\d+$/.test(k)).sort().join();
  const gom=await p.evaluate(ten),roi=await(await b.newContext({viewport:{width:900,height:600}})).newPage();
  await roi.goto(goc+'/11/goc.html?khach=1');await roi.waitForFunction(()=>globalThis.Q11&&globalThis.Q30Coach&&Q39Tai.con===0,null,{timeout:90000});
  assert.equal(gom,await roi.evaluate(ten),'bản gom và bản rời phải có cùng các biến chung');
  // tấm nền phố: đổi khu vẫn là một tấm
  const tam=await p.evaluate(async()=>{const P=CanvasRenderingContext2D.prototype,f=P.drawImage,S=new Set();P.drawImage=function(im){if(im instanceof HTMLCanvasElement&&im.width*im.height>1.8e6&&this===ctx)S.add(im);return f.apply(this,arguments)};
   for(const th of [0,1,4]){document.querySelectorAll('dialog[open]').forEach(d=>d.close());const c={...ldMake('A',0),evt:'none',boss:false,theme:th};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c);for(let i=0;i<60&&mode!=='play';i++)await new Promise(r=>setTimeout(r,200));await new Promise(r=>setTimeout(r,1500))}
   P.drawImage=f;return S.size});
  assert.equal(tam,1,'chỉ một tấm nền lớn cho mọi khu, đang có '+tam);
  // lối vào cũ
  for(const l of ['/','/98/','/choi/','/tai/?app=1']){
   const x=await b.newContext(),q=await x.newPage();await q.goto(goc+l);await q.waitForURL(/\/11\/(\?|$)/,{timeout:20000});
   await x.close();
   const y=await b.newContext();await y.addInitScript(()=>{if(!localStorage.getItem('qt444-living-v1'))localStorage.setItem('qt444-living-v1','{"coins":444}')});
   const r=await y.newPage();await r.goto(goc+l);await r.waitForTimeout(400);assert.ok(!/\/11\//.test(r.url()),'có hồ sơ cũ thì phải hỏi: '+l);
   assert.equal(await r.locator('main a:visible').count(),2);assert.equal(await r.evaluate(()=>localStorage.getItem('qt444-living-v1')),'{"coins":444}');
   for(const h of await r.locator('main a').evaluateAll(a=>a.map(x=>x.href)))assert.equal((await r.request.get(h)).status(),200,h);
   await y.close();
  }
  assert.deepEqual(loi,[]);console.log('gon137: đạt, file code',soFile);
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

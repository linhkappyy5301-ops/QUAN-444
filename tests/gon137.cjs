// node tests/gon137.cjs · 13.7: link cũ dẫn đúng, hồ sơ cũ không bị đụng, bản gom chạy như bản rời, tấm nền dùng lại.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0].replace(/\/$/,'/index.html'))),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0].replace(/\/$/,'/index.html'))]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/index.html?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await(await b.newContext({viewport:{width:900,height:600}})).newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  // Install before v39-tai.js saves drawImage. Its deferred loader restores
  // that original method as the last images drain, which would remove a late probe.
  await p.addInitScript(()=>{
   const P=CanvasRenderingContext2D.prototype,raw=P.drawImage;
   const meter={running:false,plates:new Set(),hits:0};
   Object.defineProperty(P,Symbol.for('q444.plates'),{value:meter});
   P.drawImage=function(im){
    if(meter.running&&this.canvas.id==='game'&&im instanceof HTMLCanvasElement&&im.width*im.height>1.8e6){
     meter.plates.add(im);meter.hits++;
    }
    return raw.apply(this,arguments);
   };
  });
  const goc='http://localhost:'+srv.address().port;const code=new Set(),demRoi=new Set(),dem=s=>q=>{if(['script','stylesheet'].includes(q.resourceType()))s.add(new URL(q.url()).pathname.split('/').pop())};p.on('request',dem(code));await p.goto(url);await p.waitForFunction(()=>globalThis.Q11&&globalThis.Q30Coach&&Q39Tai.con===0,null,{timeout:90000});await p.evaluate(()=>(window.Q39Tai?.goi?.(),Q15Team.ready));
  const ten=()=>Object.getOwnPropertyNames(window).filter(k=>k!=='Q37'&&!/^\d+$/.test(k)).sort().join();
  const gom=await p.evaluate(ten),roi=await(await b.newContext({viewport:{width:900,height:600}})).newPage();roi.on('request',dem(demRoi));
  await roi.goto(goc+'/11/goc.html?khach=1');await roi.waitForFunction(()=>globalThis.Q11&&globalThis.Q30Coach&&Q39Tai.con===0,null,{timeout:90000});
  assert.equal(gom,await roi.evaluate(ten),'bản gom và bản rời phải có cùng các biến chung');
  // Chỉ những file tự hỏi địa chỉ của mình mới được tải lẻ, còn lại phải nằm trong gói.
  assert.deepEqual([...code].filter(f=>!/^gom-\d+\.(js|css)$/.test(f)).sort(),['district.js','generate.js','v10-preview.js','v35-tieng.js'],'file tải lẻ ngoài gói');
  assert.ok([...code].filter(f=>f.endsWith('.js')).length<=7,'số file js phải ít');
  assert.ok(code.size*10<=demRoi.size,'bản gom phải tải ít hơn bản rời ít nhất 10 lần: '+code.size+' / '+demRoi.size);
  // tấm nền phố: đổi khu vẫn là một tấm
  await roi.close();await p.bringToFront();
  const tam=await p.evaluate(async()=>{
   const meter=ctx[Symbol.for('q444.plates')];meter.running=true;
   try{
    for(const th of [0,1,4]){
     document.querySelectorAll('dialog[open]').forEach(d=>d.close());
     const c={...ldMake('A',0),evt:'none',boss:false,theme:th};
     Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c);
     for(let i=0;i<60&&mode!=='play';i++)await new Promise(r=>setTimeout(r,200));
     if(mode!=='play')throw Error('Chưa vào trận khu '+th);
     const before=meter.hits;
     for(let k=0;k<100&&before===meter.hits;k++)await new Promise(r=>setTimeout(r,100));
     if(meter.hits===before)throw Error('Không thấy tấm nền khu '+th);
    }
    return meter.plates.size;
   }finally{meter.running=false}
  });
  assert.equal(tam,1,'chỉ một tấm nền lớn cho mọi khu, đang có '+tam);
  // lối vào cũ
  for(const l of ['/','/98/','/choi/','/tai/?app=1']){
   const x=await b.newContext(),q=await x.newPage();await q.goto(goc+l);await q.waitForURL(/\/11\/(\?|$)/,{timeout:20000});
   await x.close();
   const y=await b.newContext(),r=await y.newPage();await r.goto(goc+'/11/choi/assets/duy-face.png');await r.evaluate(()=>localStorage.setItem('qt444-living-v1','{"coins":444}'));
   await r.goto(goc+l);await r.waitForURL(/\/11\/(\?|$)/,{timeout:20000});assert.equal(await r.evaluate(()=>{const f=document.createElement('iframe');f.src='/11/choi/assets/duy-face.png';document.body.append(f);return new Promise(d=>f.onload=()=>d(f.contentWindow.localStorage.getItem('qt444-living-v1')))}),'{"coins":444}','hồ sơ cũ không được bị đụng tới');
   await y.close();
  }
  assert.deepEqual(loi,[]);console.log('gon137: đạt, file code',code.size,'/',demRoi.size);
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

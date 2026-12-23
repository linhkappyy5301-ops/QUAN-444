// node tests/doithuong118.cjs · 11.8: ba lần ghé hàng xôi rồi tối ngoài hiên phải tới trước cổng, đúng thứ tự, và không còn mày/tao giữa Duy với anh Dũng.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 // Lời của anh Dũng (a, dung) không được có mày, tao, tụi bây.
 for(const f of ['v25-lines.js','v34-canh-cong.js','v35-chong-cong.js','v36-doi-thuong.js','v33-diban.js']){
  const t=fs.readFileSync(path.join(root,'11/choi',f),'utf8');
  for(const m of t.matchAll(/'a!? ([^']+)'|\['a','([^']+)'\]|w:'dung',t:'([^']+)'/g)){if(f==='v34-canh-cong.js'&&!t.slice(t.indexOf('rach(f)')).includes(m[0]))continue;assert(!/(^|[^\p{L}])(mày|tao|tụi bây)(?!\p{L})/iu.test(m[1]||m[2]||m[3]),f+': '+m[0])}
 }
 await new Promise(d=>srv.listen(0,d));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await(await b.newContext({viewport:{width:1100,height:620}})).newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))errors.push(r.status()+' '+r.url())});
  const mo=async()=>{await p.goto('http://localhost:'+srv.address().port+'/11/index.html?khach');await p.waitForFunction(()=>globalThis.Q11&&globalThis.Q36Canh&&globalThis.Q30Coach,null,{timeout:60000});await p.waitForTimeout(1000)};
  await mo();
  const seen=[];
  for(let n=1;n<=8;n++){
   await p.evaluate(n=>{Q25Campaign.start();const L=Q98Save.local,s=JSON.parse(L.getItem('qt444-mvs25'));Object.assign(s,{started:true,round:n,next:99,star:99,fell:false});for(const k of ['weeks','heart'])if(!s.seen.includes(k))s.seen.push(k);L.setItem('qt444-mvs25',JSON.stringify(s))},n);
   await mo();await p.evaluate(()=>Q25Campaign.island());await p.waitForTimeout(400);
   const id=await p.evaluate(()=>Q36Canh.active?document.querySelector('.canh36 .band111 b').textContent:'');
   if(id){seen.push(id);await p.click('.canh36 [data-do=skip]');await p.waitForTimeout(150);assert.equal(await p.evaluate(()=>Q36Canh.active),false)}
  }
  assert.deepEqual(seen,['Đếm lộn','Mưa','Tên']);
  assert.deepEqual(errors,[]);console.log('đời thường 11.8 ✓');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

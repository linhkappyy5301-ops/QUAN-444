// node tests/net133.cjs · 13.3: bản nét chỉ tải khi cảnh cần, dáng nào vẽ bằng bản nét cũng khớp bản gốc, mất tệp thì về tranh gốc.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 await new Promise(d=>srv.listen(0,d));const goc='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const mo=async chan=>{const p=await(await b.newContext({viewport:{width:1000,height:600}})).newPage(),loi=[],net=[];p.on('pageerror',e=>loi.push(e.message));p.on('request',r=>/net40\//.test(r.url())&&net.push(r.url()));
  if(chan)await p.route(/net40\//,r=>r.fulfill({status:404,body:''}));
  await p.goto(goc+'/11/index.html');await p.waitForFunction(()=>globalThis.Q30Coach,null,{timeout:60000});await p.waitForFunction(()=>Q39Tai.con===0,null,{timeout:90000});await p.evaluate(()=>(window.Q39Tai?.goi?.(),Q15Team.ready));return {p,loi,net}};
 try{
  const {p,loi,net}=await mo(false);
  assert.deepEqual(net,[],'mở game không tải bản nét');
  const kq=await p.evaluate(async()=>{
   const that=Q40Net,cv=document.createElement('canvas');cv.width=1100;cv.height=1100;const c=cv.getContext('2d',{willReadFrequently:true});
   const nho=document.createElement('canvas');nho.width=nho.height=110;const n=nho.getContext('2d',{willReadFrequently:true});
   const ve=(o,on)=>{globalThis.Q40Net=on?that:undefined;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1100,1100);c.translate(550,1000);Q15Team.draw(c,{height:850,time:1.3,...o});n.clearRect(0,0,110,110);n.drawImage(cv,0,0,110,110);return n.getImageData(0,0,110,110).data};
   const ra=[];for(const w of [{i:0},{i:0,evo:true},{i:1},{i:2},{i:0,mood:'buon'},{i:1,mood:'buon'},{i:2,mood:'buon'}]){
    for(let q=0;q<100;q++){ve(w,false);ve(w,true);await new Promise(r=>setTimeout(r,60))}
    for(const m of [{},{still:true},{move:'walk',cycle:.3,step:3},{move:'run',cycle:.7,step:9},{move:'attack',progress:.4},{move:'hit',progress:.2}]){const x=Uint8ClampedArray.from(ve({...w,...m},false)),y=ve({...w,...m},true);let s=0,t=0;for(let k=0;k<x.length;k++){s+=Math.abs(x[k]-y[k]);t+=k%4===3&&x[k]>99}ra.push([JSON.stringify({...w,...m}),s/t/4,t])}
   }
   globalThis.Q40Net=that;return ra});
  for(const [ten,lech,diem] of kq){assert.ok(diem>400,ten+' vẽ ra người');assert.ok(lech>0&&lech<9,ten+' lệch '+lech.toFixed(1))}
  assert.ok(net.length>=7,'bản nét được dùng: '+net.length);
  const truoc=net.length;await p.evaluate(()=>{const c=document.createElement('canvas').getContext('2d');Q15Team.draw(c,{i:0,height:75})});assert.equal(net.length,truoc,'vẽ nhỏ không gọi bản nét');
  const phong=await p.evaluate(async()=>{const o=[];for(const f of ['v10-private/market.webp','v10-private/pho.webp','v10-private/drain.webp','v10-private/forge.webp','mx/stage/quay.webp','mx/stage/floodgate.webp']){let im;for(let i=0;i<200&&!(im=Q40Net(f));i++)await new Promise(r=>setTimeout(r,50));const g=new Image();g.src=f;await g.decode();o.push([f,im?.naturalWidth/g.naturalWidth,im?.naturalWidth/im?.naturalHeight-g.naturalWidth/g.naturalHeight])}return o});
  for(const [f,k,ti] of phong){assert.ok(k>=2,f+' lớn hơn gốc');assert.ok(Math.abs(ti)<.01,f+' giữ tỉ lệ')}
  assert.deepEqual(loi,[]);
  const m=await mo(true),con=await m.p.evaluate(async()=>{for(let i=0;i<10;i++){Q40Net('v10-private/pho.webp');await new Promise(r=>setTimeout(r,60))}const c=document.createElement('canvas');c.width=c.height=900;const g=c.getContext('2d');g.translate(450,850);return [Q40Net('v10-private/pho.webp'),Q15Team.draw(g,{i:0,height:800})]});
  assert.deepEqual(con,[null,true],'mất tệp thì vẽ bằng tranh gốc');assert.deepEqual(m.loi,[]);
  console.log('net133 qua',Math.max(...kq.map(x=>x[1])).toFixed(1));
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

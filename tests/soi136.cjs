// node tests/soi136.cjs · 13.6: dáng ngồi, cư dân khắc lại khi phóng to, mọi cảnh truyện vẽ không lỗi.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/index.html?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await(await b.newContext({viewport:{width:900,height:600}})).newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  await p.goto(url);await p.waitForFunction(()=>globalThis.Q11&&globalThis.Q30Coach&&Q39Tai.con===0,null,{timeout:90000});await p.evaluate(()=>(window.Q39Tai?.goi?.(),Q15Team.ready));
  const ra=await p.evaluate(async()=>{
   const o={},ve=f=>{const c=document.createElement('canvas');c.width=c.height=300;const g=c.getContext('2d',{willReadFrequently:true});g.translate(150,280);f(g);return g.getImageData(0,0,300,300).data},cao=d=>{for(let y=0;y<300;y++)for(let x=0;x<300;x++)if(d[(y*300+x)*4+3]>90)return 280-y};
   for(const i of [0,1,2]){const h=s=>cao(ve(g=>Q73Rig.draw(g,{i,skin:'original',height:200,move:'idle',time:0,cycle:0,run:0,progress:0,step:0,sit:s})));o[i]=[h(''),h('ngoi'),h('quy')]}
   // cùng một người, vẽ to phải có nhiều chi tiết hơn tấm nhỏ kéo giãn
   const net=(d,n=0)=>{for(let i=4;i<d.length;i+=4)if(Math.abs(d[i]-d[i-4])>46)n++;return n};
   const to=ve(g=>V10Residents.draw(g,0,0,260,27,0)),nho=ve(g=>{const c=document.createElement('canvas');c.width=90;c.height=100;const q=c.getContext('2d');q.translate(45,95);V10Residents.draw(q,0,0,80,27,0);g.drawImage(c,-146,-309,292,325)});
   o.net=[net(to),net(nho)];return o});
  console.log(JSON.stringify(ra));
  for(const i of [0,1,2]){assert.ok(ra[i][1]<ra[i][0]*.93,'ngồi phải thấp hơn đứng: '+i);assert.ok(ra[i][2]<ra[i][0]*.93,'quỳ phải thấp hơn đứng: '+i)}
  assert.ok(ra.net[0]>ra.net[1],'cư dân vẽ to phải nét hơn');
  for(const id of ['xoi1','hien','sao','sao2','n24','n29b','mo']){
   await p.evaluate(i=>{window.__x=0;Q36Canh.play(i,()=>window.__x=1)},id);
   for(let k=0;k<4;k++){await p.waitForTimeout(260);await p.keyboard.press('Enter')}
   const sang=await p.evaluate(()=>{const c=document.querySelector('.canh36 canvas');if(!c)return 99;const e=document.createElement('canvas');e.width=e.height=20;const g=e.getContext('2d');g.drawImage(c,0,0,20,20);return g.getImageData(0,0,20,20).data.reduce((a,b,i)=>i%4===3?a:a+b,0)/1200});
   if(id!=='mo')assert.ok(sang>4,id+' đen thui: '+sang);await p.evaluate(()=>Q36Canh.close?.());await p.waitForTimeout(250)}
  assert.deepEqual(loi,[]);
  console.log('soi136: đạt');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

// node tests/sua134.cjs · 13.4: lớp ánh sáng không che bản đồ đảo, máy cảm ứng mặc định tắt lớp đó, người và hóa thân trong tủ đồ cùng tỉ lệ.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/index.html?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const p=await(await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true})).newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  const mo=async()=>{await p.goto(url);await p.waitForFunction(()=>globalThis.Q11&&globalThis.Q30Coach,null,{timeout:60000});await p.waitForTimeout(1200)};
  await mo();
  assert.deepEqual(await p.evaluate(()=>[Q38Sang.che,document.getElementById('toggle-anhsang').checked]),['off',false],'điện thoại mặc định tắt');
  assert.deepEqual(await p.evaluate(()=>{const o=document.getElementById('toggle-anhsang');o.click();return [Q38Sang.che,localStorage.getItem('q444-gpu-v1'),Q38Sang.nac]}),['bat','bat',1],'tự bật thì lưu và bắt đầu ở nấc nhẹ');
  await p.evaluate(()=>{Q25Campaign.start();const L=Q98Save.local,s=JSON.parse(L.getItem('qt444-mvs25'));Object.assign(s,{started:true,watched:true,won:true,picks:['rush','hold'],gate:true,seen:['weeks']});L.setItem('qt444-mvs25',JSON.stringify(s));L.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));LD.completed=12;ldSave()});
  await mo();await p.evaluate(()=>{Q38Sang.chon('on');Q72Life.open(true);for(let k=0;k<4;k++)document.querySelectorAll('dialog[open]:not(#life72)').forEach(d=>d.close())});
  await p.waitForSelector('.isle10 .harbour10 img',{timeout:30000});await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(()=>{const c=document.getElementById('sang38');return !!c&&c.style.display==='block'}),false,'ánh sáng bật cũng không che bản đồ đảo');
  await p.evaluate(()=>{Q38Sang.chon('off');document.querySelectorAll('dialog[open]').forEach(d=>d.close());const K=Q30Khung;window.cao={};globalThis.Q30Khung={...K,stage:(cv,key,a,r,o)=>K.stage(cv,key,(c,k)=>{cao[key]=k/cv.height;return a(c,k)},r,o)}});
  for(const id of ['thien-menh-anh-hung','ben-cang','thien-dieu-xuan-ve','tiet-thanh-minh'])for(const dang of ['idle','attack']){
   await p.evaluate(([id,d])=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());Q444Skins.open(id);document.querySelector('.skinMoves444 [data-move='+d+']').click();cao={}},[id,dang]);await p.waitForTimeout(1500);
   const k=await p.evaluate(id=>Object.entries(cao).filter(([n])=>n.includes(id)).map(x=>x[1]),id);
   assert.equal(k.length,2,id+' đủ hai dạng');assert.ok(Math.abs(k[0]-k[1])<.005,id+' '+dang+' lệch tỉ lệ '+k);assert.ok(k[0]>.4,id+' không quá nhỏ');
  }
  assert.deepEqual(loi,[]);console.log('13.4 ✓');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

// node tests/net1141.cjs · 11.4.1: cảnh nét trên điện thoại, tiết kiệm pin không làm mờ, chiêu gốc của Dũng, ô chiêu không cụt, bảng báo không đè.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=decodeURIComponent(q.url.split('?')[0]);fs.readFile(path.join(root,f),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{
 await new Promise(d=>srv.listen(0,d));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const c=await b.newContext({viewport:{width:393,height:720},deviceScaleFactor:3,hasTouch:true,isMobile:true}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const open=async()=>{await p.goto('http://localhost:'+srv.address().port+'/11/index.html?khach');await p.waitForFunction(()=>globalThis.Q32Xep&&globalThis.Q30Coach,null,{timeout:60000});await p.waitForTimeout(1200)};
  await open();
  const wear=(skin,row)=>p.evaluate(([skin,row])=>{const L=Q98Save.local;LD.completed=12;LD.roster75.joined=[0,1,2,3,4,5];const m=LD.missions82;m.second=m.second.map(()=>true);ldSave();L.setItem('q444-skin-dung-v1',skin);if(row){L.setItem('q444-bo-chieu-v1',JSON.stringify([,[row,row,row]]));L.removeItem('q444-tra-chieu-dung')}},[skin,row]);
  await wear('original','rap-deo-vai');await open();
  assert.deepEqual(await p.evaluate(()=>[undefined,0,1].map(j=>Q18Book.id(1,j))),['original','original','original'],'Dũng áo gốc lấy lại chiêu gốc');
  await p.evaluate(()=>{Q18Book.set(1,'rap-deo-vai',0)});await open();
  assert.equal(await p.evaluate(()=>Q18Book.id(1,0)),'rap-deo-vai','tự gắn lại thì được giữ');
  await wear('rap-deo-vai','rap-deo-vai');await open();
  assert.equal(await p.evaluate(()=>Q18Book.id(1,1)),'rap-deo-vai','mặc áo Rạp thì giữ chiêu Rạp');
  // Độ nét: mọi nấc đều từ 1:1 trở lên, nấc cao nhất nét hơn hẳn. Khóa khung hình không để lại dấu vết.
  const px=await p.evaluate(()=>{const c=document.getElementById('game');return [0,1,2].map(n=>{Q30Light.set(n);return c.width/VW})});
  assert(px[0]>1.4&&px.every(x=>x>=.999),px.join());assert.equal(await p.evaluate(()=>localStorage.getItem('q444-net-v30')),null);
  await p.evaluate(()=>{Q30Light.set(0);document.querySelectorAll('dialog[open]').forEach(d=>d.close());const c=ldMake('A',0);c.zone=0;c.boss=false;Q75.main=chosen=1;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c)});
  for(let i=0;i<40&&!await p.evaluate(()=>mode==='play');i++){await p.keyboard.press('Enter');await p.waitForTimeout(250)}
  await p.waitForTimeout(1200);
  const art=await p.evaluate(()=>[0,1].map(i=>{const v=document.querySelector('#q4skill'+i+' .v59-icon canvas'),d=v.getContext('2d').getImageData(0,0,84,84).data;let n=0,edge=0,h=0;for(let y=0;y<84;y++)for(let x=0;x<84;x++){const k=(y*84+x)*4;if(d[k+3]>70){n++;h=(h*31+x*84+y)%1e9;if(!x||!y||x===83||y===83)edge++}}return {n,edge,h}}));
  assert(art.every(a=>a.n>300&&!a.edge),'hình chiêu vừa ô '+JSON.stringify(art));assert.notEqual(art[0].h,art[1].h,'hai chiêu hai hình');
  const over=await p.evaluate(async()=>{const d=document.createElement('div');d.id='lampRun993';d.textContent='Đèn 5/6 · Phản 0/2';document.getElementById('u4quest').append(d);await new Promise(r=>setTimeout(r,500));Q32Xep.tidy();const a=d.getBoundingClientRect(),t=document.getElementById('tc999').getBoundingClientRect();return [a.bottom,t.top,t.height]});
  assert(!over[2]||over[1]>=over[0],'bảng báo không đè '+over);
  // 14.0.3 · Reproduce the two-line speed bonus and HP receipt in the same frame.
  const strips=await p.evaluate(()=>{
   const tc=document.getElementById('tc999'),hp=document.getElementById('hpLive1393');
   tc.innerHTML='<b>Tốc chiến đạt · 28,2 s</b><small>Phước: Mạng Thứ Hai · Huyết Khế</small>';
   hp.textContent='Trúng đòn −21   Hồi +21';
   tc.hidden=hp.hidden=false;
   Q32Xep.tidy();Q32Xep.tidy();
   const a=tc.getBoundingClientRect(),b=hp.getBoundingClientRect();
   return [a.height,b.height,b.top-a.bottom];
  });
  assert(strips[0]>20&&strips[1]>0&&strips[2]>=4,'Tốc chiến che dòng máu '+strips);
  assert.deepEqual(errors,[]);console.log('nét + chiêu 11.4.1 ✓');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

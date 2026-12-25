// node tests/chieu138.cjs · 13.8: mặc áo nào ra chiêu áo đó, đổi tay thì giữ tới khi thay áo.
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
  const chuan=()=>p.evaluate(()=>{LD.completed=40;LD.roster75.joined=[0,1,2,3,4,5];const m=LD.missions82;m.second=m.second.map(()=>true);ldSave()});
  const kit=i=>p.evaluate(i=>[undefined,0,1].map(j=>Q18Book.id(i,j)),i);
  await chuan();
  // lấy những áo máy này được mặc, mở khóa thật qua điều kiện của game là việc của bài khác
  const ao=await p.evaluate(()=>{const r=[];for(const o of Q82.outfits())if(o.owned)r.push([o.hero,o.id]);return r});
  assert.ok(ao.length>=2,'cần ít nhất hai áo để thử, có '+ao.length);
  const [i]=ao[0],cung=ao.filter(a=>a[0]===i).map(a=>a[1]);
  const dat={0:'set',1:'setDung',2:'setLinh',5:'setDacol'};
  const mac=(i,id)=>p.evaluate(([i,id,f])=>{f?Q444Skins[f](id):Q444Skins.setGuest(i,id);Q18Book.dress(i)},[i,id,dat[i]]);
  const thu=[];for(const [h,id] of ao){await mac(h,id);assert.deepEqual(await kit(h),[id,id,id],'mặc '+id);thu.push(id)}
  // chiêu sót kiểu cũ: có trong hồ sơ nhưng không được đè áo
  await mac(i,'original');
  await p.evaluate(([i,k])=>{const r=[];r[i]=[k,k,k];Q98Save.local.setItem('q444-bo-chieu-v1',JSON.stringify(r))},[i,cung[0]]);
  await open();assert.deepEqual(await kit(i),['original','original','original'],'dòng cũ không ghi áo phải bỏ qua');
  // đổi tay: giữ nguyên qua lần mở sau
  assert.equal(await p.evaluate(([i,k])=>Q18Book.set(i,k,0),[i,cung[0]]),true);await open();
  assert.deepEqual(await kit(i),['original',cung[0],'original'],'đổi tay thì được giữ');
  // thay áo bằng nút thật trong tủ: về đúng bộ của áo mới, quay lại áo cũ cũng không dính chiêu cũ
  await mac(i,cung[0]);assert.deepEqual(await kit(i),[cung[0],cung[0],cung[0]]);
  await mac(i,'original');assert.deepEqual(await kit(i),['original','original','original'],'quay lại áo gốc là chiêu gốc');
  await open();assert.deepEqual(await kit(i),['original','original','original']);
  // bấm bằng nút thật trong tủ đồ: Duy đang gắn tay chiêu gốc, mặc áo mới là ra chiêu áo mới
  const duy=ao.find(a=>a[0]===0)?.[1];if(duy){
   await mac(0,'original');
   await p.evaluate(k=>Q18Book.set(0,k,1),duy);assert.deepEqual(await kit(0),['original','original',duy]);
   await p.evaluate(k=>{Q444Skins.open(0);document.querySelector('[data-skin="'+k+'"]').click();document.getElementById('skinApply444').click()},duy);
   assert.deepEqual(await kit(0),[duy,duy,duy],'mặc trong tủ thì đủ bộ chiêu');
  }
  assert.deepEqual(errors,[]);console.log('chieu138: đạt',thu.join(' '));
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

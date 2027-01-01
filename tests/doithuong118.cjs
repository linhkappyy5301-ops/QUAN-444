// node tests/doithuong118.cjs · 11.8: ba lần ghé hàng xôi rồi tối ngoài hiên phải tới trước cổng, đúng thứ tự, và không còn mày/tao giữa Duy với anh Dũng.
// 14.4.4 đổi tuyến chính: sau cổng là regret → chosen → bản sao → Mắt Xanh; "Đợi ghe" và Ngày 29 không còn chen vào (README 14.4.4).
// Bài này giữ cả hai đầu: tuyến chính đúng thứ tự mới, và các cảnh cũ vẫn còn nguyên, chiếu được, không đụng ví.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 // Lời của anh Dũng (a, dung) không được có mày, tao, tụi bây.
 for(const f of ['v25-lines.js','v34-canh-cong.js','v35-chong-cong.js','v36-doi-thuong.js','v37-ngay29.js','v33-diban.js']){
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
  assert.deepEqual(seen,['Bốn gói','Mưa','Tên']);
  // Sau cổng: regret ngay, ba buổi sau tới chosen, tuần thứ tư mới có lời mời. Không mẩu Đợi ghe nào chen vào.
  const mvs=o=>p.evaluate(o=>{const L=Q98Save.local,s=JSON.parse(L.getItem('qt444-mvs25'));s.seen=[...new Set([...s.seen,...(o.them||[])])];delete o.them;Object.assign(s,o);L.setItem('qt444-mvs25',JSON.stringify(s))},o);
  const ten=()=>p.evaluate(()=>Q36Canh.active?document.querySelector('.canh36 .band111 b').textContent:'');
  const dang=()=>p.evaluate(()=>Q36Canh.active?document.querySelector('.canh36 .band111 b').textContent:Q25Lines.active||document.querySelector('#story25[open] h2')?.textContent||'');
  const gio=t=>p.evaluate(t=>Q98Save.local.setItem('qt444-q25-clock-v1',JSON.stringify({v:1,turn:t,prior:0,rewinds:0,finished:false,reason:'',last:0,reset:-1})),t);
  await mvs({them:['star','argue','hien','dance','fearDuy','fearDung','fearLinh','market','ferry','radio','lantern'],fell:true,gate:true,anchor:40,round:40,visit:39,next:41,pending:'regret'});
  const sau=[];
  for(const [n,t] of [[40,20],[41,23],[42,31],[43,39],[44,41],[45,47],[46,53]]){
   if(n>40)await mvs({round:n,next:n});await gio(t);await mo();
   assert.equal(await p.evaluate(()=>Q25Clock.read().turn),t);await p.evaluate(()=>Q25Campaign.island());await p.waitForTimeout(400);
   const id=await dang();sau.push(id);
   if(['regret','chosen'].includes(id)){await p.click('#q25lines [data-q25=skip]');await p.waitForFunction(()=>!Q25Lines.active,null,{timeout:20000})}
   else if(id)await p.click('#story25 [data-event=b]');
  }
  assert.deepEqual(sau,['regret','','','chosen','','Bản sao QUÁI! lêDUY','']);
  // Cảnh cũ vẫn là của chủ dự án: còn đủ và chiếu được. Ngày 29 gồm cảnh, đoạn tự cầm Duy, cảnh. Không đổi tiền, hạng hay đồ.
  const vi=()=>p.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,LD.completed,LD.xp]));const truoc=await vi(),cu=[];
  for(const id of ['n12','n16','n20','n24','n27']){assert(await p.evaluate(id=>Q36Canh.play(id,()=>{}),id),id);await p.waitForTimeout(250);cu.push(await ten());await p.click('.canh36 [data-do=skip]');await p.waitForTimeout(120)}
  assert.deepEqual(cu,['Một gói','Hôm qua ăn gì','Nhịp bốn','Mượn máy','Ai?']);
  await p.evaluate(()=>Q36Canh.play('n29a',()=>Q37Ngay.play(()=>Q36Canh.play('n29b',()=>{}))));await p.waitForTimeout(300);assert.equal(await ten(),'Ngày 29');
  await p.click('.canh36 [data-do=skip]');await p.waitForTimeout(300);
  assert.equal(await p.evaluate(()=>Q37Ngay.active&&Q25Campaign.active),true,'phải trao tay cầm');
  await p.keyboard.down('d');await p.waitForTimeout(900);await p.keyboard.up('d');assert((await p.evaluate(()=>Q37Ngay.xem.x))>.5,'phải chạy được');
  if(process.env.DAI)await p.waitForFunction(()=>!Q37Ngay.active,null,{timeout:120000});else await p.click('.canh37 [data-do=skip]');
  await p.waitForTimeout(300);assert.equal(await ten(),'Ngày 29');await p.click('.canh36 [data-do=skip]');await p.waitForTimeout(200);
  assert.equal(await vi(),truoc);assert.equal(await p.evaluate(()=>Q25Campaign.active),false);
  // Xong nhánh đầu thì về đảo yên, không bị kéo vào Ngày 29; sổ truyện mời thử nhánh còn lại.
  await mvs({copy:true,picks:['rush'],branch:'rush',round:60});await mo();
  await p.evaluate(()=>Q25Campaign.island());await p.waitForTimeout(400);assert.equal(await dang(),'');
  assert.deepEqual(await p.evaluate(()=>{const p=Q25Campaign.plan();return [p.id,p.cta,p.left]}),['set','Thử nhánh còn lại',0]);
  // 12.0: giữ nguyên chọn nhánh → đánh → đủ bộ → đánh lại → kết thật. Kết thật nay là các cảnh mới, đúng thứ tự.
  await mvs({won:true,final:1,picks:['rush','hold'],pending:''});await mo();
  const ket=[];await p.evaluate(()=>Q25Campaign.island());
  for(let n=0;n<4;n++){await p.waitForTimeout(400);ket.push(await ten());await p.click('.canh36 [data-do=skip]')}
  assert.deepEqual(ket,['Khác màu thôi','Chuyện của Bà Tư','Về nhà','Sáng hôm sau']);await p.waitForTimeout(400);
  assert.equal(await p.evaluate(()=>Q25Lines.active),'credits');
  // Hai nút chọn vẫn còn, và mỗi nút trả đúng nhánh.
  for(const nhanh of ['rush','hold']){await mo();await p.evaluate(()=>{window.__c='';Q25Lines.play('choice',r=>window.__c=r)});
   for(let k=0;k<12&&!await p.evaluate(()=>{const b=document.querySelector('[data-q25=rush]');return b&&!b.hidden});k++){await p.click('[data-q25=next]');await p.waitForTimeout(60)}
   await p.click('[data-q25='+nhanh+']');assert.equal(await p.evaluate(()=>window.__c),nhanh)}
  // Sao băng: hai cảnh nối nhau rồi mới trả lại trận.
  await mo();await p.evaluate(()=>{window.__s=0;Q14Fall.start(()=>window.__s++,{standalone:true})});await p.waitForTimeout(300);assert.equal(await ten(),'Sao Băng Xé Trời');await p.click('.canh36 [data-do=skip]');await p.waitForTimeout(300);
  assert.equal(await ten(),'Sau cửa sắt');assert.equal(await p.evaluate(()=>window.__s),0);await p.click('.canh36 [data-do=skip]');await p.waitForTimeout(200);assert.equal(await p.evaluate(()=>window.__s),1);
  // Người mới vào thẳng bến ghe, không còn đoạn nhìn trước Ngày 29.
  const q=await(await b.newContext({viewport:{width:1100,height:620}})).newPage();q.on('pageerror',e=>errors.push(e.message));await q.goto('http://localhost:'+srv.address().port+'/11/index.html?khach');await q.waitForFunction(()=>globalThis.Q36Canh&&globalThis.Q30Coach,null,{timeout:60000});await q.waitForTimeout(900);
  await q.evaluate(()=>{Q14Story.begin(()=>{})});await q.waitForTimeout(300);assert.deepEqual(await q.evaluate(()=>[Q36Canh.active,Q25Lines.active]),[false,'boat'],'mở màn là bến ghe');await q.close();
  assert.deepEqual(errors,[]);console.log('cốt truyện đời thường ✓');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

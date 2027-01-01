// Sạp Đồ Nghề: đồ và ảnh từ quái, đoán nhu cầu, tiền, lưu dở chừng, quà của xóm (15.0). node tests/quan1500.cjs [--source]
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
  const ready=async()=>{await p.waitForFunction(()=>window.QQuan1500&&window.QPho143&&window.Q14Story&&window.QCompass991);await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()})};
  await p.goto(`http://127.0.0.1:${srv.address().port}/${entry}?khach=1`,{waitUntil:'domcontentloaded'});await ready();
  // Hết đồ: nói rõ, không cho mở.
  await p.evaluate(()=>QQuan1500.enter());assert.equal(await p.locator('[data-mo]').count(),0);await p.locator('.q15x').tap();
  // Kèo thua mang về một nửa, không cộng trùng.
  await p.evaluate(()=>{LD.completed=8;Q75.recruitLinh?.();Q75.main=chosen=0;ldContract={...ldMake('D',0),evt:'none'};ldAccepted=false;ldDeploy()});
  await p.waitForTimeout(800);await p.evaluate(()=>[...document.querySelectorAll('dialog[open] button')].find(b=>/Vào trận/i.test(b.innerText))?.click());await p.waitForFunction(()=>mode==='play');
  const got=await p.evaluate(()=>{for(let i=0;i<8;i++){const e=q4Enemy(['crawler','bat','spit','pounce'][i%4],player.x+200,player.y,i);e.qKind=null;e.dead=true;e.hp=0;enemies.push(e)}update(1/60);update(1/60);ldComplete(false);return [QQuan1500.stock,QQuan1500.receipt()?.n,QQuan1500.photos]});
  assert.deepEqual(got,[[1,1,1,1],4,2]);await p.waitForTimeout(700);assert.equal(await p.locator('.quan1500nut').isEnabled(),true);
  await p.locator('.quan1500nut').tap();assert.equal(await p.evaluate(()=>QQuan1500.active),true);await p.locator('.q15x').tap();
  await p.evaluate(()=>{menu();for(const d of document.querySelectorAll('dialog[open]'))d.close();QQuan1500.add([3,3,3,3],['ma-lon','hu-tieu','loa81'])});
  const before=await p.evaluate(()=>[LD.coins,QQuan1500.total()+QQuan1500.photos,Q72Life.read().slot]);
  await p.evaluate(()=>QQuan1500.enter());await p.locator('[data-mo]').tap();
  const serve=()=>p.evaluate(()=>{const s=QQuan1500.state,g=s?.seats.filter(x=>x&&x.eat<0&&x.t>.5).sort((a,b)=>b.t-a.t)[0],nav=document.querySelector('.q15anh');
   if(g&&nav.hidden)document.querySelector('[data-mon="'+g.m+'"]').click();
   if(!nav.hidden){const w=s.seats.find(x=>x?.m===4&&x.eat<0),all=[...nav.querySelectorAll('[data-anh]')],coins=LD.coins;
    // Rút nhầm ảnh thì không có tiền, không mất ảnh.
    const wrong=all.find(b=>b.dataset.anh!==w?.id);if(w&&wrong&&!window.sai){const n=QQuan1500.photos;wrong.click();window.sai=LD.coins===coins&&QQuan1500.photos===n?'ok':'hỏng'}
    all.find(b=>b.dataset.anh===w?.id)?.click()}
   return s});
  let s;for(let i=0;i<90&&(s=await serve()).served<2;i++)await p.waitForTimeout(150);
  const mid=await p.evaluate(()=>[LD.coins,QQuan1500.total()+QQuan1500.photos,QQuan1500.state.served,QQuan1500.state.coins]);
  assert.ok(mid[2]>=2);assert.equal(mid[0]-before[0],mid[3],'tiền vào ví khác tiền trên màn');assert.equal(before[1]-mid[1],mid[2],'đồ trừ khác số khách');
  // Tắt giữa chừng: tiền và đồ còn nguyên như vừa thấy.
  const saiTruoc=await p.evaluate(()=>window.sai);await p.reload({waitUntil:'domcontentloaded'});await ready();assert.deepEqual(await p.evaluate(()=>[LD.coins,QQuan1500.total()+QQuan1500.photos]),mid.slice(0,2));
  await p.evaluate(()=>QQuan1500.enter());await p.locator('[data-mo]').tap();
  for(let i=0;i<400;i++){s=await serve();if(!s||s.phase==='xong')break;await p.waitForTimeout(120)}
  const end=await p.evaluate(()=>({s:QQuan1500.state,cap:Q4H.H.coins[ldRank()],slot:Q72Life.read().slot}));
  assert.equal(end.s.phase,'xong');assert.ok(end.s.served>=end.s.guests-2,'khách bỏ về nhiều '+JSON.stringify(end.s));assert.ok(end.s.coins<=end.cap*.9,'vượt trần việc phụ');assert.equal(end.slot,before[2],'không được tốn buổi');
  assert.equal(await p.evaluate(()=>[...document.querySelectorAll('#quan1500 *')].some(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline'&&e.clientWidth)),false,'chữ tràn');
  assert.equal(await p.evaluate(()=>window.sai)||saiTruoc,'ok','phải có khách hỏi ảnh');assert.equal(end.s.giup,end.s.need,'chuyện của hẻm phải đỡ được');
  await p.locator('[data-ve]').tap();assert.equal(await p.evaluate(()=>QQuan1500.active),false);
  // Quà của xóm nằm trong kèo thường kế tiếp, nhận một lần.
  const gift=await p.evaluate(()=>QQuan1500.gift);assert.ok(['dien','ga','nuoc','loa'].includes(gift));
  await p.evaluate(()=>{menu();ldContract={...ldMake('D',0),evt:'none'};ldAccepted=false;ldDeploy()});await p.waitForTimeout(800);
  await p.evaluate(()=>[...document.querySelectorAll('dialog[open] button')].find(b=>/Vào trận/i.test(b.innerText))?.click());await p.waitForFunction(()=>mode==='play');
  assert.deepEqual(await p.evaluate(()=>[QHem1480.things.filter(o=>o.gui).map(o=>o.kind),QQuan1500.gift]),[[gift],'']);
  assert.deepEqual(errors,[]);console.log('PASS quan1500 · bán',end.s.served+'/'+end.s.guests);
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

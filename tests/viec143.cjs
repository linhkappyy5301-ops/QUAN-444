// Việc lẻ đi bằng đường người chơi đi. Từ 14.4.1 săn ảnh và giao cơm làm ngoài phố ("never the retired menu", life72.js),
// bàn chụp và bàn giao trong lịch đảo không còn lối vào. Bảo đảm cũ giữ nguyên: lối tắt mở đúng việc, bỏ ngang không mất gì,
// trả công đúng một lần, không tốn buổi, tải lại vẫn còn, giao cơm xong thì quán cơm miễn phí.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR||'/tmp/q444-viec143';
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.ttf':'font/ttf','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(q.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){r.writeHead(404);r.end();return}
 fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)});
});
const state=()=>{const s=Q72Life.read();return {slot:s.slot,coins:LD.coins,gems:LD.crystals,rice:Q72Life.deliveries()}};
async function shot(p,name){fs.mkdirSync(out,{recursive:true});await p.screenshot({path:path.join(out,p.viewportSize().width+'-'+name+'.png'),timeout:40000})}
async function ready(p,url){
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForFunction(()=>globalThis.QViec143&&globalThis.Q72Life&&globalThis.QDo99&&globalThis.Q30Coach&&globalThis.QPho143&&globalThis.QCompass991,null,{timeout:45000});
 await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();Q72Life.open(true)});
 await p.waitForSelector('#life72[open] .home86');await p.waitForTimeout(500);
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(process.env.SOURCE_143?'goc':'index')+'.html?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&/\.(webp|png|svg|woff2|js|css)(\?|$)/.test(r.url()))errors.push(r.url())});
  const paper=p.locator('#doPaper'),nut=async t=>{await paper.getByRole('button',{name:t}).first().tap({timeout:45000})};
  try{
   // Hồ sơ thử: có xe, tắt chỉ dẫn, hẹn truyện sang buổi khác.
   await ready(p,url);
   await p.evaluate(()=>{Q25Campaign.start();const L=Q98Save.local,s=JSON.parse(L.getItem('qt444-mvs25'));s.next=5;L.setItem('qt444-mvs25',JSON.stringify(s));L.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));LD.coins=900000;if(QBike99.buy(QBike99.price())!=='ok')throw Error('chưa mua được xe')});
   await ready(p,url);const start=await p.evaluate(state);
   // Săn ảnh: lối tắt tới thẳng phòng ảnh, bỏ ngang không mất gì.
   assert(await p.evaluate(()=>QViec143.open('photo')));
   await p.waitForSelector('#photoReview444[open]',{timeout:60000});await shot(p,'photo');
   await ready(p,url);assert.deepEqual(await p.evaluate(state),start,'bỏ ngang săn ảnh không mất gì');
   // Giao cơm: nhận đơn, gặp khách, về quán lấy công.
   assert(await p.evaluate(()=>QViec143.open('food')));
   await paper.waitFor({state:'visible',timeout:60000});await shot(p,'food');
   if(await paper.getByRole('button',{name:'Giao hàng'}).count())await nut('Giao hàng');
   await nut('Cơm sườn');await nut('Gói thường');await nut('Đi giao');
   assert.deepEqual(await p.evaluate(state),start,'nhận đơn chưa trả công');
   await p.waitForFunction(()=>document.querySelector('#do99')?.dataset.view==='walk');
   for(let n=0;n<80&&await p.evaluate(()=>LD.ship99&&!LD.ship99.paid);n++){
    const ten=await paper.isVisible()?await paper.locator('button').allTextContents():[];
    const chon=[/^Dò lại địa chỉ/,/^Đi tiếp/,/^Nhận công/,/^Tới /,/^Về quán/].map(r=>ten.find(t=>r.test(t))).find(Boolean);
    if(chon)await nut(chon);
    else if(ten.length)await paper.locator('button').first().tap(); // câu dặn đúng đứng đầu
    else{await p.locator('#doAct').tap().catch(()=>{});await p.waitForTimeout(900)}
    await p.waitForTimeout(250);
   }
   await shot(p,'food-paid');const after=await p.evaluate(state),pay=await p.evaluate(()=>LD.ship99.pay);
   assert(pay>0);assert.deepEqual(after,{...start,coins:start.coins+pay,rice:start.rice+1},'trả công một lần, không tốn buổi');
   console.log('giao cơm +'+pay+' xu, không tốn buổi');
   await ready(p,url);assert.deepEqual(await p.evaluate(state),after,'tải lại vẫn còn');
   assert(await p.evaluate(()=>QViec143.open('food')));await paper.waitFor({state:'visible',timeout:60000});
   if(await paper.getByRole('button',{name:'Giao hàng'}).count())await nut('Giao hàng');
   await paper.getByText('Đã chốt ca').waitFor({timeout:20000}); // cùng buổi không nhận công lần hai
   await ready(p,url);await p.evaluate(()=>QPho143.open('food'));assert.match(await p.locator('#phoBuild143').innerText(),/Miễn phí/i);
   assert.deepEqual(errors,[]);console.log('viec143 · săn ảnh, giao cơm ngoài phố, bỏ ngang, trả công, tải lại, quán miễn phí ✓');
  }catch(e){await shot(p,'failed').catch(()=>{});console.error(errors,await p.evaluate(()=>[mode,[...document.querySelectorAll('dialog[open]')].map(d=>d.id),document.getElementById('doPaper')?.innerText,LD.ship99]));throw e}
  finally{await c.close()}
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1;srv.close()});

// node tests/doi1403.cjs · bản gom. Dùng --source để kiểm tra goc.html trước khi gom.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(file,(err,bytes)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(err?'':bytes)});
});

// Check every target before the first tap. Locator auto-scrolling could conceal a clipped row.
function grid(){
 const cards=[...document.querySelectorAll('#doi75 [data-hero]')];
 const boxes=cards.map(b=>b.getBoundingClientRect());
 return cards.map((b,i)=>{
  const r=boxes[i],x=r.left+r.width/2,y=r.top+r.height/2;
  if(+b.dataset.hero!==i||r.width<44||r.height<44||r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight||
     document.elementFromPoint(x,y)?.closest('button')!==b||!b.querySelector('span').innerText.trim()||
     boxes.some(a=>a!==r&&a.left<r.right&&r.left<a.right&&a.top<r.bottom&&r.top<a.bottom))
   throw Error('Chân dung '+i+' không thể chọn tại '+x+', '+y);
  return [x,y];
 });
}
async function check(p,touch){
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/'+entry+'?khach');
 await p.waitForFunction(()=>window.Q72Life&&window.Q30Coach&&window.Q75Team&&window.QTeamMotion1403);
 await p.evaluate(()=>{window.QCompass991?.skip();window.Q14Story?.skipIntro();Q72Life.open(true)});
 await p.locator('[data-c30=off]').first().click();
 const [pages,c8,c9]=await p.evaluate(()=>[(window.QRooms1392??QRooms1392).pages,Q75.condition(8),Q75.condition(9)]);
 assert.equal(pages.find(a=>a.id===0).title,'Xuân Về');
 assert.doesNotMatch(pages.find(a=>a.heroes.includes(8)).title,/Bộ ba|Sử thi/iu);
 assert.doesNotMatch(c8,/Sử thi/iu);
 assert.match(c9,/Sử thi/iu);
 assert.match(c8,/3 kèo.*D.*quét.*chiêu/iu);
 assert.match(c9,/3 kèo.*D.*tiến hóa/iu);
 const open=async()=>{
  assert.ok(await p.evaluate(()=>Q75.openTeam()));
  await p.waitForSelector('#doi75[open]');
  await p.evaluate(()=>document.fonts.ready.then(()=>true));
  await p.waitForFunction(()=>[...document.querySelectorAll('#doi75 [data-hero] img')].every(i=>i.naturalWidth>0));
 };
 const tap=selector=>touch?p.locator(selector).tap():p.locator(selector).click();
 const team=()=>p.locator('#doi75 [data-seat]').evaluateAll(bs=>bs.map(b=>b.dataset.member).filter(m=>m!=='undefined').map(Number));
 const saved=()=>p.evaluate(()=>[Q75.main,...Q75.supports(Q75.main)]);
 const close=async key=>{
  const old=await p.locator('#teamMotion1403').elementHandle();
  if(key==='Escape')await p.keyboard.press(key);else await tap('#doi75'+key);
  await p.waitForFunction(()=>!Q75Team.active&&!document.querySelector('#doi75,#teamMotion1403'));
  assert.ok(await old.evaluate(cv=>!cv.isConnected&&cv.width===1&&cv.height===1),'Chưa giải phóng canvas');
  await old.dispose();
 };
 await open();
 const points=await p.evaluate(grid);
 assert.equal(points.length,10);
 assert.equal(new Set(points.map(([x])=>Math.round(x))).size,5);
 assert.equal(new Set(points.map(([,y])=>Math.round(y))).size,2);
 assert.equal(await p.locator('#doi75 [data-hero].locked75').count(),9);
 for(const [i,[x,y]] of points.entries()){
  if(touch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
  await p.waitForFunction(id=>document.querySelector('#doi75Figure').dataset.lead===String(id),i);
  await p.waitForSelector('#doi75 #teamMotion1403:visible');
  assert.equal(await p.locator('#teamMotion1403').count(),1);
  if(i)assert.equal(await p.locator('#doi75 .move75').textContent(),await p.evaluate(n=>Q75.condition(n),i));
  assert.deepEqual(await team(),[0]);
 }
 // A visible but blank or frozen canvas must not pass.
 const cv=await p.locator('#teamMotion1403').elementHandle();
 assert.ok(await cv.evaluate(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v)));
 await p.waitForFunction(([c,first])=>c.toDataURL()!==first,[cv,await cv.evaluate(c=>c.toDataURL())],{polling:120});
 await cv.dispose();
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.waitForSelector('#doi75Figure:visible');
 assert.equal(await p.locator('#teamMotion1403:visible').count(),0);
 assert.ok(await p.locator('#doi75Figure').evaluate(img=>img.naturalWidth>0));
 await close('Cancel');
 assert.deepEqual(await saved(),[0]);

 // Only this fresh browser profile gets the extra members. Exercise the genuine save callback.
 await p.evaluate(()=>LD.roster75.joined.push(1,2,3));
 await open();
 assert.deepEqual(await team(),[0,1,2]);
 await tap('#doi75 [data-hero="1"]');
 assert.deepEqual(await team(),[1,0,2]);
 await close('Cancel');
 assert.deepEqual(await saved(),[0,1,2]);
 await p.emulateMedia({reducedMotion:'no-preference'});
 await open();
 await tap('#doi75 [data-hero="1"]');
 await tap('#doi75 [data-seat="2"]');
 await tap('#doi75 [data-hero="3"]');
 await tap('#doi75 [data-hero="8"]');
 assert.deepEqual(await team(),[1,0,3]);
 assert.deepEqual(await saved(),[0,1,2]);
 await close('Confirm');
 assert.deepEqual(await saved(),[1,0,3]);
 if(!touch){
  await open();
  await p.locator('#doi75 [data-hero="2"]').focus();
  for(const [key,id] of [['ArrowDown',7],['ArrowRight',8],['ArrowUp',3],['ArrowLeft',2]]){
   await p.keyboard.press(key);
   assert.equal(await p.evaluate(()=>document.activeElement.dataset.hero),String(id),key);
  }
  assert.deepEqual(await team(),[1,0,3]);
  await p.keyboard.press('Enter');
  assert.deepEqual(await team(),[2,0,3]);
  await close('Escape');
  assert.deepEqual(await saved(),[1,0,3]);
 }
 assert.deepEqual(await p.evaluate(()=>{
  const {main,bench}=JSON.parse(Q98Save.local.getItem('qt444-living-v1')).roster75;
  return [main,...bench];
 }),[1,0,3]);
 assert.deepEqual(errors,[]);
}
(async()=>{
 let browser;
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--mute-audio','--no-sandbox']});
  for(const [width,height,touch] of [[390,700,true],[844,390,true],[1280,720,false]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'no-preference'});
   p.setDefaultTimeout(15000);
   await check(p,touch);
   await p.close();
   console.log(entry,width+'×'+height,'· 10 chân dung, khóa, đổi và lưu đội, chuyển động, ảnh tĩnh'+(touch?'':' và bàn phím'));
  }
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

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
 const z=Q75.regions[+document.getElementById('doi75Region').value];
 if(cards.length!==z.heroes.length||cards.some((b,i)=>b.hidden||+b.dataset.hero!==z.heroes[i])||
   cards.length>4||document.getElementById('doi75All'))throw Error('Chỉ hiển thị người trong khu đang xem');
 const boxes=cards.map(b=>b.getBoundingClientRect());
 const area=document.querySelector('#doi75 .zones75').getBoundingClientRect();
 const points=cards.map((b,i)=>{
  const r=boxes[i],x=r.left+r.width/2,y=r.top+r.height/2,id=+b.dataset.hero;
  if(r.width<44||r.height<44||r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight||
     document.elementFromPoint(x,y)?.closest('button')!==b||!b.querySelector('span').innerText.trim()||
     boxes.some(a=>a!==r&&a.left<r.right&&r.left<a.right&&a.top<r.bottom&&r.top<a.bottom))
   throw Error('Chân dung '+id+' không thể chọn tại '+x+', '+y);
  return {id,x,y,w:r.width,h:r.height};
 });
 return {points,board:[area.x,area.y,area.width,area.height]};
}

// Verify painted pixels too. Changing data-face alone must not pass.
function painted(c){
 return c.width>0&&c.height>0&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v);
}
async function check(p,touch){
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/'+entry+'?khach');
 await p.waitForFunction(()=>window.Q72Life&&window.Q30Coach&&window.Q75Team&&window.QTeamMotion1403);
 await p.evaluate(()=>{window.QCompass991?.skip();window.Q14Story?.skipIntro();Q72Life.open(true)});
 if(await p.locator('[data-c30=off]').first().isVisible())await p.locator('[data-c30=off]').first().click();
 const [pages,c8,c9]=await p.evaluate(()=>[(window.QRooms1392??QRooms1392).pages,Q75.condition(8),Q75.condition(9)]);
 assert.equal(pages.find(a=>a.id===0).title,'Xuân Về');
 assert.doesNotMatch(pages.find(a=>a.heroes.includes(8)).title,/Bộ ba|Sử thi/iu);
 assert.doesNotMatch(c8,/Sử thi/iu);
 assert.match(c9,/Sử thi/iu);
 assert.match(c8,/3 kèo.*D.*chiêu.*đánh trúng.*vật chứng/iu);
 assert.match(c9,/3 kèo.*D.*tiến hóa/iu);
 const open=async()=>{
  assert.ok(await p.evaluate(()=>{
   window.__firstTeamFace=null;window.__faceObserver?.disconnect();
   const first=()=>{const c=document.querySelector('#doi75 [data-hero="8"] canvas[data-face]');if(c&&window.__firstTeamFace===null){window.__firstTeamFace=c.dataset.face;window.__faceObserver?.disconnect()}};
   window.__faceObserver=new MutationObserver(first);window.__faceObserver.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-face']});
   const r=Q75.openTeam();first();return r;
  }));
  await p.waitForSelector('#doi75[open]');
  await p.evaluate(()=>document.fonts.ready.then(()=>true));
  await p.waitForFunction(()=>[...document.querySelectorAll('#doi75 [data-hero] img')].every(i=>i.naturalWidth>0));
 };
 const tap=selector=>touch?p.locator(selector).tap():p.locator(selector).click();
 const team=()=>p.locator('#doi75 [data-seat]').evaluateAll(bs=>bs.map(b=>b.dataset.member).filter(m=>m!=='undefined').map(Number));
 const saved=()=>p.evaluate(()=>[Q75.main,...Q75.supports(Q75.main)]);
 const regions=await p.evaluate(()=>Q75.regions);
 // The headquarters uses two pages for Xuân Về. Both belong to the same street.
 const roster={'Xuân Về':[0,1,2,8],'Bến tàu':[9],'Chợ Mù':[6,3],'Phỉ Thúy':[7],'Cống Ngầm':[4],'Quận 222':[5]};
 assert.deepEqual(regions.map(z=>[z.name,z.heroes]),Object.entries(roster));
 const art=new Map(),decoded=new Set();
 for(const [name,ids] of Object.entries(roster)){
  for(const id of ids){
   const rooms=pages.filter(z=>z.heroes.includes(id));
   assert.equal(rooms.length,1,'Mỗi nhân vật phải có một phòng, mã '+id);
   assert.equal(rooms[0].title.split(' · ')[0],name);
   assert.ok(rooms[0].image,'Thiếu cảnh cho '+name);
   art.set(id,rooms[0].image);
  }
  assert.equal(new Set(ids.map(id=>art.get(id))).size,1,name+' phải dùng cùng một cảnh');
 }
 assert.equal(new Set(art.values()).size,6);
 const market=regions.findIndex(z=>z.name==='Chợ Mù');
 const picker=p.locator('#doi75Region');
 // Check the painted wall, not just the choice in the picker or a data attribute.
 const preview=async expected=>{
  const {id,background}=await p.evaluate(()=>{
   const wall=document.querySelector('#doi75 .street75'),style=getComputedStyle(wall);
   if(!wall.offsetWidth||!wall.offsetHeight||style.visibility==='hidden'||+style.opacity===0)throw Error('Cảnh khu đang bị ẩn');
   return {id:+document.querySelector('#doi75Figure').dataset.lead,background:style.backgroundImage};
  });
  if(expected!=null)assert.equal(id,expected);
  const image=art.get(id);
  const urls=[...background.matchAll(/url\("([^"]+)"\)/g)].map(m=>m[1]);
  const url=urls.find(src=>new URL(src).pathname.endsWith('/'+image));
  assert.ok(url,'Nhân vật '+id+' cần cảnh '+image+' nhưng nhận '+background);
  if(!decoded.has(url)){
   await p.evaluate(async src=>{const img=new Image();img.src=src;await img.decode()},url);
   decoded.add(url);
  }
  return id;
 };
 const face=async name=>{
  // Do not wait through a wrong first half until Unhi happens to return.
  if(name==='unhi'){
   const first=p.locator('#doi75 [data-hero="8"] canvas[data-face]');
   await first.waitFor({state:'visible'});
   assert.equal(await first.getAttribute('data-face'),name);
  }
  const cv=p.locator('#doi75 [data-hero="8"] canvas[data-face="'+name+'"]');
  await cv.waitFor({state:'visible',timeout:6500});
  assert.ok(await cv.evaluate(painted),'Khung chân dung trống của '+name);
  return cv.evaluate(c=>c.toDataURL());
 };
 const region=async(index,reference)=>{
  assert.equal(await picker.inputValue(),String(index));
  // Bảng sập vào chỗ trong 190 ms; đo sau khi đứng yên.
  await p.waitForFunction(()=>!document.querySelector('#doi75').getAnimations().some(a=>a.playState==='running'));
  const {board,points}=await p.evaluate(grid),{heroes,name}=regions[index];
  assert.deepEqual(points.map(b=>b.id),heroes,name);
  assert.ok(heroes.includes(await preview()),name+' hiển thị sai nhân vật');
  const layout=reference??[...board,points[0].w,points[0].h];
  for(const b of points){
   const actual=[...board,b.w,b.h];
   assert.ok(actual.every((v,i)=>Math.abs(v-layout[i])<=1),name+' đổi kích thước khung '+actual+' thay vì '+layout);
  }
  return layout;
 };
 const close=async key=>{
  const old=await p.locator('#teamMotion1403').elementHandle();
  if(key==='Escape')await p.keyboard.press(key);else await tap('#doi75'+key);
  await p.waitForFunction(()=>!Q75Team.active&&!document.querySelector('#doi75,#teamMotion1403'));
  assert.ok(await old.evaluate(cv=>!cv.isConnected&&cv.width===1&&cv.height===1),'Chưa giải phóng canvas');
  await old.dispose();
 };
 await open();
 const layout=await region(0);
 assert.deepEqual(await picker.locator('option').allTextContents(),regions.map(z=>z.name));
 await p.waitForFunction(()=>window.__firstTeamFace!==null);
 assert.equal(await p.evaluate(()=>window.__firstTeamFace),'unhi','Mặt đầu tiên thực sự vẽ phải là Unhi, dù tải ảnh chậm');
 if(!touch){
  const started=await p.evaluate(()=>performance.now());
  await tap('#doi75 [data-hero="8"]');
  const first=await face('unhi'),second=await face('an');
  assert.ok(first!==second,'Unhi và An phải có chân dung riêng');
  assert.ok(await p.evaluate(()=>performance.now())-started>=4350,'Đổi người trước 4,5 giây');
  assert.equal(await preview(),8);
  assert.deepEqual(await team(),[0]);
 }
 await tap('#doi75Next');await region(1,layout);
 await tap('#doi75Prev');await region(0,layout);
 for(let i=0;i<regions.length;i++){
  if(i)await picker.selectOption(String(i));
  await region(i,layout);
  for(const id of regions[i].heroes){
   await tap('#doi75 [data-hero="'+id+'"]');
   await preview(id);
  }
  assert.deepEqual(await team(),[0]);
 }
 await picker.selectOption('0');
 await region(0,layout);
 const seen=new Set();
 let locked=0;
 for(let k=0;k<regions.length;k++){
  if(k){
   const previous=await p.locator('#doi75 [data-hero] canvas').first().elementHandle();
   await tap('#doi75Next');
   assert.ok(await previous.evaluate(cv=>!cv.isConnected&&cv.width===1&&cv.height===1),'Khu trước còn giữ chân dung');
   await previous.dispose();
  }
  await region(k,layout);
  const {points}=await p.evaluate(grid);
  assert.equal(new Set(points.map(({x})=>Math.round(x))).size,points.length);
  assert.equal(new Set(points.map(({y})=>Math.round(y))).size,1);
  locked+=await p.locator('#doi75 [data-hero].locked75').count();
  for(const {id:i,x,y} of points){
   if(touch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
   await p.waitForFunction(id=>document.querySelector('#doi75Figure').dataset.lead===String(id),i);
   await preview(i);
   await p.waitForSelector('#doi75 #teamMotion1403:visible');
   assert.equal(await p.locator('#teamMotion1403').count(),1);
   if(i)assert.equal(await p.locator('#doi75 .move75').textContent(),await p.evaluate(n=>Q75.condition(n),i));
   assert.deepEqual(await team(),[0]);
   seen.add(i);
  }
 }
 assert.equal(locked,9);
 assert.equal(seen.size,10);
 await tap('#doi75Next');await region(0,layout);
 await tap('#doi75Prev');await region(regions.length-1,layout);
 // A visible but blank or frozen canvas must not pass.
 const cv=await p.locator('#teamMotion1403').elementHandle();
 assert.ok(await cv.evaluate(painted));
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
 await region(0);
 const frozen=await face('unhi');
 if(!touch){
  await p.waitForTimeout(4900);
  assert.equal(await p.locator('#doi75 [data-hero="8"] canvas').getAttribute('data-face'),'unhi');
  assert.ok(await face('unhi')===frozen,'Chế độ giảm chuyển động phải giữ Unhi');
 }
 assert.deepEqual(await team(),[0,1,2]);
 await picker.selectOption(String(market));
 await region(market);
 assert.equal(await preview(),3);
 assert.deepEqual(await team(),[0,1,2]);
 await tap('#doi75 [data-seat="0"]');
 await region(0);
 await tap('#doi75 [data-hero="1"]');
 await preview(1);
 assert.deepEqual(await team(),[1,0,2]);
 await close('Cancel');
 assert.deepEqual(await saved(),[0,1,2]);
 await p.emulateMedia({reducedMotion:'no-preference'});
 await open();
 await region(0);
 await tap('#doi75 [data-hero="1"]');
 await preview(1);
 await tap('#doi75 [data-seat="2"]');
 await preview(2);
 await picker.selectOption(String(market));
 await tap('#doi75 [data-hero="3"]');
 await preview(3);
 await picker.selectOption('0');
 await tap('#doi75 [data-hero="8"]');
 await preview(8);
 assert.deepEqual(await team(),[1,0,3]);
 assert.deepEqual(await saved(),[0,1,2]);
 await close('Confirm');
 assert.deepEqual(await saved(),[1,0,3]);
 await open();
 await region(0);
 await tap('#doi75 [data-seat="2"]');
 await region(market);
 assert.equal(await preview(),3);
 await tap('#doi75 [data-seat="0"]');
 await region(0);
 await picker.selectOption('1');
 await tap('#doi75 [data-seat="2"]');
 await region(market);
 assert.equal(await preview(),3);
 assert.deepEqual(await team(),[1,0,3]);
 await close('Cancel');
 if(!touch){
  assert.ok(await p.evaluate(()=>Q75Team.open({main:3,supports:[1,0]})));
  await region(market);
  assert.equal(await preview(),3);
  await close('Cancel');
  await open();
  await p.keyboard.press(']');
  await region(1);
  await p.keyboard.press('[');
  await region(0);
  await p.locator('#doi75 [data-hero="2"]').focus();
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.hero),'8');
  await p.keyboard.press('ArrowUp');
  assert.equal(await p.evaluate(()=>document.activeElement.id),'doi75Next');
  await p.keyboard.press('ArrowDown');
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.hero),'8');
  await p.keyboard.press('ArrowLeft');
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.hero),'2');
  assert.deepEqual(await team(),[1,0,3]);
  await p.keyboard.press('Enter');
  await preview(2);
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
  for(const [width,height,touch] of [[320,568,true],[390,700,true],[667,375,true],[844,390,true],[1280,720,false]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:'no-preference'});
   p.setDefaultTimeout(15000);
   await check(p,touch);
   await p.close();
   console.log(entry,width+'×'+height,'· 6 cảnh khu, 10 chân dung, khóa, đổi và lưu đội, chuyển động, ảnh tĩnh'+(touch?'':' và bàn phím'));
  }
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

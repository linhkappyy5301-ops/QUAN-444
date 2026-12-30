// Kho chiêu · test against a disposable browser context on loopback.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const name=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!name.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(name,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream'});res.end(err?'':data)});
});
const coats=['xuan-ve','dung-hao','dieu-ca-nguoc-gio'];
const kit=(p,i)=>p.evaluate(i=>[Q16Skins.current(i),Q18Book.id(i),Q18Book.id(i,0),Q18Book.id(i,1)],i);
const save=p=>p.evaluate(()=>({
 book:Q98Save.local.getItem('q444-bo-chieu-v1'),coat:[0,1,2].map(i=>Q16Skins.current(i)),gear:Q82.state.gear,
 coins:LD.coins,crystals:LD.crystals,time:Q72Life.read().slot,team:[Q75.main,...Q75.supports(Q75.main)]
}));
async function prepare(p){
 p.setDefaultTimeout(10000);
 const ready=()=>p.waitForFunction(()=>window.Q18Book&&window.Q82UI&&window.Q30Coach&&window.Q77Acc?.account,null,{timeout:60000});
 await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1',{waitUntil:'domcontentloaded',timeout:90000});
 await ready();
 await p.evaluate(()=>{
  QCompass991.skip();Q14Story.skipIntro();
  Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));
  LD.roster75.joined=[0,1,2];LD.completed=40;Q82.state.second.fill(true);
  Q82.state.tailor85['xuan-ve']=Q82.outfit('xuan-ve').need;
  Q98Save.local.setItem('qt444-life-v1',JSON.stringify({...Q72Life.read(),rice85:4}));
  ldSave();
 });
 await p.reload({waitUntil:'domcontentloaded',timeout:90000});await ready();
 const worn=await p.evaluate(async ids=>{
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  menu();await document.fonts.ready;
  return ids.map((k,i)=>[Q444Skins.set,Q444Skins.setDung,Q444Skins.setLinh][i](k));
 },coats);
 assert.deepEqual(worn,[true,true,true]);
 for(let i=0;i<3;i++)assert.deepEqual(await kit(p,i),Array(4).fill(coats[i]));
}
const shot=async(p,name)=>{
 if(!process.env.PREVIEW_DIR)return;
 fs.mkdirSync(process.env.PREVIEW_DIR,{recursive:true});
 await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'kho-'+name+'.png'),scale:'css'});
};
const look=k=>'[data-look="'+k+'"]',slot=n=>'[data-slot="'+n+'"]';
const book=p=>p.locator('#book18[open]');
const current=(p,attr)=>book(p).locator('[data-'+attr+'][aria-pressed=true]').getAttribute('data-'+attr);
async function layout(p){
 const issues=await book(p).evaluate(d=>{
  const bad=[],rect=d.getBoundingClientRect();
  if(d.scrollWidth>d.clientWidth+1||rect.left< -1||rect.right>innerWidth+1)bad.push('Tràn ngang');
  if(d.querySelector('select,.art18'))bad.push('Còn hộp chọn hệ thống hoặc ảnh trang phục');
  const list=d.querySelector('.choices18');
  const pack=list?.getBoundingClientRect();
  if(pack&&pack.height&&pack.height<75)bad.push('Danh sách dưới hai hàng');
  if(list.scrollWidth>list.clientWidth+1)bad.push('Tràn hàng chiêu');
  for(const cv of d.querySelectorAll('canvas')){
   const r=cv.getBoundingClientRect();
   if(!r.width||!r.height)continue;
   const frame=cv.closest('button,.stamp18')?.getBoundingClientRect();
   if(!frame||r.top<frame.top-1||r.left<frame.left-1||r.bottom>frame.bottom+1||r.right>frame.right+1)
    bad.push(['Hình tràn khung',r.x,r.y,r.width,r.height]);
  }
  for(const b of d.querySelectorAll('[data-back],[data-roster],[data-slot],[data-apply],[data-zone],[data-person],.facts18 p,.choices18')){
   const r=b.getBoundingClientRect();
   if(!r.width||!r.height)continue;
   if(r.top< -1||r.bottom>innerHeight+1||r.left<rect.left-1||r.right>rect.right+1||!b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)))
    bad.push([b.outerHTML.slice(0,66),r.x,r.y,r.width,r.height]);
  }
  return bad;
 });
 assert.deepEqual(issues,[],JSON.stringify(p.viewportSize())+': '+JSON.stringify(issues));
}
async function touch(p){
 const d=book(p),tap=s=>d.locator(s+':visible').tap(),apply=d.locator('[data-apply]');
 const regions=await p.evaluate(()=>Q75.regions);
 assert.ok(await p.evaluate(()=>{
  for(const el of document.querySelectorAll('dialog[open]'))el.close();
  return Q82.open('skills',1);
 }));
 await p.locator('#missions82 [data-do=loadout0]').tap();await d.waitFor();
 const before=await save(p);
 const check=async i=>{
  assert.equal(await current(p,'slot'),'1');
  assert.equal(await current(p,'look'),coats[i]);
  const expected=await p.evaluate(i=>['original',...Q82.outfits().filter(o=>o.hero===i).map(o=>o.id)],i);
  const sources=await d.locator('[data-look]:visible').evaluateAll(bs=>bs.map(b=>b.dataset.look));
  assert.deepEqual(sources.sort(),expected.sort(),'Nguồn thiếu hoặc lặp');
  const desc=await d.locator('.facts18').innerText();
  assert.match(desc,[/Xuân kích/i,/Gọi hơi/i,/Cắm neo/i][i]);
  assert.match(await d.locator('.facts18 p').innerText(),[/\S/,/hồi 9 máu/i,/hai mũi neo/i][i]);
  await layout(p);await shot(p,'u-'+i);
 };
 await check(1);
 await tap('[data-roster]');await shot(p,'khu');
 for(let k=0;k<regions.length;k++){
  await tap('[data-zone="'+k+'"]');
  const ids=await d.locator('[data-person]:visible').evaluateAll(bs=>bs.map(b=>+b.dataset.person));
  assert.deepEqual(ids,regions[k].heroes,regions[k].name);await layout(p);
 }
 await tap('[data-back]');assert.equal(await current(p,'look'),coats[1]);
 const visit=async i=>{
  await tap('[data-roster]');await tap('[data-zone="'+regions.findIndex(z=>z.heroes.includes(i))+'"]');
  await tap('[data-person="'+i+'"]');
 };
 await visit(6);assert.ok(await apply.isDisabled(),'Nhân vật chưa mở');
 await visit(2);await check(2);
 await visit(0);await check(0);
 await tap(look('hip-hop'));assert.ok(await apply.isDisabled(),'Trang phục chưa mở');
 await tap('[data-roster]');await tap('[data-zone="2"]');await tap('[data-back]');
 assert.equal(await current(p,'look'),'hip-hop','Hủy chọn người làm mất chiêu đang xem');
 await tap('[data-filter]');
 assert.equal(await d.locator(look('hip-hop')+':visible').count(),0);
 assert.equal(await current(p,'look'),coats[0]);
 assert.ok(await d.locator(look('original')).isVisible());
 await tap('[data-filter]');await tap(look('hip-hop'));
 for(const [width,height] of [[320,568],[667,375],[390,844]]){
  await p.setViewportSize({width,height});await p.waitForTimeout(220);
  await layout(p);await shot(p,width+'x'+height);
 }
 const last=d.locator('[data-look]:visible').last();
 await last.scrollIntoViewIfNeeded();await last.tap();
 assert.equal(await current(p,'look'),await last.getAttribute('data-look'));
 assert.deepEqual(await save(p),before,'Xem danh sách làm đổi hồ sơ');
 await tap(look('lan-go-cua'));await tap('[data-apply]');
 assert.deepEqual(await kit(p,0),[coats[0],coats[0],'lan-go-cua',coats[0]],'Đổi U làm đổi trang phục, bộ hoặc ô I');
 await tap(look(coats[0]));await tap('[data-apply]');
 assert.equal(await p.evaluate(()=>JSON.parse(Q98Save.local.getItem('q444-bo-chieu-v1'))[0][1]),'auto','Chọn lại chiêu áo mặc');
 await tap(slot(0));await tap(look('original'));await tap('[data-apply]');
 assert.deepEqual(await kit(p,0),[coats[0],'original','original','original']);
 await tap(look(coats[0]));await tap('[data-apply]');
 assert.deepEqual(await kit(p,0),Array(4).fill(coats[0]));
 await tap('[data-back]');await p.locator('#missions82[open] [data-do=loadout0]').waitFor();
 assert.equal(await d.isVisible(),false);
 console.log('Kho chiêu · 6 khu, Dũng/Há Cảo, Linh/Diều Cá Ngược Gió, Duy/Xuân Về, khóa, xem và gắn ô U');
}
async function keys(p){
 const d=book(p),press=k=>p.keyboard.press(k);
 await p.evaluate(()=>{
  for(const el of document.querySelectorAll('dialog[open]'))el.close();
  menu();Q82.state.second[1]=false;
  Q18Book.open(1,0,'rap-deo-vai');
 });
 assert.equal(await current(p,'look'),'rap-deo-vai');
 await press('i');assert.equal(await current(p,'slot'),'2');assert.ok(await d.locator('[data-apply]').isDisabled());
 await press('j');assert.equal(await current(p,'slot'),'0');
 await press('ArrowRight');assert.equal(await current(p,'slot'),'1');
 await press('ArrowDown');const at=await current(p,'look');
 assert.notEqual(at,'rap-deo-vai');
 await d.locator('[data-roster]').click();await press('Escape');
 assert.equal(await current(p,'look'),at);
 await press('3');assert.equal(await current(p,'look'),coats[2]);
 await layout(p);await shot(p,'clavier');
 await press('Escape');await d.waitFor({state:'hidden'});
 // Replacing an equipped specimen must not erase progress or touch another character.
 assert.ok(await p.evaluate(()=>{
  Q82.state.second[1]=true;Q82.state.hunts.mom=100;
  return Q82.equip(1,0,'mom')&&Q18Book.open(1,0);
 }));
 await d.locator(look('rap-deo-vai')).click();
 assert.equal(await p.evaluate(()=>Q82.equipped(1,0)),'mom');
 await d.locator('[data-apply]').click();
 assert.ok(await p.evaluate(()=>Q82.got('mom')&&!Q82.equipped(1,0)));
 assert.deepEqual(await kit(p,1),[coats[1],coats[1],'rap-deo-vai',coats[1]]);
 await press('Escape');await d.waitFor({state:'hidden'});
 await p.reload({waitUntil:'domcontentloaded',timeout:90000});
 await p.waitForFunction(()=>window.Q18Book&&window.Q30Coach&&window.Q77Acc?.account,null,{timeout:60000});
 assert.deepEqual(await kit(p,1),[coats[1],coats[1],'rap-deo-vai',coats[1]],'Gắn U không lưu');
 console.log('Kho chiêu · bàn phím, ô I chưa mở, giữ mẫu và lưu qua lần tải lại');
}
async function trial(p){
 const before=await save(p);
 assert.ok(await p.evaluate(()=>{
  for(const d of document.querySelectorAll('dialog[open]'))d.close();
  menu();return Q18Practice.open('original',null,1);
 }));
 await p.waitForSelector('#practice18[data-ready]',{state:'attached',timeout:75000});
 const f=p.frameLocator('#practice18 iframe'),d=book(f);
 await f.locator('#bookOpen18').click();await d.waitFor();
 assert.equal(await d.locator('[data-roster]:visible,select,.art18').count(),0);
 await d.locator(slot(2)).click();await d.locator(look('dung-long')).click();await d.locator('[data-apply]').click();
 assert.equal(await d.evaluate(()=>Q18Book.id(1,1)),'dung-long');
 await d.locator('[data-back]').click();await d.waitFor({state:'hidden'});
 await p.waitForFunction(()=>document.querySelector('#practice18 iframe').contentWindow.Q59Tap.active);
 await p.evaluate(()=>document.querySelector('#practice18 iframe').practice18.leave());
 await p.locator('#practice18').waitFor({state:'detached'});
 assert.deepEqual(await save(p),before,'Bộ mượn ghi đè chiêu ngoài sân tập');
 console.log('Kho chiêu · đổi ô I bằng áo mượn trong sân tập, giữ hồ sơ bên ngoài');
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 let b;
 try{
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  for(const mobile of [true,false]){
   const p=await b.newPage({viewport:mobile?{width:390,height:700}:{width:1280,height:720},isMobile:mobile,hasTouch:mobile}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   try{
    await prepare(p);
    if(mobile)await touch(p);else{await keys(p);await trial(p)}
    assert.deepEqual(errors,[]);
   }catch(e){await shot(p,'fail');if(errors.length)console.error(errors);throw e}
   finally{await p.close()}
  }
 }finally{await b?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

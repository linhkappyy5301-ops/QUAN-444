// 14.1: test the actual /11/ game on isolated local origins. No live saves.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),base='3dadb3ca5d7dd0324da4dbd861949a93b68c9b02';
// Source archives and shallow checkouts may supply the extracted 14.0.4
// release. Verify the published manifest and bundles before serving them.
const archive=process.env.Q444_1404_DIR && path.resolve(process.env.Q444_1404_DIR);
if(archive){
 const digest=file=>require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(archive,'11',file))).digest('hex');
 assert.equal(digest('choi/gom.json'),'b41877aab0ca0554d910d4f82c12d76b34731b29d30534fa97b8ce5bd4e7e0e6','Cần đúng bản 14.0.4');
 for(const [file,hash] of Object.entries(JSON.parse(fs.readFileSync(path.join(archive,'11/choi/gom.json'),'utf8')).ra))
  assert.equal(digest(file).slice(0,10),hash,'14.0.4 sai bản gom '+file);
}
// Read every changed path at the exact baseline, including uncommitted files
// during local QA. This avoids accidentally serving candidate CSS to the old origin.
const oldPaths=new Set(archive ? [] : execFileSync('git',['diff','--name-only',base,'--','11'],{cwd:root,encoding:'utf8'}).trim().split('\n'));
const cached=new Map(),mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const serve=old=>http.createServer((req,res)=>{
 let name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\//,'');
 if(!name||name.endsWith('/'))name+='index.html';
 const dir=old&&archive?archive:root;
 const file=path.resolve(dir,name);
 if(!file.startsWith(dir+path.sep)){res.writeHead(404);return res.end()}
 if(old&&oldPaths.has(name)){
  try{
   if(!cached.has(name))cached.set(name,execFileSync('git',['show',base+':'+name],{cwd:root,maxBuffer:10*1024*1024}));
   res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});
   return res.end(cached.get(name));
  }catch(e){res.writeHead(404);return res.end()}
 }
 fs.readFile(file,(err,bytes)=>{
  res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});
  res.end(err?'':bytes)
 });
});
const origin=s=>'http://127.0.0.1:'+s.address().port;
const port=s=>new Promise(r=>s.listen(0,'127.0.0.1',r));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const artDir=process.env.PREVIEW_DIR;
async function shoot(p,name){
 if(artDir){fs.mkdirSync(artDir,{recursive:true});await p.screenshot({path:path.join(artDir,name+'.png')})}
}
function safeProfile(){
 return {wallet:[LD.coins,LD.crystals,LD.xp,LD.completed],history:LD.history.slice(),
  team:[Q75.main,...Q75.supports(Q75.main)],unlocked:[0,1,2,3,4].map(i=>Q75.unlocked(i)),
  upgrades:LD.upgrades.slice(),street:QDo99.state,week:Q72Life.read().week,
  volume:Q98Save.local.getItem('q444-music-level'),
  other:Q98Save.local.getItem('qt444-tk77-snap:other@example.test')};
}
async function open(browser,url,viewport,mode={}){
 const ctx=await browser.newContext({viewport,hasTouch:!!mode.touch,isMobile:!!mode.touch,
  reducedMotion:mode.reduce?'reduce':'no-preference',acceptDownloads:true});
 const p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url+'/11/?khach=1');
 await p.waitForFunction(()=>window.Q32Xep&&window.Q72Life&&window.Q77Acc?.account&&window.Q30Coach,{},{timeout:70000});
 await p.evaluate(()=>{window.QCompass991?.skip();window.Q14Story?.skipIntro()});
 p.setDefaultTimeout(18000);
 return {p,ctx,errors};
}
async function openTransfer(p){
 await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());Q77Acc.transfer()});
 await p.waitForSelector('#tk77code[open]');
}
async function hold(p,selector,ms=2150){
 const b=p.locator(selector);await b.scrollIntoViewIfNeeded();
 const r=await b.boundingBox();
 await p.mouse.move(r.x+r.width/2,r.y+r.height/2);
 await p.mouse.down();await p.waitForTimeout(ms);await p.mouse.up();
}
async function transfer(browser,old,newer){
 const a=await open(browser,old,{width:1000,height:700});
 const b=await open(browser,newer,{width:1000,height:700});
 try{
  assert.match(await a.p.title(),/14\.0\.4/);
  assert.equal(await b.p.title(),require('./ban-nay.cjs').title);
  const seed=await a.p.evaluate(()=>{
   LD.coins=44444;LD.crystals=37;LD.xp=2300;LD.completed=12;LD.training80='done';
   LD.roster75.joined=[0,1,2,3,4];LD.roster75.main=2;LD.roster75.bench=[0,3];
   LD.history.push('Kiểm thử chuyển máy');LD.upgrades[2]=3;
   if(!ldSave())throw Error('Không lưu được hồ sơ thử');
   Q98Save.local.setItem('qt444-chuyendo99',JSON.stringify({stage:7,area:1,started:true,x:280,z:82,dir:-1,found:7}));
   const week=Q72Life.read();
   Q98Save.local.setItem('qt444-life-v1',JSON.stringify({...week,week:3,slot:0,journal:[],run:false}));
   Q98Save.local.setItem('q444-music-level','0.42');
   return Q98Save.local.getItem('qt444-living-v1');
  });
  await a.p.reload();
  await a.p.waitForFunction(()=>window.Q77Acc?.account&&window.Q72Life);
  const expected=await a.p.evaluate(safeProfile);
  assert.ok(expected.wallet[0]>=44444&&expected.wallet[1]>=37); // one-time rank gifts reconcile on first boot
  assert.deepEqual(expected.wallet.slice(2),[2300,12]);
  assert.deepEqual(expected.team,[2,0,3]);
  assert.equal(expected.week,3);
  await openTransfer(a.p);
  const download=a.p.waitForEvent('download');
  await a.p.locator('#saveFile77').click();
  const d=await download,source=fs.readFileSync(await d.path(),'utf8');
  assert.match(source,/^Q444-/);
  const parsed=JSON.parse(Buffer.from(source.slice(5),'base64').toString('utf8'));
  assert.equal(parsed.v,2);assert.equal(parsed.season,98);
  assert.equal(JSON.parse(parsed.data['qt444-living-v1']).coins,expected.wallet[0]);
  assert.ok(!Object.hasOwn(parsed.data,'q444-music-level'),'Không mang cài đặt máy qua');
  assert.ok(!Object.keys(parsed.data).some(k=>k.startsWith('qt444-tk77')),'Không mang sổ tài khoản qua');
  await b.p.evaluate(()=>{
   LD.coins=277;LD.crystals=3;LD.completed=1;
   if(!ldSave())throw Error('Không lưu được hồ sơ đích');
   Q98Save.local.setItem('q444-music-level','0.73');
   Q98Save.local.setItem('qt444-tk77-snap:other@example.test','{"untouched":true}');
  });
  const before=await b.p.evaluate(safeProfile);
  assert.equal(before.wallet[0],277);
  await openTransfer(b.p);
  // Reject malformed data, wrong season and absent wallet, without erasing anything.
  for(const [payload,error] of [
    ['không phải mã',/không đọc được/iu],
    ['Q444-'+Buffer.from(JSON.stringify({...parsed,season:97})).toString('base64'),/mùa cũ/iu],
    ['Q444-'+Buffer.from(JSON.stringify({...parsed,data:{'qt444-living-v1':'{}'}})).toString('base64'),/thiếu dữ liệu/iu]
  ]){
   await b.p.locator('#tk77text').fill(payload);
   await b.p.locator('#tk77paste').click();
   assert.match(await b.p.locator('.tk77err').innerText(),error);
   assert.deepEqual(await b.p.evaluate(safeProfile),before);
  }
  // Use the real file UI. Confirm a short press cannot replace the profile.
  await b.p.locator('#file77').setInputFiles({name:d.suggestedFilename(),mimeType:'text/plain',buffer:Buffer.from(source)});
  await b.p.waitForFunction(()=>document.querySelector('#tk77paste').innerText.includes('Giữ 2 giây'));
  await hold(b.p,'#tk77paste',350);
  assert.deepEqual(await b.p.evaluate(safeProfile),before);
  const reload=b.p.waitForNavigation({waitUntil:'domcontentloaded',timeout:30000});
  await hold(b.p,'#tk77paste');await reload;
  await b.p.waitForFunction(()=>window.Q77Acc?.account&&window.Q72Life);
  const after=await b.p.evaluate(safeProfile);
  // 14.4.2 thêm sổ chuyện cư dân vào trạng thái phố. Hồ sơ cũ chưa có nên phải là sổ trống, mọi ô còn lại giữ y nguyên.
  assert.deepEqual(after.street.npcStory444,{},'Hồ sơ cũ không tự có chuyện cư dân');
  assert.deepEqual(after,{...expected,street:{...expected.street,npcStory444:{}},volume:before.volume,other:before.other});
  assert.equal(await b.p.evaluate(()=>JSON.parse(Q98Save.local.getItem('qt444-tk77-bak:khach')).data['qt444-living-v1']!==undefined),true);
  await b.p.reload();
  await b.p.waitForFunction(()=>window.Q77Acc?.account&&window.Q72Life);
  assert.deepEqual(await b.p.evaluate(safeProfile),after,'Tiến độ bền sau tải lại');
  // Restore original destination through the actual settings UI.
  await b.p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.getElementById('prefs57').click()});
  await b.p.locator("#settings57 [data-pref142=profile]").click();
  await b.p.locator('#tk77set [data-a=undo]').click();
  await b.p.waitForSelector('#tk77undo[open]');
  const undo=b.p.waitForNavigation({waitUntil:'domcontentloaded',timeout:30000});
  await hold(b.p,'#tk77undo #tk77yes');await undo;
  await b.p.waitForFunction(()=>window.Q77Acc?.account&&window.Q72Life);
  assert.deepEqual(await b.p.evaluate(safeProfile),before);
  assert.deepEqual(a.errors,[]);assert.deepEqual(b.errors,[]);
  console.log('Chuyển máy 14.0.4 → bản này qua hai origin: ví, đội, nâng cấp, tuần, phố; mã xấu, mùa sai, giữ ngắn, tệp thật, reload, khôi phục, dữ liệu máy và hồ sơ khác ✓');
 }finally{await a.ctx.close();await b.ctx.close()}
}
function planHud(){
 Q32Xep.clear();
 const lamp=document.getElementById('lampRun993')||document.createElement('div');
 lamp.id='lampRun993';lamp.hidden=false;lamp.textContent='Đèn 5/6 · Phản 0/2';
 if(!lamp.isConnected)document.getElementById('u4quest').append(lamp);
 const tc=document.getElementById('tc999'),hp=document.getElementById('hpLive1393');
 tc.innerHTML='<b>Tốc chiến đạt · 28,2 s</b><small>Phước: Mạng Thứ Hai · Huyết Khế</small>';
 hp.textContent='Trúng đòn −21   Hồi +21';tc.hidden=hp.hidden=false;
 Q444SongTitle('Thử giao diện',false);
 Q32Xep.tidy();Q32Xep.tidy();
 const rect=id=>{
  const e=document.getElementById(id),r=e.getBoundingClientRect();
  return [r.left,r.top,r.right,r.bottom,r.width,r.height,getComputedStyle(e).visibility];
 };
 return {lamp:rect('lampRun993'),speed:rect('tc999'),hp:rect('hpLive1393'),
  songWasHushed:document.getElementById('q444SongName')?.classList.contains('q141Hush'),songVisibility:getComputedStyle(document.getElementById('q444SongName')).visibility};
}
const intersects=(a,b)=>a[4]&&b[4]&&a[6]==='visible'&&b[6]==='visible'&&a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
async function scenes(browser,url,w,h,touch){
 const {p,ctx,errors}=await open(browser,url,{width:w,height:h},{touch});
 try{
  assert.equal(await p.title(),require('./ban-nay.cjs').title);
  await p.evaluate(()=>Q72Life.open(true));
  const coach=p.locator('[data-c30=off]').first();
  try{await coach.waitFor({state:'visible',timeout:4000});await coach.click()}catch{}
  await p.waitForFunction(()=>V10Island?.active&&V10Island.surface?.width>20);
  const area=await p.evaluate(async()=>{
   const a=await V10Island.reel(),q=a.paint.quaySchedule;
   const states=[0,10,20,30].map(t=>q(t).state);
   return {states,seconds:V10Island.seconds,canvas:[V10Island.surface.width,V10Island.surface.height]};
  });
  assert.deepEqual(area.states,['arriving','docked','leaving','away']);
  const initial=await p.evaluate(()=>V10Island.surface.toDataURL());
  await p.waitForFunction(s=>V10Island.surface.toDataURL()!==s,initial,{polling:300});
  await shoot(p,'Dao08-'+w+'x'+h);
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.waitForTimeout(450);
  const first=await p.evaluate(()=>V10Island.seconds);await p.waitForTimeout(500);
  assert.equal(await p.evaluate(()=>V10Island.seconds),first,'Đảo dừng đúng giảm chuyển động');
  await p.emulateMedia({reducedMotion:'no-preference'});
  // Open the real street view with a seeded, isolated completed hunt.
  for(const [zone,x,name] of [[3,450,'RiSet'],[1,-140,'HamCa']]){
   await p.evaluate(([zone,x])=>{
    if(QDo99.active)QDo99.close(false);
    document.querySelectorAll('dialog[open]').forEach(d=>d.close());mode='menu';ldAccepted=false;
    Q98Save.local.setItem('qt444-chuyendo99',JSON.stringify({stage:7,area:zone,started:true,x,z:0,dir:1,found:7}));
    if(!QDo99.enter())throw Error('Không vào được phố');
   },[zone,x]);
   await p.waitForFunction(z=>QDo99.state?.view==='walk'&&QDo99.state.area===z&&V10Pho?.ambient.zone===z&&V10Pho.ambient.draws>2,zone,{timeout:30000});
   await p.waitForTimeout(1300);
   const stats=await p.evaluate(()=>V10Pho.ambient);
   assert.equal(stats.zone,zone);assert.ok(stats.cachedWalkers<=120);assert.ok(stats.residents>0,'Thiếu cư dân tại '+name);
   if(zone===1)assert.ok(stats.machinery>0,'Cần chuyển động cần cẩu');
   assert.ok(stats.steam>0,'Thiếu hơi nước '+name);
   await shoot(p,name+'-'+w+'x'+h);
   // The backdrop must not be blank, continuing frames may be painted even
   // while the character is standing still; the user's input is untouched.
   const snap=await p.locator('#doCanvas').evaluate(c=>c.toDataURL());
   await p.waitForFunction(old=>document.getElementById('doCanvas')?.toDataURL()!==old,snap,{polling:200});
   assert.equal(await p.evaluate(()=>QDo99.state.area),zone);
   console.log(w+'×'+h,name,JSON.stringify(stats));
  }
  await p.evaluate(()=>{
   QDo99.close(false);document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   mode='menu';ldAccepted=false;LD.completed=8;
   const c={...ldMake('A',0),evt:'none',boss:false,theme:0};Q75.main=chosen=0;
   ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c)
  });
  for(let i=0;i<40&&!await p.evaluate(()=>mode==='play');i++){await p.keyboard.press('Enter');await p.waitForTimeout(200)}
  await p.waitForFunction(()=>mode==='play');
  let rect=await p.evaluate(planHud);
  assert.ok(rect.speed[5]>20&&rect.hp[5]>0,'Hai bảng phải hiện đủ');
  for(const [a,b] of [[rect.lamp,rect.speed],[rect.speed,rect.hp],[rect.lamp,rect.hp]])assert.ok(!intersects(a,b),JSON.stringify(rect));
  assert.ok(rect.hp[3]<=h&&rect.speed[3]<=h,'Bảng vượt màn '+JSON.stringify(rect));
  assert.equal(rect.songWasHushed,true,'Giấu tên bài khi có thông báo chiến đấu trong chế độ gọn');
  assert.equal(rect.songVisibility,'hidden');
  const after=await p.evaluate(()=>{mode='pause';Q32Xep.tidy();return [Q32Xep.shifted,document.getElementById('q444SongName').classList.contains('q141Hush')]});
  assert.deepEqual(after,[0,false]);
  assert.deepEqual(errors,[]);
  console.log(w+'×'+h,'HUD không đè nhau, giấu tên bài khi đông tin, trả lại trạng thái khi nghỉ ✓');
 }finally{await ctx.close()}
}
(async()=>{
 const old=serve(true),review=serve(false);let browser;
 try{
  await Promise.all([port(old),port(review)]);
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  if(!process.argv.includes('--scene'))await transfer(browser,origin(old),origin(review));
  if(!process.argv.includes('--save')){
   for(const [w,h,t] of [[390,844,true],[844,390,true],[1280,720,false]])
    await scenes(browser,origin(review),w,h,t);
  }
 }finally{await browser?.close();old.close();review.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

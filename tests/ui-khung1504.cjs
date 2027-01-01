// Audit visible control text/icon geometry, including native dialogs and open shadow DOM.
// Q444_UI_AUDIT=1 prints issues without failing to help compare before/after.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.env.Q444_ROOT||path.join(__dirname,'..'));
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((q,r)=>{const u=decodeURIComponent(new URL(q.url,'http://localhost').pathname),f=path.resolve(root,'.'+(u.endsWith('/')?u+'index.html':u));if(!f.startsWith(root+path.sep)){r.writeHead(403).end();return}fs.readFile(f,(e,b)=>r.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'max-age=300'}).end(e?'':b));});
// Run Q444_UI_DESKTOP=1 to exercise true fine-pointer desktop CSS as well.
const desktop=!!process.env.Q444_UI_DESKTOP;
const sizes=desktop?[[1280,800]]:[[320,568],[390,700],[844,390],[1280,800]];
// A screen may legitimately scroll vertically; assess the contents against each
// button's frame, not against the viewport edges of an offscreen scroll item.
function scan(selector){
 const roots=[document];for(let i=0;i<roots.length;i++)for(const e of roots[i].querySelectorAll('*'))if(e.shadowRoot)roots.push(e.shadowRoot);
 const containers=roots.flatMap(root=>Array.from(root.querySelectorAll(selector))).filter(e=>visible(e));
 function visible(e){return e?.checkVisibility({opacityProperty:true,visibilityProperty:true})&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;}
 const rows=[],tol=2.1;
 for(const container of containers){
  const nested=[container];for(let i=0;i<nested.length;i++)for(const e of nested[i].querySelectorAll('*'))if(e.shadowRoot)nested.push(e.shadowRoot);
  const items=nested.flatMap(root=>[...root.querySelectorAll('button,a[href],[role=button],header,.goal1457,.shiftMeta,.q15tien,.q15bang,.mission60 .place60')]).filter(visible);
  const known=new Set();
  for(const b of items){
   if(known.has(b))continue;known.add(b);
   const r=b.getBoundingClientRect(),w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),name=(b.innerText||b.getAttribute('aria-label')||b.id||'').replace(/\s+/g,' ').trim().slice(0,85);
   const css=getComputedStyle(b);let n,text=[],icons=[];
   while(n=w.nextNode()){
    const s=n.textContent.trim(),e=n.parentElement;if(!s||!visible(e)||e.closest('svg,script,style,[aria-hidden=true],.sr-only,.srOnly'))continue;
    // Exclude decorative labels expressly positioned in a visual art plate.
    const range=document.createRange();range.selectNodeContents(n);
    for(const q of range.getClientRects())if(q.width&&q.height&&(q.left<r.left-tol||q.right>r.right+tol||q.top<r.top-tol||q.bottom>r.bottom+tol))
     text.push([s.slice(0,40),Math.round(Math.max(r.left-q.left,q.right-r.right,r.top-q.top,q.bottom-r.bottom))]);
   }
   // Ignore only decorative art (the cutout plate and scene SVG), not
   // the actual action icons and glyphs painted inside the control.
   for(const e of b.querySelectorAll('svg,i:not(.quickPlay60),[class*="icon" i]:not(img),[class*="brand12"]')){
    if(!visible(e)||e.closest('svg')!==null&&e.tagName.toLowerCase()!=='svg'||e.closest('.shot60 svg,.cut107'))continue;
    const q=e.getBoundingClientRect();if(q.left<r.left-tol||q.right>r.right+tol||q.top<r.top-tol||q.bottom>r.bottom+tol)icons.push((e.className?.baseVal||e.className||e.tagName).toString().slice(0,35));
   }
   if(text.length||icons.length)rows.push({scope:selector,name,id:b.id,cls:String(b.className).slice(0,60),text,icons});
  }
 }
 return rows;
}
const D="for(const d of document.querySelectorAll('dialog[open]'))d.close();if(QDo99?.active)QDo99.close(false);QCompass991.skip();Q14Story.skipIntro(true);menu()";
const I="Q72Life.open(true);";
const MAN=[
 ['menu','', '#titleScreen'],
 ['Kiếm việc làm',"document.querySelector('#jobsTitle444').click()", '#jobsDesk444'],
 ['Lối về',I+'QDan144.open()','#dan144'],
 ['Nhiệm vụ',I+"document.querySelector('[data-life=exit]').click();Q82.open('day')",'#missions82'],
 ['Nhánh luyện',I+"Q16Forge.open(0,'tree')",'#tree992'],
 ['Xưởng sắt',I+"Q16Forge.open(0,'stats')",'#forge16'],
 ['Trang phục',"ldHQ();Q444Skins.open('hip-hop')",'#skin444'],
 ['Đấu trường',"document.querySelector('#arena999Open').click()",'#arena999'],
 ['Cài đặt',"document.querySelector('#prefs57').click()",'#settings57'],
 ['Cách chơi',I+"document.querySelector('[data-life=guide92]').click()",'#hd78guide'],
 ['Sổ tay',I+"document.querySelector('#menu143 [data-life=book]').click()",'#life72'],
 ['Radio',I+"document.querySelector('#menu143 [data-life=radio]').click()",'#life72'],
 ['Xếp đội',"ldHQ();Q75.openTeam(()=>ldHQ())",'#doi75'],
 ['Trụ sở',"ldHQ()",'#dialog'],
 ['Bảng kèo',"ldBoard(true)",'#dialog'],
 ['Đảo 08',I,'#life72'],
 ['Xây phố',"QPho143.open()",'#pho143'],

];
const jobs=[
 ['Vườn ươm',"QBen444.enterLab(Q75.main,()=>{},'menu')",'#ben444'],
 ['Câu cá',"QBen444.enterFishing(Q75.main,()=>{},'menu')",'#ben444'],
 ['Sạp đồ nghề',"QQuan1500.enter(()=>{})",'#quan1500'],
 ['Giao hàng',"import(new URL('shipper-review444.mjs',document.baseURI)).then(m=>m.enter(()=>{}))",'#shipperReview444'],
 ['Săn ảnh',"import(new URL('photo-review444.mjs',document.baseURI)).then(m=>m.enter(()=>{}))",'#photoFocus1457'],
 ['Đào đá',"QPumpReview444.enter(()=>{},'menu')",'#pumpReview444']
];
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--disable-dev-shm-usage']});
 const p=await browser.newPage({viewport:{width:390,height:700},isMobile:!desktop,hasTouch:!desktop,deviceScaleFactor:1,reducedMotion:'reduce'});
 p.setDefaultTimeout(12000);
 const seen=[],findings=[],missing=[],errors=[];p.on('pageerror',e=>errors.push(e.message));
 const setup=async()=>{await p.goto(origin+'/11/'+(process.env.Q444_SOURCE?'goc.html':'')+'?khach=1&reviewQA=1',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.QPumpReview444&&window.QStick1502);
 await p.evaluate(D);
 await p.evaluate(()=>{LD.completed=12;LD.xp=6000;LD.coins=9000000000;LD.crystals=90;LD.roster75.joined=[0,1,2];LD.bike99={v:1,id:'quai.motor.01',receipt:'vehicle:buy:'+QBike99.id,paid:QBike99.price(),form:'quai'};})};
 const verify=async(name,root)=>{
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});await p.evaluate(()=>document.fonts.ready);
   await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   assert(await p.locator(root).evaluateAll(nodes=>nodes.some(e=>e.checkVisibility()&&e.getBoundingClientRect().width>0)),'Không có vùng đang mở '+root);const hit=await p.evaluate(scan,root);findings.push(...hit.map(x=>({screen:name,width,...x})));
   seen.push([name,width]);
   if(process.env.Q444_QA)await p.screenshot({path:path.join(process.env.Q444_QA,name.replace(/[^\p{L}\p{N}]+/gu,'-')+'-'+width+'.png')});
   if(hit.length)console.log('TRÀN',name,width,JSON.stringify(hit));
  }
 };
 try{
  await setup();
  for(const [name,code,selector] of MAN){
   try{await p.evaluate(D);if(code)await p.evaluate(code);await p.locator(selector).first().waitFor({state:'visible',timeout:3500});await verify(name,selector);}
   catch(e){missing.push(name+': '+String(e.message).slice(0,130));console.log('MISSING',missing.at(-1));}
  }
  // Each activity opens in a fresh isolated guest page-state to avoid any
  // abandoned mission or script-driven close callback masking a layout issue.
  await setup();
  await p.evaluate(()=>{Q98Save.local.setItem('qt444-chuyendo99',JSON.stringify({stage:7,area:1,x:-476,z:40,dir:1,started:true,tipsOff:true}));if(!QDo99.enter())throw Error('Không vào được phố')});
  await p.locator('#doHUD').waitFor({state:'visible',timeout:45000});
  await verify('Vào phố','#do99');
  await p.locator('#doMap').click();
  await verify('Hoạt động trong phố','#doPaper');
  for(const [name,code,selector] of jobs){
   try{await setup();await p.evaluate(code);await p.locator(selector).first().waitFor({state:'visible',timeout:45000});if(name==='Đào đá')await p.locator('#pumpReview444 .stick1502').waitFor({state:'visible',timeout:45000});if(name==='Săn ảnh')await p.locator('#photoFocus1457 .stick1502').waitFor({state:'visible',timeout:45000});await verify(name,selector);
    await p.keyboard.press('Escape');await p.waitForTimeout(250);
   }catch(e){missing.push(name+': '+String(e.message).slice(0,130));console.log('MISSING',missing.at(-1));}
  }
  // A real gameplay entrance: no UI screenshots fabricated from a mock.
  await setup();
  if(!await p.evaluate(()=>Q30Next.start()))throw Error('Không khởi động được kèo kiểm thử');
  for(let i=0;i<40&&!await p.evaluate(()=>mode==='play');i++){await p.keyboard.press('Enter');await p.waitForTimeout(150);}
  await p.waitForFunction(()=>mode==='play');
  await verify('Săn quái · HUD','#hud,#touch,#u4,#supportDock,#gamebar');
  // Finish this isolated test encounter only, then inspect the actual receipt.
  await p.evaluate(()=>{const f=ldReady;ldReady=()=>true;ldComplete(true);ldReady=f});
  await p.waitForTimeout(380);
  await verify('Kết quả săn','#sau106,#dialog');
  await p.goto(origin+'/11/tieu-ban-chien/index.html?fresh=1');await p.locator('.homeStage444').waitFor({state:'visible'});
  await verify('Tiêu Bản Chiến · sảnh','.homeCinema444');
  for(const [key,ten] of [['bo','Bộ bài'],['rua','Rửa ảnh'],['sap','Cửa hàng'],['luat','Cách chơi']]){
   await p.locator('.homeUtility444 [data-di="'+key+'"]').click();
   const selector='.man[data-ledger1462="'+key+'"]';await p.locator(selector).waitFor({state:'visible'});
   await verify('Tiêu Bản Chiến · '+ten,selector);
   await p.locator('[data-di=chu]').first().click();await p.locator('.homeStage444').waitFor({state:'visible'});
  }
  await p.locator('#arenaStart444').click();await p.locator('[data-guide]').first().waitFor({state:'visible'});
  await verify('Tiêu Bản Chiến · học trận','body');
  console.log('SUMMARY',JSON.stringify({seen,missing,errors,findings}));
  if(!process.env.Q444_UI_AUDIT){assert.deepEqual(missing,[]);assert.deepEqual(errors,[]);assert.deepEqual(findings,[]);}
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

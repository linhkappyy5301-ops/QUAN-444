// First visit and return to HQ. In particular, 667×375 used to layer the
// entire destination grid on top of the characters and their action buttons.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep))return res.writeHead(404).end();
 fs.readFile(f,(e,b)=>res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'max-age=300'}).end(e?'':b));
});
const targets='#room57 button,#hqDock78 button';
function check(selector){
 const bad=[];
 for(const el of document.querySelectorAll(selector)){
  if(!el.checkVisibility({visibilityProperty:true,opacityProperty:true}))continue;
  const r=el.getBoundingClientRect(),tag=el.id||el.innerText.slice(0,22);
  if(!r.width||!r.height)continue;
  if(el.matches('button')){
   const panel=el.closest('dialog,#dialog').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
   if(y>=panel.top&&y<panel.bottom&&!el.contains(document.elementFromPoint(x,y)))bad.push([tag,'bị che']);
  }
  const text=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),range=document.createRange();
  let n;
  while(n=text.nextNode()){
   const parent=n.parentElement;
   if(!n.textContent.trim()||!parent.checkVisibility()||parent.closest('kbd,[aria-hidden=true],svg'))continue;
   range.selectNodeContents(n);
   for(const q of range.getClientRects()){
    if(q.width&&q.height&&(q.top<r.top-2.1||q.bottom>r.bottom+2.1||q.left<r.left-2.1||q.right>r.right+2.1))
     bad.push([tag,'chữ tràn',n.textContent.trim().slice(0,32)]);
   }
  }
 }
 return bad;
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:390,height:700},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const entry=process.argv.includes('--source')?'goc.html':'index.html';
  await p.goto('http://127.0.0.1:'+server.address().port+'/'+entry+'?khach=1',{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction(()=>window.Q75&&window.Q77Acc?.account&&window.Q78Phong&&window.Q30Coach);
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro(true);
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   menu();Q30Coach.pages.forEach(k=>Q30Coach.seen[k]=1);ldHQ();
  });
  const verify=async selector=>{
   await p.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
   const issues=await p.evaluate(check,selector);
   assert.deepEqual(issues,[],JSON.stringify([p.viewportSize(),selector,issues]));
  };
  const shot=async name=>{
   if(process.env.PREVIEW_DIR)await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'tru-so-'+p.viewportSize().width+'-'+name+'.png')});
  };
  await p.waitForSelector('#hallPick78');
  assert.equal(await p.locator('#hqDock78 button').count(),7);
  for(const [width,height] of [[320,568],[390,700],[667,375],[844,390]]){
   await p.setViewportSize({width,height});
   await verify(targets);await shot('phong');
   await p.locator('#hallNext78').click();
   assert.equal(await p.evaluate(()=>Q78Phong.selected),8);
   assert.match(await p.locator('#train78').evaluate(e=>e.style.getPropertyValue('--inspect1506')),/u-nhi/);
   await verify(targets);
   await p.locator('#hallPrev78').click();await p.locator('#practice140').click();
   await verify('#drill140 button');await shot('tap');
   await p.locator('[data-back140]').click();await p.locator('#train78btn').click();
   await verify('#tree992 .k9card header,#tree992 .k9tabs button');await shot('chieu');
   await p.locator('#tree992 [data-tab=tree]').click();
   await verify('#tree992 .bud992,#tree992 .effect992 p');await shot('nhanh');
   await p.locator('#treeExit992').click();
  }
  await p.setViewportSize({width:390,height:700});
  await p.evaluate(()=>{LD.trust.bay=3;LD.upgrades[0]=5;LD.coins=9000000000;LD.crystals=90;LD.roster75.joined=[0,1,2];ldHQ()});
  await verify(targets);
  assert.match(await p.locator('#hqUpgrade').innerText(),/5\/5/);
  assert.equal(await p.locator('#hqMissions').evaluate(el=>el.style.getPropertyValue('--squad1506').split('url(').length-1),3);
  await p.locator('#hqFriends').click();await p.waitForSelector('.bond1506.known1506');
  assert.equal(await p.locator('.trust1506').count(),1);
  await shot('cu-dan');await p.locator('#db0').click();
  await verify(targets);
  assert.deepEqual(errors,[]);
  console.log('PASS Trụ sở · 4 khổ · chuyển phòng, thử chiêu, luyện và nhánh, cấp tối đa, đội đã lưu, quan hệ và quay lại');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1;server.close()});

// Playwright · Cần di chuyển trong Giao hàng và Xưởng Bơm trên cả nguồn (--source) và bản gom.
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const base=process.env.Q444_ROOT||path.resolve(__dirname,'..');
const source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);
 if(p.endsWith('/'))p+='index.html';
 const f=path.resolve(base,'.'+p);
 if(!f.startsWith(base+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)});
});
async function main(){
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:695}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
  const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc.html':'')+'?khach=1&reviewQA=1';
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  p.setDefaultTimeout(12000);
  await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.QPumpReview444&&window.QStick1502);
  await p.evaluate(async()=>{
   QCompass991.skip();Q14Story.skipIntro();
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   menu();
   LD.bike99={v:1,id:'quai.motor.01',receipt:'vehicle:buy:'+QBike99.id,paid:QBike99.price(),form:'quai'};
   const m=await import(new URL('shipper-review444.mjs',document.baseURI));
   if(!m.enter(()=>{}))throw Error('Không vào được giao hàng');
  });
  const cdp=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{x,y,id:1}]});
  const shot=async suffix=>{if(process.env.Q444_SCREEN)await p.screenshot({path:process.env.Q444_SCREEN+'-'+suffix+'.png'})};
  const hold=async(stick,dx,dy)=>{
   await stick.waitFor({state:'visible'});
   const b=await stick.boundingBox(),x=b.x+b.width/2,y=b.y+b.height/2;
   await touch('touchStart',x,y);await touch('touchMove',x+dx,y+dy);
  };
  const layout=async(root,stick,action,suffix)=>{
   for(const [width,height] of [[320,568],[695,390],[390,695]]){
    await p.setViewportSize({width,height});
    await p.waitForFunction(()=>document.documentElement.clientWidth===innerWidth);
    await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    const a=await stick.boundingBox(),b=await root.locator(action).boundingBox(),h=await root.locator('#hint').boundingBox();
    assert.ok(a&&b&&h&&a.x+a.width<b.x&&b.x+b.width<=width&&b.y+b.height<=height,suffix+' '+width);
    assert.ok(h.y+h.height<=a.y||h.x>a.x+a.width,suffix+' · hướng dẫn không che cần '+width);
    if(width===695)await shot(suffix+'-wide');
   }
  };
  const ship=p.locator('#shipperReview444'),drive=ship.locator('.stick1502');
  const button=k=>ship.locator('[data-k="'+k+'"]');
  const truck=()=>ship.evaluate(el=>JSON.parse(el.dataset.pose));
  const reach=async x=>p.waitForFunction(x=>JSON.parse(document.querySelector('#shipperReview444').dataset.pose).x>=x,x);
  await button('begin').click();
  await button('job0').click();
  if(await button('go').isDisabled())await ship.locator('button.row:not(.active)').first().click();
  await button('go').click();
  await drive.waitFor({state:'visible'});
  assert.equal(await ship.locator('[data-d]').count(),0);
  await p.mouse.click(345,328);await p.waitForTimeout(300);
  assert.equal((await truck()).x,140,'Click trên đường không tự chạy');
  await layout(ship,drive,'footer','ship');await shot('ship');
  await hold(drive,64,0);await reach(220);await touch('touchEnd');
  await p.waitForFunction(()=>QReview444.snapshot().shipper.x>=220);
  const x=(await truck()).x;await p.waitForTimeout(240);assert.equal((await truck()).x,x);
  await button('end').click();await drive.waitFor({state:'hidden'});
  await button('resume').click();
  await p.keyboard.down('d');await reach(x+24);await p.keyboard.up('d');
  await hold(drive,65,0);await button('alley').waitFor();await drive.waitFor({state:'hidden'});await touch('touchEnd');
  assert.equal((await truck()).x,560);
  await button('alley').click();await hold(drive,0,55);
  await p.waitForFunction(()=>QReview444.snapshot().shipper.z===115);
  await touch('touchEnd');assert.equal((await truck()).x,560);
  await ship.locator('#cityReturn').click();await ship.waitFor({state:'detached'});
  console.log('Giao hàng OK');
  assert.ok(await p.evaluate(()=>QPumpReview444.enter(()=>{},'menu')));
  const pump=p.locator('#pumpReview444'),walk=pump.locator('.stick1502');
  const foot=()=>pump.evaluate(el=>Number(el.dataset.pose.split(',')[0]));
  await walk.waitFor({state:'visible'});
  await p.waitForFunction(()=>document.querySelector('#pumpReview444')?.dataset.pose);
  assert.equal(await pump.locator('#stick').count(),0);
  await layout(pump,walk,'#act','pump');await shot('pump');
  const start=await foot();await p.mouse.click(345,325);await p.waitForTimeout(250);assert.equal(await foot(),start);
  await hold(walk,64,0);
  await p.waitForFunction(x=>Number(document.querySelector('#pumpReview444').dataset.pose.split(',')[0])>x,start+45);
  await touch('touchCancel');
  await p.waitForTimeout(340);const stopped=await foot();await p.waitForTimeout(250);assert.equal(await foot(),stopped);
  await pump.locator('#exit').click();await walk.waitFor({state:'hidden'});
  await pump.locator('#back').click();await walk.waitFor({state:'visible'});
  await p.keyboard.down('a');
  await p.waitForFunction(x=>Number(document.querySelector('#pumpReview444').dataset.pose.split(',')[0])<x,stopped-22);
  await p.keyboard.up('a');
  await pump.locator('#exit').click();await pump.locator('#ok').click();await pump.waitFor({state:'detached'});
  assert.deepEqual(errors,[]);
  console.log('Xưởng Bơm OK');
 }catch(e){console.error(errors);throw e}finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>srv.close());

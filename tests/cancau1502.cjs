// CHROMIUM_PATH=/tmp/chromium node tests/cancau1502.cjs [--source]
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(process.env.Q444_ROOT||path.join(__dirname,'..'));
const source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const mime={html:'text/html',js:'text/javascript',css:'text/css',mjs:'text/javascript',json:'application/json',png:'image/png',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',jpg:'image/jpeg'};
const server=http.createServer((req,res)=>{
 const raw=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+decodeURIComponent(raw)+(raw.endsWith('/')?'index.html':''));
 if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
 fs.readFile(file,(err,data)=>{
  res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file).slice(1)]||'application/octet-stream','Cache-Control':'max-age=600'});
  res.end(data);
 });
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const p=await browser.newPage({viewport:{width:390,height:700},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  const errors=[];p.setDefaultTimeout(30000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))errors.push(r.status()+' '+r.url())});
  const url='http://127.0.0.1:'+server.address().port+'/11/'+(source?'goc.html':'')+'?khach=1';
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>window.QBen444&&window.QStick1502&&window.QStreet99&&window.Q14Story);
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro(true);
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   menu();
   // Observe real positions and poses as the street renderer receives them.
   const frame=QStreet99.frame;
   window.bankFrames=[];
   QStreet99.frame=function(canvas,scene){
    if(canvas.classList.contains('bank444'))bankFrames.push([scene.hero.x,scene.hero.dir,scene.hero.running]);
    return frame.apply(this,arguments);
   };
  });
  const open=async()=>{
   await p.tap('#jobTitle444fish');
   await p.waitForSelector('#ben444 .river444[data-phase=walk]');
   await p.waitForSelector('#ben444 .stick1502:visible');
  };
  const btn=name=>'#ben444 [data-ben="'+name+'"]';
  const pos=()=>p.evaluate(()=>bankFrames.at(-1)[0]);
  const aim=async selector=>{
   const b=await p.locator(selector).boundingBox();assert.ok(b,selector);
   return [b.x+b.width/2,b.y+b.height/2];
  };
  const cdp=await p.context().newCDPSession(p);
  const touch=(type,...points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y],id)=>({x,y,id}))});
  const snapshot=()=>p.evaluate(()=>[LD.coins,LD.crystals,Q72Life.read().slot,JSON.stringify(LD.ben444)]);
  const inspect=async name=>{
   const rects=await p.evaluate(()=>{
    const nodes=document.querySelectorAll('#ben444 .south444 button,#ben444 .stick1502');
    return Array.from(nodes,e=>{
     const {left,top,right,bottom}=e.getBoundingClientRect();
     return [left,top,right,bottom,e.scrollWidth-e.clientWidth];
    });
   });
   assert.equal(rects.length,4);
   const [a,b,c,k]=rects,space=p.viewportSize();
   assert.ok(k[2]<=a[0]&&a[2]<=b[0]&&b[2]<=c[0],JSON.stringify(rects));
   for(const rect of rects)assert.ok(rect[0]>=0&&rect[2]<=space.width+1&&rect[3]<=space.height+1&&rect[4]<=1,JSON.stringify(rects));
   if(process.env.PREVIEW_DIR)await p.screenshot({path:path.join(process.env.PREVIEW_DIR,name+'.png')});
  };
  const stopped=async()=>{
   const n=await p.evaluate(()=>bankFrames.length);
   await p.waitForFunction(i=>bankFrames.length>=i+5,n);
   const tail=await p.evaluate(()=>bankFrames.slice(-4));
   assert.ok(tail.every(r=>!r[2]&&r[0]===tail[0][0]),'nhả cần phải dừng');
  };
  await p.tap('#jobsTitle444');await open();
  const start=await snapshot();
  assert.equal(await p.locator(btn('left')+','+btn('right')).count(),0);
  await inspect('fishing390');
  await p.tap(btn('gear'));await p.waitForSelector(btn('done'));
  assert.equal(await p.locator('#ben444 .stick1502:visible').count(),0);
  await p.tap(btn('done'));await p.waitForSelector('#ben444 .stick1502:visible');

  const [x,y]=await aim('#ben444 .stick1502'),before=await pos();
  // Pressing the deck must never send the captain walking or cast a bait.
  await touch('touchStart',[325,186]);await p.waitForTimeout(240);await touch('touchEnd');
  assert.equal(await pos(),before);
  await touch('touchStart',[x,y]);await touch('touchMove',[x+54,y]);
  await p.waitForFunction(x=>bankFrames.at(-1)[0]>x+24,before,{timeout:5000});
  await touch('touchEnd');await stopped();
  const moved=await pos();
  await touch('touchStart',[134,532]);await touch('touchMove',[78,532]);
  await p.waitForFunction(x=>bankFrames.at(-1)[0]<x-20,moved,{timeout:5000});
  await touch('touchCancel');await stopped();
  const keyboard=await pos();
  await p.keyboard.down('d');
  await p.waitForFunction(x=>bankFrames.at(-1)[0]>x+15,keyboard,{timeout:5000});
  await p.keyboard.up('d');await stopped();
  assert.deepEqual(await snapshot(),start,'đi bộ, mở ngư cụ không trừ mồi hay tiền');

  // Touching water and pressing the reel each consume one bait per cast.
  const stock=()=>p.evaluate(()=>LD.ben444.gear.stock[0]);
  await p.touchscreen.tap(246,448);
  await p.waitForSelector('.river444:not([data-phase=walk])');assert.equal(await stock(),11);
  await p.tap(btn('reset'));await p.waitForSelector('.river444[data-phase=walk]');
  const reel=await aim(btn('reel')),now=await pos();
  await touch('touchStart',[x,y]);await touch('touchMove',[x+51,y]);
  await touch('touchStart',[x+51,y],reel);
  await p.waitForFunction(x=>bankFrames.at(-1)[0]>x+12&&LD.ben444.gear.stock[0]===10,now,{timeout:5000});
  await touch('touchEnd');await stopped();assert.equal(await stock(),10);
  await p.tap(btn('reset'));await p.waitForSelector('.river444[data-phase=walk]');
  await p.tap(btn('bait'));await p.waitForSelector('.river444[data-bait="1"]');
  for(const [width,height] of [[320,640],[844,390]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(300);await inspect('fishing'+width);
  }
  await p.tap(btn('back'));await p.waitForSelector('#jobsDesk444');
  assert.equal(await p.locator('#ben444 .stick1502').count(),0);
  await open();await stopped();
  assert.equal(await p.locator('#ben444 .stick1502').count(),1);
  assert.equal(await stock(),10);
  assert.deepEqual((await snapshot()).slice(0,3),start.slice(0,3));assert.deepEqual(errors,[]);
  console.log('PASS cancau1502 · cần cố định, kéo thả, hủy chạm, 2 ngón, ném và thu dây, ngư cụ, xoay máy, vào lại');
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

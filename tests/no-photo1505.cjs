// Explicit retirement, not a hidden menu item. Test both ordinary and isolated pilot saves.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(new URL(q.url,'http://localhost').pathname),f=path.resolve(root,'.'+(u.endsWith('/')?u+'index.html':u));if(!f.startsWith(root+path.sep))return r.writeHead(403).end();fs.readFile(f,(e,b)=>r.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'}).end(e?'':b));});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--disable-dev-shm-usage']});
 try{
  for(const trial of ['', '&trial=gardenflow1504']){
   const p=await browser.newPage({viewport:{width:390,height:700},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:'+srv.address().port+'/11/index.html?khach=1'+trial,{waitUntil:'domcontentloaded'});
   await p.waitForFunction(()=>Q77Acc?.account&&window.QDo99&&window.QReview444&&window.QDan144&&window.QViec143&&window.QVuon444);
   await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();});
   await p.locator('#jobsTitle444').click();await p.locator('#jobsDesk444').waitFor();
   const ids=await p.locator('#jobsDesk444 button[id^=jobTitle444]').evaluateAll(es=>es.map(e=>e.id));
   assert.deepEqual(ids,['jobTitle444fish','jobTitle444quan','jobTitle444ship','jobTitle444mine']);
   const text=await p.locator('#jobsDesk444').innerText();assert(!/Săn ảnh|Chụp ảnh dị thể/i.test(text));
   if(process.env.PREVIEW_DIR&&!trial)await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'1505-bon-nghe.png')});
   await p.locator('#jobsDesk444 .deskBack444').click();
   const negative=await p.evaluate(async()=>{
    const old=QReview444.snapshot();old.photo={v:1,receipts:{'photo444/ma-ao-mua/base':{event:'photo.evidence',subject:'ma-ao-mua',proof:'old'}}};
    LD.review444=old;const before=JSON.stringify([LD.coins,LD.crystals,QReview444.snapshot(),Q72Life.read().slot]);
    const city=QDo99.enter(false,'activity-photo'),legacy=QViec143.open('photo');
    const mod=await import(new URL('photo-review444.mjs?v=1505',document.baseURI));const stale=mod.enter(()=>{});
    const pay=QReview444.change('photo:receipt:photo444/fake/base',()=>true);
    const after=JSON.stringify([LD.coins,LD.crystals,QReview444.snapshot(),Q72Life.read().slot]);
    return {city,legacy,stale,pay,unchanged:before===after,history:QReview444.snapshot().photo.receipts['photo444/ma-ao-mua/base'].proof,room:!!document.querySelector('#photoReview444,#do99')};
   });
   assert.deepEqual(negative,{city:false,legacy:false,stale:false,pay:false,unchanged:true,history:'old',room:false});
   // Controlled specimen fixture: the old photo pet remains obtainable and
   // its existing once-a-day benefit still has a real route, without photos.
   const pet=await p.evaluate(()=>{
    const kept=QReview444.snapshot(),album=window.Q78Album;
    try{
     window.Q78Album={...album,collected:()=>[{id:'ma-ao-mua',count:1},{id:'cua-kim-sat',count:1}]};
     const ready=QReview444.petProgress('muc-am-ban').ready,claimed=QReview444.claimPet('muc-am-ban'),follow=QReview444.follow('muc-am-ban');
     const before=LD.crystals,first=QReview444.specimenNew('cua-kim-sat'),repeat=QReview444.specimenNew('ma-ao-mua');
     return {ready,claimed,follow,first,repeat,delta:LD.crystals-before,legacy:QReview444.snapshot().photo.receipts['photo444/ma-ao-mua/base'].proof};
    }finally{window.Q78Album=album}
   });
   assert.deepEqual(pet,{ready:true,claimed:true,follow:true,first:true,repeat:false,delta:1,legacy:'old'});

   await p.evaluate(()=>Q72Life.open(true));await p.waitForSelector('#life72[open]');await p.evaluate(()=>QDan144.open());
   await p.waitForSelector('#dan144[open]');assert(!/Săn ảnh|Chụp ảnh dị thể|Đi chụp/i.test(await p.locator('#dan144').innerText()));
   assert.deepEqual(errors,[]);await p.close();console.log('PASS retirement '+(trial?'garden pilot':'ordinary guest')+' · four jobs, disabled legacy URLs, old receipts intact, no wallet/calendar changes');
  }
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1;srv.close()});

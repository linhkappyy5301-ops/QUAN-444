// Cần di chuyển ở Vườn ươm và Săn ảnh. Chạy trên bản gom hoặc thêm --source.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(process.env.Q444_ROOT||path.join(__dirname,'..'));
const source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.json':'application/json','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep))return res.writeHead(403).end();
 fs.readFile(f,(err,buf)=>res.writeHead(err?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream','cache-control':'max-age=600'}).end(err?'':buf));
});
async function run(){
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:700}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const cdp=await p.context().newCDPSession(p);
  const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x==null?[]:[{id:1,x:Math.round(x),y:Math.round(y)}]});
  const url='http://127.0.0.1:'+server.address().port+'/11/'+(source?'goc':'index')+'.html?reviewQA=1&khach=1';
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.QReview444&&window.QFarm1445&&window.Q14Story&&window.Q77Acc?.account);
  await p.evaluate(()=>{
   Q14Story.skipIntro(true);for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();
   window.readFeet=()=>{
    const a=document.querySelector('#photoReview444[open]')?.dataset.pose;
    if(a){const {x,y}=JSON.parse(a);return [x,y]}
    return document.querySelector('#ben444[open] .beds444')?.dataset.pose?.split(',').slice(0,2).map(Number);
   };
  });
  const feet=()=>p.evaluate(()=>readFeet());
  const moved=async(axis,dir,start,amount=7)=>{
   await p.waitForFunction(([i,d,x,n])=>d*(readFeet()[i]-x)>=n,[axis,dir,start[axis],amount],{timeout:5500});
   return feet();
  };
  for(const garden of [true,false]){
   const host=garden?'#ben444[open]':'#photoReview444[open]',stick=p.locator(host+' .stick1502');
   if(garden)await p.tap('#gardenTitle444');
   else{
    await p.tap('#jobsTitle444');await p.tap('#jobTitle444photo');
    await p.waitForFunction(()=>{const raw=document.querySelector('#photoReview444')?.dataset.pose;return raw&&!JSON.parse(raw).locked});
   }
   await p.waitForFunction(()=>readFeet()?.length===2);
   if(!garden){
    const marker=p.locator('#hide1502');
    await marker.waitFor({state:'visible'});
    assert(await marker.evaluate(el=>{
     const r=el.getBoundingClientRect();
     return el.getRootNode().elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.tagName==='CANVAS';
    }),'Nhãn thùng gỗ không được chặn ngón kéo');
   }
   const idle=async reason=>{
    await p.locator(host+' .stick1502[data-active="1"]').waitFor({state:'hidden',timeout:1500});
    // Allow a last accrued frame to be painted. The next frames must agree.
    await p.waitForTimeout(130);const a=await feet();await p.waitForTimeout(290);
    assert.deepEqual(await feet(),a,host+' còn đi sau '+reason);
   };
   for(const viewport of [{width:390,height:700},{width:844,height:390}]){
    await p.setViewportSize(viewport);await stick.waitFor({state:'visible',timeout:8000});
    await p.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
    const placement=await stick.evaluate(el=>{
     const scope=el.closest('dialog')||el.getRootNode(),r=el.getBoundingClientRect();
     const x=r.x+r.width/2,y=r.y+r.height/2;
     const overlap=[...scope.querySelectorAll('button,a[href],[role=button]')].filter(b=>{
      if(b.contains(el)||el.contains(b)||b.classList.contains('stationB')||!b.checkVisibility({opacityProperty:true,visibilityProperty:true}))return false;
      const box=b.getBoundingClientRect();
      return Math.min(r.right,box.right)>Math.max(r.left,box.left)+1&&Math.min(r.bottom,box.bottom)>Math.max(r.top,box.top)+1;
     }).map(b=>b.id||b.dataset.ben||b.textContent.trim());
     const tree=el.getRootNode();
     const visible=r.left>=-1&&r.bottom<=innerHeight+1&&x<innerWidth/2&&y>innerHeight/2&&r.width>=40&&r.height>=40
      &&[y,r.bottom-8].every(v=>el.contains(tree.elementFromPoint(x,v)));
     // Pick blank ground away from the stick and the invisible station hitboxes.
     let point;
     for(const f of [.68,.62,.74,.57,.79])for(const u of [.31,.26,.36,.21,.16]){
      const a=Math.round(Math.min(156,innerWidth*u)),b=Math.round(innerHeight*f);
      if(!point&&Math.hypot(a-x,b-y)>r.width*.75&&tree.elementFromPoint(a,b)?.tagName==='CANVAS')point=[a,b];
     }
     return {x,y,visible,overlap,point};
    });
    console.log(host,viewport,placement);
    assert(placement.visible,'Cần nằm ngoài vùng chạm');assert.deepEqual(placement.overlap,[],'Che nút khác');
    const {x,y,point}=placement;assert(point,'Thiếu nền trống ở góc trái dưới');
    const start=async(a,b,dx,dy)=>{
     await touch('touchStart',a,b);await touch('touchMove',a+dx,b+dy);
     await p.locator(host+' .stick1502[data-active="1"]').waitFor({state:'visible',timeout:2200});
    };
    // One finger, one move event. A held direction must keep moving until reversed.
    // At full tilt a slow browser can reach a planter or the crate before
    // the second sample. Walk slowly here, and use a long pull for blur.
    const before=await feet(),pull=12;
    await start(x,y,pull,0);
    const first=await moved(0,1,before),next=await moved(0,1,first);
    await touch('touchMove',Math.max(2,x-pull),y);await moved(0,-1,next);
    await touch('touchEnd');await idle('nhả tay');
    // Start off the fixed pad. This must not also place an automatic destination.
    const up=await feet();await start(...point,0,-pull);await moved(1,-1,up);
    const floating=await stick.boundingBox();
    assert(Math.hypot(floating.x+floating.width/2-point[0],floating.y+floating.height/2-point[1])<12,'Đế chưa đi theo ngón tay');
    await touch('touchCancel');await idle('hủy chạm');
    const down=await feet();await start(x,y,0,Math.min(34,viewport.height-y-2));await moved(1,1,down);
    await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
    await touch('touchMove',x+40,y);await idle('mất tiêu điểm');await touch('touchEnd');
   }
   if(garden){
    await p.tap('[data-ben=focus]');await p.waitForSelector('.beds444[data-view=map]');await stick.waitFor({state:'hidden'});
    await p.tap('[data-ben=focus]');await stick.waitFor({state:'visible'});
    await p.tap('[data-ben=back]');await p.waitForSelector(host,{state:'detached'});
   }else{
    await p.tap('#album1457');await stick.waitFor({state:'hidden'});
    await p.tap('#again1457');await stick.waitFor({state:'visible'});
    await p.tap('#primary1457');
    await p.waitForFunction(()=>JSON.parse(document.querySelector('#photoReview444').dataset.pose).mode==='aim');
    await stick.waitFor({state:'hidden'});await p.tap('#cover1457');await stick.waitFor({state:'visible'});
    await p.tap('#cityReturn');await p.waitForSelector(host,{state:'detached'});
   }
  }
  assert.deepEqual(errors,[]);console.log('PASS canvuon1502 · hai cảnh, dọc/ngang, giữ, đổi hướng, kéo ngoài đế, nhả/hủy/mất tiêu điểm');
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());

// Tiền săn, thăng hạng, phí thua và giá bán đồ nhặt. node tests/kinhte1500.cjs [--source]
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(err?'':data)});
});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||process.env.CHROMIUM,args:['--no-sandbox','--mute-audio']});
 const errors=[];
 try{
  const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:1}),p=await c.newPage();
  p.setDefaultTimeout(30000);p.on('pageerror',e=>errors.push(e.message));
  const ready=async()=>{await p.waitForFunction(()=>window.QQuan1500&&window.QPho143&&window.Q14Story&&window.QCompass991);await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()})};
  await p.goto(`http://127.0.0.1:${srv.address().port}/${entry}?khach=1`,{waitUntil:'domcontentloaded'});await ready();
  const restart=async()=>{await p.reload({waitUntil:'domcontentloaded'});await ready()};
  const wallet=()=>p.evaluate(()=>[LD.coins,LD.crystals,LD.rankPaid23]);
  const start=async()=>{
   await p.evaluate(()=>{
    LD.completed=8;Q75.recruitLinh?.();Q75.main=chosen=0;
    ldContract={...ldMake('F',0),evt:'none'};ldAccepted=false;ldDeploy();
   });
   for(let i=0;i<48;i++){
    if(await p.evaluate(()=>mode==='play'))return;
    await p.keyboard.press('Enter');await p.waitForTimeout(250);
   }
   throw Error('Không vào được kèo');
  };
  const prices=await p.evaluate(()=>({
   rate:QTien999.rate,start:LD.coins,base:Q4H.H.coins,exp:Q4H.H.xp[0],e:QHang999.reward(0,1),
   first:ldForgePrice(0),last:ldForgeQuote(4).coins,vehicle:QBike99.price(),
   checkin:Q77Acc.LADDER.map(x=>x.xu||0),daily:[Q77Acc.ORDER_PAY.xu,Q77Acc.CHEST.xu],
   week:Q82.weekRows().map(x=>x.xu).concat(Q82.weekChest.xu),
   quotes:Q4H.H.coins.map((_,i)=>Q4H.make(i).coins),sPlus:QTien999.balance(Math.round(Q4H.H.coins[6]*1.25))
  }));
  assert.equal(prices.rate,10000);assert.equal(prices.start,120);
  assert.deepEqual(prices.base,[110,250,560,1320,3200,7600,19000]);assert.equal(prices.sPlus,'237,5m');
  prices.quotes.forEach((n,i)=>assert.ok(n>=prices.base[i]&&n<=Math.ceil(prices.base[i]*1.39)));
  assert.deepEqual(prices.checkin,[60,80,0,140,0,220,400]);assert.deepEqual(prices.daily,[60,200]);
  assert.deepEqual(prices.week,[360,220,300,600]);
  assert.deepEqual(prices.e,[150,2]);assert.deepEqual(prices.first,{level:0,coins:600,crystals:2});
  assert.equal(prices.start+3*prices.base[0]+prices.e[0],prices.first.coins);
  assert.equal(Math.ceil(prices.last/prices.base[6]),11);assert.equal(Math.ceil(prices.vehicle/prices.base[6]),7);

  // Thua kèo liều mạng vẫn giữ nửa số món, không bị nợ hay nhận tiền thẻ.
  await start();
  const loss=await p.evaluate(()=>{
   LD.coins=12;ldSave();Object.assign(ldContract,{risk68:2,loss68:40,injury68:20});
   for(let i=0;i<8;i++){
    const e=q4Enemy('crawler',player.x+200,player.y,i);e.qKind=null;e.dead=true;e.hp=0;enemies.push(e);
   }
   update(1/60);ldComplete(false);ldComplete(false);
   return [LD.coins,LD.wound68,QQuan1500.total(),QQuan1500.receipt()?.n];
  });
  assert.deepEqual(loss,[0,20,4,4]);
  await restart();assert.equal((await wallet())[0],0);
  // Nhận một lần kể cả khi nhảy nhiều hạng và tải lại.
  const promoted=await p.evaluate(()=>{
   const start=LD.crystals;LD.xp=LD_THRESH[1];ldSave();ldSave();
   const one=[LD.coins,LD.crystals-start];
   LD.xp=LD_THRESH[6];ldSave();ldSave();
   return [one,[LD.coins,LD.crystals-start],QHang999.reward(0,6)];
  });
  assert.deepEqual(promoted[0],prices.e);assert.deepEqual(promoted[1],promoted[2]);
  const stored=await wallet();await restart();assert.deepEqual(await wallet(),stored);
  // Hạng S vẫn chỉ bán hàng F giá F. Kiểm tra ví, màn sạp và món tiêu hao sau khi tải lại.
  await p.evaluate(()=>QQuan1500.enter());await p.locator('[data-mo]').tap();
  await p.waitForFunction(()=>QQuan1500.state.seats.some(s=>s&&s.t>.4));
  const sold=await p.evaluate(()=>{
   const s=QQuan1500.state.seats.find(s=>s&&s.t>.25);
   const before=LD.coins;document.querySelector('[data-mon="'+s.m+'"]').click();
   return [QQuan1500.state.coins,LD.coins-before,QQuan1500.total(),s.t];
  });
  assert.ok(sold[3]<6.5);assert.deepEqual(sold.slice(0,3),[5,5,3]);
  await restart();assert.equal((await wallet())[0],stored[0]+5);
  assert.equal(await p.evaluate(()=>QQuan1500.total()),3);

  // Hồ sơ trước bản cập nhật không có dấu hạng trên hàng, giữ đủ đồ, ảnh và tiền.
  await p.evaluate(()=>{
   Q98Save.local.setItem(QQuan1500.KEY,JSON.stringify({co:[2,3,0,4],anh:{'ma-lon':2}}));
   delete LD.sapNghe1500; // Replay a genuine pre-migration save.
   Object.assign(LD,{coins:311000,crystals:140});ldSave();
  });
  await restart();assert.deepEqual(await wallet(),[311000,140,6]);
  assert.deepEqual(await p.evaluate(()=>[QQuan1500.stock,QQuan1500.photos]),[[2,3,0,4],2]);

  // Kèo thắng chuyển vào đúng ví, không trả hai lần.
  await start();
  const win=await p.evaluate(()=>{
   const ready=ldReady,prior=LD.coins,count=LD.completed;
   ldReady=()=>true;
   try{
    ldComplete(true);const once=LD.coins;
    ldComplete(true);return [once-prior,LD.coins-once,LD.completed-count];
   }finally{ldReady=ready}
  });
  assert.ok(win[0]>=prices.base[0]);assert.deepEqual(win.slice(1),[0,1]);
  const paid=await wallet();await restart();assert.deepEqual(await wallet(),paid);

  // Số tiền ở khung Giao hàng phải đúng đơn vị chung sau khi mua xe.
  const bike=await p.evaluate(async()=>{
   const cost=QBike99.price(),ok=QBike99.buy(cost);
   const m=await import(new URL('shipper-review444.mjs?v=1502',document.baseURI));
   const entered=m.enter(()=>{});
   const shown=document.querySelector('#shipperReview444 > div')?.shadowRoot?.querySelector('.shiftMeta b')?.textContent;
   return {cost,ok,entered,shown,expected:QTien999.balance(LD.coins),balance:LD.coins};
  });
  assert.equal(bike.ok,'ok');assert.equal(bike.entered,true);
  assert.equal(bike.balance,paid[0]-bike.cost);assert.equal(bike.shown,bike.expected);
  assert.deepEqual(errors,[]);
  console.log('PASS kinhte1500 · 7 hạng, phí thua, ví cũ, hàng F bán ở hạng S, thưởng một lần');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

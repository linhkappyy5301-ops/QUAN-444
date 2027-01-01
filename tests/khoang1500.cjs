// Kiểm liên thông Xưởng Bơm, bình ươm, phố, túi đồ và tiền săn sang Đấu bài.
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
  const early=await p.evaluate(()=>{
   LD.coins=311035;LD.crystals=140;
   LD.review444=QReview444.snapshot();
   LD.review444.mine={rev:9,ore:[3,3,3],bag:[0,0,0],district:1,heals:2,incubator:1,ids:[]};
   ldSave();ldHQ();
   const shown=document.querySelector('#dialog .ldWallet b').textContent;
   const state={v:1,garden:QVuon444.recover(null)},g=state.garden;
   g.stock[0]=2;
   g.ranch[0].species='com-suon-quy';
   g.ranch[0].egg={species:'com-suon-quy',stage:1,due:0};
   const ok=QVuon444.action(state,QBen444.snapshot().nextTransaction,'nourish-ranch',21,0,{});
   const saved=QReview444.commitPatch({ben444:state});
   return [shown,ok,saved,g.boostUsed,g.ranch[0].egg.due-g.growTurn];
  });
  assert.match(early[0],/3,11035b/i);
  assert.deepEqual(early.slice(1),[true,true,1,1]);
  await restart();
  const price=await p.evaluate(()=>{
   const g=LD.ben444.garden;
   if(!QPho143.open('shelter'))throw Error('Không mở được phố');
   return [g.boostUsed,document.querySelector('#phoBuild143').textContent,document.querySelector('#pho143 .name143 span').innerText];
  });
  assert.equal(price[0],1);assert.match(price[1],/3,42m/i);assert.match(price[2],/5%/);
  await p.click('#phoBuild143');assert.equal((await wallet())[0],311035-342);
  await restart();
  assert.equal((await wallet())[0],311035-342);
  await start();
  const health=await p.evaluate(()=>{
   const c=party[active];c.hp=Math.ceil(c.maxhp*.40);const prev=c.hp;
   if(!QFood444.openBag())throw Error('Không mở được túi');
   const btn=[...document.querySelectorAll('#dialog button')].find(b=>b.textContent.includes('TỦY ĐÈN'));
   if(!btn)throw Error(document.querySelector('#dialog').innerText);
   btn.click();
   const s=QBen444.snapshot();
   return [c.hp-prev,Math.round(c.maxhp*.12),s.inventory.find(x=>x.id==='tuy-den')?.quantity,QFood444.available(),
    QBen444.match(s.nextTransaction,'use','tuy-den',s.match.sequence)];
  });
  assert.equal(health[0],health[1]);assert.deepEqual(health.slice(2),[1,false,false]);
  const earned=await p.evaluate(()=>{
   const prior=LD.coins,ready=ldReady;ldReady=()=>true;
   try{ldComplete(true);return LD.coins-prior}finally{ldReady=ready}
  });
  assert(earned>=110);
  await restart();
  assert.equal(await p.evaluate(()=>QBen444.snapshot().inventory.find(x=>x.id==='tuy-den')?.quantity),1);
  const cash=(await wallet())[0];
  assert.equal(cash,311035-342+earned);
  await p.evaluate(()=>document.getElementById('tbcTitle444').click());
  await p.waitForSelector('.homeMoney444');
  const funds=await p.evaluate(()=>{const s=TBCUI.kho.doc();return [s.xu,s.hoa,TBCUI.kho.mua('test-iron','lung','rang').ok,TBCUI.kho.doc().xu]});
  assert.deepEqual(funds,[cash,6,true,cash-120]);
  assert.deepEqual(errors,[]);
  console.log('PASS Tinh vọng −1 lượt, Rỉ âm −5%, Tủy đèn 12% HP, thắng kèo mua lưng bài', {earned,cash});
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

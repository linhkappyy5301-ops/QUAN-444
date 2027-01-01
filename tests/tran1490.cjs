// Bot thắng kèo thật, hạt mực, nhạc theo trận (14.9). node tests/tran1490.cjs [--source]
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
const bot=require('./bot-choi.cjs');
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||process.env.CHROMIUM,args:['--no-sandbox','--mute-audio','--autoplay-policy=no-user-gesture-required']});
 const errors=[];
 try{
  const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:1}),p=await c.newPage();
  p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));
  await p.goto(`http://127.0.0.1:${srv.address().port}/${entry}?khach=1`,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.QHat1490&&window.QNhac1490&&window.QHem1480&&window.QPho143&&window.Q14Story&&window.QCompass991);
  const start=async()=>{
   await p.evaluate(()=>{window.raf0??=window.requestAnimationFrame;window.requestAnimationFrame=window.raf0;QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();
    LD.completed=8;LD.xp=LD_THRESH[2];LD.wound68=0;Q75.recruitLinh?.();Q75.main=chosen=0;ldContract=ldMake('D',0);ldAccepted=false;ldDeploy()});
   await p.waitForTimeout(800);await p.evaluate(()=>[...document.querySelectorAll('dialog[open] button')].find(b=>/Vào trận/i.test(b.innerText))?.click());await p.waitForFunction(()=>mode==='play');
  };
  let wins=0,paid=true,cells=0;
  for(let n=0;n<3&&wins<1;n++){
   await start();
   const before=await p.evaluate(()=>{window.requestAnimationFrame=()=>0;window.S={t:0,hp:1,ket:0,last:'',dash:0};return [LD.completed,LD.coins]});
   for(let k=0;k<70;k++){const r=await p.evaluate(bot,'dung');cells=Math.max(cells,await p.evaluate(()=>{if(mode==='play')draw(1);return QHat1490.cells}));
    if(r.end)break;if(r.wait)await p.waitForTimeout(120);
    await p.evaluate(()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();if(d&&mode==='play')[...d.querySelectorAll('button')].find(b=>/tiếp|đóng|xong/i.test(b.innerText+(b.ariaLabel||'')))?.click()})}
   const after=await p.evaluate(()=>[LD.completed,LD.coins]);if(after[0]>before[0]){wins++;paid=after[1]>before[1]}
  }
  assert.ok(wins>=1,'bot không thắng nổi kèo D nào trong ba kèo');assert.ok(paid,'thắng mà không có tiền');
  assert.ok(cells>0&&cells<=400,'hạt mực '+cells);
  await start();
  const music=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms)),out=[];if(!Q4Music._M.ctx)return null;
   party[active].hp=party[active].maxhp;const T=QHem1480.things;T.length=0;const q=freeNear(player.x+70,player.y);T.push({kind:'loa',...q,id:0,state:'yen',t:0,seen:0,vx:0,vy:0,spin:0,phase:0});
   QHem1480.trigger('loa');update(1/60);out.push(QNhac1490.state);T[0].t=99;update(1/60);update(1/60);out.push(QNhac1490.state);party[active].hp=party[active].maxhp*.1;update(1/60);out.push(QNhac1490.state);menu();await wait(900);out.push(QNhac1490.state);return out});
  if(music)assert.deepEqual(music,['loa','','nguy','']);
  assert.deepEqual(errors,[]);console.log('PASS tran1490 · thắng',wins,'· ô hạt',cells,'· nhạc',music?'có':'không có ctx');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

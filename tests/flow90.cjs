// Fresh local/public profile smoke. Usage: node tests/flow90.cjs [pc | phone]
// Q444_URL=https://linhkappyy5301-ops.github.io/QUAN-444/ node tests/flow90.cjs
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const url=process.env.Q444_URL,root=path.resolve(__dirname,'..'),out=path.join(__dirname,'../qa',url?'live92':'smoke92');
const remote=url&&!['localhost','127.0.0.1'].includes(new URL(url).hostname);
fs.mkdirSync(out,{recursive:true});
const server=http.createServer((q,res)=>{
 const file=path.resolve(root,decodeURIComponent(q.url.split('?')[0].slice(1)||'index.html'));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end();return}
 const type=path.extname(file).slice(1);
 res.setHeader('content-type',({mp3:'audio/mpeg',js:'text/javascript',html:'text/html',css:'text/css',webp:'image/webp',png:'image/png',woff2:'font/woff2',ttf:'font/ttf',svg:'image/svg+xml'})[type]||'application/octet-stream');
 const s=fs.createReadStream(file);s.on('error',()=>res.end());res.on('close',()=>s.destroy());s.pipe(res);
});
async function check(b,width){
 const phone=width===390,height=phone?844:768,errs=[];
 const p=await b.newPage({viewport:{width,height},hasTouch:phone,isMobile:phone,ignoreHTTPSErrors:true,timezoneId:'Asia/Ho_Chi_Minh'});
 const log=(...a)=>console.log(width,...a);
 const steps=async()=>p.evaluate(()=>({phase:typeof mode==='string'?mode:'?',open:document.querySelector('dialog[open]')?.id,
  buttons:[...document.querySelectorAll('button')].filter(b=>b.offsetWidth&&b.offsetHeight).slice(0,18).map(b=>[b.id,b.innerText?.slice(0,40)])}));
 p.on('pageerror',e=>{log('pageerror',e.stack);errs.push(e.message)});
 p.on('response',r=>{if(r.status()>=400){log('asset',r.status(),r.url());errs.push(r.url())}});
 p.setDefaultTimeout(url?32000:16000);
 const click=async s=>{const b=typeof s==='string'?p.locator(s):s;await b.first()[phone?'tap':'click']()};
 const wait=ms=>p.waitForTimeout(ms),snap=name=>p.screenshot({path:path.join(out,width+'-'+name+'.jpg'),quality:94,timeout:18500});
 async function inspect(sel,n){
  const entries=await p.locator(sel).evaluateAll(list=>list.map(b=>{const r=b.getBoundingClientRect();
   return [b.id||b.dataset.life,!!b.offsetWidth&&!!b.offsetHeight&&b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))]}));
  assert.equal(entries.length,n);assert(entries.every(x=>x[1]),JSON.stringify(entries));return entries;
 }
 try{
  await p.goto(url||'http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded',timeout:140000});
  const ver=await p.locator('.ldTitleFooter').textContent();log(ver);assert.match(ver,/9\.8\.2/);
  const modules=await p.evaluate(()=>[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e=>(e.src||e.href).split('/').at(-1).split('?')[0]).filter(a=>/(90|95|96|97|981)\.(css|js)$/.test(a)));
  log('modules',modules);assert(modules.includes('home90.js')&&modules.includes('hud90.css')&&modules.includes('lens90.js'));
  for(const asset of ['ben95.js','ben95.css','board95.css','hud95.css','punk96.css','letters96.js','mau-sat96.css',
    'toxic-board96.css','toxic-lab96.css','toxic-hud96.css','xuan97.js','xuan97.css','boss97.js','boss97.css','muc981.css','nhat981.js'])assert(modules.includes(asset),asset);
  await p.locator('#tk77gateTitle').waitFor({state:'visible'});
  const display=await p.evaluate(async()=>{
   const sample='QUẬN 444 BẾN TÀU';
   const [faces,copy]=await Promise.all([document.fonts.load('800 24px MauKho',sample),document.fonts.load('500 16px BuiSat',sample)]);
   return faces.length>0&&copy.length>0&&getComputedStyle(document.querySelector('#tk77gateTitle')).fontFamily.startsWith('MauKho')&&
    getComputedStyle(document.querySelector('#tk77gate input')).fontFamily.startsWith('BuiSat')&&
    ['relief','overhead','strike'].every(method=>typeof globalThis.Q95Ben?.[method]==='function')
  });
  assert(display,'display font or lighting module unavailable');
  await snap('account');
  await click('#tk77guest');await click('#tk77claim');await wait(850);await snap('title');
  await click('#start');await p.locator('#life72 .mission72').waitFor({state:'visible'});
  await wait(560);assert.equal(await p.locator('#life72 .scene794,#life72 .island84').count(),0);
  await inspect('#life72 .map87 button',5);assert.equal(await p.locator('.terrain72 .light90').count(),1);
  await snap('map');log('5 island pins, direct');
  await click('#life72 [data-life=mission]');
  await p.locator('#ldOffer0').waitFor({state:'visible'});
  await p.locator('#skip71').waitFor({state:'detached'});await wait(850);
  async function dossiers(){
   await inspect('#dialog button.mission60',3);
   const hand=await p.locator('#dialog button.mission60').evaluateAll(list=>list.map(b=>[b.dataset.kind87,b.querySelector('.type87').innerText,b.querySelector('.name60').innerText]));
   log('draw',hand);assert([1,2].includes(hand.filter(v=>v[0]==='hunt').length));
   for(const [kind,label]of hand)assert.equal(label,({hunt:'SĂN QUÁI',mine:'ĐÀO ĐÁ',rice:'LÀM THÊM',leaf:'LÀM THÊM',photo:'SĂN ẢNH'})[kind]);
  }
  await dossiers();assert.equal(await p.locator('canvas.light90').count(),0);await snap('board');
  // Stress the actual slots with three seven-word names. The next draw
  // repaints these headings from the unchanged in-memory offers.
  const lines=await p.locator('#dialog .mission60 .name60').evaluateAll(async labels=>{
   const names=['Người khách không tên ở Tôn Đản','Tiếng chuông cuối cùng ngoài bến tàu','Quái vật dưới chân cầu Khánh Hội'];
   labels.forEach((el,i)=>el.textContent=names[i]);
   await document.fonts.ready;
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   return labels.map(el=>{
    const line=document.createRange();line.selectNodeContents(el);
    const bounds=el.getBoundingClientRect(),ink=line.getBoundingClientRect();
    return line.getClientRects().length===1&&ink.left>=bounds.left-1&&ink.right<=bounds.right+1;
   });
  });
  assert.deepEqual(lines,[true,true,true],'mission titles must fit one line');
  await click('#draw87');await wait(1000);await dossiers();await snap('redraw');
  await click('[data-kind87=hunt]');await p.waitForFunction(()=>mode==='brief');await wait(400);await snap('brief');log('brief',await steps());
  await click(p.locator('#dialog button').filter({hasText:/ĐỔI ĐỒ|CHỌN TRANG BỊ/i}));
  await p.waitForFunction(()=>mode==='prepare');await wait(360);await snap('gear');log('gear',await steps());
  await click(p.locator('#dialog button').filter({hasText:/XẾP ĐỘI/i}));
  await p.locator('#doi75Confirm').waitFor({state:'visible'});await wait(410);await snap('team');
  await click('#doi75Confirm');log('team confirmed');
  await p.waitForFunction(()=>mode==='play'&&!!player&&ldAccepted&&!!Q4.spec,null,{timeout:48000});
  await wait(550);
  const state=await p.evaluate(()=>({mode,theme:Q4.spec.theme,task:ldContract.title,player:chars[chosen].name,
    camera:[visualViewport.scale,visualViewport.offsetLeft,visualViewport.offsetTop],
    controls:document.querySelector('#u4')?.className,visible:!!document.querySelector('#game')?.offsetWidth,light:document.querySelectorAll('canvas.light90').length}));
  log('game',state);assert(state.visible&&state.light===0&&state.mode==='play');
  await snap('play');
  if(phone&&await p.locator('#u4attack').isVisible())await click('#u4attack');else await p.keyboard.press('j');
  await wait(220);await snap('hit');
  log('errors',errs);assert.deepEqual(errs,[]);
  log('PASS guest > island > board > redraw > hunt > equipment > team > play');
 }catch(e){
  log('FAIL',e.message,await steps().catch(()=>{}));await snap('error').catch(()=>{});process.exitCode=1;
 }finally{await p.close()}
}
(async()=>{
 if(!url)await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage'],...(remote&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{await Promise.all((process.argv.includes('pc')?[1366]:process.argv.includes('phone')?[390]:[390,1366]).map(w=>check(b,w)))}finally{await b.close();if(!url)server.close()}
})().catch(e=>{console.error(e);process.exitCode=1;if(!url)server.close()});

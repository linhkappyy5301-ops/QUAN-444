'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);
 if(p.endsWith('/'))p+='index.html';
 const f=path.resolve(root,'.'+p);
 if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)});
});
async function start(fn){
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,350))});p.on('console',e=>{if(e.type()==='warning'&&e.text().includes('Q30Coach'))console.log(e.text().slice(0,120))});
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/'+(process.argv.includes('--source')?'goc.html':'')+'?khach=1&fresh=1',{timeout:105000,waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.Q14Story&&window.Q30Coach&&window.Q75&&window.Q77Acc?.account&&window.Q16Forge&&window.QUI143,null,{timeout:60000});
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();window.clearAll=()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()};clearAll()});
  await p.evaluate(()=>document.fonts.ready);await fn(p);assert.deepEqual(errors,[]);
 }finally{await b.close();srv.close()}
}
// Practice must never spend a shift, change a loadout, or award currency.
start(async p=>{
 const snap=()=>p.evaluate(()=>[LD.coins,LD.crystals,LD.completed,Q72Life.read().slot,JSON.stringify(LD.team),LD.rank,
  Q98Save.local.getItem('qt444-album-v1'),JSON.stringify(LD.discovered)]);
 const before=await snap();
 await p.evaluate(()=>Q78HuongDan.openGuide('demo'));
 const root=p.locator('#hd78guide .hoc1436'),a=root.locator('.ra1436');
 await root.waitFor({timeout:5000});
 await p.waitForFunction(()=>document.querySelector('.hoc1436').dataset.mode==='wait');
 await a.evaluate(b=>b.click());
 assert.notEqual(await root.getAttribute('data-mode'),'win');
 await p.waitForFunction(()=>document.querySelector('.hoc1436').dataset.mode==='go'&&(document.querySelector('.ra1436').click(),true));
 assert.equal(await root.getAttribute('data-mode'),'win');
 await root.locator('.lap1436').click();await p.keyboard.press('k');
 assert.notEqual(await root.getAttribute('data-mode'),'win');
 await p.waitForFunction(()=>document.querySelector('.hoc1436').dataset.mode==='go');
 await p.keyboard.press('k');
 assert.equal(await root.getAttribute('data-mode'),'win');
 await p.emulateMedia({reducedMotion:'reduce'});
 const groups=await p.evaluate(()=>QThu1436.groups);
 assert.equal(groups.length,6);
 // The exercise simulates an attack. The sample or file follows without
 // another action, and the generic menu shortcuts must not bind E to it.
 for(const [group,id,key,result] of [[0,'quet','j',/tự bay/],[2,'anh','j',/Đã ghi/],[0,'hoa','q',/hóa quái/]]){
  await root.locator('[data-group1436="'+group+'"]').click();
  await root.locator('select').selectOption(id);
  await root.locator('.lap1436').focus();
  assert.equal(await a.getAttribute('aria-keyshortcuts'),key);
  assert.match(await a.innerText(),key==='j'?/Đánh/:/Hóa thân/);
  if(key==='q')assert.match(await root.locator('.nhac1436').innerText(),/nút sáng/);
  await p.keyboard.press('e');
  assert.equal(await root.getAttribute('data-mode'),'go',id);
  await p.keyboard.press(key);
  assert.equal(await root.getAttribute('data-mode'),'win',id);
  assert.match(await root.locator('.nhac1436').innerText(),result);
 }
 for(const [width,height] of [[320,568],[390,844],[568,320],[667,375],[844,390],[1280,720]]){
  await p.setViewportSize({width,height});
  const checks=await p.evaluate(()=>{
   const r=document.querySelector('.hoc1436'),d=document.getElementById('hd78guide'),out=[];
   for(const b of r.querySelectorAll('[data-group1436]')){
    b.click();const s=r.querySelector('select');
    for(const opt of s.options){
     s.value=opt.value;s.dispatchEvent(new Event('change'));
     if(r.dataset.lesson!==opt.value||r.dataset.mode!=='go')throw new Error('chọn '+opt.value);
     const action=r.querySelector('.ra1436');
     for(const el of [d,action,d.querySelector('footer'),r.querySelector('.san1436 canvas'),r.querySelector('.nhac1436')]){
      const z=el.getBoundingClientRect();
      if(!z.width||!z.height||z.bottom>innerHeight+1||z.top<0||z.left<0||z.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)out.push([opt.value,el.className,z.bottom,el.scrollWidth-el.clientWidth])
     }
     action.click();
     if(r.dataset.mode!=='win')throw new Error('thử '+opt.value);
     if(action.scrollWidth>action.clientWidth+2)out.push([opt.value,'button',action.textContent]);
     r.querySelector('.lap1436').click();
     if(r.dataset.mode!=='go')throw new Error('thử lại '+opt.value)
    }
   }
   return [r.dataset.completed,out.slice(0,4)]
  });
  console.log(width,height,checks);
  assert.equal(+checks[0],35);assert.deepEqual(checks[1],[]);
 }
 assert.deepEqual(await snap(),before);
 await p.setViewportSize({width:390,height:844});
 for(const tab of ['keys','tips','road']){
  await p.locator('#hd78tab-'+tab).click();
  assert.doesNotMatch(await p.locator('#hd78guide .body78').textContent(),/quét/i);
 }
 await p.locator('#hd78done').click();
 await p.evaluate(()=>{clearAll();Q72Life.open(true)});
 await p.locator('#compass991').click({timeout:5000});await p.locator('#hd78tab-demo').click();
 await root.waitFor({timeout:5000});
 await p.locator('#hd78tour').tap();
 for(let n=1;n<=4;n++){
  await p.waitForFunction(i=>document.querySelector('#tour788')?.dataset.step===String(i),n,{timeout:6000});
  assert.equal(await p.locator('#tour788 canvas').count(),1);
  assert.ok(await p.locator('#topic788').evaluate(h=>h.scrollWidth<=h.clientWidth+1));
  await p.locator(n<4?'[data-tour=next]':'[data-tour=go]').tap({timeout:4200})
 }
 await p.locator('#mission991[open]').waitFor({timeout:4000});
 await p.evaluate(()=>{clearAll();Q30Coach.replay();Q72Life.open(true)});
 const trial=p.locator('#chi30 [data-c30="try"]');
 await trial.waitFor({timeout:7000});
 await trial.click();
 const stage=p.locator('#chi30 .hoc1436');
 await stage.waitFor({timeout:4000});
 await stage.locator('.ra1436').tap({timeout:3500});
 assert.equal(await stage.getAttribute('data-mode'),'win');
 await trial.click();
 assert.equal(await stage.count(),0);
 await p.locator('#chi30 [data-c30="off"]').click({timeout:3000});
 assert.equal(await p.locator('#chi30').isVisible(),false);
 console.log('OK · 35 bài, 6 chủ đề, 6 màn hình, la bàn, thử và thoát');
}).catch(e=>{console.error(e);process.exit(1)});

// 14.7.9: hộp "Rời xưởng" giữa màn và xoay máy không đen; bảng kèo luôn có nút lùi; chạm nhanh RÚT có nhắc; tên viết đúng; bấm ngẫu nhiên không kẹt màn.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,u.endsWith('/')?u+'index.html':u);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{
 // Tên chủ dự án trong mọi dòng người chơi đọc được.
 for(const f of fs.readdirSync(path.join(root,'11/choi')).filter(f=>/\.m?js$/.test(f)&&!/^gom-/.test(f)))
  for(const [i,l] of fs.readFileSync(path.join(root,'11/choi',f),'utf8').split('\n').entries())if(!/^\s*(\/\/|\*|\/\*)/.test(l))assert.ok(!/Quái Lê Duy|QUÁI LÊ DUY/.test(l),f+':'+(i+1)+' viết sai tên');
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/'+(process.env.Q444_SOURCE?'goc.html':'')+'?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']}),loi=[];
 try{
  const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true}),p=await c.newPage();p.setDefaultTimeout(45000);p.on('pageerror',e=>loi.push(e.message));
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.QPho143&&window.Q14Story&&window.QCompass991,null,{timeout:60000});
  const ve=()=>p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();LD.completed=8;LD.coins=9e5});await ve();
  // Xưởng Bơm
  await p.evaluate(()=>{document.getElementById('jobsTitle444').click();document.getElementById('jobTitle444mine').click()});
  await p.waitForFunction(()=>document.querySelector('#pumpReview444 > div')?.shadowRoot?.getElementById('act')?.textContent);
  await p.waitForTimeout(1200);assert.ok(!await p.evaluate(()=>document.querySelector('#pumpReview444 > div').shadowRoot.getElementById('act').textContent.includes('E ·')),'điện thoại không có phím E');
  await p.evaluate(()=>document.querySelector('#pumpReview444 > div').shadowRoot.getElementById('exit').click());
  for(const [w,h] of [[390,700],[844,390]]){
   await p.setViewportSize({width:w,height:h});await p.waitForTimeout(500);
   const r=await p.evaluate(()=>{const s=document.querySelector('#pumpReview444 > div').shadowRoot,q=s.querySelector('dialog').getBoundingClientRect(),v=s.querySelector('canvas'),k=document.createElement('canvas');k.width=k.height=24;const g=k.getContext('2d');g.drawImage(v,0,0,24,24);
    return {x:q.x+q.width/2-innerWidth/2,y:q.y+q.height/2-innerHeight/2,sang:[...g.getImageData(0,0,24,24).data].filter((n,i)=>i%4<3&&n>24).length}});
   assert.ok(Math.abs(r.x)<3&&Math.abs(r.y)<3,'hộp Rời xưởng lệch ở '+w+'×'+h+' '+JSON.stringify(r));assert.ok(r.sang>100,'xoay máy lúc mở hộp làm cảnh đen ở '+w+'×'+h);
  }
  await p.setViewportSize({width:390,height:700});
  await p.evaluate(()=>document.querySelector('#pumpReview444 > div').shadowRoot.getElementById('ok').click());await p.waitForSelector('#jobsDesk444');
  // Trụ sở → Chọn đội → Nhận kèo: nút lùi nằm ngay ngoài bảng.
  await ve();await p.evaluate(()=>{ldHQ();document.getElementById('hqMissions').click()});await p.click('#enterHero');
  await p.waitForFunction(()=>/Đổi đội/.test(document.getElementById('ldSwap')?.textContent));await p.tap('#ldSwap');assert.equal(await p.evaluate(()=>mode),'select');
  await ve();await p.evaluate(()=>{Q72Life.open(true);document.querySelector('#life72 [data-life=mission]').click()});
  await p.waitForFunction(()=>mode==='board'&&/Về đảo/.test(document.getElementById('ldSwap')?.textContent));await p.tap('#ldSwap');await p.waitForSelector('#life72[open]');
  // RÚT: chạm nhanh được nhắc, giữ đủ 1 giây mới hỏi.
  await p.evaluate(async()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();const c={...ldMake('F',0),evt:'none',theme:0};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c);for(let i=0;i<150&&mode!=='play';i++){document.querySelector('#firstHunt1458 .fh1458Go')?.click();await new Promise(r=>setTimeout(r,200))}});
  const r=await p.evaluate(async()=>{const e=document.getElementById('u4run'),o={pointerId:7,button:0,bubbles:true,cancelable:true,pointerType:'touch'},cho=t=>new Promise(r=>setTimeout(r,t)),noi=[],t0=toast;toast=function(m){noi.push(String(m));return t0.apply(this,arguments)};
   e.dispatchEvent(new PointerEvent('pointerdown',o));await cho(80);e.dispatchEvent(new PointerEvent('pointerup',o));const nhanh=mode,nhac=noi.some(m=>/Giữ RÚT/i.test(m));party.forEach(a=>a.hp=a.maxhp);
   e.dispatchEvent(new PointerEvent('pointerdown',o));await cho(1300);e.dispatchEvent(new PointerEvent('pointerup',o));toast=t0;return {nhanh,nhac,giu:mode,nut:[...document.querySelectorAll('#dialog button')].filter(b=>b.offsetWidth).length}});
  assert.deepEqual([r.nhanh,r.nhac,r.giu],['play',true,'pause']);assert.ok(r.nut>=2);
  // Bấm ngẫu nhiên: không bao giờ hai màn lớn cùng hiện, luôn còn nút để bấm.
  await ve();await p.evaluate(()=>Q75.recruitLinh?.());
  const bot=await p.evaluate(async()=>{const cho=t=>new Promise(r=>setTimeout(r,t)),xau=[],log=[];let r=1479;const rnd=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296),T=document.getElementById('titleScreen'),H=document.getElementById('dialog'),hien=e=>{const q=e.getBoundingClientRect(),c=getComputedStyle(e);return q.width>9&&q.height>9&&c.display!=='none'&&c.visibility!=='hidden'};
   const nut=o=>{const a=[...o.querySelectorAll('button')];for(const e of o.querySelectorAll('div'))if(e.shadowRoot)a.push(...e.shadowRoot.querySelectorAll('button'));return a.filter(x=>!x.disabled&&x.getClientRects().length)};
   for(let i=0,cut=0;i<90;i++){if(hien(T)&&hien(H)){xau.push('hai màn: '+log.slice(-4).join(' > '));break}
    if(mode==='play'||mode==='entry69'){document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();await cho(100);continue}
    const o=[...document.querySelectorAll('dialog[open]')].at(-1)||(T.classList.contains('hidden')?H:T),n=nut(o).filter(x=>!/^(hqCards|tbc)|share|fullscreen|tk77|ĐẤU BÀI|Đổi tài khoản|Chơi lại/i.test(x.id+(x.dataset.life||'')+' '+x.innerText));
    if(!n.length){if(++cut>25){xau.push('kẹt '+(o.id||o.className)+': '+log.slice(-4).join(' > '));break}await cho(200);continue}cut=0;const x=n[Math.floor(rnd()*n.length)];log.push(x.id||x.innerText.slice(0,16));x.click();await cho(130)}
   return xau});
  assert.deepEqual(bot,[]);assert.deepEqual(loi,[]);console.log('PASS xk-loi1479');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

// 14.7.9 "một bộ đồ nghề": hai bộ chữ, cỡ tối thiểu, nút đóng giống nhau, mục đang mở có đèn, không tràn, tôn trọng giảm chuyển động.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,u.endsWith('/')?u+'index.html':u);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
const dao=c=>'Q72Life.open(true);'+(c||''),ngoai="document.querySelector('[data-life=exit]').click();";
// màn: [lệnh mở, hộp, nút đóng, mục đang mở]
const MAN={
 'menu':['','#overlay'],
 'Lối về':[dao('QDan144.open()'),'#dan144','#dan144>header button','#dan144 nav [aria-pressed=true]'],
 'nhiệm vụ':[dao(ngoai+"Q82.open('day')"),'#missions82','.close82','#missions82>nav [aria-pressed=true]'],
 'nhánh luyện':[dao("Q16Forge.open(0,'tree')"),'#tree992','#treeExit992','#tree992 [aria-selected=true]'],
 'xưởng':[dao("Q16Forge.open(0,'stats')"),'#forge16'],
 'trang phục':["ldHQ();Q444Skins.open('hip-hop')",'#skin444','#skinExit444'],
 'đấu trường':["document.querySelector('#arena999Open').click()",'#arena999','.a9x'],
 'cài đặt':["document.querySelector('#prefs57').click()",'#settings57',null,'#settings57 [data-pref142][aria-pressed=true]'],
 'cách chơi':[dao("document.querySelector('[data-life=guide92]').click()"),'#hd78guide',null,'#hd78guide [aria-selected=true]'],
 'sổ tay':[dao("document.querySelector('#menu143 [data-life=book]').click()"),'#life72','#life72 .l72square','#life72 [data-life^=tab-][aria-pressed=true]'],
 'radio':[dao("document.querySelector('#menu143 [data-life=radio]').click()"),'#life72','#life72 .l72square'],
 'xếp đội':['ldHQ();Q75.openTeam(()=>ldHQ())','#doi75'],
 'trụ sở':['ldHQ()','#dialog'],
 'bảng kèo':['ldBoard(true)','#dialog']
};
(async()=>{
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/'+(process.env.Q444_SOURCE?'goc.html':'')+'?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']}),loi=[],hong=[];
 try{
  const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true}),p=await c.newPage();p.setDefaultTimeout(45000);p.on('pageerror',e=>loi.push(e.message));
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.QDanDuong&&window.QPho143&&window.Q14Story&&window.QCompass991,null,{timeout:60000});
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();LD.completed=12;LD.xp=900;LD.coins=9e5;LD.crystals=90;Q75.recruitLinh?.()});
  const cdp=await c.newCDPSession(p);await cdp.send('DOM.enable');await cdp.send('CSS.enable');const dong=new Set();
  for(const [w,h] of [[390,700],[320,568],[844,390]]){await p.setViewportSize({width:w,height:h});
   for(const [ten,[js,hop,x,muc]] of Object.entries(MAN)){const o=w+' '+ten+': ';
    await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});if(js)await p.evaluate(js);await p.waitForTimeout(420);
    const r=await p.evaluate(([hop,x,muc])=>{const top=document.querySelector(hop),bad=[],bo='.l72cassette,svg,style,script,option,#ldSound';
     if(!top||!top.checkVisibility())return {bad:['không mở được '+hop]};
     const w=document.createTreeWalker(top,NodeFilter.SHOW_TEXT);let n;
     while(n=w.nextNode()){const t=n.textContent.trim(),e=n.parentElement;if(t.length<2||e.closest(bo)||!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true}))continue;const f=parseFloat(getComputedStyle(e).fontSize);if(f>0&&f<10.45)bad.push('chữ '+f+'px «'+t.slice(0,24)+'»')}
     if(top.scrollWidth>top.clientWidth+2)bad.push('cuộn ngang '+top.scrollWidth+'>'+top.clientWidth);
     for(const e of top.querySelectorAll('button')){if(!e.offsetWidth||e.closest('.skinChoices444,.stations75')||!e.checkVisibility())continue;const q=e.getBoundingClientRect();if(q.right>innerWidth+1||q.left<-1)bad.push('nút ra ngoài màn «'+e.innerText.slice(0,16)+'»')}
     let dong=null;if(x){const e=document.querySelector(x),s=e&&getComputedStyle(e);if(!e)bad.push('thiếu nút đóng');else{const q=e.getBoundingClientRect();dong=s.backgroundImage.split('/').pop().replace(/["')]/g,'');if(q.width<36||q.height<36)bad.push('nút đóng '+q.width+'×'+q.height)}}
     if(muc){const e=document.querySelector(muc);if(!e)bad.push('thiếu mục đang mở');else if(getComputedStyle(e,'::after').content==='none'||!/nut-do/.test(getComputedStyle(e).borderImageSource))bad.push('mục đang mở không có tấm đỏ và đèn')}
     return {bad,dong}},[hop,x,muc]);
    for(const t of r.bad)hong.push(o+t);if(r.dong)dong.add(r.dong);
    if(w===390){const {root:g}=await cdp.send('DOM.getDocument'),{nodeIds}=await cdp.send('DOM.querySelectorAll',{nodeId:g.nodeId,selector:hop+' :is(button,b,small,p,h2,h3,span)'});
     for(const nodeId of nodeIds.slice(0,140)){const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});for(const f of fonts)if(!/^Chu (Hem|De) 1477$/.test(f.familyName))hong.push(o+'phông lạ '+f.familyName)}}
   }}
  assert.deepEqual([...new Set(hong)],[]);
  assert.deepEqual([...dong],['phi-tat.webp'],'mọi nút đóng cùng một bánh răng');
  // Bấm được ngay khi hộp vừa mở, và hộp mở xong trong 220 ms.
  await p.setViewportSize({width:390,height:700});await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();document.querySelector('#prefs57').click()});
  const a=await p.evaluate(()=>{const d=document.querySelector('#settings57'),l=d.getAnimations().map(x=>x.effect.getTiming());document.querySelector('[data-pref142=sound]').click();return {ms:Math.max(...l.map(t=>t.duration)),lap:l.some(t=>t.iterations>1),page:d.dataset.pref142}});
  assert.ok(a.ms>0&&a.ms<=220,'hộp mở '+a.ms+' ms');assert.equal(a.lap,false);assert.equal(a.page,'sound');
  // Giảm chuyển động: không cử động nào của bộ này.
  for(const kieu of ['may','game']){await p.emulateMedia({reducedMotion:kieu==='may'?'reduce':'no-preference'});
   const con=await p.evaluate(async k=>{document.body.classList.toggle('ui57-still',k==='game');for(const d of document.querySelectorAll('dialog[open]'))d.close();document.querySelector('#prefs57').click();await new Promise(r=>setTimeout(r,20));
    const ra=document.getAnimations().map(x=>x.animationName).filter(n=>/1479$/.test(n||''));document.body.classList.remove('ui57-still');return ra},kieu);
   assert.deepEqual(con,[],'giảm chuyển động ('+kieu+')')}
  assert.deepEqual(loi,[]);
  console.log('xk-giaodien1479 đạt');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

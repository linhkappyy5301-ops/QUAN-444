// 14.7.3: phố không vẽ bằng CPU, đổi mặt không giật, hộp Lối về đứng yên, chữ nằm trong khung, hai lối chơi, dẫn đường từng chỗ.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,u.endsWith('/')?u+'index.html':u);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/'+(process.env.Q444_SOURCE?'goc.html':'')+'?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']}),loi=[];
 const mo=async(w,h)=>{const c=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true}),p=await c.newPage();p.setDefaultTimeout(45000);p.on('pageerror',e=>loi.push(e.message));
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.QDanDuong&&window.QPho143&&window.Q14Story,null,{timeout:60000});return p};
 const dao=p=>p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();Q72Life.open(true)});
 try{
  // Người mới: mỗi lần về đảo được chỉ một chỗ.
  let p=await mo(390,844);await p.evaluate(()=>Q14Story.skipIntro(true));await dao(p);await p.waitForTimeout(2500);
  assert.equal(await p.evaluate(()=>document.querySelectorAll('#life72 .mu1473').length),8,'đảo ban đầu phải gọn');
  assert.equal(await p.evaluate(()=>!!document.querySelector('.chi1473')),false,'chưa thắng kèo nào thì chưa chỉ chỗ mới');
  await p.evaluate(()=>{LD.completed=1});await dao(p);await p.waitForSelector('.chi1473 .chinh1473');
  assert.equal(await p.evaluate(()=>document.querySelector('.chi1473 h3').textContent),'Xưởng Sắt');
  await p.tap('.chi1473 [data-d1473=later]');await p.waitForTimeout(900);
  assert.deepEqual(await p.evaluate(()=>[!!document.querySelector('.chi1473'),QDanDuong.known('forge'),QDanDuong.known('hq')]),[false,true,false],'mỗi lần về đảo chỉ một chỗ');
  // Chọn từ danh sách nhà thám hiểm thì chỗ đó mở ngay.
  await p.evaluate(()=>{QDan144.open();document.querySelector('[data-go144="way-kham"]').click()});
  assert.equal(await p.evaluate(()=>QDan144.way),'kham');
  await p.evaluate(()=>[...document.querySelectorAll('#dan144 [data-go144=labmap444]')][0].click());
  assert.equal(await p.evaluate(()=>QDanDuong.known('labmap444')),true);
  await p.reload();await p.waitForFunction(()=>window.QDan144);
  await p.context().close();
  // Người đang chơi dở: thấy cả bản đồ, không bị dắt lại từ đầu.
  p=await mo(390,844);await p.evaluate(()=>Q14Story.skipIntro());await dao(p);await p.waitForTimeout(1200);
  assert.equal(await p.evaluate(()=>document.querySelectorAll('#life72 .mu1473').length),0);
  for(const [w,h] of [[390,700],[320,568],[844,390]]){
   await p.setViewportSize({width:w,height:h});await dao(p);await p.evaluate(()=>QDan144.open());
   const cao=[];
   for(const cmd of ['tab-0','way-truyen','way-kham','tab-1','tab-2','tab-3']){
    await p.evaluate(c=>document.querySelector('#dan144 [data-go144="'+c+'"]').click(),cmd);await p.waitForTimeout(60);
    const r=await p.evaluate(()=>{const d=document.getElementById('dan144'),a=d.getBoundingClientRect(),bad=[];
     for(const e of d.querySelectorAll('button')){if(!e.offsetWidth)continue;const q=e.getBoundingClientRect(),g=document.createRange();
      const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.textContent.trim())continue;g.selectNodeContents(n);for(const t of g.getClientRects())if(t.width&&(t.left<q.left+4||t.right>q.right-4||t.top<q.top-1||t.bottom>q.bottom+1))bad.push(e.innerText.slice(0,30))}}
     if(d.scrollWidth>d.clientWidth+1)bad.push('cuộn ngang');return {box:[a.top,a.height].map(Math.round).join(),bad}});
    cao.push(r.box);assert.deepEqual(r.bad,[],w+'×'+h+' '+cmd);
   }
   assert.equal(new Set(cao).size,1,'hộp phải đứng yên khi đổi mục: '+cao);
  }
  // Một bộ chữ cho cả game: không màn nào rơi về chữ của máy.
  await p.setViewportSize({width:390,height:700});
  const cdp0=await p.context().newCDPSession(p);await cdp0.send('DOM.enable');await cdp0.send('CSS.enable');
  for(const [ten,js] of [['đảo','Q72Life.open(true)'],['Lối về','Q72Life.open(true);QDan144.open()'],['trụ sở','ldHQ()'],['bảng kèo','ldBoard(true)']]){
   await dao(p);await p.evaluate(js);await p.waitForTimeout(700);await p.evaluate(()=>document.fonts.ready);
   const {root:r0}=await cdp0.send('DOM.getDocument'),la=new Set();
   for(const sel of ['#life72[open] button','#dan144[open] button','#dialog:not(.hidden) button','#dialog:not(.hidden) span']){
    const {nodeIds}=await cdp0.send('DOM.querySelectorAll',{nodeId:r0.nodeId,selector:sel});
    for(const nodeId of nodeIds.slice(0,30)){const {fonts}=await cdp0.send('CSS.getPlatformFontsForNode',{nodeId});for(const f of fonts)if(!/^Chu (Hem|De) 1477$/.test(f.familyName))la.add(f.familyName)}
   }
   assert.deepEqual([...la],[],'chữ lạ ở '+ten);
  }
  // 14.7.8: trụ sở đã giấu thì không được hiện cạnh menu.
  await dao(p);assert.equal(await p.evaluate(()=>{ldHQ();document.getElementById('dialog').classList.add('hidden');return getComputedStyle(document.getElementById('dialog')).display}),'none');
  // 14.7.8: người dân vẽ to vẫn đủ từ đầu tới chân.
  for(const co of [172,300,520])assert.ok(await p.evaluate(h=>{const c=document.createElement('canvas');c.width=600;c.height=600;const g=c.getContext('2d');V10Residents.draw(g,300,560,h,58,0);
   const d=g.getImageData(0,0,600,600).data;let t=600,b=0,r=0;for(let y=0;y<600;y++){let n=0;for(let x=0;x<600;x++)if(d[(y*600+x)*4+3]>40)n++;if(n){t=Math.min(t,y);b=y;r=Math.max(r,n)}}return b-t>h*.85&&r<h*.75&&r>h*.3},co),'người dân bị cắt ở cỡ '+co);
  // 14.7.8: mỗi trang phục là một thẻ có hình.
  await p.evaluate(()=>{ldHQ();Q444Skins.open('hip-hop')});await p.waitForTimeout(2500);
  assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.skinChoices444 [data-skin]')].slice(0,4).filter(b=>{const c=b.querySelector('canvas');return !c||!c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>99)}).map(b=>b.dataset.skin)),[]);
  // Phố: canvas không bị ép vẽ bằng CPU; đẩy cần gần thẳng đứng không làm đổi mặt liên tục.
  await p.setViewportSize({width:390,height:700});await dao(p);await p.evaluate(()=>{document.querySelector('[data-life=exit]').click();QDo99.enter(true)});await p.waitForSelector('#doStick',{state:'visible'});await p.waitForTimeout(1500);
  assert.equal(await p.evaluate(()=>!!document.getElementById('doMem')),false,'thuyền giấy đã bỏ');
  assert.equal(await p.evaluate(()=>!!document.getElementById('doCanvas').getContext('2d').getContextAttributes?.().willReadFrequently),false);
  const cdp=await p.context().newCDPSession(p),s=await p.locator('#doStick').boundingBox(),x=s.x+s.width/2,y=s.y+s.height/2,mat=[];
  const touch=(t,dx,dy)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:t==='touchEnd'?[]:[{x:x+dx,y:y+dy}]});
  await touch('touchStart',0,0);
  for(let i=0;i<14;i++){await touch('touchMove',i%2?5:-5,-28);await p.waitForTimeout(70);mat.push(await p.evaluate(()=>QDo99.state.dir))}
  await touch('touchEnd');
  assert.equal(new Set(mat).size,1,'mặt nhân vật lật qua lại: '+mat);
  assert.deepEqual(loi,[]);console.log('PASS loive1473');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

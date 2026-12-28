// node tests/diban114.cjs · 11.4: đi trọn chương Kẻ Gác Cổng qua ba thế giới.
// Kiểm: cổng nào cũng mở thẳng vào truyện (không menu, không tập), thoại có người đứng diễn, thua thì đánh lại không phải nghe lại, thắng thì về đúng chương kế.
// Cần Playwright và Chromium (CHROMIUM_PATH nếu cần).
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 assert.equal(require('node:child_process').spawnSync('python3',[path.join(root,'tools/gom.py'),'--kiem']).status,0,'chạy lại tools/gom.py');
 await new Promise(d=>srv.listen(0,d));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 try{
  const c=await b.newContext({viewport:{width:1280,height:720}}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message+' '+(e.stack||'').split('\n')[1]));
  p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))errors.push(r.status()+' '+r.url())});
  const url='http://localhost:'+srv.address().port+'/11/index.html?khach';
  const open=async()=>{await p.goto(url);await p.waitForFunction(()=>globalThis.Q11&&globalThis.Q30Coach&&globalThis.Q11Gifts,null,{timeout:60000});await p.waitForTimeout(1200)};
  await open();
  await p.evaluate(()=>{Q25Campaign.start();const L=Q98Save.local,s=JSON.parse(L.getItem('qt444-mvs25'));Object.assign(s,{started:true,seen:['weeks','heart','star','argue'],fell:true,round:20,visit:20,next:99});L.setItem('qt444-mvs25',JSON.stringify(s));LD.completed=12;LD.upgrades[0]=4;LD.missions82.second=LD.missions82.second.map(()=>true);LD.missions82.tailor85['anh-hung']=99;ldSave();L.setItem('q444-skin-v1','anh-hung');L.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}))});
  await open();
  assert(await p.evaluate(()=>Q25Campaign.gateReady()),'tới chương Kẻ Gác Cổng');

  // Mỗi cảnh có lời phải có sân khấu với người thật sự được vẽ.
  for(const id of ['boat','sau','weeks','heart','argue','chosen','return','home','market']){
   assert(await p.evaluate(id=>Q25Lines.play(id,()=>{}),id),id);
   // Require an actual painted cast instead of guessing when it will arrive.
   const colors=await p.waitForFunction(id=>{
    const v=document.querySelector('#q25lines .q31cast');
    if(Q25Lines.active!==id||!v?.width||!v.height)return false;
    const d=v.getContext('2d').getImageData(0,0,v.width,v.height).data,s=new Set();
    for(let i=0;i<d.length;i+=4*997)s.add(d[i]>>4<<8|d[i+1]>>4<<4|d[i+2]>>4);
    return s.size>12&&s.size;
   },id,{timeout:20000,polling:150});
   const n=await colors.jsonValue();await colors.dispose();
   assert(n>12,'sân khấu '+id+' '+n);
   await p.evaluate(()=>document.querySelector('#q25lines').close());
   // The close event is delivered asynchronously after the last canvas frame.
   await p.waitForFunction(()=>!Q25Lines.active&&!document.querySelector('#q25lines'));
  }
  const world=async name=>{let f;for(let i=0;i<600&&!f;i++){f=p.frames().find(f=>f.url().includes(name));if(!f)await p.waitForTimeout(100)}assert(f,name);return f};
  const talking=f=>f.waitForFunction(()=>globalThis.Q31Bong?.active,null,{timeout:60000});
  const read=async f=>{let n=0;for(;n<30;n++){if(f.isDetached()||!await f.evaluate(()=>Q31Bong.active).catch(()=>false))break;await p.waitForTimeout(160);await p.keyboard.press('Enter')}return n};
  const veil=()=>p.evaluate(()=>!!document.querySelector('#rift11 .rach31:not([data-mo])'));

  // 11.6: cảnh Bà Tư đỡ cổng → đánh Bảy Móc tại Hẻm Trên Cao → hắn xé không gian → Low Poly → dị bản cũ → đánh dứt điểm.
  let f;
  const noi=()=>p.evaluate(()=>document.querySelector('#hem111')?.dataset.view==='intro'?document.querySelector('#hem111').dataset.noi:null);
  const film=async()=>{const seen=[];for(let i=0;i<900;i++){const n=await noi();if(!n)break;if(n==='giu'){if(seen.at(-1)!=='giu'){seen.push('giu');await p.keyboard.down('j')}await p.waitForTimeout(150);continue}if(seen.at(-1)==='giu')await p.keyboard.up('j');if(n==='im'){seen.at(-1)==='im'||seen.push('im');await p.waitForTimeout(100);continue}
   seen.push(n);await p.waitForTimeout(260);await p.keyboard.press('Enter');await p.waitForTimeout(40)}return seen};
  // 11.8: bản lưu cũ chưa gặp Bà Tư ngoài hiên thì gặp trước, rồi mới ra cổng.
  await p.evaluate(()=>Q25Campaign.go('gate'));
  await p.waitForFunction(()=>Q36Canh.active,null,{timeout:20000});
  for(let i=0;i<400&&await p.evaluate(()=>Q36Canh.active);i++){await p.waitForTimeout(260);await p.keyboard.press('Enter')}
  assert(await p.evaluate(()=>JSON.parse(Q98Save.local.getItem('qt444-mvs25')).seen.includes('hien')),'đã gặp bà ngoài hiên');
  await p.waitForFunction(()=>document.querySelector('#hem111')?.dataset.phim,null,{timeout:60000});
  const cong=await film();
  assert(cong.filter(n=>n==='tu').length>=5&&cong.includes('nho')&&cong.includes('giu')&&cong.filter(n=>n==='im').length>=8,'cảnh Bà Tư diễn trọn: '+cong);
  await p.waitForFunction(()=>document.querySelector('#hem111')?.dataset.view==='fight',null,{timeout:90000});
  assert.equal(await p.evaluate(()=>Q11.hemDone()),false);
  await p.evaluate(()=>document.querySelector('#hem111 > iframe').gate22.result(true,50,100));
  const rach=await film();assert(rach.includes('boss')&&rach.filter(n=>n==='im').length===5,'cảnh xé không gian: '+rach);
  f=await world('low-poly');
  // Thoát ra giữa chừng rồi quay lại: không phải đánh lại Hẻm Trên Cao.
  await p.evaluate(()=>document.querySelector('#rift11 .riftExit').click());await p.waitForTimeout(500);
  assert.deepEqual(await p.evaluate(()=>[Q14Gate.active,Q11.hemDone(),Q25Campaign.gateReady()]),[false,true,true]);
  await p.evaluate(()=>Q25Campaign.go('gate'));
  f=await world('low-poly');await talking(f);while(await veil())await p.waitForTimeout(60);
  assert.equal(await read(f),5,'thoại Low Poly');
  const z=await f.evaluate(()=>getComputedStyle(document.getElementById('hud')).display);assert.notEqual(z,'none');
  await f.evaluate(()=>Q31Low.end(true));await talking(f);assert.equal(await read(f),2);
  await p.waitForFunction(()=>Q11.lowDone(),null,{polling:100,timeout:30000});
  f=await world('dau-di-ban');
  // Trong lúc vết rách còn che thì có gì bên dưới cũng không thấy; mở ra là phải đang ở cảnh truyện.
  assert(await veil(),'vết rách che lúc tải');
  while(await veil())await p.waitForTimeout(60);
  assert(await f.evaluate(()=>Q31Bong.active&&mode==='play'),'mở ra là vào truyện');
  assert.equal(await f.evaluate(()=>[...document.querySelectorAll('dialog[open]')].length),0);
  // 11.5: người chơi bước vào bằng tiến trình thật; máy mượn lại khung vẽ cũng không bật bảng Tạm dừng đè lên truyện.
  const now=await p.evaluate(()=>JSON.stringify([LD,Q444Skins.current]));
  assert.deepEqual(await f.evaluate(()=>[LD.upgrades[0],Q444Skins.current,Q82.hasSecond(0)]),[4,'anh-hung',true],'cấp, áo, chiêu theo vào');
  await f.evaluate(()=>{const c=document.getElementById('game');c.dispatchEvent(new Event('contextlost',{cancelable:true}));c.dispatchEvent(new Event('contextrestored'))});await p.waitForTimeout(200);
  assert.deepEqual(await f.evaluate(()=>[mode,Q31Bong.active]),['play',true],'không hiện bảng Tạm dừng');
  assert.equal(await read(f),14,'đủ câu dị bản cũ');
  await p.waitForTimeout(700);
  assert.deepEqual(await f.evaluate(()=>[mode,!!boss,QArena999.active,QArena999.state.team.length]),['play',true,true,3]);
  // Thua: đánh lại, không nghe lại thoại.
  await f.evaluate(()=>finish(false));await p.waitForFunction(()=>/Đánh lại/.test(document.querySelector('#rift11 footer')?.textContent||''),null,{timeout:20000});
  await p.click('#rift11 footer button');await p.waitForTimeout(400);f=await world('dau-di-ban');
  while(await veil())await p.waitForTimeout(60);
  assert(await f.evaluate(()=>!Q31Bong.active&&mode==='play'&&!!boss),'đánh lại vào thẳng trận');
  await f.evaluate(()=>finish(true));await talking(f);assert.equal(await read(f),3,'Bé Hồng');
  assert.equal(await p.evaluate(()=>JSON.stringify([LD,Q444Skins.current])),now,'trận không ghi gì vào hồ sơ thật');
  for(let i=0;i<100&&!f.isDetached();i++)await p.waitForTimeout(100); // khung cũ phải gỡ xong, không thì bắt nhầm nó
  f=await world('dau-di-ban');while(await veil())await p.waitForTimeout(60);await talking(f);
  assert.equal(await read(f),2,'đuổi Bảy Móc');await p.waitForTimeout(700);
  await f.evaluate(()=>finish(true));await talking(f);assert.equal(await read(f),1);
  await p.waitForFunction(()=>Q25Campaign.gateDone()&&Q25Lines.active==='regret',null,{timeout:20000});
  assert(await p.evaluate(()=>Q11.complete()),'xong tuyến Rách Dị Bản');
  await p.keyboard.press('Escape');await p.waitForTimeout(300);
  assert.equal(await p.evaluate(()=>Q25Campaign.plan().id),'chosen','qua đúng chương kế');
  assert.deepEqual(errors,[]);
  console.log('dị bản 11.4 ✓');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

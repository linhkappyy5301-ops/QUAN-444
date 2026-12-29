// node tests/v30.cjs · 11.1: kèo tiếp, việc lẻ hạng F–S, vào cảnh trùm, ăn mừng, chỉ đường, phím, nhạc, tải ảnh.
// Cần Playwright và Chromium (CHROMIUM_PATH nếu cần).
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{
 const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
 fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)});
});
(async()=>{
 await new Promise(d=>srv.listen(0,d));
 const url='http://localhost:'+srv.address().port+'/11/index.html?khach';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--autoplay-policy=no-user-gesture-required']});
 try{
  const c=await b.newContext({viewport:{width:1280,height:720}}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message+' '+(e.stack||'').split('\n')[1]));
  p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))errors.push(r.status()+' '+r.url())});
  const open=async()=>{await p.goto(url);await p.waitForFunction(()=>globalThis.Q30Coach&&globalThis.Q11Gifts,null,{timeout:60000});await p.waitForTimeout(1500)};
  const life=(work,extra={})=>p.evaluate(([work,extra])=>{
   const s=Q72Life.read();delete s.post80;LD.receipt80='';Object.assign(s,{cash:0,slot:0,journal:[],run:false,clues:0,work86:work},extra);
   Q98Save.local.setItem('qt444-life-v1',JSON.stringify(s));
   Object.assign(LD,{completed:12,xp:6000,rankPaid23:6,coins:50000,crystals:90,discovered:['HOA HUYẾT']});LD.roster75.joined=[0,1,2];ldSave();
   Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));Q98Save.local.setItem('q444-cho-xem-ao-v1','[]');
   Q25Campaign.started()||Q25Campaign.start();
  },[work,extra]);
  await open();

  // Mini game: thắng được ở mọi hạng, trả công dưới kèo săn hạng A.
  const wins=[0,1,3,6,10,15,21],pay={};
  for(const level of [0,2,4,6])for(const job of [0,2,3]){
   await life([wins[level],0,wins[level],wins[level]]);await open();
   await p.evaluate(()=>{Q30Coach.seen;Q72Life.open(true)});await p.waitForTimeout(500);
   await p.evaluate(()=>{for(let k=0;k<4;k++)document.querySelectorAll('dialog[open]:not(#life72)').forEach(d=>d.close())});
   const r=await p.evaluate(async job=>{
    const q=s=>document.querySelector('#life72 '+s),wait=ms=>new Promise(r=>setTimeout(r,ms));
    q('[data-life=jobs23],[data-life=crew]')?.click();await wait(80);q('[data-life="viec-'+job+'"]').click();await wait(120);
    const rank=q('.rank86').textContent,before=LD.coins;
    for(let k=0;k<900&&!q('[data-work=finish]')&&q('.viec79:not(.thua30)');k++){
     if(job===0){
      // Chạm đúng quái để khóa nét khi còn lượt, tự canh khung ở hạng cao.
      q('.lens79 [data-work=aim]').click();
      if(!q('.lens79[data-focus=sharp]'))throw Error('Không canh được tâm ảnh hạng '+rank);
      q('[data-work=snap]').click();
      if(document.querySelectorAll('#life72 .roll79 .print143 svg').length!==k+1)throw Error('Thiếu ảnh đúng tâm hạng '+rank);
      await wait(12);
     }else if(job===2){
      const give=q('[data-work=deliver]');if(!give.disabled){give.click();await wait(10);continue}
      // Tính đường độc lập, ghé ô lửa trước khi tới khách. Mũi tên phải chỉ một đường ngắn nhất.
      const road=q('.road79'),t=[...road.querySelectorAll('button[data-work]')],cols=+getComputedStyle(road).getPropertyValue('--cols86');
      const find=cls=>t.findIndex(b=>b.classList.contains(cls)),at=find('at79'),goal=find('to79'),fire=find('fuel143'),n=find('hint143');
      const to=fire<0?goal:fire,blocked=i=>t[i].classList.contains('block143')||(fire>=0&&i===goal);
      const D=[],Q=[to];D[to]=0;
      for(const i of Q)for(const j of [i-cols,i+cols,i%cols?i-1:-1,i%cols<cols-1?i+1:-1])if(j>=0&&j<t.length&&D[j]==null&&!blocked(j)){D[j]=D[i]+1;Q.push(j)}
      if(!t[n]||t[n].disabled||D[n]!==D[at]-1)throw Error('Sai đường giao cơm hạng '+rank+' từ '+at+' đến '+to);
      t[n].click();await wait(8);
     }else{
      const want=q('.flyer79 b').textContent,M={'Sạp vải':/lụa|áo dài/i,'Sạp đá':/thạch anh|đá quý/i,'Sạp băng':/nhạc/i,'Tiệm sửa xe':/bánh xe|lốp/i,'Quán ốc':/ốc/i,'Xe bánh mì':/bánh mì|đặc biệt/i};
      [...document.querySelectorAll('#life72 .walk79 button')].find(b=>M[want].test(b.querySelector('b').textContent)).click();await wait(20);
     }
    }
    const grade=q('.viec79')?.dataset.grade30,f=q('[data-work=finish]');if(!f)return {rank,fail:q('.status79')?.textContent};
    f.click();await wait(150);return {rank,grade,gain:LD.coins-before,next:!!q('[data-life=hunt30]'),again:!!q('[data-life^=viec-]'),screen:q('[data-screen]')?.dataset.screen};
   },job);
   assert.equal(r.rank,'FEDCBAS'[level],'hạng việc '+JSON.stringify(r));assert(r.grade,'xong việc '+job+' '+JSON.stringify(r));
   assert(r.gain>0&&r.gain<20000,'công dưới kèo A '+r.gain);assert(r.next&&r.again,'có nút làm tiếp '+JSON.stringify(r));
   pay[job+r.rank]=r.gain+r.grade;
  }
  console.log('công việc lẻ',JSON.stringify(pay));

  // Hết giờ thì cho làm lại, công giảm. Hạ hạng được.
  await life([0,0,0,21]);await open();await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());Q72Life.open(true)});await p.waitForTimeout(300);
  const late=await p.evaluate(async()=>{const q=s=>document.querySelector('#life72 '+s),wait=ms=>new Promise(r=>setTimeout(r,ms));
   q('[data-life=jobs23],[data-life=crew]').click();await wait(60);q('[data-life="viec-3"]').click();await wait(60);q('[data-work=rank-down]').click();await wait(60);const rank=q('.rank86').textContent;
   for(let k=0;k<40&&!q('.thua30');k++){const w=q('.flyer79 b').textContent,wrong=[...document.querySelectorAll('#life72 .walk79 button')].find(b=>!(/lụa|áo dài/i.test(b.textContent)&&w==='Sạp vải')&&!(/ốc/i.test(b.textContent)&&w==='Quán ốc')&&!(/nhạc/i.test(b.textContent)&&w==='Sạp băng')&&!(/thạch|đá quý/i.test(b.textContent)&&w==='Sạp đá')&&!(/lốp|bánh xe/i.test(b.textContent)&&w==='Tiệm sửa xe')&&!(/bánh mì|đặc biệt/i.test(b.textContent)&&w==='Xe bánh mì'));wrong.click();await wait(15)}
   return [rank,q('.status79').textContent,!!q('[data-work=again]')]});
  assert.equal(late[0],'A');assert(/Hết giờ/.test(late[1])&&late[2],late.join());

  // Kèo tiếp: hết kèo → N → vào thẳng trận mới, đúng một buổi.
  await life([0,0,0,0]);await open();
  assert(await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());return Q30Next.start()}),'bắt đầu kèo');
  const play=async()=>{for(let i=0;i<40;i++){if(await p.evaluate(()=>mode==='play'))return;await p.keyboard.press('Enter');await p.waitForTimeout(250)}throw Error('không vào trận')};
  await play();
  for(let n=1;n<=3;n++){
   await p.evaluate(()=>{const g=ldReady;ldReady=()=>true;ldComplete(true);ldReady=g});await p.waitForTimeout(700);
   for(let i=0;i<6;i++){if(!await p.evaluate(()=>!!document.querySelector('dialog[open]')))break;await p.keyboard.press('Escape');await p.waitForTimeout(700)}
   const [text,old]=await p.evaluate(()=>[document.getElementById('next30')?.innerText,ldContract.id]);assert(/tiếp/i.test(text),'nút kèo tiếp '+text);
   await p.keyboard.press('n');await play();
   const [slot,id,sau]=await p.evaluate(()=>[Q72Life.read().slot,ldContract.id,!!document.querySelector('#sau106')]);
   assert.equal(slot,n+1);assert.notEqual(id,old);assert(!sau);
  }

  // Trùm: cận cảnh, đứng hình, phím bất kỳ để bỏ qua, chỉ một lần.
  const bossy=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));let c;do c=ldMake('S');while(!c.boss);c.evt='none';ldContract=c;ldAccepted=true;ldRewarded=false;chosen=0;reset(0);mode='play';q4Enter(Q4.plan.length-1);
   for(let i=0;i<60&&!Q30Scene.active;i++)await wait(50);const at=[boss.x,boss.hp],on=Q30Scene.active,name=document.querySelector('#canh30 b').textContent;await wait(500);return [on,name,at[0]===boss.x]});
  assert.equal(bossy[0],true);assert(bossy[1].length>2&&bossy[2]);
  // A slow machine may still be inside the first instant, when keys are held back.
  for(let i=0;i<20&&await p.evaluate(()=>Q30Scene.active);i++){await p.keyboard.press('j');await p.waitForTimeout(150)}
  await p.waitForTimeout(900);assert.equal(await p.evaluate(()=>Q30Scene.active&&document.querySelector('#canh30').className!=='sao30'),false,'không lặp lại');
  // Sao băng.
  assert(await p.evaluate(async()=>{const c={...ldMake('C'),evt:'none',boss:false};ldContract=c;ldAccepted=true;ldRewarded=false;reset(0);mode='play';await new Promise(r=>setTimeout(r,700));player.inv=99;Q64Meteor.force();await new Promise(r=>setTimeout(r,250));return Q30Scene.active}),'cận cảnh sao băng');
  await p.waitForTimeout(400);await p.keyboard.press(' ');

  // Nhạc: mở đầu → verse → hook 1 → bài khác.
  assert.deepEqual(await p.evaluate(()=>['tron-alt','tron-a','tron-hook'].map(Q444Score.path)),['nhac/803/tron-alt.mp3','nhac/803/tron-a.mp3','nhac/803/tron-hook.mp3']);
  const seqs=await p.evaluate(()=>{const M=Q4Music._M,o=[];const keep={h:M.hadMedia,c:M.curId,t:M.mediaSince};for(const id of ['tron-alt','tron-a','tron-hook']){M.hadMedia=true;M.curId=id;M.mediaSince=Date.now()-1e6;o.push(Q444Score.cue('street'))}return o});
  if(!(await p.evaluate(()=>!!Q444Score.state().now))){assert.equal(seqs[0],'tron-a');assert.equal(seqs[1],'tron-hook');assert(!/^tron/.test(seqs[2]),seqs[2])}

  // Thoại: không còn câu sến giữa Duy và Linh.
  for(const f of ['v25-lines.js','v25-campaign.js','rift11.js'])assert(!/chầm|yêu ơi|em thương anh|người yêu|về đây với em/i.test(fs.readFileSync(path.join(root,'11/choi',f),'utf8')),f);

  // Chỉ đường bật lại, tự hiện trên đảo, Enter đi hết.
  await p.evaluate(()=>{menu();document.querySelectorAll('dialog[open]').forEach(d=>d.close());Q30Coach.replay();Q72Life.open(true)});
  assert.deepEqual(await p.evaluate(()=>[Q30Scene.active,document.getElementById('canh30').hidden]),[false,true],'Đã về đảo thì đóng cận cảnh, kể cả lúc máy chậm');
for(let i=0;i<70&&!await p.evaluate(()=>{(window.__log??=[]).push([Q30Coach.page,!!Q14Story.active,!!document.getElementById('q25lines'),[...document.querySelectorAll('dialog[open]')].map(d=>d.id).join('+'),!!document.querySelector('.landing93')].join());if(Q30Coach.page==='truyen2'){window.__truyen=1;document.querySelector('#chi30 [data-c30=go]').click()}return Q30Coach.page==='dao2'});i++){await p.evaluate(()=>{for(const id of ['tuong30','gift11','hang999'])document.getElementById(id)?.open&&document.getElementById(id).close()});if(await p.evaluate(()=>!!Q14Story.active||!!document.querySelector('#story25[open]')))await p.keyboard.press('Escape');await p.waitForTimeout(300)}
  assert.equal(await p.evaluate(()=>Q30Coach.page),'dao2',await p.evaluate(()=>[...new Set(__log)].join(' > ')));
  assert.equal(await p.evaluate(()=>window.__truyen),1,'hướng dẫn cốt truyện hiện trước');
  for(let i=0;i<6&&await p.evaluate(()=>Q30Coach.page==='dao2');i++){await p.keyboard.press('Enter');await p.waitForTimeout(250)}
  assert(await p.evaluate(()=>Q30Coach.seen.dao2===1));

  // 11.3.2: mỗi màn đúng bài hướng dẫn, băng chỉ của áo hợp, trùm nằm giữa cảnh giới thiệu, mục tiêu theo cốt truyện.
  const v1132=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms)),shut=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   const lesson=async go=>{shut();Q30Coach.replay();menu();go();for(let i=0;i<30&&!Q30Coach.page;i++)await wait(120);return Q30Coach.page};
   const forge=path=>()=>{ldHQ();Q16Forge.open(0,'stats');document.querySelector('#forge16 [data-path='+path+']').click()};
   const pages=[await lesson(forge('skills')),await lesson(forge('tree')),await lesson(forge('book')),await lesson(()=>Q82.open('skills',0)),await lesson(()=>Q82.open('day'))];
   shut();menu();const task=Q72Life.read().run?null:QPlan991.list()[0];
   const e={frozen:2};Q30He.tag(e);const base=Q30He.of(e);
   Q25Campaign.open();const book=[!!document.querySelector('#story25 .nay'),document.querySelectorAll('#story25 .luat30 dt').length,document.querySelector('#story25 h2')?.textContent];shut();
   return {pages,tag:task?.tag||task?.title,base,burst:Q30He.burst(),fire:Q30He.palette('linh-hoa')?.[0],book,trial:!!document.querySelector('#titleScreen #q14reel')}});
  assert.deepEqual(v1132.pages,['chieu2','nhanh2','kho2','nvchieu2','nvviec2']);assert.equal(v1132.base,null);assert.equal(v1132.burst,null);assert(v1132.fire);
  assert.deepEqual(v1132.book,[true,6,'Cốt truyện']);assert.equal(v1132.trial,false);assert(/Cốt truyện/.test(v1132.tag),v1132.tag);
  const ret=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));document.querySelectorAll('dialog[open]').forEach(d=>d.close());ldContract={...ldMake('A'),evt:'none',boss:true,theme:null,boss997:'ret'};chosen=0;ldAccepted=true;ldRewarded=false;reset(0);mode='play';q4Enter(Q4.plan.length-1);for(let i=0;i<60&&!Q30Scene.active;i++)await wait(50);await wait(900);const [x,y]=u4W2S(boss.x,boss.y,60),c=u4CanvasBox();return [boss.name,(x-c.ox)/(c.s*VW),(y-c.oy)/(c.s*VH)]});
  assert.equal(ret[0],'Rết Ngàn Đốt');assert(Math.abs(ret[1]-.5)<.1&&ret[2]>.25&&ret[2]<.75,String(ret));

  // Ảnh skin: file bị rớt lần đầu vẫn tự tải lại và hiện đủ hai dạng.
  let dropped=0;await p.route(/v19\/(quai|evo)\.png/,r=>dropped++<2?r.abort():r.continue());
  await open();await p.evaluate(()=>Q16Skins.ready);
  const blank=await p.evaluate(()=>{const bad=[];for(const o of Q82.outfits())for(const evo of [false,true]){const cv=document.createElement('canvas');cv.width=390;cv.height=404;const ok=Q16Skins.preview(cv,o.id,evo),d=cv.getContext('2d').getImageData(0,0,390,404).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i]>40)n++;if(!ok||n<1500)bad.push(o.id+evo)}return bad});
  assert.deepEqual(blank,[]);assert(dropped>=2);
  // 11.2: tên, khu, hai dạng trong tủ đồ, Kho chiêu không được trống.
  const v112=await p.evaluate(async()=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms));document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   const zones=Q75.regions.map(z=>z.district+'/'+z.name+':'+z.heroes.join());
   Q444Skins.open('ben-cang');await wait(900);
   const full=['skinHuman444','skinQuai444'].map(id=>{const c=document.getElementById(id),w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;let n=0,edge=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>40){n++;if(!x||!y||x===w-1||y===h-1)edge++}return n>400&&!edge});
   document.getElementById('skin444').close();
   Q18Book.open(0,undefined,'original',()=>{});await wait(700);
   const book=document.getElementById('book18'),shown=[...book.querySelectorAll('[data-look],nav button')].filter(b=>b.getClientRects().length).length;book.close();
   return {names:[chars[0].name,chars[7].name],zones,full,shown}});
  assert.deepEqual(v112.names,['QUÁI! lêDUY','BRINGHEAVENTOYOU']);
  assert.deepEqual(v112.zones,['Quận 444/Xuân Về:0,1,2,8','Quận 444/Bến tàu:9','Quận 444/Chợ Mù:6,3','Quận 444/Phỉ Thúy:7','Quận 444/Cống Ngầm:4','Quận 222/Quận 222:5']);
  assert.deepEqual(v112.full,[true,true]);assert(v112.shown>8,'Kho chiêu trống');
  assert.deepEqual(errors,[]);
  console.log('v30: OK');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1;srv.close()});

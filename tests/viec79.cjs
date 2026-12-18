// Playwright. Guest save only. Exercise a finger tap, a drag and the keyboard path.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const url='https://game.test/index.html?khach',root=path.resolve(__dirname,'../choi');
async function run(browser,width,height,reduce){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:reduce?'reduce':'no-preference'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
 const read=()=>p.evaluate(()=>Q72Life.read());
 const wallet=async amount=>assert.deepEqual(await p.evaluate(()=>[LD.coins,Q72Life.read().cash]),[amount,amount]);
 const tap=s=>p.tap(s);
 const snap=async name=>{if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,name+width+'.png')})};
 async function fit(){
  const bad=await p.evaluate(()=>{
   const root=document.querySelector('.viec79'),r=root.getBoundingClientRect();
   return [root,...root.querySelectorAll('button,.talk79,.status79,.prize79,.flyer79')].filter(x=>{
    const b=x.getBoundingClientRect();
    return b.top<r.top-1||b.left<r.left-1||b.right>r.right+1||b.bottom>r.bottom+1||
     x.scrollHeight>x.clientHeight+4||x.scrollWidth>x.clientWidth+2;
   }).map(x=>x.className||x.outerHTML.slice(0,120));
  });
  assert.deepEqual(bad,[]);
 }
 async function open(i){
  await tap('.mission72');await p.waitForSelector('.keo794');
  if(!i)await snap('help');
  await tap('[data-life="viec-'+i+'"]');await fit();
 }
 const balances=[120,120,120,144,156]; // Photos, mine, delivery (+24), flyers (+12).
 async function accept(slot){
  const receipt=p.locator('[data-work=finish]');
  await receipt.waitFor();assert.equal((await read()).slot,slot);
  await wallet(balances[slot]);
  await fit();await snap('work'+slot);
  await receipt.tap();
  await p.waitForSelector('[data-screen=result]');
  assert.equal((await read()).slot,slot+1);
  await wallet(balances[slot+1]);
  await tap('footer [data-life=home]');
 }
 // Serve files under a single origin so the in-game wardrobe can crop its canvas portraits.
 await p.route('**/*',route=>{
  const u=new URL(route.request().url()),file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
  if(u.origin!=='https://game.test'||!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
  return route.fulfill({path:file});
 });
 await p.goto(url);await tap('#start');await tap('#skipTraining80');
 await wallet(120);
 await p.waitForTimeout(410);
 assert.deepEqual(await p.evaluate(()=>{
  const a=document.querySelector('.mission72').getBoundingClientRect();
  return [...document.querySelectorAll('#life72 button:not(.mission72)')].filter(b=>{
   const r=b.getBoundingClientRect();return a.left<r.right&&a.right>r.left&&a.top<r.bottom&&a.bottom>r.top;
  }).map(b=>b.className);
 }),[]);
 await open(0);
 const snapOne=async()=>{
  const target=p.locator('[data-work=aim]');
  if(reduce)await target.tap();
  else{await target.focus();await p.keyboard.press('Enter')}
  await p.waitForSelector('.lock79');
  await tap('[data-work=snap]');
 };
 await snapOne();await tap('[data-work=back]');await tap('.viec79 [data-life=home]');
 assert.equal((await read()).slot,0);
 await open(0);
 await snapOne();await snapOne();await snapOne();
 assert.equal(await p.locator('.roll79 img').count(),3);await accept(0);
 assert.equal((await read()).journal[0].invite.kind,'mix');
 await open(1);
 for(let j=0;j<3;j++){
  const row=p.locator('.earth79>div').nth(j);
  for(let k=0;k<4;k++){
   await row.locator('button').nth(k).tap();
   if(await row.locator('.gem79').count()){await row.locator('.gem79').tap();break}
  }
 }
 assert.equal(await p.evaluate(()=>LD.crystals),0);
 await accept(1);
 assert.equal(await p.evaluate(()=>LD.crystals),1);
 await open(2);
 assert(await p.locator('[data-work=deliver]').isDisabled());
 for(let j=0;j<2;j++){
  const steps=await p.evaluate(()=>{
   const cells=[...document.querySelectorAll('.road79 button')],where=name=>cells.findIndex(b=>b.classList.contains(name));
   const dest=where('to79'),queue=[[where('at79')]],seen=new Set();
   while(queue.length){
    const path=queue.shift(),x=path.at(-1);
    if(x===dest)return path.slice(1);
    if(seen.has(x))continue;
    seen.add(x);
    cells.forEach((b,y)=>{
     if(!b.querySelector('img[src$="/rao.webp"]')&&Math.abs(x%4-y%4)+Math.abs((x>>2)-(y>>2))===1)queue.push([...path,y]);
    });
   }
  });
  assert(steps?.length);
  for(const at of steps)await tap('.road79 [data-work="'+at+'"]');
  await tap('[data-work=deliver]');
 }
 await accept(2);
 assert.equal((await read()).favors,3);
 await tap('.goals72');await tap('[data-life=skin]');await p.waitForTimeout(320);await snap('outfit');
 assert.equal(await p.locator('#skinName444').textContent(),'Tôn Đản');
 await tap('#skinApply444');assert.equal(await p.evaluate(()=>localStorage.getItem('q444-skin-v1')),'ton-dan');
 await tap('#skinExit444');await tap('.goals794 [data-life=home]');await open(3);
 for(let j=0;j<3;j++){
  const label=await p.locator('.flyer79 b').textContent();
  const needed={'Sạp vải':'Mua lụa','Sạp băng':'Mua băng nhạc','Sạp đá':'Tìm thạch anh'}[label];
  const recipient=p.locator('.walk79 button',{hasText:needed});
  if(!j){
   await p.locator('.walk79 button',{hasNotText:needed}).first().tap();
   assert.match(await p.locator('.status79').textContent(),/Thử người khác/);
   await p.locator('.flyer79').dragTo(recipient);
  }else await recipient.tap();
  assert.equal(await p.locator('.ve79 strong').textContent(),(j+1)+' / 3');
 }
 await accept(3);
 const s=await read();
 assert.deepEqual(s.bonds,{hero1:1,hero2:1,job0:1,job3:1});
 assert.deepEqual([s.art,s.rep,s.clues,s.cash,s.items.length],[1,1,1,120+36,4]);
 assert.deepEqual(s.sounds,[0,4,1,3]);
 // Loading the old schema recovers progress from receipts without double-counting gifts.
 await p.evaluate(()=>{
  const v=JSON.parse(localStorage.getItem('qt444-life-v1'));
  delete v.favors;delete v.encore;delete v.performed;
  localStorage.setItem('qt444-life-v1',JSON.stringify(v));
 });
 await p.reload();await tap('#start');
 assert.deepEqual(await read(),s);
 await wallet(156);
 assert.equal(await p.evaluate(()=>LD.crystals),1);
 const beforeGuest=await p.evaluate(()=>localStorage.getItem('qt444-living-v1'));
 await tap('.studio72');await tap('[data-life=guest]');await p.waitForTimeout(265);await snap('guest');
 await tap('[data-life=record]');await tap('footer [data-life=home]');
 const guest=await read();assert.deepEqual([guest.cash,guest.rep,guest.mix.guest],[s.cash-12,s.rep+2,true]);
 await wallet(144);
 await tap('.mission72');assert(await p.locator('[data-life=show]').isEnabled());
 await p.reload();assert.deepEqual(await read(),guest);await wallet(144);
 // Simulate closing the game between saving the recording and posting its debit.
 await p.evaluate(profile=>localStorage.setItem('qt444-living-v1',profile),beforeGuest);
 await p.reload();assert.deepEqual(await read(),guest);await wallet(144);
 await p.reload();await wallet(144);
 // A 7.x island purse transfers once, even on repeated reloads.
 await p.evaluate(()=>{
  const v=JSON.parse(localStorage.getItem('qt444-life-v1'));
  delete v.shared80;delete v.post80;v.cash=36;
  localStorage.setItem('qt444-life-v1',JSON.stringify(v));
 });
 await p.reload();await wallet(180);
 assert.deepEqual((await read()).journal,guest.journal);
 await p.reload();await wallet(180);
 assert.deepEqual(errors,[]);
 await p.close();console.log('PASS Nhận kèo',width,height);
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{await run(browser,320,568,true);await run(browser,568,320,false)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

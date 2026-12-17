// Playwright. Guest save only. Exercise a finger tap, a drag and the keyboard path.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
async function run(browser,width,height,reduce){
 const p=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:reduce?'reduce':'no-preference'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
 const read=()=>p.evaluate(()=>Q72Life.read());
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
  await tap('.viec72');await fit();
  if(!i)await snap('help');
  await tap('.choices79 button[data-work="'+i+'"]');await fit();
 }
 async function accept(slot){
  const receipt=p.locator('[data-work=finish]');
  await receipt.waitFor();assert.equal((await read()).slot,slot);
  await fit();await snap('work'+slot);
  await receipt.tap();
  await p.waitForSelector('[data-screen=result]');
  assert.equal((await read()).slot,slot+1);
  await tap('.l72primary');
 }
 await p.goto(url);await tap('#start');await tap('.sail72');
 await p.waitForTimeout(410);
 assert.deepEqual(await p.evaluate(()=>{
  const a=document.querySelector('.viec72').getBoundingClientRect();
  return [...document.querySelectorAll('#life72 button:not(.viec72)')].filter(b=>{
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
 await accept(2);await open(3);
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
 assert.deepEqual([s.art,s.rep,s.clues,s.cash,s.items.length],[1,1,1,36,4]);
 assert.deepEqual(s.sounds,[0,4,1,3]);
 await p.reload();await tap('#start');
 assert.deepEqual(await read(),s);
 assert.equal(await p.evaluate(()=>LD.crystals),1);
 assert.deepEqual(errors,[]);
 await p.close();console.log('PASS Giúp xóm',width,height);
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{await run(browser,320,568,true);await run(browser,568,320,false)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

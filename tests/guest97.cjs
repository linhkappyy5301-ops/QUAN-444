// One guest entry on the gate, including after logout or a new session.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href;
async function check(browser,width,height){
 const touch=width<900;
 const p=await browser.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch});
 const gate=p.locator('#tk77gate[open]'),guest=gate.locator('#tk77guest');
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(15000);
 async function single(named=0){
  await guest.waitFor();
  assert.equal(await gate.getByRole('button',{name:/chơi khách/i}).count(),1);
  assert.equal(await gate.locator('.tk77acc[data-id="khach"]').count(),0);
  assert.equal(await gate.locator('.tk77acc').count(),named);
  assert.equal(await gate.locator('.tk77or').count(),named?1:0);
 }
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await single();
  if(touch)await guest.tap();else await guest.click();
  await p.locator('#tk77claim').click();
  await p.locator('#tk77day[open]').waitFor({state:'detached'});
  await p.evaluate(()=>{LD.completed=7;ldSave();sessionStorage.clear()});
  await p.reload({waitUntil:'domcontentloaded'});
  await single();
  assert(await guest.evaluate(el=>el===document.activeElement),'returning guest has focus');
  if(touch)await guest.tap();else await p.keyboard.press('Enter');
  await gate.waitFor({state:'detached'});
  assert.equal(await p.evaluate(()=>LD.completed),7);
  await p.evaluate(()=>Q77Acc.logout());
  await single();
  await gate.locator('[name=email]').fill('khach@example.com');
  await gate.locator('[name=name]').fill('Khách');
  await gate.locator('[name=name]').press('Enter');
  await p.locator('#tk77claim').waitFor();
  assert.equal(await p.evaluate(()=>LD.completed),0);
  await p.evaluate(()=>Q77Acc.logout());
  await single(1);
  assert.equal(await gate.locator('.tk77acc[data-id="khach@example.com"] b').innerText(),'Khách');
  await guest.click();
  await p.waitForFunction(()=>window.Q77Acc?.account?.email==='');
  assert.equal(await p.evaluate(()=>LD.completed),7);
  assert.deepEqual(errors,[]);
  console.log('PASS',width,height,'single guest, new session, named profile, restored guest save');
 }finally{await p.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{await Promise.all([check(browser,1280,720),check(browser,390,844)])}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

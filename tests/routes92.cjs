// Check the three title paths and round trips through the island dock, as a fresh guest.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach=1';
async function routes(browser,phone){
 const viewport=phone?{width:390,height:844}:{width:1366,height:768};
 const p=await browser.newPage({viewport,isMobile:phone,hasTouch:phone});
 p.setDefaultTimeout(13000);
 const errors=[];
 p.on('pageerror',e=>{console.error(e.stack);errors.push(e.message)});
 const click=selector=>p.locator(selector)[phone?'tap':'click']();
 const visible=selector=>p.locator(selector).waitFor({state:'visible'});
 const dock='#life72[open] .dock92';
 try{
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await visible('#start');
  if(phone)await click('#start');
  else await p.locator('#start').press('Enter');
  await visible(dock);
  const actions=await p.locator(dock+' button:visible').evaluateAll(nodes=>nodes.map(b=>b.dataset.life));
  assert.deepEqual(actions.sort(),['alley92','guide92','hq']);
  await click('#life72 .goals72');
  await click('#life72 .questLink82');
  await click('#missions82 .close82');
  await click('#life72 [data-screen=goals] [data-life=home]');
  await visible(dock);
  for(const [action,back] of [['hq','#hqHome'],['guide92','#hd78done'],['alley92','#h77 .htop [data-a=close]']]){
   await click(dock+' [data-life='+action+']');
   await visible(back);
   assert.equal(await p.locator('#life72').isVisible(),false,action);
   if(action==='hq'){
    await click('#hqMissions');
    await click('#backSelect');
   }else if(action==='guide92'){
    await click('#hd78tour');
    await click('#life72 #tour788 [data-tour=skip]');
    await click(dock+' [data-life=guide92]');
   }
   await click(back);
   await visible(dock);
   assert.equal(await p.locator('#tour788').isVisible(),false,action);
   assert.equal(await p.locator('dialog[open]').count(),1,action);
  }
  await click('#life72 [data-life=exit]');
  await click('#prefs57');
  await visible('#settings57[open] #tk77set');
  await click('#settings57 form > button:last-child');
  await click('#life72Open');
  await visible('#ldOffer0');
  assert.equal(await p.locator('#dialog button.mission60:visible').count(),3);
  assert.deepEqual(errors,[]);
  console.log('PASS',viewport.width,'guest > island > goals, quests, HQ, roster, guide, tour, alley > title > settings > quick board');
 }finally{await p.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{for(const phone of [false,true])await routes(browser,phone)}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

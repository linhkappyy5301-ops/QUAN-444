// The three posters promote existing outfits. The wardrobe must stay fully
// usable with fresh credentials and a single recruited hero.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url'),fs=require('node:fs');
const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?khach=1',out=process.env.Q444_SHOTS;
if(out)fs.mkdirSync(out,{recursive:true});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--allow-file-access-from-files']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url);await p.tap('#start');await p.tap('.dock92 [data-life=hq]');await p.waitForSelector('#hqSkin');
  await p.evaluate(()=>document.fonts.ready);
  assert.equal(await p.locator('#hqSkin [data-cover981]').count(),3);
  const shot=async name=>out&&p.screenshot({path:path.join(out,name+'.jpg'),quality:96});
  for(const [width,height] of [[390,844],[1366,768],[568,320],[320,568],[844,390],[768,1024],[320,480],[360,692],[640,360],[960,540],[740,440],[430,932]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(175);
   await shot(width+'-'+height+'-tile');
   await p.tap('#hqSkin');await p.waitForTimeout(85);
   for(const [i,id] of ['thien-dieu-xuan-ve','xuan-ve','tiet-thanh-minh'].entries()){
    const item=p.locator('#skin444 [data-cover981="'+id+'"]');
    await item.tap();if(out)await p.waitForTimeout(155);
    await shot(width+'-'+height+'-'+i);
    assert.equal(await item.getAttribute('aria-pressed'),'true');assert.equal(await p.locator('#skin444 [data-skin="'+id+'"]').getAttribute('aria-pressed'),'true');
    assert.equal(await p.locator('#skinApply444').isDisabled(),true);
    const broken=await p.evaluate(()=>{
     const box=document.getElementById('skin444'),bad=[];
     if(box.scrollHeight-box.clientHeight>1||box.scrollWidth-box.clientWidth>1)bad.push(['panel',box.scrollHeight-box.clientHeight,box.scrollWidth-box.clientWidth]);
     for(const el of box.querySelectorAll('button:not([hidden]),header h2,header small,.rack981 span')){
      const r=el.getBoundingClientRect();if(!r.width||!r.height)continue;
      if(el.tagName==='BUTTON'&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))bad.push('covered '+el.innerText);
      if(!el.hasAttribute('data-cover981')&&el.scrollWidth-el.clientWidth>2)bad.push([el.innerText,el.scrollWidth-el.clientWidth])
     }
     return bad
    });
    if(broken.length){console.error(width,height,i,JSON.stringify(broken));process.exitCode=1}
   }
   await p.tap('#skinExit444');console.log('checked',width,height)
  }
  assert.deepEqual(await p.evaluate(()=>[Q444Skins.current,Q444Skins.currentGuest(3),Q444Skins.currentGuest(4)]),['original','original','original']);
  assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

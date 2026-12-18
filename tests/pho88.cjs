// Board → contract → room. Route branches must work even without launch flags.
'use strict';
const {chromium}=require('playwright'),path=require('node:path'),assert=require('node:assert/strict');
const url=new URL(process.env.Q444_URL||require('node:url').pathToFileURL(path.join(__dirname,'../choi/index.html')));
url.searchParams.set('khach','1');
const ids=['rap88','lan88','da88','bong88'];
async function test(browser,width,height){
 const p=await browser.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000,ignoreHTTPSErrors:true});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.stack));p.on('response',r=>{if(r.status()>=400&&/88\.(webp|js)|human-|duy-run57/.test(r.url()))errors.push(r.url())});
 try{
  await p.addInitScript(()=>{
   const schedule=requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:schedule.call(window,fn);
   localStorage.setItem('qt444-tour-v3','done');
  });
  await p.goto(url.href,{timeout:105000,waitUntil:'domcontentloaded'});
  await p.evaluate(async()=>{
   let seed=innerWidth+8844;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   window.check88=(v,msg)=>{if(!v)throw Error(msg)};
   menu();chosen=0;LD.xp=LD_THRESH[6];LD.completed=12;
   await Promise.all([document.fonts.ready,assets['human-idle'].decode()]);
   const cv=document.createElement('canvas');cv.width=1120;cv.height=381;
   const pen=cv.getContext('2d');pen.fillStyle='#231f26';pen.fillRect(0,0,cv.width,cv.height);
   for(const [i,move] of ['idle','run','jump','attack'].entries()){
    pen.save();pen.translate(110+274*i,365);
    check88(Q73Rig.draw(pen,{i:0,move,height:320,run:move==='run'?1:0,time:.2,progress:.4,cycle:.23}),'pose '+move);
    pen.restore();
   }
   window.badge88=cv;
  });
  if(process.env.Q444_SHOTS)require('fs').writeFileSync(path.join(process.env.Q444_SHOTS,'badge-'+width+'.png'),Buffer.from(await p.evaluate(()=>badge88.toDataURL().split(',')[1]),'base64'));
  for(const id of ids){
   const turns=await p.evaluate(id=>{
    if(mode==='play')menu();
    chosen=0;
    for(let i=1;i<95;i++){
     ldBoard(true,'F');
     const cards=[...document.querySelectorAll('button[data-kind87]')];
     check88(cards.length===3&&cards.filter(b=>b.dataset.kind87==='hunt').length===1,'mixed board');
     const card=cards.find(b=>b.dataset.kind87==='hunt'),n=Number(card.id.replace('ldOffer',''));
     const c=ldOffers[n];
     if(c.street81!==id)continue;
     const m=Q81Atlas.featured(c);
     check88(m&&card.textContent.includes(m.short.toUpperCase()),'caption '+id);
     check88(card.style.getPropertyValue('--facade88').trim()===String(m.facade88),'art '+id);
     check88(q4MakePlan(c)[0].theme===id,'plan '+id);
     card.click();
     check88($('dialog').textContent.includes(m.tip),'hint '+id);
     ldBoard(false);
     check88(ldOffers[n].street81===id&&$(card.id).dataset.kind87==='hunt','changed on reopen');
     $(card.id).click();return i;
    }
    throw Error('missing hunt '+id);
   },id);
   await p.waitForTimeout(240);
   await p.evaluate(id=>{
    $('ready792').click();document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
    if(mode==='perk')$('a5pick0')?.click();
    check88(mode==='play'&&Q4.spec.theme===id&&Q88Field.current()?.theme===id,'launch '+id+' / '+mode+' '+Q4.spec?.theme);
    check88(Q80Director.active()&&u4FindPath(START,EXIT),'exit '+id);
   },id);
   await p.waitForFunction(id=>[0,1,2].every(n=>Q88Street.tile(id,n)),id,{timeout:35000});
   await p.evaluate(id=>{
    for(const k of Q81Atlas.maps[id].kinds){
     const b=buildings.find(b=>b.kind===k);
     check88(b&&typeof Q4_DRAW[k]==='function','missing lot '+k);
     ctx.save();Q4_DRAW[k](b,2);ctx.restore();
    }
    ixCam=(Q4.R.x0+Q4.R.x1)/2;iyCam=(Q4.R.y0+Q4.R.y1)/2;
    Q4.fade=0;draw(4);
   },id);
   if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,id+'-'+width+'.jpg')});
   console.log('PASS',width,height,id,turns);
  }
  assert.deepEqual(errors,[]);
 }finally{await p.close()}
}
(async()=>{
 const browser=await chromium.launch({args:process.env.Q444_URL?[]:['--allow-file-access-from-files'],executablePath:process.env.CHROMIUM_PATH||undefined,...(process.env.Q444_URL&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{for(const [w,h] of [[1280,720],[390,844],[844,390]])await test(browser,w,h)}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

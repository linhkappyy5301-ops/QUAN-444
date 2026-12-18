// CHROMIUM_PATH=/tmp/chromium node tests/rewards982.cjs
// Exercise real unearned items in an isolated guest account.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs');
const id='bao-luc-va-nghe-thuat',out=process.env.Q444_SHOTS;
const sizes=[[320,480],[320,568],[375,667],[390,844],[430,932],[768,1024],
 [480,320],[568,320],[667,375],[844,390],[600,568],[1024,768],[1366,768]];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
  if(out)fs.mkdirSync(out,{recursive:true});
  const errors=[];
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  page.on('pageerror',e=>errors.push(e.message));
  // Leave DOM layout and font fitting active, skip the unrelated game loop.
  await page.addInitScript(()=>{
   const raf=window.requestAnimationFrame;
   window.requestAnimationFrame=fn=>fn.name==='loop'?0:raf.call(window,fn);
  });
  await page.goto(pathToFileURL(path.join(__dirname,'../index.html')).href+'?khach=1');
  await page.evaluate(async()=>{Q82.open('prizes',0);await document.fonts.ready});
  const desk=page.locator('#missions82');
  assert.equal(await desk.locator('.coat85').count(),7);
  const selected=desk.locator('[data-do="p-id-'+id+'"]');
  await selected.tap({timeout:3000});
  assert.equal(await desk.locator('.caption82 h3').innerText().then(t=>t.toLowerCase()),'bạo lực và nghệ thuật');
  assert.equal(await desk.locator('[data-look82="'+id+'"]').count(),2);
  for(const [width,height] of sizes){
   await page.setViewportSize({width,height});
   const issues=await page.evaluate(async id=>{
    const issues=[],desk=document.querySelector('#missions82');
    const wait=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    const press=k=>desk.querySelector('[data-do="p-'+k+'"]').click();
    const byId=Q82.outfits().filter(item=>item.tier===3).sort((a,b)=>Number(a.id===id)-Number(b.id===id));
    for(const item of byId){
     press('hero-'+item.hero);press('id-'+item.id);await wait();
     const goal=desk.querySelector('.caption82 p'),progress=desk.querySelector('.progress85');
     if(goal.textContent!==item.goal||!progress.textContent.includes(item.steps))issues.push([item.name,'conditions']);
     const bbox=desk.querySelector('.dossier85').getBoundingClientRect(),caption=desk.querySelector('.caption82').getBoundingClientRect();
     if(caption.top<bbox.top-1||caption.bottom>bbox.bottom+1)issues.push([item.name,'dossier height']);
     for(const node of desk.querySelectorAll('button,.caption82>*,.coat85 b,.coat85 span')){
      const rect=node.getBoundingClientRect();
      if(node.scrollWidth>node.clientWidth+1||node.scrollHeight>node.clientHeight+4)
       issues.push([item.name,node.dataset.do||node.textContent,node.scrollWidth-node.clientWidth,node.scrollHeight-node.clientHeight]);
      if(node.matches('button')&&!node.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)))
       issues.push([item.name,node.dataset.do,'covered']);
     }
    }
    return issues
   },id);
   if(out)await page.screenshot({path:path.join(out,width+'-'+height+'.jpg'),quality:93});
   assert.deepEqual(issues,[],width+'x'+height+' '+JSON.stringify(issues));
   console.log('PASS',width,height);
  }
  await desk.locator('[data-do=p-preview]').tap();
  await page.locator('#skin444[open] [data-skin="'+id+'"][aria-pressed=true]').waitFor({timeout:3000});
  assert.equal(await page.evaluate(()=>Q444Skins.current),'original');
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});

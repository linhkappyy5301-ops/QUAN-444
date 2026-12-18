// Never send to the OS or write to the real clipboard.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').join(__dirname,'../index.html')).href;
const canonical='https://linhkappyy5301-ops.github.io/QUAN-444/98/';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{
   window.calls=[];
   Object.defineProperty(navigator,'share',{configurable:true,writable:true,value:async data=>{calls.push(data)}});
   Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{calls.push(text)}}});
  });
  await p.goto(url+'?khach=1&secret=private',{waitUntil:'domcontentloaded'});
  const control=p.getByRole('button',{name:'Chia sẻ Quận 444'});
  await control.waitFor();await p.evaluate(()=>document.fonts.ready);
  for(const [width,height] of [[320,480],[390,844],[844,390],[1366,768]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(260);
   const result=await control.evaluate(el=>{
    const box=el.getBoundingClientRect();
    const collisions=[...document.querySelectorAll('#titleScreen button,.t57brand')].filter(b=>{
     const r=b.getBoundingClientRect();
     return Math.min(r.right,box.right)>Math.max(r.left,box.left)&&Math.min(r.bottom,box.bottom)>Math.max(r.top,box.top);
    });
    return {hits:collisions.map(x=>x.id||x.className),ok:box.x>=0&&box.y>=0&&box.right<=innerWidth&&box.bottom<=innerHeight&&el.contains(document.elementFromPoint(box.x+box.width/2,box.y+box.height/2))};
   });
   console.log(width,height,result);assert.deepEqual(result,{hits:[],ok:true});
   if(width<900)await control.tap();else await control.click();
  }
  assert.deepEqual(await p.evaluate(()=>calls),Array.from({length:4},()=>({title:'QUẬN 444',url:canonical})));
  await p.evaluate(()=>{calls=[];navigator.share=async()=>{throw new DOMException('','AbortError')}});
  await control.click();assert.deepEqual(await p.evaluate(()=>calls),[]);
  await p.evaluate(()=>{navigator.share=undefined});
  await control.focus();await p.keyboard.press('Enter');
  await p.locator('#shareStatus98').getByText('Đã sao chép liên kết').waitFor({timeout:4000});
  assert.deepEqual(await p.evaluate(()=>calls),[canonical]);
  await p.evaluate(()=>{navigator.clipboard.writeText=async()=>{throw new Error('blocked')}});
  await control.click();const field=p.locator('#shareCopy98 textarea');
  assert.equal(await field.evaluate(el=>el.value.slice(el.selectionStart,el.selectionEnd)),canonical);
  await p.locator('#shareCopy98 button').click();
  await p.locator('#shareCopy98').waitFor({state:'detached'});
  assert.deepEqual(errors,[]);console.log('PASS native / cancel / keyboard copy / manual');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

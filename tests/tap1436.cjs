// Both lessons use the original controls. A projection alone must never teach a step.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html',dir=process.env.PREVIEW_DIR;
if(dir)fs.mkdirSync(dir,{recursive:true});
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(file,(err,bytes)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(err?'':bytes)});
});
(async()=>{
 let b;
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference'}),errors=[];
  p.setDefaultTimeout(45000);
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+server.address().port+'/'+entry+'?khach=1&fresh=1',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.Q14Train&&window.Q80Training&&window.Q77Acc?.account);
  await p.evaluate(async()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();await QTeamMotion1403.ready;await document.fonts.ready});
  const slot=()=>p.evaluate(()=>[Q72Life.read().slot,LD.crystals]);
  const [before,money]=await slot();
  async function shot(name){if(dir)await p.screenshot({path:path.join(dir,name+'.png'),scale:'css'})}
  const frame=()=>p.evaluate(()=>document.querySelector('.sample14,#training80 canvas').toDataURL());
  async function checkMotion(){
   const start=await frame();
   await p.waitForFunction(s=>document.querySelector('.sample14,#training80 canvas').toDataURL()!==s,start);
   await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(500);
   const fixed=await frame();await p.waitForTimeout(560);
   assert.equal(fixed===await frame(),true,'Mẫu còn động khi bật giảm chuyển động');
   await p.emulateMedia({reducedMotion:'no-preference'});
  }
  async function fit(label,forge){
   for(const [width,height]of[[320,568],[568,320],[667,375],[768,1024],[1280,720],[390,844]]){
    await p.setViewportSize({width,height});await p.waitForTimeout(270);
    const result=await p.evaluate(forge=>{
     const sel=s=>document.querySelector(s).getBoundingClientRect();
     const sample=sel('.sample14,#training80 canvas'),skip=sel('.skip14,#skipTraining80'),text=sel('.speaker14,#training80 div');
     const overlap=(a,b)=>a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom;
     return [sample.width>=80,Math.abs(sample.width-2*sample.height)<2,!overlap(sample,skip),!overlap(sample,text),!overlap(text,skip),
       sample.top>=0,sample.bottom<innerHeight*(forge?.41:.4),skip.right<=innerWidth,skip.height>=44];
    },forge);
    await shot(width+'-'+label);
    assert.ok(result.every(Boolean),width+' '+label+' '+JSON.stringify(result));
   }
  }
  await p.evaluate(()=>{document.documentElement.dataset.scene14='train';Q14Train.start(status=>{window.exit14=status||'pass';delete document.documentElement.dataset.scene14})});
  await checkMotion();
  await fit('forge',true);
  assert.ok((await p.locator('.goal14').innerText()).includes('vòng phấn'));
  await p.keyboard.down('d');await p.waitForFunction(()=>document.querySelector('.goal14')?.textContent.includes('0/3'));await p.keyboard.up('d');
  await p.waitForSelector('.actions14 [data-key=j].cue14');await shot('forge-attack');
  await p.keyboard.down('j');await p.waitForFunction(()=>document.querySelector('.actions14 [data-key=k]').classList.contains('lit14'));await p.keyboard.up('j');
  await p.waitForSelector('.actions14 [data-key=k].cue14');await shot('forge-dash');
  await p.keyboard.press('k');await p.waitForSelector('#train14.finished14');await p.keyboard.press('Enter');
  assert.equal(await p.evaluate(()=>window.exit14),'pass');
  await p.evaluate(()=>Q14Train.start(s=>window.exit14=s));
  await p.locator('.skip14').tap();
  assert.equal(await p.evaluate(()=>window.exit14),'skip');
  assert.deepEqual(await slot(),[before,money]);
  console.log(entry,'Lò đúc · tự đi, đánh, né, bỏ qua, giảm chuyển động');
  async function enter(){
   assert.ok(await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();return Q80Training.replay()}));
   await p.waitForSelector('#training80');
  }
  await enter();
  await checkMotion();
  await fit('yard',false);
  assert.equal(await p.evaluate(()=>Q80Training.step),'move');
  for(let run=0;run<2;run++){
   if(run)await enter();
   await p.keyboard.down('d');await p.waitForFunction(()=>Q80Training.step==='attack');await p.keyboard.up('d');
   if(!run)await shot('yard-attack');
   if(run)await p.keyboard.press('j');else await p.locator('#u4attack').tap();
   await p.waitForFunction(()=>Q80Training.step==='skill');
   if(!run)await shot('yard-skill');
   if(run)await p.keyboard.press('u');else await p.locator('#q4skill0').tap();
   await p.waitForFunction(()=>Q80Training.step==='reward');
   assert.equal(await p.locator('#training80 canvas').isVisible(),false);
   assert.deepEqual(await slot(),[before,money+2]);
   await p.keyboard.press('Enter');await p.waitForSelector('#training80',{state:'detached'});
  }
  await enter();await p.locator('#skipTraining80').tap();
  assert.deepEqual(await slot(),[before,money+2]);
  assert.ok(await p.evaluate(()=>LD.training80==='done'&&!Q80Training.active&&!document.querySelector('[data-cue80],[data-training80]')));
  assert.deepEqual(errors,[]);
  console.log(entry,'Sân tập · phím và cảm ứng, tập lại, bỏ qua, thưởng một lần, giữ buổi');
 }finally{await b?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

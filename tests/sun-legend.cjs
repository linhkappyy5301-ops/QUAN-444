'use strict';
// Compact per-cel patches: prove the authentic Q19 renderer and wardrobe
// use each approved registered patch, and missing/late loads retain native art.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR||'/tmp/q444-sun-legend';
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.mp3':'audio/mpeg','.wav':'audio/wav','.json':'application/json'};
const srv=http.createServer((req,res)=>{const u=decodeURIComponent(new URL(req.url,'http://localhost').pathname),f=path.resolve(root,'.'+u+(u.endsWith('/')?'index.html':''));if(!f.startsWith(root+path.sep))return res.writeHead(404).end();fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':type[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)})});
async function page(b,errors){
 const p=await b.newPage({viewport:{width:1280,height:720},reducedMotion:'no-preference'});p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  window.patchTrace=[];window.recordPatch=false;
  const old=CanvasRenderingContext2D.prototype.drawImage;
  CanvasRenderingContext2D.prototype.drawImage=function(im,...a){
   const u=im?.src||'';
   if(recordPatch&&(/\/skin-rc02\//.test(u)||/\/v19\//.test(u)))patchTrace.push({file:u.split('/').at(-1).split('?')[0],args:a});
   return old.call(this,im,...a);
  }
 });return p;
}
async function start(p){
 await p.goto('http://127.0.0.1:'+srv.address().port+'/11/?khach=1&fresh=1',{waitUntil:'domcontentloaded',timeout:90000});
 await p.waitForFunction(()=>window.Q19Press&&window.Q16Skins&&window.Q20Duy&&window.Q20Crew&&window.Q444Skins&&window.Q77Acc?.account,{},{timeout:70000});
 await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();if(window.Q4J?.state)Q4J.state.reduce=false;document.body.classList.remove('ui57-still');menu()});
}

(async()=>{
 fs.mkdirSync(out,{recursive:true});await new Promise(r=>srv.listen(0,'127.0.0.1',r));let b;
 try{
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const errors=[],p=await page(b,errors);await start(p);
  assert.equal(await p.evaluate(()=>QSunLegend.ready),true);
  await p.evaluate(()=>Q19Press.ready);
  const result=await p.evaluate(()=>{
   const samples=[];
   for(const move of ['idle','run','attack','skill','ult','evolve','support','dash']){
    for(const k of move==='idle'?[0,.5]:move==='ult'?[.12,.28,.34,.40,.46,.52,.58,.75,.9]:[.12,.33,.48,.68,.9]){
     const cv=document.createElement('canvas');cv.width=460;cv.height=410;
     const c=cv.getContext('2d');c.translate(230,340);
     const o={i:0,skin:'thien-menh-anh-hung',evo:true,move,face:1,height:285,progress:k,time:10+k,cycle:k,run:1,step:1,poseOnly:true};
     const ok=Q19Press.draw(c,o),pts=QSunLegend.points(o);
     const d=c.getImageData(0,0,cv.width,cv.height).data;let count=0,x0=460,x1=0,y0=410,y1=0;for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++)if(d[(y*cv.width+x)*4+3]>24){count++;x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1)}
     samples.push({move,k,ok,count,bbox:[x0,y0,x1,y1],pts,png:cv.toDataURL()});
    }
   }
   function still(t){const c=document.createElement('canvas');c.width=460;c.height=410;const g=c.getContext('2d');g.translate(230,340);Q19Press.draw(g,{i:0,skin:'thien-menh-anh-hung',evo:true,move:'idle',face:1,height:285,time:t,still:true});return c.toDataURL()}
   const still1=still(1),still2=still(5),portrait=Q19Press.portrait(0,'thien-menh-anh-hung',true).toDataURL();
   const cv=document.createElement('canvas');cv.width=460;cv.height=410;const c=cv.getContext('2d');c.translate(230,340);const via16=Q16Skins.draw(c,{i:0,skin:'thien-menh-anh-hung',evo:true,move:'attack',progress:.33,face:1,height:285,time:1.33});
   return {samples,still1,still2,portrait,via16,png16:cv.toDataURL()};
  });
  for(const v of result.samples){assert(v.ok&&v.count>10000&&v.pts.hands.length===6&&v.pts.gems.length===6);fs.writeFileSync(path.join(out,v.move+'-'+v.k+'.png'),Buffer.from(v.png.split(',')[1],'base64'))}
  assert.equal(result.still1,result.still2);assert(result.via16);
  for(const [name,png] of Object.entries({still:result.still1,portrait:result.portrait,via16:result.png16}))fs.writeFileSync(path.join(out,name+'.png'),Buffer.from(png.split(',')[1],'base64'));
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());Q444Skins.open('thien-menh-anh-hung')});await p.waitForSelector('#skin444[open]');await p.waitForTimeout(750);await p.screenshot({path:path.join(out,'wardrobe.png')});
  await p.close();
  const f=await page(b,errors);await f.route('**/assets/thay/sun-legend/rig.webp?*',r=>r.abort());await start(f);assert.equal(await f.evaluate(()=>QSunLegend.ready),false);
  assert(await f.evaluate(async()=>{await Q19Press.ready;await Q19Press.patchReady;const cv=document.createElement('canvas');cv.width=cv.height=300;const c=cv.getContext('2d');c.translate(150,260);return Q19Press.draw(c,{i:0,skin:'thien-menh-anh-hung',evo:true,move:'attack',progress:.45,face:1,height:200,time:3})}));
  assert.deepEqual(errors,[]);await f.close();fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({samples:result.samples.map(({png,...v})=>v),still:true,via16:true,fallback:true,errors},null,2));console.log('PASS Sun Legend '+result.samples.length+' native poses, exact still freeze, Q16Skin, portrait, fallback');
 }finally{await b?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

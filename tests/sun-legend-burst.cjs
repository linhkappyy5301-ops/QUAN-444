// Production VFX, both render passes; no gameplay state writes.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR||'/tmp/sun-burst-qa';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{let u=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(u.endsWith('/'))u+='index.html';const f=path.resolve(root,'.'+u);if(!f.startsWith(root+path.sep))return res.writeHead(404).end();fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)})});
(async()=>{
 fs.mkdirSync(out,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox','--mute-audio','--disable-dev-shm-usage']});
 try{
  const p=await b.newPage({viewport:{width:1280,height:720},reducedMotion:'no-preference'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+server.address().port+'/11/?khach=1',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.QSunLegend&&window.Q16FX&&window.Q77Acc?.account,null,{timeout:70000});
  const r=await p.evaluate(async()=>{
   await QSunLegend.ready; if(!QSunLegend.isReady())throw Error('missing rig');
   QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();Q4J.state.reduce=false;document.body.classList.remove('ui57-still');
   const cv=document.createElement('canvas'),g=cv.getContext('2d',{willReadFrequently:true});cv.width=600;cv.height=420;
   const id='thien-menh-anh-hung',samples=[],times=[];
   function frame(kind,progress,evo=true,face=1,still=false,step=2){
    g.clearRect(0,0,600,420);const o={id,skin:id,i:0,evo,kind,move:kind,progress,time:3,t:3,cycle:.2,height:75,step,face,x:300,y:230,targetX:300+face*70,targetY:230,still,poseOnly:true};
    const before=performance.now(),matrix=g.getTransform(),alpha=g.globalAlpha;
    for(const layer of ['back','front'])if(!Q993Sun.live(g,{...o,layer}))throw Error('native effect not handled');
    times.push(performance.now()-before);
    if(g.globalAlpha!==alpha||g.getTransform().toString()!==matrix.toString())throw Error('canvas state leak');
    const bytes=g.getImageData(0,0,600,420).data;let count=0,xmin=600,xmax=0,ymin=420,ymax=0;
    for(let y=0;y<420;y++)for(let x=0;x<600;x++)if(bytes[(y*600+x)*4+3]>24){count++;xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y)}
    return {kind,progress,evo,face,still,count,bbox:[xmin,ymin,xmax,ymax],png:cv.toDataURL()};
   }
   for(const kind of ['attack','skill','ult','evolve','dash','support'])for(const evo of [true,false])for(const progress of [.15,.32,.48,.63,.74,.89]) samples.push(frame(kind,progress,evo));
   const still=[];for(const k of ['attack','skill','ult','evolve']){const a=frame(k,.1,true,1,true),b=frame(k,.85,true,1,true);if(a.png!==b.png)throw Error('reduced motion not frozen '+k);still.push(k)}
   const mirrors=[];for(const k of ['attack','skill','ult','evolve']){const a=frame(k,.63,true,1),b=frame(k,.63,true,-1);if(Math.abs(a.count-b.count)>Math.max(24,a.count*.025))throw Error('mirror mismatch '+k);mirrors.push(k)}
   const end=frame('ult',1);if(end.count!==0)throw Error('residual effect after duration');
   const peak=Object.fromEntries(['attack','skill','ult','evolve','dash','support'].map(k=>[k,Math.max(...samples.filter(v=>v.kind===k&&v.evo).map(v=>v.count))]));
   times.sort((a,b)=>a-b);
   return {samples:samples.map(({png,...x})=>x),still,mirrors,peak,p50:times[Math.floor(times.length*.5)],p95:times[Math.floor(times.length*.95)],durations:Object.fromEntries(['attack','skill','ult','evolve','dash','support'].map(k=>[k,Q16FX.duration(id,k)]))};
  });
  assert.equal(r.samples.length,72);assert(r.peak.ult>r.peak.attack*2);assert(r.peak.skill>r.peak.attack);
  for(const v of r.samples.filter(v=>v.count)) assert(v.bbox[0]>0&&v.bbox[1]>0&&v.bbox[2]<599&&v.bbox[3]<419);
  assert.deepEqual(r.durations,{attack:.24,skill:.67,ult:1.06,evolve:1.03,dash:.27,support:.66});
  assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({...r,errors},null,2));console.log('PASS',JSON.stringify({samples:r.samples.length,still:r.still,mirrors:r.mirrors,peak:r.peak,p50:r.p50,p95:r.p95,durations:r.durations}));
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

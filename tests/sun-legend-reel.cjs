// Engine-rendered proof reel. Uses the same Q16Skins / Q16FX paths as battles;
// fixed 24fps sampling is illustrative, not a real phone performance claim.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..'),out=process.env.FRAMES||'/tmp/q444-sun-reel';
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{let u=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(u.endsWith('/'))u+='index.html';const f=path.resolve(root,'.'+u);if(!f.startsWith(root+path.sep))return res.writeHead(404).end();fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':type[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)})});
const id='thien-menh-anh-hung',fps=24;
(async()=>{
 fs.mkdirSync(out,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',args:['--no-sandbox','--mute-audio']});
 try{
 const p=await b.newPage({viewport:{width:1280,height:720},reducedMotion:'no-preference'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/11/?khach=1',{waitUntil:'domcontentloaded',timeout:90000});await p.waitForFunction(()=>window.QSunLegend&&window.Q16Skins&&window.Q16FX&&window.Q77Acc?.account,null,{timeout:70000});
 const spec=await p.evaluate(async id=>{
 await Promise.all([QSunLegend.ready,Q19Press.ready,(window.Q39Tai?.goi?.(),Q16Skins.ready),document.fonts.ready]);if(!QSunLegend.isReady())throw Error('Legend art unavailable');
 QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();
 Q4J.state.reduce=false;document.body.classList.remove('ui57-still');
 const bg=new Image();bg.src='v10-private/pho.webp';await bg.decode();
 window.sunReelBG=bg;const cv=document.createElement('canvas');cv.width=900;cv.height=560;window.sunReelCanvas=cv;
 const d=kind=>Q16FX.duration(id,kind);
 return {evolve:d('evolve'),attack:d('attack'),skill:d('skill'),ult:d('ult')};
 },id);
 console.log(spec);
 const sc=[{kind:'idle',name:'THIÊN MỆNH · S+',sec:1.25},{kind:'run',name:'DI CHUYỂN',sec:1.4},{kind:'attack',name:'ĐÁNH THƯỜNG · 1',sec:.85,step:0},{kind:'attack',name:'ĐÁNH THƯỜNG · 2',sec:.85,step:1},{kind:'attack',name:'ĐÁNH THƯỜNG · 3',sec:1.0,step:2},{kind:'skill',name:'U · ĐỘT KÍCH',sec:Math.max(1.35,spec.skill+.45)},{kind:'ult',name:'I · SÁU QUYỀN LIÊN HOÀN',sec:Math.max(2.0,spec.ult+.5)},{kind:'evolve',name:'Q · HÓA THÂN',sec:Math.max(1.75,spec.evolve+.5)},{kind:'idle',name:'THIÊN MỆNH ANH HÙNG',sec:1.15}];
 let n=0;
 for(const s of sc){
 const count=Math.round(s.sec*fps),dur=spec[s.kind]||s.sec;
 // Chunk evaluation limits payload while preserving exact 24Hz sampling.
 for(let off=0;off<count;off+=8){
 const frames=await p.evaluate(({id,s,off,count,dur,fps})=>{
  const cv=sunReelCanvas,c=cv.getContext('2d'),bg=sunReelBG,images=[];
  for(let j=off;j<Math.min(count,off+8);j++){
   const t=j/fps,k=s.kind,x=379,y=458,h=205,progress=Math.min(1,t/dur),evo=k!=='evolve'||progress>.32,move=progress>=1&&k!=='run'?'idle':k;
   c.fillStyle='#201c1a';c.fillRect(0,0,900,560);
   // Actual approved in-game street panorama as a dark fitting-room backdrop.
   c.globalAlpha=.38;const ratio=Math.max(900/bg.width,560/bg.height);c.drawImage(bg,(900-bg.width*ratio)/2,(560-bg.height*ratio)/2,bg.width*ratio,bg.height*ratio);c.globalAlpha=1;
   c.fillStyle='#18161255';c.fillRect(0,0,900,560);
   c.fillStyle='#171512bb';c.fillRect(0,0,900,90);
   c.fillStyle='#f0c78a';c.font='bold 27px sans-serif';c.fillText(s.name,34,37);
   c.fillStyle='#cfb99b';c.font='16px sans-serif';c.fillText('BẢN THỬ ENGINE  ·  24 KHUNG/GIÂY  ·  TỶ LỆ PHÓNG TO',34,65);
   c.save();c.globalAlpha=.64;c.fillStyle='#130d0c';c.beginPath();c.ellipse(x,y+1,76,13,0,0,Math.PI*2);c.fill();c.restore();
   const p={i:0,id,skin:id,evo,kind:k,move,progress,time:t+1,cycle:t*1.85,run:1,step:s.step||0,height:h,face:1,x,y,targetX:x+200,targetY:y,poseOnly:true};
   if(move!=='idle'&&move!=='run')Q16FX.draw(c,{...p,layer:'back'});
   c.save();c.translate(x,y);const ok=Q16Skins.draw(c,p);c.restore();if(!ok)throw Error('native pose missing '+k);
   if(move!=='idle'&&move!=='run')Q16FX.draw(c,{...p,layer:'front'});
   // Native 75px inset without FX, exactly gameplay-scale model.
   c.fillStyle='#171512cc';c.fillRect(17,418,207,120);
   const mini={...p,x:83,y:506,height:75,targetX:156,targetY:506};
   c.save();c.beginPath();c.rect(17,418,207,120);c.clip();
   if(move!=='idle'&&move!=='run')Q16FX.draw(c,{...mini,layer:'back'});
   c.save();c.translate(83,506);Q16Skins.draw(c,mini);c.restore();
   if(move!=='idle'&&move!=='run')Q16FX.draw(c,{...mini,layer:'front'});c.restore();
   c.fillStyle='#f0c78a';c.font='14px sans-serif';c.fillText('75 px · TRONG GAME',31,529);
   images.push(cv.toDataURL('image/jpeg',.93).split(',')[1]);
  }
  return images
 },{id,s,off,count,dur,fps});
 for(const frame of frames)fs.writeFileSync(path.join(out,'frame'+String(n++).padStart(4,'0')+'.jpg'),Buffer.from(frame,'base64'));
 }
 console.log(s.kind,s.step||0,count);
 }
 assert.deepEqual(errors,[]);fs.writeFileSync(path.join(out,'report.json'),JSON.stringify({spec,sc,n,fps,errors},null,2));console.log('PASS '+n+' engine frames');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

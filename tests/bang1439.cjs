// Linh · test contact along the neck of the original winged rig at actual draw time.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const name=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!name.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(name,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream'});res.end(err?'':data)});
});
// Resolve the face independently in each frame. A global "one connected
// component" test would fail on the intentional free-floating ice shards.
function poses(preview){
 const height=320,w=2*height,h=Math.ceil(height*1.25);
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;
 const c=cv.getContext('2d',{willReadFrequently:true});
 const samples=[0,.1,.19,.28,.34,.4,.48,.55,.65,.8,.92,1];
 const moves=['idle','run','attack','skill','ult','dash'],errors=[];
 const sheet=document.createElement('canvas');
 sheet.width=preview?170*samples.length:1;sheet.height=preview?142*moves.length*2:1;
 const image=sheet.getContext('2d');
 image.fillStyle='#60392d';image.fillRect(0,0,sheet.width,sheet.height);
 let count=0,minContact=1;
 for(const face of [1,-1])for(const move of moves){
  const actor20={};
  Q20Clock.distance(actor20,height,height,1,true);
  for(const progress of samples){
   const run=+(move==='run'||move==='dash');
   c.clearRect(0,0,w,h);
   c.save();c.translate(w/2,h);
   const ok=Q73Rig.draw(c,{i:2,evo:true,skin:'original',move,face,actor20,
    height,time:progress*1.1,run,progress,step:0,cycle:progress,span:height});
   c.restore();
   const key=[move,face,progress].join('/');
   if(!ok)throw Error('Chưa vẽ được Linh '+key);
   if(preview){
    const x=(count%samples.length)*170,y=Math.floor(count/samples.length)*142;
    image.drawImage(cv,w/2-.36*height,h-1.08*height,.72*height,.60*height,x,y,170,142);
    image.fillStyle='#fff';image.fillText(key,x+4,y+11);
   }
   count++;
   // On this cool-coloured costume the median warm midtone in the upper
   // third tracks the cheeks even as the bow hand crosses the face.
   const side=Math.round(.56*height),pixels=c.getImageData((w-side)/2,h-height,side,side).data;
   const pos=(x,y)=>4*(y*side+(face===1?x:side-1-x));
   const xs=[],ys=[];
   for(let y=Math.round(height*.03);y<height*.39;y++)for(let x=0;x<side;x++){
    const k=pos(x,y),r=pixels[k],g=pixels[k+1],b=pixels[k+2];
    if(pixels[k+3]>200&&r>144&&r-g>17&&g-b>9){xs.push(x);ys.push(y)}
   }
   if(xs.length<height*height*.001){errors.push([key,'Thiếu khuôn mặt']);continue}
   const median=a=>a.sort((a,b)=>a-b)[a.length>>1];
   const x=median(xs),y=median(ys);
   // The neck sits just behind the cheek. Scan the central strip to
   // the collar, scaled to the character, regardless of facing or recoil.
   const left=x-Math.round(height*.075),right=x-Math.round(height*.025);
   let low=1;
   for(let j=y;j<y+.115*height;j++){
    let opaque=0;
    for(let i=left;i<right;i++)if(pixels[pos(i,j)+3]>=128)opaque++;
    low=Math.min(low,opaque/(right-left));
   }
   minContact=Math.min(minContact,low);
   if(low<.95)errors.push([key,'Hở cổ',Math.round(low*100)+'%']);
  }
 }
 return {count,minContact,errors,image:preview?sheet.toDataURL().split(',')[1]:null};
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 let b;
 try{
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'no-preference'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1&fresh=1',{waitUntil:'domcontentloaded',timeout:90000});
  await p.waitForFunction(()=>window.Q73Rig&&window.Q30Coach&&window.Q20Clock&&window.V10Cast&&assets['linh-evo']?.naturalWidth,null,{timeout:60000});
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro()});
  const result=await p.evaluate(poses,!!process.env.PREVIEW_DIR);
  if(result.image){
   fs.mkdirSync(process.env.PREVIEW_DIR,{recursive:true});
   fs.writeFileSync(path.join(process.env.PREVIEW_DIR,'linh-evo.png'),Buffer.from(result.image,'base64'));
  }
  assert.deepEqual(errors,[]);
  assert.equal(result.errors.length,0,JSON.stringify(result.errors.slice(0,6)));
  console.log(entry,'· Linh quái thể ·',result.count,'khung hình hai hướng · tiếp xúc tối thiểu',Math.round(100*result.minContact)+'%');
 }finally{await b?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

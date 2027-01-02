const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..');
const mime={html:'text/html',js:'text/javascript',css:'text/css',mjs:'text/javascript',json:'application/json',png:'image/png',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',jpg:'image/jpeg'};
const server=http.createServer((req,res)=>{
 const raw=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+decodeURIComponent(raw)+(raw.endsWith('/')?'index.html':''));
 if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
 fs.readFile(file,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file).slice(1)]||'application/octet-stream','Cache-Control':'max-age=600'});res.end(data)});
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let b;
 try{
 b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--disable-dev-shm-usage']});

 const p=await b.newPage({viewport:{width:390,height:693},isMobile:true,hasTouch:true,deviceScaleFactor:710/390});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(20000);
 await p.goto('http://127.0.0.1:'+server.address().port+'/11/'+(process.argv.includes('--source')?'goc':'index')+'.html?khach=1',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.Q77Acc?.account&&window.QBen444&&window.QStick1502&&window.Q73Rig);
 await p.evaluate(async()=>{
   QCompass991.skip();Q14Story.skipIntro(true);for(const d of document.querySelectorAll("dialog[open]"))d.close();menu();
   LD.completed=100; Q25Awards.grant('rush'); Q444Skins.set('khong-ngay-tro-ve'); ldSave(); await Promise.all([(window.Q39Tai?.goi?.(),Q16Skins.ready),(window.Q39Tai?.goi?.(),Q15Team.ready),(window.Q39Tai?.goi?.(),Q16Cast.ready),(window.Q39Tai?.goi?.(),Q27Art.ready)]);
   const rig=Q73Rig.draw;
   Q73Rig.draw=function(c,o){const t=c.getTransform();const ok=rig.apply(this,arguments);if(o.actor20?.x!=null&&c.canvas.classList.contains('beds444')){window.pl=o.actor20;window.lastArt={ok,t,skin:o.skin,face:o.face,height:o.height,i:o.i};}return ok};
   window.go=async(x,z,face=1)=>{Object.assign(pl,{x,z,face});const next=()=>new Promise(requestAnimationFrame);await next();await next();};
 });
 await p.evaluate(()=>{const b={v:1,garden:QVuon444.recover(null)};b.garden.plots[2]={kind:1,stage:1,due:5};b.garden.plots[4]={kind:0,stage:0,due:0};b.garden.plots[6]={kind:0,stage:0,due:0};b.garden.seeds=[2,3];b.garden.can=2;b.garden.canLeft=3;QReview444.commitPatch({ben444:b});QBen444.enterLab(0,()=>{},"island");});
 await p.waitForFunction(()=>window.pl&&window.lastArt.ok&&document.querySelector('.beds444')?.dataset.estate==='painted1452');

 await p.evaluate(()=>go(-792,-451));
 await p.waitForFunction(()=>document.querySelector('.beds444')?.dataset.pose==='-792,-451,1');
 if(process.env.Q444_QA)await p.screenshot({path:path.join(process.env.Q444_QA,'Bai-uom.png')});
 const before=await p.evaluate(()=>JSON.stringify(QBen444.snapshot()));
 assert.equal(await p.evaluate(()=>lastArt.skin),'khong-ngay-tro-ve');
 assert.match(await p.locator('#ben444').innerText(),/Gieo/i);
 // Test both aisles of each bed using the same skin and camera as the original report.
 // Move the disposable actor, then inspect actual final pixels after all occlusion passes.
 const stats=await p.evaluate(async()=>{
   const out=[],cv=document.querySelector('.beds444'),ctx=cv.getContext('2d');
   for(const id of QFarm1445.cropIDs){
    const [x,z,a,b]=QFarm1445.map.get(id);
    for(const side of [-1,1]){
     const tx=x+side*(a+12.5),tz=z+b*.78;
     await go(tx,tz,-side);
     const {t,height}=lastArt;const ox=Math.round(t.e),oy=Math.round(t.f),h=Math.round(t.d*height);
     const data=ctx.getImageData(ox-48,oy-h-6,96,h+9).data;
     let green=0,red=0;
     for(let i=0;i<data.length;i+=4){
      if(data[i+1]>110&&data[i+1]>data[i]*1.05&&data[i+1]>data[i+2]*1.6)green++;
      if(data[i]>110&&data[i]>data[i+1]*1.6&&data[i]>data[i+2]*1.6)red++;
     }
     out.push([id,side,cv.dataset.pose,green,red]);
    }
   }
   return out;
 });
 assert.equal(stats.length,16);
 for(const [id,side,pose,green,red] of stats){
  assert.equal(+pose.split(',')[2],id);
  assert(green>220&&red>600,'Bị che ở luống '+id+', bên '+side+' ('+green+' xanh, '+red+' đỏ)');
 }
 assert.equal(await p.evaluate(()=>JSON.stringify(QBen444.snapshot())),before);
 await p.evaluate(()=>go(-792,-451));
 const snapshot=()=>p.evaluate(()=>{const g=LD.ben444.garden;return [g.seeds[0],g.plots[0]?.stage??null,g.can,g.canLeft,lastArt.skin]});
 assert.deepEqual(await snapshot(),[2,null,2,3,'khong-ngay-tro-ve']);
 await p.getByRole('button',{name:'Gieo',exact:true}).tap();
 await p.waitForFunction(()=>LD.ben444.garden.plots[0]?.stage===0);
 assert.deepEqual(await snapshot(),[1,0,2,3,'khong-ngay-tro-ve']);
 assert.deepEqual(errors,[]);
 console.log('PASS · thấy tóc và áo Không Ngày Trở Về ở hai cạnh của cả 8 luống, gieo hạt đúng một lần');
 }finally{await b?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

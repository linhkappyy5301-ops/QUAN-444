// node tests/ti-le999.cjs · Tỉ lệ chiều cao 9.9.9c: mọi skin cao đúng bằng bản gốc của nhân vật,
// trong trận lẫn trong dãy phòng. Cần Playwright và Chromium (biến CHROMIUM_PATH nếu cần).
// Chạy qua máy chủ http nội bộ vì đo điểm ảnh cần ảnh cùng nguồn.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
const TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.json':'application/json','.woff2':'font/woff2','.ttf':'font/ttf','.mp3':'audio/mpeg','.svg':'image/svg+xml','.txt':'text/plain'};
const server=http.createServer((q,r)=>{
 let f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));
 if(f.endsWith(path.sep))f=path.join(f,'index.html');
 if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);
});
const MEASURE=`(SEL)=>[...document.querySelectorAll(SEL)].map(im=>{
 if(!im.complete||!im.naturalWidth)return null;
 const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;
 const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data;let t=c.height,b=-1;
 for(let y=0;y<c.height;y++){let n=0;for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>60)n++;if(n>1){if(y<t)t=y;b=y}}
 const r=im.getBoundingClientRect(),s=Math.min(r.width/c.width,r.height/c.height);return Math.round((b-t+1)*s);
})`;
(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 const base='http://127.0.0.1:'+server.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--no-proxy-server']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(base+'/98/?khach=1',{waitUntil:'load'});await p.waitForTimeout(1500);
  await p.locator('#start').tap();await p.locator('[data-tour=skip]').tap();
  await p.evaluate(async()=>{
   LD.roster75.joined=[0,1,2,3,4,5];LD.missions82.tailor85??={};
   for(let i=0;i<6;i++)for(const id of Q444Skins.skinIds(i)){
    const o=id!=='original'&&Q82.outfit(id);if(o)LD.missions82.tailor85[id]=o.need;Q444Skins.preload(i,id);
   }
   ldSave();await new Promise(r=>setTimeout(r,3500));
  });
  // Trong trận: tư thế đứng dạng người của mọi skin cao bằng 75 px × tỉ lệ nhân vật (±2 px).
  const field=await p.evaluate(()=>{
   const W=canvas.width,H=canvas.height,out={};
   for(let i=0;i<6;i++)for(const id of Q444Skins.skinIds(i))out[i+':'+id]=Q444Skins.borrow(i,id,()=>{
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
    const pose=charPose(i,false,true,false,false),h=q444SpriteH(pose);
    actor57(i,{x:0,y:0,z:0,face:1,vx:0,vy:0,attack:0,max:0,t:0},1,[W/2,H*.9],pose,h,false,1,false,true);
    ctx.restore();
    const d=ctx.getImageData(0,0,W,H).data;let t=H,bt=-1;
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>60){if(y<t)t=y;bt=y}
    return bt-t+1;
   });
   return {out,ratio:QTiLe999.RATIO};
  });
  for(const [k,h] of Object.entries(field.out)){
   const want=75*field.ratio[+k[0]];
   assert(Math.abs(h-want)<=2.2,k+' cao '+h+' px, cần '+want.toFixed(1));
  }
  assert(field.ratio[0]>=Math.max(...field.ratio),'Lê Duy cao nhất');
  // Dãy phòng: skin Ultimate (ảnh xem trước có khoảng trống) cao bằng ảnh gốc.
  await p.locator('.dock92 [data-life=hq]').tap();await p.waitForTimeout(1500);
  const room=async(i,id)=>{
   await p.evaluate(([i,id])=>Q444Skins.borrow(i,id,()=>Q444Skins.refresh()),[i,id]);await p.waitForTimeout(500);
   return p.evaluate(new Function('return '+MEASURE)(),'#room57 .wing78 img');
  };
  const [dung,duy,linh]=await room(0,'original');
  assert(Math.abs(dung/duy-.933)<.02&&Math.abs(linh/duy-.96)<.02,'tỉ lệ bộ ba '+[dung,duy,linh]);
  for(const id of ['xuan-ve','ben-cang','bao-luc-va-nghe-thuat','hac-hoa']){
   const h=(await room(0,id))[1];assert(Math.abs(h-duy)<=3,'Duy mặc '+id+' cao '+h+' / '+duy);
  }
  for(const id of ['linh-bang','trang-non']){
   const h=(await room(2,id))[2];assert(Math.abs(h-linh)<=3,'Linh mặc '+id+' cao '+h+' / '+linh);
  }
  for(const id of ['dung-may','dung-long']){
   const h=(await room(1,id))[0];assert(Math.abs(h-dung)<=3,'Dũng mặc '+id+' cao '+h+' / '+dung);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS tỉ lệ chiều cao: '+Object.keys(field.out).length+' bộ đồ trong trận, dãy phòng',[dung,duy,linh]);
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

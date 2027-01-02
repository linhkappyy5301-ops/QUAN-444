// Hình đứng ở Trụ sở và hình ngoài Trụ sở phải dùng hai bộ nhớ đệm riêng.
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const base=path.resolve(process.argv[2] || path.join(__dirname,'..'));
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);
 if(p.endsWith('/'))p+='index.html';
 const f=path.resolve(base,'.'+p);
 if(!f.startsWith(base+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)});
});
async function main(){
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const p=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:695}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 try{
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/?khach=1',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.Q30Coach&&window.QBen444&&window.QFarm1445);
  await p.evaluate(async()=>{
    QCompass991.skip();Q14Story.skipIntro();
    for(const d of document.querySelectorAll('dialog[open]')) d.close();
    menu();await Promise.all([(window.Q39Tai?.goi?.(),Q16Skins.ready),(window.Q39Tai?.goi?.(),Q15Team.ready),document.fonts.ready]);
    LD.roster75.joined=Array.from({length:10},(_,i)=>i);ldHQ();
  });
  await p.waitForSelector('#room57');
  // Verify the restored human face is the literal original v19 cel.
  // Compare the actual quiet runtime at 1:1 against its independent
  // atlas source so neither a warp nor the later optional patch can pass.
  const nativeSun=await p.evaluate(async()=>{
   const im=new Image();im.src='v19/human.png';await im.decode();await Q19Press.ready;
   const [x,y,r,b]=Q19Cels.human[5],w=r-x,h=b-y;
   const a=document.createElement('canvas'),o=document.createElement('canvas');
   a.width=o.width=w;a.height=o.height=h;const g=a.getContext('2d'),p=o.getContext('2d');
   g.drawImage(im,x,y,w,h,0,0,w,h);p.translate(1056-x,b-y-2);
   if(!Q19Press.draw(p,{i:0,skin:'thien-menh-anh-hung',evo:false,still:true,move:'idle',height:h-4,face:1}))return false;
   return a.toDataURL()===o.toDataURL();
  });
  assert(nativeSun,'Thiên Mệnh dạng người không dùng đúng cel v19 gốc');
  const result=await p.evaluate(async()=>{
   const real=window.Q16Skins, ids={}, rows=[];
   const capture=im=>{
     const c=document.createElement('canvas'),w=c.width=im.naturalWidth,h=c.height=im.naturalHeight;
     const ctx=c.getContext('2d');ctx.drawImage(im,0,0);
     return {w,h,p:ctx.getImageData(0,0,w,h).data};
   };
   const ordinary=async src=>{
     const im=new Image();im.src=src;await im.decode();QTiLe999.tight(im);await im.decode();return im;
   };
   try{
    // Test every costume without unlocking, buying, saving or borrowing one.
    window.Q16Skins={...real,current:i=>ids[i]||'original'};
    for(let i=0;i<10;i++)for(const id of (i<6?Q444Skins.skinIds(i):['original'])){
      ids[i]=id;
      const src=id==='original'?QPortrait1421.stand(i):Q444Skins.standing(i,id);
      const plain=await ordinary(src),a=capture(plain);
      const nativeDuy=i===0&&id==='original';
      const reference=nativeDuy?await QTiLe999.standee(i,id):null;
      const im=document.querySelector('#talk57-'+i+' img');
      im.src=src;
      for(let n=0;n<8;n++){
        try{await im.decode();QTiLe999.tight(im);await im.decode();break}
        catch(e){if(n===7)throw e}
      }
      if(nativeDuy){
       await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await im.decode();
       if(!reference||im.src!==reference.src||!QTiLe999.nativeDuy(im))throw Error('Không dùng cùng rig Duy đã duyệt');
       if((await ordinary(src)).src!==plain.src)throw Error('Đổi tài nguyên nguyên bản ngoài giao diện');
       rows.push({i,id,from:a.h,to:im.naturalHeight,different:true,native:true});
       continue;
      }
      const b=capture(im);
      const stable=im.src;QTiLe999.tight(im);
      if(im.src!==stable)throw Error('Lặp biến đổi '+i+' '+id);
      if((await ordinary(src)).src!==plain.src)throw Error('Lẫn hình ngoài Trụ sở '+i+' '+id);
      const pad=(b.w-a.w)/2;
      if(pad<0||!Number.isInteger(pad))throw Error('Lệch trục chân '+i+' '+id);
      let different=!!(pad||a.h!==b.h),feet=0;
      for(let y=0;y<Math.min(a.h,b.h);y++)for(let x=0;x<a.w;x++){
        const u=((a.h-1-y)*a.w+x)*4,v=((b.h-1-y)*b.w+x+pad)*4;
        const changed=Math.abs(a.p[u+3]-b.p[v+3])>2||(a.p[u+3]>160&&Math.abs(a.p[u]-b.p[v])>4);
        if(changed&&y<a.h*.4)throw Error('Lệch phần thân dưới '+i+' '+id);
        if(changed)different=true;
        if(y<8&&b.p[v+3]>40)feet++;
      }
      if(!feet)throw Error('Thiếu chân '+i+' '+id);
      if(i===0&&id==='thien-menh-anh-hung'){
       if(a.w!==b.w||a.h!==b.h||a.p.some((v,j)=>v!==b.p[j]))throw Error('Thiên Mệnh dạng người bị nội suy');
       const ref=await QTiLe999.standee(i,id);
       if(!ref||ref.src!==im.src)throw Error('So dáng khác mẫu mặt Thiên Mệnh đã duyệt');
      }
      rows.push({i,id,from:a.h,to:b.h,different});
    }
   }finally{window.Q16Skins=real}
   return rows;
  });
  assert.equal(result.length,34);
  assert.equal(result.filter(x=>x.different).length,27);
  assert.equal(result.filter(x=>x.native).length,1);
  const chins={'khong-ngay-tro-ve':82,'dung-hao':101,'dieu-ca-nguoc-gio':91};
  const fractions=result.filter(x=>x.id in chins).map(x=>(x.from*chins[x.id]/300+x.to-x.from)/x.to);
  assert.equal(fractions.length,3);
  assert(Math.max(...fractions)-Math.min(...fractions)<.012,JSON.stringify(fractions));
  assert.deepEqual(errors,[]);
  console.log('PASS Trụ sở · 34 hình, 26 hình điều chỉnh + 1 bản rig gốc đã duyệt, 7 hình giữ nguyên (gồm Thiên Mệnh dạng người) · chân, bộ nhớ đệm và tỉ lệ bộ ba',fractions);
 }finally{await browser.close();srv.close()}
}
main().catch(e=>{console.error(e);process.exit(1)})

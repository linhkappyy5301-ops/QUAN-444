// Săn ảnh · so từng vùng động / tĩnh trên cả ba nền, cả màn cảm ứng và PC.
// node tests/sinhanh1502.cjs
'use strict';
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const dir=path.resolve(__dirname,'../11/choi');
const uri=(file,mime)=>'data:'+mime+';base64,'+fs.readFileSync(path.join(dir,file)).toString('base64');
const moduleURL=uri('photo-env1459.mjs','text/javascript');
const scenes=[
 ['ben-basin','ben',[[180,350,34,32],[314,296,17,23],[446,426,18,24],[713,186,76,8],[514,207,51,31]],[[530,268,65,43],[228,267,47,15],[339,148,40,32],[189,52,10,19],[427,127,51,45]]],
 ['b3-main','b3',[[194,354,36,36],[349,332,43,37],[315,241,219,9],[205,182,26,18]],[[194,132,40,35],[50,263,36,14],[127,35,20,25],[147,67,42,36]]],
 ['b3-flank','b3-maintenance',[[193,359,39,32],[340,388,63,48],[442,248,263,10]],[[277,96,29,55],[478,190,11,10],[148,88,38,45]]]
];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
 try{
  for(const mobile of [true,false]){
   const page=await browser.newPage({isMobile:mobile,hasTouch:mobile,viewport:mobile?{width:390,height:844}:{width:1280,height:760}});
   for(const [id,file,quiet,live] of scenes){
    const result=await page.evaluate(async({id,url,moduleURL,quiet,live,mobile})=>{
     const {makePhotoEnvironment}=await import(moduleURL),image=new Image();
     image.src=url;await image.decode();
     const w=mobile?1672:850,h=mobile?941:478;
     const env=makePhotoEnvironment(image,id,w,h);
     const cv=document.createElement('canvas');cv.width=w;cv.height=h;
     const c=cv.getContext('2d',{willReadFrequently:true}),draw=c.drawImage.bind(c);let draws=0;
     c.drawImage=(...args)=>{draws++;return draw(...args)};
     const pixels=()=>new Uint32Array(c.getImageData(0,0,w,h).data.buffer);
     draw(image,0,0,w,h);const raw=pixels();
     env(c,2.25,true);env(c,NaN);
     if(draws||pixels().some((v,i)=>v!==raw[i]))throw Error('Giảm chuyển động vẫn đổi nền');
     let max=0;const changed=new Uint8Array(w*h);
     for(const t of [.12,.67,1.3,2.7,3.8,4.8]){
      draw(image,0,0,w,h);draws=0;env(c,t,false);max=Math.max(max,draws);
      if(c.globalAlpha!==1||c.globalCompositeOperation!=='source-over'||!c.getTransform().isIdentity)throw Error('Trạng thái canvas bị đổi');
      const now=pixels();for(let i=0;i<now.length;i++)if(now[i]!==raw[i])changed[i]=1;
     }
     const diff=([x,y,b,d])=>{let n=0;for(let i=Math.ceil(y*h/478);i<Math.floor((y+d)*h/478);i++)for(let j=Math.ceil(x*w/850);j<Math.floor((x+b)*w/850);j++)n+=changed[i*w+j];return n};
     return {id,mobile,quiet:quiet.map(diff),live:live.map(diff),max};
    },{id,url:uri('assets/photo1457/'+file+'.webp','image/webp'),moduleURL,quiet,live,mobile});
    console.log(JSON.stringify(result));
    assert.ok(result.quiet.every(v=>v===0),'Cảnh tĩnh bị kéo theo');
    assert.ok(result.live.every(v=>v>8),'Kiểm lại vị trí hiệu ứng');
    assert.ok(result.max<=(mobile?65:90),'Quá số lần chép ảnh mỗi khung');
   }
   await page.context().close();
  }
  console.log('PASS sinhanh1502');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

// node tests/dao1402.cjs · bản gom, hồ sơ khách, cảm ứng và chuột.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(file,(err,bytes)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(err?'':bytes)});
});
function hits(){
 const map=document.querySelector('.map87');
 if(!map||!window.V10Island?.active||map.querySelector('.leads105'))return null;
 const nodes=[...map.querySelectorAll('.pier72,.gate1402')];
 if(nodes.length!==6||[...map.querySelectorAll('.caption1402')].filter(e=>e.innerText&&e.offsetWidth).length!==5)return null;
 const rects=nodes.map(x=>x.getBoundingClientRect()),m=map.getBoundingClientRect(),points={};
 for(const [i,r] of rects.entries()){
  const x=r.left+r.width/2,y=r.top+r.height/2;
  if(r.width<44||r.height<44||r.left<m.left||r.top<m.top||r.right>m.right||r.bottom>m.bottom)return null;
  if(rects.some(b=>b!==r&&b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top))return null;
  if(document.elementFromPoint(x,y)?.closest('button')!==nodes[i].closest('button'))return null;
  points[nodes[i].dataset.life||'eye']=[x,y];
 }
 return points;
}
(async()=>{
 let browser;
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--mute-audio','--no-sandbox']});
  for(const [width,height,touch] of [[390,844,true],[844,390,true],[1280,720,false]]){
   const context=await browser.newContext({viewport:{width,height},isMobile:touch,hasTouch:touch,reducedMotion:touch?'reduce':'no-preference'});
   const p=await context.newPage(),errors=[];
   p.on('pageerror',err=>errors.push(err.message));
   await p.goto('http://127.0.0.1:'+server.address().port+'/index.html?khach');
   await p.waitForFunction(()=>window.Q72Life&&window.Q31Stage&&window.Q30Coach);
   await p.evaluate(()=>{window.QCompass991?.skip();window.Q14Story?.skipIntro();Q72Life.open(true)});
   if(await p.locator('[data-c30=off]').first().isVisible())await p.locator('[data-c30=off]').first().click();
   await p.evaluate(()=>document.fonts.ready.then(()=>true));
   for(const key of ['eye','mission','goals','book','crew','forge']){
    const at=await (await p.waitForFunction(hits)).jsonValue();
    const [x,y]=at[key];
    if(touch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
    if(key==='eye'||key==='mission'){
     await p.waitForSelector('#eye104[open] #prep104:not([hidden])');
     await p.locator('#leave104').click();
     continue;
    }
    const enter=p.locator('#zoom16[open][data-dest='+key+'] .enter16');
    if(touch)await enter.tap();else await enter.click();
    if(key==='forge'){await p.waitForSelector('#forge16[open]');break}
    await p.locator('#life72 [data-screen='+(key==='crew'?'jobs23':key)+'] [data-life=home]').first().click();
   }
   assert.deepEqual(errors,[]);
   console.log(width+'×'+height,'· 5 chú thích, 6 vùng bấm, đúng các màn đích');
   await context.close();
  }
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

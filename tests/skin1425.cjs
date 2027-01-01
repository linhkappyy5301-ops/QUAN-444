// CHROMIUM_PATH=/path/to/chrome node tests/skin1425.cjs [--source]
// Both profiles, including the unlocked wardrobe, exist only in these browser contexts.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(file,(err,bytes)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(err?'':bytes)});
});
const suits=['lan-go-cua','rap-deo-vai','dieu-ca-nguoc-gio','thien-dieu-xuan-ve','tiet-thanh-minh','bach-kim'];
const ready=p=>p.waitForFunction(()=>window.Q75Team&&window.Q444Skins&&window.Q16Skins&&window.QTeamMotion1403&&window.Q30Coach&&window.Q72Life&&window.Q82&&window.Q18Book,null,{timeout:60000});
// Compare the two actual visible canvases with a fresh draw at the same size.
// Checking the selected id or the backing <img> alone misses a stale monster face.
function painted([i,id]){
 if(Q16Skins.current(i)!==id)return false;
 return ['data-hero','data-member'].every(attr=>{
  const cv=document.querySelector('#doi75 ['+attr+'="'+i+'"] canvas');
  if(!cv||!cv.clientWidth||getComputedStyle(cv).visibility!=='visible')return false;
  const ref=document.createElement('canvas');ref.width=cv.width;ref.height=cv.height;
  if(!QTeamMotion1403.icon(ref,i))return false;
  const rgba=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;
  return rgba.some((v,j)=>j%4===3&&v>64)&&cv.toDataURL()===ref.toDataURL();
 });
}
async function check(browser,slow){
 const ctx=await browser.newContext({viewport:{width:390,height:750},isMobile:true,hasTouch:true,serviceWorkers:'block'});
 const p=await ctx.newPage(),err=[];
 p.on('pageerror',e=>err.push(e.message));
 const tap=s=>p.locator(s).tap({timeout:10000});
 let release,requestSeen,requested=false;
 const humanRequest=new Promise(r=>requestSeen=r);
 const gate=new Promise(r=>release=r);
 try{
  if(slow)await p.route('**/v19/human.png*',async r=>{requested=true;requestSeen();await gate;await r.continue()});
  await p.goto('http://127.0.0.1:'+server.address().port+'/'+entry+'?khach=1',{waitUntil:'domcontentloaded'});
  await ready(p);
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro();
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   LD.roster75.joined=[0,1,2,3,4,5,6,7,8,9];LD.completed=40;
   for(const item of Q82.outfits())Q82.state.tailor85[item.id]=item.need;
   ldSave();menu();Q72Life.open(true);
  });
  if(await p.locator('#chi30 [data-c30=off]').isVisible())await tap('#chi30 [data-c30=off]');
  if(slow){
   await p.waitForFunction(()=>!!window.Q19Press?.portrait(0,'hac-hoa',true));
   // Promote the deferred human sheet and wait for actual interception,
   // rather than assuming it was requested before the monster.
   await p.evaluate(()=>{void Q19Press.portrait(0,'hac-hoa',false)});
   let timer;try{await Promise.race([humanRequest,new Promise((_,reject)=>timer=setTimeout(()=>reject(Error('Không tải ảnh dạng người')),10000))])}finally{clearTimeout(timer)}
   assert.ok(requested,'Chưa giữ được ảnh dạng người');
   assert.ok(await p.evaluate(()=>Q444Skins.set('hac-hoa')));
  }else await p.evaluate(async()=>{await QTeamMotion1403.ready});
  assert.ok(await p.evaluate(()=>Q75Team.open({main:0,supports:[1,2],mission:{title:'Kiểm tra',rank:'F'}})));
  // While human.png is deliberately held, the original portrait can be the
  // visible fallback. Release on mount, then verify the visible pixels below.
  await p.waitForSelector('#doi75[open] [data-hero="0"] canvas',{state:slow?'attached':'visible'});
  if(slow){
   // The roster and leading seat were built with only the monster sheet available.
   release();
   await p.evaluate(async()=>{await QTeamMotion1403.ready});
   assert.ok(await p.evaluate(()=>{
    const human=Q19Press.portrait(0,'hac-hoa',false),monster=Q19Press.portrait(0,'hac-hoa',true);
    return human&&monster&&human.toDataURL()!==monster.toDataURL();
   }),'Thiếu ảnh riêng của một trong hai dạng Hắc Hóa');
   await p.waitForFunction(painted,[0,'hac-hoa'],{timeout:6000});
  }else{
   for(const [i,id] of suits.entries()){
    const hero='#doi75 [data-hero="'+i+'"]';
    if(!await p.locator(hero).isVisible()){
     const area=await p.evaluate(i=>Q75.regions.findIndex(z=>z.heroes.includes(i)),i);
     await p.selectOption('#doi75Region',String(area));
    }
    await tap(hero);await tap('#doi75Dress');
    await tap('#skin444 [data-skin="'+id+'"]');
    await p.waitForFunction(()=>['skinHuman444','skinQuai444'].every(k=>{
     const c=document.getElementById(k);
     return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,j)=>j%4===3&&v>64);
    }));
    await tap('#skinApply444');
    // Thiện shares a room with Bé Hồng and has no single-person .role75 node.
    assert.deepEqual(err,[],id+' · '+err.join(' / '));
    await tap('#skinExit444');
    await p.waitForFunction(painted,[i,id],{timeout:6000});
   }
   await p.reload({waitUntil:'domcontentloaded'});await ready(p);
   assert.deepEqual(await p.evaluate(()=>Array.from({length:6},(_,i)=>Q16Skins.current(i))),suits);
  }
  assert.deepEqual(err,[]);
  console.log(entry,slow?'Ảnh người tải chậm, đúng chân dung ở cả hai ô ✓':'Xếp đội → đổi skin cho sáu người → tải lại ✓');
 }finally{release();await ctx.close()}
}
(async()=>{
 let b;
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  await check(b,false);await check(b,true);
 }finally{await b?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

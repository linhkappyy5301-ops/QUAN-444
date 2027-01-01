const {chromium}=require('playwright'),http=require('http'),path=require('path'),fs=require('fs'),assert=require('assert').strict;
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),type={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=path.join(root,u.endsWith('/')?u+'index.html':u);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{await new Promise(d=>srv.listen(0,'127.0.0.1',d));const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});try{
const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),errors=[];
p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
await p.goto('http://127.0.0.1:'+srv.address().port+'/11/'+(process.argv.includes('--source')?'goc.html':'index.html')+'?khach=1',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.QDan144&&window.QCompass991&&window.Q77Acc?.account&&window.QQuan1500);
await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();Q72Life.open(true)});
await p.locator('#life72 .home86:not(.landing93)').waitFor();
const snapshot=()=>p.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,LD.completed,LD.roster75,Q72Life.read().slot]));let before=await snapshot();
assert(await p.evaluate(()=>QDan144.open()));await p.locator('#dan144 [data-go144=way-kham]').first().click();
let header=p.locator('#dan144 .next1473');assert.match(await header.locator('h3').textContent(),/Thắng kèo đầu tiên/);assert.equal(await p.locator('#dan144 .hot144').count(),1);assert.equal(await p.locator('#dan144 .group1473[open]').count(),0);assert.equal(await snapshot(),before);
if(process.env.PREVIEW_DIR)await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'explorer-new.png')});
await p.locator('#dan144 .group1473 summary').first().click();assert.equal(await p.locator('#dan144 [data-go144=job-1]').count(),1);await p.locator('#dan144 [data-go144=close]').click();
// Synthetic post-two-win inventory fixture, never public nor real gameplay claim.
await p.evaluate(()=>{LD.completed=2;LD.roster75.joined.splice(0,LD.roster75.joined.length,0,2);QQuan1500.add([3,0,0,0]);});
before=await snapshot();assert(await p.evaluate(()=>QDan144.open()));assert.match(await header.locator('h3').textContent(),/Sạp Đồ Nghề/);assert.equal(await p.locator('#dan144 .hot144').count(),1);assert.equal(await snapshot(),before);
if(process.env.PREVIEW_DIR)await p.screenshot({path:path.join(process.env.PREVIEW_DIR,'explorer-two-wins-fixture.png')});
for(const [width,height] of [[320,568],[390,844],[844,390],[1280,720]]) {await p.setViewportSize({width,height});await p.waitForTimeout(80);const geo=await p.evaluate(()=>{const e=document.querySelector('#dan144 .hot144'),r=e.getBoundingClientRect(),d=document.getElementById('dan144');return{visible:e.checkVisibility(),bounds:[r.left,r.top,r.right,r.bottom],overflow:d.scrollWidth>d.clientWidth+2}});assert(geo.visible&&geo.bounds[0]>=0&&geo.bounds[2]<=width+1&&geo.bounds[1]>=0&&geo.bounds[3]<=height+1&&!geo.overflow,JSON.stringify([width,height,geo]));}
assert.deepEqual(errors,[]);console.log('PASS explorer first action, collapsed options reachable, ready stall after second win fixture, 4 viewports, no wallet/slot mutation');
}finally{await b.close();srv.close()}})().catch(e=>{console.error(e);process.exit(1)});

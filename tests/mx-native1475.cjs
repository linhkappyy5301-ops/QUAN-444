// Browser QA: controlled HP transitions, not a human playthrough.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert/strict');
const {chromium:p}=require('playwright');
const exe=process.env.CHROMIUM_PATH;const launchArgs=['--no-sandbox','--disable-dev-shm-usage'];
const root=path.join(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/qa.html'){r.writeHead(200,{'Content-Type':'text/html'});return r.end('<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}iframe{width:100vw;height:100dvh;border:0}</style><iframe id="mx"></iframe><script>const f=document.querySelector("#mx");window.msg=[];f.q11stage="mx-native";f.qMXKind="first";f.qMXArmor=72;f.qMXBranch="hold";f.q11save=[["qt444-la-ban991","done"]];f.qMXPost=m=>msg.push(m);f.src="/11/ban-sao.html?v=1475";</script>')};let file=path.join(root,u);fs.stat(file,(err,st)=>{if(err||!st.isFile()){r.writeHead(404);return r.end()};r.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(r)})});
(async()=>{await new Promise(r=>srv.listen(0,r));
for(const [width,height] of [[390,700],[1280,720]]){
const b=await p.launch({executablePath:exe,args:launchArgs,headless:true});const page=await b.newPage({viewport:{width,height},deviceScaleFactor:1,hasTouch:width<500,isMobile:width<500});let errors=[];page.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message)});page.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text().slice(0,300))});
try{await page.goto('http://localhost:'+srv.address().port+'/qa.html',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>msg.length>0,null,{timeout:85000});console.log('MESSAGE',await page.evaluate(()=>msg));const f=page.frames().find(x=>x.url().includes('ban-sao'));
console.log('STATE',await f.evaluate(()=>({mode, boss:boss&&{name:boss.name,max:boss.max,hp:boss.hp,phase:boss.phase},Q4:Q4.spec,team:QArena999.state.team,player:party[active]?.name,canvas:[canvas.width,canvas.height]})));
assert(await page.evaluate(()=>msg.some(x=>x.ready)));await f.waitForTimeout(1500);if(process.env.MX_EVIDENCE)await page.screenshot({path:path.join(process.env.MX_EVIDENCE,'native-'+width+'x'+height+'.png')});
for(let i=1;i<=3;i++){console.log('PHASE',i,await f.evaluate(()=>({phase:boss.phase,hp:boss.hp,tag:Q33Diban.tag,hud:document.getElementById('bossphase').textContent})));assert.equal(await f.evaluate(()=>boss.phase),i);assert.match(await f.evaluate(()=>Q33Diban.tag),new RegExp(["HẮC HÓA","THIÊU THÂN","LONG MẠCH"][i-1]));if(i<3){await f.evaluate(()=>{for(let k=0;k<25;k++)hitBoss(100000);player.inv=100});await f.waitForTimeout(1200);if(process.env.MX_EVIDENCE)await page.screenshot({path:path.join(process.env.MX_EVIDENCE,'native-'+width+'-form'+(i+1)+'.png')})}}
await f.evaluate(()=>{for(let k=0;k<25;k++)hitBoss(100000)});console.log('POSTHIT',await f.evaluate(()=>({hp:boss.hp,dead:boss.dead,mode,active:QArena999.active})));await page.waitForFunction(()=>msg.some(x=>x.won===true),null,{timeout:15000});console.log('PASS',width,height,'all phases, native win callback',errors);
assert.deepEqual(errors,[]);
}finally{await b.close()}
}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>srv.close());

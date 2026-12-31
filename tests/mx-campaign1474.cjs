// Campaign regression: native frame readiness and retreat use real campaign API.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert/strict');
const {chromium:p}=require('playwright');
const exe=process.env.CHROMIUM_PATH;const launchArgs=['--no-sandbox','--disable-dev-shm-usage'];
const root=path.join(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.ogg':'audio/ogg','.mp3':'audio/mpeg'};
const srv=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/qa.html'){r.writeHead(200,{'Content-Type':'text/html'});return r.end('<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}iframe{width:100vw;height:100dvh;border:0}</style><iframe id="mx"></iframe><script>const f=document.querySelector("#mx");window.msg=[];f.q11stage="mx-native";f.qMXKind="first";f.qMXArmor=72;f.qMXBranch="hold";f.q11save=[["qt444-la-ban991","done"]];f.qMXPost=m=>msg.push(m);f.src="/11/ban-sao.html?v=1474";</script>')};let file=path.join(root,u);fs.stat(file,(err,st)=>{if(err||!st.isFile()){r.writeHead(404);return r.end()};r.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});fs.createReadStream(file).pipe(r)})});
(async()=>{await new Promise(r=>srv.listen(0,r));
const b=await p.launch({executablePath:exe,args:launchArgs,headless:true});const page=await b.newPage({viewport:{width:390,height:700},deviceScaleFactor:1,hasTouch:true,isMobile:true});let errors=[];page.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message)});
try{
 await page.goto('http://localhost:'+srv.address().port+'/11/index.html?khach=1',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>!!window.Q25Campaign,null,{timeout:65000});
 const snap=await page.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,LD.upgrades,Q98Save.local.getItem('qt444-mvs25')]));
 console.log('GO',await page.evaluate(()=>Q25Campaign.go('eyetry')));
 await page.waitForFunction(()=>document.querySelector('#story25 iframe')&&document.querySelector('#story25 [data-escape]').hidden,null,{timeout:55000});
 const f=page.frames().find(x=>x.url().includes('ban-sao.html'));assert(f);
 console.log('NATIVE',await f.evaluate(()=>({mode,boss:boss.name,team:QArena999.state.team,volatile:Q25Volatile})));
 assert.equal(await f.evaluate(()=>mode),'play');
 if(process.env.MX_EVIDENCE)await page.screenshot({path:path.join(process.env.MX_EVIDENCE,'actual-campaign-portrait.png')});
 await f.evaluate(()=>menu());
 await page.waitForFunction(()=>!document.querySelector('#story25 iframe'),null,{timeout:10000});
 const after=await page.evaluate(()=>JSON.stringify([LD.coins,LD.crystals,LD.upgrades,Q98Save.local.getItem('qt444-mvs25')]));
 assert.equal(after,snap);
 assert.deepEqual(errors,[]);console.log('PASS actual campaign practice opens native, retreat closes, save unchanged');
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>srv.close());

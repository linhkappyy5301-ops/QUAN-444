// Presentation integration in the actual battle renderer, isolated guest fixture.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR&&path.resolve(process.env.PREVIEW_DIR),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{let n=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(n.endsWith('/'))n+='index.html';fs.readFile(root+n,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(n)]||'application/octet-stream'});r.end(e?'':b)})});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
try{
 const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('http://127.0.0.1:'+srv.address().port+'/11/?khach=1');await p.waitForFunction(()=>window.Q75&&window.Q444Skins&&window.Q16Skins&&window.Q30Coach,null,{timeout:70000});
 await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));for(const d of document.querySelectorAll('dialog[open]'))d.close();for(let i=0;i<10;i++)if(!LD.roster75.joined.includes(i))LD.roster75.joined.push(i);LD.completed=40;ldSave()});
 await p.reload();await p.waitForFunction(()=>window.Q75&&window.QPortrait1421&&window.Q30Coach,null,{timeout:70000});
 await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();const c={...ldMake('A',0),evt:'none',boss:false};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c)});
 for(let j=0;j<40&&!await p.evaluate(()=>mode==='play');j++){await p.keyboard.press('Enter');await p.waitForTimeout(200)}
 await p.waitForFunction(()=>mode==='play');await p.waitForTimeout(500);
 const liveBefore=await p.evaluate(()=>({wallet:[LD.coins,LD.crystals],completed:LD.completed,history:[...LD.history]}));
 const evidence=[];
 if(out)fs.mkdirSync(out,{recursive:true});
 for(let i=0;i<10;i++)for(const form of [false,true]){
  await p.evaluate(([i,form])=>{active=i;chosen=i;over=form?8:0;player.inv=99;Q75.main=i;LD.roster75.bench=[(i+1)%10,(i+2)%10];u4RenderHUD()},[i,form]);
  await p.waitForFunction(([i,form])=>{const e=document.querySelector('#u4faceImg');return e?.complete&&e.naturalWidth&&e.getAttribute('src')===QPortrait1421.icon(i,form)},[i,form],{timeout:15000});
  const v=await p.evaluate(()=>{const e=document.querySelector('#u4faceImg'),c=document.createElement('canvas');c.width=e.naturalWidth;c.height=e.naturalHeight;const p=c.getContext('2d');p.drawImage(e,0,0);const a=p.getImageData(0,0,c.width,c.height).data;let clear=0;for(let i=3;i<a.length;i+=4)if(a[i]<8)clear++;return {src:e.getAttribute('src'),clear:clear/(c.width*c.height),name:document.getElementById('u4name').textContent,supports:[...document.querySelectorAll('#u4sup0 img,#u4sup1 img')].map(x=>x.getAttribute('src'))}});
  assert.ok(v.clear>.1&&v.supports.every(x=>/portraits1421\/|khang-v3\/original(-evo)?-icon\.webp/.test(x||'')),JSON.stringify(v));evidence.push(v);
  if(out&&[0,5,8].includes(i))await p.screenshot({path:path.join(out,'battle-'+i+'-'+Number(form)+'.png')});
 }
 await p.evaluate(()=>{active=chosen=0;over=0;player.inv=99;charge=100;combatHits=4;u4RenderHUD()});
 if(await p.locator('#u4over').isVisible()){await p.locator('#u4over').click();await p.waitForFunction(()=>over>0,null,{timeout:4000})}
 const liveAfter=await p.evaluate(()=>({wallet:[LD.coins,LD.crystals],completed:LD.completed,history:[...LD.history]}));
 assert.deepEqual(liveAfter,liveBefore,'Presentation test never awards or charges');
 if(out)fs.writeFileSync(path.join(out,'hud-metrics.json'),JSON.stringify(evidence,null,2));assert.deepEqual(err,[]);console.log('All 20 battle HUD forms and changing support icons; no actual rewards/materials consumed ✓');
 await c.close()
}finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

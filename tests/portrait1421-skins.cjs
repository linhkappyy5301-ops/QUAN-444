// Secondary isolated art/battle inspection, after the UI path test.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR&&path.resolve(process.env.PREVIEW_DIR),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{let n=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(n.endsWith('/'))n+='index.html';fs.readFile(root+n,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(n)]||'application/octet-stream'});r.end(e?'':b)})});
const pause=ms=>new Promise(r=>setTimeout(r,ms));
function metrics(c){
 const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data;let t=h,b=-1,l=w,r=-1,clear=0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=d[(y*w+x)*4+3];if(a>32){t=Math.min(t,y);b=Math.max(b,y);l=Math.min(l,x);r=Math.max(r,x)}if(a<8)clear++}
 return {h:b-t+1,w:r-l+1,b,clear:clear/(w*h)}
}
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
try{
 const c=await b.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto('http://127.0.0.1:'+srv.address().port+'/11/?khach=1');await p.waitForFunction(()=>window.Q75&&window.Q16Skins&&window.Q30Khung&&window.Q444Skins&&window.Q30Coach,null,{timeout:70000});
 await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));for(const d of document.querySelectorAll('dialog[open]'))d.close();for(let i=0;i<10;i++)if(!LD.roster75.joined.includes(i))LD.roster75.joined.push(i);LD.completed=40;ldSave()});
 await p.reload();await p.waitForFunction(()=>window.Q16Skins&&window.Q75&&window.Q444Skins&&window.Q30Coach,null,{timeout:70000});
 await p.evaluate(async()=>{await (window.Q39Tai?.goi?.(),Q16Skins.ready);for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});
 if(out)fs.mkdirSync(out,{recursive:true});
 // Every costume authored in the wardrobe. Pair art uses one fixed scale,
 // tested on its exact two rendered pixel canvases even if not owned.
 const list=await p.evaluate(()=>[0,1,2,3,4,5].flatMap(i=>Q444Skins.skinIds(i).filter(k=>k!=='original').map(k=>[i,k])));
 const all=[];
 for(const [i,id] of list){
  const pair=await p.evaluate(([i,id,source])=>{const measure=eval('('+source+')'),canvases=[false,true].map(form=>{const cv=document.createElement('canvas');cv.width=340;cv.height=320;const ok=Q16Skins.preview(cv,id,form);return {ok,metrics:measure(cv),img:cv.toDataURL()}});return canvases},[i,id,metrics.toString()]);
  for(const v of pair){assert.ok(v.ok&&v.metrics.h>55&&v.metrics.clear>.1,id+JSON.stringify(v.metrics))}
  // Quái's alternate form is never miniature. Tall/larger canon armor may
  // exceed the human rank, but both use the common fitted unit.
  if(i===0)assert.ok(pair[1].metrics.h>=pair[0].metrics.h*.80,id+' evolved unexpectedly small '+JSON.stringify(pair.map(x=>x.metrics)));
  if(out)for(const [j,v] of pair.entries())fs.writeFileSync(path.join(out,id+'-'+j+'.png'),Buffer.from(v.img.split(',')[1],'base64'));
  all.push({i,id,normal:pair[0].metrics,evolved:pair[1].metrics})
 }
 // Each base actor is visibly drawn in the actual wardrobe, both forms.
 for(let i=0;i<10;i++){
  await p.evaluate(i=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();Q444Skins.open(i)},i);
  if(await p.locator('#chi30 [data-c30=off]').isVisible())await p.locator('#chi30 [data-c30=off]').click();
  await p.waitForSelector('#skin444[open]');await pause(500);
  const stamps=await p.evaluate(source=>{const measure=eval('('+source+')');return ['skinHuman444','skinQuai444'].map(id=>measure(document.getElementById(id)))},metrics.toString());
  assert.ok(stamps.every(x=>x.h>20&&x.clear>.1),'Wardrobe '+i+' '+JSON.stringify(stamps));if(out)await p.screenshot({path:path.join(out,'wardrobe-'+i+'.png')});
  await p.locator('#skinExit444').click()
 }
 // Linh running and facing both directions: existing rig draws the same
 // transparent body and head, no font/portrait path is involved in locomotion.
 const turns=await p.evaluate(source=>{const measure=eval('('+source+')');return [1,-1].map(face=>[0,.25,.5,.75].map(t=>{const cv=document.createElement('canvas');cv.width=cv.height=320;const c=cv.getContext('2d');c.translate(160,294);const ok=Q73Rig.draw(c,{i:2,skin:'original',evo:false,move:'run',cycle:t,progress:t,time:t,face,height:230});return {ok,metrics:measure(cv),png:cv.toDataURL()}}))},metrics.toString());
 for(const [j,arr] of turns.entries())for(const [k,v] of arr.entries()){assert.ok(v.ok&&v.metrics.h>120&&v.metrics.clear>.15);if(out)fs.writeFileSync(path.join(out,'linh-run-'+j+'-'+k+'.png'),Buffer.from(v.png.split(',')[1],'base64'))}
 if(out)fs.writeFileSync(path.join(out,'skin-metrics.json'),JSON.stringify(all,null,2));assert.deepEqual(err,[]);console.log('All '+list.length+' authored custom skins paired, all 10 wardrobe base slots, Linh running in both directions ✓');
 await c.close();
}finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

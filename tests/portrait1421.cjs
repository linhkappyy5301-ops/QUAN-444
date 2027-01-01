const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR&&path.resolve(process.env.PREVIEW_DIR),screens=(process.env.SIZES||'390x844,320x568,844x390,1280x720').split(',').map(s=>s.split('x').map(Number));if(out)fs.mkdirSync(out,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';fs.readFile(root+p,(e,d)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(p)]||'application/octet-stream'});r.end(e?'':d)})});
const pause=ms=>new Promise(r=>setTimeout(r,ms));let base;
// 14.4.1: Lâm Di Khang dùng bộ vẽ V3 riêng, mọi người khác dùng portraits1421.
const KHUNG=/portraits1421\/|khang-v3\/original(-evo)?-icon\.webp/;
async function click(p,sel){await p.locator(sel).first().click({timeout:15000})}
async function ready(p){await p.waitForFunction(()=>window.Q75&&window.Q72Life&&window.Q30Coach&&window.Q77Acc?.account,null,{timeout:70000});await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}))});await p.reload();await p.waitForFunction(()=>window.Q75&&window.Q72Life&&window.Q30Coach&&window.Q77Acc?.account,null,{timeout:70000});await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu()});await pause(900);for(let k=0;k<8;k++){if(await p.locator('#gift11[open]').isVisible()){await p.locator('#gift11[open] button').filter({hasText:/Bộ tiếp theo|Tiếp tục/}).click();await pause(500)}else break}}
async function hq(p){for(let k=0;k<8;k++){try{await p.locator('#start').click({timeout:2500});break}catch(e){if(await p.locator('#gift11[open]').isVisible()){await p.locator('#gift11[open] button').filter({hasText:/Bộ tiếp theo|Tiếp tục/}).click();await pause(800)}else throw e}}await p.waitForSelector('#life72[open]');if(await p.locator('#chi30 [data-c30=off]').isVisible())await click(p,'#chi30 [data-c30=off]');await p.waitForSelector('#life72 [data-life=hq]',{state:'visible'});await click(p,'#life72 [data-life=hq]');await p.waitForSelector('#hqMissions');await click(p,'#hqMissions');await p.waitForSelector('#stage72')}
async function snap(p,name){await p.evaluate(()=>document.fonts.ready);await p.waitForFunction(()=>{const imgs=[...document.querySelectorAll('#stage72 img,#dialog.selection .zone72:not([hidden]) img,#doi75 [data-hero]:not([hidden]) img,#room57 img')].filter(im=>im.getBoundingClientRect().width>1);return imgs.every(im=>im.complete&&im.naturalWidth>0)},null,{timeout:15000});await pause(180);if(out)await p.screenshot({path:path.join(out,name+'.png'),timeout:20000})}
async function painted(p){
 return p.evaluate(async()=>{
  const result={};
  const nodes={body:document.querySelector('#figure72'),icons:[...document.querySelectorAll('#dialog.selection .zone72:not([hidden]) button.unit72 img')],supports:[...document.querySelectorAll('#stage72 .mates72 img')]};
  function measure(el){
   if(!el)return null;
   const r=el.getBoundingClientRect();
   const w=el.naturalWidth||el.width,h=el.naturalHeight||el.height,c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(el,0,0);
   const d=q.getImageData(0,0,w,h).data;let l=w,t=h,b=-1,rr=-1,clear=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=d[(y*w+x)*4+3];if(a>32){l=Math.min(l,x);rr=Math.max(rr,x);t=Math.min(t,y);b=Math.max(b,y)}if(a<8)clear++}
   const k=Math.min(r.width/w,r.height/h),fitY=/bottom|100%$/.test(getComputedStyle(el).objectPosition)?r.bottom-h*k:r.y+(r.height-h*k)/2;
   return {width:Math.round((rr-l+1)*k*10)/10,height:Math.round((b-t+1)*k*10)/10,foot:Math.round((fitY+(b+1)*k)*10)/10,frame:[r.width,r.height],card:el.closest('button.unit72')?[el.closest('button.unit72').getBoundingClientRect().width,el.closest('button.unit72').getBoundingClientRect().height]:null,clear:clear/(w*h),src:el.getAttribute('src')?.split('?')[0]?.slice(-80)||'canvas',topClear:[d[3],d[(w-1)*4+3]]}
  }
  result.body=measure(nodes.body);result.icons=nodes.icons.map(measure);result.supports=nodes.supports.map(measure);return result
 })
}
async function select(p,i){const n=await p.evaluate(i=>QRooms1392.pages.findIndex(r=>r.heroes.includes(i)),i);await p.locator('#mapPick72').selectOption(String(n));await click(p,'#pick'+i);await p.waitForFunction(i=>document.querySelector('#stage72').dataset.id1392===String(i),i)}
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+srv.address().port+'/11/?khach=1';const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--mute-audio','--no-sandbox']});
try{for(const [w,h]of screens){const m=w<1000,ctx=await b.newContext({viewport:{width:w,height:h},isMobile:m,hasTouch:m,reducedMotion:'reduce'}),p=await ctx.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));const pre=w+'x'+h+'-';
await p.goto(base);await ready(p);await hq(p);await snap(p,pre+'fresh');await select(p,5);await snap(p,pre+'locked-dacol');
await click(p,'#backSelect');await p.evaluate(()=>{for(let i=0;i<10;i++)if(!LD.roster75.joined.includes(i))LD.roster75.joined.push(i);LD.roster75.main=5;LD.roster75.bench=[6,2];ldSave()});
await ready(p);await hq(p);const measures=[];
for(let i=0;i<10;i++){await select(p,i);await snap(p,pre+'select-'+i);const a=await painted(p);await click(p,'#form72');await snap(p,pre+'evolved-'+i);const z=await painted(p);await click(p,'#form72');
 for(const icon of [...a.icons,...a.supports,...z.icons,...z.supports]){assert.ok(icon.clear>.1&&icon.topClear.every(v=>v<8),'Opaque legacy tile: '+JSON.stringify(icon));assert.match(icon.src,KHUNG)}
 assert.ok(a.body.clear>.07&&z.body.clear>.07,'Opaque/non-body pose '+i);assert.ok(a.body.height>=30&&z.body.height>=25,'Blank character '+i);
 if(i===0){assert.ok(z.body.height>=a.body.height*.97,'Quái form must not be miniature '+JSON.stringify({a:a.body,z:z.body}));assert.ok(Math.abs(a.body.foot-z.body.foot)<=3,'Quái same feet baseline')}
 if(i===8){assert.match(a.icons[0].src,/u-nhi/);assert.match(z.icons[0].src,/an.webp/);assert.match(await p.locator('#pick8 strong').innerText(),/U Nhi/)}
 measures.push({id:i,normal:a.body,evolved:z.body,icons:a.icons,supports:a.supports})
}
const iconSizes=measures.flatMap(v=>v.icons.filter(q=>KHUNG.test(q.src)).map(q=>q.frame[0]));
assert.ok(Math.max(...iconSizes)-Math.min(...iconSizes)<=3,'Region icon frame sizes differ '+JSON.stringify(iconSizes));
const cardSizes=measures.flatMap(m=>m.icons.map(q=>q.card));for(const j of [0,1]){const values=cardSizes.map(x=>x[j]);assert.ok(Math.max(...values)-Math.min(...values)<=3,'Region card sizes differ '+JSON.stringify(cardSizes))}
if(out)fs.writeFileSync(path.join(out,pre+'measures.json'),JSON.stringify(measures,null,2));
await select(p,5);await click(p,'#bench75');await p.waitForSelector('#doi75[open]');await snap(p,pre+'draft-dacol');await p.selectOption('#doi75Region','0');assert.deepEqual(await p.locator('#doi75 [data-hero]').evaluateAll(ns=>ns.map(n=>+n.dataset.hero)),[0,1,2,8]);await snap(p,pre+'draft-xuan-ve');await click(p,'#doi75Cancel');await click(p,'#backSelect');await snap(p,pre+'hq');assert.deepEqual(err,[]);console.log('visual',w,h,'passed all roster/guest/return/draft shots');await ctx.close()
}}finally{await b.close();srv.close()}})().catch(e=>{console.error(e);process.exit(1)});

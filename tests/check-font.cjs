// Kiểm trực tiếp chữ Trụ sở và Vườn ươm. Chỉ tạo hồ sơ khách cục bộ trong trình duyệt tạm.
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const base=path.resolve(process.argv[2] || path.join(__dirname,'..'));
const override=process.argv[3];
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
  if(override)await p.addStyleTag({path:override});
  const cdp=await p.context().newCDPSession(p);await cdp.send('DOM.enable');await cdp.send('CSS.enable');
  async function family(tags){
   await p.evaluate(()=>document.fonts.ready);
   const {root}=await cdp.send('DOM.getDocument');
   for(const [sel,want] of Object.entries(tags)){
    const {nodeIds}=await cdp.send('DOM.querySelectorAll',{nodeId:root.nodeId,selector:sel});
    let glyphs=0;
    for(const nodeId of nodeIds){
     const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});
     for(const f of fonts){glyphs+=f.glyphCount;assert.equal(f.familyName,'Chu '+want+' 1477',sel+' dùng sai font')}
    }
    assert(glyphs>0,sel+' chưa có chữ');
   }
  }
  const dims=[[320,568],[390,695],[844,390],[1366,768]];
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();LD.xp=17404;LD.completed=30;ldHQ()});
  await p.waitForSelector('#hallPick78');
  await p.waitForTimeout(350);
  await family({'#panelTitle57':'De','.ldProfile .ldStats>b':'Hem','.ldProfile .ldWallet b':'Hem','#train78 .mod982>b':'Hem','#captain997':'Hem','#practice140':'Hem','#room57 .mate57 b':'Hem','#hqDock78 button b':'Hem'});
  for(const [width,height] of dims){
   await p.setViewportSize({width,height});
   for(let i=0;i<7;i++){
    await p.selectOption('#hallPick78',String(i));
    const box=await p.evaluate(async()=>{
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
     const names=Array.from(document.querySelectorAll('#room57 .wing78:not([hidden]) .mate57 b'));
     return names.map(n=>[n.textContent.trim(),n.clientWidth,n.scrollWidth,n.getBoundingClientRect().width,n.parentElement.getBoundingClientRect().width,getComputedStyle(n).fontFamily]);
    });
    assert(box.length);
    for(const [name,cw,sw,bw,pw,face] of box){
     assert(name&&face.includes('BangDo444')&&sw<=cw+1&&bw<=pw+1,'Nhãn '+name+' bị tràn ở '+width+' × '+height);
    }
   }
  }
  await p.setViewportSize({width:390,height:695});
  await p.evaluate(()=>{
    menu();
    const sample=['banh-mi-rang','bao','sac81','meo','ren81','mai','spit','kim'].map((id,i)=>({...Q78Album.profile(id),count:[1,1,1,5,9999,0,99,10][i]}));
    window.Q78Album={...Q78Album,farmSpecies:()=>sample};
  });
  await p.waitForFunction(()=>!window.Q39Tai?.con);
  await p.tap('#gardenTitle444');
  await p.waitForSelector('.beds444[data-estate=painted1452]');
  await p.evaluate(()=>document.querySelector('.stationB[data-site="23"]').click());
  await p.waitForFunction(()=>document.querySelector('.gardentools [data-ben=do]').textContent==='Chọn dị thể');
  await p.tap('.gardentools [data-ben=do]');
  await p.waitForSelector('#farmSpecies444[open]');
  await family({'.gh444 button':'Hem','.farmHop>strong':'De','.farmHop span':'Hem','#farmSpecies444 header b':'De','#farmSpecies444 button b':'Hem','#farmSpecies444 button small':'Hem','#farmSpecies444 header small':'Hem','#farmSpecies444 p':'Hem','#farmSpecies444 footer span':'Hem'});
  for(const [width,height] of dims){
   await p.setViewportSize({width,height});
   for(const page of [1,2]){
    await p.waitForFunction(page=>document.querySelector('#farmSpecies444 footer span').textContent===page+' / 2',page);
    const cards=await p.evaluate(async()=>{
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
     return Array.from(document.querySelectorAll('#farmSpecies444 .farmChoice444'),card=>{
      const box=card.getBoundingClientRect(),name=card.querySelector('b'),count=card.querySelector('small');
      const center=n=>(n.getBoundingClientRect().top+n.getBoundingClientRect().height/2-box.top)/box.height;
      return [name.textContent,center(name),center(count),name.scrollWidth-name.clientWidth,count.scrollWidth-count.clientWidth,getComputedStyle(name).color];
     });
    });
    assert.equal(cards.length,4);
    for(const [name,ny,cy,overN,overC,color] of cards)assert(Math.abs(ny-.808)<.015&&Math.abs(cy-.915)<.015&&overN<=1&&overC<=1&&color==='rgb(36, 24, 9)',name+' lệch nhãn ở '+width+' × '+height);
    await p.tap('#farmSpecies444 '+(page===1?'[data-next]':'[data-prev]'));
   }
  }
  await p.tap('#farmSpecies444 [data-close]');await p.waitForSelector('#farmSpecies444',{state:'detached'});
  assert.deepEqual(errors,[]);
  console.log('PASS • 7 trang Trụ sở và 2 trang bình ươm, '+dims.length+' kích thước, 17 nhóm chữ');
 }finally{await browser.close();srv.close()}
}
main().catch(e=>{console.error(e);process.exit(1)});

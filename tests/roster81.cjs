// Check native figure bounds, including bows, camera and hands, against actual
// text runs and buttons. Use private guest contexts, never production saves.
'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../choi'),remote=process.env.Q444_URL;
const url=new URL(remote||'https://game.test/index.html');url.searchParams.set('khach','1');
const failures=[];
async function inspect({i,evo,locked}){
 const bad=[],image=$('figure72');
 await image.decode();await document.fonts.ready;
 await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
 const stage=$('stage72').getBoundingClientRect(),pos=image.getBoundingClientRect(),css=getComputedStyle(image);
 if(!image.naturalWidth||!image.naturalHeight||css.objectFit!=='contain'||!pos.width||!pos.height||
    $('actor72').childElementCount!==1||image.parentElement!==$('actor72')||image.hidden||
    !Number(css.opacity)||css.visibility==='hidden')bad.push('native pose');
 if($('set72').dataset.scene788!==String(i)||$('pick'+i).getAttribute('aria-pressed')!=='true'||
    $('form72').getAttribute('aria-pressed')!==String(evo)||$('enterHero').disabled!==locked||
    $('tap59start').disabled!==locked||$('dacolSkin72').hidden!==(locked||i!==5)||
    (!locked&&chosen!==i)||(evo&&$('job72').textContent!==chars[i].evolution))bad.push('selection');
 const contains=(a,b)=>b.left>=a.left-1&&b.top>=a.top-1&&b.right<=a.right+1&&b.bottom<=a.bottom+1;
 const view={left:0,top:0,right:innerWidth,bottom:innerHeight};
 if(!contains(view,stage)||!contains(view,$('dialog').getBoundingClientRect())||
    $('dialog').scrollHeight>$('dialog').clientHeight+2||$('dialog').scrollWidth>$('dialog').clientWidth+2)bad.push('panel overflow');
 const occupied=[];
 for(const b of document.querySelectorAll('.roster72 button:not([hidden])')){
  const r=b.getBoundingClientRect(),other=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
  if(!r.width||!r.height||!contains(view,r)||!b.disabled&&!b.contains(other))bad.push('button '+b.id);
  if($('stage72').contains(b))occupied.push([b.id,r]);
 }
 for(const el of document.querySelectorAll('#job72,.name72,.move72,.stats72,.target75,.mates72 img,.mates72 i')){
  const range=document.createRange();range.selectNodeContents(el);
  const rects=el.textContent?range.getClientRects():[el.getBoundingClientRect()];
  for(const r of rects){
   if(!contains(stage,r))bad.push('outside '+(el.id||el.className));
   for(const [id,c] of occupied)if(id!==el.className&&id!==el.id&&
    ['dacolSkin72','form72','bench75'].includes(id)&&c.right>r.left+1&&c.left<r.right-1&&c.top<r.bottom-1&&c.bottom>r.top+1)
    bad.push('overlap '+id+' '+(el.id||el.className));
   occupied.push([el.id||el.className,r]);
  }
 }
 // Use the occupied pixels, not the transparent edges of the WebP or PNG.
 const scale=Math.min(pos.width/image.naturalWidth,pos.height/image.naturalHeight);
 const w=image.naturalWidth*scale,h=image.naturalHeight*scale;
 const [ox,oy]=css.objectPosition.split(' ').map(v=>parseFloat(v)/100);
 const left=pos.left+(pos.width-w)*ox,top=pos.top+(pos.height-h)*oy;
 if(!Number.isFinite(left+top)||!contains(stage,{left,top,right:left+w,bottom:top+h}))bad.push('clipped source');
 const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);
 const g=c.getContext('2d');g.drawImage(image,0,0,c.width,c.height);
 const pixels=g.getImageData(0,0,c.width,c.height).data;
 for(const [id,r] of occupied){
  const x0=Math.max(0,Math.ceil(r.left-left)),x1=Math.min(c.width,Math.floor(r.right-left));
  const y0=Math.max(0,Math.ceil(r.top-top)),y1=Math.min(c.height,Math.floor(r.bottom-top));
  if(x0>=x1||y0>=y1)continue;
  let count=0;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)if(pixels[4*(y*c.width+x)+3]>90)count++;
  if(count>1)bad.push('figure under '+id+' '+count+'px');
 }
 return {bad:[...new Set(bad)],src:image.currentSrc};
}
async function check(b,touch,sizes){
 const p=await b.newPage({viewport:{width:sizes[0][0],height:sizes[0][1]},ignoreHTTPSErrors:!!remote,
  reducedMotion:touch?'reduce':'no-preference',hasTouch:touch,isMobile:touch,serviceWorkers:'block'});
 p.setDefaultTimeout(remote?60000:10000);
 if(!remote)await p.route('**/*',route=>{
  const u=new URL(route.request().url()),file=path.resolve(root,'.'+decodeURIComponent(u.pathname));
  if(u.origin!==url.origin||!file.startsWith(root+path.sep)||!fs.existsSync(file))return route.abort();
  return route.fulfill({path:file});
 });
 p.on('pageerror',e=>failures.push(e.message));
 const hit=s=>touch?p.tap(s):p.click(s);
 const snap=async id=>{if(process.env.Q444_SHOTS)await p.screenshot({path:path.join(process.env.Q444_SHOTS,'roster-'+id+'.png')})};
 await p.goto(url.href,{timeout:90000});
 for(const locked of [true,false]){
  if(!locked)await p.evaluate(()=>{LD.roster75.joined=[0,1,2,3,4,5];LD.roster75.bench=[1,2]});
  await hit('#story60');
  for(const [width,height] of sizes){
   await p.setViewportSize({width,height});await p.evaluate(()=>document.fonts.ready);
   const unique=new Set(),start=failures.length;
   for(let i=locked?1:0;i<6;i++){
    await hit('#pick'+i);
    for(const evo of [false,true]){
     if(evo)await hit('#form72');
     const {bad,src}=await p.evaluate(inspect,{i,evo,locked});
     const tag=width+'x'+height+'-'+i+(evo?'e':'n')+(locked?'-locked':'');
     if(bad.length){failures.push([tag,...bad]);console.log(tag,bad.join(', '))}
     unique.add(src);
     if(bad.length||!locked&&(i===2||i===5&&evo)||evo&&i===1)await snap(tag);
    }
   }
   assert.equal(unique.size,locked?10:12,'different source images for all forms');
   console.log(width,height,unique.size,'poses, issues',failures.length-start);
  }
  if(locked)await hit('#backSelect');
 }
 await hit('#dacolSkin72');await p.waitForSelector('#skin444[open]');await hit('#skinExit444');
 await hit('#bench75');await p.waitForSelector('#doi75[open]');await hit('#doi75Cancel');
 await hit('#backSelect');await p.waitForSelector('#story60');await p.close();
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,...(remote&&process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});
 try{
  await check(b,false,[[1086,676],[1920,1080],[1366,768]]);
  await check(b,true,[[390,844],[844,390],[320,568],[568,320]]);
  assert.deepEqual(failures,[]);
  console.log('PASS full native roster, evolutions, lock, skin, team and return buttons');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

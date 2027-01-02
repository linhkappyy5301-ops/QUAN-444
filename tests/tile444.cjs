// Kiểm tra trên bản gom. Từng cỡ màn hình dùng hồ sơ khách mới, chỉ ở localhost.
'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'../11'),out=process.env.PREVIEW_DIR;
const sizes=[[390,844],[320,568],[667,375],[844,390],[1280,720]];
const rooms=[[0,1,2],[8],[6,3],[7],[9],[4],[5]];
const scale=[1,167/172,165/172,.977,.988,1,110/172,180/172,164/172,200/172];
const {normal,heights}=require('./tile444-1421.json');
const manifest=require('../11/choi/portraits1421/manifest.json');
// 14.4.1: Lâm Di Khang dùng bộ hình V3 riêng, không còn nằm trong portraits1421.
const khangV3=[
 {key:'khang',id:4,evolved:false,source:'assets/khang-v3/original-stand.webp',source_sha256:'392397876bf4bdd62814e916185bed54837055cd05b4993ab8e4cff2189a7b28',
  icon:'assets/khang-v3/original-icon.webp',sha256:'86625ae23b2ee0adf9094eb99fff6b3cd491ab4cacdb17f25828ceb6a143a471'},
 {key:'khang-evo',id:4,evolved:true,source:'assets/khang-v3/original-evo-stand.webp',source_sha256:'cada98895f20365927143dc8f5b8271c15839f12a4a6b059d6ebe3e1148e2ab0',
  icon:'assets/khang-v3/original-evo-icon.webp',sha256:'84e9e407cbff7ae98259b968e8ae6ee7b7e5c52a62933ed05ccecef193844f19'}];
const iconOf=e=>e.icon||'portraits1421/'+e.key+'.webp';
function model(i,evo=false){
 if(i===4)return khangV3[+evo];
 const key=evo?(i===8?'an':normal[i]+'-evo'):normal[i];
 const entry=manifest.entries.find(e=>e.key===key);
 assert.ok(entry&&entry.id===i&&entry.evolved===evo,'Sai mã hoặc dạng '+key);
 return entry;
}
function verifyArt(){
 assert.equal(manifest.entries.length,20);
 for(const i of normal.keys())for(const evo of [false,true]){
  const e=model(i,evo);
  for(const [file,digest] of [[e.source,e.source_sha256],[iconOf(e),e.sha256]]){
   const bytes=fs.readFileSync(path.join(root,'choi',file));
   assert.equal(createHash('sha256').update(bytes).digest('hex'),digest,'Khác ảnh đã duyệt '+file);
  }
 }
}
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{
 let url=new URL(req.url,'http://localhost').pathname;
 if(url==='/11/')url+='index.html';
 const file=path.resolve(root,'..','.'+url);
 if(!file.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(file,(err,data)=>{
  res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});
  res.end(err?'':data);
 });
});

// Use the approved image as an independent reference. Compare the visible
// rectangle after transparent padding has been removed, even for data: URLs.
async function measure(el,{src,face,rig}){
 // Dũng's evolved standee intentionally uses the current combat rig.
 let ref;
 if(rig){
  ref=document.createElement('canvas');ref.width=340;ref.height=320;
  const ctx=ref.getContext('2d');ctx.translate(158,308);
  if(!Q15Team.draw(ctx,{i:1,evo:true,skin:'original',height:296,still:true,move:'idle'}))
   throw Error('Thiếu mẫu Dũng tiến hóa');
 }else{ref=new Image();ref.src=src}
 await Promise.all([ref.decode?.(),el.decode?.()]);
 const box=el.getBoundingClientRect(),s=getComputedStyle(el);
 if(!el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})||box.width<=0||box.height<=0)
  throw Error('Ảnh bị ẩn '+src);
 function pixels(img){
  const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const c=cv.getContext('2d');c.drawImage(img,0,0);
  const bytes=c.getImageData(0,0,w,h).data;
  const rows=new Uint32Array(h),cols=new Uint32Array(w);
  for(let k=0;k<w*h;k++)if(bytes[4*k+3]>60){rows[Math.floor(k/w)]++;cols[k%w]++}
  const left=cols.findIndex(x=>x>1),top=rows.findIndex(x=>x>1);
  if(left<0||top<0)throw Error('Ảnh trống '+src);
  const width=cols.findLastIndex(x=>x>1)-left+1,height=rows.findLastIndex(x=>x>1)-top+1;
  return {w,h,left,top,width,height,c};
 }
 const a=pixels(el),b=pixels(ref);
 const region=x=>face?[0,0,x.w,x.h]:[x.left,x.top,x.width,x.height];
 if(a.width!==b.width||a.height!==b.height||face&&(a.w!==b.w||a.h!==b.h))
  throw Error('Sai kích thước nội dung '+src+' '+[a.width,a.height]+' / '+[b.width,b.height]);
 const sample=x=>x.c.getImageData(...region(x)).data;
 const actual=sample(a),expected=sample(b);
 // A PNG round trip can change unpremultiplied RGB in translucent pixels.
 for(let j=0;j<actual.length;j+=4){
  if(actual[j+3]!==expected[j+3]||actual[j+3]===255&&
    (actual[j]!==expected[j]||actual[j+1]!==expected[j+1]||actual[j+2]!==expected[j+2]))
   throw Error('Sai điểm ảnh '+src+' tại '+j/4);
 }
 if(face)return;
 if(s.objectFit!=='contain'||s.objectPosition!=='50% 100%')throw Error('Sai cách đặt hình '+src);
 const parent=el.parentElement,k=Math.min(box.width/a.w,box.height/a.h);
 const bottom=box.bottom-(a.h-a.top-a.height)*k;
 return {height:a.height*k,width:a.width*k,bottom,frame:[parent.clientWidth,parent.clientHeight],
  aspect:b.width/b.height,tag:parent.querySelector('b')?.getBoundingClientRect().height||0};
}
const round=n=>Math.round(n*10)/10;
async function check(p){
 const errors=[],results=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto('http://127.0.0.1:'+server.address().port+'/11/?khach=1',{timeout:60000});
 await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.Q30Coach,null,{timeout:60000});
 await p.evaluate(async()=>{
  QCompass991.skip();Q14Story.skipIntro();
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();ldHQ();
  await Promise.all([(window.Q39Tai?.goi?.(),Q15Team.ready),(window.Q39Tai?.goi?.(),Q16Skins.ready),QPortrait1421.prepare(),document.fonts.ready]);
 });
 await p.waitForSelector('#hallPick78');
 if(await p.locator('#chi30 [data-c30=off]').isVisible())await p.locator('#chi30 [data-c30=off]').click();
 assert.deepEqual(await p.evaluate(()=>QRooms1392.pages.map(z=>z.heroes)),rooms);
 const {width,height}=p.viewportSize();
 const compact=width>height?height<=540:height<=690;
 if(width===390){
  const rows=await p.evaluate(async()=>{
   await QTeamMotion1403.ready;
   const cv=document.createElement('canvas');cv.width=cv.height=1160;
   const ctx=cv.getContext('2d',{willReadFrequently:true});
   const readings=[];
   for(const [i,evo,cm] of [[8,false,164],[8,true,172],[9,false,200],[9,true,200]]){
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,1160,1160);
    ctx.setTransform(10,0,0,10,580,1030);
    Q73Rig.draw(ctx,{i,evo,still:true,face:-1,height:75});
    const pixels=ctx.getImageData(0,0,1160,1160).data;
    let top=1160,bottom=-1;
    for(let y=0;y<1160;y++)for(let x=0;x<1160;x++)if(pixels[(y*1160+x)*4+3]>60){
     top=Math.min(top,y);bottom=y;break;
    }
    readings.push({i,evo,cm,height:(bottom-top+1)/10,clock:Q20Clock.height(i,evo),
     unit:QTiLe999.cm(i,evo),ratio:QPortrait1421.scale(i,evo),sole:(bottom+1)/10});
   }
   return readings;
  });
  for(const r of rows){
   assert.equal(r.unit,r.cm);
   assert.ok(Math.abs(75*r.cm/172-r.height)<.4,JSON.stringify(r));
   assert.ok(Math.abs(r.clock-75*r.cm/172)<.001&&Math.abs(r.ratio-r.cm/172)<.001,JSON.stringify(r));
   assert.ok(Math.abs(r.sole-(r.i===9&&r.evo?93:103))<.4,JSON.stringify(r));
  }
  if(out)fs.writeFileSync(path.join(out,'tile444-combat.json'),JSON.stringify(rows,null,2));
 }
 async function face(sel,i,evo=false){
  await p.locator(sel).evaluate(measure,{src:iconOf(model(i,evo)),face:true});
 }
 async function body(sel,area,i,evo=false){
  const {source,key}=model(i,evo),label=area+' · '+key;
  await p.waitForFunction(sel=>{
   const a=document.querySelector(sel);
   return a?.complete&&a.naturalWidth&&a.dataset.tl999===a.getAttribute('src');
  },sel);
  await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  const m=await p.locator(sel).evaluate(measure,{src:source,rig:evo&&i===1});
  const [w,h]=m.frame,ratio=evo&&i===0?175/172:evo&&i===8?1:scale[i];
  const unit=area==='hq' ? .94*(h-m.tag-(compact?2:8)) : area==='team' ? .84*h : Math.min(.94*h,1.25*w);
  // Wide silhouettes must fit intact. The actual figure, not just the
  // CSS rectangle, must reach the intended height or fill the available width.
  const availableWidth=area==='select'&&i===9?1.59*w:.98*w;
  const cap=area==='hq'&&i===9?h-m.tag-1:Infinity;
  const target=Math.min(unit*ratio,availableWidth/m.aspect,cap);
  assert.ok(Math.abs(m.height-target)<=Math.max(2.5,.03*target),
    label+' cao '+round(m.height)+' px, cần '+round(target)+' px, khung '+[w,h]);
  // The parent frame could itself have shrunk. Keep the measured
  // 14.2.1 floor independent of CSS and allow future increases.
  const previous=heights[width+'x'+height][evo?'evolved':area][i]*(i===6?(110/172)/.70:1); // Bé Hồng 1m10 từ 15.0.0 (chủ game)
  // 14.2.2 fixes a variable landscape row. The old row varied with the
  // number of lines of text. Use an independent viewport-based floor here.
  const narrow=area==='team'&&width>height&&height<=540;
  const floor=narrow?Math.min(.65*.95*.84*height*ratio,.34*width/m.aspect):previous;
  assert.ok(m.height>=floor-Math.max(3,.05*floor),
    label+' bị thu nhỏ, '+round(m.height)+' / '+round(floor)+' px');
  if(area==='select'&&(i===8||i===9)){
   const cm=i===9?200:evo?172:164;
   const title=await p.locator('#job72').innerText();
   assert.ok(title.toLowerCase().includes(Math.floor(cm/100)+'m'+String(cm%100).padStart(2,'0')),title);
   if(i===9){
    const layout=await p.evaluate(()=>{
     const rect=s=>document.querySelector('#stage72 '+s).getBoundingClientRect();
     return [rect('#figure72').top-document.querySelector('#stage72').getBoundingClientRect().top,
       rect('.move72').top-rect('#figure72').bottom,rect('#form72').top-rect('.move72').bottom];
    });
    assert.ok(layout.every(v=>v>=-1),'Giấc Mơ chạm khung, chữ hoặc nút '+layout);
   }
  }
  results.push({area,key,height:round(m.height),width:round(m.width),foot:round(m.bottom),target:round(target)});
  return m;
 }
 for(const [page,ids] of rooms.entries()){
  await p.selectOption('#hallPick78',String(page));
  for(const i of ids){
   await p.locator('#talk57-'+i).click();
   await body('#talk57-'+i+' img','hq',i);
  }
 }
 await p.locator('#hqMissions').click();
 for(const [page,ids] of rooms.entries()){
  await p.selectOption('#mapPick72',String(page));
  for(const i of ids){
   const card='#pick'+i;
   await p.locator(card).click();
   assert.equal(await p.locator('#stage72').getAttribute('data-id1392'),String(i));
   await face(card+' img',i);
   const a=await body('#figure72','select',i);
   await p.locator('#form72').click();
   assert.equal(await p.locator('#form72').getAttribute('aria-pressed'),'true');
   await face(card+' img',i,i===8);
   const b=await body('#figure72','select',i,true);
   // Preserve full wings and equipment. Report large changes in apparent
   // size separately so an intact but tiny wide pose isn't silently approved.
   if(b.height<a.height*.85)console.log('Xem lại '+width+'x'+height+' · '+normal[i]+' '+round(a.height)+' → '+round(b.height)+' px');
   assert.ok(Math.abs(a.bottom-b.bottom)<=Math.max(3,.012*a.height),'Lệch chân '+normal[i]);
  }
 }
 await p.selectOption('#mapPick72','0');
 await p.locator('#pick0').click();
 await p.locator('#bench75').click();
 await p.waitForSelector('#doi75[open]');
 const regions=await p.evaluate(()=>Q75.regions.map(z=>z.heroes));
 assert.deepEqual(regions.flat().sort((a,b)=>a-b),[...normal.keys()]);
 for(const [k,heroes] of regions.entries()){
  await p.selectOption('#doi75Region',String(k));
  await p.waitForFunction(n=>document.querySelectorAll('#doi75 [data-hero] canvas[data-face]').length===n,heroes.length);
  for(const i of heroes){
   const btn='#doi75 [data-hero="'+i+'"]';
   await p.locator(btn).click();
   assert.equal(await p.locator('#doi75Figure').getAttribute('data-lead'),String(i));
   await face(btn+' canvas[data-face]',i);
   await body('#doi75Figure','team',i);
  }
 }
 assert.deepEqual(errors,[]);
 return results;
}
(async()=>{
 verifyArt();
 if(out)fs.mkdirSync(out,{recursive:true});
 await new Promise(done=>server.listen(0,'127.0.0.1',done));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  for(const [width,height] of sizes){
   const label=width+'x'+height;
   const p=await browser.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:width<1000,reducedMotion:'reduce'});
   p.setDefaultTimeout(15000);
   try{
    const rows=await check(p);
    if(out)fs.writeFileSync(path.join(out,'tile444-'+label+'.json'),JSON.stringify(rows,null,2));
    console.log(label,rows.length,'hình đứng, 30 lượt đối chiếu chân dung ✓');
   }catch(e){
    console.error('Lỗi ở màn hình '+label);
    if(out)await p.screenshot({path:path.join(out,'tile444-'+label+'-loi.png')}).catch(()=>{});
    throw e;
   }finally{await p.close()}
  }
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});

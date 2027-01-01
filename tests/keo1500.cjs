// Playwright · Hạng kèo ngẫu nhiên trên cả nguồn (--source) và bản gom.
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const base=process.env.Q444_ROOT||path.resolve(__dirname,'..');
const source=process.argv.includes('--source')||process.env.Q444_SOURCE;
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
  const url='http://127.0.0.1:'+srv.address().port+'/11/'+(source?'goc.html':'')+'?khach=1';
  const open=async()=>{
   await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
   await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.Q444LongMachDraft?.ready()&&window.Q30Next);
   await p.evaluate(()=>{
    QCompass991.skip();Q14Story.skipIntro();
    for(const d of document.querySelectorAll('dialog[open]'))d.close();
    menu();
    window.sampleRank=(roll)=>{
     const rnd=Math.random;
     try{Math.random=()=>roll;return Q4H.drawRank()}finally{Math.random=rnd}
    };
    window.branches=n=>{
     Q98Save.local.setItem('qt444-phong-v1',JSON.stringify({v:1,lv:[n],picks:[Array(n).fill(1)]}));
     Q78Phong.reload();
    };
    window.specimen=()=>{
     menu();
     if(!Q82UI.open('hunt'))throw Error('Không vào sổ mẫu');
     document.querySelector('#missions82 [data-do=beast-mom]').click();
     const target=!!document.querySelector('#missions82 [data-do=target]');
     document.querySelector('#missions82').close();
     return target;
    };
   });
  };
  await open();
  // Newcomers, rank ceiling, and S without / with an eligible leader.
  const profile=await p.evaluate(()=>{
   const intro=[];
   for(const [win,xp,roll] of [[0,0,.99],[1,42,.99],[2,84,.99],[3,126,0]]){
    LD.xp=xp;LD.completed=win;intro.push(sampleRank(roll));
   }
   const limits=[];
   for(let r=0;r<=6;r++){
    LD.xp=LD_THRESH[r];LD.completed=10+r;
    limits.push(sampleRank(.999));
   }
   branches(3);
   const chances=Q4H.chance(6);
   LD.completed++;const s=sampleRank(.999);
   ldRoll('F');const early=ldOffers.some(c=>c.longMach444);
   branches(5);LD.completed++;const d=sampleRank(0);
   const target=specimen();ldSave();
   return {intro,limits,chances,s,early,d,target};
  });
  assert.deepEqual(profile.intro,[0,0,1,0]);
  assert.deepEqual(profile.limits,[0,1,2,3,4,5,5]);
  assert.equal(profile.s,6);assert.equal(profile.early,false);
  assert(profile.chances.A>.2&&profile.chances.S>.15);
  assert.equal(profile.d,2);assert.equal(profile.target,false);
  await open();
  assert.equal(await p.evaluate(()=>sampleRank(.999)),profile.d,'Tải lại không đổi hạng');
  const result=await p.evaluate(()=>{
   const ok=Q72Life.contract(0);
   if(!ok)throw Error('Không vào được bảng');
   const check=()=>{
    if(ldOffers.length!==3||ldOffers.some(o=>o.rank!=='D'||o.ri!==2))throw Error('Đổi được hạng');
    if(document.querySelector('#hdRank0,#rankTab0,#allRanks,.hdFilters'))throw Error('Còn lọc hạng');
   };
   const before=[LD.coins,Q72Life.read().slot];
   check();
   for(const f of LD_RANKS){ldBoard(true,f);check()}
   for(let i=0;i<3;i++){$('draw87').click();check()}
   const dossiers=ldOffers.map(c=>[c.title,c.street81,c.condition]);
   for(let i=1;i<=2;i++){
    $('harder68').click();check();
    if(!ldOffers.every((c,j)=>c.risk68===i&&c.title===dossiers[j][0]&&c.street81===dossiers[j][1]&&c.condition===dossiers[j][2]))throw Error('Tăng cược đổi hồ sơ');
   }
   $('draw87').click();check();
   if(!ldOffers.every(c=>c.risk68===2))throw Error('Đổi hồ sơ mất mức mạo hiểm');
   $('boardMore60').click();$('ldReroll').click();check();
   const tier=ldOffers[0].risk68;
   $('boardMore60').click();$('demOrder').click();
   const dem=ldContract?.rank;
   menu();Q60Quick.launch();check();
   for(let i=0;i<8;i++){
    if(!Q30Next.deal()||!Q30Next.hand.every(c=>c.rank==='D'))throw Error('Kèo tiếp đổi hạng');
   }
   return {before,after:[LD.coins,Q72Life.read().slot],tier,dem};
  });
  assert.deepEqual(result.before,result.after);
  assert.equal(result.dem,'D');assert.equal(result.tier,0);
  await p.locator('#stake68 b').waitFor({state:'visible'});
  assert.match(await p.locator('#stake68 b').innerText(),/HẠNG D/i);
  if(process.env.Q444_SCREEN){await p.waitForTimeout(800);await p.screenshot({path:process.env.Q444_SCREEN})}
  const special=await p.evaluate(()=>{
   menu();LD.completed++;const rank=sampleRank(.999),target=specimen();Q60Quick.launch();
   let song=false;
   for(let i=0;i<12;i++){
    ldBoard(true,'F');
    if(!ldOffers.every(o=>o.rank==='S')||ldOffers.filter(c=>c.longMach444).length!==1)throw Error('Mất Long Mạch');
    $('harder68').click();
    if(!ldOffers.some(o=>o.longMach444))throw Error('Tăng cược mất Long Mạch');
    if(!Q30Next.deal()||!Q30Next.hand.every(o=>o.rank==='S'))throw Error('Kèo S sau trận');
   }
   menu();LD.completed++;const next=sampleRank(0);
   // Test the music wrapper with an unlucky draw too, without assuming what title appears.
   for(let i=0;i<250&&!song;i++){
    ldRoll('S');
    if(!ldOffers.every(c=>c.ri===next))throw Error('Nhạc đổi hạng');
    song=ldOffers.some(o=>o.song!=null);
   }
   return {rank,target,next,song};
  });
  assert.deepEqual(special,{rank:6,target:true,next:2,song:true});
  // Play a real shift, settle a defeat, then accept a new rank via the receipt.
  assert(await p.evaluate(()=>{
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   Q30Next.deal();return Q30Next.start();
  }));
  async function play(){
   for(let i=0;i<24&&!await p.evaluate(()=>mode==='play');i++){
    await p.keyboard.press('Enter');await p.waitForTimeout(250);
   }
   await p.waitForFunction(()=>mode==='play'&&ldAccepted);
  }
  await play();
  assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,ldContract.rank]),[1,'D']);
  assert.equal(await p.evaluate(()=>{ldComplete(false);return sampleRank(.6)}),5);
  await p.waitForSelector('#next30',{state:'attached'});
  assert(await p.evaluate(()=>{
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   for(let i=0;i<8;i++){
    $('swap30').click();
    if(!Q30Next.hand.length||Q30Next.hand.some(c=>c.rank!=='A'))return false;
   }
   $('next30').click();return true;
  }));
  await play();
  assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,ldContract.rank]),[2,'A']);
  await open();
  const ferry=await p.evaluate(()=>{
   LD.xp=LD_THRESH[6];LD.completed=37;
   const rank=sampleRank(0),byLead=QRank992.ferryRank(0);
   QRun99.start();
   return [rank,byLead,ldContract?.ri,ldContract?.do99===true];
  });
  assert.deepEqual(ferry,[2,2,2,true]);
  assert.deepEqual(errors,[]);
  console.log('Hạng khóa theo buổi, lưu lại, bốc lại, tăng cược, nhạc, Nhiễu sóng, kèo tiếp, mẫu S và Long Mạch ✓',profile.chances);
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>srv.close());

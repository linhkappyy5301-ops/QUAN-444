// Playwright · Va chạm và lớp vẽ ở cổng khu ươm trên cả nguồn (--source) và bản gom.
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const base=process.env.Q444_ROOT||path.resolve(__dirname,'..');
const source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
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
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>window.QStreet99&&window.QDo99&&window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.QBen444&&window.QHem1479);
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro();
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   menu();
   // A real old save can put the player in either post.
   window.atGate=()=>{
    Q98Save.local.setItem('qt444-chuyendo99',JSON.stringify({stage:7,area:1,x:-476,z:-245,dir:1,started:true,tipsOff:true}));
    if(!QDo99.enter())throw Error('Không vào được phố');
   };
   const frame=QStreet99.frame,hem=QHem1479;
   window.QHem1479={...hem,join(list,...args){window.drawList=list;return hem.join(list,...args)}};
   window.badFrames=[];
   QStreet99.frame=function(cv,g,dt){
    window.street=g;
    if(g.view==='walk'&&g.zone===1){
     const h=g.hero;
     if(Math.abs(h.x+406)<(g.ride?217:130)&&h.z<(g.ride?-104:-146))badFrames.push([h.x,h.z]);
    }
    return frame(cv,g,dt);
   };
   window.paintAt=(clock,level=6,still=false)=>{
    const g=street;
    g.cut=true;g.clock=clock;g.town={...g.town,level};g.traffic={density:1,seed:0};g.reduce=still;
    frame(document.getElementById('doCanvas'),g,1/60);
    return drawList.map(({x,z,kind})=>({x,z,kind}));
   };
   atGate();
  });
  const ready=()=>p.waitForFunction(()=>QDo99.state.view==='walk'&&window.street?.view==='walk'&&Q16Gates.paperReady());
  await ready();
  const sample=await p.evaluate(()=>{
   const hero={...QDo99.position},cases=[];
   // Actual quay traffic, both walking lanes and the fallback scooter pass.
   for(const [time,level] of [[4.35,6],[694/214,6],[44/27,6],[370/23,6],[1562/99,0]]){
    const actors=paintAt(time,level);
    for(let i=1;i<actors.length;i++)if(actors[i].z<actors[i-1].z)throw Error('Sai thứ tự lớp vẽ');
    const gate=actors.findIndex(a=>a.kind==='lab444');
    if(gate<0)throw Error('Cổng không nằm trong danh sách xếp lớp');
    cases.push(actors.filter((a,i)=>{
     const ride=a.kind==='scooter';
     if(!ride&&a.kind!=='walker'||Math.abs(a.x+406)>(ride?170:138))return false;
     if(i<=gate||a.z<(ride?-32:-142))throw Error('Đi xuyên chân cổng '+JSON.stringify(a));
     return true;
    }).map(a=>a.kind));
   }
   const still=JSON.stringify(paintAt(0,6,true));
   if(still!==JSON.stringify(paintAt(8.3,6,true)))throw Error('Còn chuyển động khi đã giảm chuyển động');
   const pets=QPetFollow444;
   const petChecks=[];
   for(const id of ['nu','long-mach-con']){
    window.QPetFollow444={...pets,selected:()=>id,draw(){}};
    Object.assign(street.hero,{x:-406+pets.gap(id),z:-245,dir:1});
    paintAt(4.35);
    petChecks.push(street.pet444?.y);
   }
   window.QPetFollow444=pets;
   Object.assign(street.hero,{x:-476,z:hero.z,dir:1});street.pet444=null;
   return {hero,cases,petChecks};
  });
  assert(sample.hero.z>=-145);
  assert(sample.petChecks.every(y=>y>=-150));
  ['scooter','scooter','walker','walker','scooter'].forEach((kind,i)=>assert(sample.cases[i].includes(kind),JSON.stringify(sample.cases)));
  await p.keyboard.down('w');await p.waitForTimeout(400);await p.keyboard.up('w');
  assert(await p.evaluate(()=>QDo99.position.z>=-145));
  // A rear-edge ground destination on the opposite side must remain reachable.
  await p.evaluate(()=>{
   Object.assign(street.hero,{x:-710,z:-245});
   street.dest={x:-108,z:-230};
  });
  await p.waitForFunction(()=>QDo99.position.x===-108&&!QDo99.position.remaining);
  assert.equal(await p.evaluate(()=>QDo99.position.z),-230);
  await p.evaluate(()=>{Object.assign(street.hero,{x:-470,z:98,dir:1});street.cut=true});
  await p.waitForTimeout(300);
  const touch=await p.evaluate(()=>{
   const cv=document.getElementById('doCanvas');
   for(let y=80;y<480;y+=5)for(let x=20;x<370;x+=5)if(QStreet99.aim(cv,x,y)?.spot?.id==='lab444')return [x+5,y+5];
  });
  assert(touch,'Thiếu điểm chạm cổng');await p.touchscreen.tap(...touch);
  const visit=async()=>{
   await p.waitForSelector('#ben444[open] .beds444');
   const pt=await p.evaluate(()=>QDo99.position);assert.equal(pt.x,-406);assert(pt.z>=-145&&pt.z< -60);
   await p.evaluate(()=>document.getElementById('ben444').close());await ready();
  };
  await visit();
  await p.evaluate(()=>{street.hero.x=1025;street.hero.z=-52});
  await p.keyboard.down('d');await p.waitForFunction(()=>QDo99.state.area===0);await p.keyboard.up('d');
  assert(await p.evaluate(()=>!street.labGate&&street.spots.some(p=>p.id==='rice')));
  // Re-enter via the live map, independently of tapping the canvas.
  const choose=async id=>{
   await p.locator('#doMap').click();await p.locator('#doPaper [data-do="'+id+'"]').click();
  };
  await choose('lab444');await visit();
  await choose('fish444');await p.waitForSelector('#ben444[open]');
  await p.evaluate(()=>document.getElementById('ben444').close());await ready();
  // Active passenger route. Use a fixture, never spend the player's wallet.
  await p.evaluate(()=>{
   QDo99.close(false);
   const city=QPho143;
   window.QPho143={...city,status:()=>{
    const s=city.status();s.services[1][0]={id:city.services[1][0].id,lv:1};return s;
   }};
   LD.bike99={v:1,id:'quai.motor.01',receipt:'vehicle:buy:'+QBike99.id,paid:QBike99.price(),form:'quai'};
   const life=Q72Life.read();
   LD.ship99={v:1,ride:0,via:false,leg:1,stopped:false,orders:[],zone:1,turn:life.week*16+life.slot,rice:0,cost:0,minutes:0,jam:false,road:'',event:''};
   atGate();
  });
  await ready();
  await p.keyboard.down('w');await p.waitForTimeout(300);await p.keyboard.up('w');
  assert(await p.evaluate(()=>QDo99.riding&&QDo99.position.z>=-103));
  assert(await p.evaluate(()=>street.outlets.some(o=>o.area===1&&o.lot===0&&Math.abs(o.x+406)>200)));
  assert.deepEqual(await p.evaluate(()=>badFrames),[]);
  assert.deepEqual(errors,[]);
  console.log('Cổng Bến Hàm Cá · người, xe, thú, lớp vẽ, đường vòng, chạm cổng, bản đồ và lối qua phố ✓',sample);
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>srv.close());

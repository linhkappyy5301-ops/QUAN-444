// Đấu bài ↔ săn quái, rèn đồ, Vườn ươm. Dùng hồ sơ thử của Playwright.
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
 p.setDefaultTimeout(16000);
 const origin='http://127.0.0.1:'+srv.address().port;
 const url=origin+'/11/'+(source?'goc.html':'')+'?khach=1&trial=testvi';
 const cardPath=origin+'/11/tieu-ban-chien/index.html?trial=testvi';
 const goto=async u=>p.goto(u,{waitUntil:'domcontentloaded',timeout:50000});
 const waitIsland=async()=>{
  await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.Q30Coach&&window.QBen444&&window.QFarm1445);
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro();
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   menu()
  })
 };
 const open=async()=>{await goto(url);await waitIsland()};
 const cards=async()=>{
  await p.evaluate(()=>document.getElementById('tbcTitle444').click());
  await p.waitForURL(/tieu-ban-chien/);
  await p.waitForSelector('.homeMoney444')
 };
 const island=async()=>{await p.click('[data-tbc-return]');await p.waitForURL(/\/11\/index.html/);await waitIsland()};
 const shot=async name=>{if(process.env.Q444_QA)await p.screenshot({path:path.join(process.env.Q444_QA,name+'.png')})};
 try{
  await open();
  for(const [width,height] of [[390,695],[950,620],[360,740]]){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>{menu();ldHQ()});
   await p.waitForSelector('#room57');
   await p.waitForTimeout(180);
   assert.equal(await p.locator('#lensHQ15,#dialog [aria-label="Ống kính của Dũng"]').count(),0);
   assert.equal(await p.evaluate(()=>typeof Q15Film.open),'function');
   if(width===390)await shot('hq');
  }
  console.log('PASS Trụ sở sau khi đổi kích thước và mở lại');
  await p.evaluate(()=>{
   menu();LD.coins=570;LD.crystals=2;
   Q98Save.local.setItem('qt444-album-v1',JSON.stringify({'com-suon-quy':1}));
   if(!ldSave())throw Error('Lưu hồ sơ thử')
  });
  await cards();
  assert.equal(await p.evaluate(()=>TBCUI.kho.doc().xu),570);
  await shot('cards');
  const win=await p.evaluate(()=>{
   const k=TBCUI.kho;
   const s=k.doc(),b=TBC.BAN[0],own=s.bo.duy;
   const S=TBC.taoTran(own,TBC.BO[b.bo],12);S.xong=0;
   k.sua(x=>x.dangChoi={S,ma:'qa-paid',ban:b.id,la:own.la});
   return [s.xu,s.tieu['com-suon-quy'],s.skin]
  });
  assert.deepEqual(win.slice(0,2),[570,1]);
  await p.reload({waitUntil:'domcontentloaded'});await p.click('[data-tiep]');
  await p.waitForSelector('.resultLayout1463');
  assert.match(await p.locator('.resultResources1463').innerText(),/300k/i);
  await shot('victory');
  await p.click('#ve');
  assert.deepEqual(await p.evaluate(()=>{
   const k=TBCUI.kho;
   const again=k.ketQua('qa-paid','ca-phe',0);
   const lose=k.ketQua('qa2','tru-so',1),draw=k.ketQua('qa3','cho-mu','hoa');
   const d=k.doc();return [again.lap,lose.ok,draw.ok,d.xu,d.tieu['com-suon-quy'],d.thang,d.thua,d.hoaTran];
  }),[true,true,true,600,2,1,1,1]);
  await island();
  const result=await p.evaluate(()=>{
   const val=LD.coins,avail=Q78Album.available('com-suon-quy'),ok=ldForge(0);
   return [val,avail,ok,LD.coins,LD.crystals,LD.tbc1500.cards.thang,LD.specimenSpent,LD.tbc1500.samples]
  });
  assert.deepEqual(result,[600,2,true,0,0,1,{}, {'com-suon-quy':1}]);
  console.log('PASS 5,7m + 300k → rèn 6m và 2 TB, thua/hòa/nhận lại không phát tiền');
  await cards();
  assert.deepEqual(await p.evaluate(()=>{
   const k=TBCUI.kho;
   const a=k.mua('no','lung','rang'),b=k.cheTao('craft-no','com-suon-quy');return [k.doc().xu,a.ok,b.ok]
  }),[0,false,false]);
  await island();
  await p.evaluate(()=>{
   LD.coins=450;if(!ldSave())throw Error('không lưu được');
  });
  await cards();
  await p.click('[data-di=sap]');await p.click('[data-thumon=gach]');
  assert.match(await p.locator('#muado').innerText(),/2,4m/i);
  await shot('shop');await p.click('#muado');
  assert.equal(await p.evaluate(()=>TBCUI.kho.doc().xu),210);
  await p.click('[data-di=chu]');await p.click('[data-di=rua]');
  await shot('craft');await p.click('[data-mon=com-suon-quy]');await shot('recipe');await p.click('#rua');
  await p.waitForSelector('#bao.tot');
  await p.click('.hop [data-dong]');await p.click('[data-di=chu]');
  assert.deepEqual(await p.evaluate(()=>{const d=TBCUI.kho.doc();return [d.xu,d.tieu['com-suon-quy'],d.co['com-suon-quy']]}),[120,0,1]);
  await island();
  assert.deepEqual(await p.evaluate(()=>{
   const id='com-suon-quy',w={specimenSpent:{...LD.specimenSpent}};
   return [LD.coins,LD.specimenSpent[id],Q78Album.available(id),Q78Album.farmDebit(w,id,1),JSON.parse(Q98Save.local.getItem('qt444-album-v1'))[id],LD.tbc1500.cards.xu??null,LD.tbc1500.cards.tieu??null]
  }),[120,2,0,false,1,null,null]);
  console.log('PASS dùng tiền đảo mua bàn và rửa thẻ, trừ mẫu ở vườn, giữ sổ quét');
  await cards();
  assert.equal(await p.evaluate(()=>TBCUI.kho.ketQua('tiger','tru-so',0).ok),true);
  await island();
  assert.deepEqual(await p.evaluate(()=>{
   const id='ho-kim-giay',w={specimenSpent:{...LD.specimenSpent}};
   const locked=QVuon444.farmSpecies().some(m=>m.id===id);
   Q4DEM.book.scans|=1;Q98Save.local.setItem('qt444-nhieusong-v1',JSON.stringify(Q4DEM.book));
   const count=QVuon444.farmSpecies().find(m=>m.id===id)?.count;
   const state={v:1,garden:QVuon444.recover(null)};
   const ok=QVuon444.action(state,QBen444.snapshot().nextTransaction,'incubate-ranch',21,0,w,id)&&QReview444.commitPatch({...w,ben444:state});
   return [locked,count,ok,Q78Album.available(id)]
  }),[false,1,true,0]);
  await cards();
  assert.equal(await p.evaluate(()=>TBCUI.kho.doc().tieu['ho-kim-giay']),0);
  await p.evaluate(()=>{
   const prefix='mvs-trial-testvi/q98/',legacy=TBC.khoMoi();
   Object.assign(legacy,{xu:173,tieu:{'ho-kim-giay':2},thang:18,rev:7,gd:{'thuong:old':{ok:true,loai:'thuong',xu:60}}});
   localStorage.setItem(prefix+TBC.KHOA,JSON.stringify(legacy));
   const d=JSON.parse(localStorage.getItem(prefix+QVi1500.main));delete d.tbc1500;d.coins=120;d.specimenSpent={};
   localStorage.setItem(prefix+QVi1500.main,JSON.stringify(d))
  });
  for(let i=0;i<2;i++){
   await open();
   assert.deepEqual(await p.evaluate(()=>[LD.coins,LD.tbc1500?.cards?.thang,Q78Album.available('ho-kim-giay'),ldSave()]),[293,18,2,true]);
   await cards();
   assert.deepEqual(await p.evaluate(()=>{
    const k=TBCUI.kho,d=k.doc();return [d.xu,d.thang,k.ketQua('old','ca-phe',0).lap,d.rev,d.tieu['ho-kim-giay']]
   }),[293,18,true,7,2])
  }
  console.log('PASS ví cũ 120 + 173 đúng 293 sau hai vòng, giữ thẻ, biên lai và mẫu');
  const testWrite=await p.evaluate(()=>{
   const k=TBCUI.kho,prefix='mvs-trial-testvi/q98/',key=prefix+QVi1500.main,base=localStorage.getItem(key),set=Storage.prototype.setItem;
   Storage.prototype.setItem=()=>{throw Error('Full')};
   const fail=k.ketQua('retry','tru-so',0);
   Storage.prototype.setItem=set;
   const untouched=k.doc().xu===293&&base===localStorage.getItem(key);
   const ok=k.ketQua('retry','tru-so',0),again=k.ketQua('retry','tru-so',0);
   let blocked=false;try{k.sua(s=>s.xu++)}catch{blocked=true}
   const live=JSON.parse(localStorage.getItem(key));live.coins=200;
   localStorage.setItem(key,JSON.stringify(live));
   const stale=k.mua('stale','lung','rang');
   const untouched2=localStorage.getItem(key)===JSON.stringify(live);
   localStorage.setItem(prefix+'qt444-tk77-v1',JSON.stringify({cur:'new'}));
   const other=k.ketQua('new','cho-mu',0);
   return [fail.ok,untouched,ok.ok,again.lap,blocked,k.doc().xu,stale.ok,untouched2,other.ok,localStorage.getItem(key)===JSON.stringify(live)]
  });
  assert.deepEqual(testWrite,[false,true,true,true,true,338,false,true,false,true]);
  await goto(cardPath+'&fresh=1');
  assert.equal(await p.evaluate(()=>TBCUI.kho.doc().xu),0);
  assert.ok(await p.evaluate(()=>TBCUI.kho.ketQua('fresh','ca-phe',0).ok));
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('mvs-trial-testvi/q98/'+QVi1500.main)).coins),200);
  // Dấu nộp ảnh và khoáng đã nhặt. Bản thường/hiếm cùng loài chỉ tính một.
  await p.evaluate(()=>{
   const pre='mvs-trial-supply/q98/',id='ma-ao-mua';
   const receipts={'photo444/ma-ao-mua/base':{event:'photo.evidence',subject:id,proof:'film'},
    'photo444/ma-ao-mua/rare':{event:'photo.evidence',subject:id,proof:'film2',rare:true},
    'photo444/map-loc/rare':{event:'photo.evidence',subject:'map-loc',proof:'',rare:true}};
   localStorage.setItem(pre+'qt444-tk77-v1',JSON.stringify({cur:'khach'}));
   localStorage.setItem(pre+QVi1500.main,JSON.stringify({coins:120,crystals:1,review444:{v:1,mine:{rev:4,ore:[3,2,3,0]},photo:{v:1,receipts}}}));
  });
  const stock=()=>p.evaluate(()=>{const d=TBCUI.kho.doc();return [d.xu,d.tb,d.giay,d.hoa]});
  await goto(cardPath.replace('testvi','supply'));
  assert.deepEqual(await stock(),[120,1,5,5]);
  await p.click('[data-di=rua]');await p.click('#supplies1500');await shot('supplies');
  await p.click('.hop [data-dong]');assert.deepEqual(await stock(),[120,1,5,5]);
  await p.click('#supplies1500');await p.click('#pay1500');
  assert.deepEqual(await stock(),[100,0,7,6]);
  await p.reload({waitUntil:'domcontentloaded'});
  assert.deepEqual(await stock(),[100,0,7,6]);
  assert.equal(await p.evaluate(()=>TBCUI.kho.vatLieu('empty').ok),false);
  console.log('PASS thưởng ảnh theo loài và khoáng theo mạch, đổi 1 TB và 200k, tải lại không phát trùng');
  assert.deepEqual(errors,[]);
  console.log('PASS chống ghi đè khi hết chỗ, đổi hồ sơ/tab, thử lại, bản tạm tách biệt');
 }catch(e){console.log('URL',p.url(),errors,await p.evaluate(()=>document.body.innerText.slice(0,300)).catch(()=>''));await shot('fail');throw e}
 finally{await browser.close();srv.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});

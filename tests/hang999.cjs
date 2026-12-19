// node tests/hang999.cjs · Hạng 9.9.9: hệ số tài nguyên F ×1 → S ×4, không nhân khi đổi chác, màn thăng hạng.
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').join(__dirname,'../index.html')).href;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url+'?khach=1',{waitUntil:'load'});await p.waitForTimeout(1200);
  assert.deepEqual(await p.evaluate(()=>[0,1,2,3,4,5,6].map(r=>QHang999.mul(r))),[1,1.5,2,2.5,3,3.5,4]);
  // Hạng F: không cộng thêm.
  assert.equal(await p.evaluate(()=>{const c=LD.coins;LD.coins+=40;ldSave();return LD.coins-c}),40);
  // Lên hạng S: màn ăn mừng hiện, ghi đặc quyền.
  await p.evaluate(()=>{LD.xp=LD_THRESH[6];ldSave()});
  await p.waitForFunction(()=>document.getElementById('hang999').open,null,{timeout:4000});
  assert.match(await p.locator('#hang999').innerText(),/THĂNG HẠNG F → S[\s\S]*Tài nguyên ×4/);
  await p.click('#hang999 .h9ok');
  // Hạng S: kiếm được ×4.
  assert.deepEqual(await p.evaluate(()=>{const c=LD.coins,k=LD.crystals,r=LD.research;LD.coins+=10;LD.crystals+=2;LD.research+=1;ldSave();return [LD.coins-c,LD.crystals-k,LD.research-r]}),[40,8,4]);
  // Đổi chác (một thứ giảm) thì không nhân.
  assert.equal(await p.evaluate(()=>{const c=LD.coins;LD.coins+=30;LD.crystals-=1;ldSave();return LD.coins-c}),30);
  // XP không nhân.
  assert.equal(await p.evaluate(()=>{const x=LD.xp;LD.xp+=10;ldSave();return LD.xp-x}),10);
  assert.deepEqual(errors,[]);
  console.log('hang999 ok');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

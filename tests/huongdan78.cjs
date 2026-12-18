// Playwright: "Hướng dẫn người mới" on the public /choi/ build.
// First-time training, optional compass tour, skip is remembered, returning players are
// never forced, CÁCH CHƠI tabs, roadmap ticks from real game state (scan, evolution, support by input,
// Xưởng Sắt, luyện chiêu, Bàn bài), in-game help still opens the key sheet, per-account storage,
// and the menu corner never covers a menu button.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const base=new URL(process.argv[2]||pathToFileURL(path.resolve(__dirname,'../choi/index.html')));
const at=extra=>{const u=new URL(base.href);u.searchParams.set('khach','1');for(const [k,v] of Object.entries(extra||{}))u.searchParams.set(k,v);return u.href};
async function test(b,width,height){
 const touch=width<900;
 const ctx=await b.newContext({viewport:{width,height},hasTouch:touch,isMobile:touch});
 const p=await ctx.newPage();
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(8000);
 const press=s=>touch?p.locator(s).tap():p.locator(s).click();
 try{
  // Automation URL without ?huongdan: no cards, the roadmap corner is there and covers nothing.
  await p.goto(at(),{timeout:90000});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1300);
  const corner=await p.evaluate(()=>{
   const pill=document.getElementById('hd78pill'),r=pill.getBoundingClientRect();
   const hit=[...document.querySelectorAll('#titleScreen button')].filter(b=>b!==pill&&b.offsetParent).filter(b=>{
    const q=b.getBoundingClientRect();return !(q.right<=r.left||q.left>=r.right||q.bottom<=r.top||q.top>=r.bottom)}).map(b=>b.id);
   return {quick:document.getElementById('hd78quick').open,hidden:pill.hidden,text:pill.textContent,hit,inside:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight}
  });
  assert.equal(corner.quick,false,'no cards under automation');
  assert.equal(corner.hidden,false);assert.match(corner.text,/Tập chiến đấu.*Không mất lượt/);assert(await p.locator('#start.tourMenu795').count());
  assert.deepEqual(corner.hit,[],'corner overlaps '+corner.hit);assert(corner.inside,'corner on screen');
  // First visit goes straight into practice. Reading the island guide costs no turns.
  await p.goto(at({huongdan:'1'}),{timeout:90000});await p.waitForTimeout(1600);
  assert.equal(await p.evaluate(()=>document.getElementById('hd78quick').open),false);
  await press('#hd78pill');await p.waitForSelector('#training80[data-step=move]');
  await press('#skipTraining80');await p.waitForSelector('.help788');
  assert.equal(await p.locator('.scene794,#tour788').count(),0);
  await press('.help788');await p.waitForSelector('#tour788');assert.match(await p.locator('#text788').innerText(),/4 manh mối/);
  const before=await p.evaluate(()=>Q72Life.read().slot);
  const total=await p.locator('.bar788 i').count();assert.equal(total,16);
  for(let i=1;i<=total;i++){
   if(i!==1)await press('[data-tour=next]');
   assert.equal(await p.locator('.filled788').count(),i);
   await p.waitForTimeout(200);const fits=await p.evaluate(()=>{
    const rect=s=>document.querySelector(s).getBoundingClientRect();
    const a=rect('.aim788'),r=rect('.note788'),act=rect('.actions788');
    return (a.right<=r.left||r.right<=a.left||a.bottom<=r.top||r.bottom<=a.top)&&
     r.left>=0&&r.top>=0&&act.bottom<=innerHeight&&act.right<=innerWidth;
   });if(!fits)await p.screenshot({path:'check/failtour.png'});assert(fits,'tour '+i+' fits');
  }
  await press('[data-tour=back]');assert.equal(await p.locator('.filled788').count(),total-1);
  await press('[data-tour=skip]');
  assert.equal(await p.evaluate(()=>Q72Life.read().slot),before);
  await p.goto(at(),{timeout:90000});await p.waitForTimeout(750);
  assert.match(await p.locator('#hd78pill').textContent(),/LỘ TRÌNH 0\/7/);
  await press('#start');await press('.skip794');await p.waitForSelector('.help788');
  assert.equal(await p.locator('#tour788,#training80').count(),0);
  await press('.help788');await p.keyboard.press('ArrowRight');assert.equal(await p.locator('.filled788').count(),2);
  await p.keyboard.press('Escape');assert.equal(await p.locator('#tour788').count(),0);
  await press('.help788');await press('[data-tour=next]');await press('[data-tour=next]');await press('[data-tour=go]');await press('[data-life=hunt]');await p.waitForSelector('.first788');
  assert.equal(await p.locator('.first788').count(),1);
  assert.deepEqual(await p.evaluate(()=>[Q72Life.read().slot,ldOffers[+document.querySelector('.first788').id.slice(7)].rank]),[before,'F']);
  await p.goto(at(),{timeout:90000});
  await press('#how');await press('#hd78tab-loop');await press('#hd78cards');
  assert.match(await p.locator('#hd78quick h2').textContent(),/QUẬN 444 LÀ GÌ/);
  await press('#hd78next');
  assert.match(await p.locator('#hd78quick .keys78').textContent(),touch?/ĐÁNH \(giữ\)/:/J \(giữ\)/);
  await press('#hd78skip');
  assert.deepEqual(await p.evaluate(()=>[document.getElementById('hd78quick').open,JSON.parse(localStorage.getItem('qt444-huongdan-v1')).seen]),[false,1]);
  await p.reload({timeout:90000});await p.waitForTimeout(1600);
  assert.equal(await p.evaluate(()=>document.getElementById('hd78quick').open),false,'skip remembered');
  // CÁCH CHƠI: four tabs, twelve tips, full key sheet still reachable.
  await press('#how');
  assert.equal(await p.evaluate(()=>document.getElementById('hd78guide').open),true);
  assert.deepEqual(await p.locator('#hd78guide .tabs78 button').allTextContents(),['Điều khiển','Vòng chơi','Mẹo','Lộ trình']);
  await press('#hd78tab-tips');assert.equal(await p.locator('#hd78guide .tips78 li').count(),12);
  await press('#hd78tab-road');assert.equal(await p.locator('#hd78guide .road78 li').count(),7);
  assert.equal(await p.locator('#hd78guide .road78 .next78').count(),1);
  await press('#hd78tab-keys');await press('#hd78full');
  assert.deepEqual(await p.evaluate(()=>[document.getElementById('hd78guide').open,document.getElementById('guide59').open]),[false,true]);
  await p.evaluate(()=>document.getElementById('guide59').close());
  if(!touch){
   // Real play: scan a specimen, evolve, call Linh with the key. Pause help stays the key sheet.
   const play=await p.evaluate(()=>{
    menu();chosen=0;ldContract={...ldMake('F'),risk68:0,boss:false,zone:0,evt:'none',mod:'thuong'};
    ldAccepted=false;ldDeploy();$('doi75Confirm').click();document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
    specimens.push({x:player.x,y:player.y,z:0,name:'MẪU THỬ',type:'test',desc:'',got:false});scanCD=0;scan();
    charge=100;combatHits=4;over=0;overload();
    LD.roster75.joined.push(2);LD.roster75.bench=[2];
    return [mode,archive.length>0,over>0]
   });
   assert.deepEqual(play,['play',true,true]);
   const sup=await p.evaluate(()=>supports());
   await p.keyboard.press(String(1));
   await p.waitForTimeout(900);
   const st=await p.evaluate(()=>Q78HuongDan.state.done);
   assert.equal(st.scan,1,'scan ticked');assert.equal(st.evo,1,'evolution ticked');
   assert.deepEqual(sup,[2]);assert.equal(st.sup,1,'support by key ticked');
   await p.evaluate(()=>{pause();how(true)});
   assert.deepEqual(await p.evaluate(()=>[document.getElementById('guide59').open,document.getElementById('hd78guide').open]),[true,false]);
   await p.evaluate(()=>{document.getElementById('guide59').close();ldComplete(false);menu()});
  }
  // Roadmap reads LD / phòng state.
  const count=await p.evaluate(()=>{LD.completed=1;LD.upgrades[0]=1;LD.duels=1;LD.crystals=20;ldSave();Q78Phong.train?.(0);
   Q78HuongDan.mark('scan');Q78HuongDan.mark('evo');Q78HuongDan.mark('sup');return Q78HuongDan.status()});
  assert.equal(count.done[0]&&count.done[3]&&count.done[6],true);
  // Returning player: progress, no seen flag yet -> no cards even with ?huongdan.
  await p.evaluate(()=>{localStorage.removeItem('qt444-huongdan-v1');LD.completed=5;ldSave()});
  await p.goto(at({huongdan:'1'}),{timeout:90000});await p.waitForTimeout(1600);
  assert.deepEqual(await p.evaluate(()=>[document.getElementById('hd78quick').open,Q78HuongDan.state.seen]),[false,1]);
  // Per account: taikhoan77 swaps qt444-* keys.
  assert.deepEqual(await p.evaluate(()=>{
   const lesson=()=>JSON.parse(localStorage.getItem('qt444-living-v1'))?.training80??null;
   Q77Acc.login('huongdan78@test.vn','HD Test');const other=localStorage.getItem('qt444-huongdan-v1'),training=lesson();
   Q77Acc.login('khach','Khách');return [other,training,lesson(),JSON.parse(localStorage.getItem('qt444-huongdan-v1')).seen]
  }),[null,null,'skipped',1]);
  assert.deepEqual(errors,[]);
  console.log('PASS',width,height,'map tour, recommended contract, skip memory, CÁCH CHƠI tabs, roadmap from game state, accounts');
 }finally{await ctx.close()}
}
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{for(const size of [[960,540],[390,844],[844,390]])await test(b,...size)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

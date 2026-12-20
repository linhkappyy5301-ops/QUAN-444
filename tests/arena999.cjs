// node tests/arena999.cjs · Đấu trường 9.9.9: chọn đội, ghép trận, hạ 3 đối thủ, thua và về menu.
// Cần Playwright và Chromium (biến CHROMIUM_PATH nếu cần).
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const url=require('node:url').pathToFileURL(require('node:path').join(__dirname,'../index.html')).href;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--allow-file-access-from-files']});
 try{
  const p=await b.newPage({viewport:{width:1280,height:720}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url+'?khach=1',{waitUntil:'load'});await p.waitForTimeout(1500);
  assert.equal(await p.locator('#arena998Open').count(),0,'đấu trường cũ phải bị gỡ');
  await p.click('#arena999Open');
  // Hồ sơ mới chỉ có Lê Duy: 5 người còn lại bị khóa, đội chỉ có 1 người.
  assert.equal(await p.locator('.a9hero.locked').count(),5);
  assert.deepEqual(await p.evaluate(()=>QArena999.state.team),[0]);
  await p.click('#arena999 [data-act=close]');
  await p.evaluate(()=>{LD.roster75.joined.push(3,4,5);ldSave()});
  await p.click('#arena999Open');
  for(const id of [3,4,5]){await p.click('[data-hero="'+id+'"]')}
  assert.deepEqual(await p.evaluate(()=>QArena999.state.team),[3,4,5]);
  await p.click('[data-act=find]');await p.waitForSelector('[data-act=go]:not([disabled])');
  assert.equal(await p.locator('[data-act=reroll]').count(),0,'không có nút đổi đối thủ');
  const vs=await p.locator('#arena999').innerText();
  assert.doesNotMatch(vs,/máu|sát thương|công /i,'không lộ chỉ số');
  assert.equal(await p.evaluate(()=>QArena999.state.foeRank),await p.evaluate(()=>ldRank()));
  const drawn=await p.evaluate(()=>QArena999.state.foes.join());
  // Quay lại đổi đội rồi tìm lại: đối thủ phải giữ nguyên.
  await p.click('.a9match [data-act=pick]');await p.click('[data-act=find]');
  assert.equal(await p.evaluate(()=>QArena999.state.foes.join()),drawn);
  await p.waitForSelector('[data-act=go]:not([disabled])');
  await p.click('[data-act=go]');await p.waitForFunction(()=>mode==='play'&&boss?.ar,null,{timeout:8000});
  const start=await p.evaluate(()=>({active,sup:supports(),plan:Q4.plan.length,enemies:enemies.length+Q4.spawns.length,foe:boss.hero,crystals:crystals.length}));
  console.log('start',start);
  const power=await p.evaluate(()=>{const b=boss,pw=QArena999.state.pw,base=b.max/(QHard991.enabled?80:1),c=chars[active];return {base,want:Math.round(2*c.hp*party[active].atk/c.atk),force:q4Challenge().force*ldDifficulty(),pw,hpR:party[active].maxhp/c.hp}});
  console.log('power',power);
  assert.ok(Math.abs(power.base-power.want)<=2);assert.ok(Math.abs(power.force-2*power.hpR)<1e-9);
  assert.equal(start.active,3);assert.deepEqual(start.sup,[4,5]);assert.equal(start.plan,1);assert.equal(start.enemies,0);assert.equal(start.crystals,0);
  for(let k=1;k<=3;k++){
   // Giáp ×80 của chế độ Huyền Thoại có thể bọc đối thủ mới ở cú đánh đầu.
   for(let n=0;n<6&&await p.evaluate(()=>QArena999.state.down.length)<k;n++){
    await p.evaluate(()=>{if(boss&&!boss.dead){boss.hp=1;hitBoss(9)}});await p.waitForTimeout(150);
   }
   assert.equal(await p.evaluate(()=>QArena999.state.down.length),k);
  }
  await p.waitForFunction(()=>mode==='end'&&document.getElementById('arena999').open,null,{timeout:5000});
  assert.match(await p.locator('#arena999 h2').innerText(),/CHIẾN THẮNG/);
  await p.click('[data-act=again]');await p.waitForSelector('[data-act=go]:not([disabled])');
  await p.click('[data-act=go]');await p.waitForFunction(()=>mode==='play'&&boss?.ar,null,{timeout:8000});
  await p.evaluate(()=>{party[active].hp=0;finish(false)});
  await p.waitForFunction(()=>mode==='end'&&document.getElementById('arena999').open,null,{timeout:8000});
  assert.match(await p.locator('#arena999 h2').innerText(),/THẤT BẠI/);
  await p.click('[data-act=menu]');await p.waitForFunction(()=>mode==='menu');
  const after=await p.evaluate(()=>({contract:!!ldContract,active,unlocked:Q75.unlocked(active),arena:QArena999.active}));
  console.log('after',after);
  assert.deepEqual(after,{contract:false,active:0,unlocked:true,arena:false});
  assert.deepEqual(errors,[]);
  console.log('arena999 ok');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

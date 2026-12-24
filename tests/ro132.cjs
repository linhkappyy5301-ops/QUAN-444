// node tests/ro132.cjs · 13.2: hình tải dần không sót tấm nào, tên quái không đè nhau, tiếng nhảy mới thay tiếng bíp, công tắc nhớ được.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,decodeURIComponent(q.url.split('?')[0])),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(q.url.split('?')[0])]||'application/octet-stream'});r.end(e?'':d)}));
(async()=>{
 await new Promise(d=>srv.listen(0,d));const goc='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio','--autoplay-policy=no-user-gesture-required']});
 try{
  const c=await b.newContext({viewport:{width:1000,height:600}}),p=await c.newPage(),loi=[],thieu=[];p.on('pageerror',e=>loi.push(e.message));p.on('response',r=>r.status()===404&&/\.(png|webp|svg)/.test(r.url())&&thieu.push(r.url()));
  await p.goto(goc+'/11/index.html');await p.waitForFunction(()=>globalThis.Q39Tieng&&globalThis.Q30Coach,null,{timeout:60000});
  assert.ok(await p.evaluate(()=>Q39Tai.n.hoan)>100,'hình khởi động được xếp hàng');
  await p.waitForFunction(()=>Q39Tai.con===0,null,{timeout:90000});
  assert.equal(await p.evaluate(async()=>{await Q15Team.ready;return Q15Team.available({i:0})}),true,'hình đội đủ');
  assert.equal(await p.evaluate(()=>String(CanvasRenderingContext2D.prototype.drawImage).includes('native code')),true,'hết hàng chờ thì trả hàm gốc');
  // Ải bốc ngẫu nhiên, có ải ít quái: bốc lại tối đa bốn lần cho tới khi có hai con cùng lúc.
  for(let lan=0;lan<4;lan++){
  await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const c={...ldMake('A',0),evt:'none',boss:false,theme:0};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c)});
  await p.waitForFunction(()=>mode==='play'&&Q4?.R&&player,null,{timeout:30000});
  await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<120&&enemies.filter(e=>!e.dead).length<2;i++){player.x=(Q4.R.x0+Q4.R.x1)/2;player.y=(Q4.R.y0+Q4.R.y1)/2;party[active].hp=party[active].maxhp;await w(150)}mode='pause'});
  if(await p.evaluate(()=>enemies.filter(e=>!e.dead).length>1))break;
  }
  const cho=await p.evaluate(()=>{const E=enemies.filter(e=>!e.dead);E.forEach((e,i)=>{e.x=player.x+40+i*8;e.y=player.y+i*5});const cu=E.map(e=>[e.x,e.y,e.hp]);draw(9);return {cho:Q39Ro.cho.map(q=>[...q]),n:E.length,giu:JSON.stringify(cu)===JSON.stringify(E.map(e=>[e.x,e.y,e.hp]))}});
  assert.ok(cho.n>=2,'có ít nhất hai quái');assert.ok(cho.giu,'chỉ dời chỗ vẽ');
  for(let i=0;i<cho.cho.length;i++)for(let j=0;j<i;j++){const [a,d]=[cho.cho[i],cho.cho[j]];assert.ok(Math.abs(a[0]-d[0])>=60||Math.abs(a[1]-d[1])>=20,'tên và thanh máu không đè nhau')}
  // Người chơi không mờ đi lúc miễn đòn.
  assert.equal(await p.evaluate(()=>{const f=actor57,ra=[];actor57=function(...a){if(a[8])ra.push(a[7]);return f.apply(this,a)};player.inv=9;for(let i=0;i<8;i++)draw(9+i*.05);actor57=f;player.inv=0;return ra.length>0&&ra.every(x=>x===1)}),true,'Duy luôn rõ');
  // Nhảy: tiếng mới kêu thì không còn tiếng bíp 280 Hz.
  const am=await p.evaluate(async()=>{ac||=new AudioContext();await ac.resume();mute=false;mode='play';player.jumps=0;player.ground=true;player.vz=0;const O=ac.createOscillator.bind(ac),B=ac.createBufferSource.bind(ac);let o=0,s=0;ac.createOscillator=()=>{o++;return O()};ac.createBufferSource=()=>{s++;return B()};const m=Q4Music?._M?.ctx;if(m&&m!==ac){const M=m.createBufferSource.bind(m);m.createBufferSource=()=>{s++;return M()}}jump();mode='pause';delete ac.createOscillator;delete ac.createBufferSource;if(m)delete m.createBufferSource;return [o,s,player.jumps]});
  assert.deepEqual(am,[0,1,1],'một tiếng nhảy mới, không có tiếng bíp');
  await p.evaluate(()=>document.getElementById('toggle-zzfx').click());await p.reload();await p.waitForFunction(()=>globalThis.Q39Tieng,null,{timeout:60000});
  assert.equal(await p.evaluate(()=>Q39Tieng.bat),false,'công tắc nhớ qua lần mở sau');
  assert.deepEqual(loi,[]);assert.deepEqual(thieu,[]);console.log('13.2 ✓');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

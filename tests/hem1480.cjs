// Hẻm là vũ khí, tay cầm, lời đồn trong phố (14.8). node tests/hem1480.cjs [--source]
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(err?'':data)});
});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||process.env.CHROMIUM,args:['--no-sandbox','--mute-audio']});
 const errors=[];
 try{
  const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:1}),p=await c.newPage();
  p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));
  const ready=()=>p.waitForFunction(()=>window.QHem1480&&window.QTay1480&&window.QPho143&&window.Q14Story&&window.QCompass991);
  const clean=()=>p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});
  await p.goto(`http://127.0.0.1:${srv.address().port}/${entry}?khach=1`,{waitUntil:'domcontentloaded'});await ready();await clean();
  await p.evaluate(()=>{LD.completed=5;Q75.recruitLinh?.();Q75.main=chosen=0;ldContract={...ldMake('D',0),evt:'none',theme:0};ldAccepted=false;ldDeploy()});
  await p.waitForTimeout(900);await p.evaluate(()=>[...document.querySelectorAll('dialog[open] button')].find(b=>/Vào trận/i.test(b.innerText))?.click());
  await p.waitForFunction(()=>mode==='play');await p.waitForTimeout(600);
  const r=await p.evaluate(()=>{
   window.requestAnimationFrame=()=>0;const H=QHem1480,out={},wallet=[LD.coins,LD.xp,LD.crystals].join();
   const run=s=>{for(let i=0;i<s*60;i++){party[active].hp=party[active].maxhp;if(mode==='play')update(1/60)}};
   // Bày đồ: luôn đứng được chỗ trống, không che cổng, không nằm trên vật phẩm.
   out.rooms=0;out.bad=0;
   for(let n=0;n<Q4.plan.length*6;n++){q4Enter(n%Q4.plan.length);if(H.things.length)out.rooms++;
    for(const o of H.things)if(!clearAt(o.x,o.y,20)||dist(o,EXIT)<100||[...crystals,...specimens].some(c=>dist(c,o)<40))out.bad++}
   q4Enter(0);{const m=freeNear((Q4.R.x0+Q4.R.x1)/2,(Q4.R.y0+Q4.R.y1)/2);player.x=m.x;player.y=m.y}
   const clear=()=>{const far=q4Enemy('crawler',START.x,START.y,9);far.lwSpawn=1e6;enemies=[far];if(mode!=='play')mode='play';Q4.spawns.length=0;Q4.waves.length=0;projectiles=[];H.things.length=0;H.pools.length=0;if(boss)boss.dead=true};
   const put=(kind,dx,dy)=>{const R=Math.hypot(dx,dy);let q=null;for(let k=0;k<24&&!q;k++){const a=Math.atan2(dy,dx)+k*Math.PI/12,x=player.x+R*Math.cos(a),y=player.y+R*Math.sin(a);if(clearAt(x,y,18)&&visible(player,{x,y}))q={x,y}}q??=freeNear(player.x+dx,player.y+dy);const o={kind,...q,id:H.things.length,state:'yen',t:0,seen:0,vx:0,vy:0,spin:0,phase:0};H.things.push(o);return o};
   const foe=(x,y,k=0)=>{const q=freeNear(x,y),e=q4Enemy('crawler',q.x,q.y,k);e.lwSpawn=0;e.hp=e.max=1e5;enemies.push(e);return e};
   clear();let o=put('nuoc',40,0);atkCD=0;player.attack=0;run(.05);attack();run(.5);out.melee=o.state;
   clear();o=put('nuoc',34,0);{const d=dist(o,player)||1;player.dx=(o.x-player.x)/d;player.dy=(o.y-player.y)/d}dashCD=0;party[active].energy=100;dash();run(.4);out.dash=o.state;
   // Nhạc gom quái, nước + điện giật cả đám, rồi ga. Không con nào chết tức thì.
   clear();const song=put('loa',70,0);put('nuoc',80,24);put('dien',110,0);const list=[0,1,2,3].map(i=>foe(song.x+110*Math.cos(i*1.6),song.y+110*Math.sin(i*1.6),i));
   H.trigger('loa');run(1.4);out.near=list.filter(e=>dist(e,song)<95).length;H.trigger('nuoc');run(.5);H.trigger('dien');run(.05);
   out.stun=list.filter(e=>e.stun>.6).length;out.hp=Math.min(...list.map(e=>e.hp/e.max));out.tips=H.tips;
   const before=party[active].hp;o=put('ga',0,0);o.x=player.x+20;o.y=player.y;H.trigger('ga','day');for(let i=0;i<50;i++)update(1/60);out.gas=o.state;
   run(4);out.free=list.every(e=>!(e.stun>.3));
   // Cần lái quyết định mục tiêu; buông cần thì con gần nhất.
   clear();const v=visible;visible=()=>true;const back=q4Enemy('crawler',player.x-50,player.y,0),fore=q4Enemy('crawler',player.x+75,player.y,1);enemies.push(back,fore);
   joy.x=joy.y=0;const a=targets(player,154)[0]===back;joy.x=IX;joy.y=-IY;const d=targets(player,154)[0]===fore;joy.x=joy.y=0;visible=v;out.aim=a&&d;
   clear();const s=supports()[0];supportCD[s]=.15;support(s);const held=QTay1480.waiting===s;run(.3);out.buffer=held&&supportCD[s]>1&&QTay1480.waiting===null;
   out.wallet=wallet===[LD.coins,LD.xp,LD.crystals].join();return out});
  assert.ok(r.rooms>0,'không ải nào có đồ');assert.equal(r.bad,0,'đồ nằm sai chỗ');
  assert.equal(r.melee,'do','đánh gần');assert.equal(r.dash,'do','lướt qua');
  assert.ok(r.near>=3,'nhạc không gom được quái '+r.near);assert.ok(r.stun>=2,'điện không lan theo nước');assert.ok(r.hp<.9&&r.hp>.4,'sát thương lạ '+r.hp);
  assert.ok(['loa','nuocdien','karaoke'].every(t=>r.tips.includes(t)),'thiếu mẹo '+r.tips);
  assert.equal(r.gas,'het');assert.ok(r.free,'quái bị giữ mãi');assert.ok(r.aim,'nhắm theo cần');assert.ok(r.buffer,'đệm hỗ trợ');assert.ok(r.wallet,'ví bị đổi');
  await p.evaluate(()=>ldComplete(false));await p.waitForTimeout(900);
  assert.match(await p.locator('.scoreHint444.hem1480').innerText(),/chuyện hẻm/i);
  await p.reload({waitUntil:'domcontentloaded'});await ready();await clean();
  assert.equal(await p.evaluate(()=>QHem1480.feat.told),false);
  await p.evaluate(()=>QDo99.enter(true));await p.waitForFunction(()=>QHem1480.feat.told,null,{timeout:45000});
  assert.deepEqual(errors,[]);console.log('PASS hem1480');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

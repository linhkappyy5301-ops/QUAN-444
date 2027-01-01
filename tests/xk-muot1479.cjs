// 14.7.9: nhịp khung đều, rung có trần và tắt hẳn, một mức rung cho mọi nguồn, màn bị che không vẽ, phố khắc sẵn theo lát.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,u.endsWith('/')?u+'index.html':u);fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{
 await new Promise(d=>srv.listen(0,d));const url='http://localhost:'+srv.address().port+'/11/'+(process.env.Q444_SOURCE?'goc.html':'')+'?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']}),loi=[];
 try{
  const c=await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true}),p=await c.newPage();p.setDefaultTimeout(45000);p.on('pageerror',e=>loi.push(e.message));
  // Ghi lại: canvas nào đang vẽ, và lúc nào có đọc điểm ảnh.
  await p.addInitScript(()=>{const P=CanvasRenderingContext2D.prototype,V=window.__v={on:false,c:{},doc:[]};
   for(const k of ['drawImage','fillRect','stroke','clearRect']){const f=P[k];P[k]=function(){if(V.on&&this.canvas.isConnected){const i=this.canvas.id||this.canvas.className||'?';V.c[i]=(V.c[i]||0)+1}return f.apply(this,arguments)}}
   const g=P.getImageData;P.getImageData=function(x,y,w,h){if(w*h>1e5)V.doc.push([document.getElementById('do99')?.dataset.view||'ngoài',w*h]);return g.apply(this,arguments)}});
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.QPho143&&window.Q14Story&&window.QCompass991,null,{timeout:60000});
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()});

  // Mức rung: điện thoại mặc định Nhẹ, có trong Cài đặt, nhớ theo máy, Giảm chuyển động là tắt hẳn.
  assert.deepEqual(await p.evaluate(()=>[Q38Rung.muc,Q38Rung.he,document.getElementById('rung1479').querySelector('select').value]),[1,.6,'1']);
  assert.deepEqual(await p.evaluate(()=>{const s=document.querySelector('#rung1479 select'),o=[];for(const v of ['0','2','1']){s.value=v;s.onchange();o.push(Q38Rung.he,localStorage.getItem('q444-rung-v1'))}document.body.classList.add('ui57-still');o.push(Q38Rung.he);document.body.classList.remove('ui57-still');return o}),[0,'0',1,'2',.6,'1',0]);
  for(const [w,h] of [[320,568],[390,700],[844,390]]){await p.setViewportSize({width:w,height:h});
   const r=await p.evaluate(()=>{const s=document.getElementById('settings57');s.showModal();s.querySelector('[data-pref142=battle]').click();const e=document.querySelector('#rung1479 select').getBoundingClientRect(),a=s.getBoundingClientRect(),o=[e.width>40,e.height>=40,e.right<=a.right,s.scrollWidth<=s.clientWidth+1];s.close();return o});
   assert.deepEqual(r,[true,true,true,true],'nút rung ở '+w+'×'+h)}
  await p.setViewportSize({width:390,height:700});
  // Cảnh truyện: biên độ không lớn theo máy quay, và về 0.
  assert.deepEqual(await p.evaluate(()=>{const c=document.createElement('canvas');c.width=960;c.height=540;const g=c.getContext('2d'),f=k=>+Q38Rung.day(g,k,5).toFixed(2),o=[f(1),f(3),f(0)];g.scale(4,4);o.push(f(1));return o}),[3,3,0,.75]);

  // Vào phố: mặt đường khắc xong trong màn chờ, không dồn vào khung đầu; đảo và màn đầu không vẽ bên dưới.
  await p.evaluate(()=>{LD.completed=12;Q72Life.open(true)});await p.waitForTimeout(900);
  const ve=async()=>{await p.evaluate(()=>{__v.c={};__v.on=true});await p.waitForTimeout(700);return p.evaluate(()=>{__v.on=false;return Object.keys(__v.c)})};
  assert.ok(!(await ve()).includes('rain58'),'mưa màn đầu còn vẽ dưới đảo');
  await p.evaluate(()=>{__v.doc=[];document.querySelector('[data-life=exit]').click();QDo99.enter(true)});await p.waitForSelector('#doStick',{state:'visible'});await p.waitForTimeout(600);
  const doc=await p.evaluate(()=>__v.doc);assert.ok(doc.filter(v=>v[0]==='loading').length>=8,'mặt đường phải khắc trong màn chờ: '+doc);assert.ok(doc.every(v=>v[1]<3e5),'đọc điểm ảnh một cú quá lớn: '+doc);
  assert.deepEqual(await ve(),['doCanvas'],'có màn bị che vẫn vẽ dưới phố');
  await p.evaluate(()=>QDo99.close(false));assert.equal(await p.evaluate(()=>!!document.getElementById('doCanvas')),false);

  // Trận đánh, đồng hồ giả có mốc giờ làm tròn 1 ms như Safari.
  await p.evaluate(async()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();const c={...ldMake('C',0),evt:'none',boss:true,theme:0};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c);for(let i=0;i<100&&mode!=='play';i++){document.querySelector('#firstHunt1458 .fh1458Go')?.click();await new Promise(r=>setTimeout(r,200))}});
  assert.equal(await p.evaluate(()=>mode),'play');
  const r=await p.evaluate(async()=>{
   const o1=window.requestAnimationFrame,o2=performance.now;let q=[],now=Math.ceil(performance.now())+50;window.requestAnimationFrame=f=>{q.push(f);return q.length};performance.now=()=>now;await new Promise(r=>setTimeout(r,200));
   const J=Q4J.state,cx=document.getElementById('game').getContext('2d'),tr=cx.translate,up=update;let buoc=0,bat=false,rec=0;const out={nhip:{}};
   update=function(){buoc++;return up.apply(this,arguments)};
   cx.translate=function(x,y){if(bat){bat=false;if(Math.abs(x)<9&&Math.abs(y)<9)rec=Math.hypot(x,y)}return tr.apply(this,arguments)};
   const khung=dt=>{now+=dt;const a=q;q=[];buoc=0;rec=0;bat=true;for(const f of a)f(now);return [buoc,rec]};
   const song=()=>{party[active].hp=party[active].maxhp;player.inv=9};
   for(const [hz,ms] of [[30,[34,33,33]],[60,[17,17,16]],[120,[9,8,8]]]){const d=[];for(let i=0;i<48;i++){song();d.push(khung(ms[i%3])[0])}const s=d.slice(6);out.nhip[hz]=hz===120?s.slice(1).every((n,i)=>n+s[i]===1):[...new Set(s)].join()}
   const rung=(muc)=>{Q38Rung.chon(muc);J.reduce=false;let max=0,sau=0,cuoi=0;for(let i=0;i<90;i++){song();if(i%6===0){J.kick=1;shake=Math.max(shake,.4)}max=Math.max(max,khung(i%3?17:16)[1])}for(let i=0;i<60;i++){song();const v=khung(i%3?17:16)[1];if(i>30)sau=Math.max(sau,v)}return [max,sau]};
   out.rung=[0,1,2].map(rung);Q38Rung.chon(1);
   cx.translate=tr;update=up;window.requestAnimationFrame=o1;performance.now=o2;for(const f of q)o1(f);return out});
  assert.deepEqual(r.nhip,{30:'2',60:'1',120:true},'khung hình lệch nhịp mô phỏng');
  // Chạm bỏ qua cảnh trùm ra mắt: máy quay lùi về êm, không nhảy trong một khung.
  const lui=await p.evaluate(async()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();const k=Q4.plan.findIndex(x=>x.boss);Q4.idx=k<0?Q4.idx:k;if(k>=0)q4Enter(k);else boss={...enemies[0],hp:400,max:400,awake:false};
   const cho=()=>new Promise(r=>requestAnimationFrame(r));for(let i=0;i<400&&!Q30Scene.active;i++){party[active].hp=party[active].maxhp;await cho()}if(!Q30Scene.active)return null;for(let i=0;i<300&&QClose99.scale<1.7;i++)await cho();
   const o1=window.requestAnimationFrame,o2=performance.now;let q=[],now=performance.now();window.requestAnimationFrame=f=>{q.push(f);return q.length};performance.now=()=>now;await new Promise(r=>setTimeout(r,200));
   const z=[];for(let i=0;i<40;i++){if(i===3){dispatchEvent(new KeyboardEvent('keydown',{key:'l',bubbles:true}))}now+=1000/60;const a=q;q=[];for(const f of a)f(now);z.push(QClose99.scale)}
   window.requestAnimationFrame=o1;performance.now=o2;for(const f of q)o1(f);return {tu:z[2],den:z.at(-1),buoc:Math.max(...z.slice(1).map((v,i)=>Math.abs(v-z[i]))),dong:!Q30Scene.active}});
  assert.ok(lui&&lui.dong&&lui.tu-lui.den>.4,'phải có cảnh trùm ra mắt rồi lùi về: '+JSON.stringify(lui));assert.ok(lui.buoc<(lui.tu-lui.den)*.2,'máy quay giật khi bỏ qua: '+JSON.stringify(lui));
  const [tat,nhe,vua]=r.rung;assert.deepEqual(tat,[0,0],'mức Tắt vẫn rung');assert.ok(nhe[0]>.2&&nhe[0]<=1.15,'mức Nhẹ: '+nhe);assert.ok(vua[0]>nhe[0]&&vua[0]<=1.91,'mức Vừa: '+vua);assert.equal(nhe[1]+vua[1],0,'hết đánh mà hình còn rung');
  assert.deepEqual(loi,[]);console.log('PASS xk-muot1479',JSON.stringify({...r,lui}));
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{
 const f=path.resolve(root,'.'+new URL(q.url,'http://localhost').pathname);
 if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)});
});
// Guest profile only. Keep the real training, button state, skill timers,
// player movement, attack handlers and world updates. Freeze wall time.
function freeze(){
 const raf=window.requestAnimationFrame.bind(window);
 window.requestAnimationFrame=f=>f.name==='loop'?0:raf(f);
 let seed=444;
 Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
function setup(){
 const suite=window.LenProbe={};
 window.QCompass991?.skip();window.Q14Story?.skipIntro();
 for(let i=0;i<10;i++){
   if(!Q75.unlocked(i))LD.roster75.joined.push(i);
   Q82.state.second[i]=true
 }
 chosen=0;mode='select';U4.grid=false;
 document.getElementById('titleScreen').classList.add('hidden');
 Q59Tap.start();mute=true;
 let t=0;
 Object.defineProperty(performance,'now',{configurable:true,value:()=>t});
 const wait=n=>{for(let i=0;i<n;i++){t+=1000/60;update(1/60)}};
 const key=k=>{for(const type of ['keydown','keyup'])canvas.dispatchEvent(new KeyboardEvent(type,{key:k,code:'Key'+k.toUpperCase(),bubbles:true,cancelable:true}))};
 const pointer=(b,what)=>b.dispatchEvent(new PointerEvent(what,{pointerId:61,bubbles:true,button:0,pointerType:'touch',isPrimary:true,cancelable:true}));
 const button=document.querySelector('#q4skill0'),q=Q444Next.state;
 const select=i=>{if(active!==i)Q59Tap.swap(i);Q59Tap.regroup();wait(4)};
 suite.test=(i,via='key')=>{
  select(i);
  const name=party[active].name,spec=Q444Next.skillSpec(0).name;
  key('u');wait(1);let cd=q.cool[0],k=0;
  if(!cd)return [i,name,spec,'no start'];
  while(q.cool[0]>.084&&k++<500)wait(1);
  updateHUD();Q59Verbs.refresh();
  const early=Math.round(q.cool[0]*1000),disabled=button.disabled;
  if(via==='key')key('u');else if(!disabled){pointer(button,'pointerdown');pointer(button,'pointerup')}
  const pending=Q13Feel.pending||QEpicFight.pending||'';
  wait(9);
  const next=q.cool[0]>.01;
  select(i);
  key('j');wait(1);k=0;
  while(atkCD===0&&k++<13)wait(1);
  while(atkCD>.085&&k++<120)wait(1);
  const ja=Math.round(atkCD*1000);
  key('j');wait(15);
  const jab=atkCD>0||!!Q444LivingWorld.state.pending;
  select(i);
  key('k');wait(7);const left=Math.round(player.dash*1000);key('u');wait(11);
  const evade=q.cool[0]>.01;
  return [i,active,name,spec,via,early,disabled,pending,next,ja,jab,left,evade]
 };
 suite.choose=select;
 suite.denials=()=>{
   const out={};
   for(const kind of ['early','swap','cancel','stall','empty','target','pause','switch','fresh','blur']){
     select(2);
     updateHUD();Q59Verbs.refresh();
     q.cool[0]=kind==='early'?.15:.08;
     if(kind==='empty')party[active].energy=0;
     if(kind==='cancel'){pointer(button,'pointerdown');pointer(button,'pointercancel')}
     else key('u');
     const pending=Q13Feel.pending;
     if(kind==='blur')window.dispatchEvent(new Event('blur'));
     if(kind==='swap')select(3);
     if(kind==='stall')t+=180;
     if(kind==='target')key('i');
     if(kind==='pause'){mode='pause';wait(1);mode='play'}
     if(kind==='switch')Q59Tap.regroup();
     if(kind==='blur')mode='play';
     const start=button.dataset.lenh140;
     wait(13);
     out[kind]=[pending,start,q.cool[0]>.04,Q13Feel.pending,button.dataset.lenh140,mode,active];
   }
   return out;
 };
 return [mode,active,Q59Tap.active]
}
async function main(){
 await new Promise(d=>srv.listen(0,'127.0.0.1',d));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(freeze);
  await p.goto('http://127.0.0.1:'+srv.address().port+'/index.html?khach');
  await p.waitForFunction(()=>window.Q140Lenh&&window.Q27Skip&&document.readyState==='complete');
  assert.deepEqual(await p.evaluate(setup),['play',0,true]);
  for(let id=0;id<10;id++){
   for(const via of ['key','touch']){
    const row=await p.evaluate(([id,via])=>LenProbe.test(id,via),[id,via]);
    const [hero,selected,name,spec,method,early,disabled,pending,cast,jTime,jab,dodgeLeft,exit]=row;
    const detail=JSON.stringify(row);
    assert.deepEqual([hero,selected,method,disabled,pending,cast,jab,exit],
     [id,id,via,false,'u',true,true,true],detail);
    assert.ok([early,jTime,dodgeLeft].every(ms=>ms>0&&ms<=100),detail);
   }
  }
  const results=await p.evaluate(()=>LenProbe.denials());
  for(const [kind,[pending,signal,cast,rest,end]] of Object.entries(results)){
   assert.equal(rest,'',kind);
   assert.equal(cast,kind==='fresh',kind);
   if(kind==='fresh')assert.deepEqual([pending,signal,end],['u','queued','cast']);
   if(kind==='early'||kind==='empty')assert.equal(signal,'denied',kind);
  }
  assert.deepEqual(errors,[]);
  console.log('10 đội trưởng · 20 lượt U · nối đánh và lướt · 9 tình huống từ chối hoặc hủy lệnh');
 }finally{await b.close()}
}
module.exports={setup,freeze};
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>srv.close());

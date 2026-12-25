// node tests/nhe138.cjs · 13.8: đang chơi thì luật của bảng nghỉ, hình không đổi, mở bảng là bật lại; thanh máu nhúc nhích không bắt tính lại cả trang.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=decodeURIComponent(q.url.split('?')[0]);fs.readFile(path.join(root,f),(e,d)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{
 await new Promise(d=>srv.listen(0,d));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const c=await b.newContext({viewport:{width:393,height:720},deviceScaleFactor:3,hasTouch:true,isMobile:true}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const open=async()=>{await p.goto('http://localhost:'+srv.address().port+'/11/index.html?khach');await p.waitForFunction(()=>globalThis.Q32Xep&&globalThis.Q30Coach,null,{timeout:60000});await p.waitForTimeout(1200)};
  const anh=()=>[...document.querySelectorAll('body *')].filter(e=>e.getClientRects().length).map(e=>{const c=getComputedStyle(e),q=e.getBoundingClientRect(),t=x=>{const c=getComputedStyle(e,x);return c.content==='none'?'':[c.content,c.display,c.color,c.width].join()};return [e.tagName+'#'+e.id,c.display,c.visibility,c.opacity,c.color,c.backgroundColor,c.backgroundImage,c.font,c.padding,c.margin,c.border,c.boxShadow,c.transform,c.clipPath,c.zIndex,q.x,q.y,q.width,q.height,t('::before'),t('::after')].join('|')});
  for(const [w,hh] of [[393,720],[844,390]]){
   await p.setViewportSize({width:w,height:hh});await open();
   await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());const c={...ldMake('A',0),evt:'none',boss:false};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c)});
   for(let i=0;i<40&&!await p.evaluate(()=>mode==='play');i++){await p.keyboard.press('Enter');await p.waitForTimeout(250)}
   await p.waitForFunction(()=>Q38Nghi.dang,null,{timeout:20000});
   const r=await p.evaluate(f=>{const st=document.createElement('style');st.textContent='*,*::before,*::after{animation:none!important;transition:none!important}';document.head.append(st);const g=eval(f);const a=g();Q38Nghi.mo();const b=g();st.remove();return [Q38Nghi.so,a.length,a.filter((x,i)=>x!==b[i]).slice(0,3),b.filter((x,i)=>x!==a[i]).slice(0,3)]},'('+anh+')');
   assert.ok(r[0]>300&&r[1]>40,r.slice(0,2).join());assert.deepEqual(r[2],[],'cho luật nghỉ mà hình đổi: '+JSON.stringify(r.slice(2)));
   await p.waitForFunction(()=>Q38Nghi.dang,null,{timeout:20000});
   // một ô chữ không bị ghi qua ghi lại trong cùng một lượt
   const ghi=await p.evaluate(async()=>{let n=0;const o=new MutationObserver(l=>n+=l.length);o.observe(document.getElementById('zone'),{childList:true,characterData:true,subtree:true});await new Promise(r=>setTimeout(r,1500));return n});
   assert.ok(ghi<=1,'tên khu bị ghi lại '+ghi+' lần');
   await p.evaluate(()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();player.inv=9;document.getElementById('overlay').classList.remove('hidden')});
   assert.equal(await p.evaluate(()=>Q38Nghi.dang),false,'mở bảng thì luật phải bật lại ngay');
   await p.evaluate(()=>document.getElementById('overlay').classList.add('hidden'));await p.waitForFunction(()=>Q38Nghi.dang,null,{timeout:20000});
   await p.evaluate(()=>{const d=document.getElementById('skin444');d.showModal()});assert.equal(await p.evaluate(()=>Q38Nghi.dang),false);
  }
  assert.deepEqual(errors,[]);console.log('nhe138: đạt');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});

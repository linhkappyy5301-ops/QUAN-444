// CHROMIUM_PATH=/tmp/chromium node tests/trangphuc1502.cjs [--source]
// Phòng thử riêng, dùng mã dựng nhân vật thật. Q444_ROOT cho phép chạy đối chứng với bản cũ.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(process.env.Q444_ROOT||path.join(__dirname,'..'));
const source=process.argv.includes('--source')||process.env.Q444_SOURCE;
const mime={html:'text/html',js:'text/javascript',css:'text/css',mjs:'text/javascript',json:'application/json',png:'image/png',webp:'image/webp',svg:'image/svg+xml',woff2:'font/woff2',mp3:'audio/mpeg',jpg:'image/jpeg'};
const server=http.createServer((req,res)=>{
 const raw=new URL(req.url,'http://localhost').pathname;
 const file=path.resolve(root,'.'+decodeURIComponent(raw)+(raw.endsWith('/')?'index.html':''));
 if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
 fs.readFile(file,(err,data)=>{
  res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file).slice(1)]||'application/octet-stream','Cache-Control':'max-age=600'});
  res.end(data);
 });
});
const jacket='khong-ngay-tro-ve';
const suits=[jacket,'rap-deo-vai','dieu-ca-nguoc-gio','thien-dieu-xuan-ve','tiet-thanh-minh','bach-kim','original','original','original','original'];
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const p=await browser.newPage({viewport:{width:390,height:700},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  const errors=[];p.setDefaultTimeout(30000);
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&!/favicon/.test(r.url()))errors.push(r.status()+' '+r.url())});
  const url='http://127.0.0.1:'+server.address().port+'/11/'+(source?'goc.html':'')+'?khach=1';
  await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>window.QBen444&&window.QFarm1445&&window.Q16Skins&&window.Q75&&window.Q25Awards&&window.QDo99);
  await p.evaluate(async ids=>{
   QCompass991.skip();Q14Story.skipIntro(true);
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   menu();
   LD.roster75.joined=chars.map((_,i)=>i);LD.completed=100;
   Q25Awards.grant('rush');
   for(const id of ids.slice(3,6))LD.missions82.tailor85[id]=Q82.outfit(id).need;
   ldSave();
   await Promise.all([(window.Q39Tai?.goi?.(),Q16Skins.ready),(window.Q39Tai?.goi?.(),Q15Team.ready),(window.Q39Tai?.goi?.(),Q16Cast.ready),(window.Q39Tai?.goi?.(),Q27Art.ready)]);
   // Lưu dấu vết ở ranh giới vẽ thật. Không thay sprite, vị trí, đồng hồ hay kết quả vẽ.
   const rig=Q73Rig.draw,skins=Q16Skins;
   let pass=null;
   window.Q16Skins={...skins,draw(c,o){
    const painted=skins.draw.apply(this,arguments);
    if(pass&&painted&&c.canvas.classList.contains('beds444'))pass.worn=o.skin??skins.current(o.i);
    return painted;
   }};
   Q73Rig.draw=function(c,o){
    const a=window.traceFarm;
    if(!a||pass||!c.canvas.classList.contains('beds444'))return rig.apply(this,arguments);
    // Người chơi có tọa độ mặt đất. Anh Dũng đến thăm là diễn viên riêng, kể cả khi đội chọn Dũng.
    const actor=o.actor20,player=Number.isFinite(actor?.x)&&Number.isFinite(actor?.z);
    const row={hero:o.i,skin:o.skin,evo:o.evo,move:o.move,cycle:o.cycle,face:o.face,x:actor?.x,z:actor?.z};
    const watch=player&&o.move==='idle'&&!a.ink;
    const sample=()=>{
     const m=c.getTransform(),w=Math.ceil(Math.abs(m.a)*o.height);
     return c.getImageData(Math.round(m.e-w/2),Math.round(m.f-w),w,w).data;
    };
    const before=watch?sample():null;
    pass=row;
    try{
     const ok=rig.apply(this,arguments);
     if(ok){
      if(watch){
       const after=sample();let changed=0,red=0,green=0;
       for(let n=0;n<after.length;n+=4){
        const r=after[n],g=after[n+1],b=after[n+2];
        if(Math.abs(before[n]-r)+Math.abs(before[n+1]-g)+Math.abs(before[n+2]-b)<16)continue;
        changed++;
        if(r>110&&r>1.6*g&&r>1.6*b)red++;
        if(g>110&&g>b*1.6&&g>r*1.05)green++;
       }
       if(changed>50)a.ink={changed,red,green};
      }
      (player?a.player:a.visitor).push(row);
     }
     return ok;
    }finally{pass=null}
   };
  },suits);
  const equip=async(i,id)=>{
   const got=await p.evaluate(([i,id])=>{
    LD.roster75.main=chosen=i;
    const fn=['set','setDung','setLinh',null,null,'setDacol'][i];
    if(fn)Q444Skins[fn](id);else if(i<6)Q444Skins.setGuest(i,id);
    ldSave();
    return [Q75.main,Q16Skins.current(i)];
   },[i,id]);
   assert.deepEqual(got,[i,id],'mặc trước khi vào vườn');
  };
  const profile=()=>p.evaluate(()=>[Q75.main,chars.map((_,i)=>Q16Skins.current(i)),LD.coins,LD.crystals,Q72Life.read().slot,JSON.stringify(QBen444.snapshot())]);
  const visit=async(i,id,street=false,motion=false)=>{
   const from=street?'phố':'menu',label=from+' · '+i+' · '+id;
   const old=await profile();
   await p.evaluate(()=>window.traceFarm={player:[],visitor:[]});
   if(street){
    // The actual city atlas still supports returning to the street. The
    // activity-lab shortcut from the title/island now bypasses it entirely.
    assert.equal(await p.evaluate(()=>{Q98Save.local.setItem('qt444-chuyendo99',JSON.stringify({stage:7,area:1,x:-870,z:24,dir:1,started:true}));return QDo99.enter(false)}),true,'vào phố');
    await p.waitForFunction(()=>QDo99.active&&QDo99.state.view==='walk');
    await p.tap('#doMap');await p.tap('#doPaper [data-do="lab444"]');
   }
   else await p.tap('#gardenTitle444');
   await p.waitForSelector('#ben444[open] .beds444');
   await p.waitForFunction(i=>traceFarm.ink&&traceFarm.player.length>=3&&(i===1||traceFarm.visitor.length>0),i,{timeout:15000});
   if(street)assert.equal(await p.evaluate(()=>QDo99.state.view),'lab');
   assert.equal(await p.evaluate(()=>traceFarm.player[0].skin),id,label+' · trang phục khi vẽ');
   if(motion&&i===0){
    // Phím tắt menu không được mở trợ giúp hay đóng vườn.
    for(const k of ['?','1'])await p.keyboard.press(k);
    assert.ok(await p.evaluate(()=>document.querySelector('#ben444[open] .beds444')&&!document.querySelector('#guide59[open]')));
    await p.keyboard.down('w');
    try{
     await p.waitForFunction(()=>traceFarm.player.some(o=>o.move==='run'&&o.z<traceFarm.player[0].z),null,{timeout:4500});
    }finally{await p.keyboard.up('w')}
    await p.waitForFunction(()=>traceFarm.player.at(-1).move==='idle',null,{timeout:4500});
    const stop=await p.evaluate(()=>traceFarm.player.length);
    await p.waitForFunction(n=>traceFarm.player.length>=n+4,stop);
    assert.ok(await p.evaluate(n=>traceFarm.player.slice(n).every(o=>o.move==='idle'&&o.z===traceFarm.player[n-1].z&&o.x===traceFarm.player[n-1].x),stop),'nhả W phải dừng hẳn');
   }
   if(motion){
    await p.tap('.farmHop button:first-of-type');
    await p.waitForFunction(()=>new Set(traceFarm.player.filter(o=>o.move==='run').map(o=>o.cycle)).size>=3,null,{timeout:8000});
   }
   const a=await p.evaluate(()=>window.traceFarm);
   const first=a.player[0];
   console.log(label,first.skin,first.evo?'hóa thân':'dạng thường',a.ink,'khung NPC Dũng',a.visitor.length);
   assert.equal(first.hero,i,label);
   assert.equal(first.evo,false,label+' · vào vườn ở dạng thường');
   for(const o of a.player){
    assert.equal(o.hero,i,label);assert.equal(o.skin,id,label);assert.equal(o.evo,false,label);
    if(id!=='original')assert.equal(o.worn,id,label+' · đúng trang phục đã được vẽ');
   }
   if(id===jacket)assert.ok(a.ink.red>=4&&a.ink.green>=4,label+' · có điểm ảnh áo đỏ và tóc xanh');
   if(motion)assert.ok(a.player.some(o=>o.move==='run'&&(o.z!==first.z||o.x!==first.x)),label+' · di chuyển tới luống khi chạm');
   if(i===1)assert.equal(a.visitor.length,0,'không nhân đôi Dũng');
   for(const visitor of a.visitor)assert.deepEqual([visitor.hero,visitor.skin,visitor.evo],[1,'original',false],'khách Dũng mặc áo gốc');
   if(!street&&i===0&&id==='original')await p.keyboard.press('Escape');
   else await p.tap('[data-ben=back]');
   await p.waitForSelector('#ben444[open]',{state:'detached'});
   if(street){
    await p.waitForFunction(()=>QDo99.state.view==='walk');
    await p.evaluate(()=>QDo99.close(false));
   }
   assert.deepEqual(await profile(),old,label+' · không đổi trang phục, ví hoặc vườn');
  };
  await equip(0,jacket);await visit(0,jacket,false,true);
  await visit(0,jacket,true,true);
  await equip(0,'original');await visit(0,'original');
  await equip(0,jacket);await visit(0,jacket);
  for(let i=1;i<suits.length;i++){
   await equip(i,suits[i]);await visit(i,suits[i],false,i===1||i===5);
  }
  await equip(3,suits[3]);await visit(3,suits[3],true,true);
  assert.deepEqual(errors,[]);
  console.log('PASS trangphuc1502 · 10 đội trưởng, 2 lối vào, đổi áo, vào lại, phím nhấn/nhả, chạm luống và khách Dũng');
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

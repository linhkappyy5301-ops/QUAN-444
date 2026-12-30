// Readiness cues on the original HUD. Local guest only, with the real inputs, forms and HP cost.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)});
});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 let browser;
 const dir=process.env.PREVIEW_DIR,clip=process.env.CLIP_DIR;
 if(dir)fs.mkdirSync(dir,{recursive:true});
 if(clip)fs.mkdirSync(clip,{recursive:true});
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  for(const touch of [true,false]){
   const p=await browser.newPage({viewport:touch?{width:390,height:844}:{width:1280,height:720},hasTouch:touch,isMobile:touch,reducedMotion:'no-preference'});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1&fresh=1',{waitUntil:'domcontentloaded'});
   await p.waitForFunction(()=>window.QHoa1437&&window.Q75&&window.Q77Acc?.account);
   await p.evaluate(async()=>{
    QCompass991.skip();Q14Story.skipIntro();
    for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();
    LD.roster75.joined.splice(0,LD.roster75.joined.length,0,1,2,3,4,5,6,7,8,9);
    ldContract={...ldMake('F'),evt:'none',boss:false,mod:'thuong',risk68:0,loss68:0};
    ldAccepted=true;ldRewarded=false;mode='play';chosen=0;reset(0);play();
    U4.combat=true;U4.combatT=999;over=0;player.inv=999;
    for(const e of enemies)e.frozen=999;
    updateHUD();await document.fonts.ready;
   });
   const button=p.locator(touch?'#u4over':'#transform');
   const check=async(hp,hits,power,expected)=>{
    const values=await p.evaluate(([hp,hits,power])=>{
     party[0].hp=hp;combatHits=hits;charge=power;updateHUD();
     return [QHoa1437.ready(),$('u4over').dataset.hoa1437||'',$('transform').dataset.hoa1437||'',party[0].hp,over];
    },[hp,hits,power]);
    assert.deepEqual(values,[expected==='ready',expected,expected,hp,0]);
    if(touch)assert.equal(await button.locator('.call1437').isVisible(),expected==='ready');
   };
   const motion=()=>button.evaluate(b=>b.getAnimations({subtree:true}).filter(a=>a.animationName?.startsWith('hoa')).map(a=>a.animationName));
   async function shot(s){
    if(dir)await p.screenshot({path:path.join(dir,s+'.png'),scale:'css'});
   }
   const press=()=>touch?button.tap():p.keyboard.press('q');
   await check(90,3,100,'');
   await check(90,4,99,'');
   await check(12,4,100,'low');assert.deepEqual(await motion(),[]);
   await press();await check(12,4,100,'low');
   await check(13,4,100,'ready');await check(90,4,100,'ready');
   for(const [width,height]of touch?[[390,844],[667,375],[320,568]]:[[1280,720]]){
    await p.setViewportSize({width,height});await p.waitForTimeout(620);
    assert.ok(await button.isVisible());
    if(touch){
     const call=await button.locator('.call1437').boundingBox();
     const pos=await button.boundingBox();
     assert.ok(call&&call.y>0&&call.x>0&&call.x+call.width<width&&call.y+call.height<=pos.y+1,'Nhãn hóa quái che nút');
    }
    assert.ok((await motion()).length,'No ready animation');
    await shot('ready-'+width);
    const detail=await button.evaluate(b=>{
     const r=b.getBoundingClientRect(),target=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
     const animations=b.getAnimations({subtree:true}).filter(a=>a.animationName?.startsWith('hoa'));
     updateHUD();
     return {hit:target?.closest('button')===b,hp:party[active].hp,over,continuous:animations.every(a=>b.getAnimations({subtree:true}).includes(a)),
      label:U4.touch?b.querySelector('small').innerText:b.innerText};
    });
    assert.ok(detail.hit&&detail.continuous&&detail.label.includes('12 HP'),JSON.stringify(detail));
    assert.equal(detail.hp,90);assert.equal(detail.over,0);
    if(width===390&&clip){
     // Freeze each effect at the same instant, including the one-shot flare.
     const animations=await button.evaluateHandle(b=>{
      charge=99;updateHUD();b.getAnimations({subtree:true});
      charge=100;updateHUD();
      const list=b.getAnimations({subtree:true}).filter(a=>a.animationName?.startsWith('hoa'));
      for(const a of list)a.pause();
      return list;
     });
     for(let i=0;i<48;i++){
      await animations.evaluate((list,t)=>{for(const a of list)a.currentTime=t},i*1000/24);
      await p.screenshot({path:path.join(clip,String(i).padStart(3,'0')+'.jpg'),type:'jpeg',quality:92,scale:'css'});
     }
     await animations.evaluate(list=>list.forEach(a=>a.play()));
     await animations.dispose();
    }
   }
   await p.emulateMedia({reducedMotion:'reduce'});await check(90,4,100,'ready');
   assert.deepEqual(await motion(),[]);
   await p.emulateMedia({reducedMotion:'no-preference'});
   await press();
   await p.waitForFunction(()=>over>0&&!QHoa1437.ready()&&!$('u4over').dataset.hoa1437);
   assert.deepEqual(await p.evaluate(()=>[party[0].hp,charge,combatHits]),[78,0,0]);
   await shot(touch?'touch-cast':'desktop-cast');
   const crew=await p.evaluate(()=>{
    const arr=[];
    for(let id=1;id<party.length;id++){
     active=id;party[id].hp=1;player.dash=0;charge=100;combatHits=4;over=0;
     update(0);updateHUD();
     if(!QHoa1437.ready()||$('u4over').hasAttribute('data-eye1437'))throw Error('Ready '+id);
     if(id>=8){
      const s=QEpicFight.state;
      for(const [o,k] of [[s,'shiftCD'],[s,'lock'],[player,'dash']]){
       o[k]=.25;updateHUD();
       if(QHoa1437.ready()||$('u4over').dataset.hoa1437!=='wait')throw Error('Lock '+id+' '+k);
       o[k]=0;
      }
     }
     overload();updateHUD();
     if(over<=0||QHoa1437.ready()||party[id].hp!==1)throw Error('Unexpected cast '+id);
     arr.push(id);
    }
    return arr;
   });
   assert.equal(crew.length,9);
   assert.ok(await p.evaluate(()=>{
    menu();chosen=0;mode='select';Q59Tap.start();
    party[0].hp=1;charge=100;combatHits=4;over=0;updateHUD();
    if(!Q59Tap.active||!QHoa1437.ready())return false;
    overload();return over>0&&party[0].hp===1;
   }));
   assert.deepEqual(errors,[]);
   console.log(entry,touch?'Cảm ứng · dọc, ngang':'PC · phím Q','· 10 người, phí máu, khóa dạng, giảm chuyển động, sân tập');
   await p.close();
  }
 }finally{await browser?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

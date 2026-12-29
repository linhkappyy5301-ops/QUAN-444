// Chỉ đọc hình và trạng thái hiển thị. Không tải hồ sơ trò chơi.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-gpu']});
 try{
  const p=await b.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.evaluate(()=>Object.assign(window,{mode:'play',mob25(){},drawBoss25(){},player:{x:15,y:34},boss:null,Q4J:{state:{clock:0,reduce:false}}}));
  for(const file of ['v14-beasts.js','v23-beasts.js'])await p.addScriptTag({path:path.resolve(__dirname,'../11/choi',file)});
  const stats=await p.evaluate(()=>{
   const A=Q14Beasts,cv=document.createElement('canvas'),c=cv.getContext('2d',{willReadFrequently:true});
   const bad=[],still=[];let frames=0;
   for(const id of A.ids){
    const runs=new Set(),hits=new Set();
    for(let j=0;j<78;j++){
     const f=A.frame(id,j),w=f.width,h=f.height;
     if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h}
     c.clearRect(0,0,w,h);c.drawImage(f,0,0);
     const a=c.getImageData(0,0,w,h).data;
     let t=0,b=0,l=0,r=0,hash=7,ink=0;
     for(let x=0;x<w;x++){t+=a[x*4+3]>120;b+=a[4*(w*(h-1)+x)+3]>120}
     for(let y=0;y<h;y++){l+=a[y*w*4+3]>120;r+=a[4*(y*w+w-1)+3]>120}
     for(let i=3;i<a.length;i+=16){ink+=a[i]>120;hash=Math.imul(hash,31)+a[i]+a[i-3]|0}
     // Cho qua một điểm khử răng cưa đơn lẻ chạm viền.
     if(ink<50||Math.max(t,l,b,r)>1)bad.push([id,j,ink,t,r,b,l]);
     if(j>=32&&j<48)runs.add(hash);
     if(j>=48&&j<70)hits.add(hash);
     frames++;
    }
    if(runs.size<3||hits.size<3)still.push([id,runs.size,hits.size]);
   }
   A.warm('pounce');
   return {bad,still,count:A.ids.length,frames};
  });
  console.log(stats.count,'mẫu',stats.frames,'khung');
  assert.deepEqual(stats.bad,[]);assert.deepEqual(stats.still,[]);assert.ok(stats.count>=70);
  await p.waitForFunction(()=>Q14Beasts.rig('pounce')?.ready);
  const ok=await p.evaluate(async()=>{
   const S=Q4J.state,A=Q14Beasts,B=Q23Beasts,e={type:'pounce',x:1,y:0};
   const pose=()=>A.pose({kind:'foe',key:'pounce'},undefined,0,0,70,70,e);
   const idle=pose();S.clock=.06;e.x+=4;
   const running=pose(),walk=B.exposure(e);
   // Khựng hiển thị không được làm mất dáng cuối.
   await new Promise(r=>setTimeout(r,320));const recent=!!A.last(e);
   S.clock+=.28;const expired=!A.last(e);
   e.hem62='tay-troi';e.t=.25;e.st='warn';const wind=B.exposure(e);
   S.clock+=.07;e.st='fire';e.flash62=.13;const hit=B.exposure(e);
   S.clock+=.06;S.reduce=true;const quiet=pose().im===A.frame('pounce',0);
   S.reduce=false;e.frozen=1;const frozen=pose().im===A.frame('pounce',0);
   const d={dem:1,x:1,y:1,duration:.66,t:.32,st:'aim'};
   const aim=B.exposure(d);S.clock+=.07;d.st='leap';const leap=B.exposure(d);
   return [!!idle&&!!running,walk>=32&&walk<48,recent,expired,wind>=48&&wind<62,hit>=62&&hit<70,quiet,frozen,aim>=48&&aim<62,leap>=62&&leap<70];
  });
  assert.deepEqual(ok,Array(10).fill(true));assert.deepEqual(errors,[]);console.log('✓ dáng đứng, bước, ngã, báo đòn, xuất chiêu, giảm chuyển động và đóng băng');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
